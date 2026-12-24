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
