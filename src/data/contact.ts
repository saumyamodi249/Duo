import type { ContactInfoItem, FormFieldConfig } from "@/types/contact";

export const CONTACT_HERO_CONTENT = {
  titleLine1: "Need advice?",
  titleLine2: "We are here",
  descriptionLine1: "Every love story is unique. Let DUO Alliances create the",
  descriptionLine2:
    "perfect, custom rings to represent yours. Contact us today.",
};

export const CONTACT_FORM_CONTENT = {
  heading: "Infos contact",
  subjectLabel: "Sujets",
  subjectPlaceholder: "Choisissez un sujet",
  messageLabel: "Message",
  messagePlaceholder: "Votre message...",
  privacyPrefix: "I agree to the",
  privacyLink: "privacy policy",
  submitLabel: "Send your message",
};

export const TEXT_FIELD_ROWS: FormFieldConfig[][] = [
  [
    { key: "firstName", label: "First Name", type: "text", placeholder: "Macke..." },
    {
      key: "lastName",
      label: "Last Name",
      type: "text",
      placeholder: "Benoit",
      placeholderClassName: "placeholder:text-burgundy-dark",
    },
  ],
  [
    { key: "email", label: "Email", type: "email", placeholder: "Name@email.com" },
    { key: "phone", label: "Phone", type: "tel", placeholder: "+32 475 89 23 14" },
  ],
];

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
