# MMC — Motor Multiplayer Cooperativo v0.1
Núcleo experimental independente de transporte e renderização. Não conectado a servidores nem ao P01.
Objetivo: 2–4 participantes inicialmente; cada sala privada é criada por professor autenticado, com alunos admitidos por convite individual de curta duração. Não usar código de sala como autenticação. O servidor verifica identidade e associação à sala; nunca confiar em papel ou identificador enviado pelo cliente.
Fluxo: entrada autenticada → sala → comandos validados → estado compartilhado → renderização.
Cooperação: pistas distintas por participante, sinais predefinidos, metas coletivas e avaliação individual independente. Sem chat livre, voz, nomes reais, localização real ou listas públicas. Sem sincronizar notas. Salas efêmeras, encerramento pelo professor, remoção de participante, limites de mensagens e movimento no servidor.
Implementação inicial: reducer de sala, comandos de movimento, coleta cooperativa, sinais de ajuda e pausa/encerramento. Identidade/horário devem vir de transporte confiável. Sem rede, autenticação ou persistência reais. Não publicar para alunos antes de validar autorização, carga e privacidade.
