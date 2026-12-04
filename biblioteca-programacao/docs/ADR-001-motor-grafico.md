# ADR-001 — Motor gráfico experimental
Data: 2026-12-04. Estado: aceito para prototipagem, não validado.
Selecionar Babylon.js (Apache-2.0) como primeira opção 3D por integrar renderização, colisões e suporte a física. Three.js (MIT) permanece alternativa 3D; Phaser (MIT) alternativa 2D.
Fontes: https://www.babylonjs.com/specifications/ ; https://github.com/BabylonJS/Babylon.js ; https://github.com/mrdoob/three.js ; https://phaser.io/download/license
Usar WebGL inicialmente, sem exigir WebGPU. Fixar versão e lockfile após ensaio. Não incluir Havok inicialmente: colisões simples e direção cinemática bastam para P01.
Orçamento proposto: escala de renderização ajustável, sem sombras dinâmicas no modo leve, materiais compartilhados, instâncias para objetos repetidos, 30 FPS como meta e não garantia. Validar em Chromebook e Android reais. Se 3D não atingir desempenho aceitável, reduzir complexidade ou usar adaptador 2D. Não acoplar missões ao motor gráfico.
