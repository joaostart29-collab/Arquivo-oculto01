# @arquivo/dossie

Cena única de "dossiê" para o Arquivo Oculto: mesa escura, papéis, carimbos, máquina de escrever,
contador de pistas, flash de corte, granulação e aproximação lenta. Tudo é função do número do
quadro, então o render é determinístico.

```svml
<dossie:Dossie id="dossie" timeline={program.timeline} within={canvas.bounds} during={program.window}
  font={display-font} mono={mono-font} serif={serif-font} caso="007">
  <dossie:Beat name="s01" at={b-s01}/>
  ...
</dossie:Dossie>
```

- `src/scenes.js`: o HTML das 12 cenas. Cada elemento usa `data-in` (batida), `data-anim`
  (fade, rise, drop, pop, stamp, slideL, slideR, type, draw, grow, none), `data-delay`, `data-dur`,
  `data-out`, `data-outmode="dim"` e `data-r` (rotação de repouso).
- `src/client.js`: o motor que roda na página de render.
- `src/render.js`: estilos e montagem do VisualTrack; `src/art.js`: texturas e o contorno da Austrália.

As batidas `s01` a `s12` marcam o início de cada cena; as pistas são `tamam`, `rubaiyat`, `codigo`,
`telefone` e `cabelo`.
