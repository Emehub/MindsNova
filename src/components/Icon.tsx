import {
  Briefcase, Building2, DoorOpen, GraduationCap, HeartHandshake, Leaf, Monitor, Rocket, Sparkles, Store, Users, type LucideProps,
} from "lucide-react";
import type { IconName } from "@/lib/catalog";

const MAP = { Sparkles, Briefcase, Users, DoorOpen, Monitor, Building2, Store, HeartHandshake, Leaf, GraduationCap };

export function CategoryIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = MAP[name] ?? Rocket;
  return <C aria-hidden="true" {...props} />;
}
