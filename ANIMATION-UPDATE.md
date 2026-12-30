# PyOps video-style animation update

This is the complete PyOps project, based on the supplied
PyOps_VPS_Reference_Style_Animations_Final(1).zip. All original project
content, existing images, service descriptions, prices and API integration
are preserved.

## Changes
- Shared page entrance animation: bottom-to-top fade with a visible
  130 ms stagger, 900 ms duration; split sections enter from opposite sides,
  with vertical entrances on mobile. Cards replay when scrolled out of view
  and back. The motion waits until cards enter the visible part of the screen.
- Interactive service cards: 6px upward lift, soft shadow, sliding accent
  line, and an icon tilt/scale with a colored gradient. The icon and card
  transitions work independently of the scroll reveal. The same interaction
  family covers the existing card and icon layouts across the site.
- A slim PyOps-colored scroll progress line above the shared header.
- Get a Quote button and Dynamic Website (CMS Included) plan: visible
  translucent shine sweeps on five-second cycles. The CMS badge also glows.
- Native FAQ details with a new dedicated, full-height answer block.
  FAQ answers are never hidden or animated by the scroll controller.
- Header and footer use a single PyOps wordmark component and matching
  font family, weight, size, spacing and split brand colors at each breakpoint.

## Start the correct copy on Windows
1. Stop any old development server (Ctrl+C in its terminal).
2. Extract this ZIP into a **new folder**. Do not merge it with an older ZIP.
3. Open Command Prompt in that new folder and run:

```bat
cd web
npm ci
npm run dev -- --port 3001
```

4. Open **http://localhost:3001/?motion=on**. This explicit preview flag
   enables animations in the current browser tab/session even if your
   operating system's animation preference is reduced motion.
   It remains active while navigating between pages. Use
   **http://localhost:3001/?motion=off** to restore the OS preference.
   Normally the site follows the OS setting.
5. Scroll down to the services section, watch the staggered cards, then hover
   over each card and its icon. Scroll well past the cards and back to replay.
6. Open Pricing and wait at least 5 seconds; expand any FAQ question to check
   the complete answer.

The different port (3001) is intentional: it prevents an older process on
port 3000 from being mistaken for this version. For VPS deployment, rebuild
the application/container using the included VPS-DEPLOYMENT.md.
No API or backend changes were required.
