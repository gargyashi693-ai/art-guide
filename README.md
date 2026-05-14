# Brushwork

A guidance site for hobby painters who can picture the painting clearly but
freeze at the blank canvas.

Describe your vision (or upload a rough sketch), pick a medium, and Brushwork
generates a tailored painting plan: a six-colour palette, sketch-stage
composition steps, base-layer technique for your chosen medium, concrete
colour-mixing recipes, a form-modelling sequence for shadows and highlights,
and effect techniques (wet-into-wet, scumbling, sgraffito, burnishing…).

When you only describe the scene, Brushwork composes an SVG impression of it
from the detected subject and mood so you have a loose reference to paint
against.

## Run it

It's a static site — no build step, no dependencies.

```
open index.html
```

Or serve it locally if you prefer:

```
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

- `index.html` — page structure (hero, input form, results, "how it works").
- `styles.css` — typography, layout, print styles.
- `script.js` — upload preview, subject/mood detection, guide rendering, generative SVG references.
