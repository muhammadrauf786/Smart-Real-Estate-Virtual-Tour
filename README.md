# Smart Real Estate Virtual Tour: Room Carousel With Browser Voiceover Sketch

Real estate virtual tour sketch for Next.js: swipe through three room photos while the browser reads a fixed room script aloud, beside a hardcoded property panel.

Full write-up: https://muhammadrauf.com/real-estate-virtual-tour-ai-voiceover-nextjs/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, speech synthesis, and external images were not run. There are no tests.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the component alias, lockfile, public folder, or tests, and the route and audio player contain escaped template literals. Treat this as component sketch material to copy into a real listing application.

There is no vision or voice pipeline. The server receives only a room name, waits one and a half seconds, and returns one of three fixed sales scripts with a null audio address. The OpenAI package is declared but never imported, the voice package named in the requirements document is not a dependency, and documented environment variables are never read. Adding keys changes nothing. Script claims such as granite countertops, hardwood floors, walk in closet, and spa like en suite are not verified from the photo or any listing record. Do not publish them for a real property without agent approval of verified facts and fair housing language.

Prefetching does not happen. Only the current room is fetched after a click, scripts are cached in page state after arrival, one loading flag is shared by overlapping requests, HTTP errors are not checked, and failures have no visitor facing recovery.

Narration uses browser speech synthesis and starts automatically when a script arrives. The visible script text is a strength. There is no pause, stop, replay, mute, speed, voice, or language control, voice list timing is unhandled, and utterance errors are ignored. Carousel arrows are hover only with no accessible labels, there is no room list, and image alternative text is only the room name.

The listing is hardcoded: three stock photos, a Beverly Hills address, active status, bed, bath, and area counts, and a contact button with no action. No price, listing identifier, brokerage, status source, update time, disclosure, or enquiry route exists.

## What exists

- Embla room carousel with three hardcoded stock photos
- Mock audio route returning fixed scripts by room name
- Browser speech synthesis player with visible script text
- Hardcoded property details panel

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-Real-Estate-Virtual-Tour.git
cd Smart-Real-Estate-Virtual-Tour
npm install
npm run dev
```

The documented start will fail as committed. Copy the components into a real Next.js listing application first, supply verified listing data and media, and require human script approval before any voice speaks.

## Build order

1. Verified listing packet: real photos, room order, visible features, counts, status, price source, disclosures, approved notes.
2. Script drafting with vision proposals marked for human approval, fair housing review, captions, and voice approval.
3. Generated audio stored per listing version with transcript, invalidated when photos or facts change.
4. Preload all scripts and next room audio, clean cancellation on fast navigation, visitor facing error recovery.
5. Playback controls: play, pause, stop, replay, mute, speed, voice, language, captions, no surprise autoplay.
6. Accessible navigation: labelled arrows, room list, keyboard support, meaningful image descriptions, reduced motion.
7. Real listing data, working contact route, media rights records, runnable shell, lockfile, and tests.

## Testing

Needed coverage: rapid swiping, failed audio, missing or unknown rooms, long scripts, voice list timing, keyboard only use, and listing updates invalidating old narration.

## Limitations

- Cannot assemble as committed, missing shell and configuration
- No vision analysis, no voice service, fixed unverified scripts
- No prefetching, shared loading flag, silent request failures
- Autoplay narration with no playback controls
- Hardcoded stock listing, dead contact button, thin accessibility

## Contributing

See CONTRIBUTING.md. Synthetic listings only, never real property marketing copy without verified facts.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
