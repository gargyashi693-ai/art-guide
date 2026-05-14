(() => {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // ---------- Sketch upload ----------
  const sketchInput = $('#sketch');
  const sketchPreview = $('#sketch-preview');
  const sketchImg = $('#sketch-img');
  const clearBtn = $('#clear-sketch');
  let uploadedDataUrl = null;

  sketchInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadedDataUrl = ev.target.result;
      sketchImg.src = uploadedDataUrl;
      sketchPreview.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
  });

  clearBtn.addEventListener('click', () => {
    uploadedDataUrl = null;
    sketchInput.value = '';
    sketchPreview.classList.add('hidden');
  });

  // ---------- Subject + mood detection ----------
  const SUBJECTS = [
    { id: 'landscape', keywords: ['mountain','mountains','lake','river','forest','tree','trees','valley','hills','meadow','field','countryside','cabin','waterfall','pine','pines'] },
    { id: 'seascape',  keywords: ['ocean','sea','beach','waves','wave','shore','coast','lighthouse','sailboat','boat','harbour','harbor'] },
    { id: 'sunset',    keywords: ['sunset','sunrise','dusk','dawn','golden hour','twilight'] },
    { id: 'nightsky',  keywords: ['night','moon','stars','starry','galaxy','milky way','aurora','constellation'] },
    { id: 'floral',    keywords: ['flower','flowers','rose','roses','sunflower','tulip','bouquet','petal','petals','lavender','daisy'] },
    { id: 'portrait',  keywords: ['portrait','face','woman','man','girl','boy','child','eye','eyes','hair','self portrait'] },
    { id: 'animal',    keywords: ['cat','kitten','dog','puppy','bird','owl','horse','fish','butterfly','deer','wolf','fox','rabbit','elephant','tiger','lion'] },
    { id: 'stilllife', keywords: ['fruit','apple','lemon','vase','bottle','cup','teacup','book','flowers in a vase','table'] },
    { id: 'cityscape', keywords: ['city','street','building','buildings','town','village','skyline','alley','rooftop','window'] },
    { id: 'abstract',  keywords: ['abstract','geometric','pattern','shapes','minimal','flowing','swirls'] },
  ];

  const MOODS = [
    { id: 'misty',     keywords: ['misty','fog','foggy','hazy','soft','dreamy','ethereal'] },
    { id: 'warm',      keywords: ['warm','golden','sunny','glow','glowing','amber','cozy'] },
    { id: 'cool',      keywords: ['cool','cold','blue','wintry','icy','frosty','snow','snowy'] },
    { id: 'dramatic',  keywords: ['dramatic','stormy','dark','moody','bold','intense','contrast'] },
    { id: 'vibrant',   keywords: ['vibrant','bright','colorful','colourful','vivid','saturated'] },
    { id: 'muted',     keywords: ['muted','pastel','quiet','calm','peaceful','soft palette'] },
  ];

  function detect(text, table) {
    const t = (text || '').toLowerCase();
    let best = null, bestScore = 0;
    for (const item of table) {
      let score = 0;
      for (const k of item.keywords) {
        if (t.includes(k)) score += 1;
      }
      if (score > bestScore) { bestScore = score; best = item.id; }
    }
    return best;
  }

  // ---------- Palettes (per subject) ----------
  const PALETTES = {
    landscape: [
      { name: 'Sap green',       hex: '#5b7a3a' },
      { name: 'Burnt sienna',    hex: '#8a4a2a' },
      { name: 'Ultramarine',     hex: '#2e4a8a' },
      { name: 'Yellow ochre',    hex: '#c79a3b' },
      { name: 'Titanium white',  hex: '#f5f1e6' },
      { name: 'Payne\'s grey',   hex: '#3b424d' },
    ],
    seascape: [
      { name: 'Cerulean blue',   hex: '#2a6f97' },
      { name: 'Phthalo turquoise', hex: '#1f8a8a' },
      { name: 'Yellow ochre',    hex: '#c79a3b' },
      { name: 'Raw umber',       hex: '#6b4f2c' },
      { name: 'Titanium white',  hex: '#f5f1e6' },
      { name: 'Payne\'s grey',   hex: '#3b424d' },
    ],
    sunset: [
      { name: 'Cadmium yellow',  hex: '#f4c542' },
      { name: 'Cadmium orange',  hex: '#e87f3a' },
      { name: 'Alizarin crimson',hex: '#a01e3c' },
      { name: 'Dioxazine purple',hex: '#5a3a7a' },
      { name: 'Ultramarine',     hex: '#2e4a8a' },
      { name: 'Titanium white',  hex: '#f5f1e6' },
    ],
    nightsky: [
      { name: 'Prussian blue',   hex: '#1b3a5b' },
      { name: 'Dioxazine purple',hex: '#3a2a5a' },
      { name: 'Payne\'s grey',   hex: '#2a2e3a' },
      { name: 'Titanium white',  hex: '#f5f1e6' },
      { name: 'Cadmium yellow',  hex: '#f4c542' },
      { name: 'Alizarin crimson',hex: '#7a1e3c' },
    ],
    floral: [
      { name: 'Quinacridone rose', hex: '#c2185b' },
      { name: 'Cadmium yellow',    hex: '#f4c542' },
      { name: 'Sap green',         hex: '#5b7a3a' },
      { name: 'Dioxazine purple',  hex: '#5a3a7a' },
      { name: 'Titanium white',    hex: '#f5f1e6' },
      { name: 'Burnt umber',       hex: '#4a2f1a' },
    ],
    portrait: [
      { name: 'Yellow ochre',     hex: '#c79a3b' },
      { name: 'Burnt sienna',     hex: '#8a4a2a' },
      { name: 'Alizarin crimson', hex: '#a01e3c' },
      { name: 'Ultramarine',      hex: '#2e4a8a' },
      { name: 'Titanium white',   hex: '#f5f1e6' },
      { name: 'Ivory black',      hex: '#1a1a1a' },
    ],
    animal: [
      { name: 'Burnt sienna',    hex: '#8a4a2a' },
      { name: 'Yellow ochre',    hex: '#c79a3b' },
      { name: 'Raw umber',       hex: '#6b4f2c' },
      { name: 'Payne\'s grey',   hex: '#3b424d' },
      { name: 'Titanium white',  hex: '#f5f1e6' },
      { name: 'Ivory black',     hex: '#1a1a1a' },
    ],
    stilllife: [
      { name: 'Cadmium red',     hex: '#c83a2a' },
      { name: 'Cadmium yellow',  hex: '#f4c542' },
      { name: 'Sap green',       hex: '#5b7a3a' },
      { name: 'Burnt umber',     hex: '#4a2f1a' },
      { name: 'Titanium white',  hex: '#f5f1e6' },
      { name: 'Ivory black',     hex: '#1a1a1a' },
    ],
    cityscape: [
      { name: 'Payne\'s grey',   hex: '#3b424d' },
      { name: 'Burnt sienna',    hex: '#8a4a2a' },
      { name: 'Yellow ochre',    hex: '#c79a3b' },
      { name: 'Ultramarine',     hex: '#2e4a8a' },
      { name: 'Titanium white',  hex: '#f5f1e6' },
      { name: 'Alizarin crimson',hex: '#a01e3c' },
    ],
    abstract: [
      { name: 'Cadmium yellow',   hex: '#f4c542' },
      { name: 'Magenta',          hex: '#c2185b' },
      { name: 'Phthalo turquoise',hex: '#1f8a8a' },
      { name: 'Dioxazine purple', hex: '#5a3a7a' },
      { name: 'Titanium white',   hex: '#f5f1e6' },
      { name: 'Ivory black',      hex: '#1a1a1a' },
    ],
    default: [
      { name: 'Ultramarine',     hex: '#2e4a8a' },
      { name: 'Burnt sienna',    hex: '#8a4a2a' },
      { name: 'Yellow ochre',    hex: '#c79a3b' },
      { name: 'Sap green',       hex: '#5b7a3a' },
      { name: 'Titanium white',  hex: '#f5f1e6' },
      { name: 'Payne\'s grey',   hex: '#3b424d' },
    ],
  };

  // ---------- Guide content ----------
  const SKETCH_STEPS = {
    landscape: [
      'With a light pencil (2H), divide the canvas into thirds. Place the horizon on the lower third for a big sky, or upper third for a sweeping foreground.',
      'Block in the major shapes as simple silhouettes: a triangle for the mountain, a soft curve for the hill, a horizontal band for the lake. No detail yet.',
      'Mark the focal point — the cabin, the brightest peak, the lone tree — with a tiny "x". Everything else should lead the eye there.',
      'Sketch the foreground last, and lighter than you think. It should frame the scene, not compete with it.',
    ],
    seascape: [
      'Draw the horizon line first — use a ruler if it helps. A crooked horizon is the one mistake the eye always catches.',
      'Mark wave lines as gentle curves. They get smaller and closer together as they recede toward the horizon.',
      'Sketch any rocks, boats or figures as simple geometric shapes. Save details for paint, not pencil.',
    ],
    sunset: [
      'Place the horizon low — sunsets are about the sky. Aim for the lower third of the canvas.',
      'Draw the sun as a soft circle, slightly above the horizon. Don\'t centre it; the rule of thirds applies here too.',
      'Sketch any silhouettes (trees, buildings, figures) as flat dark shapes — you\'ll paint them last in near-black.',
    ],
    nightsky: [
      'Use a dark canvas or tone your surface with a thin wash of Payne\'s grey before sketching.',
      'Plan the position of the moon or focal stars with light chalk or white pencil.',
      'Sketch the horizon and any landforms as simple silhouettes — detail will disappear into shadow anyway.',
    ],
    floral: [
      'Start with the centre of the bloom: a small circle for the heart of the flower.',
      'Add petals as soft, overlapping ovals radiating outward. Vary their angles — perfect symmetry looks artificial.',
      'Sketch the stem and any leaves as flowing lines, not stiff straight ones.',
      'Lightly mark where the strongest light hits, so you remember to leave it un-painted later.',
    ],
    portrait: [
      'Draw an oval for the head, then divide it with a vertical line (centre of face) and horizontal line (eye line, halfway down).',
      'Place the eyes on the horizontal line, one eye-width apart. The bottom of the nose sits roughly halfway between the eye line and the chin.',
      'The mouth sits about a third of the way between the nose and chin. Sketch lightly — you\'ll refine endlessly.',
      'Block in the hair and shoulders as simple shapes. Resist detailing eyes or lips until the painting stage.',
    ],
    animal: [
      'Break the animal into two or three big shapes — usually a circle for the head and an oval for the body.',
      'Mark the eye, nose, and ear positions with light dots. Eyes are usually placed about halfway down the head.',
      'Sketch the direction of fur or feathers with quick, light strokes. You\'ll follow these later with the brush.',
    ],
    stilllife: [
      'Lightly draw the table line so objects have somewhere to sit.',
      'Block in each object as a simple geometric form: spheres, cylinders, boxes. Get the proportions right first.',
      'Note where the light source is coming from with a small arrow in the margin — every shadow will follow it.',
    ],
    cityscape: [
      'Find your vanishing point on the horizon and lightly draw guide lines radiating from it for all parallel edges.',
      'Block in each building as a simple box. Heights vary — keep your eye on the silhouette against the sky.',
      'Save windows, signs and people for the final detail pass.',
    ],
    abstract: [
      'Decide your composition first: a strong diagonal, a central focus, or a quiet grid?',
      'Lightly map the main shapes or colour zones. You can be loose, but a plan beats panic later.',
      'Mark the area where the eye should land — every other element should support it.',
    ],
    default: [
      'Block in your largest shapes first. Squint at your reference — the squint reveals shapes, not details.',
      'Place the focal point off-centre using the rule of thirds.',
      'Keep pencil pressure light. You want guides, not grooves.',
    ],
  };

  const BASE_STEPS_BY_MEDIUM = {
    watercolor: [
      'Wet the area for your largest washes with clean water first. Watercolour loves a damp surface.',
      'Mix more paint than you think you need — running out mid-wash leaves a hard line.',
      'Paint lightest tones first, leaving the white of the paper for your brightest highlights. You cannot undo a wash.',
      'Work background to foreground. Let each layer dry fully before glazing the next.',
    ],
    acrylic: [
      'Start with a thin "imprimatura" — a wash of burnt sienna or raw umber thinned with water — to kill the white panic.',
      'Block in your darkest darks and lightest lights first to set the range. Mid-tones come last.',
      'Acrylic dries fast. Work in small sections and keep a spray bottle handy to extend working time.',
      'Don\'t worry about coverage on layer one. You will paint over almost everything.',
    ],
    oil: [
      'Tone the canvas with a thin wash of burnt umber and turpentine. Let it dry to the touch.',
      'Block in the big shapes thinly — "fat over lean" means thin layers first, thick layers later.',
      'Work background to foreground. Oils stay wet for days, so you can blend confidently.',
      'Hold your brush further down the handle than feels natural — you\'ll loosen up.',
    ],
    gouache: [
      'Gouache works light-over-dark, so you can correct mistakes by painting over them.',
      'Mix your paint to the consistency of single cream — too watery and it streaks, too thick and it cracks.',
      'Paint flat shapes first, then build mid-tones, then add the brightest highlights last.',
    ],
    pencil: [
      'Build colour in light layers — never press hard on the first pass.',
      'Lay down the lightest colour first, then layer richer hues on top. Pencil is glaze-like.',
      'Use circular strokes for smooth areas and directional strokes to suggest texture (fur, grass, hair).',
    ],
  };

  const MIXING_TIPS_BY_SUBJECT = {
    landscape: [
      '<strong>Distant greens:</strong> sap green + a touch of ultramarine + white. Cooler and softer than foreground greens.',
      '<strong>Foreground greens:</strong> sap green + yellow ochre + a hint of burnt sienna. Warmer and earthier.',
      '<strong>Sky:</strong> ultramarine + a whisper of alizarin crimson + lots of white at the horizon. Pure ultramarine at the zenith.',
      '<strong>Shadows on snow or rocks:</strong> ultramarine + burnt sienna. The classic "chromatic grey" that beats black every time.',
    ],
    seascape: [
      '<strong>Deep water:</strong> ultramarine + a tiny touch of burnt sienna for depth. Avoid pure black.',
      '<strong>Shallow water:</strong> phthalo turquoise + cerulean + white. Add a drop of yellow ochre near sand.',
      '<strong>Wet sand:</strong> yellow ochre + burnt sienna + a touch of ultramarine.',
      '<strong>Sea foam:</strong> titanium white tinted with the surrounding water colour, never pure white.',
    ],
    sunset: [
      '<strong>The glow near the sun:</strong> cadmium yellow + white. Almost pure.',
      '<strong>Mid-sky orange:</strong> cadmium yellow + cadmium orange + a touch of alizarin crimson.',
      '<strong>The pink band:</strong> alizarin crimson + white + a hint of dioxazine purple.',
      '<strong>The cool upper sky:</strong> dioxazine purple + ultramarine + white. Lets the warm tones glow by contrast.',
    ],
    nightsky: [
      '<strong>Deep night blue:</strong> Prussian blue + dioxazine purple. Skip black; it deadens the sky.',
      '<strong>Glow around the moon:</strong> titanium white + a whisper of yellow ochre, scumbled softly.',
      '<strong>Star sparkle:</strong> pure titanium white, flicked from a stiff brush. Vary the size for realism.',
      '<strong>Aurora or nebula:</strong> phthalo turquoise + dioxazine purple, blended wet-into-wet.',
    ],
    floral: [
      '<strong>Petal shadows:</strong> the petal\'s own colour + a touch of its complement. Red petals get a hint of green in their shadows.',
      '<strong>Leaf greens:</strong> sap green + yellow ochre for sunlit areas, sap green + dioxazine purple for shadowed ones.',
      '<strong>White petals:</strong> never pure white. Use white + a hint of yellow ochre or violet for warmth or coolness.',
      '<strong>Stem brown:</strong> sap green + alizarin crimson. A natural living-plant brown.',
    ],
    portrait: [
      '<strong>Base skin tone:</strong> yellow ochre + alizarin crimson + titanium white. Adjust ratio for warmth or coolness.',
      '<strong>Shadow skin:</strong> base mix + ultramarine + a touch of burnt sienna. Never grey or black.',
      '<strong>Lip colour:</strong> alizarin crimson + a touch of burnt sienna + white. Add more red toward the centre.',
      '<strong>Eye whites:</strong> titanium white + a hint of ultramarine + a hint of yellow ochre. Pure white kills the realism.',
    ],
    animal: [
      '<strong>Warm fur (browns, tans):</strong> burnt sienna + yellow ochre + a touch of white.',
      '<strong>Cool fur (greys):</strong> Payne\'s grey + white + a hint of burnt sienna to avoid a dead grey.',
      '<strong>Black fur:</strong> ultramarine + burnt umber. Reads as black, but full of life.',
      '<strong>Eye highlight:</strong> a single dot of pure white. Place it consistently on every eye.',
    ],
    stilllife: [
      '<strong>Red apple:</strong> cadmium red + alizarin crimson for the shadow side, cadmium red + yellow + white for the lit side.',
      '<strong>Lemon yellow:</strong> cadmium yellow pure on the lit side; cadmium yellow + a touch of sap green in shadow.',
      '<strong>Ceramic shadow:</strong> Payne\'s grey + a touch of the object\'s local colour. Coloured shadows look real.',
      '<strong>Cloth folds:</strong> base colour + ultramarine in shadow, base colour + yellow ochre + white where light hits.',
    ],
    cityscape: [
      '<strong>Warm brick:</strong> burnt sienna + yellow ochre + a touch of alizarin.',
      '<strong>Cool concrete:</strong> Payne\'s grey + white + a hint of yellow ochre.',
      '<strong>Window glow at dusk:</strong> cadmium yellow + a touch of orange — small dabs, never lines.',
      '<strong>Wet pavement reflections:</strong> mirror the colour above it, slightly darker and broken into horizontal strokes.',
    ],
    abstract: [
      '<strong>Limit your palette:</strong> three colours plus white go further than ten muddy ones.',
      '<strong>Build harmony with one common colour:</strong> add a touch of yellow ochre to every mix and the whole piece feels unified.',
      '<strong>Use complements for energy:</strong> red against green, blue against orange, purple against yellow — but use one to dominate, one to accent.',
    ],
    default: [
      '<strong>Avoid pure black:</strong> mix ultramarine + burnt sienna for a richer "near black" that has life in it.',
      '<strong>Avoid pure white:</strong> tint with a drop of yellow ochre (warm light) or ultramarine (cool light).',
      '<strong>Greys with character:</strong> mix two complements (blue + orange, red + green) for living, coloured greys.',
      '<strong>Test on a scrap first:</strong> paint dries darker (acrylic, gouache) or lighter (watercolour). Know your medium.',
    ],
  };

  const SHADING_STEPS = [
    'Identify your light source — one direction, one decision. Every shadow on the painting must agree with it.',
    'Establish your <strong>mid-tone</strong> first across the whole subject. This is the "true" local colour.',
    'Add the <strong>shadow side</strong> next with a darker, slightly cooler mix. Shadows usually lean blue or purple, never grey.',
    'Add the <strong>core shadow</strong> — the darkest band where the form turns away from the light. It\'s a narrow stripe, not a wash.',
    'Bring in <strong>reflected light</strong> on the shadow side, very subtle. It keeps the shadow from looking flat and dead.',
    'Place the <strong>highlight</strong> last and with restraint. One bright spot beats five competing ones.',
    'Step back. Squint. If the form reads as round/solid from across the room, you\'re done. If not, deepen the shadow — never brighten the highlight.',
  ];

  const EFFECTS_BY_MEDIUM = {
    watercolor: [
      '<strong>Wet-into-wet:</strong> drop colour into a damp area for soft, dreamy edges. Perfect for skies and mist.',
      '<strong>Lifting:</strong> blot wet paint with a clean tissue for clouds, highlights, or to fix mistakes.',
      '<strong>Salt texture:</strong> sprinkle table salt on a wet wash — magical starbursts when it dries.',
      '<strong>Dry brush:</strong> drag a barely-loaded brush across dry paper for grass, fur, or rough rock texture.',
    ],
    acrylic: [
      '<strong>Glazing:</strong> thin paint with medium and layer over dry colour to deepen shadows or unify a passage.',
      '<strong>Scumbling:</strong> drag opaque paint lightly over a dry colour, letting the under-layer peek through. Beautiful for clouds, fur, weathered walls.',
      '<strong>Palette knife:</strong> apply thick paint with a knife for impasto highlights — snow, sparkle, broken light.',
      '<strong>Spatter:</strong> flick a toothbrush loaded with paint for stars, sand, or rain.',
    ],
    oil: [
      '<strong>Blending:</strong> use a soft, dry brush to gently merge wet edges. Oils give you all day.',
      '<strong>Glazing:</strong> apply transparent layers of colour over a dry under-painting for luminous depth.',
      '<strong>Impasto:</strong> thick paint applied with a knife or stiff brush — catches real light and adds dimension.',
      '<strong>Sgraffito:</strong> scratch into wet paint with the end of your brush for fine lines (hair, grass, wood grain).',
    ],
    gouache: [
      '<strong>Layering opaque over dark:</strong> use it to add stars, highlights, or reclaim lost light areas.',
      '<strong>Dry brush:</strong> works beautifully in gouache for texture on top of flat shapes.',
      '<strong>Soft gradients:</strong> work slightly wetter and blend two colours quickly before they dry.',
    ],
    pencil: [
      '<strong>Burnishing:</strong> press hard on the top layer with a light or white pencil to smooth and unify colours.',
      '<strong>Solvent blending:</strong> a colourless blender pencil or odourless mineral spirits dissolves pigment for painterly effects.',
      '<strong>Indenting:</strong> press a hard line into the paper before colouring — it stays white when pencil rolls over it. Perfect for whiskers or grass.',
    ],
  };

  const MOOD_NOTES = {
    misty:    'Push toward soft edges and lower contrast. Atmosphere reads as missing detail, not blurred detail. Less is more.',
    warm:     'Bias every mix toward yellow and red. Even your shadows can carry a warm undertone for a glowing painting.',
    cool:     'Bias mixes toward blue and violet. Pure complement contrast (a tiny warm spark) will make the whole piece sing.',
    dramatic: 'Crank the value range — your darkest dark should be very dark, your lightest light almost untouched. Cut the mid-tones.',
    vibrant:  'Use colours straight from the tube in key places, and mute their neighbours so the vibrant notes feel earned.',
    muted:    'Mix complements into every colour to grey it slightly. Restraint reads as sophistication.',
  };

  const ENCOURAGEMENT = [
    'Your first painting will not be your best, and that is the entire point. Every brushstroke is information for the next one.',
    'Step away every 20 minutes. Distance reveals problems your nose can\'t see at six inches.',
    'A "ruined" painting often becomes the most interesting one after one more bold pass. Don\'t stop too early or too late — stop when you\'re scared to add one more stroke.',
    'No one looks at a painting as closely as the painter does. Your "mistakes" are texture, character, your hand on the canvas. Sign it.',
  ];

  // ---------- Render ----------
  const referenceFrame = $('#reference-frame');
  const referenceImg = $('#reference-img');
  const referencePlaceholder = $('#reference-placeholder');
  const referenceCaption = $('#reference-caption');

  function buildSvgScene(subject, mood) {
    const palette = (PALETTES[subject] || PALETTES.default);
    const c = (i) => palette[i].hex;
    const warm = mood === 'warm' || mood === 'sunset';
    const cool = mood === 'cool' || mood === 'misty';

    let scene = '';
    if (subject === 'landscape') {
      scene = `
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${warm ? '#f4c542' : cool ? '#cfd9e0' : '#b9d4e6'}"/>
            <stop offset="100%" stop-color="${warm ? '#e87f3a' : cool ? '#e7e4d6' : '#f1ecd6'}"/>
          </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(#sky)"/>
        <circle cx="300" cy="160" r="36" fill="${warm ? '#f9e2a0' : '#fff6d8'}" opacity="0.9"/>
        <path d="M0 320 L90 220 L160 280 L230 200 L320 290 L400 250 L400 360 L0 360 Z" fill="${c(0)}" opacity="0.9"/>
        <path d="M0 360 L80 310 L180 350 L280 305 L400 340 L400 420 L0 420 Z" fill="${c(1)}" opacity="0.85"/>
        <rect x="0" y="400" width="400" height="100" fill="${c(5)}" opacity="0.7"/>
        <polygon points="180,420 200,380 220,420" fill="${c(0)}"/>
        <polygon points="120,430 140,395 160,430" fill="${c(0)}"/>
        <polygon points="240,432 256,402 272,432" fill="${c(0)}"/>
      `;
    } else if (subject === 'seascape') {
      scene = `
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#cfe6f0"/><stop offset="100%" stop-color="#f1ecd6"/>
          </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(#sky)"/>
        <rect y="260" width="400" height="240" fill="${c(0)}"/>
        <rect y="300" width="400" height="200" fill="${c(1)}" opacity="0.7"/>
        <rect y="360" width="400" height="140" fill="${c(2)}" opacity="0.4"/>
        <ellipse cx="200" cy="260" rx="220" ry="6" fill="#fff" opacity="0.6"/>
        <ellipse cx="120" cy="320" rx="60" ry="4" fill="#fff" opacity="0.7"/>
        <ellipse cx="280" cy="350" rx="50" ry="3" fill="#fff" opacity="0.7"/>
      `;
    } else if (subject === 'sunset') {
      scene = `
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stop-color="${c(4)}"/>
            <stop offset="40%"  stop-color="${c(2)}"/>
            <stop offset="70%"  stop-color="${c(1)}"/>
            <stop offset="100%" stop-color="${c(0)}"/>
          </linearGradient>
        </defs>
        <rect width="400" height="500" fill="url(#sky)"/>
        <circle cx="220" cy="320" r="44" fill="#fff5c8" opacity="0.95"/>
        <rect y="360" width="400" height="140" fill="#1c1815" opacity="0.9"/>
        <polygon points="60,360 90,320 120,360" fill="#1c1815"/>
        <polygon points="280,360 310,310 340,360" fill="#1c1815"/>
      `;
    } else if (subject === 'nightsky') {
      scene = `
        <rect width="400" height="500" fill="${c(0)}"/>
        <rect width="400" height="500" fill="${c(1)}" opacity="0.55"/>
        <circle cx="290" cy="140" r="40" fill="${c(3)}" opacity="0.95"/>
        <circle cx="290" cy="140" r="60" fill="${c(3)}" opacity="0.15"/>
        ${Array.from({length: 60}, () => {
          const x = Math.floor(Math.random()*400), y = Math.floor(Math.random()*340), r = (Math.random()*1.6+0.4).toFixed(1);
          return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${(Math.random()*0.7+0.3).toFixed(2)}"/>`;
        }).join('')}
        <rect y="380" width="400" height="120" fill="#0c0f1a"/>
      `;
    } else if (subject === 'floral') {
      scene = `
        <rect width="400" height="500" fill="#f3ead6"/>
        <g transform="translate(200 280)">
          ${Array.from({length: 8}, (_, i) => {
            const a = i * 45;
            return `<ellipse cx="0" cy="-80" rx="38" ry="60" fill="${c(0)}" opacity="0.9" transform="rotate(${a})"/>`;
          }).join('')}
          <circle r="34" fill="${c(1)}"/>
          <circle r="18" fill="${c(5)}" opacity="0.7"/>
        </g>
        <path d="M200 320 Q190 420 170 500" stroke="${c(2)}" stroke-width="8" fill="none"/>
        <ellipse cx="160" cy="400" rx="34" ry="14" fill="${c(2)}" transform="rotate(-30 160 400)"/>
      `;
    } else if (subject === 'portrait') {
      scene = `
        <rect width="400" height="500" fill="${c(3)}" opacity="0.25"/>
        <rect width="400" height="500" fill="#e7d9c1" opacity="0.6"/>
        <ellipse cx="200" cy="220" rx="110" ry="140" fill="${c(0)}" opacity="0.55"/>
        <ellipse cx="200" cy="220" rx="100" ry="130" fill="${c(0)}"/>
        <ellipse cx="200" cy="120" rx="120" ry="80" fill="${c(5)}"/>
        <circle cx="170" cy="220" r="8" fill="#2a1f15"/>
        <circle cx="230" cy="220" r="8" fill="#2a1f15"/>
        <path d="M170 290 Q200 310 230 290" stroke="${c(2)}" stroke-width="5" fill="none"/>
        <rect x="120" y="380" width="160" height="120" fill="${c(3)}"/>
      `;
    } else if (subject === 'animal') {
      scene = `
        <rect width="400" height="500" fill="#e7e0cc"/>
        <ellipse cx="200" cy="320" rx="150" ry="90" fill="${c(0)}"/>
        <circle cx="200" cy="200" r="80" fill="${c(0)}"/>
        <polygon points="140,150 130,100 175,140" fill="${c(0)}"/>
        <polygon points="260,150 270,100 225,140" fill="${c(0)}"/>
        <circle cx="175" cy="200" r="6" fill="#1a1a1a"/>
        <circle cx="225" cy="200" r="6" fill="#1a1a1a"/>
        <ellipse cx="200" cy="230" rx="10" ry="6" fill="${c(1)}"/>
      `;
    } else if (subject === 'stilllife') {
      scene = `
        <rect width="400" height="500" fill="#e7dcc2"/>
        <rect y="340" width="400" height="160" fill="${c(3)}" opacity="0.6"/>
        <ellipse cx="160" cy="340" rx="60" ry="14" fill="#000" opacity="0.15"/>
        <circle cx="160" cy="300" r="46" fill="${c(0)}"/>
        <ellipse cx="260" cy="345" rx="50" ry="12" fill="#000" opacity="0.15"/>
        <ellipse cx="260" cy="310" rx="38" ry="40" fill="${c(1)}"/>
        <rect x="100" y="340" width="220" height="6" fill="${c(3)}"/>
      `;
    } else if (subject === 'cityscape') {
      scene = `
        <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#cfd9e0"/><stop offset="100%" stop-color="#e7d6c4"/>
        </linearGradient></defs>
        <rect width="400" height="500" fill="url(#sky)"/>
        <rect x="40"  y="220" width="60"  height="280" fill="${c(0)}"/>
        <rect x="110" y="180" width="80"  height="320" fill="${c(1)}"/>
        <rect x="200" y="240" width="50"  height="260" fill="${c(0)}"/>
        <rect x="260" y="160" width="100" height="340" fill="${c(2)}"/>
        ${Array.from({length: 40}, () => {
          const x = 50 + Math.floor(Math.random()*300);
          const y = 200 + Math.floor(Math.random()*250);
          return `<rect x="${x}" y="${y}" width="6" height="8" fill="#f4c542" opacity="0.85"/>`;
        }).join('')}
      `;
    } else if (subject === 'abstract') {
      scene = `
        <rect width="400" height="500" fill="#f1ecd6"/>
        <circle cx="130" cy="180" r="100" fill="${c(0)}" opacity="0.8"/>
        <rect x="180" y="100" width="180" height="180" fill="${c(1)}" opacity="0.7"/>
        <polygon points="80,400 220,260 360,420" fill="${c(2)}" opacity="0.75"/>
        <circle cx="280" cy="380" r="60" fill="${c(3)}" opacity="0.7"/>
      `;
    } else {
      scene = `
        <rect width="400" height="500" fill="#f1ecd6"/>
        <circle cx="200" cy="220" r="120" fill="${c(0)}" opacity="0.6"/>
        <circle cx="260" cy="300" r="80"  fill="${c(1)}" opacity="0.6"/>
        <circle cx="140" cy="320" r="60"  fill="${c(2)}" opacity="0.6"/>
      `;
    }

    return `<?xml version="1.0" encoding="UTF-8"?>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="100%" height="100%">
        ${scene}
        <rect x="0" y="0" width="400" height="500" fill="none" stroke="#fff" stroke-width="0"/>
      </svg>`;
  }

  function renderList(el, items, ordered) {
    el.innerHTML = '';
    items.forEach((html) => {
      const li = document.createElement('li');
      li.innerHTML = html;
      el.appendChild(li);
    });
  }

  function renderPalette(palette) {
    const row = $('#palette-swatches');
    row.innerHTML = '';
    palette.forEach((p) => {
      const chip = document.createElement('div');
      chip.className = 'palette-chip';
      chip.innerHTML = `
        <div class="palette-color" style="background:${p.hex}"></div>
        <div class="palette-name">${p.name}</div>
      `;
      row.appendChild(chip);
    });
  }

  // ---------- Form submit ----------
  $('#vision-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const vision = $('#vision').value.trim();
    const medium = (document.querySelector('input[name="medium"]:checked') || {}).value || 'watercolor';
    const level  = (document.querySelector('input[name="level"]:checked')  || {}).value || 'beginner';

    if (!vision && !uploadedDataUrl) {
      $('#vision').focus();
      $('#vision').setAttribute('placeholder', 'Tell us at least a sentence about what you want to paint…');
      return;
    }

    const subject = detect(vision, SUBJECTS) || 'default';
    const mood    = detect(vision, MOODS);

    // Reference
    if (uploadedDataUrl) {
      referenceImg.src = uploadedDataUrl;
      referenceImg.classList.remove('hidden');
      referencePlaceholder.classList.add('hidden');
      referenceCaption.textContent = 'Your sketch — we\'ll guide you from here.';
    } else {
      const svg = buildSvgScene(subject, mood);
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      referenceImg.src = url;
      referenceImg.classList.remove('hidden');
      referencePlaceholder.classList.add('hidden');
      referenceCaption.textContent = 'An artist\'s impression based on your description — use it as a loose guide, not a rule.';
    }

    // Vision echo
    if (vision) {
      $('#vision-echo').textContent = `"${vision}"`;
      $('#vision-echo').classList.remove('hidden');
    } else {
      $('#vision-echo').classList.add('hidden');
    }

    // Palette
    const palette = PALETTES[subject] || PALETTES.default;
    renderPalette(palette);
    let paletteNote = `A focused six-colour palette for your ${subject === 'default' ? 'painting' : subject}. You don\'t need more.`;
    if (mood && MOOD_NOTES[mood]) paletteNote += ' ' + MOOD_NOTES[mood];
    $('#palette-notes').textContent = paletteNote;

    // Sketch steps
    let sketchSteps = (SKETCH_STEPS[subject] || SKETCH_STEPS.default).slice();
    if (level === 'beginner') {
      sketchSteps.unshift('Take a deep breath. The first marks are scaffolding, not the painting. You can\'t mess them up — only over-commit too early.');
    }
    renderList($('#sketch-steps'), sketchSteps, true);

    // Base steps
    renderList($('#base-steps'), BASE_STEPS_BY_MEDIUM[medium] || BASE_STEPS_BY_MEDIUM.watercolor, true);

    // Mixing
    renderList($('#mixing-tips'), MIXING_TIPS_BY_SUBJECT[subject] || MIXING_TIPS_BY_SUBJECT.default, false);

    // Shading
    renderList($('#shading-steps'), SHADING_STEPS, true);

    // Effects
    renderList($('#effects-tips'), EFFECTS_BY_MEDIUM[medium] || EFFECTS_BY_MEDIUM.watercolor, false);

    // Encouragement (rotate)
    $('#encouragement').textContent = ENCOURAGEMENT[Math.floor(Math.random() * ENCOURAGEMENT.length)];

    // Show + scroll
    $('#result').classList.remove('hidden');
    $('#result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // ---------- Restart + Print ----------
  $('#restart').addEventListener('click', () => {
    $('#result').classList.add('hidden');
    $('#vision').value = '';
    clearBtn.click();
    $('#start').scrollIntoView({ behavior: 'smooth' });
  });

  $('#print').addEventListener('click', () => window.print());
})();
