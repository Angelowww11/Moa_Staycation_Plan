# Manila holiday guide

The guide helps a family choose places, meals, and activities for December 26, 2026, through January 3, 2027.

## Visual direction

Use a Christmas city guide with expressive opening type and quiet planning controls.

- Pine: `#153f34`
- Cranberry: `#a52c40`
- Holiday paper: `#fbf8ed`
- Gold: `#d5b16c`
- Display: Barlow Condensed, weights 700 and 800.
- Editorial headings: Fraunces.
- Body and controls: DM Sans.

The opening uses repeated outline text around solid words. The evening gallery uses large photographs and a pinned sequence on desktop.

Keep the generated greenery at the left of the cards. Do not add asterisks, diamond labels, or square photo corners.

## Reference evidence

Inspect the live references before changing the movement.

- [BeeVrac](https://beevrac.fr/): repeated headline rows move in opposite directions. Outline copies surround solid central words.
- [Capezzone Architecture](https://www.capezzonearchitecture.com/): a logo introduction precedes the image hero. Large project images form a scroll sequence.
- [Studio case study](https://www.creative-altitude.com/projets/capezzone-architecture/): the studio describes a minimal design focused on the architecture projects.

No detailed public animation specification was found. The implementation adapts observed behavior; it does not reproduce proprietary source code.

## Motion behavior

- Show the short introduction once per browser session. Provide a Skip intro button.
- Move the opening text rows in opposite directions as the page scrolls.
- Expand the Manila image frame as it enters the screen.
- Reveal the section headings and cards as they enter the screen.
- Pin the desktop evening gallery while three photographs reveal in sequence.
- Stack the gallery photographs on phones and when effects stop.
- Obey the reduced-motion preference. Show all content without the introduction or scroll effects.
- Keep the summary table, filters, saved stops, and budget controls available.

Use `motion.css` for the current design. The older stylesheet supplies the existing component structure.
