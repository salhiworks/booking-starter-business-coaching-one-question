# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this business coaching website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. Europe/Lisbon>
Spelling and currency: <e.g. en-GB, EUR>
Who I coach, in a few words: <e.g. founders and managers stuck on a decision>
Five to nine questions I really ask, three to seven short words each: <e.g. What are you avoiding?>
Who should bring each question, starting with "if": <e.g. if the same email has been in your drafts since Monday.>
What happens in a session, in three or four short lines: <e.g. You talk. More than I do.>
What a session isn't: <e.g. It isn't therapy, and it isn't legal or tax advice.>
How people pay and how they get the video link: <e.g. I send an invoice after we've talked. I email the link myself.>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name, what you do
   - The questions: first question, who should bring it, the other questions, main button, second button, session for a question, after a silence
   - The hour: heading, what happens, what it isn’t
   - Sessions and prices: heading, how you’re paid, before a free session
   - About you: heading, letter, signed
   - The two clocks: heading, before booking
   - How we meet: heading, text
   - What if: heading, doubts
   - Booking: heading, text, for any other question
   - Contact: heading, note
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page claims no results, no income figures, no client numbers, no reviews, no certificates and no named method. If you hold a coaching qualification or belong to a professional body, add it in your own words, and only what you can show.
- The video link is not sent automatically. The page says that you email it yourself before each session, so do that, or change the words.
- Nothing is paid on the website. The page says you send an invoice after the session; change that sentence if you work differently.
- The booking calendar always shows your time. The two clocks and a line in the booking window tell visitors how far their own clock is from it.
- The page says a session isn't therapy, and isn't legal or tax advice. Keep that sentence.
- The booking note asks people to leave out names, figures and anything confidential. Keep it that way.
- "They won't hear it from me" is a promise about confidentiality. Leave it in only if you keep it, and say so if the law where you work sets limits.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Every session with a price gets a full-width row in the order of your Services page; a session that costs nothing becomes the white line under them. The questions book the session named in Website → The questions → Session for a question. If you rename that service, change the name there too: otherwise the button still opens the booking window, but shows no length and price and asks which session. In a description, the words after "Good for:" are printed in grey as "For ...".
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Read each question aloud to somebody who runs a business. If they nod, write a sharper one. If they go quiet, keep it.
- Check that the promises are yours: the invoice afterwards, the video link you send yourself, replies to confirmation emails, and what you keep private.
- Write the letter in the words you would use on a call, and sign it with the name people call you.
- If you change your colour, choose a strong one: it fills whole screens. The text on it is chosen for you.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
