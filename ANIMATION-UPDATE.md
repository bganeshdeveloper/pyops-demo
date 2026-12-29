# PyOps reference-style animation update

This package includes the full existing PyOps application, with the reference-style animation update integrated into the shared Next.js layout.

## What changed
- Matching the reference motion pattern: cards fade up 46px in 0.9s with 130ms staggered entrances, split content slides in from opposite sides on desktop (90px), and CTA panels gently zoom in from 88%. Mobile split sections rise vertically. Scrolling sufficiently out of view and back replays the entrance.
- Desktop card hover lift and shadow are enhanced.
- Header Get a Quote: a clearly visible sweep begins immediately and repeats every 5 seconds. The compact CTA is now also visible in the mobile header.
- Dynamic Website / CMS Included plan: a higher-contrast sweep and border glow repeat every 5 seconds.
- FAQ uses native disclosures with unrestricted answer height and legible text. Question rows fade without movement and open answers remain fully visible.
- The header wordmark retains the footer's PyOps typography.
- OS/browser reduced-motion preferences are respected. With reduced motion enabled, nonessential effects are intentionally disabled.

## Run the new copy (Windows Command Prompt)
1. Stop the old development server with Ctrl+C.
2. Extract this ZIP into a **new folder**, rather than merging it with the old project.
3. Open Command Prompt in the newly extracted folder and run:

```bat
cd web
npm ci
npm run dev
```

4. Open the URL shown in the terminal (usually http://localhost:3000). Press Ctrl+F5 if an old tab was open.
5. Scroll down to the service cards. Then scroll well past them and back to see the entrance animation replay. Open Pricing and watch the CMS card for at least five seconds.

For VPS deployment, follow the included VPS-DEPLOYMENT.md and rebuild the frontend container/image rather than restarting the previous build. No backend or API changes were made.
