# One Question: the design of Ines Calloway, business coaching

## The idea

A coach's whole job is a good question, so the website does the job in front of you. The first screen is one question and nothing to look at instead. The visitor can answer it, ask for another, or bring it: "Book this one" puts that question in the booking note.

The rule carries through the page. Every heading is a question a visitor would ask ("What does it cost?", "Who's asking?", "What time is it there?"). Only the booking section makes a statement: "Bring one question."

The writing is the design. The questions have to be ones a good coach would really ask, and they should be slightly uncomfortable.

## Colours

| Name | Value | Role |
| --- | --- | --- |
| Persimmon | `#FF5533` | Whole fields: first screen, header, her clock, the booking section, the side of the booking window. Price numerals on black. The owner can change it |
| Off-black | `#15110F` | All text on persimmon and white, the prices, the visitor's clock, contact, every main Book block |
| White | `#FFFFFF` | The hour, the letter, the doubts, the second button |
| Deep persimmon | `#C63410` | Small accent text on white (worked out from the owner's colour) |
| Grey | `#665F5A` on white, `#B9B1AB` on black | Second lines only |

There are three fields and nothing in between: no tints, no shadows, no gradients. Text on persimmon is off-black, about 6.9:1.

## Type

Hedvig Letters Serif for everything that is said, Hedvig Letters Sans for everything that is practical: lengths, answers, forms. Each has one weight, so size does all the work. Never set a bold.

The questions are set by `src/lib/typeset.ts`. It tries every way of breaking the words, measures the real ink of each line and chooses the largest setting the space allows. Where a descender would hit a letter below, the line moves sideways, and only then do the lines open up. It works for any question the owner writes, long or short.

## Composition, from top to bottom

1. **The question.** Persimmon, edge to edge. At the foot one sentence starts on a black block and runs on: "Book this one / if the same email has been in your drafts since Monday." The other button is white: "Ask me another".
2. **What's in an hour?** Four large lines on white, one small paragraph about what it isn't, and a tall photograph that runs down into the next section.
3. **What does it cost?** Three prices on black, each as wide as a third of the page. A free first call is one white line under them.
4. **Who's asking?** One photograph as wide as the page. The letter covers its empty corner and continues below.
5. **What time is it there?** Two live clocks: hers on persimmon, the visitor's on black, with her working hours on both.
6. **Have you got a chair and a door that shuts?** One chair, the whole width, and how the video session works.
7. **What if.** Said once, enormous, and it stays while eight endings go past.
8. **Bring one question.** All seven questions as a list of Book links. The one left on the first screen is already marked.
9. **How do I reach you?** Email, phone and the week's hours. No map, because there is no office to find.

## Signature

"Ask me another" wipes the question away from the bottom edge, with a hard black bar in front and the next question already standing behind it. Seven questions, then the first again. Staying with one for nine seconds adds "Take your time." beside the clock.

The question travels: it is large beside the booking window, and it is the first line of the note.

## Motion

Only transforms and colour. The wipe takes 0.78 seconds. A price row or a question fills with colour from below when it is pointed at. Nothing waits for scrolling and nothing moves by itself. With reduced motion every change is immediate.

## Phones and tablets

The same first screen: question at the top, the sentence and two buttons at the foot. The persimmon between them is left empty on purpose. Book and Menu stay in the header. The coach has her own upright crop. The clocks stand one above the other and the booking window has a persimmon header.

In the Live Demo the first screen leaves a strip free for the demo's floating bar (`--screen`). A real website has no bar and uses the whole window.

## Photographs

One low sun, one old Lisbon apartment, and one persimmon-coloured thing in each picture: a notebook, a pencil, a chair, the fruit. The coach is listening and doesn't look at the camera. She is an invented person.

## What not to do

- No motivational questions. If it would fit on a poster, it is the wrong question.
- No results, income figures, client numbers, logos, methods with names or "packages".
- No picture on the first screen, and no subtitle under the question.
- No headings that aren't questions, except the booking section.
- No icons, cards, rounded corners, shadows or bold type.
- Don't add a fourth colour, and don't soften the persimmon.

## Review rounds

Pictures were taken at 1920, 1440, 1280, 1024, 768, 390, 393×659 and 360 pixels.

1. **First screen alone.** The price stood between "Book this one" and the rest of its sentence, so it moved under the button. The two now read as one sentence in one size.
2. **Whole page, all seven questions, the wipe, menu and booking window.** Weakest: tiny sideways steps in the phone settings looked like mistakes, prices touched the right edge on phones, "Bring one question." was printed twice in the booking window, the right half of the question list was empty, and "Take your time." left a hole in the header. All corrected; the list now says who each question is for.
3. **Tablets, a very wide screen, another time zone and a brought question.** "What if" sat on its first ending on phones, and lengths and Book links were ragged on tablets. The booking window now says how far the visitor's clock is from Lisbon.
4. **An 80-character question, one very long word, a five-figure price, and a website with no booking set up yet.** The setting held in each case. The contact note touched its heading when there was no address, which is fixed.
5. **All seven questions again, keyboard focus and reduced motion.** One question stood with loose lines on short phones, so the setting now prefers slightly smaller and tight over larger and open. Three small tap targets on phones were made 44 pixels tall.
