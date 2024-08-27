# Smart Real Estate Virtual Tour

A cutting-edge PropTech tool. As potential buyers scroll through images of a home (Living Room, Kitchen, Master Bath), an AI dynamically reads a highly-converting sales pitch tailored to that specific room's features.

## Features
- **Embla Carousel:** A buttery-smooth, touch-friendly image carousel for navigating rooms.
- **Vision to TTS Pipeline:** (Mocked for dev) Uses Vision AI to identify room features (like granite countertops) and ElevenLabs to generate an engaging voiceover mp3.
- **Auto-Playback Hooks:** React logic ensures the correct audio clip plays perfectly in sync with the visual carousel slide.
- **Pre-fetching:** To prevent 3-5 second generation delays on every slide, audio data is pre-fetched or cached.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ELEVENLABS_API_KEY=your_elevenlabs_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
