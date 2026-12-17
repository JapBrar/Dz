// ---------------------------------------------------------------
//  EVERYTHING SHE CAN SEE BEFORE THE UNLOCK
//  Change the words between the quotes. Keep the quotes and commas.
//  If your sentence has an apostrophe, use "double quotes" around it.
//
//  Photos: put .jpg files in public/photos/ using the names below.
//  Don't mention the surprise in this file. The secret text lives in
//  secret/content.json
// ---------------------------------------------------------------

export default {
  her: 'Diza',
  herPhoto: '/photos/diza.jpg',

  // The day you started dating (year-month-day)
  togetherSince: '2026-01-31',

  // Optional. Until this file exists, a drawn wallpaper is used.
  wallpaper: '/photos/wallpaper.jpg',

  lock: {
    hint: 'Click or tap to come in',
  },

  widgets: {
    daysLabel: 'days of us',
    forecastTitle: "Today's forecast",
    forecast: '100% chance of me thinking about you',
  },

  messages: {
    contact: 'Jap',
    photo: '/photos/me.jpg',
    // from: 'me' is you. from: 'her' gives her replies to choose from.
    script: [
      { from: 'me', text: 'hiiii' },
      { from: 'me', text: 'you actually opened it' },
      { from: 'her', options: ['what is this??', 'did you MAKE this?'] },
      { from: 'me', text: 'maybe' },
      { from: 'me', text: 'ok yes. I made you a whole laptop' },
      { from: 'me', text: 'look around, open everything' },
      { from: 'her', options: ['everything?', 'even the red button?'] },
      { from: 'me', text: "everything except the red button. I'm serious" },
      { from: 'me', text: 'also there is a show you need to watch. I hear the lead actress is unreal' },
    ],
    button: 'Open Dizaflix',
  },

  // Which part of a photo to keep when a tile crops it: 0% is the top, 100% the bottom.
  focus: {
    '/photos/hero.jpg': '80% 0%',
    '/photos/08.jpg': '50% 51%',
    '/photos/flix-4.jpg': '50% 82%',
    '/photos/flix-5.jpg': '50% 36%',
    '/photos/flix-6.jpg': '50% 80%',
  },

  // The joke storage warning at the top of the Photos app
  storage: {
    title: 'iCloud Storage Full',
    text: '199.9 GB of 200 GB used',
    legend: ['Photos of Diza', 'Everything else'],
    buttons: [
      { label: 'Delete some', reply: 'Request denied. Not a single photo of you is getting deleted.' },
      { label: 'Buy more', reply: 'Contact Jap for an upgraded plan ;)' },
    ],
  },

  photos: [
    { src: '/photos/01.jpg', caption: 'Where it started' },
    { src: '/photos/02.jpg', caption: 'You, not knowing I took this' },
    { src: '/photos/03.jpg', caption: 'Traditional baddieee' },
    { src: '/photos/04.jpg', caption: 'We look good here, admit it' },
    { src: '/photos/05.jpg', caption: 'Yummm' },
    { src: '/photos/06.jpg', caption: 'Just us' },
  ],

  notes: {
    title: 'Reasons I love you',
    intro: 'Nineteen of them. One for every year of you.',
    button: 'One more',
    reasons: [
      'Your smile and your laugh. The real ones, not the polite ones.',
      'You remember tiny things I said months ago (most of them).',
      'You get my weird jokes, and then make them worse (just kidding, you make them better).',
      "The way you get me, even when I can't explain myself.",
      'You look the prettiest when you are not even trying.',
      'Your mysterious eyes. They are like an addictive drug to me.',
      'You are the first person I want to tell when anything happens.',
      'You believe in me on the days I forget to.',
      'You get so excited about small things that I start loving them too.',
      'The way you are so nonchalant, yrr.',
      'You make boring days feel like plans when I get to talk to you.',
      'Your "hmm" has ten meanings, and I am still learning all of them.',
      'Your voice is my favourite sound, even when you are deep in your nonch phase.',
      'You care about people so much that it makes me want to be better at it.',
      'I can be a complete idiot around you and still feel safe.',
      'Doing nothing with you is better than doing anything without you.',
      'You have a cool name, Diza.',
      'When I think about the future, you are already in it.',
      'You are always you.',
    ],
    outro: 'To be continued, for a very long time.',
  },

  doNotPress: {
    label: 'DO NOT PRESS',
    replies: [
      'It says do not press.',
      'Diza.',
      'I literally asked you one thing.',
      'Okay, now you are doing it on purpose.',
      'Fine. Every press adds one hug to your account.',
      'Hugs owed: 6. This is getting expensive.',
      'You win. You always win. I love you.',
    ],
  },

  flix: {
    name: 'DIZAFLIX',
    who: "Who's watching?",
    profiles: [
      { name: 'Diza', photo: '/photos/diza.jpg', ok: true },
      { name: 'Tung Tung Tung Sahur', photo: '/art/sahur.svg', sound: 'tung', refuse: 'Tung tung tung... wrong profile. Go back before he finds you.' },
      { name: 'My Mom', emoji: '👀', color: '#4a7cb5', sound: 'polizia', refuse: 'Hi aunty! Nothing to see here. We were studying.' },
    ],
    hero: {
      photo: '/photos/hero.jpg',
      tag: 'Dizaflix Original · Romance · 1 Season',
      title: 'Us: The Beginning',
      match: '100% Match',
      age: 'U/A 16+',
      description:
        'Two people, a lot of late-night talking, and absolutely no plan. Critics call it "the only show I have rewatched every single day."',
      info: 'Season 1 covers everything from the first hello to right now. The writing is messy, the acting is terrible, and the chemistry is real. Already my favourite thing ever made.',
    },
    rows: [
      {
        title: 'Continue Watching Us',
        items: [
          { photo: '/photos/flix-4.jpg', title: 'Right Now', progress: 12, text: 'Still early in the series. The best episodes have not aired yet.' },
        ],
      },
    ],
    reasonsTitle: 'Top Reasons I Like You',
    reasons: ['Your laugh', 'The way you text back', 'You get my weird jokes', 'You make ordinary days fun', 'Just... you'],
    trending: {
      title: 'Trending In My World',
      items: [
        { photo: '/photos/flix-5.jpg', title: 'Your Smile', text: 'Number 1 worldwide. My world, anyway.' },
        { photo: '/photos/flix-6.jpg', title: 'Late Night Calls', text: '"You hang up." "No, you hang up." 400 episodes and counting.' },
        { photo: '/photos/08.jpg', title: 'You', text: 'A masterpiece. Ten out of ten. Would fall for again.' },
      ],
    },
    soonTitle: 'Coming Soon',
    soon: { title: 'The Birthday Special', text: 'One night. One viewer. Rated D, for Diza.' },
    episode: {
      label: 'Interactive episode',
      scenes: [
        {
          photo: '/photos/scene-1.jpg',
          text: 'Two people meet. One of them is already nervous. Where does our story go first?',
          options: ['Dandiya night', 'A walk under the stars'],
        },
        {
          photo: '/photos/scene-2.jpg',
          text: 'Good choice. A lot of months later, one of them made a whole website. There is one question left. Ready?',
          options: ['I was born ready', 'Okay... ask me'],
        },
      ],
      finale: {
        photo: '/photos/finale.jpg',
        label: 'Season finale',
        title: 'Renew us for Season 2?',
        text: 'Same cast. Better snacks. Many more episodes.',
        yes: 'Yes',
        no: 'No',
        noReplies: ['No', 'Are you sure?', 'Wrong button', 'Try the red one', 'Nice try', 'Okay, yes'],
      },
    },
    credits: {
      renewed: 'Renewed for Season 2',
      list: [
        ['Starring', 'You & Me'],
        ['Directed by', 'A little courage'],
        ['Written by', 'Late-night texts'],
        ['Stunts by', 'Me, trying to impress you'],
        ['Wardrobe', 'Hmmmm'],
        ['Special thanks', 'Me, still not giving up after "bro"'],
      ],
      end: 'But wait. There is one more episode.',
    },
  },

  vault: {
    title: 'The Birthday Special',
    waiting: 'Something is waiting for you. It opens Friday, 18 December at 10:30 PM.',
    ready: "It's time. Enter your PIN.",
    hint: 'Only I can tell you the PIN. Ask nicely.',
    early: ['Too early.', 'Patience, Diza.', 'The keypad is asleep.', 'I can see you trying.', 'Friday. 10:30. Go drink some water.'],
    wrong: ['Nope.', 'Not that one.', 'Cute guess, though.', 'Have you tried asking me nicely?'],
  },
}
