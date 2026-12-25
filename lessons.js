// Conteúdo das aulas. Cada conceito tem 2 perguntas (qs): a 1ª aparece na aula, e a revisão alterna entre elas.
// Tipos: mc (a 1ª alternativa é a certa), out (prever o resultado), code (escrever; t = testes em Python).
// Não troque os ids dos conceitos: o progresso salvo depende deles.
const LESSONS = [
{ n: 1, name: 'Variáveis', goal: 'Guardar valores e mostrar na tela', items: [
  { id: 'v1', name: 'Guardar um valor', p: 'Uma variável é um nome para um valor, como o nome de uma conta no plano de contas. O sinal <b>=</b> não pergunta se é igual: ele guarda o que está à direita no nome da esquerda.', c: `caixa = 1500
print(caixa)`, qs: [
    { k: 'mc', q: 'O que esta linha faz?', c: `banco = 3200`, a: ['Guarda 3200 no nome banco', 'Pergunta se banco é igual a 3200', 'Mostra 3200 na tela', 'Soma 3200 ao banco'], w: 'O = guarda. Nada aparece na tela, porque não há print.' },
    { k: 'code', q: 'Guarde 850 em uma variável chamada aluguel.', s: ``, h: ['O nome vem primeiro, depois o =, depois o valor.', 'O número vai sem aspas e sem R$.'], sol: `aluguel = 850`, t: [['aluguel == 850', 'Não achei a variável aluguel com o valor 850.']], w: 'Nome à esquerda, valor à direita.' }] },
  { id: 'v2', name: 'Mostrar na tela', p: 'O <b>print</b> mostra o que está entre parênteses. Texto vai entre aspas. Nome de variável vai sem aspas, e aí aparece o valor guardado.', c: `cliente = "Padaria Sol"
print(cliente)
print("cliente")`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `total = 90
print("total")`, r: 'total', w: 'Com aspas, é só o texto total. Para ver 90, seria print(total), sem aspas.' },
    { k: 'mc', q: 'Qual linha mostra o valor guardado em saldo?', a: ['print(saldo)', 'print("saldo")', 'saldo = print', 'mostrar(saldo)'], w: 'Sem aspas, o Python procura a variável e mostra o valor dela.' }] },
  { id: 'v3', name: 'Tipos de valor', p: 'Há número inteiro (<b>int</b>), número com casa decimal (<b>float</b>, sempre com ponto) e texto (<b>str</b>, entre aspas). O tipo muda o resultado da conta.', c: `print(type(10))
print(type(10.5))
print(type("10"))`, qs: [
    { k: 'mc', q: 'Para o Python, o que é "1500", com aspas?', a: ['Um texto', 'Um número inteiro', 'Um número com centavos', 'Um erro'], w: 'As aspas fazem virar texto, mesmo que só tenha números dentro.' },
    { k: 'out', q: 'O que aparece na tela?', c: `print("10" + "5")`, r: '105', w: 'São textos, e somar textos é juntar um no outro. Sem aspas, daria 15.' }] },
  { id: 'v4', name: 'Atualizar um valor', p: 'O Python calcula primeiro o lado direito e depois guarda no nome da esquerda. Por isso dá para usar a própria variável na conta, como um saldo que vai mudando.', c: `saldo = 1000
saldo = saldo - 300
print(saldo)`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `saldo = 500
saldo = saldo + 200
saldo = saldo - 100
print(saldo)`, r: '600', w: '500 + 200 = 700, e 700 - 100 = 600.' },
    { k: 'code', q: 'O caixa começou com 1000. Some 250, usando a própria variável na conta.', s: `caixa = 1000
`, h: ['Comece a segunda linha com caixa =', 'À direita, use caixa de novo e some 250.'], sol: `caixa = 1000
caixa = caixa + 250`, t: [['caixa == 1250', 'O caixa deveria terminar com 1250.'], ['codigo.count("caixa") >= 3 or "+=" in codigo', 'O valor está certo, mas use a própria variável na conta: caixa = caixa + ...']], w: 'Também dá para escrever caixa += 250, que é o atalho.' }] },
  { id: 'm1', name: 'Missão: saldo do dia', m: 1, qs: [
    { k: 'code', q: 'O caixa abriu com 2000, entraram 750 e saíram 430. Calcule o saldo_final com as variáveis e mostre na tela.', s: `saldo_inicial = 2000
entradas = 750
saidas = 430
`, h: ['Crie saldo_final com uma conta que usa os três nomes.', 'Saldo inicial mais entradas menos saídas. Depois, use print.'], sol: `saldo_inicial = 2000
entradas = 750
saidas = 430
saldo_final = saldo_inicial + entradas - saidas
print(saldo_final)`, t: [['saldo_final == 2320', 'O saldo_final deveria ser 2320.'], ['roda("entradas", 0)["saldo_final"] == 1570', 'Use os nomes das variáveis na conta, em vez de digitar os números.'], ['"2320" in saida', 'A conta está certa. Falta mostrar com print.']], w: 'Se amanhã a entrada mudar, você troca só um número.' },
    { k: 'code', q: 'O banco tinha 5000, recebeu um depósito de 1200 e cobrou tarifa de 35. Calcule o saldo_final e mostre na tela.', s: `banco = 5000
deposito = 1200
tarifa = 35
`, h: ['O depósito soma e a tarifa diminui.', 'saldo_final = ... e depois print(saldo_final)'], sol: `banco = 5000
deposito = 1200
tarifa = 35
saldo_final = banco + deposito - tarifa
print(saldo_final)`, t: [['saldo_final == 6165', 'O saldo_final deveria ser 6165.'], ['roda("tarifa", 0)["saldo_final"] == 6200', 'Use os nomes das variáveis na conta, em vez de digitar os números.'], ['"6165" in saida', 'A conta está certa. Falta mostrar com print.']], w: 'Mesma ideia do caixa, com outros nomes.' }] }] },

{ n: 2, name: 'Contas', goal: 'Calcular percentuais, parcelas e centavos', items: [
  { id: 'c1', name: 'As quatro contas', p: 'Os sinais são <b>+</b>, <b>-</b>, <b>*</b> para multiplicar e <b>/</b> para dividir. A divisão com / sempre devolve número com casa decimal.', c: `print(3 * 120)
print(360 / 4)`, qs: [
    { k: 'out', q: 'O que aparece na tela? Repare na casa decimal.', c: `print(10 / 2)`, r: '5.0', w: 'A barra sempre devolve float: 5.0, e não 5.' },
    { k: 'mc', q: 'Qual linha calcula 3 notas de 120?', a: ['print(3 * 120)', 'print(3 x 120)', 'print(3 ** 120)', 'print(3 × 120)'], w: 'Multiplicar é um asterisco. Dois asteriscos fazem potência.' }] },
  { id: 'c2', name: 'Ordem e parênteses', p: 'Multiplicação e divisão vêm antes de soma e subtração, como na matemática. Os parênteses mudam a ordem.', c: `print(100 + 50 * 2)
print((100 + 50) * 2)`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `print(10 + 5 * 2)`, r: '20', w: 'Primeiro 5 * 2 = 10, depois 10 + 10 = 20.' },
    { k: 'code', q: 'Esta média de 100 e 300 está errada. Corrija para dar 200.', s: `media = 100 + 300 / 2
print(media)`, h: ['Do jeito que está, só o 300 é dividido por 2.', 'Coloque a soma entre parênteses.'], sol: `media = (100 + 300) / 2
print(media)`, t: [['media == 200', 'A média ainda não deu 200.'], ['"100+300)" in codigo.replace(" ", "") or "300+100)" in codigo.replace(" ", "")', 'Mantenha a conta e use parênteses em volta da soma.']], w: 'Os parênteses fazem a soma acontecer antes da divisão.' }] },
  { id: 'c3', name: 'Parte inteira e resto', p: '<b>//</b> divide e fica só com a parte inteira. <b>%</b> dá o que sobrou da divisão. Aqui, % não é porcentagem.', c: `print(100 // 3)
print(100 % 3)`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `print(17 % 5)`, r: '2', w: '5 cabe 3 vezes em 17 (15), e sobram 2.' },
    { k: 'mc', q: 'São 50 caixas em prateleiras de 8. Qual conta diz quantas sobram?', a: ['50 % 8', '50 // 8', '50 / 8', '50 * 8'], w: 'O resto é 2. Já 50 // 8 diz quantas prateleiras ficam cheias: 6.' }] },
  { id: 'c4', name: 'Porcentagem e centavos', p: '6% se escreve <b>0.06</b>. O computador guarda decimais de forma aproximada, então use <b>round(valor, 2)</b> para ficar com 2 casas. Sistema contábil de verdade usa Decimal ou centavos inteiros, assunto de uma aula futura.', c: `print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))`, qs: [
    { k: 'mc', q: 'Qual conta calcula 15% de 800?', a: ['800 * 0.15', '800 * 15', '800 / 0.15', '800 + 15%'], w: '15% é 15 dividido por 100, ou seja, 0.15. O resultado é 120.' },
    { k: 'code', q: 'Calcule 7,5% de 1234.56, arredonde para 2 casas e guarde em desconto.', s: `valor = 1234.56
`, h: ['7,5% se escreve 0.075, com ponto.', 'Coloque a conta dentro de round( ... , 2).'], sol: `valor = 1234.56
desconto = round(valor * 0.075, 2)`, t: [['abs(desconto - 92.592) < 0.01', 'O desconto deveria ficar perto de 92.59.'], ['desconto == 92.59', 'A conta está certa. Falta arredondar com round( ... , 2).']], w: 'round recebe o número e a quantidade de casas.' }] },
  { id: 'm2', name: 'Missão: imposto das notas', m: 1, qs: [
    { k: 'code', q: 'Guarde a soma das 3 notas em total e 6% dela em imposto, com 2 casas. Mostre os dois.', s: `nota1 = 1200
nota2 = 850.50
nota3 = 430
`, h: ['Primeiro total = nota1 + nota2 + nota3.', 'imposto = round(total * 0.06, 2). Depois, um print para cada.'], sol: `nota1 = 1200
nota2 = 850.50
nota3 = 430
total = nota1 + nota2 + nota3
imposto = round(total * 0.06, 2)
print(total)
print(imposto)`, t: [['abs(total - 2480.5) < 0.001', 'O total deveria ser 2480.5.'], ['abs(imposto - 148.83) < 0.001', 'O imposto deveria ser 148.83. Confira o 0.06 e o round.'], ['"2480.5" in saida and "148.83" in saida', 'As contas estão certas. Falta mostrar os dois com print.']], w: 'Você acabou de fazer um cálculo que se repete todo mês.' },
    { k: 'code', q: 'Agora são 2 notas e 4,5% de imposto. Guarde a soma em total e o imposto com 2 casas em imposto. Mostre os dois.', s: `nota1 = 990
nota2 = 1510.75
`, h: ['4,5% se escreve 0.045.', 'imposto = round(total * 0.045, 2)'], sol: `nota1 = 990
nota2 = 1510.75
total = nota1 + nota2
imposto = round(total * 0.045, 2)
print(total, imposto)`, t: [['abs(total - 2500.75) < 0.001', 'O total deveria ser 2500.75.'], ['abs(imposto - 112.53) < 0.001', 'O imposto deveria ser 112.53. Confira o 0.045 e o round.'], ['"2500.75" in saida and "112.53" in saida', 'As contas estão certas. Falta mostrar os dois com print.']], w: 'print aceita mais de um valor, separados por vírgula.' }] }] },

{ n: 3, name: 'Textos', goal: 'Limpar dados e montar históricos', items: [
  { id: 't1', name: 'Texto com valores dentro', p: 'Com a letra <b>f</b> antes das aspas, o que estiver entre chaves é trocado pelo valor. Dentro das chaves, <b>:.2f</b> mostra sempre 2 casas.', c: `cliente = "Padaria Sol"
valor = 350
print(f"{cliente} pagou R$ {valor:.2f}")`, qs: [
    { k: 'mc', q: 'Isto mostrou as chaves em vez do nome. O que falta?', c: `cliente = "Ana"
print("Olá, {cliente}")`, a: ['A letra f antes das aspas', 'Um sinal de + no fim', 'Aspas em volta de cliente', 'Um ponto e vírgula'], w: 'Sem o f, as chaves são texto comum. O certo é print(f"Olá, {cliente}").' },
    { k: 'out', q: 'O que aparece na tela?', c: `n = 3
print(f"{n} notas")`, r: '3 notas', w: 'O {n} foi trocado pelo valor 3.' }] },
  { id: 't2', name: 'Limpar textos', p: '<b>strip()</b> tira espaços das pontas, <b>upper()</b> deixa em maiúsculas e <b>replace(a, b)</b> troca um pedaço por outro. O texto original não muda: guarde o resultado.', c: `nome = "  padaria sol "
print(nome.strip().upper())`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `print("nf-102".replace("nf-", ""))`, r: '102', w: 'O pedaço nf- foi trocado por nada.' },
    { k: 'code', q: 'Tire os espaços das pontas, deixe em maiúsculas e guarde em nome_limpo.', s: `nome = "  Mercado Lua  "
`, h: ['Use nome.strip() e depois .upper().', 'Dá para emendar: nome.strip().upper()'], sol: `nome = "  Mercado Lua  "
nome_limpo = nome.strip().upper()`, t: [['nome_limpo.strip().upper() == "MERCADO LUA"', 'Não achei nome_limpo com o nome do mercado.'], ['nome_limpo == "MERCADO LUA"', 'Quase: confira se tirou os espaços e se está tudo em maiúsculas.']], w: 'Isso evita que o mesmo fornecedor apareça duas vezes em um relatório.' }] },
  { id: 't3', name: 'Texto que vira número', p: 'Arquivos chegam como texto. <b>float()</b> e <b>int()</b> transformam em número. O Python só entende ponto decimal, então valor no padrão brasileiro precisa de ajuste antes.', c: `texto = "1.234,56"
texto = texto.replace(".", "").replace(",", ".")
print(float(texto))`, qs: [
    { k: 'mc', q: 'Qual linha transforma "89,90" em número?', a: ['float("89,90".replace(",", "."))', 'float("89,90")', 'int("89,90")', '"89,90" + 0'], w: 'Primeiro a vírgula vira ponto, depois float faz a conversão.' },
    { k: 'code', q: 'Transforme este texto em número e guarde em valor.', s: `texto = "2.500,40"
`, h: ['Tire o ponto do milhar e só depois troque a vírgula por ponto.', 'float(texto.replace(".", "").replace(",", "."))'], sol: `texto = "2.500,40"
valor = float(texto.replace(".", "").replace(",", "."))`, t: [['not isinstance(valor, str)', 'valor ainda é texto. Falta o float().'], ['valor == 2500.4', 'O valor deveria ser 2500.4.'], ['roda("texto", "1.000,10")["valor"] == 1000.1', 'Funciona só para este valor. Faça a conversão a partir de texto.']], w: 'A ordem importa: tirar o ponto primeiro, senão ele some junto com o decimal.' }] },
  { id: 't4', name: 'Pegar um pedaço', p: 'Cada letra tem uma posição, e a contagem <b>começa em 0</b>. Em <b>[0:4]</b>, o 4 não entra. <b>len()</b> conta quantos caracteres há, incluindo espaços.', c: `data = "2026-12-24"
print(data[0:4])
print(data[-2:])
print(len(data))`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `data = "2026-12-24"
print(data[5:7])`, r: '12', w: 'A posição 5 é o 1 do mês e a posição 7, que não entra, é o traço.' },
    { k: 'out', q: 'O que aparece na tela?', c: `print(len("NF 10"))`, r: '5', w: 'O espaço também conta: N, F, espaço, 1, 0.' }] },
  { id: 'm3', name: 'Missão: montar o histórico', m: 1, qs: [
    { k: 'code', q: 'Monte a variável historico para ficar assim: Pgto NF 123 - PAPELARIA SOL - R$ 89.90', s: `numero = 123
fornecedor = " papelaria sol "
valor = 89.9
`, h: ['Limpe primeiro: fornecedor = fornecedor.strip().upper()', 'Use f"Pgto NF {numero} - {fornecedor} - R$ {valor:.2f}"'], sol: `numero = 123
fornecedor = " papelaria sol "
valor = 89.9
fornecedor = fornecedor.strip().upper()
historico = f"Pgto NF {numero} - {fornecedor} - R$ {valor:.2f}"
print(historico)`, t: [['isinstance(historico, str)', 'Não achei a variável historico.'], ['historico == "Pgto NF 123 - PAPELARIA SOL - R$ 89.90"', 'O texto ainda não ficou igual. Compare espaços, maiúsculas e as 2 casas do valor.'], ['roda("numero", 7)["historico"].startswith("Pgto NF 7 ")', 'Use {numero} no texto, em vez de digitar 123.']], w: 'Com isso, mil históricos saem no mesmo padrão.' },
    { k: 'code', q: 'Monte a variável historico para ficar assim: Receb NF 87 - MERCADO LUA - R$ 1250.50', s: `numero = 87
cliente = "mercado lua  "
valor = 1250.5
`, h: ['Limpe o nome com strip() e upper().', 'As 2 casas vêm de {valor:.2f}.'], sol: `numero = 87
cliente = "mercado lua  "
valor = 1250.5
historico = f"Receb NF {numero} - {cliente.strip().upper()} - R$ {valor:.2f}"
print(historico)`, t: [['isinstance(historico, str)', 'Não achei a variável historico.'], ['historico == "Receb NF 87 - MERCADO LUA - R$ 1250.50"', 'O texto ainda não ficou igual. Compare espaços, maiúsculas e as 2 casas do valor.'], ['roda("numero", 7)["historico"].startswith("Receb NF 7 ")', 'Use {numero} no texto, em vez de digitar 87.']], w: 'Dá para limpar o texto dentro das próprias chaves.' }] }] },

{ n: 4, name: 'Condições', goal: 'Fazer o programa decidir', items: [
  { id: 'i1', name: 'Comparar', p: '<b>==</b> pergunta se é igual, e <b>=</b> guarda. Há também <b>!=</b> (diferente), <b>&gt;</b>, <b>&lt;</b>, <b>&gt;=</b> e <b>&lt;=</b>. A resposta é sempre True ou False.', c: `debito = 500
credito = 500
print(debito == credito)`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `print(10 != 10)`, r: 'False', w: '!= pergunta se são diferentes. São iguais, então é False.' },
    { k: 'mc', q: 'Qual sinal pergunta se dois valores são iguais?', a: ['==', '=', '!=', '=>'], w: 'Um = guarda, dois == comparam.' }] },
  { id: 'i2', name: 'Se e senão', p: 'O bloco do <b>if</b> só roda se a condição for verdadeira. O <b>else</b> roda no outro caso. A linha termina com <b>:</b> e o que está dentro começa com 4 espaços.', c: `saldo = -50
if saldo < 0:
    print("Negativo")
else:
    print("Em dia")`, qs: [
    { k: 'mc', q: 'O que está errado?', c: `if saldo > 0
    print("ok")`, a: ['Faltam os dois-pontos no fim do if', 'Falta um ponto final', 'O print não pode ficar dentro do if', 'Falta o else, que é obrigatório'], w: 'if, elif, else e for terminam com dois-pontos. O else é opcional.' },
    { k: 'out', q: 'O que aparece na tela?', c: `valor = 100
if valor > 100:
    print("alto")
else:
    print("normal")`, r: 'normal', w: '100 não é maior que 100. Para incluir o 100, seria >=.' }] },
  { id: 'i3', name: 'Vários casos', p: '<b>elif</b> testa outra condição quando a anterior falhou. O Python para no primeiro caso verdadeiro, então a ordem importa.', c: `valor = 700
if valor > 1000:
    print("pedir aprovação")
elif valor > 500:
    print("conferir a nota")
else:
    print("pode pagar")`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `v = 900
if v > 1000:
    print("A")
elif v > 500:
    print("B")
elif v > 100:
    print("C")
else:
    print("D")`, r: 'B', w: '900 também é maior que 100, mas o Python parou no primeiro caso verdadeiro.' },
    { k: 'code', q: 'Pelos dias de atraso, defina situacao: 0 é "em dia", de 1 a 10 é "atraso leve" e acima de 10 é "cobrar".', s: `dias = 12
`, h: ['Comece com if dias == 0: e, dentro, situacao = "em dia".', 'Depois elif dias <= 10: e, no fim, else:'], sol: `dias = 12
if dias == 0:
    situacao = "em dia"
elif dias <= 10:
    situacao = "atraso leve"
else:
    situacao = "cobrar"
print(situacao)`, t: [['situacao == "cobrar"', 'Com 12 dias, situacao deveria ser "cobrar".'], ['roda("dias", 0)["situacao"] == "em dia"', 'Testei com 0 dias e não deu "em dia".'], ['roda("dias", 10)["situacao"] == "atraso leve"', 'Testei com 10 dias e não deu "atraso leve".'], ['roda("dias", 11)["situacao"] == "cobrar"', 'Testei com 11 dias e não deu "cobrar".']], w: 'Testar os limites (0, 10 e 11) é onde os erros costumam aparecer.' }] },
  { id: 'i4', name: 'E, ou, não', p: '<b>and</b> exige que tudo seja verdadeiro. Para <b>or</b>, basta um. <b>not</b> inverte.', c: `valor = 1500
tem_nota = False
if valor > 1000 and not tem_nota:
    print("Pedir a nota")`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `print(5 > 3 and 2 > 4)`, r: 'False', w: 'A primeira parte é verdadeira, mas a segunda não. Com and, precisa das duas.' },
    { k: 'mc', q: 'Avisar se o valor passou de 1000 ou se está sem nota. Qual linha?', a: ['if valor > 1000 or not tem_nota:', 'if valor > 1000 and tem_nota:', 'if valor > 1000 not tem_nota:', 'if valor > 1000 ou tem_nota:'], w: 'Python usa as palavras em inglês: and, or, not.' }] },
  { id: 'm4', name: 'Missão: conferir o lançamento', m: 1, qs: [
    { k: 'code', q: 'Guarde em diferenca o débito menos o crédito. Se forem iguais, resultado é "fechou"; senão, é "não fechou". Mostre os dois.', s: `debito = 1500
credito = 1450
`, h: ['diferenca = debito - credito vem antes do if.', 'if debito == credito: e, dentro, resultado = "fechou".'], sol: `debito = 1500
credito = 1450
diferenca = debito - credito
if debito == credito:
    resultado = "fechou"
else:
    resultado = "não fechou"
print(resultado, diferenca)`, t: [['diferenca == 50', 'A diferenca deveria ser 50.'], ['resultado == "não fechou"', 'Com estes valores, resultado deveria ser "não fechou".'], ['roda("credito", 1500)["resultado"] == "fechou"', 'Testei com valores iguais e não deu "fechou".'], ['"50" in saida', 'Está certo. Falta mostrar com print.']], w: 'É a conferência básica do seu programa de lançamentos.' },
    { k: 'code', q: 'Compare o pago com a nota e defina situacao: "quitada" se for igual, "parcial" se pagou menos e "a maior" se pagou mais. Mostre na tela.', s: `valor_nota = 800
valor_pago = 650
`, h: ['São três casos: if, elif e else.', 'Comece por if valor_pago == valor_nota:'], sol: `valor_nota = 800
valor_pago = 650
if valor_pago == valor_nota:
    situacao = "quitada"
elif valor_pago < valor_nota:
    situacao = "parcial"
else:
    situacao = "a maior"
print(situacao)`, t: [['situacao == "parcial"', 'Com estes valores, situacao deveria ser "parcial".'], ['roda("valor_pago", 800)["situacao"] == "quitada"', 'Testei com 800 pago e não deu "quitada".'], ['roda("valor_pago", 900)["situacao"] == "a maior"', 'Testei com 900 pago e não deu "a maior".'], ['"parcial" in saida', 'Está certo. Falta mostrar com print.']], w: 'Três casos, três caminhos.' }] }] },

{ n: 5, name: 'Repetição', goal: 'Percorrer listas e somar movimentos', items: [
  { id: 'r1', name: 'Listas', p: 'Uma lista guarda vários valores em ordem, entre colchetes. A primeira posição é a <b>0</b>. <b>append()</b> acrescenta no fim.', c: `notas = [120, 80]
notas.append(300)
print(notas)
print(notas[0], len(notas))`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `notas = [10, 20, 30]
print(notas[1])`, r: '20', w: 'A contagem começa em 0, então a posição 1 é o segundo valor.' },
    { k: 'mc', q: 'Qual linha acrescenta 50 no fim da lista notas?', a: ['notas.append(50)', 'notas + 50', 'notas = 50', 'append(notas)'], w: 'notas = 50 apagaria a lista e deixaria só o número.' }] },
  { id: 'r2', name: 'Repetir com for', p: 'O <b>for</b> pega um item da lista por vez e roda o bloco de dentro para cada um. O nome depois de for é você quem escolhe.', c: `notas = [120, 80, 300]
for nota in notas:
    print(nota)`, qs: [
    { k: 'mc', q: 'Quantas vezes o print roda?', c: `for n in [5, 10, 15, 20]:
    print(n)`, a: ['4 vezes', '1 vez', '5 vezes', '20 vezes'], w: 'Uma vez para cada item da lista.' },
    { k: 'out', q: 'O que aparece na tela? Separe por espaço.', c: `for n in [1, 2, 3]:
    print(n * 10)`, r: '10 20 30', w: 'Cada volta mostra um número, em sua própria linha.' }] },
  { id: 'r3', name: 'Acumular', p: 'Para somar uma lista, comece com um total em zero <b>antes</b> do for e atualize o total a cada volta.', c: `notas = [120, 80, 300]
total = 0
for nota in notas:
    total = total + nota
print(total)`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `total = 0
for n in [100, 50, 25]:
    total = total + n
print(total)`, r: '175', w: 'O total passa por 100, 150 e 175. O print está fora do for, então mostra só o final.' },
    { k: 'mc', q: 'Por que total = 0 fica antes do for?', a: ['Para não zerar a soma a cada volta', 'Porque o for só aceita zero', 'Para o Python mostrar o zero', 'Não faz diferença'], w: 'Dentro do for, o total voltaria a zero em cada item.' }] },
  { id: 'r4', name: 'Repetir e escolher', p: 'Um <b>if</b> dentro do <b>for</b> separa os itens que interessam. O bloco do if fica com mais 4 espaços.', c: `valores = [50, 200, 300]
for v in valores:
    if v > 100:
        print(v)`, qs: [
    { k: 'out', q: 'O que aparece na tela?', c: `q = 0
for v in [50, 200, 300]:
    if v > 100:
        q = q + 1
print(q)`, r: '2', w: 'Só 200 e 300 passam no if, então q aumentou 2 vezes.' },
    { k: 'code', q: 'Some só os valores positivos e guarde em entradas.', s: `valores = [120, -50, 300, -80]
`, h: ['Comece com entradas = 0, antes do for.', 'Dentro do for, use if v > 0: e some v em entradas.'], sol: `valores = [120, -50, 300, -80]
entradas = 0
for v in valores:
    if v > 0:
        entradas = entradas + v
print(entradas)`, t: [['entradas == 420', 'As entradas deveriam somar 420.'], ['roda("valores", [10, -1, 5])["entradas"] == 15', 'Testei com outra lista e a soma não bateu. Use o for com a lista valores.']], w: 'Contador, somador e filtro resolvem boa parte dos relatórios.' }] },
  { id: 'm5', name: 'Missão: fechar o caixa', m: 1, qs: [
    { k: 'code', q: 'Percorra os movimentos e atualize o saldo. Conte em qtd_saidas quantos são negativos. Mostre os dois.', s: `saldo = 1000
movimentos = [250, -100, 400, -75]
`, h: ['Antes do for, crie qtd_saidas = 0.', 'Dentro do for: saldo = saldo + m. Depois, if m < 0: qtd_saidas = qtd_saidas + 1'], sol: `saldo = 1000
movimentos = [250, -100, 400, -75]
qtd_saidas = 0
for m in movimentos:
    saldo = saldo + m
    if m < 0:
        qtd_saidas = qtd_saidas + 1
print(saldo, qtd_saidas)`, t: [['saldo == 1475', 'O saldo final deveria ser 1475.'], ['qtd_saidas == 2', 'qtd_saidas deveria ser 2.'], ['roda("movimentos", [-10, -20, 5])["saldo"] == 975', 'Testei com outros movimentos e o saldo não bateu. Use o for com a lista.'], ['"1475" in saida', 'Está certo. Falta mostrar com print.']], w: 'Com 4 ou 4 mil movimentos, o código é o mesmo.' },
    { k: 'code', q: 'Some cada lista em total_debito e total_credito. Em fechou, guarde True se forem iguais ou False se não forem. Mostre os três.', s: `debitos = [500, 120.5, 80]
creditos = [400, 300.5]
`, h: ['Faça um for para cada lista, cada um com o seu total.', 'fechou = total_debito == total_credito já guarda True ou False.'], sol: `debitos = [500, 120.5, 80]
creditos = [400, 300.5]
total_debito = 0
for d in debitos:
    total_debito = total_debito + d
total_credito = 0
for c in creditos:
    total_credito = total_credito + c
fechou = total_debito == total_credito
print(total_debito, total_credito, fechou)`, t: [['total_debito == 700.5', 'O total_debito deveria ser 700.5.'], ['total_credito == 700.5', 'O total_credito deveria ser 700.5.'], ['fechou is True', 'fechou deveria ser True.'], ['roda("creditos", [1])["fechou"] is False', 'Testei com totais diferentes e fechou não deu False.'], ['"700.5" in saida', 'Está certo. Falta mostrar com print.']], w: 'Débito igual a crédito, conferido por código.' }] }] }
];
if (typeof module !== 'undefined') module.exports = LESSONS;
