import { servicesAr } from "./servicesAr";

// Content for every service page. Edit the text here and the pages update.
// Have the doctor review the wording before the site goes live.
export const services = [
  {
    slug: "dental-implants",
    title: "Dental Implants",
    image: "/images/services/dental-implants-service-box-jackson-family-dental.jpg",
    summary:
      "A permanent, natural-looking way to replace one or more missing teeth.",
    overview:
      "A dental implant is a small titanium post placed in the jawbone to act as an artificial tooth root. After it fuses with the bone, a custom crown is attached on top. The result looks, feels and works like a natural tooth, and it does not rely on the teeth next to it for support.",
    goodFor: [
      "You are missing one tooth, several teeth, or all of your teeth",
      "You want a replacement that does not slip or need removing",
      "You want to protect the jawbone from shrinking after tooth loss",
    ],
    benefits: [
      "Looks and feels like a natural tooth",
      "Strong enough for normal eating and speaking",
      "Helps preserve the jawbone and the shape of your face",
      "Neighbouring teeth stay untouched",
      "Can last many years with good care",
    ],
    steps: [
      { title: "Consultation and scan", text: "We examine your mouth, take X-rays or a 3D scan and check that you have enough bone for an implant." },
      { title: "Implant placement", text: "The implant is placed in the jaw under local anaesthesia, so you stay comfortable." },
      { title: "Healing", text: "Over the following months the implant fuses with the bone. We check your progress on the way." },
      { title: "Crown fitting", text: "A custom crown, matched to your other teeth, is attached to the implant." },
    ],
    faqs: [
      { q: "Does getting an implant hurt?", a: "The area is numbed during the procedure. Afterwards some patients have mild soreness or swelling for a few days, which is usually managed with simple pain relief." },
      { q: "How long does the whole process take?", a: "It depends on your case and on how long your bone needs to heal. Your dentist will give you a timeline after the first examination." },
      { q: "Am I suitable for an implant?", a: "Most healthy adults are. Gum disease, low bone volume, smoking and some medical conditions need to be assessed first, and there are options to prepare the area if needed." },
      { q: "How do I look after an implant?", a: "Brush and floss as you would for natural teeth and keep your regular check-ups." },
    ],
  },
  {
    slug: "crowns",
    title: "Crowns",
    image: "/images/services/dental-crown.jpg",
    summary:
      "A custom cap that restores the shape, strength and look of a damaged tooth.",
    overview:
      "A crown is a tooth-shaped cap that fits over a tooth that is cracked, heavily filled, weakened or worn. It protects what is left of the tooth and restores your bite. Crowns are made to match the colour and shape of your natural teeth.",
    goodFor: [
      "A tooth that is cracked, broken or badly worn",
      "A tooth with a large filling that needs more support",
      "A tooth after root canal treatment",
      "Covering a dental implant or improving the look of a discoloured tooth",
    ],
    benefits: [
      "Protects a weak tooth from breaking further",
      "Restores normal biting and chewing",
      "Natural-looking colour and shape",
      "Long-lasting with good oral hygiene",
    ],
    steps: [
      { title: "Examination", text: "We check the tooth and take X-rays to make sure a crown is the right treatment." },
      { title: "Preparing the tooth", text: "The tooth is gently reshaped under local anaesthesia, and an impression or digital scan is taken." },
      { title: "Temporary crown", text: "While your crown is being made, a temporary one protects the tooth." },
      { title: "Fitting", text: "The final crown is checked for colour, fit and bite, then permanently cemented." },
    ],
    faqs: [
      { q: "How long does a crown last?", a: "With good care, many crowns last for many years. Brushing, flossing and regular check-ups help them last longer." },
      { q: "Will it look like my other teeth?", a: "Yes. The crown is matched to the shade and shape of your surrounding teeth." },
      { q: "Is it painful?", a: "The tooth is numbed, so you should not feel pain during treatment. Some sensitivity afterwards is normal and usually settles quickly." },
    ],
  },
  {
    slug: "veneers",
    title: "Veneers",
    image: "/images/services/veneer_1 (1).jpg",
    summary:
      "Thin, custom shells that improve the colour, shape and alignment of your smile.",
    overview:
      "Veneers are thin shells, usually made of porcelain or composite, that are bonded to the front of your teeth. They can hide stains, chips, gaps and uneven shapes, giving you a brighter and more even smile.",
    goodFor: [
      "Teeth that are stained or discoloured and do not respond to whitening",
      "Chipped, worn or slightly misshapen teeth",
      "Small gaps between teeth",
      "Anyone who wants a smile makeover",
    ],
    benefits: [
      "Natural, bright appearance",
      "Needs little removal of tooth surface compared with crowns",
      "Resistant to staining",
      "Can change several teeth at once for an even result",
    ],
    steps: [
      { title: "Smile consultation", text: "We talk about what you want to change and check that veneers suit your teeth and gums." },
      { title: "Preparation", text: "A thin layer of enamel is removed from the front of the tooth, and an impression or scan is taken." },
      { title: "Design and making", text: "Your veneers are made to match the shade and shape you chose." },
      { title: "Bonding", text: "The veneers are checked, adjusted and bonded to your teeth." },
    ],
    faqs: [
      { q: "Are veneers permanent?", a: "A small amount of enamel is removed, so the treatment cannot be undone. Veneers last many years but may eventually need replacing." },
      { q: "Can I eat normally?", a: "Yes. It is best to avoid biting on very hard things like ice or pen caps." },
      { q: "How do I look after them?", a: "Brush, floss and see the dentist regularly. If you grind your teeth at night, ask us about a night guard." },
    ],
  },
  {
    slug: "laser-fillings",
    title: "Laser Fillings",
    image: "/images/services/IMG_2128.jpg",
    summary:
      "Gentle, precise treatment of cavities with less drilling and less discomfort.",
    overview:
      "Laser treatment removes decay from a tooth precisely, then the cavity is filled with a tooth-coloured material. For many patients it means less noise and vibration than a traditional drill, and a more comfortable visit.",
    goodFor: [
      "Small to medium cavities",
      "Patients who are nervous about the dental drill",
      "Children and anxious patients",
    ],
    benefits: [
      "More precise removal of decay, so more healthy tooth is kept",
      "Often more comfortable, sometimes with less need for anaesthesia",
      "Tooth-coloured fillings that blend in",
      "Less noise and vibration",
    ],
    steps: [
      { title: "Check-up", text: "We find and confirm the cavity with an examination and X-rays." },
      { title: "Cleaning the cavity", text: "The laser removes the decayed part of the tooth." },
      { title: "Filling", text: "The cavity is filled with a tooth-coloured material and shaped to fit your bite." },
      { title: "Final check", text: "We check your bite and polish the filling so it feels smooth." },
    ],
    faqs: [
      { q: "Is laser treatment suitable for every cavity?", a: "Not always. Some large cavities or old fillings still need traditional tools. Your dentist will tell you which is best for your tooth." },
      { q: "Will I need an injection?", a: "Sometimes not, but it depends on the tooth and the size of the cavity." },
      { q: "How long does a filling last?", a: "Many last for years. Good brushing, flossing and regular check-ups help." },
    ],
  },
  {
    slug: "root-canals",
    title: "Root Canals",
    image: "/images/services/pexels-karolina-grabowska-6627706.jpg",
    summary:
      "Treatment that relieves pain and saves a tooth with an infected or damaged nerve.",
    overview:
      "When the soft tissue inside a tooth (the pulp) becomes infected or inflamed, a root canal treatment cleans it out, disinfects the space and seals it. This removes the source of pain and lets you keep your natural tooth instead of having it extracted.",
    goodFor: [
      "Severe or lasting toothache",
      "Sensitivity to hot or cold that does not go away",
      "A swollen gum or a pimple-like bump near a tooth",
      "A deeply decayed or cracked tooth",
    ],
    benefits: [
      "Relieves the pain of an infected tooth",
      "Saves your natural tooth",
      "Prevents the infection from spreading",
      "Usually followed by a crown to protect the tooth",
    ],
    steps: [
      { title: "Diagnosis", text: "We examine the tooth and take an X-ray to see the extent of the infection." },
      { title: "Cleaning the canals", text: "Under local anaesthesia, the infected pulp is removed and the canals are cleaned and disinfected." },
      { title: "Sealing", text: "The canals are filled and sealed, and the tooth is temporarily restored." },
      { title: "Crown", text: "In most cases a crown is placed over the tooth to protect it." },
    ],
    faqs: [
      { q: "Is a root canal painful?", a: "The tooth is numbed, so the treatment itself should be comfortable. It usually relieves the pain you had before." },
      { q: "How many visits will I need?", a: "Often one or two, depending on the tooth and the infection." },
      { q: "What if I don't treat it?", a: "The infection can spread, cause swelling and abscesses, and in the end you may lose the tooth." },
    ],
  },
  {
    slug: "full-mouth-rehabilitation",
    title: "Full Mouth Rehab",
    image: "/images/services/pexels-cedric-fauntleroy-4270374.jpg",
    summary:
      "A complete plan to restore the health, function and look of your whole mouth.",
    overview:
      "Full mouth rehabilitation combines several treatments, such as implants, crowns, veneers, gum care and fillings, into one planned programme. It is for patients with many damaged, worn or missing teeth who want to restore comfortable chewing and a confident smile.",
    goodFor: [
      "Many worn, broken or decayed teeth",
      "Several missing teeth",
      "Bite problems or jaw discomfort related to tooth wear",
      "Patients who want one coordinated plan instead of treating teeth one by one",
    ],
    benefits: [
      "One plan that covers your whole mouth",
      "Better chewing, speaking and comfort",
      "A natural-looking, balanced smile",
      "Treats the cause of the problems, not only the symptoms",
    ],
    steps: [
      { title: "Full assessment", text: "We examine your teeth, gums and bite, and take X-rays and scans." },
      { title: "Treatment plan", text: "We explain your options, the order of treatment and the expected time, so you can decide with all the information." },
      { title: "Treatment", text: "Gum health comes first, then treatments like fillings, root canals, implants, crowns or veneers in a planned order." },
      { title: "Maintenance", text: "Regular check-ups and cleaning keep your results healthy for the long term." },
    ],
    faqs: [
      { q: "How long does it take?", a: "It depends on the treatments you need. After the assessment, your dentist will give you a clear timeline." },
      { q: "Can the treatment be done in stages?", a: "Yes. Many plans are split into phases to fit your schedule and budget." },
      { q: "How much does it cost?", a: "The cost depends on the treatments in your plan. After your consultation you will get a clear estimate." },
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

// Returns the service with its text in the chosen language ("en" or "ar").
export const localizeService = (service, locale) =>
  locale === "ar" && servicesAr[service.slug] ? { ...service, ...servicesAr[service.slug] } : service;

export const getServices = (locale) => services.map((s) => localizeService(s, locale));
