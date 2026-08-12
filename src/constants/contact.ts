import { SITE } from "@/constants/site";
import type { EnquiryField } from "@/types";

export const CONTACT_PAGE = {
  eyebrow: "Contact",
  heading: "Come in, or send a message.",
  details: {
    storeLabel: "Store",
    phoneLabel: "WhatsApp / Phone",
    emailLabel: "Email",
    socialLabel: "Social",
  },
  form: {
    heading: "Send an enquiry",
    messageLabel: "What do you need",
    messagePlaceholder: "e.g. Sherwani for wedding on 12 Dec",
    submitLabel: "Send enquiry",
    sentLabel: "Thank you, we will call you",
    /** Announced to screen readers once the enquiry is submitted. */
    sentMessage: "Thank you, we will call you back shortly.",
    note: SITE.hours,
  },
} as const;

export const ENQUIRY_FIELDS: readonly EnquiryField[] = [
  {
    name: "name",
    label: "Name",
    placeholder: "Your name",
    type: "text",
    autoComplete: "name",
    required: true,
  },
  {
    name: "phone",
    label: "Phone / WhatsApp",
    placeholder: "10 digit number",
    type: "tel",
    autoComplete: "tel",
    required: true,
  },
  {
    name: "email",
    label: "Email",
    placeholder: "optional",
    type: "email",
    autoComplete: "email",
    required: false,
  },
];
