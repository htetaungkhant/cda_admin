import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { CourseCategory } from "@/types/course";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function primaryPriceLabel(category: CourseCategory) {
  switch (category) {
    case "intensive":
      return "Price with test";
    case "bulk booking":
      return "Normal price";
    case "standard":
      return "Price (weekdays)";
    default:
      return "Primary Price";
  }
}

export function secondaryPriceLabel(category: CourseCategory) {
  switch (category) {
    case "intensive":
      return "Price without test";
    case "bulk booking":
      return "Price (save)";
    case "standard":
      return "Price (weekends & evenings)";
    default:
      return "Secondary Price";
  }
}
