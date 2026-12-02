# Primeiro trecho jogável — v0.1.0

Pedido: Prof. André, 02/12/2026. Piloto para discutir a direção, não aula integral e sem turma aplicada.

Protocolo: prompts/ADENDO_AULA_JOGAVEL_3_10_0.md. Implementação central: Biblioteca-de-Diagramacao/estacao/plataforma. A biblioteca anterior tinha caminhada, mas não saltos. Adaptador novo separado, parametrizado por conteudo.json; não altera Academia dos Caminhos nem migra sessões anteriores.

Roteiro: Clara apresenta missão → subir ao arquivo → recolher envelope → descobrir 1822 → entregar ao professor → visitar Helena → descobrir continuidade da escravidão e abolição legal de 1888 → levar cartão ao mural → três perguntas fáceis no final. Nenhum quiz libera um salto ou missão de percurso. O cenário escolar é ficcional; resumos não são documentos históricos reproduzidos.

Testes reais nesta execução: navegador percorreu diálogos, recolha de envelope, mochila, entrega a professor, nova missão, entrega final e três perguntas. Primeiro erro final provocado, correção e conclusão conferidos. A travessia assistida foi usada para conferir as missões; não se afirma percurso manual completo de saltos, nem teste em aparelho físico. Screenshot de cenário/diálogo inspecionado. Unitários do motor: colisão com caixa, salto que supera a caixa, aterrissagem em plataforma elevada, retorno seguro após queda e nenhuma progressão curricular por destreza isolada.

Áudio: botão de narração implementado com TTS do aparelho e texto alternativo; escuta humana não confirmada no navegador remoto. Quedas e ajuda não geram nota; este piloto não tem nota. Progresso e eventos locais, sem coleta/recebimento remoto.

Pendências para aula integral: validar em celular/Chromebook, revisão pedagógica e acessível em sala, desenvolver rota associativa inclusiva completa, ligar código/objetivo ao planejamento da turma, expandir fases e relatórios conforme o contrato integral. O piloto não muda a referência canônica.

Pesquisa de opções: Phaser MIT (motor web); Kenney New Platformer Pack CC0 (arte 2D, não jogo pronto); Kenney Platformer Kit CC0 (modelos3D); Kenney Starter Kit 3D Platformer (projeto Godot com controlador/saltos/plataformas, código MIT e ativos CC0). Nenhum desses pacotes está embutido neste piloto autoral; exigem integração/licenças dos arquivos efetivamente escolhidos.
