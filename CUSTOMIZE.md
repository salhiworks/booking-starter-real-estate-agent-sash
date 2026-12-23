# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this real estate agent website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/New_York>
Spelling and currency: <e.g. en-US, USD>
Who you are and where you work, in one line: <e.g. a real estate agent in Asheville, mostly first-time buyers>
Four questions you ask a seller, and four you ask a buyer: <e.g. What will you miss? Where do you drink your coffee?>
What you look at in each room of a house: <e.g. Kitchen: which chair they would take>
Five or six neighborhoods, and one thing to check in each: <e.g. Starland: go on a Friday night>
How you are paid, in your own words, without a number: <e.g. a commission when the sale closes, agreed in writing first>
The license and brokerage lines your state and your broker require: <e.g. the exact wording your broker gave you>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, tall picture 1: caption, wide picture: caption, tall picture 2: caption, tall picture 3: caption, small picture: caption
   - Selling or buying: heading, first word, what you ask a seller, what happens, meeting it books, second word, what you ask a buyer, what happens, meeting it books
   - Meetings: heading, text
   - The walk: heading, text, front steps, hall, front room, kitchen, bedroom, garden
   - Neighborhoods: heading, places
   - How you are paid: heading, in large type, below it
   - Questions: heading, questions
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line, license and brokerage lines
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page shows no listings, house prices, sales figures, awards, reviews or years of experience, and promises nothing about value or how long a sale takes. Real estate agents usually have to show their license and brokerage details and fair housing wording on their website: add the ones your state and your broker ask for.
- "No law sets it" is about commission being open to negotiation in the United States. Read the whole "How I'm paid" text with your broker, and rewrite it if your country or your agreement works differently.
- The line about a short written agreement before showing a house follows present practice in the United States. Check what applies to you before you publish.
- The neighborhood notes are things to check, never opinions about who lives there or how good an area is. Keep them that way: that is also what fair housing rules expect.
- The form asks people to leave out money, loans and account details. Keep it that way: those belong in a conversation.
- The house in the walk is not a listing, and the page says so in its largest line.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The page and the booking window group meetings by the words in their names: sell, pricing, listing or photo go under "If you're selling"; buy, first home or home question go under "If you're buying". Anything else is listed last under "Also". The Selling and Buying panes each name one service in the Website tab. If you rename it, change it there too; until then the pane books the first meeting of its side. The width of each house comes from the length of the service.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Fill in "License and brokerage lines" (Website → Footer) before you publish, with any fair housing wording you need. The sample leaves it empty because it is not a real agent.
- Have your broker read "How I'm paid" and the questions about agreements.
- Replace the first-screen photograph with one of you at work, from behind or from the side, with a window in it.
- Use a house you may show for the walk, and say it is not for sale. If its plan is different, change `src/content/plan.ts` and the walls in `Walk.tsx`.
- Keep the headline to two or three short sentences: each one starts on its own line.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
