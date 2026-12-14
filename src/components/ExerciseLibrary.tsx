"use client";

import { useState } from "react";
import { exercises, trainingAreas, type TrainingArea } from "@/lib/exercises/catalogue";
import { focusLabels } from "@/lib/exercises/rotationSettings";
import { configAllows, type EquipmentConfig } from "@/lib/equipmentConfig";
import { ExerciseSketch } from "./ExerciseSketch";

export function ExerciseLibrary({ equipment }: { equipment: EquipmentConfig }) {
  const [open, setOpen] = useState(false);
  const [area, setArea] = useState<TrainingArea | "other">("chest");
  const [selected, setSelected] = useState("");
  const available = exercises.filter(e => configAllows(e, equipment));
  const group = available.filter(e => (e.focus ?? "other") === area);
  const exercise = group.find(e => e.id === selected) ?? group[0];

  return (
    <div className="exercise-library">
      <button type="button" className="exercise-demo-toggle" aria-expanded={open}
        onClick={() => setOpen(!open)}>
        Browse {available.length} exercises · 瀏覽動作
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open && <>
        <div className="library-options">
          <div role="group" aria-label="Filter exercises / 篩選動作">
            {[...trainingAreas, "other" as const].map(value => (
              <button key={value} type="button" aria-pressed={value === area}
                onClick={() => { setArea(value); setSelected(""); }}>
                {value === "other" ? "Other · 其他" : focusLabels[value]}
              </button>
            ))}
          </div>
          <label>
            {group.length} with your equipment · 按已選器材篩選
            <select value={exercise.id} onChange={event => setSelected(event.target.value)}>
              {group.map(e => <option key={e.id} value={e.id}>{e.title_en} / {e.title_zh}</option>)}
            </select>
          </label>
          <small>Preview only. Your plan and timer stay unchanged. / 僅供預覽，不影響計劃及計時。</small>
        </div>
        <ExerciseSketch key={exercise.id} exercise={exercise} />
      </>}
    </div>
  );
}
