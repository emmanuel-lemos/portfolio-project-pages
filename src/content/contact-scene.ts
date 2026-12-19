/**
 * The default Contact artwork, shared by every case study: the black cat developer at the computer
 * in a cozy room at night, and the same cat as the dialogue portrait (Contact Art v2, approved).
 * The room is portfolio-themed (the Python print on its wall is part of the art, not a claim about a
 * project's stack). A project can bring its own scene through `CaseStudy.contactScene`.
 *
 * Numbers from the art pack's README: 4 unpadded frames per sheet (frame 1 = the still), a 1.25 s
 * breathing loop, and the monitor's display at x 46, y 65, 107 × 52 in the 320 × 180 room frame
 * (flat #181824 in every frame; the animation never reaches it).
 *
 * The backdrop is the approved Contact background `contact-01-skyline` (1920 × 1080, opaque, a
 * 480 × 270 grid enlarged 4×): a black sky deepening to violet over a low pixel city.
 */
import portraitSheet from '../assets/contact/contact-cat-portrait-idle-spritesheet.png';
import portraitStill from '../assets/contact/contact-cat-portrait-static.png';
import roomSheet from '../assets/contact/contact-room-idle-spritesheet.png';
import roomStill from '../assets/contact/contact-room-static.png';
import skyline from '../assets/contact/contact-01-skyline.png';
import type { ContactScene } from './types';

export const catRoom: ContactScene = {
  room: { sheet: roomSheet, still: roomStill, frames: 4 },
  portrait: { sheet: portraitSheet, still: portraitStill, frames: 4 },
  loop: 1250,
  backdrop: { image: skyline, scale: 4 },
  screen: { x: 46, y: 65, width: 107, height: 52 },
  alt: {
    pt: 'Um gato preto de moletom roxo e fones de ouvido, sentado ao computador num quarto aconchegante à noite, vira-se para você.',
    en: 'A black cat in a purple hoodie and headphones, sitting at the computer in a cozy room at night, turns towards you.',
  },
};
