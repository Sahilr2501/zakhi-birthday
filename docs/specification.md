# Zakhi's Birthday Surprise — Project Specification

**Version:** 1.0  
**Created by:** Sahil  
**Celebration date:** 3 January 2027 (India Standard Time)  
**Experience:** Romantic, section-by-section interactive birthday journey

## Product goal

A personalized birthday website that feels like a thoughtful digital gift. Zakhi moves through a welcome, countdown, celebration, scratch-to-reveal messages, memories, a relationship quiz, open-when letters, and a final letter from Sahil.

## Audience and content

- Recipient: Zakhi
- Sender: Sahil
- Visual direction: romantic pink, rose, blush, soft cream, subtle gold accents
- Music: Bollywood, supplied by the user as a licensed or otherwise authorized MP3
- Tone: affectionate, warm, personal, and celebratory

## Technology

- Next.js App Router, React, and TypeScript
- Tailwind CSS 4 and custom CSS
- Framer Motion for section transitions
- Canvas API for scratch cards
- Lucide React for icons
- LocalStorage for scratch-card completion
- Vercel for hosting
- Frontend only: no database, authentication, or server API

## Experience

1. Welcome — greeting, animated heart, intro, enter action
2. Countdown — days, hours, minutes, and seconds until 2027-01-03 00:00 IST
3. Celebration — birthday greeting, candle-blowing, wish confirmation
4. Scratch cards — six pointer-enabled cards; reveal after about 48% is scratched
5. Memories — three scrapbook photo slots with captions
6. Love quiz — three multiple-choice prompts, completion, and replay
7. Open-when letters — five envelopes that open and close
8. Final surprise — letter from Sahil, signature, and replay

## Functional requirements

- Previous, next, and direct section selection
- Visible section progress
- Layouts for mobile, tablet, and desktop
- Scratch cards support mouse and touch
- Revealed scratch cards persist in LocalStorage
- Audio is user-initiated, with a visible play/pause control
- Personal text and quiz data live in `src/data/content.ts`
- Countdown uses an explicit `+05:30` offset
- The site stays usable when no audio file is present

## Before publishing

- Replace memory placeholders with approved photos
- Review every scratch-card reveal and letter
- Add `public/music/your-song.mp3` only with permission to use it
- Optimize photos and avoid uploading private images to a public repository without consent

## Acceptance checklist

- [ ] Welcome screen identifies Zakhi and Sahil correctly
- [ ] Countdown reaches zero at midnight IST on 3 January 2027
- [ ] Navigation and progress work across all eight sections
- [ ] Scratch cards work with mouse and touch and persist after refresh
- [ ] Photo placeholders are replaced with approved real photos
- [ ] Quiz can be completed and replayed
- [ ] Each letter opens and closes correctly
- [ ] Audio toggle works with an authorized MP3 and does not block the experience when absent
- [ ] Final letter is proofread and personalized
- [ ] Mobile and desktop layouts are tested
- [ ] Production build succeeds before deployment
