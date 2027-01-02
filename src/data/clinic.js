// Clinic details used by the footer and the contact page. Edit them here.
export const PHONE = "01032946286";
export const ADDRESS =
  "21 Museum Street, in front of Al Mahrousa Tourism, second floor, Tanta, Egypt";
export const ADDRESS_AR = "21 شارع المتحف، أمام المحروسة للسياحة، الدور الثاني، طنطا، مصر";
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

export const FACEBOOK_URL = "https://www.facebook.com/LuxuryDentalClinic.01";

// Google reviews shown on the home page. Each part stays hidden while it is empty.
// url / writeUrl: the links from the clinic's Google Business Profile. rating / count: copy them from Google.
export const GOOGLE_REVIEWS = {
  url: "https://search.google.com/local/reviews?placeid=ChIJ9a1BGunJ9xQRtdlLwtWZQEk",
  writeUrl: "https://search.google.com/local/writereview?placeid=ChIJ9a1BGunJ9xQRtdlLwtWZQEk",
  rating: 4.9,
  count: 142,
};
// Real patient reviews only, e.g. { name: "…", text: "…", stars: 5 }
export const PATIENT_REVIEWS = [
  { name: "Hisham El-gzar", stars: 5, text: "I traveled from Austria to Egypt for my dental treatment, and I couldn’t be happier with my decision. From the very first consultation to the final result, the entire experience was outstanding. The dentist was highly professional, attentive, and explained every step of the treatment clearly.\n\nThe clinic was modern, clean, and equipped with the latest technology. I felt comfortable and well cared for throughout my stay. The quality of the treatment exceeded my expectations, and the results are amazing.\n\nI highly recommend this dentist to anyone considering dental treatment in Egypt, especially international patients. Thank you for your excellent care and hospitality—I will definitely return if I ever need dental treatment again!" },
  { name: "Marwa Sabry", stars: 5, text: "Absolutely loved my experience at this dental clinic! 🦷✨ The place is very clean, organized, and hygienic. The staff are friendly and professional, and they really care about making you feel comfortable. The work is done with great attention to detail, and everything feels safe and well-maintained. Highly recommended! 🤍" },
  { name: "Esraa Youssef", stars: 5, text: "من غير أي مبالغة دكتور مصطفى من الناس اللي فعلًا تستاهل كل كلمة حلوة تتقال فيها ❤️\nدكتور شاطر جدًا فاهم شغله، دقيق وبيشتغل براحة واهتمام جدًا والأجمل من شطارته هو أسلوبه وذوقه في التعامل وحرصه إن المريض يكون فاهم ومطمن طول الوقت\nبجد أول مرة أحس إن زيارة دكتور الأسنان ممكن تكون مريحة ومن غير خوف 😂❤️\nنتيجة ممتازة ومعاملة راقية وضمير في الشغل 👌🏻\nكل الشكر والتقدير ليك يا دكتور مصطفى وربنا يوفقك ويباركلك يارب ويزيدك نجاح وتميز دايمًا ❤️🦷" },
  { name: "Suzan Gaballa", stars: 5, text: "أنا بشكر دكتور دكتور مصطفى جداً أولا علي حسن معاملته و رقي أخلاقه في كل كلمه بيقولها وهو بيتعامل مع المريض وثانيا علي شطارته في الشغل وحرصه علي مصلحة المريض أكثر من المريض نفسه وكفايه نظافة العيادة والاطمئنان من ناحية تعقيم الادوات وطبعا مقدرش انسي البنات القمرات❤️❤️ سواء اللي بتساعد الدكتور أو اللي بتقابل الحالات هما الاتنين ذوق جدا و محترمين وكفاية ابتسامتهم😍 و وشهم البشوش في التعامل\nواخيرا اتمني للدكتور مصطفي النجاح اكتر واكتر واسال الله له التوفيق والسداد في كل أموره وتسلم ايديه علي كل شغله اللي ما شاء الله بتعدي عليه سنين ويفضل الضرس زي ماهو لا حشو مره وقع ولا اي مشاكل الحمد لله" },
  { name: "Omar Adel", stars: 5, text: "شكراً جداً يا دكتور مصطفى\nو الاستازه مريم\nعلى تعبكم ومعاملتكم الجميلة واهتمامكم. الشغل في العيادة أكتر من رائع والتجربة كانت مريحة جداً.\nتسلم إيدكم بجد" },
  { name: "Hagar Reda", stars: 5, text: "تجربتي في عيادة د. مصطفى المصري كانت مريحة جداً\nأكتر حاجة عجبتني:\n- الدكتور بيطمن قبل ما يبدأ وبيشرح بالتفصيل\n- مفيش وجع ومفيش استعجال\n- العيادة معقمة ونضيفة\n- المتابعة بعد الجلسة دي لوحدها بتبين قد ايه بيهتموا بالمريض\nبالتوفيق ليكم دايماً 🌸" },
  { name: "Ema Ema", stars: 5, text: "صراحه العياده مجهزه عل اعلي مستوي من الخدمات ف طنطا والمكان نظيف جدا بالاضافه الا ان دكتور مصطفي المصري من امهر دكاتره الاسنان ف طنطا كلها و انصح اي حد بعيادة دكتور مصطفي المصري" },
  { name: "Aya Sabry", stars: 5, text: "افضل واشطر دكتور ماشاء الله\nكنت بتألم جدا من ضرسي والحمد لله بعد ربنا ثم الدكتور المعالجه الصح والوجع اللي بشتكي منه راح ارتاحت جدا الحمد لله\nربنا يجازيك خير يادكتور واشطر بسمه كداا كدا شكرا جدا" },
  { name: "Rahma Kerem", stars: 5, text: "من تجربتي مع دكتور مصطفي ربنا يباركله علي ذوقه وتعبه\nوصبره عليه انا وبناتي\nيستاهل كل خير والله\nومتشكرة جداااا جدااا مرة تانيه علي تعبك معايا وصبرك يا\nدكتور" },
  { name: "Malak Abdella", stars: 5, text: "Amazing experience! The dentist was gentle, knowledgeable, and explained every step. The clinic is clean, modern, and very welcoming. I’m very satisfied with the results" },
  { name: "Alaa Kreem", stars: 5, text: "اشطر وافضل دكتور من حيث شغله ممتاز جدا جدا واحسن عيادة من حيث التعقيم والنظافة فوق الممتاز وشكرا للتيم المحترم معامله و شغل محترم بجد احسن تعامل و احسن دكتور عن تجربه" },
];

// The owner doctor, shown first and larger on the home page and the doctors page.
// Matches any part of the doctor's name (English or Arabic). Set to "" to turn the feature off.
export const FEATURED_DOCTOR_NAMES = ["mostafa", "mustafa", "مصطفى"];
export const isFeaturedDoctor = (doctor) => {
  const name = `${doctor?.full_name || ""}`.toLowerCase();
  return FEATURED_DOCTOR_NAMES.some((n) => n && name.includes(n.toLowerCase()));
};
// { featured, others } — featured is the owner doctor or null when none matches.
export const splitDoctors = (doctors) => {
  const featured = doctors.find(isFeaturedDoctor) || null;
  return { featured, others: featured ? doctors.filter((d) => d.id !== featured.id) : doctors };
};
