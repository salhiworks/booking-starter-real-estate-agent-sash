# Sash: the design of Odile Marsh Homes

## The idea

An agent's website usually shows houses from the street, with a price. This one shows a house from the inside, looking out, and there is nothing for sale on it. The whole first screen is one tall window: olive glazing bars, plaster, five views and one brick red pane that books a meeting. Everything after it is built from the same parts. Sections meet at a bar of painted timber, things open by sliding up, and one person talks, plainly, about what they look at in a house.

What is booked is a meeting with one agent. Never a property, never a viewing.

## Colours

| Name | Value | Role |
| --- | --- | --- |
| Plaster | `#EFE7DE` | The page |
| Plaster in the light | `#F8F3EC` | The open Selling pane, the heading pane of the questions, form fields |
| Olive timber | `#3A3F21` | The bars between panes, the header, the footer, large headlines |
| Lit edge, dark edge | `#5D6338`, `#23270F` | The two sides of a bar. They are the only shading in the design |
| Shutter | `#8C967F` | The Buying pane and "How I'm paid", always with near-black lettering |
| Brick | `#A4452C` | Book, the front doors, the chimneys, the walker on the plan. The owner can change it |
| Ink | `#20240F` | Reading text |

Brick on a page means "this books a meeting" or "this is a door". Small brick lettering uses the darker `--accent-ink`.

## Type

Fahkwang in its lightest weights (200 and 300, and one italic for the line about commission), very large and tight. Its thin strokes and flat curves look like drawn glazing. Work Sans for everything that is read rather than seen. Never set Fahkwang 200 below about 28 px: the strokes disappear.

## Composition, from top to bottom

1. **The window.** Six panes: the headline, four or five photographs, and the brick pane with the introduction and Book. Phones get a tall window with three views and Book across the bottom.
2. **Selling or buying.** Two halves of one sash. Pressing the lower rail slides it up over the other half. Both words can always be read.
3. **The street.** Every meeting is a house drawn in line, and its width is its length in minutes. The doors open under the pointer. Phones and tablets get one house beside each name.
4. **The walk.** A floor plan you can press, beside one photograph.
5. **Streets.** Six neighborhoods in very large type, each with one thing to check, standing in the haze above a marsh.
6. **How I'm paid.** One paragraph at the size of a headline, on shutter green.
7. **Questions.** Six unequal panes with the heading in the first.
8. **Book.** The desk and an empty chair, with one brick pane that holds the real next free time.
9. **The address** across the full width, then the week.

## The signature: the walk

Press a room on the plan and a small brick figure walks there, along the hall and through the doors, turning to face what it looks at. At the same time the photograph of that room comes up from below like a raised sash, bottom rail first. The text names one thing: the step people look at, the chair they would take, the sound with the window open. Rooms are ordinary buttons laid over the drawing, and "Next room" walks the house in order, so it works by touch, by keyboard and without seeing the plan. The rooms and the route are data in `src/content/plan.ts`; the walls are in `Walk.tsx`.

## Motion

Things move the way a heavy sash moves: slow to start, soft to stop, up or down, never sideways and never fading in on scroll. The first-screen panes trade space when one is pressed; the glass keeps its scale while the bars move, and only transforms are animated. With reduced motion every change is immediate and the page is complete.

## What not to do

- No listings, prices of houses, sold signs, sales figures, years of experience or promises about value or speed. A photograph of a house here is a room, not an offer.
- No rounded corners, shadows, cards or gaps between panes. Panes meet at a bar.
- Do not lighten the bars or make them thinner than 8 px on a computer: they hold the composition together.
- Do not put lettering on a photograph. Words have their own pane.
- Do not use brick for decoration.
- Do not make the houses realistic. They are a chart of minutes that happens to look like a street.

## Review rounds

**Round 1, first screen.** The first kitchen photograph was too brown, over-styled and bottle green; it was taken again, plainer and brighter, and set the light for all the others. Phones and tablets were a squeezed copy of the desk window and got windows of their own, with fewer panes and Book across the bottom. The fixed bars looked flatter than the sliding ones and were given the same moulding. A second arrow on the sill read as another Book link and became a small drawing of the panes. Every pane was then checked open at five sizes.

**Round 2, whole page.** Two neighborhood names did not share a line at 1440 px, and their notes were set again. The desk photograph was cropped again from the master for full width. Question panes had large empty middles. The plan was too small on phones. A sentence that said nobody else would be in the room contradicted the invitation to bring someone, and was rewritten.

**Round 3, tablets and the booking window.** At 768 px long meeting names broke in the middle of a word, neighborhood names were timid and the questions were plain rows: names, street list, commission text and questions were set again for that width. The booking window looked like any form until the olive rail, the light lettering and a framed summary made it a window too. Book links under the houses were small text and became brick buttons. The "closed" mark looked like a missing character and is now a small door.

**Round 4, hard cases.** With online booking off, the phone button was brick on brick; it is now plaster. A renamed service left the Selling pane without its Book button; it now falls back to the first meeting on that side, then to a plain Book link. "Photographs" broke in the narrowest lot. Jumping to Book stopped 60 px early. Five hidden photographs loaded with the page and now wait until the plan is on screen. Checked with very long names, at 320 px, by keyboard, with reduced motion and with the demo bar at all five sizes.
