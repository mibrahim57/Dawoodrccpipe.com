"use client";

import { useSyncExternalStore } from "react";
import { BUILD_YEAR } from "../data/site";
import { FOUNDED } from "../data/pipes";

/**
 * Static export bakes the build year into HTML. These hydrate with the build
 * value (no mismatch) and then switch to the visitor's current year, so the
 * site never goes stale between deploys.
 */
const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getBuildYear = () => BUILD_YEAR;

function useCurrentYear(): number {
  return useSyncExternalStore(subscribe, getYear, getBuildYear);
}

export function YearsSinceFounded() {
  return <>{useCurrentYear() - FOUNDED}</>;
}

export function CurrentYear() {
  return <>{useCurrentYear()}</>;
}
