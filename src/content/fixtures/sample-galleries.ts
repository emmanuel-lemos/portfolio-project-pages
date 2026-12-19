/**
 * FICTIONAL minimal cases for the screenshot desktop's layouts (development and tests only): a
 * desktop with two captures and an Architecture section without any external link, one with six
 * captures and a documentation link, and one whose three captures are not 16:9 (a phone screen,
 * a square, an ultrawide; PNG, JPEG, WebP). Never publish them as portfolio content.
 */
import phone from '../../assets/fixtures/sample-case/mixed-phone.png';
import square from '../../assets/fixtures/sample-case/mixed-square.jpg';
import ultrawide from '../../assets/fixtures/sample-case/mixed-ultrawide.webp';
import type { CaseStudy, Screenshot } from '../types';
import { sampleArchitecture, sampleScreenshots } from './shared';

const galleryCase = (count: number, resource?: CaseStudy['resource']): CaseStudy => ({
  slug: `sample-gallery-${count}`,
  sections: ['capturas', 'arquitetura'],
  screenshots: sampleScreenshots(count),
  resource,
  content: {
    pt: {
      title: `Galeria de exemplo com ${count} capturas (fixture de teste)`,
      description: 'Estudo de caso fictício, só para testar a área de trabalho das capturas.',
      architecture: sampleArchitecture('pt'),
    },
    en: {
      title: `Sample gallery with ${count} captures (test fixture)`,
      description: 'A fictional case study, only to test the screenshot desktop.',
      architecture: sampleArchitecture('en'),
    },
  },
});

const mixedShot = (id: string, image: Screenshot['image'], pt: string, en: string): Screenshot => ({
  id,
  image,
  title: { pt, en },
  context: { pt: `Fixture · ${image.width}×${image.height}`, en: `Fixture · ${image.width}×${image.height}` },
  description: { pt: 'Captura fictícia em outro formato, mostrada inteira.', en: 'A fictional capture in another shape, shown whole.' },
  alt: { pt: `Imagem fictícia de ${image.width} por ${image.height} pixels.`, en: `Fictional ${image.width} by ${image.height} pixel image.` },
});

const mixedCase = galleryCase(3);

// It also closes with Contact, whose monitor shows the phone capture (no hero here; a tall image, shown whole).
export const sampleGalleryMixed: CaseStudy = {
  ...mixedCase,
  slug: 'sample-gallery-mixed',
  sections: [...mixedCase.sections, 'contato'],
  content: {
    pt: {
      ...mixedCase.content.pt,
      contact: {
        headline: [[{ text: 'Fim da galeria' }], [{ text: 'de exemplo?', accent: true }]],
        lead: 'Conteúdo fictício: a tela mostra uma captura escolhida pelo caso.',
        primaryLabel: 'Enviar mensagem',
        secondaryLabel: 'Ver portfólio',
        monitor: phone,
      },
    },
    en: {
      ...mixedCase.content.en,
      contact: {
        headline: [[{ text: 'End of the' }], [{ text: 'sample gallery?', accent: true }]],
        lead: 'Fictional content: the screen shows a capture the case picked.',
        primaryLabel: 'Send message',
        secondaryLabel: 'View portfolio',
        monitor: phone,
      },
    },
  },
  screenshots: [
    mixedShot('mixed-phone', phone, 'Tela de celular', 'Phone screen'),
    mixedShot('mixed-square', square, 'Imagem quadrada', 'Square image'),
    mixedShot('mixed-ultrawide', ultrawide, 'Painel ultrawide', 'Ultrawide dashboard'),
  ],
};

export const sampleGallery2 = galleryCase(2);
export const sampleGallery6 = galleryCase(6, { type: 'documentation', url: 'https://example.com/sample-docs' });
