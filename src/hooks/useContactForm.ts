"use client";

import { useState } from "react";
import type { ContactFormState } from "@/types/contact";

const INITIAL_STATE: ContactFormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  agreed: true,
};

export function useContactForm() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);

  const handleFieldChange = (
    field: keyof Omit<ContactFormState, "agreed">,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleAgreed = () => {
    setForm((prev) => ({ ...prev, agreed: !prev.agreed }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return {
    form,
    handleFieldChange,
    toggleAgreed,
    handleSubmit,
  };
}
