import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to emphasise them.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Odile Marsh', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header. Use a light version: the header is dark.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The Book pane, buttons and doors. Text on it is chosen for you.', default: '#a4452c' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'A window with one headline, one Book pane and five pictures. Pressing a picture opens its pane.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: 'Each sentence starts on its own line. ' + EMPHASIS, default: 'Look out every window. Then let’s talk.', maxLength: 80, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', help: 'Above the Book button. Say who you are and where.', default: 'I’m Odile, a real estate agent in Savannah. Selling your first house, or looking for one? We start at my desk.', maxLength: 150 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a first meeting', maxLength: 28, required: true },
        { type: 'image', id: 'hero.person', label: 'Tall picture 1', help: 'Open when the page loads. You, from behind or at work, in a house.', default: { src: '/photos/hands-700.webp', alt: 'A woman in a brick red shirt pushes up the lower half of an old olive green sash window', width: 1100, height: 1650 }, aspectRatio: 2 / 3 },
        { type: 'text', id: 'hero.personLine', label: 'Tall picture 1: caption', default: 'I open all of them. A stuck window has something to say.', maxLength: 72 },
        { type: 'image', id: 'hero.wide', label: 'Wide picture', default: { src: '/photos/kitchen-1000.webp', alt: 'A plain kitchen with olive cupboards, an enamel sink and a tall sash window open a little at the bottom', width: 1600, height: 1067 }, aspectRatio: 3 / 2 },
        { type: 'text', id: 'hero.wideLine', label: 'Wide picture: caption', default: 'The kitchen faces east. Show this one before ten.', maxLength: 72 },
        { type: 'image', id: 'hero.street', label: 'Tall picture 2', default: { src: '/photos/oak-640.webp', alt: 'A quiet street under live oaks hung with moss, seen from the front steps', width: 1000, height: 1500 }, aspectRatio: 2 / 3 },
        { type: 'text', id: 'hero.streetLine', label: 'Tall picture 2: caption', default: 'Stand on the street on a Tuesday evening too.', maxLength: 72 },
        { type: 'image', id: 'hero.stair', label: 'Tall picture 3', default: { src: '/photos/stair-640.webp', alt: 'A narrow staircase with worn pine treads and a straw hat on a peg', width: 1000, height: 1500 }, aspectRatio: 2 / 3 },
        { type: 'text', id: 'hero.stairLine', label: 'Tall picture 3: caption', default: 'Think of your sofa on these stairs.', maxLength: 72 },
        { type: 'image', id: 'hero.key', label: 'Small picture', default: { src: '/photos/key-640.webp', alt: 'An old brass key with a blank paper tag in the lock of an olive green door', width: 1000, height: 1250 }, aspectRatio: 4 / 5 },
        { type: 'text', id: 'hero.keyLine', label: 'Small picture: caption', default: 'You’ll get three keys. One of them won’t fit anything.', maxLength: 72 },
      ],
    },
    {
      id: 'sides',
      label: 'Selling or buying',
      description: 'Two halves of one window. Pressing a word slides the other half away.',
      fields: [
        { type: 'text', id: 'sides.title', label: 'Heading', help: EMPHASIS, default: 'Which side of the door are you on?', maxLength: 60, required: true },
        { type: 'text', id: 'sell.label', label: 'First word', default: 'Selling', maxLength: 14, required: true },
        {
          type: 'list', id: 'sell.questions', label: 'What you ask a seller', help: 'Short questions, in your own words.', itemLabel: 'Question', maxItems: 5,
          fields: [{ type: 'text', id: 'text', label: 'Question', default: '', maxLength: 60, required: true }],
          default: [{ text: 'What will you miss?' }, { text: 'What did you stop noticing?' }, { text: 'What would you fix if you were staying?' }, { text: 'When do you need to be gone?' }],
        },
        { type: 'longText', id: 'sell.text', label: 'What happens', default: 'We go through your house from memory, room by room. You leave with a list: what to fix, what to leave alone, and what to stop apologizing for.', maxLength: 240 },
        { type: 'text', id: 'sell.service', label: 'Meeting it books', help: 'The name of one of your services.', default: 'Seller’s First Meeting', maxLength: 60 },
        { type: 'text', id: 'buy.label', label: 'Second word', default: 'Buying', maxLength: 14, required: true },
        {
          type: 'list', id: 'buy.questions', label: 'What you ask a buyer', itemLabel: 'Question', maxItems: 5,
          fields: [{ type: 'text', id: 'text', label: 'Question', default: '', maxLength: 60, required: true }],
          default: [{ text: 'Where do you drink your coffee?' }, { text: 'What does a Tuesday look like?' }, { text: 'What did the last place get wrong?' }, { text: 'Who else has to like it?' }],
        },
        { type: 'longText', id: 'buy.text', label: 'What happens', default: 'We talk about how you live before we talk about rooms. You leave with streets to walk down, and what to ask when you get there.', maxLength: 240 },
        { type: 'text', id: 'buy.service', label: 'Meeting it books', help: 'The name of one of your services.', default: 'Buyer’s First Meeting', maxLength: 60 },
      ],
    },
    {
      id: 'services',
      label: 'Meetings',
      description: 'The street of houses. Each service is a house as wide as the meeting is long. The meetings themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'Knock on any of these.', maxLength: 80, required: true },
        { type: 'longText', id: 'services.intro', label: 'Text', default: 'Every meeting is with me, at my office on Bull Street or by video. I don’t meet at the property the first time. A wide house is a long talk.', maxLength: 200 },
      ],
    },
    {
      id: 'walk',
      label: 'The walk',
      description: 'A floor plan you can walk through. Each room has a picture and one thing people notice in it. The drawing itself is in the code (see CUSTOMIZE.md).',
      fields: [
        { type: 'text', id: 'walk.title', label: 'Heading', help: EMPHASIS, default: 'This house isn’t for sale.', maxLength: 60, required: true },
        { type: 'longText', id: 'walk.intro', label: 'Text', default: 'It’s here so you can see how I look at one. Press a room.', maxLength: 160 },
        { type: 'text', id: 'walk.steps', label: 'Front steps', default: 'The bottom step. Everybody looks down before they look up.', maxLength: 110 },
        { type: 'image', id: 'walk.stepsImage', label: 'Front steps: picture', default: { src: '/photos/walk-step-1000.webp', alt: 'Worn brick front steps, the lowest one broken away in the middle, leading up to an open olive green door', width: 1600, height: 1600 }, aspectRatio: 1 },
        { type: 'text', id: 'walk.hall', label: 'Hall', default: 'How far they can see. If the back door is open, they walk to it.', maxLength: 110 },
        { type: 'image', id: 'walk.hallImage', label: 'Hall: picture', default: { src: '/photos/walk-hall-1000.webp', alt: 'A long hall with pine floorboards, looking straight through the house to an open back door and a green garden', width: 1600, height: 1600 }, aspectRatio: 1 },
        { type: 'text', id: 'walk.front', label: 'Front room', default: 'The shutters. Somebody always tries one, so I try them first.', maxLength: 110 },
        { type: 'image', id: 'walk.frontImage', label: 'Front room: picture', default: { src: '/photos/walk-front-1000.webp', alt: 'An almost empty front room with a brick fireplace, a linen armchair and two tall windows with folding shutters', width: 1600, height: 1600 }, aspectRatio: 1 },
        { type: 'text', id: 'walk.kitchen', label: 'Kitchen', default: 'Which chair would be theirs. They choose it without saying so.', maxLength: 110 },
        { type: 'image', id: 'walk.kitchenImage', label: 'Kitchen: picture', default: { src: '/photos/walk-kitchen-1000.webp', alt: 'A small pine table by a sunny kitchen window with a coffee cup, reading glasses and two chairs that don’t match', width: 1600, height: 1600 }, aspectRatio: 1 },
        { type: 'text', id: 'walk.bedroom', label: 'Bedroom', default: 'What it sounds like. I open the window and stop talking.', maxLength: 110 },
        { type: 'image', id: 'walk.bedroomImage', label: 'Bedroom: picture', default: { src: '/photos/walk-bedroom-1000.webp', alt: 'An unmade iron bed beside a window with its shutters nearly closed, thin stripes of light on the sheet', width: 1600, height: 1600 }, aspectRatio: 1 },
        { type: 'text', id: 'walk.garden', label: 'Garden', default: 'The neighbor’s window. Then, if you’re lucky, the fig tree.', maxLength: 110 },
        { type: 'image', id: 'walk.gardenImage', label: 'Garden: picture', default: { src: '/photos/walk-garden-1000.webp', alt: 'A brick yard with a small table laid for two under a fig tree, and a neighbor’s upstairs window above the fence', width: 1600, height: 1600 }, aspectRatio: 1 },
      ],
    },
    {
      id: 'streets',
      label: 'Neighborhoods',
      description: 'Places you work in and one practical thing to check in each. Keep it about buildings, streets and weather, never about the people who live there.',
      fields: [
        { type: 'text', id: 'streets.title', label: 'Heading', help: EMPHASIS, default: 'Before you fall for a street', maxLength: 60, required: true },
        {
          type: 'list', id: 'streets.items', label: 'Places', itemLabel: 'Place', maxItems: 8,
          fields: [
            { type: 'text', id: 'name', label: 'Name', default: '', maxLength: 28, required: true },
            { type: 'text', id: 'note', label: 'What to check', default: '', maxLength: 80, required: true },
          ],
          default: [
            { name: 'Ardsley Park', note: 'Find the lane at the back. That’s where you’ll park.' },
            { name: 'Victorian District', note: 'Ask the city what you may change on the porch.' },
            { name: 'Thomas Square', note: 'Tall ceilings. Ask to see a power bill from August.' },
            { name: 'Starland', note: 'Go on a Friday night. Then decide.' },
            { name: 'Isle of Hope', note: 'Read the flood map, then the tide table.' },
            { name: 'Tybee Island', note: 'Salt gets into everything. Look at the hinges.' },
          ],
        },
        { type: 'image', id: 'streets.image', label: 'Wide picture', help: 'Very wide, with a plain pale sky. It melts into the page at the top.', default: { src: '/photos/marsh-1600.webp', alt: 'Salt marsh at low tide with a winding creek and a long wooden dock, a line of oaks on the horizon', width: 2600, height: 1000 }, aspectRatio: 2.6 },
      ],
    },
    {
      id: 'paid',
      label: 'How you are paid',
      description: 'Say it plainly. Have it checked against your own agreement and the rules where you work.',
      fields: [
        { type: 'text', id: 'paid.title', label: 'Heading', help: EMPHASIS, default: 'How I’m paid', maxLength: 40, required: true },
        { type: 'longText', id: 'paid.sell', label: 'In large type', help: EMPHASIS, default: 'If I sell your house, I’m paid a commission when the sale closes. We agree the number in writing first. *No law sets it, so argue with me.*', maxLength: 200, required: true },
        { type: 'longText', id: 'paid.buy', label: 'Below it', default: 'If you’re buying, we sign a short agreement before I show you a house. It says what I’m paid and who pays it. We read it together, slowly.', maxLength: 240 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'Asked on the way out', maxLength: 50, required: true },
        {
          type: 'list', id: 'questions.items', label: 'Questions', itemLabel: 'Question', maxItems: 8,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 70, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 260, required: true },
          ],
          default: [
            { question: 'Do I have to sign something to meet you?', answer: 'No. The first meeting is a conversation. Paper comes later, if we both want to go on.' },
            { question: 'Will you come and see my house?', answer: 'Yes, once we’ve talked. We’ll set that visit together. This page only books the meeting.' },
            { question: 'Can we do it by video?', answer: 'Yes. Write “video” in the note when you book and I’ll email you a link.' },
            { question: 'I already have an agent.', answer: 'Then talk to them first. If your agreement with them has ended, come in.' },
            { question: 'What should I bring?', answer: 'Whoever is deciding with you. Photos of the house on your phone, if you’re selling.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Pull up a chair', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'You talk, I write. Bring whoever has to agree with you.', maxLength: 160 },
        { type: 'image', id: 'book.image', label: 'Picture', help: 'Your desk, with an empty chair on the right half: the Book pane covers the left.', default: { src: '/photos/desk-1400.webp', alt: 'An old wooden desk by a tall window with an open notebook, a ring of keys and an empty chair pulled out', width: 2400, height: 1350 }, aspectRatio: 16 / 9 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'My own door sticks', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'So push. The office is on the ground floor. Meeting by video? I’ll email you a link, so there’s no door at all.', maxLength: 320 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { type: 'text', id: 'footer.tagline', label: 'Line', default: 'Look at the gutters. Always look at the gutters.', maxLength: 90 },
        { type: 'longText', id: 'footer.legal', label: 'License and brokerage lines', help: 'The exact wording your state and your broker ask for. Left empty, nothing is shown.', default: '', maxLength: 500 },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Odile Marsh Homes · Real Estate Agent in Savannah', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'One real estate agent in Savannah, Georgia, for people selling or buying a first house. See what each meeting covers and book a time, at the office or by video.', maxLength: 170, required: true },
      ],
    },
  ],
});
