import { trainingAreas } from "./catalogue";
import type { ExerciseTarget } from "../types";

export const fourAreaFocus = "Chest, back, core, legs";
export const focusLabels = { chest: "Chest · 胸", back: "Back · 背", core: "Core · 核心", legs: "Legs · 腿" };

// Match a list of areas only. Never treat free text such as "avoid legs" as a request for legs.
export function rotationSize(target?: Pick<ExerciseTarget, "exercise_minutes" | "focus"> | null) {
  const minutes = target?.exercise_minutes;
  if (!minutes || !Number.isInteger(minutes) || minutes < 30 || minutes > 40) return 0;
  const words = (target?.focus ?? "").trim().toLowerCase().split(/(?:[\s,，、/+&]+|\band\b|及|和)+/);
  const aliases: Record<string, string> = { leg: "legs", 胸: "chest", 胸部: "chest", 背: "back", 背部: "back", 核心: "core", 腿: "legs", 腿部: "legs" };
  const areas = new Set(words.map(word => aliases[word] ?? word));
  if (areas.size !== 4 || !trainingAreas.every(area => areas.has(area))) return 0;
  return Math.ceil((minutes - 8) / 4);
}
