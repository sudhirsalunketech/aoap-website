import { Country, State } from "country-state-city";

export const DEFAULT_MAILING_COUNTRY = "United States";

function getIsoForCountryName(countryName: string): string | null {
  const name = countryName.trim();
  if (!name) return null;
  const match = Country.getAllCountries().find((c) => c.name === name);
  return match?.isoCode ?? null;
}

/**
 * State/region labels for the mailing-address dropdown, from the ISO dataset.
 * Returns `null` if the country is unknown or has no subdivisions in the library
 * (caller may fall back to free-text state).
 */
export function getRegionsForCountryName(countryName: string): string[] | null {
  const iso = getIsoForCountryName(countryName);
  if (!iso) return null;
  const states = State.getStatesOfCountry(iso);
  if (!states?.length) return null;
  const names = [...new Set(states.map((s) => s.name).filter(Boolean))];
  names.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  return names;
}

export function isStateValidForCountry(
  countryName: string,
  stateProvince: string
): boolean {
  const regions = getRegionsForCountryName(countryName);
  if (!regions || regions.length === 0) return true;
  const s = stateProvince.trim();
  return regions.includes(s);
}
