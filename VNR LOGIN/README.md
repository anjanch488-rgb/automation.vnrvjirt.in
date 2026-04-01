## April Fool login prank (local-only)

This is a **lookalike login page** that shows a big **APRIL FOOL** message when someone clicks **Log In**.

**Important:** It does **not** send, store, or log any credentials (no network calls, no localStorage).

### Run it

- **Simplest**: double-click `index.html` to open in a browser.

- **Better (recommended)**: serve it locally so it behaves like a normal site.

### Add PNG images

Drop PNGs into `assets/` with these names:

- `assets/background.png` (page wallpaper)
- `assets/logo.png` (top-left logo)

Then refresh the page.

#### Option A: Python

```bash
python -m http.server 5173
```

Then open `http://localhost:5173`.

#### Option B: Node (npx)

```bash
npx serve .
```

### Share with friends on the same Wi‑Fi (LAN)

1. Run the server (Python or Node) on your PC.
2. Find your PC’s local IP (example: `192.168.1.20`).
3. On their device, open: `http://<your-ip>:5173`

