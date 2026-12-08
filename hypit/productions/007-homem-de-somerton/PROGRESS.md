# Progresso

- [x] Roteiro (248 palavras) e narração Faber: `assets/narracao.wav`, 84,7 s.
- [x] WhisperX local preparado (modelo small + alinhamento pt). Alinhamento:
      build `bld_20261208T111015399Z_96D2383D52`, reutilizado em `runs/render.svrun`.
- [x] Componente `@arquivo/dossie` (packages/dossie) com 55 batidas presas a palavras.
- [x] Sons originais: `tools/sintetizar_sons.py` → `assets/som/`.
- [x] Revisão de quadros (drafts/frames/v1 a v4): sobreposições corrigidas.
- [x] Render final: build `bld_20261208T111538476Z_E9E24E1C57` (7,5 min). Arquivo
      `saida/007-homem-de-somerton-hypit.mp4`: 1080x1920, 30 fps, 86,2 s, -16,5 LUFS, pico -0,4 dB.
- [ ] Dono assistir e decidir: postar como está, ajustar, ou levar o formato para a rotina diária.
- Texto do post pronto em `POST.md`.

Observação: o Studio guarda o componente na memória. Depois de editar `packages/dossie`, reinicie o
`hypit studio` antes de tirar novos quadros.

Ferramentas: `tools/beats.py` imprime o quadro de cada Moment a partir do alinhamento exportado
(`hypit get <build> --output voz.alignment --to drafts/alignment`).
