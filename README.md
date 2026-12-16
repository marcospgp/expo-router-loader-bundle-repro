# UI imports in route loader bundles

Each route returns `12` from its loader and renders the same price component.
Compare the three `λ Bundled` lines whose paths start with `app/`.

Run from the project root with Bun 1.4.4.

```sh
bun install --frozen-lockfile
CI=1 EXPO_NO_TELEMETRY=1 bun expo start --localhost --port 9347
```

Once Metro is ready, run in another terminal.

```sh
for route in fine mixed toplevel; do
  curl -fsS --max-time 120 -H 'Accept: text/html' -o /dev/null -w "$route HTTP %{http_code}\n" "http://127.0.0.1:9347/$route" || break
done
```

| Page | What changes | Loader modules observed |
| --- | --- | ---: |
| `/fine` | The helper lives in a file with no UI imports. | 2 |
| `/mixed` | The same helper shares a file with a React Native component. | 80 |
| `/toplevel` | The baseline route also calls `[5, 10].map(formatPrice)` at module scope. | 81 |

The route module counts exclude the separate renderer and web entry lines.
Press Ctrl+C in the first terminal to stop Metro.
