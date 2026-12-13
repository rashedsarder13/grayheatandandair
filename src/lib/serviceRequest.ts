import { requestServiceOptions } from "./services";

export type ServiceRequest = {
  name: string;
  phone: string;
  email: string;
  service: string;
  propertyType: "residential" | "commercial" | "";
  address: string;
  preferredDate: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof ServiceRequest, string>>;

const limits: Record<keyof ServiceRequest, number> = {
  name: 100,
  phone: 30,
  email: 200,
  service: 60,
  propertyType: 20,
  address: 250,
  preferredDate: 20,
  message: 3000,
};

export function normalize(input: Record<string, unknown>): ServiceRequest {
  const get = (k: keyof ServiceRequest) =>
    typeof input[k] === "string" ? (input[k] as string).trim().slice(0, limits[k]) : "";
  const propertyType = get("propertyType");
  return {
    name: get("name"),
    phone: get("phone"),
    email: get("email"),
    service: get("service"),
    propertyType:
      propertyType === "residential" || propertyType === "commercial" ? propertyType : "",
    address: get("address"),
    preferredDate: get("preferredDate"),
    message: get("message"),
  };
}

export function validate(r: ServiceRequest): FieldErrors {
  const errors: FieldErrors = {};
  if (r.name.length < 2) errors.name = "Please enter your name.";
  if (r.phone.replace(/\D/g, "").length < 10) errors.phone = "Please enter a 10-digit phone number.";
  if (r.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email))
    errors.email = "Please enter a valid email address, or leave it blank.";
  if (!requestServiceOptions.some((o) => o.value === r.service))
    errors.service = "Please choose the service you need.";
  if (!r.propertyType) errors.propertyType = "Please choose residential or commercial.";
  if (r.address.length < 5) errors.address = "Please enter the service address.";
  if (r.preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(r.preferredDate))
    errors.preferredDate = "Please choose a valid date.";
  return errors;
}

export function serviceLabel(value: string) {
  return requestServiceOptions.find((o) => o.value === value)?.label ?? value;
}

function formatDate(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** Plain-text summary used for email, webhook and the text-message fallback. */
export function summarize(r: ServiceRequest) {
  return [
    `Service request — ${serviceLabel(r.service)}`,
    `Name: ${r.name}`,
    `Phone: ${r.phone}`,
    r.email && `Email: ${r.email}`,
    `Property: ${r.propertyType === "commercial" ? "Commercial" : "Residential"}`,
    `Address: ${r.address}`,
    r.preferredDate && `Preferred date: ${formatDate(r.preferredDate)}`,
    r.message && `Details: ${r.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}
