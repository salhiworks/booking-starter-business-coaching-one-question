import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'business-coaching-one-question',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@inescalloway.example',
  referencePrefix: 'IC',
  sampleNotes: [
    'What have you already decided?',
    'I’ll be in a hotel, so the picture may freeze. The sound should be fine.',
    'Could we keep the cameras off for the first five minutes?',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Tomás Ferreira', email: 'tomas.ferreira@example.com', phone: '+351 21 555 0104' },
    { name: 'Hanna Lindqvist', email: 'hanna.lindqvist@example.com', phone: '+46 8 555 0111' },
    { name: 'Priya Raman', email: 'priya.raman@example.com', phone: '+44 20 5550 0117' },
    { name: 'Marek Dvořák', email: 'marek.dvorak@example.com', phone: '+420 555 0123' },
    { name: 'Chloé Bernard', email: 'chloe.bernard@example.com', phone: '+33 1 55 50 01 26' },
    { name: 'Samuel Otieno', email: 'samuel.otieno@example.com', phone: '+254 20 555 0138' },
    { name: 'Greta Hoffmann', email: 'greta.hoffmann@example.com', phone: '+49 30 555 0141' },
    { name: 'Diego Salas', email: 'diego.salas@example.com', phone: '+34 91 555 0149' },
    { name: 'Aoife Brennan', email: 'aoife.brennan@example.com', phone: '+353 1 555 0156' },
    { name: 'Noor van Dijk', email: 'noor.vandijk@example.com', phone: '+31 20 555 0163' },
  ],
};
