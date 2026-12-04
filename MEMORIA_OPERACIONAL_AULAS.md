# Memória operacional — produção de aulas

Prof. André de Oliveira Rodrigues · atualização 09/11/2026 · Prompt Mestre 3.9.0.

Antes de qualquer aula, ler integralmente `PROMPT_MESTRE_AULAS_DIGITAIS.md`, as seções 37 e 38 e `AGENTS.md`; consultar planejamentos, currículo e última aula confirmada. A fonte oficial é o repositório `AndredOR19/Arquiteturas-da-Aprendizagem`; conferir versão e hash. Não depender da conversa anterior para saber o padrão.

“Criar aulas” significa produzir pela Biblioteca de Diagramação e seus motores: aula principal, exemplos e apoio à leitura, todos com games e visual temático adequado à série; PDFs discentes com os apoios/jogos imprimíveis e aula expositiva docente pronta; testes, relatórios próprios, publicação Pages + Vercel e QR verificado. O professor não precisa repetir esses requisitos. Quantidades: 32, mínimo 64/padrão 96 e pelo menos 57, com avaliação separada.

Não aceitar produção independente, formulário como interface principal, mesmo cenário genérico em todas as matérias, PDF apenas textual ou opcionais sem games. Usar as quatro etapas AEE, D/R/E/L, fontes conferidas, pistas, recuperação limitada, transferência e acesso sem diagnóstico. Dados de alunos e guias permanecem privados.

Executar a ponte `automacoes/aulas/gerar.py` e o orquestrador privado `estacao/orquestrar_aulas.py`. Validar `politica-entrega.json` e o recibo com `contrato_entrega.py`. Não chamar compilado de concluído. Uma revisão do prompt não migra aulas antigas. Não inventar publicação, coleta, envio ou memória universal.

Estado inicial desta atualização: automação e bloqueios versionados; implantação remota depende da revisão configurada e das credenciais existentes. As cinco aulas de 09/11 exigem revisão temática/editorial adicional. Consultar os recibos reais, não este texto, para o estado de uma aula.

Conteúdo reutilizável: exibir somente série/componente/tema no acervo, aula, apoios e PDFs. Turma e data real de aplicação ficam apenas no relatório e painel interno. Não embutir uma data planejada na aula; preservar datas históricas e fontes. Separar conteúdo estável de aplicações independentes.

PDF do professor — regra expressa: O PDF do professor contém exclusivamente a aula expositiva pronta para ser falada antes de os estudantes entrarem nos percursos. Desenvolver conceitos, relações de causa e efeito e exemplos em texto contínuo e progressivo, adequado à série. AEE orienta internamente a clareza da explicação; não transformar o texto em checklist ou comandos ao professor. Não incluir planejamento por etapas/minutos, orientações do tipo ‘primeiro faça’, objetivos administrativos, metodologia, relatório dos jogos, métricas, gabarito ou avaliação. Relatórios, registros operacionais e gabaritos, quando necessários, são arquivos separados e não integram esse PDF. Identificar apenas série, componente e tema; sem turma ou data de aplicação. Nome padrão: Aula_Expositiva_Professor.pdf (ou Aulas_Expositivas_Professor.pdf em um lote).

Publicação permanente: entregar aulas inclui publicá-las tanto no Vercel quanto no GitHub Pages e verificar ambas as versões. ZIP/PDF local não encerra a entrega. A autorização para publicação das aulas já foi dada; não pedir confirmação rotineira. Falha em um destino deve ser corrigida, mantendo o outro como contingência e o estado real explícito.

Apoio não leitor — correção prioritária: Para estudantes que ainda não leem, preservar a aula associativa anterior, seu banco, sequência e relações entre imagens, objetos, palavras, letras, sílabas, montagem e frases/contextos. Pedir melhoria visual significa alterar somente apresentação: desenhos pertinentes, cores, textura, tipografia, composição e feedback visual, sem substituir a atividade por RPG ou aumentar a exigência de leitura. Acesso direto, uma relação por tela, botões grandes, escuta/repetição e mediação. Não exigir personagem, caminhada, NPC, mapa, inventário, leitura de missão ou memorização de controles para realizar esse apoio. A estética deve respeitar a idade, sem infantilização; atividade associativa é a mecânica adequada deste caminho. Jogos exploratórios continuam pertinentes às outras rotas, mas não são obrigação do apoio não leitor. Alteração de objetivo, palavras, banco, sequência ou mecânica requer pedido pedagógico explícito; não inferir tal autorização de ‘melhorar o layout’. Preservar registros anteriores em seu formato e identificar versões diferentes, sem reinterpretar respostas antigas.

Variação visual do apoio: cada tema recebe fundo/composição própria e desenhos claros dos objetos já usados. Não cumprir apenas recolorindo a mesma cena. A variação é visual, sem alterar banco, sequência, critérios ou acessibilidade.


Linguagem clara (seção 38, transversal): toda atividade segue VEJA → ENTENDA → VEJA UM EXEMPLO (outro caso) → AGORA É SUA VEZ → CONFERIR. Nenhum rótulo interno (Dado/Relação/Efeito/Limite, sustentado, alcance, extrapolar) chega à tela; comando com ação concreta e dados do caso; exemplo sempre com outros dados; resultado do próprio item só depois da primeira tentativa; primeiro erro em linha conta como tentativa. Rodar `python3 automacoes/aulas/validar_linguagem.py` antes de entregar: bloqueio objetivo impede a entrega; aviso exige revisão humana; zero alertas não prova compreensão — validar com um estudante ("Olhe esta atividade e me diga: o que você precisa fazer?") e registrar em `automacoes/aulas/linguagem-clara/OBSERVACAO_EM_SALA.md`. A produção é da Biblioteca de Diagramação; a clareza deve nascer no gerador conforme `linguagem-clara/CONTRATO_GERADOR.md`; `assets/clareza.js` é compatibilidade e a fábrica continua pendente até a integração ser implementada e testada.

## Revisão de clareza didática — prioridade de aplicação
Quando a turma compreendia o modelo anterior e encontra barreiras no percurso novo, reduzir a complexidade da interface antes de aumentar a cobrança. Nas cinco aulas reutilizáveis, ativar guidedClarity: entrada direta na atividade; uma associação por vez; comando em linguagem direta e reformulação cotidiana; modelo resolvido consultável; leitura em voz alta; blocos de quatro atividades, sem exigir o banco todo no encontro. Suspender tarefas extras por erro neste modo. Preservar as respostas já registradas, as fontes curriculares, os fundos temáticos e o apoio relacional antigo de imagens, palavras, letras e sílabas. O modelo é apoio, não atividade avaliada separadamente. A validação técnica não substitui observar se a turma passou a compreender. Esta diretriz prevalece sobre a recuperação automática e a navegação obrigatória no modo guiado. PDF docente permanece somente a exposição pronta.

### clareza-2 — linguagem para a idade, situação contada e correção visível
Se, mesmo no modo guiado, a turma não compreende o que fazer, o problema é a linguagem do banco exposta na tela, não a quantidade de cliques. Aplicar, nas cinco aulas reutilizáveis, uma camada de exibição (assets/clareza.js) que não altera o banco: títulos como pergunta ou ação ("Ligue cada pergunta à sua resposta", "Some tudo: qual é o total?", "Mude só uma coisa"); rótulos Dado/Relação/Efeito/Limite trocados por perguntas com ícone, específicas do componente (📌 O que aconteceu? 💡 Que ideia esse caso ensina? ➡️ O que veio depois? ⚠️ O que NÃO dá para concluir?); grupos de classificação em linguagem direta ("É verdade neste caso" / "Não dá para afirmar"); passos em primeira pessoa e numerados. Cada atividade abre com a situação do caso contada em duas a quatro frases simples, com ícones e áudio, mantendo o texto original a um toque. Exemplo resolvido aberto em todo o primeiro bloco; três registros de linguagem (instrução, reformulação cotidiana, fala informal); glossário das palavras difíceis presentes na tela. Após um erro, a opção certa fica destacada e o retorno a nomeia; associações mostram só as opções restantes; cada mecânica conta "Passo/Pergunta/Frase n de N"; atividades numéricas mostram a conta montada; a passagem de bloco tem um único botão. Registrar revisao_didatica "clareza-2" no manifesto e no relatório. Conteúdo, ids, respostas, PDFs e apoio relacional permanecem iguais; a validação técnica (640 atividades em DOM) não substitui observar a turma.


## Diretriz vigente — 96 associações variadas e fase 2 opcional (11/11/2026)
Ler obrigatoriamente [o adendo pedagógico 3.9.1 do Prompt Mestre](prompts/ADENDO_PERCURSO_INCLUSIVO_96_E_FRASES.md). O pedido expresso autoriza ampliar de 57 para 96 e variar bancos/situações em uma versão nova, preservando a metodologia associativa e as sessões anteriores. Depois das 96, oferecer fase 2 opcional de frases: 96 atividades em oito conjuntos de 12, com imagens, voz, exemplos e progresso/relatório próprios. Não confundir com as 96 do caminho curricular por exemplos. Variedade pedagógica e visual; não repetir o mesmo banco só para atingir contagem. A regra antiga de não alterar dados ao melhorar layout não proíbe esta alteração pedagógica explicitamente solicitada. Legados de 57 continuam identificados como legados; a instrução não migra a aula publicada. Estado: diretriz registrada; implementação e conferência de 96 + 96 pendentes.


## Progressão inclusiva vigente — 3.9.3 (15/11/2026)
Ler a atualização prevalente no [adendo inclusivo](prompts/ADENDO_PERCURSO_INCLUSIVO_96_E_FRASES.md): nas novas versões, fase 1 com 96 atividades em ordem: 48 de letras e correspondências (primeira metade), 24 de palavras e correspondências e 24 de frases e correspondências. Imagens, voz, exemplos de outro caso, mediação e apoio gradual. Frases já aparecem no fim da fase 1; a fase 2 de 96 continua opcional e independente. Preservar versões/sessões antigas e registrar retomadas; documentação não comprova implantação. Esta distribuição prevalece sobre a tabela anterior do adendo 3.9.1.

## Áudio dos museus — adendo 3.9.4 (15/11/2026)
Ler o [adendo de áudio do Prompt Mestre](prompts/ADENDO_AUDIO_MUSEUS_3_9_4.md) e laboratorios/PROTOCOLO_MUSEUS.md ao criar ou revisar museus. Passos opcionais, início mudo, deslocamento real e alternância L/R. Correção 3.9.5: carpete/veludo abafado substitui madeira; passada tranquila e intervalo mínimo de 480 ms, sem rajadas. Materiais automáticos e surround 3D são futuros. Separar testes automatizados, navegador, celular físico e confirmação de publicação.

## Regra permanente de consulta viva — adendo 3.9.6 (22/11/2026)
Toda IA/colaborador deve consultar **a cada pedido** o estado atual de `AndredOR19/Arquiteturas-da-Aprendizagem` E `AndredOR19/Biblioteca-de-Diagramacao`, respectivos prompts, histórico, modelos, contratos e revisões. Não se basear em memória ou respostas anteriores. Ler `prompts/ADENDO_EIE_VISUAL_JUVENIL_CONSULTA_OBRIGATORIA_3_9_6.md` e, na Biblioteca privada, `docs/DIRETRIZ-VISUAL-EIE-JUVENIL.md`. Criar aulas através dos motores oficiais, com experiência exploratória juvenil e cenários visuais no primeiro plano; rejeitar dashboard/formulários como estética primária. Confirmar separadamente funcionamento, GitHub Pages, Vercel e QR. Adendo documental não comprova implementação/homologação.

### Conferência visual antes de entregar uma aula imersiva
Abra o link que o aluno receberá, no GitHub Pages e na Vercel. Confira no navegador, em tela larga e estreita, que a primeira tela abre no cenário ilustrado e que os pontos de investigação ficam sobre os objetos. Mantenha o diário recolhido e os controles de som depois da exploração. Abra uma pista e confira o retorno à cena. Em revisão visual, preserve os desafios, a narração e o progresso já salvo. Confirme a versão publicada nos dois endereços antes de enviá-los ao professor.

### Registro para Escola RS em toda aula
Para toda aula nova ou revisada, aplicar o [adendo obrigatório 3.9.7](prompts/ADENDO_REGISTRO_ESCOLA_RS_3_9_7.md). Conferir título, turma, componente, data, texto copiável e códigos oficiais das habilidades efetivamente trabalhadas na própria aula e no acervo antes da entrega.

## Artefato aprovado — Exploração Visual em Camadas

Usar [Exploração Visual em Camadas](https://github.com/AndredOR19/Biblioteca-de-Diagramacao/blob/main/docs/AULAS-IMERSIVAS-EIE.md#exploração-visual-em-camadas) quando a atividade pedir que o estudante observe uma cena, inspecione um objeto e explique uma relação com base no que observou. Pode compor um dos 32 percursos da aula. Quando houver vínculo curricular, a atividade associada é que determina a conclusão do percurso.

### Ensinar antes de pedir resposta
A aula digital conduz o ensino. Aplicar a sequência situação concreta → explicação em linguagem cotidiana → exemplo resolvido com outros dados → prática curta → feedback que ensina. Conferir a sequência na experiência publicada, incluindo a recuperação. Ver [critério de conferência didática](prompts/ADENDO_EIE_VISUAL_JUVENIL_CONSULTA_OBRIGATORIA_3_9_6.md#a-própria-aula-precisa-ensinar).

## Implementações canônicas aprovadas pelo Prof. André

A revisão didática das turmas 172, 182 e 191 no commit `4cb5f548657e963b00b006ab363d01428189cd49` é a referência canônica vigente. Consultar os exemplos [172](https://github.com/AndredOR19/Arquiteturas-da-Aprendizagem/tree/4cb5f548657e963b00b006ab363d01428189cd49/aulas/23-11-2026-exploracao-imersiva-172), [182](https://github.com/AndredOR19/Arquiteturas-da-Aprendizagem/tree/4cb5f548657e963b00b006ab363d01428189cd49/aulas/23-11-2026-exploracao-imersiva-182) e [191](https://github.com/AndredOR19/Arquiteturas-da-Aprendizagem/tree/4cb5f548657e963b00b006ab363d01428189cd49/aulas/23-11-2026-exploracao-imersiva-191). Usar o comportamento aprovado como base para novas aulas e revisões, adaptando o conteúdo ao planejamento da turma.

- Ensinar na abertura, nos blocos e na recuperação: situação concreta, explicação em linguagem cotidiana, demonstração com exemplo resolvido de outro caso e só então prática. Manter a explicação revisável e disponível por áudio. Apresentar dados em representações adequadas, como tabelas com cabeçalhos e unidades.
- Verificar compreensão por uma ação breve, como escolha com evidência, associação ou montagem. A síntese escrita permanece opcional quando a atividade já oferece evidência suficiente. A abertura de uma pista sozinha não conclui um percurso.
- Preservar a exploração visual e a arena temática com personagens ilustrados, os 32 percursos principais, a recuperação adaptativa e a conclusão condicionada às atividades exigidas. Conferir o fluxo no material que chega ao estudante.

Somente um upgrade explicitamente aprovado pelo Prof. André pode substituir esta referência. Propostas e pilotos ficam separados até aprovação. Ao aprovar um upgrade, registrar neste ponto o novo commit e as diferenças em relação à versão anterior.


## Aula jogável — pedido expresso de 02/12/2026
Consultar [protocolo 3.10.0](prompts/ADENDO_AULA_JOGAVEL_3_10_0.md) em futuros pedidos “aula jogável”. O próprio jogo é a âncora cognitiva: diálogos curtos com ouvir opcional, missões jogáveis, saltos/plataformas, mensagens e objetos entre personagens/salas; descobertas reveladas durante as ações. Perguntas muito fáceis somente ao final. Preservar apoio associativo e acessibilidade motora; nenhum teste físico altera nota de História. O motor de caminhada anterior não implementa por si só plataforma: implementar/testar adaptador central. Registro documental não é implantação nem memória automática fora de consultas ao repositório.

## Lote jogável de quinta 03/12

Horário confirmado pelo professor: manhã192 História,171 Práticas Experimentais; tarde162 Práticas Experimentais,172 Estudos Orientados. Conteúdos e estados reais em projetos/quintas-jogaveis; adendo3.10.1. Não confundir com a grade de terça nem com a entrega172 de02/12.

## Decisão autoral permanente — visual e didática das aulas jogáveis
O Prof. André aprovou o visual-2 das quatro aulas jogáveis e determinou que não precise pedir novamente fundos elaborados e personagens escolares detalhados. Consultar sempre prompts/PROMPT_AULA_JOGAVEL.md (3.10.2), o lote aulas/quintas-jogaveis e o componente central. Nova exigência: linguagem extremamente simples para crianças, contexto antes das medidas/números, exemplo fácil e completo, botão/objeto/lugar/próxima ação explícitos. Incluir ajuda dentro dos diálogos sem penalizar. Não voltar a falas técnicas e soltas nem a cenário padrão de blocos. Registro documental não é memória universal: cada execução deve consultar essas fontes vivas.


## Próximas aulas jogáveis — 03/12/2026
Consultar prompts/PROMPT_AULA_JOGAVEL.md (3.10.3), seção 7. Priorizar montar estruturas, experimentar com efeitos visíveis e conversar para resolver situações, conforme o conteúdo. O professor restringiu estas novidades às próximas aulas. É requisito futuro: não declarar motor implementado nem alterar as quatro aulas atuais por este pedido. Manter linguagem extremamente simples, exemplo anterior à tarefa, acessibilidade e visual aprovado.


## Aula jogável 3.10.4 — passagens de luz
Consultar prompts/PROMPT_AULA_JOGAVEL.md, seção 8: lançar luz em blocos e alavancas, desviar de bolas e passagem assistida sem efeito na nota. Novas aulas somente; preservar as publicadas. Motor e integração opcional testados em software; publicação e conferência por aula são estados separados.


## Sexta-feira 04/12/2026 — grade confirmada e lote novo
Confirmação expressa do Prof. André em 03/12: manhã 1º–2º 192 Práticas Experimentais (Herbert), 3º 221 História, 4º–5º 182 Cultura Digital; tarde 1º–2º 161 Práticas Experimentais (Mariana), 3º–4º 211 História. Sem Ensino Religioso adicional neste lote. Esta confirmação não torna o horário permanentemente válido para outras datas.
Lote `aulas/passagens-de-luz`, prompt 3.10.4. Lançador de luz, blocos destrutíveis, alavanca e bolas são eventos motores sem efeito na avaliação. Cinco conteúdos com 32 missões cada; exemplos opcionais e apoio associativo em rotas separadas. 152 arquivos do lote conferidos nos dois destinos; teste de disparos e viewport móvel no navegador. Observação em sala e aparelho físico permanecem pendentes. Plano de Herbert não localizado; proposta metodológica identificada. Manter os arquivos antigos e suas sessões.


## Controles jogáveis — 3.10.5
Pedido do Prof. André: setas esquerda/direita para andar, cima/baixo para escadas e descida de plataforma, somente Espaço para pular, Enter para interagir/continuar e F para luz. Manter toque, foco nativo em botões/formulários e ajuda sem nota. Atualização compatível das cinco aulas de Passagens de Luz; IDs, respostas, bancos e progresso preservados. Consultar o prompt vigente e testar o motor central antes de novas produções.
