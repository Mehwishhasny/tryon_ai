# TryOn AI — Style Studio 2.0

Run `index.html` using VS Code Live Server, or deploy the entire directory to Vercel. Include the assets folder.

- Seven eyewear styles, four earring options and two necklace options, all local cutout images.
- Female sample portrait, camera or uploaded photo; wear multiple categories together; separate adjustment controls; save favourites and complete looks; export PNG snapshots.
- AI fitting uses MediaPipe Face Landmarker 0.10.21 fetched from jsDelivr and Google. HTTPS or localhost and internet access are required for camera / model loading. A manually calibrated sample and manual fitting remain available without the model.
- Jewellery placements are approximate face-landmark-based estimates, not ear/neck detection, physical measurements, or 3D occlusion. Products have fixed photographed-style finishes (no dynamic lens recolouring in this edition). Image assets are AI-generated, not actual product photography or a real person. Silver variants are digitally recoloured.
- No paid API, accounts, backend, checkout or photo uploads to a server. Saved looks store accessory IDs and adjustment values locally, not portraits.

## Realistic fitting update
- Seven cleaned front-only eyewear overlays; folded temples are removed, with original catalogue photos retained.
- Adjusted sample eye alignment and earring scale.
- Shorter, wider necklace drape, refined neckline anchor and subtle contact shadows.
- 2D fitting, not 3D geometry or true neck/ear occlusion. Jewellery remains estimated on uploaded photos and camera.

## Personal style assistant
Choose an occasion, outfit colour, preferred metal, and style; optionally use an estimated face shape. The assistant generates three coordinated accessory looks using deterministic styling rules. Face shape estimates use MediaPipe facial landmarks when available, not a generative AI service. Apply any look without resetting accessory fitting adjustments. Remember eyewear size stores your preferred scale in browser local storage (100% default, not a fixed measurement). No makeup, additional paid API, or backend is included.

Validation: 120 recommendation input combinations passed the rule checks. Embedded Chromium rendering and event handlers passed with bundled images and simulated local storage, including applying/saving a look and storing a 109% eyewear preference. Direct navigation was blocked by the test environment; live camera/model and actual browser storage persistence were not retested.


Update: refreshed visual theme with a softer slate/ivory background and new typography using DM Sans + Playfair Display.

## Jewellery Edition 3.1
11 earrings, 11 necklaces, 7 eyewear designs. Added 16 locally rendered transparent jewellery PNGs, separate fit presets, metal/style filters, chain drape and earring spacing controls, and matching jewellery recommendations. Images are digital design renders, not real product photography. The preview is a 2D fitting approximation; it does not reconstruct hair occlusion or measure jewellery size.

To share: upload the **contents** of this folder, including assets and style-engine.mjs, to GitHub and deploy as a static site on Vercel (Framework Preset: Other). Share the HTTPS URL. Camera needs browser permission and HTTPS or localhost. External model and web fonts need internet; manual sample fitting works with the local assets. On mobile, open the URL in Chrome or Safari rather than an in-app browser.
