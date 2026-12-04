// Shared by the contact form (client) and its server action.

export const budgetRanges = [
  "Under ₦2,000,000",
  "₦2,000,000 – ₦5,000,000",
  "₦5,000,000 – ₦15,000,000",
  "Over ₦15,000,000",
  "Not sure yet",
];

export const serviceTypes = [
  "Custom software development",
  "Mobile app development",
  "Web application development",
  "Backend & cloud engineering",
  "UI/UX design",
  "Technical consulting & product strategy",
  "Maintenance & support",
  "Something else",
];

export type InquiryField = "name" | "email" | "company" | "budget" | "service" | "message";

export type InquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<InquiryField, string>>;
  values?: Partial<Record<InquiryField, string>>;
};
