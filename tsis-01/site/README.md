# Darkhan — Learning & Engineering Portfolio

A single-page, static personal learning portfolio for TSIS #01. It presents education at KBTU, learning areas, academic projects, future goals, a public GitHub contact link, and a privacy statement in Kazakh, Russian, and English.

## Architecture

- `index.html` contains the semantic page structure and English fallback content.
- `style.css` provides the responsive dark navy and teal visual design, including keyboard focus states and reduced-motion support.
- `translations.js` contains the complete interface copy for `kk`, `ru`, and `en`.
- `app.js` switches language without changing the current URL fragment and runs the local-only message validation demonstration.

There are no frameworks, packages, remote fonts, images, tracking scripts, cookies, backend services, or data storage. The message field rejects blank or whitespace-only text and text longer than 500 Unicode code points, counted with JavaScript's `Array.from(value).length` (not user-perceived grapheme clusters). It is not a contact form: input is neither transmitted nor saved. The only contact method is the public [GitHub profile](https://github.com/Darics3).

## Run locally

From this directory, start Python's built-in static web server:

```powershell
py -m http.server 8000
```

If `py` is unavailable, use:

```powershell
python -m http.server 8000
```

Open <http://localhost:8000> in a browser. Stop the server with `Ctrl+C`. The files can also be opened directly as `index.html`, although using a local server more closely resembles static hosting.

## Static hosting

Upload the contents of this directory to the document root of a static HTTPS host. Keep all four source files together and preserve their filenames. No build or dependency-install step is required. The local message check remains in the visitor's browser; static hosting cannot deliver messages.

## Reuse

The site uses original markup, copy, and CSS and the system fonts available on the visitor's device. No third-party templates, libraries, icons, images, or font assets are bundled.
