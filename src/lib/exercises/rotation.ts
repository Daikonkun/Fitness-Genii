import { z } from "zod";
import { bandEquipmentCompatible, bandSetup, usesKit } from "./equipment";
import { canonicalCopy, exercises, getExercise, trainingAreas, type ExerciseDefinition } from "./catalogue";
import { rotationSize } from "./rotationSettings";
import type { ExerciseTarget, PlanItem, StructuredPlan } from "../types";

const warmIds = ["march-in-place", "step-jack", "arm-circle", "shoulder-roll", "standing-hip-hinge", "cat-cow"];
const coolIds = ["wall-calf-stretch", "seated-hamstring-stretch", "supported-quad-stretch", "cross-body-shoulder-stretch", "childs-pose", "knee-to-chest", "supine-chest-stretch"];
const perSide = new Set([
  "single-arm-floor-press", "supported-dumbbell-row", "handled-tube-side-bend", "handled-tube-suitcase-hold",
  "knee-side-plank", "single-leg-bridge", "split-squat", "supported-reverse-lunge",
  "wall-calf-stretch", "seated-hamstring-stretch", "supported-quad-stretch", "cross-body-shoulder-stretch", "knee-to-chest"
]);

// The coach vets each candidate and work interval. The app only rotates within that pool.
// A strict, compact response avoids generating many copies of the same movement text.
export function rotationSchema(target: ExerciseTarget) {
  const compatible = exercises.filter(e => bandEquipmentCompatible(e, target.equipment));
  const ids = (allowed: (exercise: ExerciseDefinition) => boolean) =>
    z.enum(compatible.filter(allowed).map(e => e.id));
  const plan = z.strictObject({
    warm_up: z.array(ids(e => warmIds.includes(e.id))).min(3).max(warmIds.length),
    main_workout: z.array(z.strictObject({
      exercise_id: ids(e => Boolean(e.focus)),
      work_seconds: z.literal([10, 15, 20, 25, 30])
    })).min(rotationSize(target)).max(20),
    cool_down: z.array(ids(e => coolIds.includes(e.id))).min(3).max(coolIds.length)
  });
  return z.strictObject({
    status: z.enum(["ready", "unavailable"]),
    reason_en: z.string(),
    reason_zh: z.string(),
    plan: plan.nullable()
  });
}

type Pool = NonNullable<z.infer<ReturnType<typeof rotationSchema>>["plan"]>;
type Recent = Pick<PlanItem, "plan_id" | "exercise_id" | "section_type">;

export function rotationInstructions(target: ExerciseTarget) {
  const availableCoolDowns = coolIds.filter(id => bandEquipmentCompatible(getExercise(id)!, target.equipment));
  return `Four-area rotation: ${target.exercise_minutes} minutes including breaks and transitions.
- Return a pool of suitable exercises, in order of preference. The app picks three warm-ups, ${rotationSize(target)} distinct main moves, and three cool-downs, rotating recent choices. All combinations must be suitable together. For explicit must-do moves, restrict the options for that area accordingly. Do not include any move contraindicated by the user's notes or feedback.
- warm_up: at least 3 distinct IDs from ${warmIds.join(", ")}. Each gets one or two easy 40-second intervals with 20 seconds to reset.
- main_workout: prefer 10–14 distinct choices where suitable, minimum ${rotationSize(target)}. Include all four focuses with alternatives for each if possible. Include kit options for chest, back and core when kit is primary. Each move has four intervals, alternating sides by interval for unilateral work. Choose work_seconds of 10, 15, 20, 25 or 30 per interval with the remaining time for rest and setup (45–60 seconds total per interval). Use short efforts for holds. The app supplies prescriptions and equipment labels.
- cool_down: at least 3 distinct IDs from ${availableCoolDowns.join(", ")}. Each gets two or four gentle 20-second intervals with 10 seconds to reset.
- If the format, equipment, injury, recovery needs or specific feedback make this unsuitable, return unavailable with a reason and plan=null. Never fill a quota with unsuitable moves.`;
}

const families = [
  ["wall-push-up", "kneeling-push-up", "standard-push-up", "hand-release-push-up"],
  ["dumbbell-floor-press", "single-arm-floor-press", "innstar-bar-floor-press"],
  ["handled-tube-seated-row", "handled-tube-seated-row-hold"],
  ["handled-tube-bent-over-row", "supported-dumbbell-row", "dumbbell-bent-over-row"],
  ["prone-w-raise", "prone-y-raise"],
  ["glute-bridge", "single-leg-bridge"],
  ["bodyweight-squat", "goblet-squat", "chair-sit-to-stand"],
  ["dumbbell-romanian-deadlift", "handled-tube-romanian-deadlift"],
  ["handled-tube-side-bend", "handled-tube-suitcase-hold"]
];

// Items arrive newest session first. Count revisions once per plan, not once per item.
export function buildRotation(pool: Pool, target: ExerciseTarget, recent: Recent[]): StructuredPlan | null {
  const count = rotationSize(target);
  if (!count) return null;
  const lastSeen = new Map<string, number>();
  const planIds = new Set<string>();
  const lastMain: string[] = [];
  let lastMainPlan: string | undefined;
  for (const item of recent) {
    if (!item.exercise_id) continue;
    planIds.add(item.plan_id);
    if (!lastSeen.has(item.exercise_id)) lastSeen.set(item.exercise_id, planIds.size);
    if (item.section_type !== "main_workout") continue;
    lastMainPlan ??= item.plan_id;
    if (item.plan_id === lastMainPlan) lastMain.push(item.exercise_id);
  }
  const freshness = (id: string) => lastSeen.get(id) ?? Infinity;
  const byFreshness = (a: string, b: string) => freshness(a) === freshness(b) ? 0 : freshness(b) - freshness(a);
  const options = new Map(pool.main_workout.map(item => [item.exercise_id, item.work_seconds]));
  const candidates = [...options.keys()].sort(byFreshness);
  const kit = bandSetup(target.equipment) === "innstar_primary";
  const areaOf = (id: string) => getExercise(id)?.focus;
  const recentCount = (area: string) => lastMain.filter(id => areaOf(id) === area).length;
  const order = [...trainingAreas].sort((a,b) => recentCount(a) - recentCount(b));
  const main: string[] = [];
  const repeatsPattern = (id: string) => Number(families.some(family =>
    family.includes(id) && main.some(move => family.includes(move))));
  for (const area of order) {
    const id = candidates.find(id => areaOf(id) === area && (!kit || area === "legs" || usesKit(getExercise(id)!)));
    if (!id) return null;
    main.push(id);
  }
  // Spread additional slots across areas. Never insert an unvetted substitution.
  while (main.length < count) {
    const remaining = candidates.filter(id => !main.includes(id));
    if (!remaining.length) return null;
    const occurrences = (id: string) => main.filter(other => areaOf(other) === areaOf(id)).length;
    remaining.sort((a,b) => occurrences(a) - occurrences(b)
      || repeatsPattern(a) - repeatsPattern(b)
      || recentCount(areaOf(a)!) - recentCount(areaOf(b)!) || byFreshness(a,b));
    main.push(remaining[0]);
  }
  function item(id: string, rounds: number, work: number, period: number) {
    const exercise = getExercise(id)!;
    const sides = perSide.has(id) ? " · alternate sets / 每組換邊" : "";
    const action = exercise.held ? "hold / 保持" : "move / 動作";
    return {
      exercise_id: id,
      ...canonicalCopy(exercise),
      prescription: `${rounds} × (${work}s ${action} + ${period - work}s rest / 休息)${sides}`,
      planned_seconds: rounds * period
    };
  }
  const selectThree = (ids: string[]) => [...new Set(ids)].sort(byFreshness).slice(0, 3);
  const warm = selectThree(pool.warm_up);
  const cool = selectThree(pool.cool_down);
  if (warm.length < 3 || cool.length < 3) return null;
  // Four minutes for each bookend. Each main block is four 45s or four 60s intervals.
  const shorterBlocks = count * 4 - (target.exercise_minutes - 8);
  return {
    title_en: "Chest, back, core and legs", title_zh: "胸、背、核心及腿部",
    sections: [
      {section_type:"warm_up", title_en:"Warm-up", title_zh:"熱身",
        items: warm.map((id, i) => item(id, i ? 1 : 2, 40, 60))},
      {section_type:"main_workout", title_en:"Main workout", title_zh:"主訓練",
        items: main.map((id, i) => item(id, 4, options.get(id)!, i < shorterBlocks ? 45 : 60))},
      {section_type:"cool_down", title_en:"Cool-down", title_zh:"緩和",
        items: cool.map((id, i) => item(id, i ? 2 : 4, 20, 30))}
    ],
    completion_suggestion_en: "Log the moves you completed and note how the intervals felt.",
    completion_suggestion_zh: "記錄已完成的動作及每組的感受。"
  };
}
