export type TransportFormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  pickupSlot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormErrors = {
  fullName?: string;
  studentId?: string;
  email?: string;
  mobile?: string;
  route?: string;
  pickupSlot?: string;
  months?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
};

export type TouchedFields = {
  fullName?: boolean;
  studentId?: boolean;
  email?: boolean;
  mobile?: boolean;
  route?: boolean;
  pickupSlot?: boolean;
  months?: boolean;
  password?: boolean;
  confirmPassword?: boolean;
  terms?: boolean;
};

export const ROUTES = [
  "Uttara",
  "Mirpur",
  "Dhanmondi",
  "Banasree",
  "Mohammadpur",
];

export const PICKUP_SLOTS = ["7:00 AM", "8:30 AM", "10:00 AM"];

export const FEE_PER_MONTH = 2500;

export function validate(values: TransportFormValues): FormErrors {
  const e: FormErrors = {};

  // Full Name: required, letters and spaces only, at least 3 characters
  const name = values.fullName.trim();
  if (name.length < 3 || !/^[A-Za-z\s]+$/.test(name)) {
    e.fullName = "Enter your full name (letters only)";
  }

  // Student ID: format XX-XXXXX-X (digits only)
  const id = values.studentId.trim();
  if (!/^\d{2}-\d{5}-\d$/.test(id)) {
    e.studentId = "ID must look like 23-51234-1";
  }

  // AIUB Email: must end with @student.aiub.edu
  const email = values.email.trim();
  if (!/^[^\s@]+@student\.aiub\.edu$/i.test(email)) {
    e.email = "Use your AIUB student email";
  }

  // Mobile: 11 digits, starts with 013 to 019
  const mobile = values.mobile.trim();
  if (!/^01[3-9]\d{8}$/.test(mobile)) {
    e.mobile = "Enter a valid BD mobile number";
  }

  // Route: must choose one valid route
  if (!ROUTES.includes(values.route)) {
    e.route = "Select a route";
  }

  // Pickup Slot: must choose one valid slot
  if (!PICKUP_SLOTS.includes(values.pickupSlot)) {
    e.pickupSlot = "Choose a pickup slot";
  }

  // Months: whole number from 1 to 6
  const monthsNumber = Number(values.months);
  if (
    values.months.trim() === "" ||
    !Number.isInteger(monthsNumber) ||
    monthsNumber < 1 ||
    monthsNumber > 6
  ) {
    e.months = "Months must be 1 to 6";
  }

  // Password: 8+ characters, at least 1 uppercase letter and 1 digit
  const password = values.password;
  if (password.length < 8 || !/[A-Z]/.test(password) || !/\d/.test(password)) {
    e.password = "Weak password";
  }

  // Confirm Password: must match Password
  if (values.confirmPassword === "" || values.confirmPassword !== password) {
    e.confirmPassword = "Passwords do not match";
  }

  // Terms: checkbox must be ticked
  if (!values.terms) {
    e.terms = "You must accept the transport rules";
  }

  return e;
}

export type PasswordStrength = "none" | "weak" | "medium" | "strong";

export function getPasswordStrength(password: string): PasswordStrength {
  if (password.length === 0) {
    return "none";
  }

  const hasLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /\d/.test(password);

  if (hasLength && hasUpper && hasDigit) {
    return "strong";
  }

  if (hasLength || (password.length >= 6 && (hasUpper || hasDigit))) {
    return "medium";
  }

  return "weak";
}
