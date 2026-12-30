export interface ContactInfoItem {
  id: string;
  label: string;
  icon: string;
}

export interface ContactFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  agreed: boolean;
}

export type TextFieldKey = Exclude<
  keyof ContactFormState,
  "agreed" | "subject" | "message"
>;

export interface FormFieldConfig {
  key: TextFieldKey;
  label: string;
  type: "text" | "email" | "tel";
  placeholder: string;
  placeholderClassName?: string;
}
