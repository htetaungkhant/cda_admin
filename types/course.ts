import { DrivingMode } from "./global";

export type CourseCategory = "intensive" | "bulk booking" | "standard";

export interface Course {
  id: string;
  name: string;
  category: CourseCategory;
  drivingMode: DrivingMode;
  descriptionList: string[];
  suitability?: string;
  duration?: string;
  timeInHours?: number;
  primaryPrice: number;
  secondaryPrice: number;
  experience?: string;
  cardColor?: "gold" | "silver" | "bronze" | "white";
  createdAt: string;
  updatedAt: string;
}
