import { readEquipmentConfig, isStructuredEquipment, loadCaption, hasGeneratedLoad } from "@/lib/equipmentConfig";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getHongKongDate } from "@/lib/date";
import {
  generationResponseJsonSchema,
  generationResponseSchema,
  structuredPlanToMarkdown
} from "@/lib/planSchema";
import { bandEquipmentCompatible, missingKitFocus } from "@/lib/exercises/equipment";
import { EXERCISE_CATALOGUE_VERSION, getExercise } from "@/lib/exercises/catalogue";
import { buildRotation, rotationSchema } from "@/lib/exercises/rotation";
import { rotationSize } from "@/lib/exercises/rotationSettings";
import { buildPlanPrompt } from "@/lib/planPrompt";
import { createClient } from "@/lib/supabase/server";
import type {
  BodyStatus,
  DailyPlan,
  ExerciseInterval,
  ExerciseRecord,
  ExerciseTarget,
  PlanItem,
  WeightLog
} from "@/lib/types";

const generateSchema = z.object({
  feedback: z.string().max(2000).optional()
});

function getHistoryStart(todayHk: string) {
  const date = new Date(`${todayHk}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 27);
  return date.toISOString().slice(0, 10);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = generateSchema.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENROUTER_API_KEY is not configured." },
      { status: 503 }
    );
  }

  const todayHk = getHongKongDate();
  const model = process.env.OPENROUTER_MODEL || "openai/gpt-5.5";

  const [
    bodyResult,
    targetResult,
    weightsResult,
    recordsResult,
    currentPlanResult,
    historyPlansResult
  ] =
    await Promise.all([
      supabase.from("body_status").select("*").eq("user_id", user.id).maybeSingle(),
      supabase.from("exercise_targets").select("*").eq("user_id", user.id).maybeSingle(),
      supabase
        .from("weight_logs")
        .select("*")
        .eq("user_id", user.id)
        .order("logged_on", { ascending: false })
        .limit(20),
      supabase
        .from("exercise_records")
        .select("*")
        .eq("user_id", user.id)
        .gte("record_date", getHistoryStart(todayHk))
        .order("record_date", { ascending: false })
        .limit(60),
      supabase
        .from("daily_plans")
        .select("*")
        .eq("user_id", user.id)
        .eq("plan_date", todayHk)
        .eq("is_current", true)
        .maybeSingle(),
      supabase
        .from("daily_plans")
        .select("id,plan_date,revision,status,completion_percentage")
        .eq("user_id", user.id)
        .gte("plan_date", getHistoryStart(todayHk))
        .order("plan_date", { ascending: false })
        .order("revision", { ascending: false })
        .limit(60)
    ]);

  const bodyStatus = (bodyResult.data as BodyStatus | null) ?? null;
  const target = (targetResult.data as ExerciseTarget | null) ?? null;

  if (!bodyStatus || !target) {
    return NextResponse.json(
      { error: "Save body status and exercise target before generating a plan." },
      { status: 422 }
    );
  }

  const equipmentConfig = readEquipmentConfig(target.equipment);
  if (isStructuredEquipment(target.equipment) && !equipmentConfig) return NextResponse.json({error:"Equipment settings are invalid. Please save them again. / 器材設定無效，請重新儲存。",code:"invalid_equipment"},{status:422});

  const weightLogs = ((weightsResult.data as WeightLog[] | null) ?? []).reverse();
  const records = (recordsResult.data as ExerciseRecord[] | null) ?? [];
  const historyPlans = (historyPlansResult.data ?? []) as Array<
    Pick<DailyPlan, "id" | "plan_date" | "revision" | "status" | "completion_percentage">
  >;
  const historyPlanIds = historyPlans.map((plan) => plan.id);
  const historyItemsResult = historyPlanIds.length
    ? await supabase
        .from("plan_items")
        .select("*")
        .in("plan_id", historyPlanIds)
        .order("created_at", { ascending: false })
        .order("section_position", { ascending: true })
        .order("item_position", { ascending: true })
        .limit(120)
    : { data: [] };
  const byPlan = new Map(historyPlans.map((plan, index) => [plan.id, { ...plan, index }]));
  const historyItems = ((historyItemsResult.data ?? []) as PlanItem[]).sort((a, b) =>
    byPlan.get(a.plan_id)!.index - byPlan.get(b.plan_id)!.index ||
    a.section_position - b.section_position || a.item_position - b.item_position);
  const historyItemIds = historyItems.map((item) => item.id);
  const historyIntervalsResult = historyItemIds.length
    ? await supabase
        .from("exercise_intervals")
        .select("*")
        .in("plan_item_id", historyItemIds)
        .not("ended_at", "is", null)
    : { data: [] };
  const historyIntervals = (historyIntervalsResult.data ?? []) as ExerciseInterval[];
  const secondsByItem = historyIntervals.reduce<Record<string, number>>((totals, interval) => {
    totals[interval.plan_item_id] =
      (totals[interval.plan_item_id] ?? 0) + interval.duration_seconds;
    return totals;
  }, {});
  const historyDigest = {
    window_start: getHistoryStart(todayHk),
    through: todayHk,
    daily_records: records.map((record) => ({
      date: record.record_date,
      activity: record.activity_summary,
      duration_seconds: record.duration_seconds ?? record.duration_minutes * 60,
      completion_percentage: record.completion_percentage,
      status: record.status
    })),
    plan_outcomes: historyPlans.map((plan) => ({
      date: plan.plan_date,
      revision: plan.revision,
      status: plan.status,
      completion_percentage: plan.completion_percentage
    })),
    measured_items: historyItems.map((item) => ({
      date: byPlan.get(item.plan_id)?.plan_date,
      revision: byPlan.get(item.plan_id)?.revision,
      section: item.section_type,
      exercise_id: item.exercise_id,
      exercise_en: item.title_en,
      exercise_zh: item.title_zh,
      prescription: item.prescription,
      elapsed_seconds: secondsByItem[item.id] ?? 0,
      completed: Boolean(item.completed_at)
    }))
  };
  const currentPlan = (currentPlanResult.data as DailyPlan | null) ?? null;
  const previousPlan = currentPlan?.plan_json ?? currentPlan?.plan_markdown ?? null;
  const rotation = rotationSize(target) ? rotationSchema(target) : null;
  let responseSchema: object = generationResponseJsonSchema;
  if (rotation) {
    const jsonSchema = z.toJSONSchema(rotation);
    delete jsonSchema.$schema;
    responseSchema = jsonSchema;
  }
  const messages = buildPlanPrompt({
    bodyStatus,
    target,
    weightLogs,
    historyDigest,
    previousPlan,
    feedback: parsed.data.feedback,
    todayHk
  });

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
      "X-Title": "Fitness Genii"
    },
    body: JSON.stringify({
      model,
      messages,
      // Keep this payload to parameters advertised by the selected model.
      // require_parameters intentionally rejects providers that cannot honor them.
      provider: { require_parameters: true },
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "fitness_genii_daily_plan",
          strict: true,
          schema: responseSchema
        }
      }
    })
  });

  if (!response.ok) {
    const detail = await response.text();
    return NextResponse.json(
      { error: "OpenRouter request failed.", detail },
      { status: response.status }
    );
  }

  const completion = await response.json();
  const planContent = completion?.choices?.[0]?.message?.content;

  if (!planContent || typeof planContent !== "string") {
    return NextResponse.json(
      { error: "OpenRouter returned an empty plan." },
      { status: 502 }
    );
  }

  let parsedPlanJson: unknown;
  try {
    parsedPlanJson = JSON.parse(planContent);
  } catch {
    return NextResponse.json(
      { error: "OpenRouter returned invalid structured plan JSON." },
      { status: 502 }
    );
  }

  if (rotation) {
    const result = rotation.safeParse(parsedPlanJson);
    if (!result.success) {
      return NextResponse.json({ error: "Invalid exercise selections. / 動作選項無效。" }, { status: 502 });
    }
    if (result.data.status === "ready" && result.data.plan) {
      const plan = buildRotation(result.data.plan, target, historyItems);
      if (!plan) {
        return NextResponse.json({
          error: "Too few distinct options for all four areas with these settings. Your plan is unchanged. / 未有足夠合適動作涵蓋四個部位，原計劃不變。",
          code: "rotation_unavailable"
        }, {status: 422});
      }
      parsedPlanJson = { ...result.data, plan };
    }
  }
  const structuredPlanResult = generationResponseSchema.safeParse(parsedPlanJson);
  if (!structuredPlanResult.success) {
    return NextResponse.json(
      {
        error: "OpenRouter returned a plan that does not match the workout schema.",
        issues: structuredPlanResult.error.issues
      },
      { status: 502 }
    );
  }

  if (structuredPlanResult.data.status === "unavailable") {
    return NextResponse.json({ error: `${structuredPlanResult.data.reason_en} / ${structuredPlanResult.data.reason_zh}`, code: "exercise_library_unavailable" }, { status: 422 });
  }
  const structuredPlan = structuredPlanResult.data.plan;
  if (structuredPlan.sections.some((section) => section.items.some((item) =>
    !bandEquipmentCompatible(getExercise(item.exercise_id)!, target.equipment)
  ))) {
    return NextResponse.json({ error: "This plan requires a band setup that has not been confirmed. Check Band setup in your inputs. / 此計劃需要尚未確認的彈力帶裝配，請檢查輸入設定。", code: "band_setup_unconfirmed" }, { status: 422 });
  }
  const missingFocus = missingKitFocus(structuredPlan.sections.filter(section => section.section_type === "main_workout").flatMap(section => section.items.map(item => getExercise(item.exercise_id)!)), target.equipment);
  if (missingFocus.length) {
    return NextResponse.json({ error: "The primary-kit plan did not cover chest, back and core. The current plan is unchanged. / 主力器材計劃未涵蓋胸、背及核心；原計劃保持不變。", code: "kit_focus_missing", missing: missingFocus }, { status: 422 });
  }
  if (equipmentConfig) {
    const text = [structuredPlan.title_en,structuredPlan.title_zh,structuredPlan.completion_suggestion_en,structuredPlan.completion_suggestion_zh,...structuredPlan.sections.flatMap(section=>[section.title_en,section.title_zh,...section.items.map(item=>item.prescription)])].join(" ");
    if (hasGeneratedLoad(text)) return NextResponse.json({error:"Generated weight instructions conflict with controlled equipment inputs. Your current plan is unchanged. / 產生的重量指示不符合器材控制設定；原計劃不變。",code:"uncontrolled_load"},{status:422});
    for (const section of structuredPlan.sections) for (const item of section.items) {
      const caption=loadCaption(getExercise(item.exercise_id)!,equipmentConfig);
      if (caption) {
        const prescribed = `${item.prescription} · ${caption}`;
        if (prescribed.length > 240) return NextResponse.json({error:"The generated prescription is too long to include its equipment label. Please retry. / 指定訓練文字過長，無法加入器材標示，請重試。",code:"prescription_too_long"},{status:422});
        item.prescription = prescribed;
      }
    }
  }
  const planMarkdown = structuredPlanToMarkdown(structuredPlan);

  const { data: planId, error: upsertError } = await supabase.rpc(
    "create_structured_plan_revision",
    {
      p_target_id: target.id ?? null,
      p_plan_date: todayHk,
      p_plan_json: structuredPlan,
      p_plan_markdown: planMarkdown,
      p_feedback: parsed.data.feedback ?? "",
      p_model: model,
      p_prompt_inputs: {
        exercise_catalogue_version: EXERCISE_CATALOGUE_VERSION,
        bodyStatus,
        target,
        weightLogs,
        historyDigest,
        feedback: parsed.data.feedback ?? null
      }
    }
  );

  if (upsertError) {
    return NextResponse.json({ error: upsertError.message }, { status: 500 });
  }

  const [planResult, itemsResult] = await Promise.all([
    supabase.from("daily_plans").select("*").eq("id", planId).single(),
    supabase
      .from("plan_items")
      .select("*")
      .eq("plan_id", planId)
      .order("section_position", { ascending: true })
      .order("item_position", { ascending: true })
  ]);

  if (planResult.error || itemsResult.error) {
    return NextResponse.json(
      { error: planResult.error?.message ?? itemsResult.error?.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ plan: planResult.data, items: itemsResult.data, intervals: [] });
}
