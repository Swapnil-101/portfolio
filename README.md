# Swapnil Tiwari — portfolio

A responsive, dependency-free HTML/CSS/JavaScript portfolio customized from [chandan-02/portfolio](https://github.com/chandan-02/portfolio).

## Run locally

```sh
cd swapnil-portfolio
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173. No install or build step is needed. Deploy this directory to any static host (GitHub Pages, Netlify, Cloudflare Pages, or Vercel).

## Features

- Ivory, navy, and blue editorial theme, with a saved dark-theme option.
- Plus Jakarta Sans typography with Newsreader serif accents and a black-and-white portrait treatment.
- Responsive layouts, keyboard navigation, reduced-motion support, native accessible dialogs, and focus restoration.
- Company-based projects, category filters, contribution notes, and screenshot galleries.
- Experience, skills, education, LinkedIn, email, telephone, and downloadable résumé.
- Concise copy with top highlights for experience, technical leadership in architecture and delivery, and applied AI; detailed contributions stay in project dialogs.

## Content and assets

- Career details and metrics come from the user-provided `Swapnil_CV.pdf`, copied to `assets/Swapnil_CV.pdf`.
- PrepAI and the original owner's résumé, portrait, dates, and unsupported claims were removed.
- BluetickPDF and InterviewGPT replace PrepAI. Their card uses an original product-overview illustration made in HTML/CSS, not a purported screenshot. The company link is https://www.bluetickconsultants.com/.
- CentR, newspaper processing, and Unico screenshots were retained from the requested source repository. See `MEDIA.md` for provenance and editing guidance.
- No personal GitHub profile or project URLs were invented. Company work is presented through case notes.
- Google Fonts are optional; local serif, sans-serif, and monospace fallbacks are supplied.

## Editing

- `index.html`: visible profile, career timeline, project cards, skills, and contact details.
- `app.js`: detailed contribution notes, project filters, theme switching, dialogs, and navigation.
- `media.js`: gallery images and captions.
- `styles.css`: theme tokens, typography, layout, and responsive breakpoints.

## Portrait generation

Tool: built-in imagegen (identity-preserving edit of the supplied photo).

Final prompt:

> Use case: identity-preserve. Asset type: professional software engineer portfolio headshot. The input image is the exact new edit target and identity reference. Use this exact man's face, preserving his facial geometry, eyes, nose, lips, skin texture, age, distinctive hairstyle, beard, moustache, slight head angle, and relaxed gentle smile very faithfully. Replace his black zip-up outerwear with a crisp well-fitted white cotton button-down shirt, open collar, no tie or blazer. Keep the face and hairstyle as close as possible to the provided photograph; do not substitute a generic headshot or reshape his jaw. Remove the visible earbud. Use a simple light-gray studio background and soft professional lighting. Produce tasteful black-and-white photographic tonality with natural texture and gentle contrast, clear detail in the white shirt. Chest-up portrait, vertical 4:5 composition, centered with a little headroom and enough shoulders for a portfolio crop. No added accessories, no text, logos, or watermarks.

Pose correction prompt (built-in imagegen):

> Use case: identity-preserve. Asset type: professional portfolio portrait. Edit the supplied black-and-white portrait of this exact man. Make only the pose correction requested: straighten his head so it is fully upright, with no sideways tilt, level eyes, nose vertically aligned above the center of his mouth, shoulders level and square to the camera, and face and gaze directed straight at the camera. Preserve his individual identity and exact facial features, face shape, hairstyle, hair volume, facial hair, age, natural skin texture, and gentle closed-mouth smile. Keep the same white open-collar shirt, light-gray studio background, black-and-white photographic tonality, soft lighting, and chest-up vertical 4:5 framing with comfortable headroom. Do not add glasses or accessories, do not beautify or reshape his face, no text, logos, or watermark.

Glasses edit prompt (built-in imagegen):

> Use case: identity-preserve. Edit target: this exact black-and-white professional portrait. Make ONE change only: add tasteful thin dark charcoal rounded-rectangular eyeglasses, sized naturally to his face and sitting realistically on his nose and ears. Use clear untinted lenses, subtle realistic reflections, and keep both eyes clearly visible. Preserve everything else precisely: the exact man's identity, facial geometry, upright straight-ahead head and gaze, level shoulders, gentle closed-mouth smile, hair and beard, natural skin texture, white open-collar shirt, light-gray studio background, soft lighting, black-and-white tonality and portrait framing. No facial reshaping, beautification, changes to pose or clothing, text, logos, or watermark.

Latest frame refinement: softly squared, medium-width matte charcoal acetate frames. Edited using built-in imagegen; the exact prompt is in `docs/portrait-frames-prompt.txt`.

Source: the user-supplied photo dated December 18, 2026.
Final full-size asset: `assets/swapnil-portrait-straight.png`.
Optimized website asset: `assets/swapnil-portrait-straight.jpg`.
The website uses the straight-facing portrait without glasses, as requested. Previous portrait variants remain available.

The original photo and résumé outside this repository were left untouched.


## Verification

Browser smoke checks passed at 1440px, 768px, 390px, and 320px widths without horizontal page overflow. Checked local asset responses, all four project dialogs, category filters, nested image galleries, arrow keys, Escape, focus restoration, theme persistence, and JavaScript errors. Desktop/mobile screenshots were visually reviewed. Local previews are in `.preview/` (Git-ignored).
