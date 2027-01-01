// Só na versão publicada: modo sem internet e cópia de segurança do progresso.
{
const KEY = 'python-pratica-v1', $ = s => document.querySelector(s), msg = t => { $('#bkmsg').textContent = t; };
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(e => console.warn('Modo sem internet indisponível', e));
navigator.storage?.persist?.().catch(() => {});

const show = () => { $('#backup').hidden = location.hash !== '#progresso' || document.body.classList.contains('study'); };
addEventListener('hashchange', () => { msg(''); show(); }); show();

const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
$('#save').onclick = async () => {
  const data = read(); if (!Object.keys(data).length) return msg('Ainda não há progresso para copiar.');
  const d = new Date(), name = `python-na-pratica-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
  const file = new File([JSON.stringify({ app: KEY, data })], name, { type: 'application/json' });
  // No iPhone, o app instalado não baixa arquivos: a folha de compartilhar oferece "Salvar em Arquivos".
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return msg('Cópia pronta.'); } catch (e) { if (e.name === 'AbortError') return msg('Cópia cancelada.'); }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); msg('Cópia baixada.');
};

// Aceita só os campos conhecidos, porque o arquivo pode ter sido alterado.
const int = v => Number.isInteger(v) && v >= 0, date = v => /^\d{4}-\d{2}-\d{2}$/.test(v);
const clean = (id, v) => {
  if (!v || typeof v !== 'object' || !int(v.at)) return null;
  if (/^c-\w+$/.test(id)) return int(v.n) && int(v.ok) && int(v.step) && v.step < 9 && date(v.due) ? { n: v.n, ok: v.ok, bad: !!v.bad, step: v.step, due: v.due, at: v.at } : null;
  if (/^l-\d+$/.test(id)) return date(v.done) ? { done: v.done, at: v.at } : null;
  if (/^d-\d{4}-\d{2}-\d{2}$/.test(id)) return int(v.n) && int(v.ok) ? { n: v.n, ok: v.ok, at: v.at } : null;
  if (/^b-\w+$/.test(id)) return date(v.done) && int(v.miss) ? { done: v.done, miss: v.miss, sol: !!v.sol, at: v.at } : null;
  return null;
};
$('#load').onclick = () => $('#file').click();
$('#file').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  let b; try { b = JSON.parse(await f.text()); } catch {}
  if (b?.app !== KEY || !b.data || typeof b.data !== 'object') return msg('Este arquivo não é uma cópia deste app. Nada foi alterado.');
  const now = read(); let n = 0;
  for (const [id, v] of Object.entries(b.data)) { const c = clean(id, v); if (c && !(now[id]?.at >= c.at)) { now[id] = c; n++; } }
  if (!n) return msg('A cópia não tem nada mais novo do que já está aqui.');
  try { localStorage.setItem(KEY, JSON.stringify(now)); } catch { return msg('Não consegui gravar neste aparelho. Nada foi alterado.'); }
  location.reload();
};
}
