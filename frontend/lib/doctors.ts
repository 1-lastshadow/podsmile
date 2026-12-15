export type DoctorPortrait = {
  src: string;
  nameEn: string;
  nameAr: string;
  titleEn: string;
  titleAr: string;
};

/** Clinician portraits for the dentists trust section */
export const DOCTORS: DoctorPortrait[] = [
  {
    src: "/images/doctors/dr-uae-clinician.webp",
    nameEn: "UAE Dental Clinician",
    nameAr: "أخصائية أسنان في الإمارات",
    titleEn: "Clinical practice",
    titleAr: "ممارسة سريرية",
  },
  {
    src: "/images/doctors/dr-alyssa-ricci.webp",
    nameEn: "Dr. Alyssa Ricci",
    nameAr: "د. أليسا ريتشي",
    titleEn: "Orthodontist",
    titleAr: "أخصائية تقويم أسنان",
  },
  {
    src: "/images/doctors/dr-kunal-patel.webp",
    nameEn: "Dr. Kunal Patel",
    nameAr: "د. كونال باتيل",
    titleEn: "Principal Dentist",
    titleAr: "طبيب أسنان رئيسي",
  },
  {
    src: "/images/doctors/dr-jon-benton.webp",
    nameEn: "Dr. Jon Benton",
    nameAr: "د. جون بينتون",
    titleEn: "Cosmetic Dentist",
    titleAr: "طبيب أسنان تجميلي",
  },
];
