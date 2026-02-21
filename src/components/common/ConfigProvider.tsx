"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchConfig,
  selectConfigLoaded,
  selectConfigLoading,
} from "@/store/features/configSlice";

interface ConfigProviderProps {
  children: React.ReactNode;
}

/**
 * ConfigProvider - Fetches system config once on app mount and stores it in Redux.
 *
 * On subsequent navigations the config is already in the Redux store,
 * so no additional API call is made. A full browser reload will re-fetch.
 */
export function ConfigProvider({ children }: ConfigProviderProps) {
  const dispatch = useAppDispatch();
  const isLoaded = useAppSelector(selectConfigLoaded);
  const isLoading = useAppSelector(selectConfigLoading);

  useEffect(() => {
    if (!isLoaded && !isLoading) {
      dispatch(fetchConfig());
    }
  }, [dispatch, isLoaded, isLoading]);

  return <>{children}</>;
}

export default ConfigProvider;
