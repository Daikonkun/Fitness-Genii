"use client";

import { useEffect, useRef, useState } from "react";
import type { ExerciseDefinition } from "@/lib/exercises/catalogue";
import {
  interpolatePose,
  demoCue,
  stillFrames,
  sketches,
  type Pose,
  type Sketch
} from "@/lib/exercises/poses";

export function SketchFigure({
  pose,
  sketch,
  label
}: {
  pose: Pose;
  sketch: Sketch;
  label: string;
}) {
  const [head, shoulder, hip, fe, fw, ne, nw, fk, fa, nk, na] = pose;
  const line = (...points: number[][]) =>
    points.map((p) => p.join(",")).join(" ");
  const front = sketch.view === "Front" || sketch.prone;
  const low = sketch.poses.every(frame => frame[0][1] > 110);
  const spine = sketch.spineCurve
    ? `M${shoulder} Q143,${140 + 4 * (shoulder[1] - 138)} ${hip}`
    : `M${shoulder}L${hip}`;
  const pad = sketch.chestPad === "floor"
    ? [[79, 216], [124, 222]]
    : [[shoulder[0] - 16, shoulder[1] + 2], [shoulder[0] - 16, shoulder[1] + 32]];
  const barEnds = [[fw[0] - 25, fw[1]], [nw[0] + 25, nw[1]]];
  const connections = sketch.chestPad
    ? [[sketch.bar ? barEnds[0] : fw, pad[0]], [sketch.bar ? barEnds[1] : nw, pad[1]]]
    : sketch.tubeStraps ? (sketch.singleTube ? [[nw, na]] : [[fw, fa], [nw, na]]) : [];
  const limbs = [
    line([shoulder[0] - (front ? 10 : 0), shoulder[1]], fe, fw),
    line([hip[0] - (front ? 7 : 0), hip[1]], fk, fa),
    line([shoulder[0] + (front ? 10 : 0), shoulder[1]], ne, nw),
    line([hip[0] + (front ? 7 : 0), hip[1]], nk, na)
  ];
  const dumbbell = ([x, y]: number[], key: string) => (
    <g key={key} stroke="#255f53" strokeWidth="3" fill="#dcebe4">
      <path d={`M${x - 13},${y}h26`} />
      <rect x={x - 17} y={y - 8} width="7" height="16" rx="2" />
      <rect x={x + 10} y={y - 8} width="7" height="16" rx="2" />
    </g>
  );
  return (
    <svg
      viewBox={low ? "0 77 300 172" : "0 0 300 250"}
      role="img"
      aria-label={label}
      className="exercise-sketch"
    >
      {sketch.prone
        ? <rect x="53" y="15" width="194" height="222" rx="12" fill="#e8efe6" stroke="#c3d5c8" />
        : <path d="M20 229H280" stroke="#ccd9d0" strokeWidth="2" />}
      {sketch.prone && [3, 5].map(i => (
        <polyline key={i} points={line(sketch.poses[0][i], sketch.poses[0][i + 1])}
          stroke="#d9e2d8" strokeLinecap="round" strokeWidth="15" fill="none" />
      ))}
      {sketch.track?.map(i => (
        <path key={i} d={`M${sketch.poses[0][i]}L${sketch.poses[1][i]}`}
          stroke="#b85c38" strokeDasharray="2 5" strokeWidth="2" strokeLinecap="round" />
      ))}
      {sketch.prop === "wall" && (
        <path
          d="M254 24V229m0-190 15-15m-15 40 15-15m-15 40 15-15m-15 40 15-15m-15 40 15-15m-15 40 15-15m-15 40 15-15"
          stroke="#a7b9ae"
          strokeWidth="3"
        />
      )}
      {sketch.prop === "chair" && (
        <path
          d="M115 105V169H169M119 169V228M165 169V228"
          fill="none"
          stroke="#9d7c58"
          strokeWidth="7"
          strokeLinecap="round"
        />
      )}
      {sketch.prop === "support" && (
        <path
          d="M231 119V163H271M235 163V228M268 163V228"
          fill="none"
          stroke="#9d7c58"
          strokeWidth="7"
          strokeLinecap="round"
        />
      )}
      {sketch.band === "feet" && (
        <polyline
          points={line(fw, [fa[0], 227], [na[0], 227], nw)}
          fill="none"
          stroke="#c98338"
          strokeWidth="4"
        />
      )}
      {sketch.chestPad && <path data-chest-pad="true" d={`M${pad[0]}L${pad[1]}`} stroke="#324b49" strokeWidth="17" strokeLinecap="round" />}
      {/* Double strokes form outlined limbs rather than bare joint sticks. */}
      {limbs.slice(0, 2).map((points, i) => (
        <g key={i} strokeLinecap="round" strokeLinejoin="round">
          <polyline
            points={points}
            fill="none"
            stroke="#7a9188"
            strokeWidth="14"
          />
          <polyline
            points={points}
            fill="none"
            stroke="#e2e9e3"
            strokeWidth="9"
          />
        </g>
      ))}
      <path
        d={spine}
        stroke="#365a4e"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d={spine}
        stroke="#eef3e9"
        strokeWidth="25"
        strokeLinecap="round"
      />
      {limbs.slice(2).map((points, i) => (
        <g key={i} strokeLinecap="round" strokeLinejoin="round">
          <polyline
            points={points}
            fill="none"
            stroke="#365a4e"
            strokeWidth="14"
          />
          <polyline
            points={points}
            fill="none"
            stroke="#fafbf4"
            strokeWidth="9"
          />
        </g>
      ))}
      <path
        d={`M${shoulder.join(",")} L${head.join(",")}`}
        stroke="#365a4e"
        strokeWidth="9"
      />
      <circle
        cx={head[0]}
        cy={head[1]}
        r="14"
        fill="#fafbf4"
        stroke="#365a4e"
        strokeWidth="2.5"
      />
      {!sketch.prone && <path
        d={`M${head[0] + (sketch.facingLeft ? -8 : 6)} ${head[1] - 2}h2`}
        stroke="#365a4e"
        strokeWidth="2"
      />}
      {[fa, na].map(([x, y], i) => (
        <path
          key={i}
          d={
            sketch.prone
              ? `M${x} ${y}l${i ? 6 : -6} 8`
              : sketch.toeAnchor || (sketch.rearToe && i === 0)
              ? `M${x - 4} ${y + 3}L${x + 11} 223`
              : sketch.toeTap
              ? `M${x} ${y}l10 ${Math.max(-10, (y - 184) / 3)}`
              : `M${x + (sketch.facingLeft ? 4 : -4)} ${y + 3}h${sketch.facingLeft ? -15 : 15}`
          }
          stroke="#365a4e"
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      {sketch.band === "hands" && (
        <path
          d={`M${fw.join(",")} Q${(fw[0] + nw[0]) / 2},${(fw[1] + nw[1]) / 2 + 20} ${nw.join(",")}`}
          fill="none"
          stroke="#c98338"
          strokeWidth="4"
        />
      )}
      {connections.map(([hand, foot], index) => {
        // Separate tubes terminate at a handle ring and a secured foot strap.
        const dx = foot[0] - hand[0], dy = foot[1] - hand[1];
        const length = Math.max(1, Math.hypot(dx, dy));
        const ux = dx / length, uy = dy / length;
        const ring = sketch.bar ? hand : [hand[0] + ux * 16, hand[1] + uy * 16];
        const a = [hand[0] - uy * 10, hand[1] + ux * 10];
        const b = [hand[0] + uy * 10, hand[1] - ux * 10];
        return <g key={index} data-tube-strap={sketch.tubeStraps ? "true" : undefined} data-chest-tube={sketch.chestPad ? "true" : undefined} fill="none" strokeLinejoin="round">
          <path d={`M${ring}L${foot}`} stroke="#b76b35" strokeWidth="5" />
          <path d={`M${ring}L${foot}`} stroke="#f4c399" strokeWidth="2" strokeDasharray="3 5" />
          {sketch.tubeStraps && <ellipse cx={foot[0] + 3} cy={foot[1] + 2} rx="12" ry="6" stroke="#425b59" strokeWidth="4" />}
          {!sketch.bar && <path d={`M${a}L${ring}L${b}`} stroke="#425b59" strokeWidth="3" />}
          {!sketch.bar && <path d={`M${a}L${b}`} stroke="#253d3b" strokeWidth="6" strokeLinecap="round" />}
          <circle cx={ring[0]} cy={ring[1]} r="3" stroke="#425b59" strokeWidth="2" />
        </g>;
      })}
      {sketch.bar && <g data-kit-bar="true" stroke="#253d3b" fill="none">
        <path d={`M${barEnds[0]}L${barEnds[1]}`} strokeWidth="7" strokeLinecap="round" />
        {barEnds.map(([x, y], index) => <circle key={index} cx={x} cy={y} r="5" strokeWidth="2" />)}
      </g>}
      {sketch.weights === "both" && [dumbbell(fw, "far"), dumbbell(nw, "near")]}
      {sketch.weights === "near" && dumbbell(nw, "near")}
      {sketch.weights === "goblet" && (
        <g transform={`rotate(90 ${nw.join(" ")})`}>{dumbbell(nw, "goblet")}</g>
      )}
      {sketch.track?.map(i => (
        <circle key={i} cx={pose[i][0]} cy={pose[i][1]} r="4.5" fill="#b85c38" stroke="#fff" strokeWidth="1.5" />
      ))}
      {sketch.tapShoulder && [fw, nw].map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill={y < 160 ? "#b85c38" : "#365a4e"} stroke="white" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export function ExerciseSketch({ exercise }: { exercise: ExerciseDefinition }) {
  const sketch = sketches[exercise.id];
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [progress, setProgress] = useState(0);
  const elapsed = useRef(0);
  const duration = exercise.held ? 10000 : sketch?.alternating ? 8000 : 6000;
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => {
      setReduced(media.matches);
      setPlaying(!media.matches);
    };
    const visibility = () => setVisible(document.visibilityState === "visible");
    preference();
    visibility();
    media.addEventListener("change", preference);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  useEffect(() => {
    if (!playing || !visible || !sketch) return;
    let frame = 0;
    let last: number | undefined;
    const tick = (time: number) => {
      if (last !== undefined)
        elapsed.current += Math.min(time - last, 100) * speed;
      last = time;
      setProgress(elapsed.current / duration);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, visible, speed, sketch, duration]);
  if (!sketch)
    return (
      <div className="exercise-demo-instructions">
        <p>
          Sketch unavailable; follow these instructions. /
          示範暫未提供，請參閱以下說明。
        </p>
        <ol>
          {exercise.steps.map(([en, zh]) => (
            <li key={en}>
              <span>{en}</span>
              <span lang="zh-Hant">{zh}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  const cycle = progress % 1;
  const cue = demoCue(exercise.id, exercise.held, cycle);
  return (
    <div className="exercise-demo-layout">
      <div className="exercise-demo-visual">
        <span className="exercise-demo-eyebrow">
          {sketch.view} view ·{" "}
          {sketch.view === "Front"
            ? "正面"
            : sketch.view === "Overhead"
              ? "俯視"
            : sketch.view === "Side"
              ? "側面"
              : "斜側面"}
        </span>
        {reduced && !playing ? (
          <div className="exercise-static-poses">
            {stillFrames(sketch).map((frame, index) => {
              const caption = !index ? "Start · 起始" : demoCue(exercise.id, exercise.held, exercise.held ? 0 : (frame - 0.5) / sketch.poses.length);
              return <figure key={frame}>
                <SketchFigure pose={sketch.poses[frame]} sketch={sketch} label={`${exercise.title_en} · ${caption}`} />
                <figcaption>{caption}</figcaption>
              </figure>;
            })}
          </div>
        ) : (
          <>
            <SketchFigure
              pose={interpolatePose(sketch, progress, exercise.held)}
              sketch={sketch}
              label={`${exercise.title_en} demonstration / ${exercise.title_zh}示範`}
            />
            <p className="exercise-phase" aria-hidden="true">
              {cue}
            </p>
            {!reduced && <input type="range" className="demo-scrubber" min="0" max="999"
              aria-label="Demonstration position / 示範進度" aria-valuetext={cue}
              value={Math.floor(cycle * 1000)}
              onChange={event => {
                setPlaying(false);
                const fraction = Number(event.target.value) / 1000;
                elapsed.current = fraction * duration;
                setProgress(fraction);
              }} />}
          </>
        )}
        <div className="exercise-demo-controls">
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            aria-label={
              playing
                ? "Pause demonstration / 暫停示範"
                : "Play demonstration / 播放示範"
            }
          >
            {playing ? "Pause / 暫停" : "Play / 播放"}
          </button>
          <label>
            Demo speed / 示範速度{" "}
            <select
              value={speed}
              onChange={(event) => setSpeed(Number(event.target.value))}
            >
              <option value={1}>1×</option>
              <option value={0.5}>0.5×</option>
            </select>
          </label>
        </div>
        <small>
          Demonstration speed only; follow your workout prescription.
          <br />
          此為示範速度；訓練請依照指定次數及時間。
        </small>
      </div>
      <div className="exercise-demo-instructions">
        <h4>{exercise.title_en} / <span lang="zh-Hant">{exercise.title_zh}</span></h4>
        {sketch.tubeStraps && <p>{sketch.singleTube ? "Setup: one handle connected to the same-side foot strap." : "Setup: two handled tubes connected to their matching foot straps."}<br /><span lang="zh-Hant">{sketch.singleTube ? "裝配：一個手柄接同側腳套。" : "裝配：兩側手柄拉力管接各自腳套。"}</span></p>}
        {sketch.chestPad && <p>Setup: use the padded chest-expander assembly across the upper back{sketch.bar ? ", attached to both bar ends" : " with its handles"}.<br /><span lang="zh-Hant">裝配：胸推器背墊置於上背，{sketch.bar ? "兩側接橫桿端扣環" : "配兩側手柄"}。</span></p>}
        <ol>
          {exercise.steps.map(([en, zh]) => (
            <li key={en}>
              <span>{en}</span>
              <span lang="zh-Hant">{zh}</span>
            </li>
          ))}
        </ol>
        <p className="exercise-form-cue">
          <strong>Form cue / 動作要點</strong>
          <span>{exercise.cue[0]}</span>
          <span lang="zh-Hant">{exercise.cue[1]}</span>
        </p>
      </div>
    </div>
  );
}
