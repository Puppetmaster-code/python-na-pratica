// Casos da Caça ao erro: um programa pequeno com um defeito só.
// need = aula que ensina o assunto; l = linha(s) com o defeito; t = testes em Python, como em lessons.js.
// Não troque os ids: o progresso salvo depende deles. Acrescente casos no fim.
const BUGS = [
{ id: 'b1', need: 1, name: 'O caixa que não muda', q: 'Registrei uma venda de 250, mas o caixa continua mostrando 1000.', s: `caixa = 1000
venda = 250
caixa + venda
print(caixa)`, l: [3], sol: `caixa = 1000
venda = 250
caixa = caixa + venda
print(caixa)`, h: ['A conta é feita, mas o resultado é guardado em algum lugar?', 'Para guardar, a linha precisa começar com caixa ='], t: [['caixa == 1250', 'O caixa deveria terminar com 1250.'], ['roda("venda", 40)["caixa"] == 1040', 'Use a variável venda na conta, em vez de digitar o número.'], ['"1250" in saida', 'A conta está certa. Falta mostrar o caixa na tela.']], w: 'Uma conta sozinha na linha é calculada e jogada fora. O Python não avisa, porque isso não é erro para ele. Só o = guarda o resultado.' },
{ id: 'b2', need: 1, name: 'A palavra no lugar do número', q: 'O total das despesas deveria ser 970, mas a tela mostra a palavra total.', s: `aluguel = 850
luz = 120
total = aluguel + luz
print("total")`, l: [4], sol: `aluguel = 850
luz = 120
total = aluguel + luz
print(total)`, h: ['A conta está certa. O problema é o que foi pedido para mostrar.', 'O que as aspas fazem com uma palavra?'], t: [['total == 970', 'O total deveria ser 970. A conta já estava certa.'], ['"970" in saida', 'O 970 ainda não apareceu na tela.'], ['"print(970)" not in codigo.replace(" ", "")', 'Mostre a variável total, em vez de digitar o número.']], w: 'Entre aspas é texto, e o Python mostra exatamente o que está escrito. Sem aspas, ele procura a variável e mostra o valor dela.' },
{ id: 'b3', need: 2, name: 'O desconto que aumenta', q: 'A compra é de 800 e tem 10% de desconto. O total deveria ser 720, mas aparece 880.', s: `valor = 800
desconto = valor * 0.10
total = valor + desconto
print(total)`, l: [3], sol: `valor = 800
desconto = valor * 0.10
total = valor - desconto
print(total)`, h: ['O desconto de 80 está certo. Veja o que é feito com ele.', 'Desconto soma ou diminui?'], t: [['abs(desconto - 80) < 0.001', 'O desconto deveria continuar sendo 80.'], ['abs(total - 720) < 0.001', 'O total deveria ser 720.'], ['abs(roda("valor", 100)["total"] - 90) < 0.001', 'Testei com outro valor e não bateu. Use as variáveis na conta.']], w: 'O programa roda sem reclamar, mas a conta está errada. Por isso vale conferir o resultado com um caso que você sabe fazer de cabeça.' },
{ id: 'b4', need: 2, name: 'Sobras quebradas', q: 'São 50 itens em caixas de 8. Dá 6 caixas cheias e deveriam sobrar 2 itens, mas aparece 6.25.', s: `itens = 50
por_caixa = 8
cheias = itens // por_caixa
sobram = itens / por_caixa
print(cheias, sobram)`, l: [4], sol: `itens = 50
por_caixa = 8
cheias = itens // por_caixa
sobram = itens % por_caixa
print(cheias, sobram)`, h: ['Três sinais dividem: /, // e outro. Qual deles dá o resto?', 'O resto da divisão usa %.'], t: [['cheias == 6', 'As caixas cheias deveriam continuar sendo 6.'], ['sobram == 2', 'Deveriam sobrar 2 itens.'], ['roda("itens", 27)["sobram"] == 3', 'Testei com 27 itens e deveriam sobrar 3. Use as variáveis na conta.']], w: 'A barra / divide com casas decimais, // dá só a parte inteira e % dá o que sobrou.' },
{ id: 'b5', need: 3, name: 'O espaço que não sai', q: 'O nome deveria ficar colado nos colchetes, mas os espaços continuam lá.', s: `nome = "  Mercado Lua "
nome.strip()
nome = nome.upper()
print(f"[{nome}]")`, l: [2], sol: `nome = "  Mercado Lua "
nome = nome.strip()
nome = nome.upper()
print(f"[{nome}]")`, h: ['Compare a linha 2 com a linha 3. O que uma tem e a outra não?', 'strip() devolve um texto novo. Ele precisa ser guardado.'], t: [['nome.strip().upper() == "MERCADO LUA"', 'O nome deveria continuar sendo MERCADO LUA, em maiúsculas.'], ['nome == "MERCADO LUA"', 'Ainda há espaço sobrando, ou o nome não está em maiúsculas.'], ['roda("nome", " ana ")["nome"] == "ANA"', 'Testei com outro nome e não funcionou. Use strip() em vez de digitar o nome.']], w: 'strip, upper e replace não mudam o texto original: devolvem um novo. Sem o =, esse texto novo se perde.' },
{ id: 'b6', need: 3, name: 'O boleto cem vezes maior', q: 'O boleto era de 89,90, mas o programa leu 8990.', s: `texto = "89,90"
texto = texto.replace(",", "")
valor = float(texto)
print(valor)`, l: [2], sol: `texto = "89,90"
texto = texto.replace(",", ".")
valor = float(texto)
print(valor)`, h: ['A vírgula foi trocada pelo quê?', 'O Python usa ponto para separar os centavos.'], t: [['not isinstance(valor, str)', 'valor deveria ser um número.'], ['valor == 89.9', 'O valor deveria ser 89.9.'], ['roda("texto", "10,50")["valor"] == 10.5', 'Testei com 10,50 e não bateu. Troque a vírgula por ponto.']], w: 'Apagar a vírgula junta os centavos com os reais. É um defeito perigoso, porque o resultado parece um número normal.' },
{ id: 'b7', need: 4, name: 'Passou no limite', q: 'Compras de 1000 ou mais precisam de aprovação. Uma compra de exatos 1000 foi liberada direto.', s: `valor = 1000
if valor > 1000:
    situacao = "pedir aprovação"
else:
    situacao = "liberada"
print(situacao)`, l: [2], sol: `valor = 1000
if valor >= 1000:
    situacao = "pedir aprovação"
else:
    situacao = "liberada"
print(situacao)`, h: ['1000 é maior que 1000?', 'Existe um sinal para maior ou igual.'], t: [['situacao == "pedir aprovação"', 'Com 1000, situacao deveria ser "pedir aprovação".'], ['roda("valor", 999)["situacao"] == "liberada"', 'Testei com 999 e deveria ser "liberada".'], ['roda("valor", 1500)["situacao"] == "pedir aprovação"', 'Testei com 1500 e deveria ser "pedir aprovação".']], w: 'Erro de limite é muito comum. Sempre teste o valor exato, um abaixo e um acima.' },
{ id: 'b8', need: 4, name: 'Ninguém é cobrado', q: 'Com mais de 30 dias de atraso, a situação deveria ser cobrar. Um cliente com 45 dias aparece como atraso leve.', s: `dias = 45
if dias > 0:
    situacao = "atraso leve"
elif dias > 30:
    situacao = "cobrar"
else:
    situacao = "em dia"
print(situacao)`, l: [2, 4], sol: `dias = 45
if dias > 30:
    situacao = "cobrar"
elif dias > 0:
    situacao = "atraso leve"
else:
    situacao = "em dia"
print(situacao)`, h: ['O Python para no primeiro caso verdadeiro. 45 é maior que 0?', 'Teste primeiro o caso mais exigente, que é acima de 30. Troque também os textos.'], t: [['situacao == "cobrar"', 'Com 45 dias, situacao deveria ser "cobrar".'], ['roda("dias", 10)["situacao"] == "atraso leve"', 'Testei com 10 dias e deveria ser "atraso leve".'], ['roda("dias", 30)["situacao"] == "atraso leve"', 'Testei com 30 dias e deveria ser "atraso leve". Só acima de 30 é "cobrar".'], ['roda("dias", 0)["situacao"] == "em dia"', 'Testei com 0 dias e deveria ser "em dia".']], w: 'Como 45 também é maior que 0, o Python parava no primeiro caso e nunca chegava ao elif. Comece sempre pelo caso mais exigente.' },
{ id: 'b9', need: 4, name: 'O aviso que não saiu', q: 'O aviso deve sair se o valor passar de 1000 ou se faltar a nota. Esta compra de 300, sem nota, passou sem aviso.', s: `valor = 300
tem_nota = False
avisar = valor > 1000 and not tem_nota
print(avisar)`, l: [3], sol: `valor = 300
tem_nota = False
avisar = valor > 1000 or not tem_nota
print(avisar)`, h: ['Basta uma das condições ou precisam ser as duas?', 'and exige as duas. Qual palavra aceita uma só?'], t: [['avisar is True', 'Sem nota, avisar deveria ser True.'], ['roda("tem_nota", True)["avisar"] is False', 'Testei 300 com nota e avisar deveria ser False.'], ['roda("valor", 1500)["avisar"] is True', 'Testei com 1500 e avisar deveria ser True.']], w: 'O pedido dizia "ou", e o código dizia "e". Ler o pedido de novo, palavra por palavra, resolve muitos defeitos.' },
{ id: 'b10', need: 5, name: 'Só a última nota conta', q: 'As notas são 120, 80 e 300. A soma deveria dar 500, mas aparece 300.', s: `notas = [120, 80, 300]
for nota in notas:
    total = 0
    total = total + nota
print(total)`, l: [3], sol: `notas = [120, 80, 300]
total = 0
for nota in notas:
    total = total + nota
print(total)`, h: ['Use o Passo a passo e acompanhe o valor de total.', 'O total = 0 deve acontecer uma vez só, antes do for.'], t: [['total == 500', 'O total deveria ser 500.'], ['roda("notas", [10, 20])["total"] == 30', 'Testei com outra lista e a soma não bateu.'], ['"500" in saida', 'A soma está certa. Falta mostrar na tela.']], w: 'O que está dentro do for roda em toda volta. O total era zerado a cada nota, e só a última sobrava.' },
{ id: 'b11', need: 5, name: 'Totais demais', q: 'Deveria aparecer só o total final, 230, mas aparecem três números.', s: `despesas = [100, 50, 80]
total = 0
for d in despesas:
    total = total + d
    print(total)`, l: [5], sol: `despesas = [100, 50, 80]
total = 0
for d in despesas:
    total = total + d
print(total)`, h: ['Quantas vezes o print roda?', 'Os 4 espaços colocam a linha dentro do for.'], t: [['total == 230', 'O total deveria ser 230.'], ['"230" in saida', 'O total final não apareceu na tela.'], ['len(saida.strip().splitlines()) == 1', 'Ainda aparece mais de uma linha na tela.']], w: 'Os espaços no começo da linha decidem o que se repete. Sem eles, o print roda uma vez, depois do for.' },
{ id: 'b12', need: 5, name: 'As saídas não batem', q: 'Há 3 saídas na lista, que são os valores negativos, mas o programa conta 2. O saldo está certo.', s: `movimentos = [250, -100, 400, -75, -30]
saldo = 1000
saidas = 0
for m in movimentos:
    saldo = saldo + m
    if m > 0:
        saidas = saidas + 1
print(saldo, saidas)`, l: [6], sol: `movimentos = [250, -100, 400, -75, -30]
saldo = 1000
saidas = 0
for m in movimentos:
    saldo = saldo + m
    if m < 0:
        saidas = saidas + 1
print(saldo, saidas)`, h: ['O programa está contando alguma coisa 2 vezes. O que aparece 2 vezes na lista?', 'Saída é valor negativo, ou seja, menor que zero.'], t: [['saidas == 3', 'saidas deveria ser 3.'], ['saldo == 1445', 'O saldo deveria continuar em 1445.'], ['roda("movimentos", [-1, -2, 5, 6, 7])["saidas"] == 2', 'Testei com outra lista e a contagem não bateu.']], w: 'O programa contava as entradas. Com 2 entradas e 2 saídas, o defeito nem apareceria: por isso vale testar com dados variados.' },
];
if (typeof module !== 'undefined') module.exports = BUGS;
