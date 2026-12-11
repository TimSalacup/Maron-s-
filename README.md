# Maron’s Filipino Food House

## Run locally

Use Node.js 22.12 or later. Open the project folder in a terminal and run:

    npm ci
    npm run dev

Open the local URL Vite prints. Use Ctrl+C to stop it.

## Project layout

- src/main.jsx mounts the React app.
- src/App.jsx contains the page sections, menu data and scroll effects.
- src/App.css contains the restaurant design and responsive layouts. src/index.css loads the Tailwind utilities.
- src/assets contains the food images, fonts and hero film. public contains the favicon and social sharing image.

GSAP ScrollTrigger drives the hero and food parallax. Motion animates menu captions. The page respects reduced motion and includes a pause control.

## Check and preview

    npm run lint
    npm run build
    npm run preview

## Sources
- The supplied Google Maps listing for Maron’s, place ID ChIJHegdJvuwlzMRdBuGX9z81ag, supplies the visitor address, RP Ambito quotation and photo gallery.
- Hero artwork: AI-enhanced, widescreen adaptation of the supplied meal thumbnail. The silent 1920 × 1080 loop runs for eight seconds.
- Menu and About dish photos are AI-enhanced interpretations of the supplied and listing thumbnails. The bilao is framed tightly around the tray.
- https://www.foodpanda.ph/restaurant/dpk3/marons-filipino-cuisine-food-house supplies the Forest Hill menu, online ordering hours and Lai’s review excerpt. The Nitang branch is a separate listing.
- No store phone or dine-in hours appeared in the supplied listing. Confirm those details and image permissions with the restaurant before public launch.

