// Global type definitions used throughout the app

// Navigation types
export interface MenuItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
  children?: MenuItem[];
  isActive?: boolean;
  isDisabled?: boolean;
}

// Driving mode type
export type DrivingMode = "manual" | "automatic" | "both";
