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
MAX_STEPS = 300
class _Stop(BaseException): pass
def _show(v):
    if callable(v): return 'função'
    try: s = repr(v)
    except Exception: s = '?'
    return s if len(s) <= 80 else s[:79] + '…'
def _trace(code):
    # Cada passo guarda a linha que vai rodar, as variáveis naquele momento e o que já apareceu na tela.
    r = {'out': '', 'err': None, 'msg': '', 'line': None, 'steps': [], 'cut': False}
    buf, old, ns = io.StringIO(), sys.stdout, {'__name__': '__main__', 'input': _no_input}
    mod = type(sys)
    def snap(line, loc):
        both = {**ns, **loc}
        r['steps'].append({'l': line, 'o': min(len(buf.getvalue()), 4000), 'v': [[k, _show(v)] for k, v in both.items() if k != 'input' and not k.startswith(('_', '.')) and not isinstance(v, mod)][:30]})
    def tr(frame, event, arg):
        if frame.f_code.co_filename != 'seu_codigo': return None
        if event == 'line':
            if len(r['steps']) >= MAX_STEPS:
                r['cut'] = True
                raise _Stop()
            snap(frame.f_lineno, {} if frame.f_locals is ns else dict(frame.f_locals))
        return tr
    sys.stdout = buf
    try:
        prog = compile(code, 'seu_codigo', 'exec')
        sys.settrace(tr)
        try: exec(prog, ns)
        finally: sys.settrace(None)
    except _Stop: pass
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
    if r['steps'] and not r['cut']: snap(None, {})
    r['out'] = buf.getvalue()[:4000]
    return json.dumps(r)
`;
if (typeof module !== 'undefined') module.exports = RUNNER;
else {
  // A página baixa os arquivos e os entrega aqui, porque dentro do artifact este arquivo não acessa a internet.
  let run, trace, give; const files = new Promise(r => give = r);
  self.fetch = async u => { const f = (await files)[String(u.url || u).split('/').pop()];
    return f ? new Response(f.data.slice(0), { headers: { 'content-type': f.type } }) : new Response('', { status: 404 }); };
  const ready = (async () => {
    await files; importScripts(BASE + 'pyodide.js');
    const py = await loadPyodide({ indexURL: BASE });
    py.runPython(RUNNER);
    run = (code, tests) => { const f = py.globals.get('_run'), t = py.toPy(tests); try { return JSON.parse(f(code, t)); } finally { t.destroy(); f.destroy(); } };
    trace = code => { const f = py.globals.get('_trace'); try { return JSON.parse(f(code)); } finally { f.destroy(); } };
    postMessage({ ready: true });
  })();
  ready.catch(e => postMessage({ failed: String(e && e.message || e) }));
  onmessage = async e => { if (e.data.files) return give(e.data.files); try { await ready; postMessage({ id: e.data.id, start: true }); postMessage({ id: e.data.id, res: e.data.trace ? trace(e.data.code) : run(e.data.code, e.data.tests || []) }); } catch (x) { postMessage({ id: e.data.id, failed: String(x && x.message || x) }); } };
}
