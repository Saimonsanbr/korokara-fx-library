# Korokara FX Library (Oficial)

Biblioteca central oficial de **Efeitos** e **Transições** (`.kfx`) para o **Korokara Studio**.

* **100% WebGL2 GLSL** — zero código executável de sistema (apenas `manifest.json`, `shader.glsl` e `thumb.webp`).
* **Licenças permissivas** (`MIT` / `BSD` / `CC0`), compatíveis com uso pessoal e comercial.
* **Streaming sob demanda:** o Korokara lê [`registry.json`](./registry.json), exibe as miniaturas leves (`thumb.webp`) e faz stream da animação (`preview.mp4`) apenas no hover. Ao instalar, o `.kfx` é salvo localmente em `StudioEditor/Effects/` ou `StudioEditor/Transitions/` e funciona **100% offline**.

## Estrutura

```text
korokara-fx-library/
├── registry.json        # Índice oficial lido pelo Korokara Studio
├── effects/<id>/        # <id>.kfx + thumb.webp + preview.mp4 + fontes
├── transitions/<id>/    # <id>.kfx + thumb.webp + preview.mp4 + fontes
└── scripts/             # Scripts de curadoria, validação WebGL2 e empacotamento .kfx
```

## Créditos & Licenças

* Transições curadas e adaptadas de [gl-transitions/gl-transitions](https://github.com/gl-transitions/gl-transitions) (licenças `MIT` / `BSD`, créditos individuais preservados em cada `manifest.json`).
* Efeitos WebGL2 oficiais criados/adaptados sob licença `MIT` para o Korokara Studio.
