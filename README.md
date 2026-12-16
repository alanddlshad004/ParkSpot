# ParkSpot

Find, reserve and extend a parking space near your office in Erbil, in under a minute.

CSE304 Human Computer Interface coursework by **Aland Dlshad Ahmed** (01-23-00458, SE SEC2). This is the hosted web app built from my Figma design.

**Live app:** https://alanddlshad004.github.io/parkspot/

## Try it

- **Task 1 · Reserve a spot:** Get started → Find parking → pick a garage on the Erbil map or in the list → choose how long → Continue → slide to reserve → Reserved.
- **Task 2 · Extend parking:** My parking → Add more time (− / +, up to 3 hours) → Confirm → Extended.
- **States:** loading (saving your space), success (Reserved, Extended), error (choose the **Qi Card** at checkout to see a declined payment), empty (Parking tab before you book).

Prices are in IQD; payment options are FIB and Qi Card. Demo app: no real payments or bookings.

## Features

- Works on phones, tablets and computers in any modern browser; no login needed.
- **Install it as an app:** on Android or desktop Chrome choose *Install app*; on iPhone choose *Share → Add to Home Screen*.
- **Works offline** after the first visit (service worker).
- Remembers your booking, saved garages and settings after a reload. *Sign out* resets the demo.
- Browser Back and Forward buttons work, and every screen has its own link (for example `#find`, `#parking`).

## Accessibility

- Every control can be used with the keyboard: Tab to move, Enter or Space to press, arrow keys in the sort tabs and option groups, Escape to close pop-ups. The *slide to reserve* control also accepts Enter.
- Screen readers hear each new screen's title and every change (sort, price, added time, saved garage).
- Pop-ups keep focus inside and return it to the button that opened them.
- Colour contrast meets WCAG 2.1 AA. Touch targets are at least 44 px. Animations are switched off when the device asks for reduced motion.
- Checked with axe-core on every screen: no WCAG A/AA violations.

## Files

```
index.html              page shell
css/app.css             all styles
js/core.js              icons, data (garages, prices), shared parts
js/map.js               the Erbil ring-road map
js/views-browse.js      Welcome, Home, Find, Garage screens
js/views-booking.js     Checkout, Declined, Reserved, Extended, My parking, Account
js/app.js               navigation, pop-ups, slider, saving state, offline
sw.js                   service worker (offline)
manifest.webmanifest    install-as-app settings
icons/                  app icons
404.html                sends wrong links back to the app
```

Built with plain HTML, CSS and JavaScript, the Inter font and Lucide icons. AI tool used: Claude (Anthropic), as described in my report.
