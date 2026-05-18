(() => {
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ============================================================
  // Sketch upload
  // ============================================================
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

  // ============================================================
  // Subject + mood detection
  // ============================================================
  const SUBJECTS = [
    { id: 'landscape', keywords: ['mountain','mountains','lake','river','forest','tree','trees','valley','hills','meadow','field','countryside','cabin','waterfall','pine','pines'] },
    { id: 'seascape',  keywords: ['ocean','sea','beach','waves','wave','shore','coast','lighthouse','sailboat','boat','harbour','harbor'] },
    { id: 'sunset',    keywords: ['sunset','sunrise','dusk','dawn','golden hour','twilight'] },
    { id: 'nightsky',  keywords: ['night','moon','stars','starry','galaxy','milky way','aurora','constellation'] },
    { id: 'floral',    keywords: ['flower','flowers','rose','roses','sunflower','tulip','bouquet','petal','petals','lavender','daisy','bloom'] },
    { id: 'portrait',  keywords: ['portrait','face','woman','man','girl','boy','child','eye','eyes','hair','self portrait'] },
    { id: 'animal',    keywords: ['cat','kitten','dog','puppy','bird','owl','horse','fish','butterfly','deer','wolf','fox','rabbit','elephant','tiger','lion'] },
    { id: 'stilllife', keywords: ['fruit','apple','lemon','vase','bottle','cup','teacup','book','flowers in a vase','table'] },
    { id: 'cityscape', keywords: ['city','street','building','buildings','town','village','skyline','alley','rooftop','window'] },
    { id: 'abstract',  keywords: ['abstract','geometric','pattern','shapes','minimal','flowing','swirls'] },
  ];

  const MOODS = [
    { id: 'misty',     keywords: ['misty','mist','fog','foggy','hazy','soft','dreamy','ethereal'] },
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

  // ============================================================
  // Paint library + palettes
  // ============================================================
  const PAINT = {
    'Sap green':            '#5b7a3a',
    'Viridian':             '#1f6e5a',
    "Hooker's green":       '#3a5c3e',
    'Phthalo green':        '#0a5a4a',
    'Olive green':          '#6a6a3a',
    'Burnt sienna':         '#8a4a2a',
    'Burnt umber':          '#4a2f1a',
    'Raw umber':            '#6b4f2c',
    'Raw sienna':           '#b87a3a',
    'Venetian red':         '#a04438',
    'Terra rosa':           '#c47a5a',
    'Sepia':                '#3a2a1a',
    'Yellow ochre':         '#c79a3b',
    'Naples yellow':        '#f0d99a',
    'Indian yellow':        '#e8a93a',
    'Cadmium yellow':       '#f4c542',
    'Lemon yellow':         '#f5e84a',
    'Cadmium orange':       '#e87f3a',
    'Cadmium scarlet':      '#dc3a2a',
    'Vermilion':            '#d54a2a',
    'Cadmium red':          '#c83a2a',
    'Alizarin crimson':     '#a01e3c',
    'Quinacridone rose':    '#c2185b',
    'Quinacridone magenta': '#a8246a',
    'Permanent magenta':    '#9c2c6a',
    'Dioxazine purple':     '#5a3a7a',
    'Lavender':             '#a8a0c4',
    'Ultramarine':          '#2e4a8a',
    'Cerulean blue':        '#2a6f97',
    'Prussian blue':        '#1b3a5b',
    'Indanthrone blue':     '#1a2a5a',
    'Indigo':               '#2a2e4a',
    'Phthalo turquoise':    '#1f8a8a',
    "Payne's grey":         '#3b424d',
    'Neutral tint':         '#3a3a44',
    "Davy's grey":          '#5a5a5a',
    'Cool grey':            '#9aa0a8',
    'Titanium white':       '#f5f1e6',
    'Mars black':           '#0c0c0c',
    'Ivory black':          '#1a1a1a',
  };

  function chip(name) { return { name, hex: PAINT[name] }; }

  const SUBJECT_PALETTES = {
    landscape: ['Sap green', 'Viridian', "Hooker's green", 'Burnt sienna', 'Yellow ochre', 'Ultramarine', 'Raw umber', 'Titanium white'],
    seascape:  ['Cerulean blue', 'Phthalo turquoise', 'Prussian blue', 'Yellow ochre', 'Burnt sienna', 'Raw umber', 'Titanium white', "Payne's grey"],
    sunset:    ['Cadmium yellow', 'Naples yellow', 'Cadmium orange', 'Vermilion', 'Alizarin crimson', 'Dioxazine purple', 'Ultramarine', 'Titanium white'],
    nightsky:  ['Prussian blue', 'Indigo', 'Dioxazine purple', "Payne's grey", 'Ultramarine', 'Lemon yellow', 'Quinacridone magenta', 'Titanium white'],
    floral:    ['Quinacridone rose', 'Permanent magenta', 'Cadmium yellow', 'Naples yellow', 'Sap green', 'Olive green', 'Dioxazine purple', 'Titanium white'],
    portrait:  ['Yellow ochre', 'Naples yellow', 'Burnt sienna', 'Venetian red', 'Alizarin crimson', 'Ultramarine', 'Viridian', 'Titanium white'],
    animal:    ['Burnt sienna', 'Raw umber', 'Burnt umber', 'Yellow ochre', 'Naples yellow', "Payne's grey", 'Ivory black', 'Titanium white'],
    stilllife: ['Cadmium red', 'Cadmium yellow', 'Sap green', 'Alizarin crimson', 'Burnt umber', 'Ultramarine', 'Ivory black', 'Titanium white'],
    cityscape: ["Payne's grey", 'Neutral tint', 'Burnt sienna', 'Yellow ochre', 'Ultramarine', 'Alizarin crimson', 'Raw umber', 'Titanium white'],
    abstract:  ['Cadmium yellow', 'Cadmium red', 'Quinacridone magenta', 'Phthalo turquoise', 'Dioxazine purple', 'Viridian', 'Ivory black', 'Titanium white'],
    default:   ['Ultramarine', 'Burnt sienna', 'Yellow ochre', 'Sap green', 'Alizarin crimson', 'Cadmium yellow', 'Titanium white', "Payne's grey"],
  };

  const MOOD_ADDITIONS = {
    misty:    ['Lavender', 'Cool grey'],
    warm:     ['Terra rosa', 'Indian yellow'],
    cool:     ['Indanthrone blue', 'Cerulean blue'],
    dramatic: ['Mars black', 'Sepia'],
    vibrant:  ['Phthalo green', 'Cadmium scarlet'],
    muted:    ["Davy's grey", 'Raw sienna'],
  };

  function buildPalette(subject, mood) {
    const base = (SUBJECT_PALETTES[subject] || SUBJECT_PALETTES.default).slice();
    if (mood && MOOD_ADDITIONS[mood]) {
      for (const name of MOOD_ADDITIONS[mood]) {
        if (!base.includes(name)) base.push(name);
      }
    }
    const seen = new Set();
    return base
      .filter(n => PAINT[n] && (seen.has(n) ? false : (seen.add(n), true)))
      .slice(0, 10)
      .map(chip);
  }

  const MOOD_NOTES = {
    misty:    'Push edges soft and contrast low — atmosphere reads as missing detail, not blurred detail. Lavender and cool grey replace your shadows.',
    warm:     'Bias every mix toward yellow and red. Even shadows can carry a warm undertone for a glowing painting. Terra rosa and Indian yellow extend the warmth.',
    cool:     'Bias mixes toward blue and violet. A single tiny warm spark in the focal area will make the whole piece sing.',
    dramatic: 'Crank the value range — your darkest dark should be very dark, the highlights almost untouched. Mars black and sepia anchor your deepest shadows.',
    vibrant:  'Use colours straight from the tube in key places and mute their neighbours so the vibrant notes feel earned. Phthalo green is dangerous — use sparingly.',
    muted:    "Mix complements into every colour to grey it slightly. Davy's grey and raw sienna soften everything in the most flattering way.",
  };

  // ============================================================
  // Sketch steps — per subject
  // Each step: { title, why, how, avoid }
  // ============================================================
  const SKETCH_STEPS = {
    landscape: [
      {
        title: 'Place the horizon and pick a side',
        why: 'A horizon dead-centre divides the painting in half and weakens both halves. Deciding up-front whether this is a "sky painting" or a "land painting" gives the eye a clear path.',
        how: 'Lightly mark a horizon line on the lower third of the canvas for a big sky, or the upper third for a sweeping foreground. Use a 2H pencil held loosely near the unsharpened end — just enough pressure to leave a faint line.',
        avoid: 'The exact middle. If you find yourself there, push the line up or down by a finger\'s width and the composition will instantly feel more intentional.',
      },
      {
        title: 'Block in the three biggest shapes as silhouettes',
        why: 'Beginners get lost drawing leaves and branches before the big masses are right. Squinting eliminates detail and reveals the underlying shape language — which is what a viewer\'s eye actually reads from across a room.',
        how: 'Squint hard at your reference. Block in mountain / hill / lake as a triangle, a curve and a horizontal band. Use the side of the pencil (not the point) and keep strokes loose — these are placement marks, not contours.',
        avoid: 'Outlining objects. You are mapping masses against each other; the paint will define the edges later.',
      },
      {
        title: 'Mark the focal point with a small "×"',
        why: 'Every successful landscape has one spot the eye is meant to land on — the cabin, the brightest peak, the lone tree. If you don\'t decide where it is, the painting won\'t decide either.',
        how: 'Place the "×" on a third-line intersection (rule of thirds). Make sure no other element competes — supporting shapes should point or lean toward it, never away.',
        avoid: 'Two focal points. If two things shout, the painting whispers.',
      },
      {
        title: 'Sketch the foreground last, and lighter than feels right',
        why: 'Foregrounds are picture-frame, not picture-subject. Overdrawing them is the single most common reason amateur landscapes feel muddy near the bottom.',
        how: 'Indicate foreground rocks, grass or paths with three or four loose strokes. If you can erase it without effort, you\'ve drawn it lightly enough.',
        avoid: 'Detailing individual blades of grass or pebbles. That happens in paint, with a small round or rigger — never in pencil.',
      },
    ],
    seascape: [
      {
        title: 'Draw the horizon dead-straight',
        why: 'The horizon is the one element the eye instantly checks for accuracy. A two-degree tilt looks like a mistake; a flawless horizon makes everything else feel solid.',
        how: 'Use a ruler or the long edge of your palette knife and a 2H pencil. Place the horizon roughly a third of the way up or down — never centred.',
        avoid: 'Eyeballing it. Even good draughtsmen use a straight edge for horizons.',
      },
      {
        title: 'Map the wave bands as receding curves',
        why: 'Waves further from you appear smaller and more closely spaced — that\'s simple perspective, and it\'s what creates the sense of distance to the horizon.',
        how: 'Sketch three or four shallow horizontal curves. The nearest wave is biggest with the most space below it; subsequent waves halve in spacing as they approach the horizon.',
        avoid: 'Equal-sized waves all the way back. The eye reads that as a flat pattern, not a sea.',
      },
      {
        title: 'Block in rocks, boats, and figures as flat shapes',
        why: 'Their silhouettes do most of the descriptive work. Detail will go in last with a small brush.',
        how: 'Use simple geometric forms — a wedge for a rock, an oval and a vertical line for a boat. Make sure they sit on a believable line in the water (perspective, not just placement).',
        avoid: 'Sketching portholes, ropes, or texture. None of it survives the first wash.',
      },
      {
        title: 'Reserve your foam highlights with a pencil dot',
        why: 'In watercolour and gouache especially, the brightest whites are unpainted paper or pure highlight paint. You have to know where they are before you start, because once they\'re covered, they\'re gone.',
        how: 'With a soft pencil, lightly dot the crests of breaking waves and any sun-sparkle on the water. These dots tell future-you "do not paint over me".',
        avoid: 'Trusting yourself to remember. You will not remember.',
      },
    ],
    sunset: [
      {
        title: 'Place the horizon low — sunsets are sky paintings',
        why: 'The drama in a sunset lives in the sky. Giving it 60–70% of the canvas lets the colour gradient breathe; anything less feels cramped.',
        how: 'Mark the horizon on the bottom third or even bottom quarter. With a 2H pencil, keep it level and faint.',
        avoid: 'Detailed land below the horizon. Foreground in sunsets is usually pure silhouette in near-black.',
      },
      {
        title: 'Position the sun off-centre',
        why: 'A centred sun stops the eye. An off-centre sun lets the eye travel toward it and then onward through the colour gradient.',
        how: 'Sketch the sun as a soft circle on a rule-of-thirds intersection, slightly above the horizon. Roughly two finger-widths in diameter for a typical sun.',
        avoid: 'A hard outline. The sun is the brightest, softest thing in your painting — keep its pencil mark whisper-light.',
      },
      {
        title: 'Sketch any silhouettes as flat shapes',
        why: 'Anything in front of a sunset reads as a silhouette to the eye — trees, buildings, figures all collapse to near-black. That\'s a gift: it removes detail decisions.',
        how: 'Block in trees and structures as solid shapes with no interior detail. You\'ll paint them in your darkest dark mix (ultramarine + burnt umber) at the very end.',
        avoid: 'Adding branches, windows or facial features. Silhouettes are powerful precisely because they\'re empty.',
      },
      {
        title: 'Note where the colour bands change',
        why: 'A sunset is usually four or five horizontal colour zones — bright glow, warm orange, pink, lavender, cool upper sky. Marking the transitions in pencil helps you mix puddles in advance.',
        how: 'With faint horizontal pencil ticks at the canvas edge, mark roughly where each band starts and ends. You\'ll mix one paint puddle per band before any colour touches the painting.',
        avoid: 'Trying to mix sunset colours on the canvas. Mix on the palette, place on the canvas.',
      },
    ],
    nightsky: [
      {
        title: 'Tone the surface before you sketch anything',
        why: 'A white canvas under a night scene fights you for every stroke. A toned ground (mid-to-dark) means your highlights pop and your shadows settle in immediately.',
        how: "Apply a thin wash of Payne's grey or a 1:6 ultramarine-to-water mix across the whole surface with a 1-inch flat. Let it dry fully — roughly 15 minutes for watercolour, 30 for acrylic.",
        avoid: 'Skipping this step "to save time". The painting will fight you for hours; the toning saves an afternoon.',
      },
      {
        title: 'Plan the position of the moon or focal stars',
        why: 'The moon and the brightest stars are the lights — everything else in the painting orbits their placement (literally and visually).',
        how: 'With a white chalk pencil or watercolour pencil, lightly mark the moon as a 2–4 cm circle on a thirds intersection. Add three to five focal-star positions as small ×s.',
        avoid: 'A moon in the centre. Off-centre placement creates motion; centred placement freezes the painting.',
      },
      {
        title: 'Sketch landforms as flat dark silhouettes',
        why: 'Under a night sky, everything terrestrial is in shadow. Detail will read as visual noise — landforms should give the eye a clean dark edge to land against.',
        how: 'Block in mountains, trees or rooftops as solid shapes with the white pencil. Keep edges crisp and shapes simple.',
        avoid: 'Trying to indicate texture. The whole painting will be high-contrast values; texture lives in the sky, not the ground.',
      },
      {
        title: 'Reserve the brightest stars before any paint goes down',
        why: 'Once a night sky is painted, you cannot reclaim true brightness with thinned white. Pre-marked reserves give you bright-as-paper stars in the final image.',
        how: 'Touch a tiny dot of masking fluid (watercolour/gouache) or a fingernail-pressed dent in the canvas (oil/acrylic) where each focal star sits. Three to five, no more.',
        avoid: 'Marking every star. Two or three dazzling stars and dozens of dimmer ones read as a galaxy; fifty equally bright stars read as a checkerboard.',
      },
    ],
    floral: [
      {
        title: 'Start at the heart of the bloom',
        why: 'Petals radiate from a centre. Drawing them outward from the heart keeps the flower coherent; starting at the petal tips guarantees a wonky bloom.',
        how: 'With a 2H pencil, mark a small circle (roughly a thumbnail) at the centre of where the flower sits. This is the anchor for everything else.',
        avoid: 'Outlining the whole flower first. You\'ll end up rearranging petals to fit, and they\'ll look posed.',
      },
      {
        title: 'Draw petals as overlapping ovals with varied angles',
        why: 'Perfect rotational symmetry looks artificial — real flowers are slightly chaotic. Variation is what makes a painted bloom look alive.',
        how: 'Sketch each petal as a soft oval radiating from the centre. Vary the angle by 5–15° and overlap their bases. Hide the back petals behind the front ones.',
        avoid: 'Equal-sized, equally-spaced petals. The eye registers it as a logo, not a flower.',
      },
      {
        title: 'Sketch stems and leaves as flowing lines, not stiff ones',
        why: 'Plants grow toward light in curves and bends. A ruler-straight stem reads as scaffolding; a curving stem reads as a living thing.',
        how: 'Use a continuous loose curve for each stem. For leaves, draw the central vein first as a soft S-curve, then the leaf outline around it.',
        avoid: 'Stems drawn from the top down. Draw upward, the way the plant actually grew — your hand will naturally curve.',
      },
      {
        title: 'Reserve the brightest highlight on each petal',
        why: 'In watercolour, the white of the paper is the brightest highlight you have. Other mediums let you paint it later, but you still need to know where it goes so your shadow shapes are correctly placed against it.',
        how: 'With a pencil tick, mark the spot on each petal where the strongest light falls — usually the upper edge facing the light source. Leave that spot unpainted in your first washes.',
        avoid: 'Adding highlights on top of finished paint. They almost always end up chalky.',
      },
    ],
    portrait: [
      {
        title: 'Draw the head as an oval with two crosshair lines (Loomis method)',
        why: 'Beginners distort heads because they don\'t establish proportions first. The Loomis method anchors the eye line, centreline and nose in one move and accounts for ~80% of beginner portrait failures.',
        how: 'Draw an egg-shape (wider at top, narrower at chin) with a 2H pencil. Add a vertical line down the centre of the face and a horizontal line halfway between the top of the skull and the chin — that\'s the eye line.',
        avoid: 'Skipping straight to the features. Without the crosshair, eyes drift apart, noses lengthen, and you won\'t know why the portrait feels off.',
      },
      {
        title: 'Place the features by classical thirds',
        why: 'Adult human proportions are remarkably consistent. The rules give you a believable face the first time, which you can then push toward likeness.',
        how: 'Eyes sit on the horizontal line, one eye-width apart. The bottom of the nose sits halfway between the eye line and the chin. The mouth sits one third of the way down from the nose to the chin. Mark each as a tiny tick.',
        avoid: 'Eyes too high (the most common beginner error). The eye line is the halfway point of the whole head, including skull above.',
      },
      {
        title: 'Block in the hair as one shape, not strands',
        why: 'Hair is a mass with a silhouette, not a collection of strands. Paint the mass first; suggest strands at the very end with a few directional strokes.',
        how: 'Sketch the outer silhouette of the hair as one continuous shape that includes the top of the skull. Treat it as a hat sitting on the head.',
        avoid: 'Drawing individual hairs. Even the most realistic portraits use fewer than 50 visible strands in the entire painting.',
      },
      {
        title: 'Resist detailing eyes, lips, and nostrils',
        why: 'Detail in sketch traps you into copying it in paint. Loose marks in pencil give you permission to make better decisions when you have a brush in your hand.',
        how: 'Eyes are two small almond shapes with a tick for the pupil. Mouth is a single soft horizontal line with a tiny dip at the centre. Nostrils are two dots, if anything.',
        avoid: 'Eyelashes, irises, lip volume. All of that lives in paint — and most of it lives in shadow, not line.',
      },
    ],
    animal: [
      {
        title: 'Break the animal into two or three big shapes',
        why: 'Animals are mostly head + body + sometimes haunches. Getting these masses correctly proportioned is 90% of the likeness; fur and features are decoration.',
        how: 'Sketch a circle for the head and an oval (or two overlapping ovals) for the body. Connect them with simple curves for the neck. Use a 2H pencil and keep strokes loose.',
        avoid: 'Starting with the eye or face. Beautiful eyes on a wrong-shaped head look strange.',
      },
      {
        title: 'Mark the eye, nose, and ear positions with proportion ticks',
        why: 'Animal faces have surprisingly consistent proportions within a species. A cat\'s eyes sit halfway down the head; a horse\'s eye is in the upper third. Knowing this saves hours of fiddling.',
        how: 'Look up a reference for your specific animal\'s proportions if unsure. Mark eye positions, nose tip, and ear bases as light dots. Check that left and right line up.',
        avoid: 'Eyes too high or too close together. Most beginner-painted animals look "off" because the eyes are wrong, not the fur.',
      },
      {
        title: 'Indicate fur direction with light directional strokes',
        why: 'Fur is a directional surface — it always grows from some root point outward. The brush will follow these pencil strokes later, so getting the flow right in sketch saves rework.',
        how: 'Across the body, draw three or four loose curves showing the direction fur grows (head-to-tail, or radiating from the chest). Don\'t draw the fur itself.',
        avoid: 'Hatching individual hairs. The brush handles that; the pencil only handles flow.',
      },
      {
        title: 'Plant the feet on a believable ground line',
        why: 'A common beginner mistake is "floating animal" — feet drawn without thinking about the surface beneath them. The viewer feels it even if they can\'t name it.',
        how: 'Draw a faint ground line first, then place all four feet on it with believable foreshortening. The far legs are slightly higher than the near legs, not equal.',
        avoid: 'Drawing all four feet at the same level. Real animals stand on uneven planes.',
      },
    ],
    stilllife: [
      {
        title: 'Establish the table line first',
        why: 'Objects need a believable surface to sit on, or they look pasted onto the canvas. The table edge is also the first horizontal line that anchors the rest of the composition.',
        how: 'Draw the table edge as a faint horizontal line roughly two-fifths up from the bottom of the canvas. For an angled tabletop, indicate the back edge with a second, slightly higher line.',
        avoid: 'Drawing objects floating with no surface. The table line costs nothing and rescues the realism.',
      },
      {
        title: 'Block each object as a simple geometric form',
        why: 'Every object in a still life simplifies to a sphere, cylinder, cone, or box. Get the underlying form right and the surface (skin, ceramic, fabric) drops on top easily.',
        how: 'Apple = sphere; lemon = squashed sphere; bottle = cylinder with a smaller cylinder on top; book = box. Sketch the forms in 2H pencil; check that their bases sit on the table line.',
        avoid: 'Starting with skin texture or labels. Form first, then surface.',
      },
      {
        title: 'Mark the light direction in the margin',
        why: 'Every shadow in the painting has to agree with one light source. Marking the direction up-front means you never paint a shadow that fights the light.',
        how: 'In the corner of your sketchbook or the masking tape edge, draw a small arrow pointing the way the light comes from. Glance at it before every shadow decision.',
        avoid: 'Lighting individual objects from different angles "because it looks better". It never does — it scrambles the painting.',
      },
      {
        title: 'Check spacing and grouping with a viewfinder',
        why: 'Still lifes fall apart when objects are too evenly spaced or all separated. Touching, overlapping, and clustering create rhythm; equal gaps create monotony.',
        how: 'Hold a finger-framed rectangle (or punched index card) up to your sketch and look at it as a flat composition. If gaps look identical, slide objects so two touch and one stands apart.',
        avoid: 'Lining objects up like soldiers. The grouping should look as if someone has just set them down.',
      },
    ],
    cityscape: [
      {
        title: 'Find your vanishing point first',
        why: 'A cityscape\'s realism lives or dies on perspective. Locating the vanishing point before drawing anything else means every building line aligns naturally.',
        how: 'Decide eye-level (your horizon) and place a single vanishing point on it (one-point perspective) or two points wide apart at the canvas edges (two-point). Lightly draw guide-lines radiating from it with a long ruler.',
        avoid: 'Drawing buildings by eye and "fixing perspective later". You can\'t — perspective is structural, not cosmetic.',
      },
      {
        title: 'Block in each building as a simple box',
        why: 'Buildings are boxes with detail added later. Getting the box right — height, width, depth, alignment to vanishing point — is the entire game.',
        how: 'Use a ruler. Each building is a rectangle at the front, with side faces angling to the vanishing point. Vary heights significantly between adjacent buildings or the silhouette looks dull.',
        avoid: 'Equal-height buildings in a row. Real city skylines are jagged; equal heights read as cartoon.',
      },
      {
        title: 'Vary the roof line for silhouette interest',
        why: 'The silhouette against the sky is the most-noticed part of a cityscape. If it\'s flat or repetitive, the painting reads as boring even if every individual building is well drawn.',
        how: 'Mix flat roofs, pitched roofs, chimneys, water towers, antennae. Add one element above the dominant skyline height for a focal "spire".',
        avoid: 'Treating roofs as an afterthought. They are the second-most visible part of any building.',
      },
      {
        title: 'Defer windows, signs, and figures',
        why: 'Detail goes in last with paint, not pencil. Drawn windows trap you into painting every one — and 200 windows is a job for suggestion, not transcription.',
        how: 'Mark a few key windows where they\'ll catch light (the focal building\'s rows), but leave most facades blank. People are mid-painting decisions, not sketch ones.',
        avoid: 'Drawing every window in every building. You will paint every one of them. You will hate this painting.',
      },
    ],
    abstract: [
      {
        title: 'Decide the composition type before any mark',
        why: 'Abstract paintings live entirely on composition — you can\'t fall back on "it looks like a tree" when something is off. Choosing a structural type up-front prevents drift.',
        how: 'Pick one: strong diagonal, central focus with radial elements, two-thirds-to-one balance, or quiet grid. Sketch a tiny thumbnail (~5 cm) of the chosen type before scaling up.',
        avoid: 'Starting with "I\'ll just see what happens". You\'ll get something, but it usually looks like nothing.',
      },
      {
        title: 'Map main shapes or colour zones as flat regions',
        why: 'Abstract shapes need clear relationships — sizes, edges, proximity. Treating them as flat regions first reveals whether the composition has rhythm or not.',
        how: 'Use a soft pencil to outline 3–5 major shape zones at the chosen scale. Vary sizes deliberately — at least one large, one medium, one small. Aim for an odd number of regions.',
        avoid: 'Three equal shapes. Visual harmony loves odd numbers and unequal sizes.',
      },
      {
        title: 'Mark the focal area — the eye\'s landing spot',
        why: 'Even abstract paintings need a destination for the eye. Without one, the viewer scans and leaves.',
        how: 'Place an "×" where the most contrast, the smallest detail, or the most saturated colour will go. All supporting shapes should point at or lean toward it.',
        avoid: 'Centring the focal area exactly. Off-centre placement on a thirds intersection feels resolved.',
      },
      {
        title: 'Plan the negative space deliberately',
        why: 'The "empty" areas of an abstract are not empty — they\'re part of the composition. Beginners treat them as accidental and the paintings feel cluttered or unmoored.',
        how: 'Identify the largest empty region in your sketch and check it has an interesting shape on its own. Adjust the surrounding shapes so the empty area is not a leftover.',
        avoid: 'Filling every gap "to use the space". Empty space is what gives the filled space meaning.',
      },
    ],
    default: [
      {
        title: 'Block in your largest shapes first',
        why: 'Detail is seductive but unforgiving — start big, and you can\'t lose. Squinting at your reference reveals the underlying shape language the eye actually reads.',
        how: 'With a 2H pencil held loosely, sketch the 3–5 biggest masses as simple silhouettes. Use the side of the pencil, not the point.',
        avoid: 'Drawing edges before masses. Edges are a paint decision, not a pencil one.',
      },
      {
        title: 'Place the focal point off-centre',
        why: 'Centred subjects freeze the eye. The rule of thirds is a beginner\'s safety net that almost always works.',
        how: 'Imagine the canvas divided into nine equal rectangles. Place your focal point on one of the four intersection points.',
        avoid: 'Dead-centre placement. Easy to fix in sketch, impossible to fix once paint is on.',
      },
      {
        title: 'Keep pencil pressure light enough to erase',
        why: 'Grooves in the surface show through paint. A heavy underdrawing also tempts you to colour inside the lines instead of letting paint do its job.',
        how: 'Hold the pencil near the end (not like a pen). You should be able to lift everything with a kneaded eraser without leaving a trace.',
        avoid: 'Hard pencil pressure or dark grades (B, 2B). Stick to HB or 2H for sketch.',
      },
    ],
  };

  // ============================================================
  // Base layer steps — per medium
  // ============================================================
  const BASE_STEPS_BY_MEDIUM = {
    watercolor: [
      {
        title: 'Stretch or tape the paper down',
        why: "Cold-pressed watercolour paper buckles when wet. Stretched or fully taped paper stays flat, which means your washes pool evenly instead of running into corners.",
        how: "Tape all four edges of your paper to a board with 2-inch masking tape, pressing firmly. For papers under 300 gsm, also pre-wet both sides with a sponge and let dry under weight before painting.",
        avoid: "Skipping this for 'a quick wash'. Buckled paper ruins washes and there's no undo.",
      },
      {
        title: 'Mix your wash puddles before brush touches paper',
        why: "Watercolour dries fast. Stopping mid-wash to mix more paint leaves a hard line that won't fix itself — you have to commit to the whole wash in one go.",
        how: "On your palette, mix 3–4 separate puddles: a 'tea' consistency (~1 part paint to 8 parts water) for skies, 'milk' (1:3) for mid-tones, and 'cream' (1:1) for darks. Make twice as much as you think you need.",
        avoid: "Mixing on the brush. Always mix on the palette and load the brush from the puddle.",
      },
      {
        title: 'Lay the lightest wash first, working background to foreground',
        why: "Watercolour is transparent — every layer adds, none subtracts. The white of the paper is your brightest highlight and once it's covered, you can't get it back.",
        how: "With a #14 mop or 1-inch flat, wet the area first with clean water until it shines but doesn't pool. Charge the brush with your lightest puddle and apply in long, confident horizontal strokes from the top down, letting the wash settle into the damp surface.",
        avoid: "Going back into a drying wash. The 'just one more stroke' instinct creates blooms and cauliflowers that won't lift out cleanly.",
      },
      {
        title: 'Let each layer dry fully before glazing',
        why: "A second wash applied over a damp first wash will lift the pigment underneath and muddy both layers. A fully dry first layer behaves like a clean canvas for the next.",
        how: "Wait 10–15 minutes per layer at normal room humidity (longer in humid weather). The paper should feel completely cool and matte before you glaze. A hair dryer on low can speed it to 2–3 minutes if you keep it 30 cm away.",
        avoid: "Touch-testing with your finger. Skin oil resists subsequent washes. Test with the back of your hand instead.",
      },
    ],
    acrylic: [
      {
        title: 'Apply an imprimatura — a thin coloured ground',
        why: "A pure white canvas exaggerates every colour you put down and panics most beginners. A toned ground kills the 'white blindness' and gives you a built-in middle value to judge highlights and shadows against.",
        how: "Thin burnt sienna or raw umber to a 1:4 paint-to-water ratio. Apply with a 1-inch flat or hake brush in loose, scrubby strokes. Let it dry 20–30 minutes until matte.",
        avoid: "Going opaque. The imprimatura is meant to look uneven and translucent — the variation gives the painting life.",
      },
      {
        title: 'Block in the darkest darks and lightest lights first',
        why: "Setting the value extremes immediately tells you the full range of the painting. Every mid-tone is then judged against the darks and lights, not against the white canvas.",
        how: "With a #8 hog bristle filbert, place your darkest dark (ultramarine + burnt umber, straight from the brush) and your lightest light (titanium white tinted with a hint of yellow ochre). Keep both as flat shapes — sculpting comes later.",
        avoid: "Starting with mid-tones. Without anchored extremes you'll over-lighten and under-darken everything.",
      },
      {
        title: 'Build mid-tones across the whole canvas in one session',
        why: "Acrylic dries fast (15–30 minutes for thin layers). Working all over the canvas at once means each mid-tone is judged in context with its neighbours, not against a wet patch and a dry one.",
        how: "Use a #6 filbert with paint thinned just barely (1:1 paint to a 50/50 mix of water and matte medium). Place each mid-tone as a flat shape; don't blend yet.",
        avoid: "Working tiny areas to completion. You'll come back to the rest with no memory of how the mid-tones were calibrated.",
      },
      {
        title: 'Manage your drying time deliberately',
        why: "Acrylic dries faster than you think, and faster paint means harder edges and fewer blending options. Beginners panic-paint when sections dry mid-stroke.",
        how: "Mist the palette every 5 minutes with a fine spray bottle. For long blends, mix a drop of slow-dry retarder medium into the paint (10% by volume) to extend working time to ~45 minutes.",
        avoid: "Working on a hot day with the window open. Acrylic will skin over in under a minute.",
      },
    ],
    oil: [
      {
        title: 'Tone the canvas and let it dry first',
        why: "A toned canvas removes the panic of white and gives you an instant mid-value to read against. With oils, it also gives the painting a unifying undertone that glows through subsequent layers.",
        how: "Thin burnt umber with odourless mineral spirits (OMS) to a 1:3 paint-to-solvent ratio. Brush across the canvas with a 1.5-inch hog mop. Let dry 24 hours until completely touch-dry.",
        avoid: "Painting wet-on-wet onto the ground. The toner will lift and contaminate every subsequent colour.",
      },
      {
        title: 'Block in thinly with solvent — never thick first',
        why: 'Oil painting follows the "fat over lean" rule: thin (lean) layers underneath, thick (fat) layers on top. Reversing this causes cracking in months or years.',
        how: "For layer one, thin all paint to a 1:2 paint-to-OMS ratio so it brushes like ink. Use a #8 hog bristle filbert and block in your darks and mid-tones as flat shapes. Coverage should be thin and slightly translucent.",
        avoid: "Pulling paint straight from the tube for layer one. Thick first layers will crack as the dry oil contracts under them.",
      },
      {
        title: 'Work background to foreground, in one continuous session if possible',
        why: "Oils stay wet for hours (sometimes days), which means you can blend confidently across the whole painting. Background-first means foreground objects can be painted over the wet sky behind them without smudging.",
        how: "Paint sky and distance first with thin paint and a soft synthetic brush. Move forward in space as you go, switching to stiffer hog brushes (filbert or flat #4–8) for solid objects. Allow 1–3 days drying time between sessions for thin layers, longer for thick.",
        avoid: "Starting in the foreground. Background behind a wet foreground object is impossible to paint cleanly.",
      },
      {
        title: 'Add medium for fatter layers as you progress',
        why: "Each subsequent layer needs more oil and less solvent so it remains flexible — that's literally what 'fat over lean' means. Skipping this is the most common cause of long-term cracking.",
        how: "From layer two onward, replace solvent with a 50/50 mix of linseed oil and OMS, then pure linseed oil by the final layers. Use small amounts — a few drops per palette puddle, not flowing wet.",
        avoid: "More than 30% medium by volume. The paint film will be slow-drying and gummy.",
      },
    ],
    gouache: [
      {
        title: 'Lay your largest flat shapes first',
        why: "Gouache is at its best as flat, matte colour zones — it was designed for illustrators painting books and posters. Trying to blend it like watercolour gives you streaks; embracing the flat-shape strength gives you bold, design-led results.",
        how: "With a #8 soft round (squirrel or synthetic), apply paint at single-cream consistency: roughly 1 part paint to 1 part water by volume, just enough to flow without dragging. Cover each major shape with a flat opaque pass.",
        avoid: "Diluting too far. Watery gouache streaks and dries patchy — keep it creamy, not soupy.",
      },
      {
        title: 'Build mid-tones and shadows on top of flat shapes',
        why: "Gouache works light-over-dark or dark-over-light, which means you can layer mid-tones onto your initial flats without worrying about lifting them. This is the medium\'s superpower — it forgives.",
        how: "Mix the shadow colour as base colour + a touch of complement (~10%) + tiny amount of ultramarine. Apply with a #4 flat or round, keeping edges crisp. Wait 5–10 minutes between layers for the paint to set; gouache stays slightly reactivatable but firms up quickly.",
        avoid: "Over-working a wet layer. Brushing into setting paint will lift and streak it — a single confident stroke beats three timid ones.",
      },
      {
        title: 'Keep consistency on a damp palette',
        why: "Gouache dries quickly on a normal palette, becoming unworkable within 15 minutes. A 'stay-wet' palette (damp sponge or paper under a plastic-sealed lid) keeps mixes usable for hours.",
        how: "Layer a kitchen sponge cut to fit your palette, soak it, top with a sheet of greaseproof paper, and squeeze paints onto the paper. Cover with a Tupperware lid between sessions.",
        avoid: "Adding water back into dried gouache on a normal palette. It rehydrates but the pigment-binder ratio drifts and colours shift.",
      },
      {
        title: 'Save the brightest highlights for last',
        why: "Pure white gouache is one of the brightest highlights any medium offers — but only when applied over fully dry darker paint. Anything underneath dulls it.",
        how: "Once shadows and mid-tones have set (10 minutes), apply pure titanium white or a light tint with a #2 round in small, deliberate dabs. Less is more — one stroke beats five.",
        avoid: "Tinting white into highlights too soon in the layer stack. The white loses punch when integrated into earlier mixes.",
      },
    ],
    pencil: [
      {
        title: 'Lay the first layer feather-light',
        why: "Coloured pencil works by building translucent layers — each successive layer mixes with the ones below. A heavy first layer fills the paper\'s tooth (its texture) and prevents further layers from gripping.",
        how: "Hold the pencil at a low angle, near the unsharpened end. Use slow, circular or directional strokes with barely enough pressure to leave a mark — about 10% of what feels natural. Cover the whole shape evenly.",
        avoid: "Hard pressure on the first pass. You will see the marks for the rest of the painting and you cannot lift them out.",
      },
      {
        title: 'Layer lightest colours first, then build richer hues on top',
        why: "Coloured pencil is glaze-like — colours mix optically, not physically. Putting yellow under orange under red produces a luminous warmth that the reverse order can\'t achieve.",
        how: "Use professional wax-based pencils (Prismacolor Premier) or oil-based (Faber-Castell Polychromos) for clean layering. Build 3–5 light layers, sharpening often. Switch directions between layers (vertical, then 45°, then horizontal) to fill the tooth evenly.",
        avoid: "Putting a dark colour down first. It will overpower everything you layer on top and the surface will look muddy.",
      },
      {
        title: 'Use directional strokes to suggest texture',
        why: "Pencil strokes are visible — you can\'t hide them, but you can use them. Stroke direction is part of the language of the medium.",
        how: "Match strokes to the form: circular for spheres and rounded forms, directional (following the growth) for fur and hair, vertical for grass, broken hatching for fabric. Use a #2 sharp point for fine areas, the side of the lead for broader passes.",
        avoid: "Random scribbling on textured surfaces. Even fur has direction; random strokes look like static.",
      },
      {
        title: 'Plan where you\'ll burnish — and where you won\'t',
        why: "Burnishing (pressing hard with a colourless blender or a light pencil) smooths layers and brings out a waxy shine. Done everywhere, the painting looks plastic; done in highlights and focal areas, it pulls the eye exactly where you want.",
        how: "After 4–5 light layers, identify your focal area and highlights. Press hard with a colourless blender pencil or a Prismacolor 'white' over those spots, working in small circles. Leave the rest matte.",
        avoid: "Burnishing the whole drawing. The matte/shiny contrast is part of the visual hierarchy.",
      },
    ],
  };

  // ============================================================
  // Mixing tips — per subject
  // ============================================================
  const MIXING_TIPS_BY_SUBJECT = {
    landscape: [
      {
        title: 'Distant mountain green',
        recipe: '4 parts sap green + 1 part ultramarine + a brush-tip of titanium white',
        why: 'Distant objects look cooler and slightly desaturated — that\'s atmospheric perspective. A cooler green sits back; a warm one jumps forward and flattens the distance.',
        avoid: 'Reaching for white to lighten. White deadens green. Add blue first to keep the colour alive.',
      },
      {
        title: 'Foreground green',
        recipe: '3 parts sap green + 1 part yellow ochre + a touch of burnt sienna',
        why: 'Foreground greens are warmer and earthier than distant ones — that\'s what brings them visually closer and ties them to the soil they grow from.',
        avoid: 'Using the same green everywhere. A single green across foreground and background flattens the whole landscape.',
      },
      {
        title: 'Sky gradient',
        recipe: 'Top: pure ultramarine. Bottom: 1 part ultramarine + 3 parts white + a whisper of alizarin crimson',
        why: 'Skies are bluer overhead and warmer near the horizon because we look through more atmosphere sideways. Adding a hint of red breaks the chalkiness of blue+white.',
        avoid: 'A solid blue band. Even an "overcast" sky has subtle gradient — a single value of blue looks like paper.',
      },
      {
        title: 'Living shadow grey',
        recipe: '1 part ultramarine + 1 part burnt sienna (adjust ratio for warm or cool)',
        why: 'Mixed complement greys ("chromatic greys") have life and depth because they shift toward warm or cool depending on the ratio. Black-based greys look dead.',
        avoid: 'Pure black, ever. It is the single fastest way to make a landscape look amateur.',
      },
    ],
    seascape: [
      {
        title: 'Deep open water',
        recipe: '3 parts ultramarine + a touch of burnt sienna (about 1:8) for depth',
        why: 'The hint of brown sucks the painted "plastic" out of the blue and makes it read as real water. Pure ultramarine alone reads as paint.',
        avoid: 'Black to darken. It turns water into oil slick.',
      },
      {
        title: 'Shallow turquoise water',
        recipe: '2 parts phthalo turquoise + 1 part cerulean + 1 part titanium white + a drop of yellow ochre near sandbars',
        why: 'Shallow water picks up the sand beneath — the ochre hint is what makes Caribbean blues believable. Without it the colour reads as swimming pool.',
        avoid: 'Pure phthalo turquoise — it stains the brush and the painting. Always mute it.',
      },
      {
        title: 'Wet sand near the tide',
        recipe: '2 parts yellow ochre + 1 part burnt sienna + a touch of ultramarine',
        why: 'Wet sand is darker and cooler than dry sand. The ultramarine is what tips ochre+sienna out of "desert dune" into "shoreline".',
        avoid: 'Sand the same colour everywhere. The wet line at the water\'s edge should be distinctly darker.',
      },
      {
        title: 'Sea foam highlight',
        recipe: 'Titanium white + a brush-tip of the local water colour',
        why: 'Pure white foam looks pasted on. Tinting it with the surrounding water by even 5% makes it sit in the painting.',
        avoid: 'Pure titanium white as a highlight anywhere except a single sparkle point.',
      },
    ],
    sunset: [
      {
        title: 'The bright glow near the sun',
        recipe: '1 part cadmium yellow + 3 parts titanium white',
        why: 'The brightest part of a sunset is yellow, not orange — and almost untinted with white. Reaching too quickly for orange kills the heart-of-sun glow.',
        avoid: 'Adding red. Red here makes the sun look bruised, not bright.',
      },
      {
        title: 'Mid-sky orange band',
        recipe: '2 parts cadmium yellow + 1 part cadmium orange + a touch of alizarin crimson',
        why: 'Sunset oranges sit between yellow and red on the colour wheel. Adding a whisper of crimson keeps the orange from looking radioactive.',
        avoid: 'Pure cadmium orange in a wide band. Painters reach for it and end up with a "highlighter pen" sky.',
      },
      {
        title: 'The pink afterglow band',
        recipe: '3 parts alizarin crimson + 6 parts titanium white + 1 part dioxazine purple',
        why: 'The pink in a sunset has a violet undertone — pure red+white reads as bubblegum. The purple makes it atmospheric.',
        avoid: 'Pink straight from a tube. Mix it; the difference is enormous.',
      },
      {
        title: 'Cool upper sky',
        recipe: '2 parts dioxazine purple + 1 part ultramarine + 4 parts titanium white',
        why: 'A cool counterpoint at the top of the sky lets the warm tones glow brighter by contrast. Without the cool, the warms look uniformly hot and the painting loses depth.',
        avoid: 'A warm sky from top to bottom. Add at least one cool band, even subtle, for visual breathing room.',
      },
    ],
    nightsky: [
      {
        title: 'Deep night sky',
        recipe: '2 parts Prussian blue + 1 part dioxazine purple (no black)',
        why: 'Night skies have a hue, not just darkness. Black flattens them; Prussian blue + purple gives a colour that recedes into space and lets stars pop.',
        avoid: 'Black, ivory black, or Payne\'s grey alone. They look like outer space painted by someone who has never seen outer space.',
      },
      {
        title: 'Soft glow around the moon',
        recipe: 'Titanium white + a whisper of yellow ochre (about 95% white)',
        why: 'Moonlight is faintly warm — pure white reads as cold and cuts the moon out of the painting. The ochre tint keeps it integrated.',
        avoid: 'A hard-edged moon. Scumble the glow with a dry #4 soft round and let it diffuse.',
      },
      {
        title: 'Star sparkle',
        recipe: 'Pure titanium white flicked from a stiff brush, with three to five bright stars from a small round',
        why: 'Real night skies have a few bright stars and thousands of dim ones — the size variation is what reads as believable. Uniform stars look like a sticker sheet.',
        avoid: 'Equal-sized stars. Aim for a 1:5 ratio of bright to dim, and only place 3–5 bright ones.',
      },
      {
        title: 'Aurora or nebula',
        recipe: 'Phthalo turquoise + dioxazine purple, blended wet-into-wet with a damp #8 round',
        why: 'Auroras and nebulae are gradients with no edges. Wet-into-wet on a damp surface gives the soft transitions that hard-edged paint can\'t.',
        avoid: 'Hard edges anywhere. The whole charm is the diffusion.',
      },
    ],
    floral: [
      {
        title: 'Petal shadow',
        recipe: 'Petal\'s own colour + a touch (~10%) of its complement',
        why: 'Coloured shadows look real; grey shadows look like Photoshop. A red petal\'s shadow has a hint of green; a yellow petal\'s shadow has a hint of violet.',
        avoid: 'Black or grey for shadows. Always reach for the complement first.',
      },
      {
        title: 'Sunlit leaf green vs. shaded leaf green',
        recipe: 'Sunlit: sap green + yellow ochre (3:1). Shaded: sap green + dioxazine purple (4:1)',
        why: 'A single green for all leaves flattens the bouquet. The sunlit/shaded mix differentiation is what gives the foliage volume.',
        avoid: 'A flat green wash everywhere. Beginners do this and wonder why the leaves look limp.',
      },
      {
        title: 'White petals (never pure white)',
        recipe: 'Warm light: titanium white + a brush-tip of yellow ochre. Cool light: titanium white + a brush-tip of ultramarine',
        why: 'Pure white petals read as paper. Tinted whites read as petals. Decide the light temperature once and stick with it across all white petals.',
        avoid: 'White straight from the tube. Even the lightest petal areas should have a faint cast.',
      },
      {
        title: 'Stem brown',
        recipe: '2 parts sap green + 1 part alizarin crimson',
        why: 'A living plant\'s brown isn\'t earth brown — it\'s an unsaturated green. Burnt umber or raw umber look like dead wood; this mix looks like life.',
        avoid: 'Burnt umber for living stems. Save it for dead branches and twigs.',
      },
    ],
    portrait: [
      {
        title: 'Base skin tone (light, medium, or dark)',
        recipe: 'Light skin: 4 parts titanium white + 1 part yellow ochre + 0.5 part alizarin crimson. Medium: shift ratio to 2:1:1. Dark: 1 part ochre + 1 part burnt sienna + 0.5 part alizarin + a touch of white',
        why: 'Skin is rarely "pink" or "tan" — it\'s a balance of yellow (warmth) and red (life) tinted to the right value. Adjusting ratios, not pigments, is how you handle different skin tones with the same paints.',
        avoid: 'Reaching for a "flesh" tube. It will look the same on every face you paint.',
      },
      {
        title: 'Shadow skin',
        recipe: 'Base skin tone + 1 part ultramarine + a touch of burnt sienna',
        why: 'Skin shadows are cooler and slightly more saturated than the lit side — never grey, never brown. The ultramarine cools, the sienna keeps it warm enough to read as human.',
        avoid: 'Black for skin shadow. The face will look bruised.',
      },
      {
        title: 'Lip colour',
        recipe: '2 parts alizarin crimson + 1 part burnt sienna + 1 part titanium white. Add a tiny dot of ultramarine for cool lips.',
        why: 'Lips are skin with more red; their shadow is the most saturated part of most faces. Pure red looks costume-y; this mix looks alive.',
        avoid: 'Cadmium red. Too orange-leaning for most skin tones.',
      },
      {
        title: 'Eye whites',
        recipe: 'Titanium white + a brush-tip of ultramarine + a brush-tip of yellow ochre (about 5% of each)',
        why: 'Pure white eye whites look like a mask. Real eyes are slightly cool and slightly warm depending on the area — the mix integrates them into the face.',
        avoid: 'White straight from the tube in the eyes. It\'s the single most common reason painted portraits look creepy.',
      },
    ],
    animal: [
      {
        title: 'Warm fur (browns, tans, golden)',
        recipe: '2 parts burnt sienna + 1 part yellow ochre + a touch of titanium white',
        why: 'Most "brown" fur is a mix of red-brown and gold. A pre-mixed brown tube is one note; this combination gives variation when you sweep the brush through a wet puddle.',
        avoid: 'Pre-mixed brown straight from the tube for the whole coat. The result is uniform and lifeless.',
      },
      {
        title: 'Cool grey fur',
        recipe: "1 part Payne's grey + 2 parts titanium white + a touch of burnt sienna",
        why: 'Pure grey fur reads as concrete. The hint of warmth in the burnt sienna keeps grey fur on the warm side of cool — which is how grey actually appears in fur.',
        avoid: 'Ivory black + white. The resulting grey is flat and lifeless.',
      },
      {
        title: 'Chromatic black fur',
        recipe: '1 part ultramarine + 1 part burnt umber',
        why: 'This mix reads as black but has the temperature variation real black fur has. Pure black flattens form completely; you can\'t see the volume of a black animal painted in pure black.',
        avoid: 'Pure black from a tube. You\'ll lose the form entirely.',
      },
      {
        title: 'Eye + highlight',
        recipe: 'Iris: local colour + a touch of yellow ochre + ultramarine for shadow. Highlight: a single dot of pure titanium white.',
        why: 'The eye highlight is the only place in the whole painting where pure white belongs. Place it consistently on every eye — top-left or top-right, same in both eyes — and the animal looks alive.',
        avoid: 'Inconsistent highlight placement between two eyes. The animal will look cross-eyed.',
      },
    ],
    stilllife: [
      {
        title: 'Red apple (lit and shadow sides)',
        recipe: 'Lit side: 2 parts cadmium red + 1 part cadmium yellow + 1 part white. Shadow side: 2 parts cadmium red + 1 part alizarin crimson + a touch of viridian.',
        why: 'A red apple isn\'t one red — the lit side is warmer and lighter, the shadow side is cooler and more saturated. Viridian (the complement) deepens the shadow without muddying it.',
        avoid: 'Painting the whole apple in one red and then "shading" with black. You\'ll get a flat shape.',
      },
      {
        title: 'Lemon yellow',
        recipe: 'Lit side: pure cadmium yellow. Shadow side: cadmium yellow + a touch (~10%) of sap green',
        why: 'Yellow doesn\'t darken to brown or grey naturally — it darkens to green. Adding green for the shadow keeps the lemon reading as yellow throughout.',
        avoid: 'Burnt umber to shade yellow. The lemon turns dirty olive instantly.',
      },
      {
        title: 'Ceramic / porcelain shadow',
        recipe: "Payne's grey + a touch (~15%) of the object's local colour",
        why: 'Coloured shadows look real because real shadows pick up reflected light from the object itself. A grey shadow that has a hint of the object\'s own colour bonds the shadow to the form.',
        avoid: 'Generic grey shadows. They look like the object was cut out and pasted onto the canvas.',
      },
      {
        title: 'Cloth folds',
        recipe: 'Base colour + ultramarine in shadow (~20%). Base colour + yellow ochre + titanium white on the lit edge (~30% lighter).',
        why: 'Fabric needs only three values to read as folded: shadow, mid-tone, and highlight. Beginners try to paint five and end up with mud.',
        avoid: 'Smooth blending across the folds. Crisp edges between the three values make the fabric look structured.',
      },
    ],
    cityscape: [
      {
        title: 'Warm brick',
        recipe: '3 parts burnt sienna + 1 part yellow ochre + a touch of alizarin crimson',
        why: 'Brick is rarely just brown — it\'s a warm complex of red-brown and gold. The alizarin gives it the slight pink note that reads as fired clay.',
        avoid: 'Burnt umber. It\'s the colour of mud, not bricks.',
      },
      {
        title: 'Cool concrete',
        recipe: "1 part Payne's grey + 2 parts titanium white + a touch of yellow ochre",
        why: 'Concrete looks "grey" but isn\'t — it picks up warmth from the sun and coolness from the sky. The hint of ochre keeps it from looking like a screen of grey paint.',
        avoid: 'Pure black + white grey. Concrete will look sterile and chalky.',
      },
      {
        title: 'Window glow at dusk',
        recipe: '2 parts cadmium yellow + 1 part cadmium orange',
        why: 'Lit windows at dusk are warmer than daylight — they\'re tungsten or sodium lit. The orange shift is what reads as "evening" rather than "daytime".',
        avoid: 'Long horizontal smears. Windows glow as small dabs of warmth, not lines.',
      },
      {
        title: 'Wet pavement reflections',
        recipe: 'Mirror the colour above (sky, building) at 60% value, broken into horizontal strokes',
        why: 'Wet pavement reflects vertically what\'s above it, but blurred horizontally by surface irregularities. Horizontal strokes are what give the "wet" reading.',
        avoid: 'Mirror-perfect reflections. The lack of distortion reads as ice, not wet pavement.',
      },
    ],
    abstract: [
      {
        title: 'Limit your palette ruthlessly',
        recipe: 'Three colours plus white (e.g. cadmium yellow + cadmium red + ultramarine + titanium white)',
        why: 'Abstract paintings live on relationships, not individual colours. Three pigments give you enough range to mix dozens of secondary colours that automatically harmonize because they share parents.',
        avoid: 'Pulling from ten tubes. The painting will lose coherence within minutes.',
      },
      {
        title: 'Unify with a common added colour',
        recipe: 'A pinch of yellow ochre into every single mix on the palette',
        why: 'A common ingredient ties every region of the painting together at a subconscious level. The eye doesn\'t name it, but it feels the unity.',
        avoid: 'Mixing each puddle independently. Without the common note, the painting falls into a sum of unrelated parts.',
      },
      {
        title: 'Use complements for energy',
        recipe: 'One large area at 80% saturation in your dominant colour. One small accent (~10% of canvas area) in its complement.',
        why: 'Pure complements vibrate against each other and create energy. The trick is the ratio — equal areas cancel each other out; 80/10 makes the small accent sing.',
        avoid: '50/50 complement compositions. They look like a flag, not a painting.',
      },
      {
        title: 'Pull value range deliberately',
        recipe: 'Mix three values for each colour: a 70%-white tint, the colour straight, and a 40%-darkened shade (with complement, not black)',
        why: 'Abstracts that fail usually fail on value, not colour. Three deliberate values per hue give you enough contrast to organize the composition without the colour overpowering it.',
        avoid: 'Working in mid-values across the whole painting. The eye has nowhere to land.',
      },
    ],
    default: [
      {
        title: 'Avoid pure black',
        recipe: 'Ultramarine + burnt sienna (1:1 for neutral; shift the ratio for warm or cool)',
        why: 'Pure black flattens form and deadens colour. A mixed near-black has temperature and lets neighbouring colours breathe.',
        avoid: 'Reaching for black in any landscape, portrait, or floral. It is rarely the right answer.',
      },
      {
        title: 'Avoid pure white',
        recipe: 'Titanium white + a brush-tip of yellow ochre (warm light) or ultramarine (cool light)',
        why: 'Pure white is colder and brighter than anything in real life. Tinting it by even 5% integrates it into the painting.',
        avoid: 'Tube-white highlights. They always look like stickers.',
      },
      {
        title: 'Greys with character',
        recipe: 'Two complementary colours mixed (blue + orange, red + green, purple + yellow)',
        why: 'Mixed greys carry a faint cast that shifts toward warm or cool depending on the ratio. Real-world greys are never neutral; mixed greys aren\'t either.',
        avoid: 'Black + white greys. They\'re lifeless on any surface.',
      },
      {
        title: 'Test on a scrap of the same surface',
        recipe: 'A small swatch of the painting surface set aside for tests',
        why: 'Paint colour shifts as it dries — acrylic and gouache get darker, watercolour gets lighter, oil stays close. Testing on the same surface tells you what the dry colour will actually be.',
        avoid: 'Mixing on the palette and judging the wet colour. The colour you commit to is the dry one.',
      },
    ],
  };

  // ============================================================
  // Shading sub-steps — 7 form-modelling moves
  // ============================================================
  const SHADING_SUBSTEPS = [
    {
      title: 'Find your light source',
      tag: 'Decide once. Stick with it.',
      why: 'A consistent light direction is what tells the brain "this is a real object". Two competing light sources collapse the illusion instantly, even if every other element is correct.',
      how: 'Look at your reference. Identify which direction the strongest light comes from — usually upper-left or upper-right in classical compositions. Sketch a small arrow in the margin of your palette or paper.',
      avoid: 'Lighting different objects from different sides "for visual interest". Pick one direction and let everything obey it.',
    },
    {
      title: 'Lay down the mid-tone',
      tag: 'The "true" colour of the form.',
      why: 'The mid-tone is the colour the object would be in even, average light — neither lit nor shadowed. Getting this right means every shadow and highlight has a correct baseline to be measured against.',
      how: 'Mix the local colour as it appears in normal light. For each form, apply it as a flat, full-coverage pass with a brush sized to the form — a #8 for a large apple, a #4 for a small one.',
      avoid: 'Skipping straight to dark and light extremes. Without a calibrated mid-tone, everything else floats.',
    },
    {
      title: 'Add the shadow side',
      tag: 'Cooler and slightly darker.',
      why: 'The shadow side of a form is two things: darker (less light reaches it) and cooler (light always has a temperature, so the absence of light tends to read as the opposite temperature). Both shifts matter.',
      how: 'Mix the mid-tone with a touch (~15%) of its complement plus a small amount of ultramarine or dioxazine purple. Paint the entire shadow side as one flat shape — no internal modelling yet.',
      avoid: 'Greying the shadow with black. Black removes both the cool shift and the colour life of the mid-tone.',
    },
    {
      title: 'Place the core shadow',
      tag: 'The darkest band on the form.',
      why: "The core shadow is the narrow stripe where the form turns most sharply away from the light. It's the darkest point on the object itself (not counting cast shadows). Without it, the form looks soft and rubbery.",
      how: 'Identify where the surface angle is roughly perpendicular to the light direction — that\'s where the core shadow runs. Apply a darker version of the shadow mix (add another 20% complement) as a narrow band with a #2 or #4 round, following the form\'s curve.',
      avoid: 'A wide core shadow. It should be a band, not a wash; if it covers a third of the form, it\'s too big.',
    },
    {
      title: 'Bring in reflected light',
      tag: 'A subtle glow inside the shadow.',
      why: 'Light bounces off nearby surfaces back onto the shadow side. This faint glow is what makes a shadow read as "in a room" instead of "in a void" — but it has to be subtle, never brighter than the lit side.',
      how: 'Inside the shadow side, away from the core shadow and toward the form\'s edge, lighten and warm the shadow mix by ~15%. Apply it lightly with a soft brush, scumbling rather than placing flat.',
      avoid: 'Reflected light brighter than the lit side\'s shadow. It instantly looks unnatural.',
    },
    {
      title: 'Place the highlight',
      tag: 'One bright note, not five.',
      why: 'The highlight is where light directly reflects off the surface — its sharpness and brightness tell you what the surface is made of. On glass and eyes it\'s a near-white point; on matte forms it\'s just a lighter version of the local colour.',
      how: 'Identify where the form sits perpendicular to the light (the opposite of the core shadow). On reflective surfaces, dab a small spot of nearly-pure white with a #2 round. On matte surfaces, lighten the mid-tone with white and ochre by 30% and apply softly.',
      avoid: 'Multiple equally-bright highlights. One dominant highlight beats five competing ones every time.',
    },
    {
      title: 'Step back. Squint. Stop.',
      tag: 'Judge from across the room.',
      why: 'The eye stops reading detail and starts reading form when you squint or move away. If the form reads as solid from three metres, your shading has worked. If it doesn\'t, fiddling with detail won\'t fix it — only adjusting the shadow value will.',
      how: 'Put the brush down, walk three metres away, and squint hard at the painting for ten seconds. If the form reads as round and present, sign it. If it looks flat, deepen the shadow side — never brighten the highlight.',
      avoid: 'Over-lightening to "make it pop". Beginners almost always darken the highlight when they should have darkened the shadow.',
    },
  ];

  // ============================================================
  // Effects — per medium
  // ============================================================
  const EFFECTS_BY_MEDIUM = {
    watercolor: [
      {
        title: 'Wet-into-wet',
        how: "Wet your paper with clean water using a 1-inch flat or hake until the surface shines but doesn't pool. Load a #10 round with juicy paint (cream consistency) and touch it lightly to the damp area. The pigment will diffuse on its own.",
        when: 'Best for skies, mist, soft backgrounds, blurred distance, atmospheric effects. Useless for sharp-edged details.',
        avoid: "Going back into a drying wash. You'll create hard 'blooms' or 'cauliflowers' that won't lift cleanly.",
      },
      {
        title: 'Lifting (blotting out lights)',
        how: 'On a still-wet wash, press a clean tissue, dry brush, or cotton swab onto the area you want lighter. For dry washes, scrub the spot with a stiff damp brush and blot with tissue.',
        when: 'Use for clouds in a wet sky, fixing soft mistakes, reclaiming highlights, or softening hard edges. Especially useful on student-grade paper which lifts more readily than professional.',
        avoid: 'Lifting staining pigments (phthalos, alizarin, dioxazine) — they don\'t come off. Test pigments on a scrap first.',
      },
      {
        title: 'Salt texture',
        how: 'On a freshly wet wash (still shiny), sprinkle table salt or coarse sea salt sparingly. Let it dry completely (15+ minutes), then brush the salt off with a dry brush. The salt pulls pigment outward, leaving star-burst textures.',
        when: 'Distant grasses, weathered rocks, frost on glass, abstract textures. One use per painting — overdone, it looks gimmicky.',
        avoid: 'Adding salt to a dried wash. Nothing happens. Timing matters more than the salt itself.',
      },
      {
        title: 'Dry brush',
        how: 'Load a stiff round (sable or synthetic, #4–6) with paint at "cream" consistency, then squeeze out 80% of it on a paper towel. Drag the brush sideways across dry paper — the bristles will skip across the paper texture, leaving broken marks.',
        when: 'Grass blades, fur, weathered wood, rough stone, anything textured. Most useful in the final 10% of a painting.',
        avoid: 'A wet brush. The whole point is the dryness — a wet brush leaves a flat mark.',
      },
    ],
    acrylic: [
      {
        title: 'Glazing',
        how: 'Thin paint with acrylic glazing medium at a 1:5 paint-to-medium ratio. Apply over a fully dry under-painting with a soft synthetic flat (#6 or #8) in a single confident pass. Wait 20 minutes between glazes.',
        when: 'Deepening shadows, unifying a passage with a colour wash, intensifying saturated areas, building luminous depth (especially for skin tones, atmospheric distance, sunset gradients).',
        avoid: 'Glazing over wet paint or with water alone. Water breaks the binder; the result is patchy and flat.',
      },
      {
        title: 'Scumbling',
        how: 'Load a stiff bristle brush (#6 filbert) with thick, slightly drier paint, then drag it lightly across a fully dry darker surface. The under-colour shows through in places. Keep pressure feather-light.',
        when: 'Clouds, fur, weathered walls, distant foliage, broken sky, mist over water. Any surface where you want texture and variation rather than smooth coverage.',
        avoid: 'Wet, fluid paint. Scumbling works because of friction — wet paint just lays down flat.',
      },
      {
        title: 'Palette knife impasto',
        how: 'Load a metal palette knife with thick paint straight from the tube and apply directly to the canvas. Press, drag, or twist the knife. Keep the paint ridges crisp — that\'s what catches real light.',
        when: 'Snow highlights, sparkle on water, thick clouds, impasto sky, focal accents in any painting. Use sparingly — one or two passages of impasto in an otherwise smooth painting create real visual hierarchy.',
        avoid: 'Knife work in flat passages. The whole canvas in impasto looks like cake icing, not paint.',
      },
      {
        title: 'Spatter',
        how: 'Load an old toothbrush with thinned paint (1:1 with water), hold it 15–20 cm from the canvas, and run your thumb across the bristles. Test on scrap paper first to gauge density. Mask areas you don\'t want spattered with a torn paper edge.',
        when: 'Stars, snow, rain, sand, weathered texture, abstract energy. Especially good for adding visual noise to too-clean passages.',
        avoid: 'Spattering without masking. Stars in the moonlit lake are not what you want.',
      },
    ],
    oil: [
      {
        title: 'Blending (alla prima)',
        how: 'Work two adjacent wet colours toward each other with a soft, dry brush (sable mop or soft synthetic #6). Use light pressure and crosshatch the brush back and forth across the boundary. Oils give you hours of working time.',
        when: 'Skin, skies, sunsets, soft cloth folds, atmospheric distance. Most useful where smooth gradients matter.',
        avoid: 'Over-blending. Beginners often blend until everything looks plastic. Stop when the transition reads convincingly — usually three or four passes, not twenty.',
      },
      {
        title: 'Glazing',
        how: 'Mix transparent pigment with a glazing medium (linseed oil + a few drops of OMS) at a 1:3 paint-to-medium ratio. Apply over a fully dry under-painting with a soft brush. Each glaze dries in 1–3 days.',
        when: 'Building luminous depth in skin, glass, deep shadows, jewel tones. The classical method for Old Master glow.',
        avoid: 'Glazing with opaque pigments (titanium white, cadmiums). They have to be transparent (alizarin, phthalos, dioxazines, ultramarine) to work as glazes.',
      },
      {
        title: 'Impasto',
        how: 'Load thick, undiluted paint from the tube onto a stiff hog filbert (#6–8) or a palette knife. Apply in a single confident stroke and don\'t over-work it — the brushmarks are part of the effect. Allow weeks for thick impasto to fully dry.',
        when: 'Highlights, focal points, foliage masses, snow, broken cloud edges. Most powerful when contrasted with thin, smooth passages elsewhere.',
        avoid: 'Impasto in the under-layers. Fat-over-lean means impasto only in the final layers; otherwise the painting cracks.',
      },
      {
        title: 'Sgraffito',
        how: 'While the top layer is still wet (within hours of painting), scratch into it with the wooden end of your brush, a knitting needle, or a palette knife edge. The under-colour shows through the scratched line.',
        when: 'Fine lines that paint can\'t make — single hairs, grass blades, wood grain, signatures, fine textures. A single technique that handles a job no brush does well.',
        avoid: 'Sgraffito on dry paint. You\'ll scratch the surface but won\'t reveal the under-colour.',
      },
    ],
    gouache: [
      {
        title: 'Opaque layering over dark',
        how: 'On a fully dry darker layer, apply lighter gouache at cream consistency with a #4 round. Single confident strokes — don\'t brush back into the wet paint, which will lift the dark underneath. Reload the brush frequently.',
        when: 'Stars on a night sky, highlights on shadows, light textures over dark grounds, reclaiming lost light areas. The signature trick of gouache illustration.',
        avoid: 'Over-thinned light paint. Watery gouache won\'t cover dark — it will streak and look weak.',
      },
      {
        title: 'Dry brush',
        how: 'Load a #2 or #4 flat with paint at single-cream consistency, blot 70% on a paper towel, then drag it sideways across dry gouache. The bristles will skip and leave broken marks.',
        when: 'Fur, grass, fabric weave, distant trees, textured surfaces. Gouache holds dry-brush marks better than watercolour because of its opacity.',
        avoid: 'Wet paint for dry brush. The technique relies on the brush being almost dry — too wet and it lays down a flat smear.',
      },
      {
        title: 'Soft gradient blend',
        how: 'Lay down two adjacent colours wet, then with a damp (not wet) #6 soft round, sweep horizontally across the boundary in single strokes. Work fast — gouache sets within 5 minutes and after that gradients are impossible.',
        when: 'Sky bands, soft cloth folds, gentle background transitions. Best for short gradients (under 5 cm); long gradients are difficult in gouache.',
        avoid: 'Re-blending after it starts setting. You\'ll lift the underneath and tear the surface.',
      },
      {
        title: 'Gouache spatter or stipple',
        how: 'For spatter, load an old toothbrush with diluted gouache (1:2 paint to water) and flick with your thumb across the bristles. For stipple, dab a stiff round (#4 hog) lightly and repeatedly on the surface, varying density.',
        when: 'Stars, snow, sand, freckles, distant foliage, fabric texture. Best for adding "noise" to flat areas.',
        avoid: 'Spattering wet on top of a wet shape. Both will bloom into each other and lose their identity.',
      },
    ],
    pencil: [
      {
        title: 'Burnishing',
        how: 'After 4–5 light layers of colour, press hard with a colourless blender pencil (or a light pencil like Prismacolor Cream) in small circular motions. The wax/oil binder smooths the surface and brings out a satin sheen.',
        when: 'Focal areas, highlights on smooth objects (apples, glass, eyes), polished surfaces, areas you want to read as smooth or shiny. Only burnish 20–30% of the drawing.',
        avoid: 'Burnishing too early. With only 1–2 layers down, you\'ll fill the paper\'s tooth and prevent further layers from gripping.',
      },
      {
        title: 'Solvent blending',
        how: 'After 3+ layers of colour, lightly brush the area with a colourless blender pencil dipped in odourless mineral spirits (or use a Zest-It blender pen). Work in small circles. Let dry 5 minutes before adding more pencil.',
        when: 'Smooth gradients, painterly effects, large flat areas (skies, backgrounds), soft skin. The closest coloured pencil gets to looking like paint.',
        avoid: 'Soaking the paper. A barely-damp blender is enough; over-wet and the paper buckles and the pigment lifts.',
      },
      {
        title: 'Indenting (impressing white lines)',
        how: 'Before any colour goes down, press hard lines into the paper with a knitting needle, ballpoint pen, or the back of a metal nib. When you later layer colour with the side of a pencil, the indented lines stay paper-white.',
        when: 'Whiskers, hair highlights, grass blades, fine bright lines — anything where you need a single light mark across a darker area. Impossible to achieve any other way.',
        avoid: 'Indenting after colour goes down. The indent will work but the line will pick up colour from above.',
      },
      {
        title: 'Optical colour mixing through layering',
        how: 'Build colour in 4–6 light layers, putting the lightest hue down first (e.g. yellow), then mid (orange), then richer (red), then deepest (alizarin or red-violet). Switch stroke direction (vertical → 45° → horizontal) between layers.',
        when: 'All saturated coloured pencil work. The luminosity of the medium comes from layered translucent colours mixing in the eye, not on the paper.',
        avoid: 'Putting the deepest colour down first. It overpowers every subsequent layer and the surface looks muddy.',
      },
    ],
  };

  const ENCOURAGEMENT = [
    'Your first painting will not be your best, and that is the entire point. Every brushstroke is information for the next one.',
    "Step away every 20 minutes. Distance reveals problems your nose can't see at six inches.",
    "A 'ruined' painting often becomes the most interesting one after one more bold pass. Don't stop too early or too late — stop when you're scared to add one more stroke.",
    "No one looks at a painting as closely as the painter does. Your 'mistakes' are texture, character, your hand on the canvas. Sign it.",
  ];

  // ============================================================
  // SVG reference scene
  // ============================================================
  function buildSvgScene(subject, mood, palette) {
    const c = (i) => palette[i % palette.length].hex;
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
            <stop offset="0%"   stop-color="${c(7)}"/>
            <stop offset="40%"  stop-color="${c(2)}"/>
            <stop offset="70%"  stop-color="${c(1)}"/>
            <stop offset="100%" stop-color="${c(6)}"/>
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
        <circle cx="290" cy="140" r="40" fill="${c(7)}" opacity="0.95"/>
        <circle cx="290" cy="140" r="60" fill="${c(7)}" opacity="0.15"/>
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
          <circle r="34" fill="${c(2)}"/>
          <circle r="18" fill="${c(7)}" opacity="0.7"/>
        </g>
        <path d="M200 320 Q190 420 170 500" stroke="${c(4)}" stroke-width="8" fill="none"/>
        <ellipse cx="160" cy="400" rx="34" ry="14" fill="${c(4)}" transform="rotate(-30 160 400)"/>
      `;
    } else if (subject === 'portrait') {
      scene = `
        <rect width="400" height="500" fill="${c(5)}" opacity="0.25"/>
        <rect width="400" height="500" fill="#e7d9c1" opacity="0.6"/>
        <ellipse cx="200" cy="220" rx="110" ry="140" fill="${c(0)}" opacity="0.55"/>
        <ellipse cx="200" cy="220" rx="100" ry="130" fill="${c(0)}"/>
        <ellipse cx="200" cy="120" rx="120" ry="80" fill="${c(2)}"/>
        <circle cx="170" cy="220" r="8" fill="#2a1f15"/>
        <circle cx="230" cy="220" r="8" fill="#2a1f15"/>
        <path d="M170 290 Q200 310 230 290" stroke="${c(4)}" stroke-width="5" fill="none"/>
        <rect x="120" y="380" width="160" height="120" fill="${c(5)}"/>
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
        <ellipse cx="200" cy="230" rx="10" ry="6" fill="${c(2)}"/>
      `;
    } else if (subject === 'stilllife') {
      scene = `
        <rect width="400" height="500" fill="#e7dcc2"/>
        <rect y="340" width="400" height="160" fill="${c(5)}" opacity="0.6"/>
        <ellipse cx="160" cy="340" rx="60" ry="14" fill="#000" opacity="0.15"/>
        <circle cx="160" cy="300" r="46" fill="${c(0)}"/>
        <ellipse cx="260" cy="345" rx="50" ry="12" fill="#000" opacity="0.15"/>
        <ellipse cx="260" cy="310" rx="38" ry="40" fill="${c(1)}"/>
        <rect x="100" y="340" width="220" height="6" fill="${c(4)}"/>
      `;
    } else if (subject === 'cityscape') {
      scene = `
        <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#cfd9e0"/><stop offset="100%" stop-color="#e7d6c4"/>
        </linearGradient></defs>
        <rect width="400" height="500" fill="url(#sky)"/>
        <rect x="40"  y="220" width="60"  height="280" fill="${c(0)}"/>
        <rect x="110" y="180" width="80"  height="320" fill="${c(2)}"/>
        <rect x="200" y="240" width="50"  height="260" fill="${c(0)}"/>
        <rect x="260" y="160" width="100" height="340" fill="${c(4)}"/>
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
        <polygon points="80,400 220,260 360,420" fill="${c(3)}" opacity="0.75"/>
        <circle cx="280" cy="380" r="60" fill="${c(4)}" opacity="0.7"/>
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
      </svg>`;
  }

  // ============================================================
  // Rendering helpers
  // ============================================================
  function escapeFieldName(name) {
    return name.replace(/[^a-z0-9]/gi, '-').toLowerCase();
  }

  function renderRichCards(el, items, options = {}) {
    el.innerHTML = '';
    const fieldOrder = options.fields || ['recipe', 'why', 'how', 'when', 'avoid'];
    const fieldLabels = {
      recipe: 'Recipe',
      why:    'Why',
      how:    'How',
      when:   'When to use',
      avoid:  'Avoid',
    };

    items.forEach((item) => {
      const li = document.createElement('li');
      if (typeof item === 'string') {
        li.innerHTML = `<div class="card-body">${item}</div>`;
        el.appendChild(li);
        return;
      }
      const parts = [];
      if (item.title) parts.push(`<h4 class="card-title">${item.title}</h4>`);
      for (const field of fieldOrder) {
        if (item[field]) {
          parts.push(
            `<p class="card-row card-row--${escapeFieldName(field)}">` +
              `<span class="card-label">${fieldLabels[field] || field}</span>` +
              `<span class="card-text">${item[field]}</span>` +
            `</p>`
          );
        }
      }
      li.innerHTML = parts.join('');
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
        <div class="palette-hex">${p.hex.toUpperCase()}</div>
      `;
      row.appendChild(chip);
    });
  }

  // ============================================================
  // Stepper
  // ============================================================
  const STEP_META = [
    { label: 'Reference',  accent: '#2d7480' },
    { label: 'Palette',    accent: '#6b3a5b' },
    { label: 'Sketch',     accent: '#d9a44a' },
    { label: 'Base layers',accent: '#5e7c4f' },
    { label: 'Mixing',     accent: '#c8553d' },
    { label: 'Shadows',    accent: '#3d4d7a' },
    { label: 'Effects',    accent: '#1e5563' },
    { label: 'Finish',     accent: '#d4a437' },
  ];

  let currentStep = 1;
  const totalSteps = STEP_META.length;

  function renderTrail() {
    const trail = $('#step-trail');
    trail.innerHTML = '';
    STEP_META.forEach((m, i) => {
      const stepNum = i + 1;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'trail-step';
      btn.dataset.step = String(stepNum);
      btn.style.setProperty('--accent', m.accent);
      btn.innerHTML = `<span class="trail-num">${String(stepNum).padStart(2, '0')}</span><span class="trail-label">${m.label}</span>`;
      btn.addEventListener('click', () => goToStep(stepNum));
      trail.appendChild(btn);
    });
  }

  function goToStep(n) {
    n = Math.max(1, Math.min(totalSteps, n));
    currentStep = n;

    $$('.step-panel').forEach((p) => {
      const stepNum = parseInt(p.dataset.step, 10);
      p.classList.toggle('hidden', stepNum !== n);
    });

    $$('.trail-step').forEach((b) => {
      const stepNum = parseInt(b.dataset.step, 10);
      b.classList.toggle('active', stepNum === n);
      b.classList.toggle('done', stepNum < n);
    });

    $('#step-indicator').textContent = `Step ${n} of ${totalSteps}`;
    $('#step-back').disabled = n === 1;
    const nextBtn = $('#step-next');
    if (n === totalSteps) {
      nextBtn.textContent = 'Finish →';
    } else {
      nextBtn.innerHTML = 'Next step <span class="cta-arrow">→</span>';
    }

    const activeTrail = $('.trail-step.active');
    if (activeTrail) activeTrail.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    $('#step-stage').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ============================================================
  // Sub-stepper (shading)
  // ============================================================
  let currentSub = 1;
  const totalSubs = SHADING_SUBSTEPS.length;

  function renderSubTrail() {
    const trail = $('#sub-trail');
    trail.innerHTML = '';
    SHADING_SUBSTEPS.forEach((_, i) => {
      const n = i + 1;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sub-dot';
      b.dataset.sub = String(n);
      b.textContent = n;
      b.addEventListener('click', () => goToSub(n));
      trail.appendChild(b);
    });
  }

  // Render all sub-cards once into the DOM, toggle .hidden for active state.
  // This means the printable DOM always contains all seven, even though only
  // one is visible on screen at a time.
  function renderSubCards() {
    const stage = $('#sub-stage');
    stage.innerHTML = SHADING_SUBSTEPS.map((item, i) => {
      const n = i + 1;
      const hiddenCls = i === 0 ? '' : ' hidden';
      return `
        <div class="sub-card${hiddenCls}" data-sub="${n}">
          <div class="sub-card-eyebrow">Sub-step ${n} of ${totalSubs}</div>
          <h4 class="card-title">${item.title}</h4>
          <p class="card-tag">${item.tag}</p>
          <p class="card-row card-row--why"><span class="card-label">Why</span><span class="card-text">${item.why}</span></p>
          <p class="card-row card-row--how"><span class="card-label">How</span><span class="card-text">${item.how}</span></p>
          <p class="card-row card-row--avoid"><span class="card-label">Avoid</span><span class="card-text">${item.avoid}</span></p>
        </div>
      `;
    }).join('');
  }

  function goToSub(n) {
    n = Math.max(1, Math.min(totalSubs, n));
    currentSub = n;
    $$('.sub-card').forEach((c) => {
      const idx = parseInt(c.dataset.sub, 10);
      c.classList.toggle('hidden', idx !== n);
    });
    $$('.sub-dot').forEach((d) => {
      const idx = parseInt(d.dataset.sub, 10);
      d.classList.toggle('active', idx === n);
      d.classList.toggle('done', idx < n);
    });
    $('#sub-indicator').textContent = `${n} of ${totalSubs}`;
    $('#sub-back').disabled = n === 1;
    $('#sub-next').disabled = n === totalSubs;
  }

  // ============================================================
  // Form submit
  // ============================================================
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
    const palette = buildPalette(subject, mood);

    // Reference
    const referenceImg = $('#reference-img');
    const referencePlaceholder = $('#reference-placeholder');
    if (uploadedDataUrl) {
      referenceImg.src = uploadedDataUrl;
      referenceImg.classList.remove('hidden');
      referencePlaceholder.classList.add('hidden');
      $('#reference-caption').textContent = "Your sketch — we'll guide you from here.";
    } else {
      const svg = buildSvgScene(subject, mood, palette);
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      referenceImg.src = url;
      referenceImg.classList.remove('hidden');
      referencePlaceholder.classList.add('hidden');
      $('#reference-caption').textContent = "An artist's impression based on your description — a loose guide, not a rule.";
    }

    // Vision echo
    const visionEcho = $('#vision-echo');
    if (vision) {
      visionEcho.textContent = vision;
      visionEcho.classList.remove('hidden');
    } else {
      visionEcho.classList.add('hidden');
    }

    // Palette
    renderPalette(palette);
    const subjectLabel = subject === 'default' ? 'painting' : subject;
    let paletteNote = `A focused ten-paint palette tuned for your ${subjectLabel}${mood ? ' with a ' + mood + ' mood' : ''}.`;
    if (mood && MOOD_NOTES[mood]) paletteNote += ' ' + MOOD_NOTES[mood];
    $('#palette-notes').textContent = paletteNote;

    // Sketch
    let sketchSteps = (SKETCH_STEPS[subject] || SKETCH_STEPS.default).slice();
    if (level === 'beginner') {
      sketchSteps.unshift({
        title: 'Before you start: a single breath',
        why: 'The first marks feel high-stakes, but they aren\'t. Sketch is scaffolding — every line of it will be hidden under paint. You cannot mess this up; you can only over-commit too early.',
        how: 'Sit comfortably. Sharpen one HB or 2H pencil. Have a kneaded eraser within reach. Lower your shoulders.',
        avoid: 'Pressing hard, or trying to "draw well". You\'re just placing structure.',
      });
    }
    renderRichCards($('#sketch-steps'), sketchSteps, { fields: ['why', 'how', 'avoid'] });

    // Base layers
    renderRichCards($('#base-steps'), BASE_STEPS_BY_MEDIUM[medium] || BASE_STEPS_BY_MEDIUM.watercolor, { fields: ['why', 'how', 'avoid'] });

    // Mixing
    renderRichCards($('#mixing-tips'), MIXING_TIPS_BY_SUBJECT[subject] || MIXING_TIPS_BY_SUBJECT.default, { fields: ['recipe', 'why', 'avoid'] });

    // Shading sub-steps — reset to first
    goToSub(1);

    // Effects
    renderRichCards($('#effects-tips'), EFFECTS_BY_MEDIUM[medium] || EFFECTS_BY_MEDIUM.watercolor, { fields: ['how', 'when', 'avoid'] });

    // Encouragement
    $('#encouragement').textContent = ENCOURAGEMENT[Math.floor(Math.random() * ENCOURAGEMENT.length)];

    // Reveal + reset stepper to 1
    $('#result').classList.remove('hidden');
    goToStep(1);

    setTimeout(() => $('#result').scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  });

  // ============================================================
  // Wire up
  // ============================================================
  renderTrail();
  renderSubTrail();
  renderSubCards();
  goToSub(1);

  $('#step-back').addEventListener('click', () => goToStep(currentStep - 1));
  $('#step-next').addEventListener('click', () => {
    if (currentStep === totalSteps) {
      $('#restart').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      goToStep(currentStep + 1);
    }
  });
  $('#sub-back').addEventListener('click', () => goToSub(currentSub - 1));
  $('#sub-next').addEventListener('click', () => goToSub(currentSub + 1));

  $('#restart').addEventListener('click', () => {
    $('#result').classList.add('hidden');
    $('#vision').value = '';
    clearBtn.click();
    $('#start').scrollIntoView({ behavior: 'smooth' });
  });

  $('#print').addEventListener('click', () => window.print());

  document.addEventListener('keydown', (e) => {
    if ($('#result').classList.contains('hidden')) return;
    if (e.target.matches('input, textarea, select')) return;
    if (e.key === 'ArrowRight' && currentStep < totalSteps) goToStep(currentStep + 1);
    else if (e.key === 'ArrowLeft' && currentStep > 1) goToStep(currentStep - 1);
  });
})();
