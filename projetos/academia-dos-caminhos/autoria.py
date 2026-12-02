"""Conteúdo autoral da aula; renderização pertence à Biblioteca de Diagramação."""
import json
from pathlib import Path
OUT=Path(__file__).parent
def num(id,title,prompt,answer,explain,correction,unit='minutos'):
 return dict(id=id,kind='number',title=title,prompt=prompt,answer=answer,unit=unit,instruction='Use a pista da sala. Escreva o número e confira.',explain=explain,correction=correction,hints=['Localize o tempo total no enunciado.','Releia a pista guardada e monte a conta.','Use Voltar à sala de pistas para rever o exemplo com outros números.'])
def build(id,title,prompt,options,answer,explain,kind='order'):
 return dict(id=id,kind=kind,title=title,prompt=prompt,options=options,answer=answer,instruction='Toque nas peças para colocá-las no espaço de montagem. Você pode retirar e mudar antes de conferir.',explain=explain,correction='Compare cada peça com o que a pergunta pede. A pista da sala mostra por onde começar.',hints=['Procure a informação que responde exatamente à pergunta.','Separe primeiro o total, depois a parte.','Volte à sala de pistas e confira o exemplo.'])
rooms=[]
def room(short,title,guide,situation,teach,example,clue,parts,label,reward,synthesis,tasks):
 rooms.append(dict(id='sala-'+str(len(rooms)+1),short=short,title=title,guide=guide,situation=situation,teach=teach,example=example,clue=clue,visual=dict(parts=parts,label=label),reward=reward,synthesis=synthesis,tasks=tasks))
room('O pedido','Arquivo dos enunciados','Lia · guia dos caminhos','Um encontro de estudo tem 60 minutos. Metade será leitura, um quarto será prática e o restante, revisão. Queremos descobrir quanto tempo sobra para revisar.',
 'Antes de fazer contas, descubra o que está sendo pedido. O tempo total e as partes são pistas; a pergunta diz o que você deve encontrar. Um quarto não é quatro minutos: é uma de quatro partes iguais do total.',
 'Em uma oficina de 40 minutos, metade é pintura e um quarto é montagem. A pergunta “quanto sobra?” pede o tempo restante: 40 − 20 − 10 = 10 minutos.',
 'Pergunta primeiro; dados depois; representação em partes iguais em seguida.', ['Leitura','Leitura','Prática','Revisão'],'Quatro partes iguais representam os 60 minutos; ainda vamos descobrir a duração de cada parte.','A bússola da pergunta','Um problema fica mais claro quando sabemos o que ele pede.',[
 build('a01','Encontre o pedido','Qual peça mostra o que precisamos descobrir?',['Quanto tempo sobra para revisão?','O encontro dura 60 minutos.','A leitura usa metade.'],[0],'A pergunta pede o tempo restante, não o total.', 'choose'),
 build('a02','Guarde o total','Qual informação representa o encontro inteiro?',['60 minutos','Um quarto','Metade'],[0],'O inteiro de referência é o encontro de 60 minutos.','choose'),
 build('a03','Monte o caminho','Coloque em ordem o que fazer antes de calcular.',['Ler o que a pergunta pede','Marcar o total e as partes','Desenhar partes iguais'],[0,1,2],'Entender o pedido orienta a seleção dos dados e o desenho.'),
 build('a04','Uma informação ainda falta','Se alguém disser apenas “use um quarto”, o que falta para achar os minutos?',['A duração total','O nome do estudante','A cor do relógio'],[0],'Uma fração precisa de um total para determinar uma duração.','choose')])
room('Partes iguais','Ateliê das quatro partes','Caio · construtor de modelos','Vamos representar o encontro de 60 minutos com quatro peças do mesmo tamanho.',
 'O denominador 4 diz em quantas partes iguais dividimos o todo. Divida o total por 4. Depois confira juntando as quatro partes: elas precisam recuperar o total.',
 'Uma oficina de 48 minutos dividida em quatro partes tem 48 ÷ 4 = 12 minutos por parte. Quatro partes de 12 somam 48.',
 'Para achar um quarto, divida o tempo total por quatro.', ['? min','? min','? min','? min'],'Cada peça tem a mesma duração. O conjunto representa 60 minutos.','A régua das partes','Partes do mesmo inteiro precisam ter tamanhos iguais.',[
 num('a05','Descubra uma peça','60 minutos divididos em 4 partes iguais. Quantos minutos tem cada parte?',15,'60 ÷ 4 = 15 minutos.','Divida 60 por 4; não subtraia 4.'),
 build('a06','Monte a conta','Monte a divisão que encontra uma de quatro partes dos 60 minutos.',['60','÷','4'],[0,1,2],'A divisão reparte o total em quatro partes iguais.'),
 num('a07','Reconstrua o todo','Quatro peças de 15 minutos formam quantos minutos?',60,'4 × 15 = 60; voltamos ao total.','Junte quatro vezes 15 minutos.'),
 build('a08','Escolha um desenho justo','Qual divisão de 60 minutos representa quatro quartos?',['15 + 15 + 15 + 15','10 + 10 + 20 + 20','30 + 10 + 10 + 10'],[0],'Além de somar 60, as quatro partes precisam ser iguais.','choose')])
room('A metade','Biblioteca das duas partes','Nina · guardiã dos livros','A leitura ocupa metade do encontro de 60 minutos.',
 'Metade é uma de duas partes iguais. Na barra dividida em quatro, a metade ocupa duas peças. Você pode dividir 60 por 2 ou juntar dois quartos de 15 minutos.',
 'Metade de 48 minutos é 24. Na barra de quatro partes de 12, duas peças também dão 12 + 12 = 24 minutos.',
 'Metade corresponde a dois quartos do mesmo inteiro.', ['Leitura','Leitura','Livre','Livre'],'As duas primeiras partes, juntas, representam a metade do encontro.','A chave da metade','Representações diferentes podem indicar a mesma quantidade.',[
 num('a09','Separe o tempo de leitura','Qual é a metade de 60 minutos?',30,'60 ÷ 2 = 30 minutos.','Divida o total em duas partes iguais.'),
 num('a10','Conte as peças','Em uma barra de quatro quartos iguais, quantas peças formam a metade?',2,'Duas das quatro peças formam metade.', 'A metade ocupa duas de quatro partes.', 'peças'),
 build('a11','Ligue duas formas de dizer','Qual peça tem o mesmo valor que metade?',['Dois quartos do mesmo total','Um quarto do mesmo total','Quatro quartos do mesmo total'],[0],'2/4 e 1/2 representam a mesma parte do mesmo inteiro.','choose'),
 num('a12','Mude o total','Uma sessão diferente tem 80 minutos. Quanto é a metade desse novo total?',40,'80 ÷ 2 = 40 minutos.','Use o novo total, 80, e divida por 2.')])
room('Um quarto','Oficina das pequenas partes','Ravi · mestre das medidas','A prática usa um quarto do encontro de 60 minutos.',
 'Um quarto é uma de quatro partes iguais. Como cada peça tem 15 minutos, a prática dura 15 minutos. O número 4 indica a quantidade de partes, não a duração.',
 'Um quarto de uma atividade de 72 minutos é 72 ÷ 4 = 18 minutos. Em 40 minutos, um quarto é 10. O total muda o tamanho da parte.',
 'Um quarto = total ÷ 4. Escreva a unidade: minutos.', ['Livre','Livre','Prática','Livre'],'Uma das quatro peças iguais está reservada para prática.','O cristal do quarto','A fração só vira minutos quando conhecemos o todo.',[
 num('a13','Reserve a prática','Quanto é um quarto de 60 minutos?',15,'60 ÷ 4 = 15 minutos.','Use o total de 60 e divida em quatro partes.'),
 build('a14','O que significa o quatro?','Na expressão “um quarto”, o 4 indica o quê?',['Quatro partes iguais do todo','Quatro minutos obrigatórios','Quatro encontros diferentes'],[0],'O denominador indica a divisão do todo.','choose'),
 num('a15','Outro encontro','Quanto é um quarto de 100 minutos?',25,'100 ÷ 4 = 25 minutos.','Divida 100 por quatro.'),
 build('a16','Conserte a placa','Qual placa explica corretamente um quarto de 60 minutos?',['Uma de quatro partes iguais: 15 minutos','Quatro minutos porque aparece o número 4','Quinze partes de quatro encontros'],[0],'A explicação conecta o total, as partes iguais e a duração.','choose')])
room('O que sobra','Jardim do tempo livre','Lia · guia dos caminhos','Dos 60 minutos, 30 serão leitura e 15 serão prática. O restante será revisão.',
 'Some primeiro as durações usadas: 30 + 15 = 45. Depois retire esse tempo do total: 60 − 45 = 15. Na barra, a revisão ocupa a peça que ficou livre.',
 'Em uma oficina de 48 minutos, 24 são leitura e 12 são prática. Foram usados 36. Sobram 48 − 36 = 12 minutos.',
 'Tempo restante = total − soma dos tempos já usados.', ['15 leitura','15 leitura','15 prática','? revisão'],'Duas peças formam 30 minutos de leitura; uma peça forma a prática e a última, a revisão.','A folha do restante','Para descobrir o que sobra, precisamos saber o que foi usado.',[
 num('a17','Junte o que foi usado','Some 30 minutos de leitura e 15 de prática. Quantos minutos foram usados?',45,'30 + 15 = 45 minutos.','Some os dois tempos destinados às atividades.'),
 num('a18','Encontre a revisão','Dos 60 minutos, 45 já foram usados. Quantos sobram?',15,'60 − 45 = 15 minutos.','Tire 45 do total de 60.'),
 build('a19','Monte a estratégia','Coloque os passos na ordem para achar o restante.',['Somar leitura e prática','Subtrair a soma do total','Escrever o tempo de revisão'],[0,1,2],'Primeiro sabemos o que foi usado; depois encontramos a diferença.'),
 num('a20','Transfira a ideia','Uma sessão tem 80 minutos: 40 de leitura e 20 de prática. Quantos sobram para revisão?',20,'80 − (40 + 20) = 20 minutos.','Some 40 e 20; retire essa soma de 80.')])
room('Conferir','Observatório da conferência','Caio · conferente do relógio','Encontramos 30 minutos de leitura, 15 de prática e 15 de revisão. Vamos testar se a distribuição faz sentido.',
 'Somar as durações precisa recuperar o total. Mas isso não basta: cada parcela também deve corresponder à fração pedida. Uma distribuição pode somar 60 e reservar o tempo errado à leitura.',
 'Uma sessão de 48 minutos repartida em 24, 12 e 12 soma 48. Os 24 também são metade de 48, e os 12 são um quarto. As duas conferências combinam.',
 'Confira o total e confira o significado de cada parte.', ['15 leitura','15 leitura','15 prática','15 revisão'],'A soma é uma conferência; a correspondência com as frações é outra.','A lente da conferência','Somar corretamente não basta quando as partes estão trocadas.',[
 num('a21','Confira a soma','Qual é o total de 30 + 15 + 15 minutos?',60,'A soma recupera os 60 minutos.','Some as três durações.'),
 build('a22','Uma soma pode enganar','20 de leitura, 20 de prática e 20 de revisão somam 60. Isso atende à metade para leitura e um quarto para prática?',['Não: 20 não é metade de 60','Sim: basta somar 60','Sim: toda divisão é igual'],[0],'20 não corresponde à metade pedida para leitura nem ao quarto pedido para prática.','choose'),
 build('a23','Escolha a conferência completa','Qual ação verifica tanto o todo quanto as partes?',['Somar os tempos e comparar cada parte à fração pedida','Olhar somente a soma final','Comparar somente a cor das peças'],[0],'Verificamos duas condições: total e proporção de cada tarefa.','choose'),
 num('a24','Use o caminho de volta','Se cada quarto tem 15 minutos, quanto dá 4 × 15?',60,'A multiplicação recupera o total usado na divisão.','Repita 15 quatro vezes e some.')])
room('Novo total','Ponte dos outros encontros','Nina · guia da transferência','Uma nova sessão tem 120 minutos. Metade é leitura, um quarto é prática e o restante é revisão.',
 'A relação entre as partes permanece, mas os minutos mudam. Use o novo total em todas as contas. Não carregue a resposta de 60 minutos para um encontro de 120.',
 'Em 80 minutos, a metade é 40 e um quarto é 20. Sobram 20. A relação 2 peças, 1 peça e 1 peça continua a mesma.',
 'Mudou o total? Recalcule cada parte com o novo total.', ['Leitura','Leitura','Prática','Revisão'],'Aqui as quatro peças representam 120 minutos, e não 60.','O mapa da transferência','O procedimento pode ser reutilizado; os valores precisam ser recalculados.',[
 num('a25','Nova metade','Qual é a metade de 120 minutos?',60,'120 ÷ 2 = 60 minutos.','Divida o novo total por dois.'),
 num('a26','Novo quarto','Qual é um quarto de 120 minutos?',30,'120 ÷ 4 = 30 minutos.','Divida o novo total por quatro.'),
 num('a27','Novo restante','Em 120 minutos, usamos 60 para leitura e 30 para prática. Quanto sobra?',30,'120 − 60 − 30 = 30 minutos.','Some o usado e retire do total.'),
 build('a28','O que ficou igual?','Ao mudar de 60 para 120 minutos, o que permaneceu igual?',['A relação: metade, um quarto e restante','A duração de cada atividade em minutos','O número de minutos de revisão'],[0],'As frações são as mesmas, mas as quantidades de minutos mudam.','choose')])
room('Explicar','Torre do relógio reconstruído','Ravi · guardião da síntese','Agora você pode ajudar alguém a resolver um encontro de 100 minutos, com metade para leitura e um quarto para prática.',
 'Uma explicação clara diz qual é o total, mostra a operação e informa o que o resultado representa. Termine conferindo por outro caminho. Assim outra pessoa pode entender e testar sua resposta.',
 'Em 80 minutos, calculo 80 ÷ 2 = 40 para leitura e 80 ÷ 4 = 20 para prática. A revisão fica com 80 − 40 − 20 = 20. A soma 40 + 20 + 20 volta a 80.',
 'Diga o total, a operação, a unidade e como conferir.', ['Leitura','Leitura','Prática','Revisão'],'Última aplicação: as quatro peças representam 100 minutos.','O coração do relógio','Explicar é tornar o caminho compreensível e verificável.',[
 num('a29','Resolva um caso novo','Metade de um encontro de 100 minutos será leitura. Quantos minutos de leitura?',50,'100 ÷ 2 = 50 minutos.','Divida 100 por dois.'),
 num('a30','Encontre a última parte','No encontro de 100 minutos, 50 são leitura e 25 são prática. Quanto sobra para revisão?',25,'100 − 50 − 25 = 25 minutos.','Retire os dois tempos usados do total.'),
 build('a31','Reconstrua a explicação','Monte uma explicação em uma ordem que outra pessoa consiga acompanhar.',['O encontro tem 100 minutos','Metade é 50 e um quarto é 25','Sobram 25 para revisão','50 + 25 + 25 = 100 confirma o total'],[0,1,2,3],'Total, partes, restante e conferência formam uma explicação verificável.'),
 build('a32','A pergunta que evita o erro','Antes de dizer quantos minutos vale uma fração, o que você precisa perguntar?',['Qual é o tempo total deste encontro?','Qual era a resposta do encontro anterior?','Qual é a cor da sala?'],[0],'Toda fração precisa de um inteiro de referência. Você recuperou o relógio!','choose')])
data=dict(id='academia-dos-caminhos',version='1.0.0',title='Academia dos Caminhos',rooms=rooms,schoolRecord='Estudos Orientados · 7º ano. Organização da resolução de problemas com frações de duração: identificar pergunta e dados, representar partes iguais, calcular metade e um quarto, encontrar o restante e conferir total e proporções. Exploração com pistas, montagem e aplicação em novo contexto. Habilidade interdisciplinar: EF07MA12 — Resolver e elaborar problemas que envolvam as operações com números racionais. Fonte: BNCC, Matemática, Ensino Fundamental. Turma 172 · planejamento para 02/12/2026; aplicação a confirmar.')
reformulacoes={
'a04':'Qual informação falta quando alguém diz apenas “use um quarto”?',
'a05':'Calcule: 60 minutos divididos em 4 partes iguais. Quantos minutos tem cada parte?',
'a07':'Calcule o total de quatro peças de 15 minutos.',
'a10':'Quantas peças de uma barra com quatro quartos iguais formam a metade?',
'a12':'Calcule a metade de uma nova sessão de 80 minutos.',
'a13':'Calcule um quarto de 60 minutos.',
'a14':'O que o número 4 indica na expressão “um quarto”?',
'a15':'Calcule um quarto de 100 minutos.',
'a18':'Calcule quanto sobra de 60 minutos depois de usar 45.',
'a20':'Calcule quanto sobra de 80 minutos após 40 de leitura e 20 de prática.',
'a22':'Compare: 20 de leitura, 20 de prática e 20 de revisão somam 60. Isso atende à metade para leitura e um quarto para prática?',
'a24':'Calcule 4 × 15 para conferir o total de quatro quartos de 15 minutos.',
'a27':'Calcule quanto sobra de 120 minutos após 60 de leitura e 30 de prática.',
'a28':'O que permanece igual ao mudar o encontro de 60 para 120 minutos?',
'a29':'Calcule quantos minutos de leitura correspondem à metade de 100 minutos.',
'a30':'Calcule quanto sobra de 100 minutos após 50 de leitura e 25 de prática.',
'a32':'Qual pergunta você deve fazer antes de dizer quantos minutos vale uma fração?'}
for r in rooms:
 for t in r['tasks']:
  if t['id'] in reformulacoes:t['prompt']=reformulacoes[t['id']]
(OUT/'aventura.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
print('8 salas,',sum(len(r['tasks']) for r in rooms),'atividades')
