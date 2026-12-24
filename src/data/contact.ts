import type { ContactInfoItem } from "@/types/contact";

export const CONTACT_INFO: ContactInfoItem[] = [
  {
    id: "address",
    label: "Rue du major Brück 16 - 1170 Bruxelles",
    icon: "/contact/location.svg",
  },
  {
    id: "phone",
    label: "02 / 660 58 48",
    icon: "/contact/phone.svg",
  },
  {
    id: "email",
    label: "info@airmusic.com",
    icon: "/contact/email.svg",
  },
];

export const CONTACT_SUBJECTS = [
  "Custom ring consultation",
  "Book an appointment",
  "Order inquiry",
  "Other",
];
