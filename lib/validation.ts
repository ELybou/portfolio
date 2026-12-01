export const contactLimits = {
  name: { min: 2, max: 80 },
  email: { min: 5, max: 160 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
} as const;

export type ContactField = keyof typeof contactLimits;
export type ContactValues = Record<ContactField, string>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readString(source: Record<string, unknown>, key: string): string {
  const value = source[key];
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeContactValues(input: unknown): ContactValues {
  const source =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {};

  return {
    name: readString(source, "name"),
    email: readString(source, "email"),
    subject: readString(source, "subject"),
    message: readString(source, "message"),
  };
}

export function validateContact(values: ContactValues): ContactField[] {
  const errors: ContactField[] = [];

  if (
    values.name.length < contactLimits.name.min ||
    values.name.length > contactLimits.name.max
  ) {
    errors.push("name");
  }

  if (
    values.email.length < contactLimits.email.min ||
    values.email.length > contactLimits.email.max ||
    !emailPattern.test(values.email)
  ) {
    errors.push("email");
  }

  if (
    values.subject.length < contactLimits.subject.min ||
    values.subject.length > contactLimits.subject.max
  ) {
    errors.push("subject");
  }

  if (
    values.message.length < contactLimits.message.min ||
    values.message.length > contactLimits.message.max
  ) {
    errors.push("message");
  }

  return errors;
}

export function isValidEmail(email: string): boolean {
  return emailPattern.test(email.trim());
}