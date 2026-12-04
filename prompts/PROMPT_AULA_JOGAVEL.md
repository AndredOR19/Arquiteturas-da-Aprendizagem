# Prompt vigente — Aula jogável
Versão pedagógica: **3.10.5**. Diretriz expressa do Prof. André, registrada nesta sessão de 02/12/2026 (Vacaria/RS).

## Consulta obrigatória em cada pedido
Leia este arquivo, AGENTS.md, MEMORIA_OPERACIONAL_AULAS.md e o Prompt Mestre na revisão atual de AndredOR19/Arquiteturas-da-Aprendizagem. Consulte também docs/AULAS-JOGAVEIS.md, docs/DIRETRIZ-VISUAL-EIE-JUVENIL.md e o motor estacao/plataforma na revisão atual de AndredOR19/Biblioteca-de-Diagramacao. Não depender da lembrança do chat. Use planos, currículo e horário confirmados. Fonte documental consultável não equivale a memória automática em qualquer conversa.

## 1. Visual aprovado: manter como referência
O professor aprovou os fundos ilustrados e personagens das quatro aulas de aulas/quintas-jogaveis, revisão visual-2, consultadas em 6181213b74945386402a9fbe6f84c43c1ea323bc. Compare o artefato efetivo e projetos/quintas-jogaveis/ARTE-VISUAL-2.json.
- Fundo próprio para o tema, com arquitetura, profundidade, luz, textura e objetos coerentes. A cena ocupa a tela; controles discretos. Não voltar ao cenário genérico de blocos como apresentação padrão.
- Personagens escolares detalhados: rosto, olhos, cabelo, roupa/uniforme, mochila e expressão. Retratos nos diálogos. Manter leitura clara da silhueta e o personagem apoiado no chão/plataforma.
- Arte pode ter aparência de 3D sem transformar o motor 2D em 3D. Fundos ficcionais são ambientação; fontes históricas e desenhos científicos exatos continuam identificados e separados.
- Arte e direção visual devem nascer no componente central. Fallback simples é contingência quando a imagem não carrega, não o resultado visual aprovado. Não substituir por esse fallback para facilitar uma nova produção.

## 2. Linguagem extremamente simples: regra permanente
O aluno não precisa conhecer o tema nem adivinhar o que fazer. Use palavras de crianças, frases curtas, uma ideia por fala e objetos do cotidiano. Não infantilizar a aparência ou a dignidade dos adolescentes. Um termo do currículo só aparece depois de uma explicação fácil; deve poder ser explicado novamente.
Nunca começar solto com uma medida, número, nome de processo ou ordem. Primeiro conte quem precisa de ajuda, o que quer fazer e por quê. Explique o objeto e a medida antes de calcular ou escolher. A mera troca de sinônimos não resolve uma situação incompreensível.

## 3. Sequência do diálogo que ensina
1. **Situação conhecida:** quem precisa de ajuda e o que está tentando fazer.
2. **Explicação fácil:** como a ideia funciona e por que ela ajuda nessa situação.
3. **Exemplo simples resolvido, de outro caso:** mostrar a ação e o resultado passo a passo.
4. **Agora é sua vez:** contar o caso atual com as informações necessárias, sem supor conhecimentos que não foram ensinados.
5. **Ação no jogo:** onde ir, qual objeto observar, qual botão usar, o que vai para a mochila e a quem entregar. Caminhar até o lugar não conclui a aprendizagem.
6. **Retorno que ensina:** dizer o que a ação mostrou; se não servir, explicar a relação e permitir refazer com ajuda.
A sequência pode ocupar várias falas curtas. Não transformar a primeira fala num parágrafo enorme nem apresentar todos os conceitos de uma vez.

### Modelo para tempo e medida
“Vamos ajudar Lia a separar um tempo para estudar. O relógio marca esse tempo em minutos. Em outro plano temos 20 minutos. Queremos duas partes iguais. Fazemos 20 dividido por 2. Cada parte fica com 10 minutos. Agora vamos olhar o plano desta missão. Ande até as peças. Perto da peça escolhida, use Interagir. Depois leve a peça ao professor.”
Escrever com espaços e números legíveis. Desenho e fala usam os mesmos dados do exemplo; o exemplo não revela a resposta avaliada do caso atual.

## 4. Recursos dentro da caixa de diálogo
Oferecer **Ouvir esta fala**, **Não entendi**, **Mostre um exemplo** e **Como faço no jogo?**. A ajuda explica de outro jeito, define palavras, mostra um desenho/modelo preciso ou os passos de controle. Retornar à mesma fala após a ajuda. Não avançar missão, aumentar nota, apagar respostas nem cobrar uma tentativa por pedir ajuda.
A representação usa o exemplo efetivamente explicado: duas partes para metade; quatro para quartos; identificação do total, unidade e resultado. Não colocar desenho bonito com dados diferentes da fala. Texto e mediação continuam disponíveis sem voz.

## 5. Jogabilidade e inclusão preservadas
A aventura ensina: conversar, explorar, saltar, recolher, transportar, usar descobertas e ajudar personagens. Perguntas muito fáceis somente no final. Evitar um questionário separado a cada obstáculo.
32 missões curriculares; exemplos e apoio conforme o contrato vigente. Apoio não leitor mantém associações diretas de imagens/letras/palavras/frases, com áudio e mediação, sem obrigatoriedade motora. Preservar a progressão 48+24+24 e a fase opcional de 96 quando adotadas. Não confundir assistência motora com aprendizagem ou nota.

## 6. Preservação, conferência e entrega
- Em revisão visual/de linguagem, preservar IDs, respostas, critérios, estado salvo e versões das sessões. Registrar uma revisão de apresentação sem reinterpretar as respostas antigas.
- Testar as ajudas: retorno à mesma fala, nenhum avanço/acerto por ajuda, exemplo diferente do caso, comandos concretos e entendimento do primeiro passo.
- Verificar cena, personagens, retratos, contraste e botões em tela larga e estreita. Preservar fallback e redução de movimento.
- O teste técnico não prova compreensão. Em sala, perguntar “O que você precisa fazer agora?” e “Onde você encontra a informação?”. Se não estiver claro, refazer a explicação.
- Publicar e conferir GitHub Pages e Vercel separadamente. Registro para Escola RS com habilidades; materiais docentes reservados. Não afirmar coleta/recebimento remoto se só há relatório local.

## Estado desta revisão
Diretriz autoral permanente, aplicável às próximas aulas jogáveis. O visual-2 é aprovado pelo professor. Os diálogos didatica-1 são a revisão solicitada para estas quatro aulas; a eficácia com estudantes continua a ser observada pelo professor. Não recertifica todo o acervo nem muda a referência geral de outras modalidades de aula.

## 7. Novas mecânicas para as próximas aulas — diretriz de 03/12/2026
Pedido do Prof. André: aplicar nas próximas produções; não alterar as quatro aulas atuais por esta diretriz. Esta seção define requisitos de implementação futura, não declara recursos já implementados no motor.

Priorizar três formas de aprender agindo, escolhidas conforme o objetivo curricular:
- **Montar estruturas:** encaixar ou organizar peças para construir algo que funcione. Exemplo: montar uma ponte com partes iguais para trabalhar frações. Oferecer seleção e encaixe por botões/teclado, além de eventual arraste.
- **Experimentar com resultados visíveis:** manipular uma variável e observar o efeito, podendo repetir e comparar. Exemplos: mover a luz e observar a sombra; trocar o revestimento de um recipiente e comparar a conservação do calor. Identificar simulações e suas simplificações; não inventar medições físicas.
- **Conversar para resolver situações:** ouvir necessidades dos personagens, escolher uma ação concreta, observar a consequência e poder rever a decisão. Em História, usar contexto e fontes; não reduzir conflitos históricos a uma única resposta moral descontextualizada.

Sequência obrigatória: situação cotidiana → explicação extremamente simples → exemplo resolvido diferente → ação do aluno → efeito visível → explicação do resultado. Não transformar as novas ações em perguntas de múltipla escolha a cada obstáculo. Perguntas fáceis ficam na retomada final.

Garantir TTS opcional, instruções curtas, ajuda sem penalização e alternativa sem rapidez, precisão motora ou arraste obrigatório. Não usar destreza como nota curricular. Mostrar a relação entre ação e conteúdo para evitar acertos por tentativa sem compreensão.

Implementar no componente central, testar e integrar à próxima aula adequada antes de declarar disponível. Preservar cenários/personagens aprovados, percursos inclusivos, relatórios e o progresso das aulas existentes. Atualizações em sessões existentes exigem compatibilidade explícita; esta autorização trata das próximas aulas.

## 8. Desviar, lançar luz e abrir passagens — 03/12/2026
Diretriz solicitada pelo professor para as próximas aulas, incluindo o lote de sexta-feira confirmado nesta sessão.
- Bolas rolando, blocos destrutíveis, alvos e alavancas distantes podem compor trechos de aventura. Usar lançador de luz; personagens escolares são parceiros, não alvos.
- Ensinar com fala simples: “Veja o bloco rachado. Fique perto dele, olhe para o bloco e use Lançar luz. Depois de três acertos, o caminho abre.” A alavanca recebe um acerto e altera uma plataforma.
- Controles por toque e teclado (F), mira assistida ativada inicialmente e botão “Abrir passagem com ajuda”. Possibilidade de repetir sem vidas limitadas, perda de descobertas ou cronômetro obrigatório. Avisar o trajeto das bolas; começar devagar.
- Colisão com bola retorna ao ponto seguro. Destruição, disparos, rapidez, saltos e assistência são eventos motores separados da avaliação curricular; nunca transformá-los em nota ou prova de compreensão.
- Preservar conteúdo, relatório, apoio associativo direto e sessões anteriores. Não impor plataforma, mira, combate ou desvio ao apoio não leitor. Não alterar automaticamente as aulas já publicadas.
- Implementar e testar no motor central: colisão dos disparos, limites/cadência, barreira removida também na física, alavanca/plataforma, persistência, pausa nos diálogos e alternativa assistida. Registrar publicação por aula separadamente.
Estado desta revisão: componente técnico passagens.mjs e integração opcional na fábrica preparados e testados em software; verificar publicação e interface de cada nova aula antes de anunciar pronta.


## Referência funcional — lote de sexta confirmado
As cinco aulas do lote `aulas/passagens-de-luz` usam o componente central opcional `estacao/plataforma/passagens.mjs`. Hub: https://arquiteturas-aulas.vercel.app/laboratorios/passagens-de-luz/ . Arquivos e endereços foram conferidos nos dois destinos; disparos, barreira e ajuda foram testados no navegador. Testes técnicos não comprovam aprendizagem nem homologação em aparelho físico. Aulas antigas continuam preservadas; a referência visual aprovada permanece a indicada na seção 1 até nova aprovação docente.

## 9. Controles de teclado e toque — 3.10.5
Pedido expresso do professor: mover e realizar ações sem depender do mouse.
| Controle | Ação |
|---|---|
| ← e → | Andar para os lados |
| ↑ e ↓ | Subir e descer escadas; ↓ também desce de uma plataforma |
| Espaço | Pular |
| Enter ou Enter numérico | Iniciar, conversar, pegar e entregar; continuar as falas |
| F | Lançar luz |

Separar salto e movimento vertical: ↑ não é atalho de pulo. Nas aulas de plataforma, o movimento vertical tem escadas visíveis; não prometer voo livre. Manter botões de toque para as mesmas ações, pistas de controle e alternativa assistida.
Enter avança uma fala por acionamento, sem repetição automática e sem dupla ativação. Em botões, links, campos, menus e checagens finais, preservar o funcionamento nativo do teclado e o foco; não converter Enter em acerto automático. Depois de uma ação no mundo, devolver o foco ao jogo quando não houver diálogo ou painel.
Preservar missões, respostas, bancos inclusivos, versões de conteúdo, nota e progresso salvo. Mudança de controle não autoriza refazer a avaliação nem migrar o apoio associativo para plataforma. Conferir teclado, toque, subida/descida, salto, diálogo, entrega, foco e publicação. Motor reutilizável e cinco aulas de Passagens de Luz atualizados; outras aulas legadas não são migradas automaticamente.
