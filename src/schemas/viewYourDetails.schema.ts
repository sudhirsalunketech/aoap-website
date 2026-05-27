import { ADDRESS_MAX_LENGTH, CITY_MAX_LENGTH } from "@/data/checkoutFormData";

const NAME_MAX_LENGTH = 40;

export const sanitizeNameInput = (value: string): string =>
  value
    .replace(/[^A-Za-z\s'-]/g, "")
    .replace(/\s{2,}/g, " ")
    .slice(0, NAME_MAX_LENGTH);

export const sanitizeAddressInput = (value: string): string =>
  value.replace(/[^A-Za-z0-9\s,.'#/\-]/g, "").slice(0, ADDRESS_MAX_LENGTH);

export const sanitizeStateInput = (value: string): string =>
  value.replace(/[^A-Za-z\s\-'.]/g, "").slice(0, CITY_MAX_LENGTH);

export const prioritizeSelectedOption = <T>(
  options: T[],
  selectedOption: T | null | undefined
): T[] => {
  if (!selectedOption || !options.includes(selectedOption)) {
    return options;
  }

  return [
    selectedOption,
    ...options.filter((option) => option !== selectedOption),
  ];
};
