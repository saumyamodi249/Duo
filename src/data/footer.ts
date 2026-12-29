import type { FooterColumn } from "@/types/common";

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Navigation",
    items: [
      { label: "Home", href: "/", underline: true },
      { label: "Our Collections", href: "/ourcollection/collections", underline: true },
      { label: "About Us", href: "/about", underline: true },
      { label: "Store locator", href: "/location", underline: true },
      { label: "Contact", href: "/contact", underline: true },
      { label: "Custom Design", underline: true },
    ],
  },
  {
    title: "Social Media",
    items: [
      { label: "Facebook" },
      { label: "Instagram" },
      { label: "TikTok" },
      { label: "Linkedin" },
    ],
  },
  {
    title: "Contact",
    items: [
      { label: "Rue des Tongres 22\n1040 Ixelles", underline: true },
      { label: "+32 81 22 60 01", href: "tel:+3281226001", underline: true },
      {
        label: "info@yourcompany.com",
        href: "mailto:info@yourcompany.com",
        underline: true,
      },
    ],
  },
];

export const FOOTER_ADDITIONAL_LINKS: FooterColumn = {
  title: "Additionnal links",
  items: [
    { label: "Cookies Policy" },
    { label: "Terms & conditions" },
    { label: "Lorem ipsum dolor" },
  ],
};

export const FOOTER_LEGAL_LINKS = [
  "COOKIES POLICY",
  "TERMS AND CONDITIONS",
  "TERMS AND CONDITIONS",
];
