// lib/utils/getLucideIcon.ts
import * as Icons from "lucide-react";

export function getLucideIcon(iconName: string) {
  return Icons[iconName as keyof typeof Icons] || Icons.HelpCircle;
}
