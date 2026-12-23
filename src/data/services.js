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
    slug: "veneers",
    title: "Cosmetic Veneers",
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
    slug: "dental-fillings-root-canals",
    title: "Fillings & Root Canals",
    image: "/images/services/pexels-karolina-grabowska-6627706.jpg",
    summary: "Repair cavities and save infected teeth with comfortable, tooth-coloured treatment.",
    overview:
      "A filling repairs a tooth damaged by decay and restores its shape. When decay or infection reaches the nerve inside the tooth, a root canal treatment cleans the inside of the tooth, seals it and protects it, so the tooth can often be kept instead of removed. Both are done under local anaesthesia so you stay comfortable.",
    goodFor: [
      "A cavity or a visible hole in a tooth",
      "A broken or chipped tooth",
      "Lasting tooth pain, or pain with hot and cold",
      "Swelling or a pimple on the gum near a tooth",
      "Cavities in children's baby teeth, treated gently",
    ],
    benefits: [
      "Stops decay from spreading",
      "Tooth-coloured materials that blend in with your teeth",
      "Relieves pain and saves the natural tooth",
      "Restores normal chewing",
    ],
    steps: [
      { title: "Examination and X-ray", text: "We find the problem and decide whether you need a filling or a root canal." },
      { title: "Numbing", text: "The area is numbed so the treatment is comfortable." },
      { title: "Cleaning", text: "Decay is removed. For a root canal, the infected nerve tissue is cleaned out and the canals are shaped." },
      { title: "Filling and sealing", text: "The tooth is filled and sealed. A tooth after a root canal often needs a crown for extra strength." },
    ],
    faqs: [
      { q: "Is a root canal painful?", a: "The tooth is numbed, so the treatment itself should be comfortable. It usually relieves the pain you had before." },
      { q: "How many visits will I need?", a: "A filling is usually one visit. A root canal often takes one or two, depending on the tooth and the infection." },
      { q: "What if I don't treat a cavity?", a: "It grows deeper, can reach the nerve, cause pain and infection, and in the end you may lose the tooth." },
    ],
  },
  {
    slug: "teeth-whitening",
    title: "Laser Teeth Whitening",
    image: "/images/services/JFD_invisalign-stock.jpg",
    summary: "A brighter smile in one visit, using safe laser-assisted whitening.",
    overview:
      "Laser teeth whitening lightens stains caused by coffee, tea, smoking and ageing. A whitening gel is applied to the teeth and activated with a special light, so your teeth become several shades lighter in a single visit.",
    goodFor: [
      "Teeth that have turned yellow or dull",
      "Stains from tea, coffee or smoking",
      "A brighter smile before a special event",
    ],
    benefits: [
      "Visible results in one visit",
      "Comfortable and non-surgical",
      "Safe when done by a dentist",
      "Boosts your confidence",
    ],
    steps: [
      { title: "Check-up and cleaning", text: "We make sure your teeth and gums are healthy and clean them first." },
      { title: "Protection", text: "Your gums and lips are protected before the gel is applied." },
      { title: "Whitening", text: "The gel is applied and activated with the light for a set time." },
      { title: "Aftercare", text: "We give you advice to keep your teeth bright for longer." },
    ],
    faqs: [
      { q: "Does whitening hurt?", a: "It is generally comfortable. Some people have mild sensitivity for a day or two afterwards." },
      { q: "How long do the results last?", a: "It depends on your habits. Limiting coffee, tea and smoking helps the result last longer." },
      { q: "Does it work on crowns or fillings?", a: "No. Whitening only lightens natural teeth, so we plan around any crowns or fillings you have." },
    ],
  },
  {
    slug: "scaling-polishing",
    title: "Scaling & Stain Removal",
    image: "/images/services/IMG_2128.jpg",
    summary: "A deep clean that removes tartar and stains and keeps your gums healthy.",
    overview:
      "Even with good brushing, tartar builds up on the teeth and along the gum line. Scaling removes it, and polishing removes surface stains and leaves your teeth smooth. It is the best way to prevent gum disease and bad breath.",
    goodFor: [
      "Bleeding or swollen gums",
      "Bad breath",
      "Yellow or brown stains on the teeth",
      "A regular check-up and clean every six months",
    ],
    benefits: [
      "Healthier gums",
      "Fresher breath",
      "Cleaner, brighter-looking teeth",
      "Helps prevent gum disease and tooth loss",
    ],
    steps: [
      { title: "Examination", text: "We check your teeth and gums and see how much tartar there is." },
      { title: "Scaling", text: "Tartar is removed gently from above and below the gum line." },
      { title: "Polishing", text: "Stains are polished away and the teeth are made smooth." },
      { title: "Advice", text: "We show you how to brush and floss to keep your teeth clean." },
    ],
    faqs: [
      { q: "Is scaling painful?", a: "It is usually comfortable. If your gums are sore or sensitive, tell us and we will adjust." },
      { q: "How often do I need it?", a: "Most people benefit from a clean every six months. Your dentist will advise you." },
      { q: "Will it damage my teeth?", a: "No. It removes tartar and stains and does not harm the enamel." },
    ],
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    image: "/images/services/pexels-cottonbro-6529107.jpg",
    summary: "Straighten your teeth and correct your bite with braces or clear aligners.",
    overview:
      "Orthodontic treatment moves crooked, crowded or gapped teeth into a better position and improves how the upper and lower teeth meet. It can be done with fixed braces or with clear aligners, depending on your case and your wishes.",
    goodFor: [
      "Crooked or crowded teeth",
      "Gaps between the teeth",
      "Overbite, underbite or crossbite",
      "Teens and adults who want a straighter smile",
    ],
    benefits: [
      "A straighter, more confident smile",
      "Teeth that are easier to keep clean",
      "A better bite and more comfortable chewing",
      "Options to suit different ages and needs",
    ],
    steps: [
      { title: "Consultation and records", text: "We examine your teeth, take X-rays and photos, and discuss your goals." },
      { title: "Treatment plan", text: "We explain the options, the expected time and the cost." },
      { title: "Braces or aligners", text: "Your braces or aligners are fitted and checked regularly." },
      { title: "Retention", text: "A retainer keeps your new smile in place after treatment." },
    ],
    faqs: [
      { q: "How long does treatment take?", a: "Usually from several months to a couple of years, depending on the case. Your dentist will give you an estimate." },
      { q: "Are clear aligners right for everyone?", a: "Not always. Some cases are better treated with braces. We will advise you after the examination." },
      { q: "Is it painful?", a: "You may feel soreness for a few days after each adjustment, which usually settles quickly." },
    ],
  },
  {
    slug: "prosthetics",
    title: "Fixed & Removable Prosthetics",
    image: "/images/services/full-mouth-rehab-before-and-after-jackson-family-dental.jpeg",
    summary: "Crowns, bridges and dentures that replace missing teeth and restore your bite.",
    overview:
      "Prosthetics replace or cover damaged and missing teeth. Fixed prosthetics, like crowns and bridges, are cemented in place. Removable prosthetics, like partial or full dentures, can be taken out for cleaning. We help you choose what suits your mouth and budget.",
    goodFor: [
      "One or more missing teeth",
      "A badly broken or worn tooth that needs covering",
      "Patients who cannot have implants",
      "Replacing old dentures or bridges",
    ],
    benefits: [
      "Restores chewing and clear speech",
      "Natural-looking colour and shape",
      "Fixed and removable options",
      "Supports the shape of your face",
    ],
    steps: [
      { title: "Examination and plan", text: "We check your teeth and gums and explain the options." },
      { title: "Impressions", text: "An impression or digital scan is taken to make your prosthesis." },
      { title: "Try-in", text: "We check the fit, colour and bite before the final version." },
      { title: "Fitting and care", text: "Your prosthesis is fitted, and we show you how to look after it." },
    ],
    faqs: [
      { q: "What is the difference between fixed and removable?", a: "Fixed prosthetics are cemented onto your teeth and stay in. Removable ones you take out to clean." },
      { q: "How long do they last?", a: "With good care they last many years. Regular check-ups help." },
      { q: "Will it feel strange at first?", a: "Most people need a short time to get used to it. We will adjust it if anything feels uncomfortable." },
    ],
  },
  {
    slug: "dental-surgery",
    title: "Dental Surgery",
    image: "/images/services/dental-crown.jpg",
    summary: "Safe, comfortable tooth removal and minor oral surgery.",
    overview:
      "Some teeth cannot be saved, or cause problems, such as wisdom teeth that are stuck or painful. Our dental surgery service covers simple and surgical tooth removal and other minor procedures, performed under local anaesthesia with clear aftercare advice.",
    goodFor: [
      "Impacted or painful wisdom teeth",
      "A tooth too damaged to repair",
      "Teeth that are in the way of orthodontic treatment",
      "Infections around a tooth",
    ],
    benefits: [
      "Relieves pain and infection",
      "Comfortable under local anaesthesia",
      "Clear instructions for fast healing",
      "Prepares the mouth for other treatment",
    ],
    steps: [
      { title: "Examination and X-ray", text: "We check the tooth and its roots and plan the safest approach." },
      { title: "Anaesthesia", text: "The area is numbed so you do not feel pain." },
      { title: "Procedure", text: "The tooth is removed carefully, with stitches if needed." },
      { title: "Aftercare", text: "You get clear instructions and a check to make sure you heal well." },
    ],
    faqs: [
      { q: "Will it hurt?", a: "You should not feel pain during the procedure. Some soreness afterwards is normal and is managed with simple pain relief." },
      { q: "How long is recovery?", a: "Most people feel better within a few days. Your dentist will explain what to expect." },
      { q: "Do I have to remove my wisdom teeth?", a: "Only if they are painful, infected or likely to cause problems. We will advise you after an X-ray." },
    ],
  },
  {
    slug: "dental-xray",
    title: "Dental X-ray",
    image: "/images/services/pexels-cedric-fauntleroy-4270374.jpg",
    summary: "On-site digital X-rays for accurate diagnosis, with no need to go elsewhere.",
    overview:
      "The clinic has its own X-ray machine, so we can see what is happening under the gum and inside the teeth during your visit. Digital X-rays give a clear picture quickly, with a low radiation dose, and help us plan your treatment correctly.",
    goodFor: [
      "Tooth pain with no visible cause",
      "Planning implants, root canals or orthodontics",
      "Checking wisdom teeth",
      "New patients who need a full examination",
    ],
    benefits: [
      "Quick results during the same visit",
      "Clear images for accurate diagnosis",
      "Low radiation dose",
      "No need to visit another centre",
    ],
    steps: [
      { title: "Preparation", text: "We explain the X-ray and protect you with a lead apron." },
      { title: "Imaging", text: "A short, painless scan is taken." },
      { title: "Review", text: "The dentist shows you the images on screen and explains what they mean." },
    ],
    faqs: [
      { q: "Is the X-ray safe?", a: "Modern digital dental X-rays use a very low dose, and we take them only when needed." },
      { q: "Does it hurt?", a: "No. It is quick and painless." },
      { q: "Is it safe during pregnancy?", a: "Please tell us if you are pregnant. We will avoid X-rays unless they are essential." },
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

// Returns the service with its text in the chosen language ("en" or "ar").
export const localizeService = (service, locale) =>
  locale === "ar" && servicesAr[service.slug] ? { ...service, ...servicesAr[service.slug] } : service;

export const getServices = (locale) => services.map((s) => localizeService(s, locale));

// The pictures already on the site, for the service editor's picture list.
export const serviceImages = [...new Set(services.map((s) => s.image))];
