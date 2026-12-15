/**
 * Scene photos used around the site. They show the kinds of businesses we help.
 * They are illustrations, not clients: never place them next to testimonials or results.
 * Each photo has two WebP sizes in /public/photos, named `${file}-${width}.webp`.
 */
export type PhotoId = keyof typeof PHOTOS;

export const PHOTOS = {
  clinic: {
    file: "clinic-front-desk", widths: [640, 1040], w: 1040, h: 1300,
    alt: "A receptionist at a clinic front desk smiling as she welcomes a patient",
  },
  dental: {
    file: "dental-booking", widths: [480, 800], w: 800, h: 500,
    alt: "A patient confirming her dental appointment on her phone at the clinic reception desk",
  },
  boutique: {
    file: "boutique-owner", widths: [480, 800], w: 800, h: 500,
    alt: "A boutique owner checking her online store on a laptop beside her clothing rails",
  },
  boutiqueWide: {
    file: "boutique-owner-wide", widths: [720, 1200], w: 1200, h: 900,
    alt: "A boutique owner checking her online store on a laptop beside her clothing rails",
  },
  dentalWide: {
    file: "dental-booking-wide", widths: [720, 1200], w: 1200, h: 900,
    alt: "A patient confirming her dental appointment on her phone at the clinic reception desk",
  },
  trainingWide: {
    file: "team-training-wide", widths: [720, 1200], w: 1200, h: 900,
    alt: "A team in a meeting room learning a new system while the trainer points to a chart",
  },
  training: {
    file: "team-training", widths: [480, 800], w: 800, h: 500,
    alt: "A team in a meeting room learning a new system while the trainer points to a chart",
  },
  recruiter: {
    file: "recruiter-desk", widths: [720, 1200], w: 1200, h: 900,
    alt: "A recruiter reviewing a candidate profile on her computer beside a rack of folders",
  },
  frontDesk: {
    file: "hotel-front-desk", widths: [720, 1200], w: 1200, h: 900,
    alt: "A front desk host greeting a guest, with the day's booking list open on a tablet",
  },
  process: {
    file: "process-mapping", widths: [560, 960], w: 960, h: 1200,
    alt: "Sticky notes on a glass wall mapping a business process step by step",
  },
} as const;
