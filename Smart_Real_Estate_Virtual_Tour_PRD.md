# Product Requirements Document (PRD)

**Project Title:** Smart Real Estate Virtual Tour
**Category:** React/Next.js - Web Applications
**Target Audience:** Real Estate Agents.

## 1. Executive Summary & Objective
The "Smart Real Estate Virtual Tour" is a React application that displays a property listing. It features an image gallery of rooms. As the user clicks through the images (Living Room, Kitchen), an AI voiceover (generated via ElevenLabs API) dynamically reads out a compelling, AI-written description of that specific room, pointing out features like "granite countertops" or "hardwood floors."

## 2. Core Features & Capabilities
- **Image Gallery:** A Next.js optimized image carousel (`next/image`).
- **Vision-to-Text-to-Speech (Pipeline):** The backend uses OpenAI Vision to analyze the room image, generates a 2-sentence sales pitch, and passes that pitch to ElevenLabs to generate an `.mp3` audio file.
- **Audio Playback:** A React custom hook that plays the generated audio automatically as the user navigates the gallery.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Multi-Modal AI (Vision + TTS).
- **Dependencies:** `openai`, `elevenlabs-node`, `embla-carousel-react`.

### 3.1 Required Directory Structure
```text
Smart_Real_Estate_Virtual_Tour/
├── Smart_Real_Estate_Virtual_Tour_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/generate-tour-audio/route.ts
├── components/
│   ├── ImageCarousel.tsx
│   ├── AudioPlayer.tsx
│   └── PropertyDetails.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "PropTech" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Smart Real Estate Virtual Tour`.
  - **Commit 2:** Message: `Build React image carousel and custom audio playback hooks`.
  - **Commit 3:** Message: `Integrate Vision API for room analysis and ElevenLabs for TTS generation`.

## 5. Security & Edge Cases
- **Audio Latency:** Generating TTS on the fly takes 3-5 seconds. If the user clicks "Next Room", they will experience a delay. The application MUST pre-fetch and cache the `.mp3` files for all rooms on the initial page load, or use a loading spinner overlay to prevent the audio from playing out of sync with the visual image.
