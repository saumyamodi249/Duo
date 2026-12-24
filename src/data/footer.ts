import type { FooterColumn } from "@/types/common";

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Navigation",
    items: [
      "Home",
      "Our Collections",
      "About Us",
      "Store locator",
      "Contact",
      "Custom Design",
    ],
  },
  {
    title: "Social Media",
    items: ["Facebook", "Instagram", "TikTok", "Linkedin"],
  },
  {
    title: "Contact",
    items: [
      "Rue des Tongres 22\n1040 Ixelles",
      "+32 81 22 60 01",
      "info@yourcompany.com",
    ],
  },
];

export const FOOTER_ADDITIONAL_LINKS: FooterColumn = {
  title: "Additionnal links",
  items: ["Cookies Policy", "Terms & conditions", "Lorem ipsum dolor"],
};

export const FOOTER_LEGAL_LINKS = [
  "COOKIES POLICY",
  "TERMS AND CONDITIONS",
  "TERMS AND CONDITIONS",
];
