# A Little Village, A Lifetime of Memories ❤️
React + Vite + Tailwind + Framer Motion + Lucide.

## Run
    npm install
    npm run dev        # open the link it prints (works on your phone via the Network URL)
    npm run build      # production build in /dist (upload to Netlify / Vercel)

## Where things go
- Childhood photos → `public/images/childhood/`  (childhood-1.jpg, childhood-2.jpg are your two photos)
- Recent photos    → `public/images/recent/`     (recent-1.jpg … recent-5.jpg)
- Music            → `public/music/birthday.mp3` (any .mp3, name it exactly that, or change `site.music`)
- ALL text, captions, dates, timeline & letter → `src/data/content.js`

## Replace / add a photo
Overwrite the file with the same name, or drop a new file in the folder and add a line in `src/data/content.js`.
Photos are never cropped or stretched.
