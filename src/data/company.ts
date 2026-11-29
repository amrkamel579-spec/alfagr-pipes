import { CompanyInfo, NavigationItem } from "@/types";

export const companyInfo: CompanyInfo = {
  name: "Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies",
  nameAr: "شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة",
  tagline: "Excellence in Plastic Pipe Manufacturing U.P.V.C - H.D.P.E",
  taglineAr: "التميز في صناعة المواسير البلاستيك U.P.V.C - H.D.P.E",
  description: "Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies is a leading Egyptian manufacturer of high-quality U.P.V.C and H.D.P.E pipes for water supply, irrigation, drainage, and sewerage applications. With modern technology and decades of experience, we deliver products that meet the highest international standards.",
  descriptionAr: "شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة هي شركة مصرية رائدة في تصنيع مواسير U.P.V.C و H.D.P.E عالية الجودة لتطبيقات إمدادات المياه، الري، الصرف، والصرف الصحي. بتقنية حديثة وعقود من الخبرة، نقدم منتجات تلبي أعلى المعايير الدولية.",
  founded: 1995,
  employees: 200,
  capacity: "50,000 tons/year",
  capacityAr: "50,000 طن/سنة",
  headOffice: {
    street: "Almasria Center 3, Gate H",
    streetAr: "مركز مصرية 3، بوابة H",
    city: "10th of Ramadan City",
    cityAr: "مدينة العاشر من رمضان",
    country: "Egypt",
    countryAr: "مصر",
  },
  factory: {
    street: "First Industrial Zone, Segment C, Al Salehia Al Jadida",
    streetAr: "المنطقة الصناعية الأولى، قطعة C، الصالحية الجديدة",
    city: "Al Salehia Al Jadida",
    cityAr: "الصالحية الجديدة",
    country: "Egypt",
    countryAr: "مصر",
  },
  phones: [
    "+20 15 387620",
    "+20 15 378550",
    "+20 16 5538845",
    "+20 16 5538846",
  ],
  emails: ["info@AlfagrPipes.com"],
  social: [
    { platform: "Facebook", url: "https://www.facebook.com/AlFagrPipes", icon: "facebook" },
    { platform: "YouTube", url: "https://www.youtube.com/@AlFagrPipes", icon: "youtube" },
  ],
};

export const navigation: NavigationItem[] = [
  { label: "Home", labelAr: "الرئيسية", href: "/" },
  {
    label: "About Us",
    labelAr: "من نحن",
    href: "/catalogue",
    children: [
      { label: "Company Catalogue", labelAr: "كتالوج الشركة", href: "/catalogue" },
    ],
  },
  { label: "Factory", labelAr: "المصنع", href: "/factory" },
  { label: "Products", labelAr: "المنتجات", href: "/products" },
  { label: "Certificates", labelAr: "الشهادات", href: "/certificates" },
  { label: "Projects", labelAr: "المشاريع", href: "/projects" },
  { label: "News", labelAr: "الأخبار", href: "/news" },
  { label: "Contact Us", labelAr: "اتصل بنا", href: "/contact" },
];