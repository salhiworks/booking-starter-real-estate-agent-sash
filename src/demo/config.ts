import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'real-estate-agent-sash',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@odilemarsh.example',
  referencePrefix: 'OM',
  sampleNotes: [
    'By video please, we’re still in Atlanta.',
    'My sister is coming too. She has more questions than I do.',
    'We may be ten minutes late, coming from work.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Nora Whitfield', email: 'nora@example.com', phone: '(912) 555-0131' },
    { name: 'Andre Baptiste', email: 'andre@example.com', phone: '(912) 555-0132' },
    { name: 'June Castellanos', email: 'june@example.com', phone: '(912) 555-0133' },
    { name: 'Theo Lindgren', email: 'theo@example.com', phone: '(912) 555-0134' },
    { name: 'Maribel Santos', email: 'maribel@example.com', phone: '(912) 555-0135' },
    { name: 'Curtis Oyelaran', email: 'curtis@example.com', phone: '(912) 555-0136' },
    { name: 'Hattie Bloom', email: 'hattie@example.com', phone: '(912) 555-0137' },
    { name: 'Sanjay Mehta', email: 'sanjay@example.com', phone: '(912) 555-0138' },
    { name: 'Ellen Prewitt', email: 'ellen@example.com', phone: '(912) 555-0139' },
    { name: 'Marcus Dell', email: 'marcus@example.com', phone: '(912) 555-0140' },
  ],
};
