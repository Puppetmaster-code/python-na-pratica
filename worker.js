// Roda o Python fora da tela principal: se o código travar, a página encerra este arquivo e abre outro.
const BASE = 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/';
const RUNNER = `
import sys, io, json, re
def _no_input(*a):
    raise RuntimeError('input_indisponivel')
def _exec(code):
    ns = {'__name__': '__main__', 'input': _no_input}
    exec(compile(code, 'seu_codigo', 'exec'), ns)
    return ns
def _run(code, tests):
    r = {'out': '', 'err': None, 'msg': '', 'line': None, 'fail': None}
    buf, old = io.StringIO(), sys.stdout
    sys.stdout, ns = buf, {}
    try:
        ns = _exec(code)
    except SyntaxError as e:
        r.update(err=type(e).__name__, msg=str(e.msg), line=e.lineno)
    except BaseException as e:
        line, tb = None, e.__traceback__
        while tb:
            if tb.tb_frame.f_code.co_filename == 'seu_codigo': line = tb.tb_lineno
            tb = tb.tb_next
        r.update(err=type(e).__name__, msg=str(e), line=line)
    finally:
        sys.stdout = old
    r['out'] = buf.getvalue()[:4000]
    def roda(nome, valor):
        novo = re.sub(r'(?m)^' + nome + r'[ ]*=(?!=).*$', lambda m: nome + ' = ' + repr(valor), code, count=1)
        sys.stdout = io.StringIO()
        try: return _exec(novo)
        finally: sys.stdout = old
    if not r['err']:
        for expr, msg in tests:
            try: ok = eval(expr, {**ns, 'saida': r['out'], 'codigo': code, 'roda': roda})
            except Exception: ok = False
            if not ok:
                r['fail'] = msg
                break
    return json.dumps(r)
`;
if (typeof module !== 'undefined') module.exports = RUNNER;
else {
  // A página baixa os arquivos e os entrega aqui, porque dentro do artifact este arquivo não acessa a internet.
  let run, give; const files = new Promise(r => give = r);
  self.fetch = async u => { const f = (await files)[String(u.url || u).split('/').pop()];
    return f ? new Response(f.data.slice(0), { headers: { 'content-type': f.type } }) : new Response('', { status: 404 }); };
  const ready = (async () => {
    await files; importScripts(BASE + 'pyodide.js');
    const py = await loadPyodide({ indexURL: BASE });
    py.runPython(RUNNER);
    run = (code, tests) => { const f = py.globals.get('_run'), t = py.toPy(tests); try { return JSON.parse(f(code, t)); } finally { t.destroy(); f.destroy(); } };
    postMessage({ ready: true });
  })();
  ready.catch(e => postMessage({ failed: String(e && e.message || e) }));
  onmessage = async e => { if (e.data.files) return give(e.data.files); try { await ready; postMessage({ id: e.data.id, start: true }); postMessage({ id: e.data.id, res: run(e.data.code, e.data.tests || []) }); } catch (x) { postMessage({ id: e.data.id, failed: String(x && x.message || x) }); } };
}
