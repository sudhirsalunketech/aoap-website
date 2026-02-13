import { useAppSelector } from "@/store/hooks";
import {
  selectConfigFlag,
  selectConfigLoaded,
} from "@/store/features/configSlice";
import type { ConfigKeyValue } from "@/constants/configKeys";

/**
 * Hook to check if a feature flag is enabled
 *
 * Returns true by default (fail open) if config hasn't loaded yet
 *
 * @example
 * ```tsx
 * import { CONFIG_KEYS } from "@/constants/configKeys";
 *
 * function Header() {
 *   const showLoginButton = useConfigFlag(CONFIG_KEYS.SHOW_LOGIN_BUTTON);
 *
 *   return (
 *     <header>
 *       {showLoginButton && <LoginButton />}
 *     </header>
 *   );
 * }
 * ```
 */
export function useConfigFlag(key: ConfigKeyValue): boolean {
  const isLoaded = useAppSelector(selectConfigLoaded);
  const flagValue = useAppSelector((state) => selectConfigFlag(state, key));

  // If config hasn't loaded yet, default to false (fail closed)
  // to prevent UI elements from flashing before config arrives
  if (!isLoaded) {
    return false;
  }

  return flagValue;
}

/**
 * Hook to get config loading state
 *
 * Useful for showing loading indicators if needed
 */
export function useConfigLoaded(): boolean {
  return useAppSelector(selectConfigLoaded);
}
