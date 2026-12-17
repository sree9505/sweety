// ✏️ EDIT EVERYTHING HERE — all text, captions, dates and image paths live in this one file.
// To replace a photo: overwrite the file in public/images/... with the SAME name,
// or add a new entry and point `src` to it (e.g. "/images/recent/my-new-photo.jpg").

export const site = {
  title: 'A Little Village, A Lifetime of Memories ❤️',
  name: 'Sweety',
  music: '/music/birthday.mp3', // put your song at public/music/birthday.mp3
}

export const opening = {
  intro: 'Some of the most beautiful friendships begin in the simplest places...',
  headline: 'HAPPY BIRTHDAY, SWEETY! ❤️',
  button: 'Open Your Birthday Surprise 🎁',
}

export const story = {
  heading: 'Where Our Beautiful Story Began... 🌸',
  text: "I used to visit my village during holidays, and that's where I met you. Those little holiday visits turned into some of my happiest childhood memories. Playing together, laughing over silly things and enjoying those simple days became memories I'll always treasure.",
  photos: [
    { src: '/images/childhood/childhood-1.jpg', caption: 'Our little village days', tilt: -4 },
    { src: '/images/childhood/childhood-2.jpg', caption: 'Little champ, big attitude', tilt: 3 },
  ],
}

export const childhood = {
  heading: 'Little Us, Big Memories 🥹',
  // Add as many as you like. Nothing is cropped — photos keep their original shape.
  photos: [
    { src: '/images/childhood/childhood-1.jpg', caption: 'Holding hands, even then', date: 'Village holidays' },
    { src: '/images/childhood/childhood-2.jpg', caption: 'Boss baby energy 😎', date: 'Village holidays' },
    { src: '/images/childhood/placeholder.svg', caption: 'Add your next childhood photo here', date: 'Add a date' },
  ],
}

export const recent = {
  heading: "Look How Far We've Come ❤️",
  photos: [
    { src: '/images/recent/recent-1.jpg', caption: 'Dressed up and together', date: 'Add a date' },
    { src: '/images/recent/recent-2.jpg', caption: 'Silly as ever', date: 'Add a date' },
    { src: '/images/recent/recent-3.jpg', caption: 'Rooftop smiles', date: 'Add a date' },
    { src: '/images/recent/recent-4.jpg', caption: 'Same friends, new chapters', date: 'Add a date' },
    { src: '/images/recent/recent-5.jpg', caption: 'Sharing a moment', date: 'Add a date' },
  ],
}

// No invented events — these are placeholders. Replace "when" and "note" with your real ones.
export const timeline = {
  heading: 'Our Friendship Journey',
  items: [
    { title: 'Childhood village holiday visits', when: 'Add a year', note: 'Every holiday, the village felt like home because of you.' },
    { title: 'The first memories together', when: 'Add a year', note: 'Write a first memory you both remember.' },
    { title: 'Our endless childhood fun', when: 'Add a year', note: 'Games, giggles and long sunny days.' },
    { title: 'All those unforgettable little moments', when: 'Add a year', note: 'The tiny moments that became the biggest ones.' },
    { title: 'Growing up and changing with time', when: 'Add a year', note: 'Life changed us, but not this.' },
    { title: 'Recent pictures and new memories', when: 'Add a year', note: 'Newer photos, same smiles.' },
    { title: 'A friendship that remains special', when: 'Today', note: 'Still here. Still ours.' },
  ],
}

export const letter = {
  heading: 'A Little Letter for You, Sweety 💌',
  tap: 'Tap the envelope to open',
  paragraphs: [
    'Dear Sweety,',
    'Who knew those little village holiday visits would give me a friendship that I would cherish for a lifetime?',
    'Whenever I think about our childhood, I remember those simple days, endless laughter, silly moments and beautiful memories we created together.',
    'Life has changed, we have grown up, and everything around us is different now. But those childhood memories will always have a special place in my heart.',
    "I'm so lucky that my village holidays gave me a friend like you.",
    'I wish you endless happiness, success, good health and all the beautiful things life has to offer.',
    'No matter how far life takes us, those little memories will always bring a smile to my face.',
    'Happy Birthday, Sweety! ❤️',
    'With lots of love!',
  ],
}

export const cake = {
  heading: 'Make a Wish, Sweety 🎂',
  hint: 'Tap the candles to blow them out',
  secretButton: 'Reveal a secret birthday message 🤫',
  secret: 'Whatever you wished for — I hope every bit of it comes true. You deserve it all. (Edit this secret message in src/data/content.js)',
}

export const finale = {
  button: 'One last surprise ✨',
  lines: [
    'Every village has a story, but mine has you.',
    "From those little holiday days to the people we are today, I'm grateful for every memory.",
    'Happy Birthday, Sweety! ❤️',
    "Here's to a lifetime of friendship, laughter and beautiful memories.",
  ],
}
