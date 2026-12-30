import type { Language, ServiceId } from '../config/studio';
import type { PpfFinishId } from '../utils/ppfComparison';

export interface ServiceContent {
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  included: string[];
  process: string[];
  care: string[];
  locationLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStage {
  index: string;
  title: string;
  description: string;
}

export interface TranslationBundle {
  nav: {
    services: string;
    compare: string;
    process: string;
    faq: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headlineLine1: string;
    headlineLine2: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    facts: Array<{ label: string; value: string }>;
  };
  chapters: {
    intro: string;
    layers: string;
    services: string;
    compare: string;
    process: string;
    faq: string;
    contact: string;
  };
  layersSection: {
    kicker: string;
    heading: string;
    subheading: string;
    scrollCue: string;
    beats: Array<{ title: string; body: string }>;
    cards: Array<{ index: string; title: string }>;
  };
  servicesSection: {
    kicker: string;
    heading: string;
    subheading: string;
    viewDetails: string;
    studioOnly: string;
    doorstepAvailable: string;
    durabilityPrefix: string;
    priceLabel: string;
  };
  drawer: {
    backToServices: string;
    durability: string;
    pricing: string;
    duration: string;
    durationPending: string;
    location: string;
    includedHeading: string;
    processHeading: string;
    careHeading: string;
    bookCta: string;
    whatsappCta: string;
    complianceHeading: string;
  };
  ppfComparison: {
    kicker: string;
    heading: string;
    subheading: string;
    beforeLabel: string;
    afterPrefix: string;
    dragHint: string;
    sliderAria: string;
    durabilityLabel: string;
    pricingLabel: string;
    studioOnlyLabel: string;
    illustrationNote: string;
    enquireBtn: string;
    whatsappBtn: string;
    finishes: Record<
      PpfFinishId,
      {
        tab: string;
        title: string;
        description: string;
        beforeNote: string;
        afterNote: string;
      }
    >;
  };
  processSection: {
    kicker: string;
    heading: string;
    subheading: string;
    doorstepNoteTitle: string;
    doorstepNoteBody: string;
    stages: ProcessStage[];
  };
  reviewsSection: {
    kicker: string;
    heading: string;
  };
  faqSection: {
    kicker: string;
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  contactSection: {
    kicker: string;
    heading: string;
    subheading: string;
    studioNameLabel: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    followLabel: string;
    callBtn: string;
    whatsappBtn: string;
    directionsBtn: string;
    mapCardTitle: string;
    mapCardSub: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    serviceLabel: string;
    vehicleLabel: string;
    vehiclePlaceholder: string;
    visitModeLabel: string;
    visitModes: {
      studio: string;
      callback: string;
      doorstep: string;
    };
    doorstepHint: string;
    consentPrefix: string;
    privacyLink: string;
    submitBtn: string;
    submittedTitle: string;
    submittedBody: string;
    continueWhatsAppBtn: string;
    sendAnotherBtn: string;
  };
  footer: {
    tagline: string;
    rights: string;
    privacy: string;
    replayIntro: string;
    languageLabel: string;
  };
  floatingWhatsApp: {
    label: string;
    ariaPrefix: string;
  };
  privacyDialog: {
    title: string;
    close: string;
    paragraphs: string[];
  };
  services: Record<ServiceId, ServiceContent>;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    nav: {
      services: 'Services',
      compare: 'Compare',
      process: 'Process',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Book Inspection',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'Hebbal 1st Stage, Mysuru · PPF & Car Detailing Studio',
      headlineLine1: "Protection you can't see.",
      headlineLine2: "Gloss you can't miss.",
      subline:
        'Cleanroom paint protection film, ceramic and graphene coatings, paint restoration, and interior detailing at Abhishek Circle, Mysuru.',
      primaryCta: 'Book Studio Inspection',
      secondaryCta: 'Ask on WhatsApp',
      facts: [
        { label: 'PPF Durability', value: '5 to 10 years' },
        { label: 'Graphene Coating', value: '3 to 6 years' },
        { label: 'Ceramic Coating', value: '2 to 5 years' },
        { label: 'Final Pricing', value: 'Confirmed after inspection' },
      ],
    },
    chapters: {
      intro: 'Intro',
      layers: 'Layers',
      services: 'Services',
      compare: 'Compare',
      process: 'Process',
      faq: 'FAQ',
      contact: 'Contact',
    },
    layersSection: {
      kicker: 'Protection Architecture',
      heading: 'Built layer by layer.',
      subheading:
        'Scroll through how our Hebbal studio prepares, shields, and inspects every vehicle before handover.',
      scrollCue: 'Keep scrolling to part the bay doors.',
      beats: [
        {
          title: 'Cleanroom prep first.',
          body: 'Controlled wash and paint inspection remove surface grit before any film or coating touches clear-coat.',
        },
        {
          title: 'Precision film & coatings.',
          body: 'PPF, ceramic, and graphene options tailored after checking your panels inside our Mysuru studio.',
        },
        {
          title: 'Measured studio handover.',
          body: 'Controlled curing, panel-by-panel lighting inspection, and practical wash guidance before release.',
        },
      ],
      cards: [
        { index: '01', title: 'Paint Protection Film' },
        { index: '02', title: 'Ceramic Coating' },
        { index: '03', title: 'Studio Cleanroom Bay' },
        { index: '04', title: 'Graphene Coating' },
        { index: '05', title: 'Maintenance Care' },
      ],
    },
    servicesSection: {
      kicker: 'Studio Services',
      heading: 'Care built around your paint.',
      subheading:
        'Select any service to see what is included, how we prepare the car, and how to care for it afterwards. PPF and coatings are performed at our studio only.',
      viewDetails: 'View details',
      studioOnly: 'Studio only',
      doorstepAvailable: 'Doorstep eligible for maintenance wash',
      durabilityPrefix: 'Stated durability',
      priceLabel: 'Confirmed after inspection',
    },
    drawer: {
      backToServices: 'Back to services',
      durability: 'Stated durability',
      pricing: 'Pricing',
      duration: 'Duration',
      durationPending: 'Confirmed after inspection',
      location: 'Location',
      includedHeading: 'What is included',
      processHeading: 'Process steps',
      careHeading: 'Care instructions',
      bookCta: 'Enquire for this service',
      whatsappCta: 'Ask on WhatsApp',
      complianceHeading: 'Compliance notice',
    },
    ppfComparison: {
      kicker: 'Before & After PPF',
      heading: 'Slide to compare the finish.',
      subheading:
        'Switch between the paint protection film options offered at our Mysuru studio and drag the gate across the frame.',
      beforeLabel: 'Before PPF',
      afterPrefix: 'After',
      dragHint: 'Drag the gate or use arrow keys',
      sliderAria: 'Slide between Before PPF and After PPF preview',
      durabilityLabel: 'Stated durability',
      pricingLabel: 'Confirmed after inspection',
      studioOnlyLabel: 'Studio only (Hebbal 1st Stage)',
      illustrationNote:
        'Illustration preview for visual comparison. Final finish depends on vehicle paint condition and chosen film.',
      enquireBtn: 'Enquire for this PPF',
      whatsappBtn: 'Ask on WhatsApp',
      finishes: {
        gloss: {
          tab: 'Gloss Clear',
          title: 'Gloss Clear PPF',
          description:
            'Optically clear urethane layer that guards factory paint against chips and light wash abrasions while preserving a crisp wet-look gloss.',
          beforeNote: 'Exposed clear-coat & fine wash haze',
          afterNote: 'High-clarity optical gloss film',
        },
        matte: {
          tab: 'Matte / Satin',
          title: 'Matte / Satin PPF',
          description:
            'Turns factory glossy paint into a smooth diffused satin-matte look without repainting, keeping edges reversible and paint protected.',
          beforeNote: 'Original glossy clear-coat',
          afterNote: 'Diffused satin-matte finish',
        },
        'spray-on': {
          tab: 'Spray-On Peelable',
          title: 'Spray-On Peelable PPF',
          description:
            'Seamless liquid-applied peelable protection ideal for curved bumpers, vents, and tight body lines where wrapped film seams are hard to hide.',
          beforeNote: 'Unprotected painted panel',
          afterNote: 'Seamless peelable liquid film',
        },
        'selected-panels': {
          tab: 'Selected Panels',
          title: 'Selected Panels Coverage',
          description:
            'Focused protection for high-impact front zones—bumper, hood edge, fenders, mirrors, and headlights—balancing protection and budget.',
          beforeNote: 'Bare high-impact zone',
          afterNote: 'Highlighted front protection zone',
        },
      },
    },
    processSection: {
      kicker: 'How We Work',
      heading: 'Seven deliberate stages.',
      subheading:
        'Every protection job follows a clear sequence inside our Hebbal studio before handover.',
      doorstepNoteTitle: 'Doorstep vs. studio work',
      doorstepNoteBody:
        'Doorstep visits are offered only for select jobs such as maintenance wash and initial inspection. Paint protection film, ceramic coating, graphene coating, and painting are carried out strictly inside our controlled studio.',
      stages: [
        {
          index: '01',
          title: 'Received',
          description: 'Vehicle check-in and existing paint or panel condition notes.',
        },
        {
          index: '02',
          title: 'Inspection',
          description: 'Lighting check for swirls, chips, tar, and clear-coat condition.',
        },
        {
          index: '03',
          title: 'Paint Correction',
          description: 'Decontamination wash, clay treatment, and machine refinement as needed.',
        },
        {
          index: '04',
          title: 'Application',
          description: 'Measured installation of film, coating, or interior treatments.',
        },
        {
          index: '05',
          title: 'Curing',
          description: 'Controlled settling time so edges, bonds, and layers stabilize properly.',
        },
        {
          index: '06',
          title: 'Quality Check',
          description: 'Panel-by-panel review under studio lighting before release.',
        },
        {
          index: '07',
          title: 'Ready',
          description: 'Walkthrough with the owner and practical after-care guidance.',
        },
      ],
    },
    reviewsSection: {
      kicker: 'Customer Reviews',
      heading: 'Verified feedback from Mysuru owners.',
    },
    faqSection: {
      kicker: 'Questions',
      heading: 'Straight answers before you visit.',
      subheading:
        'Everything about pricing, durability ranges, studio-only jobs, and after-care.',
      items: [
        {
          id: 'pricing',
          question: 'Why are prices confirmed after inspection?',
          answer:
            'Every vehicle arrives with different paint condition, panel count, and surface preparation needs. Inspecting the car in person lets us quote accurately with no surprises.',
        },
        {
          id: 'durability',
          question: 'What is the durability of PPF, graphene, and ceramic?',
          answer:
            'Depending on the chosen product and ongoing care: PPF is rated 5 to 10 years, graphene coating 3 to 6 years, and ceramic coating 2 to 5 years.',
        },
        {
          id: 'doorstep',
          question: 'Do you offer doorstep service across Mysuru?',
          answer:
            'Doorstep service is available only for select jobs such as maintenance wash and inspection. All PPF, ceramic coating, graphene coating, and painting jobs are done exclusively at our Hebbal 1st Stage studio.',
        },
        {
          id: 'care',
          question: 'How should I wash my car after PPF or coating?',
          answer:
            'Avoid harsh brushes and aggressive detergents. Use pH-neutral shampoo, clean microfiber towels, and gentle rinsing so the film edges and hydrophobic layer stay intact longer.',
        },
      ],
    },
    contactSection: {
      kicker: 'Visit & Contact',
      heading: 'Talk to the Mysuru studio.',
      subheading:
        'Call, message on WhatsApp, or visit Abhishek Circle in Hebbal 1st Stage to inspect your vehicle.',
      studioNameLabel: 'Studio',
      addressLabel: 'Address',
      phoneLabel: 'Call / WhatsApp',
      hoursLabel: 'Hours',
      followLabel: 'Follow',
      callBtn: 'Call +91 70906 06666',
      whatsappBtn: 'WhatsApp Studio',
      directionsBtn: 'Get Directions',
      mapCardTitle: 'Hebbal 1st Stage · Abhishek Circle',
      mapCardSub: 'M G Koppal, Mysuru 570016',
      formTitle: 'Quick enquiry',
      formSub: 'Share your car details and we will follow up to confirm inspection timing.',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Rohan Gowda',
      mobileLabel: 'Mobile number',
      mobilePlaceholder: '10-digit Indian mobile',
      serviceLabel: 'Service of interest',
      vehicleLabel: 'Car make & model (optional)',
      vehiclePlaceholder: 'e.g. Hyundai Creta, Honda City',
      visitModeLabel: 'Preferred option',
      visitModes: {
        studio: 'Studio visit',
        callback: 'Phone callback',
        doorstep: 'Doorstep request',
      },
      doorstepHint:
        'Doorstep visits are available only for select jobs like maintenance wash and inspection.',
      consentPrefix: 'I agree to be contacted by Pure Ignition via call or WhatsApp regarding this enquiry.',
      privacyLink: 'Privacy notice',
      submitBtn: 'Request Callback',
      submittedTitle: 'Enquiry ready to confirm',
      submittedBody:
        'Thank you. You can also send these details directly on WhatsApp for the fastest response from our studio team.',
      continueWhatsAppBtn: 'Send on WhatsApp',
      sendAnotherBtn: 'Send another enquiry',
    },
    footer: {
      tagline: 'PPF & Car Detailing Studio in Mysuru.',
      rights: '© 2026 Pure Ignition. All rights reserved.',
      privacy: 'Privacy notice',
      replayIntro: 'Replay intro',
      languageLabel: 'Language',
    },
    floatingWhatsApp: {
      label: 'WhatsApp',
      ariaPrefix: 'Ask Pure Ignition on WhatsApp about',
    },
    privacyDialog: {
      title: 'Privacy notice',
      close: 'Close',
      paragraphs: [
        'Pure Ignition uses your name, mobile number, vehicle details, and service preference only to respond to your enquiry, arrange inspections, and share studio updates related to your request.',
        'We do not sell or share your contact details with unrelated third-party marketers.',
        'If you choose to continue on WhatsApp, your message opens directly in your WhatsApp application to message +91 70906 06666.',
      ],
    },
    services: {
      ppf: {
        title: 'Paint Protection Film',
        shortTitle: 'PPF',
        subtitle: 'Full body · Selected panels · Custom · Spray-on peelable',
        summary:
          'Optical-grade urethane film and spray-on peelable protection designed to guard factory paint against stone chips, light abrasions, and road debris.',
        included: [
          'Pre-application decontamination wash and surface inspection',
          'Choice of full body, selected high-impact panels, custom coverage, or spray-on peelable film',
          'Wrapped edges where panel geometry permits',
          'Post-application inspection under studio lighting',
        ],
        process: [
          'Deep wash and iron/tar decontamination',
          'Targeted paint correction before film layout',
          'Controlled wet installation or spray-on peelable application',
          'Edge setting, curing time, and final light inspection',
        ],
        care: [
          'Avoid pressure washing directly at film edges during the initial settling period',
          'Use pH-neutral car shampoo and soft microfiber mitts',
          'Durability of 5 to 10 years depends on the selected product and regular care',
        ],
        locationLabel: 'Studio only (Hebbal 1st Stage)',
      },
      ceramic: {
        title: 'Ceramic Coating',
        shortTitle: 'Ceramic',
        subtitle: 'Gloss enhancement · Hydrophobic protection',
        summary:
          'Liquid SiO2 ceramic layer that bonds to clear coat for deep gloss, UV defense, and easier routine washing in Mysuru weather.',
        included: [
          'Multi-stage decontamination wash and clay bar prep',
          'Machine gloss enhancement and swirl reduction as inspected',
          'Ceramic coating layer application on painted surfaces',
          'Controlled curing and final inspection',
        ],
        process: [
          'Snow foam wash and chemical decontamination',
          'Paint thickness check and surface polishing',
          'Panel wipe and systematic ceramic coating application',
          'Indoor curing and visual handover check',
        ],
        care: [
          'Keep the vehicle dry during the initial curing window advised at handover',
          'Wash using the two-bucket method and pH-neutral shampoo',
          'Durability of 2 to 5 years depends on product tier and maintenance',
        ],
        locationLabel: 'Studio only (Hebbal 1st Stage)',
      },
      graphene: {
        title: 'Graphene Coating',
        shortTitle: 'Graphene',
        subtitle: 'Water-spot resistance · Deep slick finish',
        summary:
          'Graphene-infused protective coating engineered for tight water beading, reduced water-spot etching, and a deep slick reflective finish.',
        included: [
          'Thorough exterior wash and paint surface preparation',
          'Inspection-led polishing before coating bond',
          'Graphene coating application across exterior painted panels',
          'Studio curing and finish inspection',
        ],
        process: [
          'Decon wash, claying, and drying',
          'Swirl refinement and panel prep wipe',
          'Even graphene layer application and leveling',
          'Controlled studio cure and quality review',
        ],
        care: [
          'Dry water droplets gently with clean microfiber after monsoon drives',
          'Avoid abrasive polishes or automatic bristle washes',
          'Durability of 3 to 6 years depends on product and care routine',
        ],
        locationLabel: 'Studio only (Hebbal 1st Stage)',
      },
      'denting-painting': {
        title: 'Denting & Painting',
        shortTitle: 'Denting & Painting',
        subtitle: 'Panel repair · Color matching · Clear-coat finish',
        summary:
          'Careful panel dent correction and refinishing aimed at clean contour alignment, accurate shade matching, and uniform clear-coat gloss.',
        included: [
          'Damage inspection and panel-level estimate after viewing the car',
          'Metal/panel reshaping and primer preparation',
          'Shade-matched paint and clear-coat finishing',
          'Buffing and gloss blend inspection',
        ],
        process: [
          'Inspection under studio lights and written scope agreement',
          'Denting, sanding, and primer leveling',
          'Paint application and clear-coat finish',
          'Wet-sanding refinement, polish, and final panel review',
        ],
        care: [
          'Allow freshly painted panels to cure as guided before applying waxes or coatings',
          'Wash gently without harsh solvents',
          'Ask our team about waiting time before pairing fresh paint with PPF',
        ],
        locationLabel: 'Studio only (Hebbal 1st Stage)',
      },
      'car-wash': {
        title: 'Car Wash',
        shortTitle: 'Car Wash',
        subtitle: 'Safe studio wash · Maintenance wash',
        summary:
          'Controlled wash using clean microfiber mitts and gentle shampoos to minimize wash swirls and protect existing PPF or coatings.',
        included: [
          'Pre-rinse and snow foam soak',
          'Gentle contact wash and wheel cleaning',
          'Careful microfiber drying to reduce water spotting',
          'Basic glass and tire dressing finish',
        ],
        process: [
          'Cool-panel rinse to remove loose grit',
          'Foam dwell and soft-mitt wash',
          'Dedicated wheel and arch clean',
          'Filtered dry and quick finish check',
        ],
        care: [
          'Schedule regular safe washes to preserve gloss and coating behavior',
          'Doorstep option may be available for maintenance wash in select areas',
        ],
        locationLabel: 'Studio or doorstep (select maintenance jobs)',
      },
      'interior-detailing': {
        title: 'Interior Detailing',
        shortTitle: 'Interior',
        subtitle: 'Cabin deep clean · Leather & upholstery care',
        summary:
          'Detailed cleaning and conditioning of seats, carpets, dashboard, trims, and vents for a fresh, non-greasy cabin finish.',
        included: [
          'Thorough dry vacuuming across seats, mats, and crevices',
          'Gentle surface cleaning for dashboard, console, and door cards',
          'Upholstery or leather cleaning and matte conditioning',
          'Interior glass cleaning and vent detailing',
        ],
        process: [
          'Inspection of stains, leather wear, and trim materials',
          'Dust extraction and controlled vacuuming',
          'Surface-safe cleaning and matte protection wipe',
          'Odor check and final cabin walkthrough',
        ],
        care: [
          'Wipe spills quickly with a damp clean microfiber cloth',
          'Use sunshades when parked outdoors to protect leather and dashboard plastics',
        ],
        locationLabel: 'Studio only (Hebbal 1st Stage)',
      },
    },
  },
  kn: {
    nav: {
      services: 'ಸೇವೆಗಳು',
      compare: 'ಹೋಲಿಕೆ',
      process: 'ಪ್ರಕ್ರಿಯೆ',
      faq: 'ಪ್ರಶ್ನೆಗಳು',
      contact: 'ಸಂಪರ್ಕ',
      cta: 'ಬುಕ್ ಮಾಡಿ',
      openMenu: 'ಮೆನು ತೆರೆಯಿರಿ',
      closeMenu: 'ಮೆನು ಮುಚ್ಚಿ',
    },
    hero: {
      kicker: 'ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತ, ಮೈಸೂರು · PPF ಮತ್ತು ಕಾರ್ ಡಿಟೇಲಿಂಗ್ ಸ್ಟುಡಿಯೋ',
      headlineLine1: 'ಕಾಣದ ರಕ್ಷಣೆ.',
      headlineLine2: 'ತಪ್ಪದ ಹೊಳಪು.',
      subline:
        'ಅಭಿಷೇಕ್ ಸರ್ಕಲ್, ಮೈಸೂರಿನಲ್ಲಿ ಪೇಂಟ್ ಪ್ರೊಟೆಕ್ಷನ್ ಫಿಲ್ಮ್, ಸೆರಾಮಿಕ್ ಮತ್ತು ಗ್ರ್ಯಾಫೀನ್ ಕೋಟಿಂಗ್, ಡೆಂಟಿಂಗ್-ಪೇಂಟಿಂಗ್ ಮತ್ತು ಇಂಟೀರಿಯರ್ ಡಿಟೇಲಿಂಗ್.',
      primaryCta: 'ಪರಿಶೀಲನೆ ಬುಕ್ ಮಾಡಿ',
      secondaryCta: 'WhatsApp ನಲ್ಲಿ ಕೇಳಿ',
      facts: [
        { label: 'PPF ಬಾಳಿಕೆ', value: '5 ರಿಂದ 10 ವರ್ಷಗಳು' },
        { label: 'ಗ್ರ್ಯಾಫೀನ್ ಕೋಟಿಂಗ್', value: '3 ರಿಂದ 6 ವರ್ಷಗಳು' },
        { label: 'ಸೆರಾಮಿಕ್ ಕೋಟಿಂಗ್', value: '2 ರಿಂದ 5 ವರ್ಷಗಳು' },
        { label: 'ಅಂತಿಮ ಬೆಲೆ', value: 'ಪರಿಶೀಲನೆಯ ನಂತರ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ' },
      ],
    },
    chapters: {
      intro: 'ಪರಿಚಯ',
      layers: 'ಪದರಗಳು',
      services: 'ಸೇವೆಗಳು',
      compare: 'ಹೋಲಿಕೆ',
      process: 'ಪ್ರಕ್ರಿಯೆ',
      faq: 'ಪ್ರಶ್ನೆಗಳು',
      contact: 'ಸಂಪರ್ಕ',
    },
    layersSection: {
      kicker: 'ರಕ್ಷಣಾ ವಿನ್ಯಾಸ',
      heading: 'ಪದರದಿಂದ ಪದರಕ್ಕೆ ರಕ್ಷಣೆ.',
      subheading:
        'ಹೆಬ್ಬಾಳ್ ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಪ್ರತಿ ಕಾರನ್ನು ಹೇಗೆ ಸಿದ್ಧಗೊಳಿಸಿ, ರಕ್ಷಿಸಿ, ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ಸ್ಕ್ರಾಲ್ ಮಾಡಿ ನೋಡಿ.',
      scrollCue: 'ಸ್ಟುಡಿಯೋ ಬಾಗಿಲು ತೆರೆಯಲು ಸ್ಕ್ರಾಲ್ ಮಾಡಿ.',
      beats: [
        {
          title: 'ಮೊದಲು ಸ್ವಚ್ಛ ತಯಾರಿ.',
          body: 'ಫಿಲ್ಮ್ ಅಥವಾ ಕೋಟಿಂಗ್ ಹಾಕುವ ಮುನ್ನ ನಿಯಂತ್ರಿತ ವಾಶ್ ಮತ್ತು ಪೇಂಟ್ ಪರಿಶೀಲನೆ ನಡೆಸಲಾಗುತ್ತದೆ.',
        },
        {
          title: 'ನಿಖರ ಫಿಲ್ಮ್ ಮತ್ತು ಕೋಟಿಂಗ್.',
          body: 'ಮೈಸೂರು ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಪ್ಯಾನಲ್ ಪರಿಶೀಲಿಸಿ PPF, ಸೆರಾಮಿಕ್ ಅಥವಾ ಗ್ರ್ಯಾಫೀನ್ ಆಯ್ಕೆ ಮಾಡಲಾಗುತ್ತದೆ.',
        },
        {
          title: 'ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ.',
          body: 'ನಿಯಂತ್ರಿತ ಕ್ಯೂರಿಂಗ್ ಮತ್ತು ಬೆಳಕಿನಲ್ಲಿ ಪ್ಯಾನಲ್ ಪರಿಶೀಲನೆಯ ನಂತರ ಕಾರನ್ನು ಹಸ್ತಾಂತರಿಸಲಾಗುತ್ತದೆ.',
        },
      ],
      cards: [
        { index: '01', title: 'ಪೇಂಟ್ ಪ್ರೊಟೆಕ್ಷನ್ ಫಿಲ್ಮ್' },
        { index: '02', title: 'ಸೆರಾಮಿಕ್ ಕೋಟಿಂಗ್' },
        { index: '03', title: 'ಸ್ಟುಡಿಯೋ ಕ್ಲೀನ್‌ರೂಮ್ ಬೇ' },
        { index: '04', title: 'ಗ್ರ್ಯಾಫೀನ್ ಕೋಟಿಂಗ್' },
        { index: '05', title: 'ನಿರ್ವಹಣಾ ಕಾಳಜಿ' },
      ],
    },
    servicesSection: {
      kicker: 'ಸ್ಟುಡಿಯೋ ಸೇವೆಗಳು',
      heading: 'ನಿಮ್ಮ ಕಾರಿನ ಬಣ್ಣಕ್ಕಾಗಿ ರೂಪಿಸಲಾದ ಕಾಳಜಿ.',
      subheading:
        'ಒಳಗೊಂಡಿರುವ ಕೆಲಸ, ತಯಾರಿ ಪ್ರಕ್ರಿಯೆ ಮತ್ತು ನಂತರದ ಕಾಳಜಿ ವಿವರಗಳನ್ನು ನೋಡಲು ಯಾವುದೇ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ. PPF ಮತ್ತು ಕೋಟಿಂಗ್ ಕೆಲಸಗಳನ್ನು ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಮಾತ್ರ ಮಾಡಲಾಗುತ್ತದೆ.',
      viewDetails: 'ವಿವರ ನೋಡಿ',
      studioOnly: 'ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಮಾತ್ರ',
      doorstepAvailable: 'ನಿರ್ವಹಣಾ ವಾಶ್‌ಗೆ ಮನೆಬಾಗಿಲ ಸೇವೆ ಲಭ್ಯ',
      durabilityPrefix: 'ಬಾಳಿಕೆ',
      priceLabel: 'ಪರಿಶೀಲನೆಯ ನಂತರ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ',
    },
    drawer: {
      backToServices: 'ಸೇವೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ',
      durability: 'ತಿಳಿಸಲಾದ ಬಾಳಿಕೆ',
      pricing: 'ಬೆಲೆ',
      duration: 'ಅವಧಿ',
      durationPending: 'ಪರಿಶೀಲನೆಯ ನಂತರ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ',
      location: 'ಸ್ಥಳ',
      includedHeading: 'ಏನೆಲ್ಲಾ ಒಳಗೊಂಡಿದೆ',
      processHeading: 'ಪ್ರಕ್ರಿಯೆಯ ಹಂತಗಳು',
      careHeading: 'ಕಾಳಜಿ ಸೂಚನೆಗಳು',
      bookCta: 'ಈ ಸೇವೆಗೆ ವಿಚಾರಿಸಿ',
      whatsappCta: 'WhatsApp ನಲ್ಲಿ ಕೇಳಿ',
      complianceHeading: 'ಕಾನೂನು ಸೂಚನೆ',
    },
    ppfComparison: {
      kicker: 'PPF ಮೊದಲು ಮತ್ತು ನಂತರ',
      heading: 'ಫಿನಿಶ್ ಹೋಲಿಸಲು ಗೇಟ್ ಎಳೆಯಿರಿ.',
      subheading:
        'ನಮ್ಮ ಮೈಸೂರು ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಲಭ್ಯವಿರುವ ವಿವಿಧ PPF ಆಯ್ಕೆಗಳನ್ನು ಆರಿಸಿ, ಒಂದೇ ಚಿತ್ರದಲ್ಲಿ ಬದಲಾವಣೆ ನೋಡಿ.',
      beforeLabel: 'PPF ಮೊದಲು',
      afterPrefix: 'ನಂತರ',
      dragHint: 'ಗೇಟ್ ಎಳೆಯಿರಿ ಅಥವಾ ಬಾಣದ ಕೀ ಬಳಸಿ',
      sliderAria: 'PPF ಮೊದಲು ಮತ್ತು ನಂತರ ಸ್ಲೈಡರ್',
      durabilityLabel: 'ತಿಳಿಸಲಾದ ಬಾಳಿಕೆ',
      pricingLabel: 'ಪರಿಶೀಲನೆಯ ನಂತರ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ',
      studioOnlyLabel: 'ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಮಾತ್ರ (ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತ)',
      illustrationNote:
        'ಇದು ದೃಶ್ಯ ಹೋಲಿಕೆಗಾಗಿ ಮಾದರಿ ಪೂರ್ವವೀಕ್ಷಣೆ. ಅಂತಿಮ ಫಿನಿಶ್ ಕಾರಿನ ಬಣ್ಣದ ಸ್ಥಿತಿ ಮತ್ತು ಆಯ್ಕೆಮಾಡಿದ ಫಿಲ್ಮ್ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ.',
      enquireBtn: 'ಈ PPF ಬಗ್ಗೆ ವಿಚಾರಿಸಿ',
      whatsappBtn: 'WhatsApp ನಲ್ಲಿ ಕೇಳಿ',
      finishes: {
        gloss: {
          tab: 'ಗ್ಲಾಸ್ ಕ್ಲಿಯರ್',
          title: 'ಗ್ಲಾಸ್ ಕ್ಲಿಯರ್ PPF',
          description:
            'ಕಲ್ಲಿನ ಏಟುಗಳು ಮತ್ತು ಸಣ್ಣ ಗೀರುಗಳಿಂದ ಫ್ಯಾಕ್ಟರಿ ಪೇಂಟ್ ರಕ್ಷಿಸಿ, ಆಳವಾದ ಹೊಳಪನ್ನು ಕಾಪಾಡುವ ಪಾರದರ್ಶಕ ಫಿಲ್ಮ್.',
          beforeNote: 'ಸಾಮಾನ್ಯ ತೆರೆದ ಪೇಂಟ್ ಮೇಲ್ಮೈ',
          afterNote: 'ಸ್ಪಷ್ಟ ಗ್ಲಾಸ್ PPF ಫಿನಿಶ್',
        },
        matte: {
          tab: 'ಮ್ಯಾಟ್ / ಸ್ಯಾಟಿನ್',
          title: 'ಮ್ಯಾಟ್ / ಸ್ಯಾಟಿನ್ PPF',
          description:
            'ರೀಪೇಂಟ್ ಮಾಡದೆಯೇ ಗ್ಲಾಸಿ ಪೇಂಟ್ ಅನ್ನು ನಯವಾದ ಸ್ಯಾಟಿನ್-ಮ್ಯಾಟ್ ಫಿನಿಶ್‌ಗೆ ಬದಲಾಯಿಸಿ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ.',
          beforeNote: 'ಮೂಲ ಗ್ಲಾಸಿ ಪೇಂಟ್',
          afterNote: 'ನಯವಾದ ಸ್ಯಾಟಿನ್-ಮ್ಯಾಟ್ ಫಿನಿಶ್',
        },
        'spray-on': {
          tab: 'ಸ್ಪ್ರೇ-ಆನ್ ಪೀಲಬಲ್',
          title: 'ಸ್ಪ್ರೇ-ಆನ್ ಪೀಲಬಲ್ PPF',
          description:
            'ಬಂಪರ್‌ಗಳು ಮತ್ತು ಸಂಕೀರ್ಣ ಆಕಾರಗಳ ಮೇಲೆ ಯಾವುದೇ ಅಂಚುಗಳಿಲ್ಲದೆ ಹೊಂದಿಕೊಳ್ಳುವ ಪೀಲಬಲ್ ರಕ್ಷಣೆ.',
          beforeNote: 'ರಕ್ಷಣೆಯಿಲ್ಲದ ಪ್ಯಾನಲ್',
          afterNote: 'ಅಂಚುಗಳಿಲ್ಲದ ಸ್ಪ್ರೇ-ಆನ್ ಫಿಲ್ಮ್',
        },
        'selected-panels': {
          tab: 'ಆಯ್ದ ಪ್ಯಾನಲ್‌ಗಳು',
          title: 'ಆಯ್ದ ಪ್ಯಾನಲ್ ರಕ್ಷಣೆ',
          description:
            'ಮುಂಭಾಗದ ಬಂಪರ್, ಬಾನೆಟ್ ಅಂಚು, ಫೆಂಡರ್, ಮಿರರ್ ಮತ್ತು ಹೆಡ್‌ಲೈಟ್‌ಗಳಿಗೆ ಕೇಂದ್ರೀಕೃತ ರಕ್ಷಣೆ.',
          beforeNote: 'ರಕ್ಷಣೆಯಿಲ್ಲದ ಮುಂಭಾಗದ ವಲಯ',
          afterNote: 'ಗುರುತಿಸಲಾದ ರಕ್ಷಣಾ ವಲಯ',
        },
      },
    },
    processSection: {
      kicker: 'ನಾವು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ',
      heading: 'ಏಳು ಎಚ್ಚರಿಕೆಯ ಹಂತಗಳು.',
      subheading:
        'ಪ್ರತಿ ರಕ್ಷಣಾ ಕೆಲಸವೂ ಹಸ್ತಾಂತರಿಸುವ ಮೊದಲು ನಮ್ಮ ಹೆಬ್ಬಾಳ್ ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಸ್ಪಷ್ಟವಾದ ಕ್ರಮವನ್ನು ಅನುಸರಿಸುತ್ತದೆ.',
      doorstepNoteTitle: 'ಮನೆಬಾಗಿಲ ಸೇವೆ ಮತ್ತು ಸ್ಟುಡಿಯೋ ಕೆಲಸ',
      doorstepNoteBody:
        'ನಿರ್ವಹಣಾ ವಾಶ್ ಮತ್ತು ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆಯಂತಹ ಆಯ್ದ ಕೆಲಸಗಳಿಗೆ ಮಾತ್ರ ಮನೆಬಾಗಿಲ ಸೇವೆ ಲಭ್ಯವಿರುತ್ತದೆ. PPF, ಸೆರಾಮಿಕ್, ಗ್ರ್ಯಾಫೀನ್ ಕೋಟಿಂಗ್ ಮತ್ತು ಪೇಂಟಿಂಗ್ ಕೆಲಸಗಳನ್ನು ನಮ್ಮ ಸ್ಟುಡಿಯೋದಲ್ಲಿಯೇ ಮಾಡಲಾಗುತ್ತದೆ.',
      stages: [
        {
          index: '01',
          title: 'ಸ್ವೀಕಾರ',
          description: 'ವಾಹನ ಚೆಕ್-ಇನ್ ಮತ್ತು ಪೇಂಟ್/ಪ್ಯಾನಲ್ ಸ್ಥಿತಿಯ ದಾಖಲಾತಿ.',
        },
        {
          index: '02',
          title: 'ಪರಿಶೀಲನೆ',
          description: 'ಬೆಳಕಿನಲ್ಲಿ ಗೀರುಗಳು, ಚಿಪ್ಸ್ ಮತ್ತು ಕ್ಲಿಯರ್-ಕೋಟ್ ಪರಿಶೀಲನೆ.',
        },
        {
          index: '03',
          title: 'ಪೇಂಟ್ ತಿದ್ದುಪಡಿ',
          description: 'ಶುದ್ಧೀಕರಣ ವಾಶ್, ಕ್ಲೇ ಟ್ರೀಟ್‌ಮೆಂಟ್ ಮತ್ತು ಅಗತ್ಯವಿರುವಷ್ಟು ಪಾಲಿಶಿಂಗ್.',
        },
        {
          index: '04',
          title: 'ಅಳವಡಿಕೆ',
          description: 'ಫಿಲ್ಮ್, ಕೋಟಿಂಗ್ ಅಥವಾ ಇಂಟೀರಿಯರ್ ಟ್ರೀಟ್‌ಮೆಂಟ್‌ಗಳ ನಿಖರ ಅಳವಡಿಕೆ.',
        },
        {
          index: '05',
          title: 'ಕ್ಯೂರಿಂಗ್',
          description: 'ಪದರಗಳು ಮತ್ತು ಅಂಚುಗಳು ಸರಿಯಾಗಿ ಹೊಂದಿಕೊಳ್ಳಲು ನಿಯಂತ್ರಿತ ಸಮಯ.',
        },
        {
          index: '06',
          title: 'ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ',
          description: 'ಬಿಡುಗಡೆ ಮಾಡುವ ಮೊದಲು ಸ್ಟುಡಿಯೋ ಬೆಳಕಿನಲ್ಲಿ ಪ್ಯಾನಲ್ ಪರಿಶೀಲನೆ.',
        },
        {
          index: '07',
          title: 'ಸಿದ್ಧವಾಗಿದೆ',
          description: 'ಮಾಲೀಕರೊಂದಿಗೆ ವಾಹನ ಪರಿಶೀಲನೆ ಮತ್ತು ನಂತರದ ಕಾಳಜಿ ಮಾರ್ಗದರ್ಶನ.',
        },
      ],
    },
    reviewsSection: {
      kicker: 'ಗ್ರಾಹಕರ ಅಭಿಪ್ರಾಯಗಳು',
      heading: 'ಮೈಸೂರಿನ ಕಾರು ಮಾಲೀಕರ ನಿಜವಾದ ವಿಮರ್ಶೆಗಳು.',
    },
    faqSection: {
      kicker: 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು',
      heading: 'ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಸ್ಪಷ್ಟ ಉತ್ತರಗಳು.',
      subheading:
        'ಬೆಲೆ, ಬಾಳಿಕೆ, ಸ್ಟುಡಿಯೋ-ಮಾತ್ರ ಸೇವೆಗಳು ಮತ್ತು ಆರೈಕೆಯ ಬಗ್ಗೆ ಮಾಹಿತಿ.',
      items: [
        {
          id: 'pricing',
          question: 'ಪರಿಶೀಲನೆಯ ನಂತರವೇ ಬೆಲೆಯನ್ನು ಏಕೆ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ?',
          answer:
            'ಪ್ರತಿ ಕಾರಿನ ಬಣ್ಣದ ಸ್ಥಿತಿ, ಪ್ಯಾನಲ್‌ಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ತಯಾರಿಯ ಅಗತ್ಯ ವಿಭಿನ್ನವಾಗಿರುತ್ತದೆ. ಕಾರನ್ನು ನೇರವಾಗಿ ನೋಡಿದಾಗ ಸರಿಯಾದ ಬೆಲೆಯನ್ನು ತಿಳಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ.',
        },
        {
          id: 'durability',
          question: 'PPF, ಗ್ರ್ಯಾಫೀನ್ ಮತ್ತು ಸೆರಾಮಿಕ್ ಬಾಳಿಕೆ ಎಷ್ಟು?',
          answer:
            'ಆಯ್ಕೆ ಮಾಡಿದ ಉತ್ಪನ್ನ ಮತ್ತು ಕಾಳಜಿಯನ್ನು ಆಧರಿಸಿ: PPF 5 ರಿಂದ 10 ವರ್ಷಗಳು, ಗ್ರ್ಯಾಫೀನ್ ಕೋಟಿಂಗ್ 3 ರಿಂದ 6 ವರ್ಷಗಳು, ಮತ್ತು ಸೆರಾಮಿಕ್ ಕೋಟಿಂಗ್ 2 ರಿಂದ 5 ವರ್ಷಗಳು.',
        },
        {
          id: 'doorstep',
          question: 'ಮೈಸೂರಿನಲ್ಲಿ ಮನೆಬಾಗಿಲ ಸೇವೆ ಲಭ್ಯವಿದೆಯೇ?',
          answer:
            'ನಿರ್ವಹಣಾ ವಾಶ್ ಮತ್ತು ಪರಿಶೀಲನೆಯಂತಹ ಆಯ್ದ ಕೆಲಸಗಳಿಗೆ ಮಾತ್ರ ಮನೆಬಾಗಿಲ ಸೇವೆ ನೀಡಲಾಗುತ್ತದೆ. PPF, ಸೆರಾಮಿಕ್, ಗ್ರ್ಯಾಫೀನ್ ಮತ್ತು ಪೇಂಟಿಂಗ್ ಕೆಲಸಗಳನ್ನು ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತದ ಸ್ಟುಡಿಯೋದಲ್ಲಿಯೇ ಮಾಡಲಾಗುತ್ತದೆ.',
        },
        {
          id: 'care',
          question: 'PPF ಅಥವಾ ಕೋಟಿಂಗ್ ನಂತರ ಕಾರನ್ನು ಹೇಗೆ ತೊಳೆಯಬೇಕು?',
          answer:
            'ಗಟ್ಟಿಯಾದ ಬ್ರಷ್‌ಗಳು ಮತ್ತು ತೀವ್ರವಾದ ಡಿಟರ್ಜೆಂಟ್‌ಗಳನ್ನು ತಪ್ಪಿಸಿ. pH-ನ್ಯೂಟ್ರಲ್ ಶ್ಯಾಂಪೂ ಮತ್ತು ಮೃದುವಾದ ಮೈಕ್ರೋಫೈಬರ್ ಬಟ್ಟೆಯನ್ನು ಬಳಸಿ.',
        },
      ],
    },
    contactSection: {
      kicker: 'ಭೇಟಿ ಮತ್ತು ಸಂಪರ್ಕ',
      heading: 'ಮೈಸೂರು ಸ್ಟುಡಿಯೋವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      subheading:
        'ನಿಮ್ಮ ಕಾರಿನ ಪರಿಶೀಲನೆಗಾಗಿ ಕರೆ ಮಾಡಿ, WhatsApp ಸಂದೇಶ ಕಳುಹಿಸಿ ಅಥವಾ ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತದ ಅಭಿಷೇಕ್ ಸರ್ಕಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
      studioNameLabel: 'ಸ್ಟುಡಿಯೋ',
      addressLabel: 'ವಿಳಾಸ',
      phoneLabel: 'ಕರೆ / WhatsApp',
      hoursLabel: 'ಸಮಯ',
      followLabel: 'ಅನುಸರಿಸಿ',
      callBtn: 'ಕರೆ +91 70906 06666',
      whatsappBtn: 'WhatsApp ಸ್ಟುಡಿಯೋ',
      directionsBtn: 'ದಾರಿ ನೋಡಿ',
      mapCardTitle: 'ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತ · ಅಭಿಷೇಕ್ ಸರ್ಕಲ್',
      mapCardSub: 'ಎಂ.ಜಿ. ಕೊಪ್ಪಳ, ಮೈಸೂರು 570016',
      formTitle: 'ತ್ವರಿತ ವಿಚಾರಣೆ',
      formSub: 'ನಿಮ್ಮ ಕಾರಿನ ವಿವರಗಳನ್ನು ತಿಳಿಸಿ; ಪರಿಶೀಲನೆ ಸಮಯವನ್ನು ದೃಢೀಕರಿಸಲು ನಾವು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.',
      nameLabel: 'ನಿಮ್ಮ ಹೆಸರು',
      namePlaceholder: 'ಉದಾ: ರೋಹನ್ ಗೌಡ',
      mobileLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      mobilePlaceholder: '10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      serviceLabel: 'ಬೇಕಾದ ಸೇವೆ',
      vehicleLabel: 'ಕಾರಿನ ಮಾಡೆಲ್ (ಐಚ್ಛಿಕ)',
      vehiclePlaceholder: 'ಉದಾ: Hyundai Creta, Honda City',
      visitModeLabel: 'ಆಯ್ಕೆ',
      visitModes: {
        studio: 'ಸ್ಟುಡಿಯೋ ಭೇಟಿ',
        callback: 'ಫೋನ್ ಕರೆ',
        doorstep: 'ಮನೆಬಾಗಿಲ ವಿನಂತಿ',
      },
      doorstepHint:
        'ನಿರ್ವಹಣಾ ವಾಶ್ ಮತ್ತು ಪರಿಶೀಲನೆಯಂತಹ ಆಯ್ದ ಕೆಲಸಗಳಿಗೆ ಮಾತ್ರ ಮನೆಬಾಗಿಲ ಸೇವೆ ಲಭ್ಯ.',
      consentPrefix: 'ಈ ವಿಚಾರಣೆಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ಕರೆ ಅಥವಾ WhatsApp ಮೂಲಕ Pure Ignition ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.',
      privacyLink: 'ಗೌಪ್ಯತಾ ಸೂಚನೆ',
      submitBtn: 'ಕರೆ ವಿನಂತಿಸಿ',
      submittedTitle: 'ವಿಚಾರಣೆ ದೃಢೀಕರಣಕ್ಕೆ ಸಿದ್ಧವಾಗಿದೆ',
      submittedBody:
        'ಧನ್ಯವಾದಗಳು. ತ್ವರಿತ ಉತ್ತರಕ್ಕಾಗಿ ಈ ವಿವರಗಳನ್ನು ನೇರವಾಗಿ WhatsApp ಮೂಲಕವೂ ಕಳುಹಿಸಬಹುದು.',
      continueWhatsAppBtn: 'WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ',
      sendAnotherBtn: 'ಮತ್ತೊಂದು ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
    },
    footer: {
      tagline: 'ಮೈಸೂರಿನಲ್ಲಿ PPF ಮತ್ತು ಕಾರ್ ಡಿಟೇಲಿಂಗ್ ಸ್ಟುಡಿಯೋ.',
      rights: '© 2026 Pure Ignition. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      privacy: 'ಗೌಪ್ಯತಾ ಸೂಚನೆ',
      replayIntro: 'ಪರಿಚಯ ಮತ್ತೆ ನೋಡಿ',
      languageLabel: 'ಭಾಷೆ',
    },
    floatingWhatsApp: {
      label: 'WhatsApp',
      ariaPrefix: 'WhatsApp ನಲ್ಲಿ ಕೇಳಿ:',
    },
    privacyDialog: {
      title: 'ಗೌಪ್ಯತಾ ಸೂಚನೆ',
      close: 'ಮುಚ್ಚಿ',
      paragraphs: [
        'Pure Ignition ನಿಮ್ಮ ಹೆಸರು, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ, ವಾಹನದ ವಿವರಗಳು ಮತ್ತು ಸೇವಾ ಆದ್ಯತೆಯನ್ನು ನಿಮ್ಮ ವಿಚಾರಣೆಗೆ ಉತ್ತರಿಸಲು ಮತ್ತು ಪರಿಶೀಲನೆಗಳನ್ನು ಏರ್ಪಡಿಸಲು ಮಾತ್ರ ಬಳಸುತ್ತದೆ.',
        'ನಿಮ್ಮ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ನಾವು ಯಾವುದೇ ಮೂರನೇ ವ್ಯಕ್ತಿ ಮಾರ್ಕೆಟರ್‌ಗಳಿಗೆ ಮಾರಾಟ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಹಂಚಿಕೊಳ್ಳುವುದಿಲ್ಲ.',
        'ನೀವು WhatsApp ನಲ್ಲಿ ಮುಂದುವರಿಯಲು ಆಯ್ಕೆ ಮಾಡಿದರೆ, +91 70906 06666 ಗೆ ಸಂದೇಶ ಕಳುಹಿಸಲು ನಿಮ್ಮ WhatsApp ಅಪ್ಲಿಕೇಶನ್ ನೇರವಾಗಿ ತೆರೆಯುತ್ತದೆ.',
      ],
    },
    services: {
      ppf: {
        title: 'ಪೇಂಟ್ ಪ್ರೊಟೆಕ್ಷನ್ ಫಿಲ್ಮ್ (PPF)',
        shortTitle: 'PPF',
        subtitle: 'ಪೂರ್ಣ ಬಾಡಿ · ಆಯ್ದ ಪ್ಯಾನಲ್‌ಗಳು · ಕಸ್ಟಮ್ · ಸ್ಪ್ರೇ-ಆನ್ ಪೀಲಬಲ್',
        summary:
          'ಕಲ್ಲಿನ ಏಟುಗಳು, ಸಣ್ಣ ಗೀರುಗಳು ಮತ್ತು ರಸ್ತೆಯ ಕಸಗಳಿಂದ ಫ್ಯಾಕ್ಟರಿ ಪೇಂಟ್ ರಕ್ಷಿಸಲು ಪಾರದರ್ಶಕ PPF ಮತ್ತು ಸ್ಪ್ರೇ-ಆನ್ ಪೀಲಬಲ್ ರಕ್ಷಣೆ.',
        included: [
          'ಅಳವಡಿಕೆಗೂ ಮುನ್ನ ಶುದ್ಧೀಕರಣ ವಾಶ್ ಮತ್ತು ಮೇಲ್ಮೈ ಪರಿಶೀಲನೆ',
          'ಪೂರ್ಣ ಬಾಡಿ, ಆಯ್ದ ಪ್ಯಾನಲ್‌ಗಳು, ಕಸ್ಟಮ್ ಅಥವಾ ಸ್ಪ್ರೇ-ಆನ್ ಪೀಲಬಲ್ ಆಯ್ಕೆ',
          'ಪ್ಯಾನಲ್ ವಿನ್ಯಾಸಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಅಂಚುಗಳ ಮಡಿಕೆ',
          'ಸ್ಟುಡಿಯೋ ಬೆಳಕಿನಲ್ಲಿ ಅಂತಿಮ ಪರಿಶೀಲನೆ',
        ],
        process: [
          'ಆಳವಾದ ವಾಶ್ ಮತ್ತು ಡಿಕಂಟಾಮಿನೇಶನ್',
          'ಅಳವಡಿಕೆಗೂ ಮುನ್ನ ಅಗತ್ಯವಿರುವ ಪೇಂಟ್ ತಿದ್ದುಪಡಿ',
          'ನಿಯಂತ್ರಿತ PPF ಅಳವಡಿಕೆ ಅಥವಾ ಸ್ಪ್ರೇ-ಆನ್ ಪೀಲಬಲ್ ಪ್ರಕ್ರಿಯೆ',
          'ಅಂಚುಗಳ ಹೊಂದಾಣಿಕೆ, ಕ್ಯೂರಿಂಗ್ ಮತ್ತು ಅಂತಿಮ ಬೆಳಕಿನ ಪರಿಶೀಲನೆ',
        ],
        care: [
          'ಪ್ರಾಥಮಿಕ ದಿನಗಳಲ್ಲಿ ಅಂಚುಗಳ ಮೇಲೆ ನೇರವಾಗಿ ಪ್ರೆಷರ್ ವಾಶ್ ಮಾಡಬೇಡಿ',
          'pH-ನ್ಯೂಟ್ರಲ್ ಶ್ಯಾಂಪೂ ಮತ್ತು ಮೃದು ಮೈಕ್ರೋಫೈಬರ್ ಬಳಸಿ',
          '5 ರಿಂದ 10 ವರ್ಷಗಳ ಬಾಳಿಕೆಯು ಆಯ್ಕೆ ಮಾಡಿದ ಉತ್ಪನ್ನ ಮತ್ತು ಕಾಳಜಿಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ',
        ],
        locationLabel: 'ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಮಾತ್ರ (ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತ)',
      },
      ceramic: {
        title: 'ಸೆರಾಮಿಕ್ ಕೋಟಿಂಗ್',
        shortTitle: 'ಸೆರಾಮಿಕ್',
        subtitle: 'ಹೊಳಪು ಹೆಚ್ಚಳ · ನೀರು ಜಾರುವ ರಕ್ಷಣೆ',
        summary:
          'ಮೈಸೂರಿನ ಹವಾಮಾನದಲ್ಲಿ ಆಳವಾದ ಹೊಳಪು, UV ರಕ್ಷಣೆ ಮತ್ತು ಸುಲಭ ತೊಳೆಯುವಿಕೆಗಾಗಿ ಕ್ಲಿಯರ್-ಕೋಟ್‌ಗೆ ಅಂಟಿಕೊಳ್ಳುವ SiO2 ಪದರ.',
        included: [
          'ಬಹು-ಹಂತದ ಡಿಕಂಟಾಮಿನೇಶನ್ ವಾಶ್ ಮತ್ತು ಕ್ಲೇ ತಯಾರಿ',
          'ಪರಿಶೀಲನೆಯ ಆಧಾರದ ಮೇಲೆ ಪಾಲಿಶಿಂಗ್',
          'ಬಣ್ಣದ ಮೇಲ್ಮೈ ಮೇಲೆ ಸೆರಾಮಿಕ್ ಕೋಟಿಂಗ್ ಅಳವಡಿಕೆ',
          'ನಿಯಂತ್ರಿತ ಕ್ಯೂರಿಂಗ್ ಮತ್ತು ಅಂತಿಮ ಪರಿಶೀಲನೆ',
        ],
        process: [
          'ಫೋಮ್ ವಾಶ್ ಮತ್ತು ರಾಸಾಯನಿಕ ಶುದ್ಧೀಕರಣ',
          'ಪೇಂಟ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಪಾಲಿಶಿಂಗ್',
          'ಪ್ಯಾನಲ್ ವೈಪ್ ಮತ್ತು ಸೆರಾಮಿಕ್ ಅಳವಡಿಕೆ',
          'ಒಳಾಂಗಣ ಕ್ಯೂರಿಂಗ್ ಮತ್ತು ಹಸ್ತಾಂತರ ಪರಿಶೀಲನೆ',
        ],
        care: [
          'ಹಸ್ತಾಂತರ ಸಮಯದಲ್ಲಿ ತಿಳಿಸಿದಂತೆ ಪ್ರಾಥಮಿಕ ಕ್ಯೂರಿಂಗ್ ಸಮಯದಲ್ಲಿ ಕಾರನ್ನು ಒಣದಾಗಿಡಿ',
          'pH-ನ್ಯೂಟ್ರಲ್ ಶ್ಯಾಂಪೂ ಮತ್ತು ಮೃದು ಬಟ್ಟೆ ಬಳಸಿ',
          '2 ರಿಂದ 5 ವರ್ಷಗಳ ಬಾಳಿಕೆಯು ಉತ್ಪನ್ನ ಮತ್ತು ನಿರ್ವಹಣೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ',
        ],
        locationLabel: 'ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಮಾತ್ರ (ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತ)',
      },
      graphene: {
        title: 'ಗ್ರ್ಯಾಫೀನ್ ಕೋಟಿಂಗ್',
        shortTitle: 'ಗ್ರ್ಯಾಫೀನ್',
        subtitle: 'ನೀರಿನ ಕಲೆಗಳ ತಡೆ · ಆಳವಾದ ಹೊಳಪು',
        summary:
          'ನೀರಿನ ಹನಿಗಳನ್ನು ತಕ್ಷಣ ಜಾರಿಸಲು, ನೀರಿನ ಕಲೆಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಮತ್ತು ಆಳವಾದ ನಯವಾದ ಹೊಳಪಿಗಾಗಿ ಗ್ರ್ಯಾಫೀನ್ ಕೋಟಿಂಗ್.',
        included: [
          'ಸಂಪೂರ್ಣ ಬಾಹ್ಯ ವಾಶ್ ಮತ್ತು ಮೇಲ್ಮೈ ತಯಾರಿ',
          'ಕೋಟಿಂಗ್‌ಗೂ ಮುನ್ನ ಪರಿಶೀಲನೆ ಆಧಾರಿತ ಪಾಲಿಶಿಂಗ್',
          'ಬಾಹ್ಯ ಪ್ಯಾನಲ್‌ಗಳ ಮೇಲೆ ಗ್ರ್ಯಾಫೀನ್ ಕೋಟಿಂಗ್ ಅಳವಡಿಕೆ',
          'ಸ್ಟುಡಿಯೋ ಕ್ಯೂರಿಂಗ್ ಮತ್ತು ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ',
        ],
        process: [
          'ಡಿಕಂಟಾಮಿನೇಶನ್ ವಾಶ್ ಮತ್ತು ಒಣಗಿಸುವಿಕೆ',
          'ಪಾಲಿಶಿಂಗ್ ಮತ್ತು ಪ್ಯಾನಲ್ ತಯಾರಿ',
          'ಸಮಾನ ಗ್ರ್ಯಾಫೀನ್ ಪದರ ಅಳವಡಿಕೆ',
          'ಕ್ಯೂರಿಂಗ್ ಮತ್ತು ಅಂತಿಮ ಪರಿಶೀಲನೆ',
        ],
        care: [
          'ಮಳೆಯ ನಂತರ ಮೈಕ್ರೋಫೈಬರ್ ಬಟ್ಟೆಯಿಂದ ನೀರಿನ ಹನಿಗಳನ್ನು ಮೃದುವಾಗಿ ಒರೆಸಿ',
          'ಗಡುಸಾದ ಬ್ರಷ್ ವಾಶ್‌ಗಳನ್ನು ತಪ್ಪಿಸಿ',
          '3 ರಿಂದ 6 ವರ್ಷಗಳ ಬಾಳಿಕೆಯು ಉತ್ಪನ್ನ ಮತ್ತು ಕಾಳಜಿಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ',
        ],
        locationLabel: 'ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಮಾತ್ರ (ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತ)',
      },
      'denting-painting': {
        title: 'ಡೆಂಟಿಂಗ್ ಮತ್ತು ಪೇಂಟಿಂಗ್',
        shortTitle: 'ಡೆಂಟಿಂಗ್ ಮತ್ತು ಪೇಂಟಿಂಗ್',
        subtitle: 'ಪ್ಯಾನಲ್ ದುರಸ್ತಿ · ಬಣ್ಣ ಹೊಂದಾಣಿಕೆ · ಕ್ಲಿಯರ್-ಕೋಟ್',
        summary:
          'ಸರಿಯಾದ ಆಕಾರ, ನಿಖರವಾದ ಬಣ್ಣ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಸಮಾನ ಹೊಳಪಿಗಾಗಿ ಪ್ಯಾನಲ್ ಡೆಂಟಿಂಗ್ ಮತ್ತು ಪೇಂಟಿಂಗ್.',
        included: [
          'ವಾಹನವನ್ನು ನೋಡಿದ ನಂತರ ಹಾನಿ ಪರಿಶೀಲನೆ ಮತ್ತು ಅಂದಾಜು',
          'ಪ್ಯಾನಲ್ ಆಕಾರ ಸರಿಪಡಿಸುವಿಕೆ ಮತ್ತು ಪ್ರೈಮರ್ ತಯಾರಿ',
          'ಬಣ್ಣ ಹೊಂದಾಣಿಕೆಯ ಪೇಂಟ್ ಮತ್ತು ಕ್ಲಿಯರ್-ಕೋಟ್',
          'ಪಾಲಿಶಿಂಗ್ ಮತ್ತು ಹೊಳಪು ಪರಿಶೀಲನೆ',
        ],
        process: [
          'ಬೆಳಕಿನಲ್ಲಿ ಪರಿಶೀಲನೆ ಮತ್ತು ಕೆಲಸದ ವಿವರ ದೃಢೀಕರಣ',
          'ಡೆಂಟಿಂಗ್, ಸ್ಯಾಂಡಿಂಗ್ ಮತ್ತು ಪ್ರೈಮರ್',
          'ಪೇಂಟ್ ಮತ್ತು ಕ್ಲಿಯರ್-ಕೋಟ್ ಅಳವಡಿಕೆ',
          'ಫಿನಿಶಿಂಗ್ ಮತ್ತು ಅಂತಿಮ ಪ್ಯಾನಲ್ ಪರಿಶೀಲನೆ',
        ],
        care: [
          'ಹೊಸ ಪೇಂಟ್ ಮೇಲೆ ವ್ಯಾಕ್ಸ್ ಅಥವಾ ಕೋಟಿಂಗ್ ಹಾಕುವ ಮೊದಲು ಸೂಚಿಸಿದ ಸಮಯ ಕಾಯಿರಿ',
          'ಮೃದುವಾಗಿ ತೊಳೆಯಿರಿ',
        ],
        locationLabel: 'ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಮಾತ್ರ (ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತ)',
      },
      'car-wash': {
        title: 'ಕಾರ್ ವಾಶ್',
        shortTitle: 'ಕಾರ್ ವಾಶ್',
        subtitle: 'ಸುರಕ್ಷಿತ ಸ್ಟುಡಿಯೋ ವಾಶ್ · ನಿರ್ವಹಣಾ ವಾಶ್',
        summary:
          'ಗೀರುಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಮತ್ತು PPF/ಕೋಟಿಂಗ್ ರಕ್ಷಿಸಲು ಮೃದುವಾದ ಮೈಕ್ರೋಫೈಬರ್ ಮತ್ತು ಸೌಮ್ಯ ಶ್ಯಾಂಪೂ ಬಳಸಿ ವಾಶ್.',
        included: [
          'ಪ್ರಿ-ರಿನ್ಸ್ ಮತ್ತು ಫೋಮ್ ವಾಶ್',
          'ಮೃದುವಾದ ಬಟ್ಟೆ ವಾಶ್ ಮತ್ತು ವೀಲ್ ಶುದ್ಧೀಕರಣ',
          'ನೀರಿನ ಕಲೆ ತಡೆಯಲು ಮೈಕ್ರೋಫೈಬರ್ ಡ್ರೈಯಿಂಗ್',
          'ಗಾಜು ಮತ್ತು ಟೈರ್ ಫಿನಿಶ್',
        ],
        process: [
          'ಧೂಳು ತೆಗೆಯಲು ರಿನ್ಸ್',
          'ಫೋಮ್ ಮತ್ತು ಮೃದು ವಾಶ್',
          'ವೀಲ್ ಮತ್ತು ಆರ್ಚ್ ಶುದ್ಧೀಕರಣ',
          'ಒಣಗಿಸುವಿಕೆ ಮತ್ತು ಅಂತಿಮ ಪರಿಶೀಲನೆ',
        ],
        care: [
          'ಹೊಳಪನ್ನು ಕಾಪಾಡಲು ನಿಯಮಿತ ಸುರಕ್ಷಿತ ವಾಶ್ ಮಾಡಿಸಿ',
          'ಆಯ್ದ ಪ್ರದೇಶಗಳಲ್ಲಿ ನಿರ್ವಹಣಾ ವಾಶ್‌ಗೆ ಮನೆಬಾಗಿಲ ಸೇವೆ ಲಭ್ಯವಿರಬಹುದು',
        ],
        locationLabel: 'ಸ್ಟುಡಿಯೋ ಅಥವಾ ಮನೆಬಾಗಿಲು (ಆಯ್ದ ನಿರ್ವಹಣಾ ವಾಶ್)',
      },
      'interior-detailing': {
        title: 'ಇಂಟೀರಿಯರ್ ಡಿಟೇಲಿಂಗ್',
        shortTitle: 'ಇಂಟೀರಿಯರ್',
        subtitle: 'ಕ್ಯಾಬಿನ್ ಆಳವಾದ ಶುದ್ಧೀಕರಣ · ಲೆದರ್ ಮತ್ತು ಸೀಟ್ ಕಾಳಜಿ',
        summary:
          'ಸೀಟ್‌ಗಳು, ಕಾರ್ಪೆಟ್‌ಗಳು, ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮತ್ತು ವೆಂಟ್‌ಗಳ ಆಳವಾದ ಶುದ್ಧೀಕರಣ ಮತ್ತು ಮ್ಯಾಟ್ ಫಿನಿಶ್.',
        included: [
          'ಸೀಟ್, ಮ್ಯಾಟ್ ಮತ್ತು ಮೂಲೆಗಳ ವ್ಯಾಕ್ಯೂಮಿಂಗ್',
          'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್, ಕನ್ಸೋಲ್ ಮತ್ತು ಡೋರ್ ಟ್ರಿಮ್ ಶುದ್ಧೀಕರಣ',
          'ಅಪ್‌ಹೋಲ್‌ಸ್ಟರಿ/ಲೆದರ್ ಶುದ್ಧೀಕರಣ ಮತ್ತು ಕಂಡೀಷನಿಂಗ್',
          'ಒಳಗಿನ ಗಾಜು ಮತ್ತು ವೆಂಟ್ ಶುದ್ಧೀಕರಣ',
        ],
        process: [
          'ಕಲೆ ಮತ್ತು ಟ್ರಿಮ್ ಪರಿಶೀಲನೆ',
          'ಧೂಳು ತೆಗೆಯುವಿಕೆ ಮತ್ತು ವ್ಯಾಕ್ಯೂಮಿಂಗ್',
          'ಸುರಕ್ಷಿತ ಮೇಲ್ಮೈ ಶುದ್ಧೀಕರಣ',
          'ಅಂತಿಮ ಕ್ಯಾಬಿನ್ ಪರಿಶೀಲನೆ',
        ],
        care: [
          'ದ್ರವ ಚೆಲ್ಲಿದಾಗ ತಕ್ಷಣ ಒದ್ದೆ ಮೈಕ್ರೋಫೈಬರ್ ಬಟ್ಟೆಯಿಂದ ಒರೆಸಿ',
          'ಬಿಸಿಲಿನಲ್ಲಿ ನಿಲ್ಲಿಸುವಾಗ ಸನ್‌ಶೇಡ್ ಬಳಸಿ',
        ],
        locationLabel: 'ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಮಾತ್ರ (ಹೆಬ್ಬಾಳ್ 1ನೇ ಹಂತ)',
      },
    },
  },
};
