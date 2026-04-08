// /data/checkoutFormConfig.ts
import { COUNTRIES } from "@/lib/constants/countryCode";
import { Country } from "country-state-city";

/**
 * Address-country dropdown should be global (full ISO dataset),
 * while `COUNTRIES` stays intentionally small for phone dial-code UX.
 */
const CHECKOUT_COUNTRY_OPTIONS = Country.getAllCountries()
  .map((c) => c.name)
  .filter((value, index, self) => self.indexOf(value) === index)
  .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));

export interface FormField {
  id: string;
  label: string;
  placeholder: string;
  required: boolean;
  type: "text" | "email" | "tel" | "date" | "select";
  colSpan?: 1 | 2 | 3; // Grid column span
  options?: string[]; // For select fields
}

export interface FormSection {
  title: string;
  fields: FormField[];
  gridCols: 2 | 3;
}

export const personalDetails: FormField[] = [
  {
    id: "firstName",
    label: "First Name",
    placeholder: "Enter First Name",
    required: true,
    type: "text",
  },
  {
    id: "lastName",
    label: "Last Name",
    placeholder: "Enter Last Name",
    required: true,
    type: "text",
  },
  {
    id: "dob",
    label: "Date of Birth",
    placeholder: "MM-DD-YYYY",
    required: true,
    type: "text",
  },
  {
    id: "countryCode",
    label: "Country Code",
    placeholder: "Code",
    required: true,
    type: "select",
    options: [],
  },
  {
    id: "phone",
    label: "Phone No.",
    placeholder: "00-000-0000",
    required: true,
    type: "tel",
  },
  {
    id: "email",
    label: "Email Address",
    placeholder: "Enter Email Address",
    required: true,
    type: "email",
  },
];

export const addressDetails: FormField[] = [
  {
    id: "address1",
    label: "Address Line 1",
    placeholder: "Enter Address Line 1",
    required: true,
    type: "text",
    colSpan: 3,
  },
  {
    id: "address2",
    label: "Address Line 2 (Optional)",
    placeholder: "Enter Address Line 2",
    required: false,
    type: "text",
    colSpan: 3,
  },
  {
    id: "country",
    label: "Country",
    placeholder: "Country",
    required: true,
    type: "select",
    options: CHECKOUT_COUNTRY_OPTIONS,
  },
  {
    id: "state",
    label: "State/Region",
    placeholder: "State",
    required: true,
    type: "select",
    options: [],
  },
  {
    id: "city",
    label: "City",
    placeholder: "City",
    required: true,
    type: "text",
  },
  {
    id: "zip",
    label: "Postal Code",
    placeholder: "ZIP*",
    required: true,
    type: "text",
  },
];
