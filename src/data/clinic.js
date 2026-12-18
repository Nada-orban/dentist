// Clinic details used by the footer and the contact page. Edit them here.
export const PHONE = "01032946286";
export const ADDRESS =
  "21 Museum Street, in front of Al Mahrousa Tourism, second floor, Tanta, Egypt";
export const ADDRESS_AR = "21 شارع المتحف، أمام المحروسة للسياحة، الدور الثاني، طنطا، مصر";
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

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
