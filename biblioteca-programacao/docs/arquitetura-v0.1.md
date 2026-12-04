# Arquitetura v0.1 — Mundo aberto pedagógico
Status: proposta, sem implementação.
Camadas: entrada (teclado/toque) → simulação (movimento, colisões, NPCs, veículos) → missões e fases → apresentação (renderização, áudio, diálogos) → persistência e avaliação.
A aula fornece dados; o motor interpreta. A interface aplica a Biblioteca de Diagramação. Não acoplar regras curriculares ao motor gráfico.
NPCs: rotas simples, interação por proximidade, falas navegáveis. Diálogo: voltar sem reinício, avançar, repetir áudio, pular pergunta registrando pendência sem acerto. Fases: cenários realmente distintos, checkpoints, persistência. Controles: setas/WASD, espaço para pular, Enter para interagir, joystick e botões táteis equivalentes. Veículos: entrada/saída e direção. Acessibilidade: leitura em voz alta, modo de leitura simplificada e percurso alternativo; avaliação separada das mecânicas de destreza.
Primeiro protótipo: um bairro escolar, três NPCs, uma missão, um veículo e transição para segundo cenário. Testar em aparelhos reais antes de expandir.
