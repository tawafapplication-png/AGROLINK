import {
  Award, Clock, Globe2, Zap, FileCheck2, Microscope, Ship, Handshake, Leaf, ShieldCheck, Truck, Package,
  Sprout, Wheat, Factory, Users, Target, Star, BadgeCheck, Scale, Warehouse, FlaskConical, type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  Award, Clock, Globe2, Zap, FileCheck2, Microscope, Ship, Handshake, Leaf, ShieldCheck, Truck, Package,
  Sprout, Wheat, Factory, Users, Target, Star, BadgeCheck, Scale, Warehouse, FlaskConical,
};

export const ICON_NAMES = Object.keys(ICONS);

export function DynamicIcon({ name, className }: { name?: string; className?: string }) {
  const Icon = (name && ICONS[name]) || Star;
  return <Icon className={className} />;
}
