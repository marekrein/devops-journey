# Diagrams

Interactive diagrams for the runbooks, made with [Archify](https://github.com/tt-a1i/archify) (Apache-2.0).

- `diagrams/<id>.<type>.json` is the source. Edit it, not the generated files.
- `public/diagrams/<id>.html` is the interactive viewer; `<id>-light.svg` and `<id>-dark.svg` are the static fallbacks.
- Embed in a page with `<Diagram id="<id>" title="…" />` (`src/components/Diagram.astro`).

Rebuild after editing a source (`A` = path to a checkout of `archify/`):

```bash
export ARCHIFY_UPDATE_CHECK_DISABLED=1
cd diagrams
id=j01-launch; type=sequence        # file is <id>.<type>.json
node "$A/bin/archify.mjs" finalize "$type" "$id.$type.json" "../public/diagrams/$id.html" --quality showcase --json
node "$A/bin/archify.mjs" export-svg "$type" "$id.$type.json" "../public/diagrams/$id" --theme both --quality showcase
rm -f ../public/diagrams/*.json *.finalize*.json *.browser-check.json *.delivery.json   # receipts, not for publishing
bash ../scripts/sanitise-check.sh
```
