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
const HEADING = 'Every heading on this page is a question. Keep it one.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Ines Calloway', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'text', id: 'brand.trade', label: 'What you do', help: 'Under or beside your name. One line.', default: 'Business coaching by video', maxLength: 44 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'It fills whole screens. Text on it is chosen for you.', default: '#ff5533' },
      ],
    },
    {
      id: 'hero',
      label: 'The questions',
      description: 'The first screen asks one question at a time, as large as the screen allows. The same questions come back at the end of the page.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'First question', help: 'Three to seven short words set largest.', default: 'What are you avoiding?', maxLength: 80, required: true },
        { type: 'text', id: 'hero.when', label: 'Who should bring it', help: 'Finishes the sentence “Book this one if …”.', default: 'if the same email has been in your drafts since Monday.', maxLength: 90 },
        {
          type: 'list',
          id: 'hero.more',
          label: 'The other questions',
          itemLabel: 'Question',
          maxItems: 9,
          fields: [
            { type: 'text', id: 'ask', label: 'Question', default: '', maxLength: 64, required: true },
            { type: 'text', id: 'when', label: 'Who should bring it', help: 'Finishes the sentence “Book this one if …”.', default: '', maxLength: 90 },
          ],
          default: [
            { ask: 'Who haven’t you told?', when: 'if the real number is still only in your head.' },
            { ask: 'What have you already decided?', when: 'if you keep asking people until one of them agrees.' },
            { ask: 'Which client do you hope will leave?', when: 'if one name in your inbox makes you close the laptop.' },
            { ask: 'Would you hire them again?', when: 'if you’re quietly doing part of somebody’s job.' },
            { ask: 'Who decides when you’re on holiday?', when: 'if your out-of-office has your phone number in it.' },
            { ask: 'What are you hoping I’ll say?', when: 'if you already know, and would like a witness.' },
          ],
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”. The sentence above follows it.', default: 'Book this one', maxLength: 24, required: true },
        { type: 'text', id: 'hero.next', label: 'Second button', help: 'Turns to the next question.', default: 'Ask me another', maxLength: 24, required: true },
        { type: 'text', id: 'hero.service', label: 'Session for a question', help: 'The name of the service these buttons book.', default: 'One Question, One Hour', maxLength: 60 },
        { type: 'text', id: 'hero.patient', label: 'After a silence', help: 'Appears beside the time when somebody stays with a question for a while.', default: 'Take your time.', maxLength: 30 },
      ],
    },
    {
      id: 'hour',
      label: 'The hour',
      description: 'What happens in a session, and what doesn’t.',
      fields: [
        { type: 'text', id: 'hour.title', label: 'Heading', help: HEADING, default: 'What’s in an hour?', maxLength: 50, required: true },
        {
          type: 'list',
          id: 'hour.lines',
          label: 'What happens',
          itemLabel: 'Line',
          maxItems: 5,
          fields: [{ type: 'text', id: 'text', label: 'Line', default: '', maxLength: 90, required: true }],
          default: [
            { text: 'You talk. More than I do.' },
            { text: 'I ask about the part you said quickly.' },
            { text: 'One of us says the awkward thing out loud.' },
            { text: 'You name the next step, and the day you’ll take it.' },
          ],
        },
        {
          type: 'longText',
          id: 'hour.not',
          label: 'What it isn’t',
          default: 'It isn’t therapy, and it isn’t legal or tax advice. There are no slides, no personality test and no method with a capital M. I don’t sell packages, so nobody pitches you at minute fifty-five.',
          maxLength: 320,
          rows: 4,
        },
        { type: 'image', id: 'hour.photo', label: 'Picture', help: 'Tall. It runs down into the prices.', default: { src: '/photos/pencil-1000.webp', alt: 'A hand rests a short orange pencil on an empty page, at the end of a single drawn line', width: 1000, height: 1500 }, aspectRatio: 0.6667 },
      ],
    },
    {
      id: 'services',
      label: 'Sessions and prices',
      description: 'The heading above your sessions. The sessions themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: HEADING, default: 'What does it cost?', maxLength: 50, required: true },
        { type: 'text', id: 'services.note', label: 'How you’re paid', default: 'I send an invoice after we’ve talked. You don’t pay on this website.', maxLength: 140 },
        { type: 'text', id: 'services.free', label: 'Before a free session', help: 'Shown before a session that costs nothing.', default: 'Never done this?', maxLength: 40 },
      ],
    },
    {
      id: 'letter',
      label: 'About you',
      description: 'A short letter beside a picture of you.',
      fields: [
        { type: 'text', id: 'letter.title', label: 'Heading', help: HEADING, default: 'Who’s asking?', maxLength: 40, required: true },
        {
          type: 'longText',
          id: 'letter.text',
          label: 'Letter',
          help: 'Leave an empty line between paragraphs.',
          default:
            'My name is Ines. I ask questions for a living, which makes me tiring at dinner.\n\nI think you already have an answer. You may have had it for weeks. What you haven’t had is an hour with somebody who isn’t on your payroll, isn’t married to you, and has nothing riding on it.\n\nSo I listen for the thing you say quickly and move past, and I ask you to go back to it.\n\nI won’t tell you what to do. If I have an opinion you’ll hear it, and I’ll say it’s an opinion.',
          maxLength: 1200,
          rows: 12,
        },
        { type: 'text', id: 'letter.sign', label: 'Signed', default: 'Ines', maxLength: 30 },
        { type: 'image', id: 'letter.photo', label: 'Picture of you', help: 'Wide, with you on the left and an empty wall on the right: the letter covers that corner.', default: { src: '/photos/ines-1600.webp', alt: 'Ines at an old wooden table in a sunlit room, seen from behind her shoulder, chin on her hand, one earphone in, looking out of the window as she listens', width: 1600, height: 1067 }, aspectRatio: 1.5 },
      ],
    },
    {
      id: 'time',
      label: 'The two clocks',
      description: 'Your time and the visitor’s time, side by side. The clocks and your hours are filled in for you.',
      fields: [
        { type: 'text', id: 'time.title', label: 'Heading', help: HEADING, default: 'What time is it there?', maxLength: 50, required: true },
        { type: 'longText', id: 'time.note', label: 'Before booking', default: 'The booking calendar speaks my time, so check yours here first.', maxLength: 160, rows: 2 },
      ],
    },
    {
      id: 'chair',
      label: 'How we meet',
      description: 'The wide picture and what somebody needs for a video session.',
      fields: [
        { type: 'text', id: 'chair.title', label: 'Heading', help: HEADING, default: 'Have you got a chair and a door that shuts?', maxLength: 70, required: true },
        { type: 'longText', id: 'chair.text', label: 'Text', default: 'That’s all the equipment. I email you the video link myself before we start. It opens in your browser, and you can switch your camera off whenever you like.', maxLength: 280, rows: 3 },
        { type: 'image', id: 'chair.photo', label: 'Picture', help: 'Wide.', default: { src: '/photos/chair-1800.webp', alt: 'One orange painted kitchen chair stands alone against an old tiled wall, in a bright patch of window light', width: 1800, height: 1012 }, aspectRatio: 1.7778 },
      ],
    },
    {
      id: 'if',
      label: 'What if',
      description: 'The last doubts before booking. The big words at the left start every line.',
      fields: [
        { type: 'text', id: 'if.title', label: 'Heading', default: 'What if', maxLength: 20, required: true },
        {
          type: 'list',
          id: 'if.items',
          label: 'Doubts',
          itemLabel: 'Doubt',
          maxItems: 10,
          fields: [
            { type: 'text', id: 'doubt', label: 'What if …', default: '', maxLength: 70, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 220, rows: 2, required: true },
          ],
          default: [
            { doubt: 'I don’t have a question?', answer: 'Borrow one of mine. The one that annoyed you is probably it.' },
            { doubt: 'it turns out to be two questions?', answer: 'Then one is hiding the other. We start with the one you mentioned second.' },
            { doubt: 'you don’t know my industry?', answer: 'I’ll ask what everybody in it stopped asking.' },
            { doubt: 'I already know the answer?', answer: 'Good. Say it to somebody who’ll ask when you’re starting.' },
            { doubt: 'my co-founder should be there?', answer: 'Bring them. Same call, same price. I’ll see that you both get to finish your sentences.' },
            { doubt: 'I get upset?', answer: 'Then we stop talking about work for a minute. It’s allowed.' },
            { doubt: 'somebody finds out I came?', answer: 'They won’t hear it from me.' },
            { doubt: 'I have to move it?', answer: 'Reply to your confirmation email and we’ll find another day. I read those myself.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section, with every question again, and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', default: 'Bring one question.', maxLength: 60, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Press the one that stung. It goes into your booking, and you can still change it there.', maxLength: 240, rows: 2 },
        { type: 'text', id: 'book.own', label: 'For any other question', help: 'Keep the word “Book”.', default: 'Book with a question of my own', maxLength: 50, required: true },
      ],
    },
    {
      id: 'visit',
      label: 'Contact',
      description: 'The phone, email and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: HEADING, default: 'How do I reach you?', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Note', default: 'Every session is by video, so there’s no office to find.', maxLength: 240, rows: 2 },
        { type: 'image', id: 'visit.photo', label: 'Picture', default: { src: '/photos/fruit-1200.webp', alt: 'A finished espresso and a cut persimmon on a stone window sill in hard morning sun', width: 1200, height: 1500 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'One question at a time.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Ines Calloway · Business coaching, one question at a time', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'A business coach for founders and managers stuck on a decision. Bring one question to one video session. See what it costs and book a time online.', maxLength: 170, required: true },
      ],
    },
  ],
});
