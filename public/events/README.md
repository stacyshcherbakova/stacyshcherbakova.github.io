# Event photos

Drop event photos here (e.g. `material-hack-1.jpg`). They are served from the
site root, so reference them as `/events/material-hack-1.jpg`.

To show them on the CV page, turn the matching bullet of the experience item in
`src/data/content.ts` into an object with an `images` array; the photos render
directly under that bullet:

```ts
bullets: [
  {
    text: 'Organised Material Hack, ...',
    images: [
      { src: '/events/material-hack-1.jpg', alt: 'Material Hack' },
      { src: '/events/material-hack-2.jpg', alt: 'Material Hack' },
    ],
  },
],
```
