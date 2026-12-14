import type { StructuredPlanItem } from "../types";

export const EXERCISE_CATALOGUE_VERSION = 4;
export const trainingAreas = ["chest", "back", "core", "legs"] as const;
export type TrainingArea = typeof trainingAreas[number];
export type Equipment = "chair" | "wall" | "dumbbells" | "band" | "handled-tubes-foot-straps" | "padded-chest-expander" | "kit-bar";
export type ExerciseDefinition = {
  id: string;
  title_en: string;
  title_zh: string;
  equipment: Equipment[];
  steps: [string, string][];
  cue: [string, string];
  held: boolean;
  reference: string;
  focus?: TrainingArea;
};

// Main exercises only. Mobility work for an area does not satisfy strength coverage.
const byArea: Record<TrainingArea, string[]> = {
  chest: [
    "wall-push-up", "kneeling-push-up", "standard-push-up", "dumbbell-floor-press",
    "innstar-bar-floor-press", "innstar-standing-chest-press", "palm-press",
    "hand-release-push-up", "single-arm-floor-press"
  ],
  back: [
    "supported-dumbbell-row", "band-pull-apart", "handled-tube-bent-over-row",
    "handled-tube-seated-row", "prone-w-raise", "prone-y-raise", "prone-opposite-lift",
    "dumbbell-bent-over-row", "handled-tube-seated-row-hold"
  ],
  core: [
    "bird-dog", "dead-bug", "forearm-plank", "handled-tube-side-bend",
    "knee-side-plank", "tabletop-toe-tap", "plank-shoulder-tap", "handled-tube-suitcase-hold"
  ],
  legs: [
    "bodyweight-squat", "chair-sit-to-stand", "supported-reverse-lunge", "glute-bridge",
    "standing-calf-raise", "goblet-squat", "dumbbell-romanian-deadlift", "handled-tube-romanian-deadlift",
    "split-squat", "lateral-lunge", "single-leg-bridge", "wall-sit"
  ]
};

// Original concise instructions; references support editorial review, not copied media.
const ace = "https://www.acefitness.org/resources/everyone/exercise-library/";
const movementReferences: Record<string, string> = {
  "palm-press": "https://homepages.dsu.edu/mgeary/pass/PASS%20Student%20Books/Physical%20Education%20and%20Health/Personal%20Fitness/Personal%20Fitness.pdf#page=176",
  "hand-release-push-up": "https://www.masterclass.com/articles/hand-release-push-ups-guide",
  "single-arm-floor-press": "https://www.muscleandfitness.com/exercise/workouts/chest-exercises/one-arm-floor-press/",
  "prone-w-raise": `${ace}249/prone-scapular-shoulder-stabilization-series-i-y-t-w-o-formation/`,
  "prone-y-raise": `${ace}249/prone-scapular-shoulder-stabilization-series-i-y-t-w-o-formation/`,
  "prone-opposite-lift": `${ace}53/contralateral-limb-raises/`,
  "dumbbell-bent-over-row": "https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/bent-over-row/vid-20084680",
  "handled-tube-seated-row-hold": "https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/seated-row/vid-20084669",
  "knee-side-plank": `${ace}100/side-plank-modified/`,
  "tabletop-toe-tap": "https://www.worcsacute.nhs.uk/leaflets/lower-back-pain-a-self-management-guide/",
  "plank-shoulder-tap": "https://www.acefitness.org/resources/pros/expert-articles/5172/20-minute-at-home-bodyweight-circuit/",
  "handled-tube-suitcase-hold": "https://www.physioprint.org/en/exercise/suitcase-carry",
  "split-squat": "https://www.nhs.uk/live-well/exercise/knee-exercises-for-runners/",
  "lateral-lunge": "https://www.acefitness.org/resources/everyone/blog/6971/5-lunge-variations-for-leaner-legs/",
  "single-leg-bridge": "https://www.acefitness.org/resources/pros/expert-articles/5012/the-posterior-chain-workout/",
  "wall-sit": "https://www.nhs.uk/live-well/exercise/knee-exercises-for-runners/",
  "cat-cow": `${ace}15/cat-cow/`,
  "knee-to-chest": "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/back-pain/art-20546859",
  "supine-chest-stretch": "https://www.royalberkshire.nhs.uk/media/ofsb2xxw/stretches-for-patients-with-dysfunctional-breathing_mar26.pdf#page=1",
  "innstar-bar-floor-press": "https://innstarstore.com/products/innstar%C2%AE-bench-press",
  "innstar-standing-chest-press": "https://innstarstore.com/products/innstar%C2%AE-bench-press",
  "handled-tube-side-bend": "https://www.fab-ent.com/MEDIA/41_INSTRUCTIONS/CANDOBANDLOOP_MANUAL.PDF",
  "handled-tube-curl": "https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/biceps-curl/vid-20084666",
  "handled-tube-bent-over-row": "https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/bent-over-row/vid-20084668",
  "handled-tube-seated-row": "https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/seated-row/vid-20084669",
  "handled-tube-romanian-deadlift": "https://blog.ochsner.org/articles/what-is-resistance-training-with-bands/",
  "bird-dog": `${ace}14/bird-dog/`,
  "bodyweight-squat": `${ace}135/bodyweight-squat/`,
  "glute-bridge": "https://www.nasm.org/exercise-library/floor-bridge"
};
function move(
  id: string,
  en: string,
  zh: string,
  equipment: Equipment[],
  steps: [string, string][],
  cue: [string, string],
  held = false
): ExerciseDefinition {
  return {
    id,
    title_en: en,
    title_zh: zh,
    equipment,
    steps,
    cue,
    held,
    focus: trainingAreas.find(area => byArea[area].includes(id)),
    reference: movementReferences[id] ?? ace
  };
}
export const exercises: ExerciseDefinition[] = [
  move(
    "march-in-place",
    "March in place",
    "原地踏步",
    [],
    [
      ["Stand tall with feet under your hips.", "站直，雙腳置於髖部下方。"],
      [
        "Lift one knee and swing the opposite arm; alternate sides.",
        "抬起一膝，同時擺動另一側手臂；左右交替。"
      ],
      ["Place each foot down softly.", "每次輕輕落腳。"]
    ],
    ["Keep the knee lift comfortable.", "抬膝至舒適高度。"]
  ),
  move(
    "step-jack",
    "Step jack",
    "踏步開合",
    [],
    [
      ["Stand with feet together and arms down.", "雙腳併攏，雙臂垂下。"],
      [
        "Step one foot out while raising both arms.",
        "一腳向側踏出，同時舉起雙臂。"
      ],
      [
        "Step back and lower arms; alternate sides.",
        "收回腳並放下手臂；左右交替。"
      ]
    ],
    ["Step rather than jump.", "用踏步完成，毋須跳躍。"]
  ),
  move(
    "arm-circle",
    "Arm circles",
    "手臂繞圈",
    [],
    [
      ["Stand tall and extend your arms sideways.", "站直，雙臂向兩側伸展。"],
      ["Draw small controlled circles with your hands.", "雙手緩慢畫小圈。"],
      [
        "Reverse direction after the prescribed repetitions.",
        "完成指定次數後反方向繞圈。"
      ]
    ],
    ["Keep your shoulders away from your ears.", "肩膀遠離耳朵。"]
  ),
  move(
    "shoulder-roll",
    "Shoulder rolls",
    "肩膀繞圈",
    [],
    [
      ["Stand relaxed with arms at your sides.", "放鬆站立，雙臂垂於身側。"],
      [
        "Lift shoulders, roll them back, then lower them.",
        "提肩、向後繞，再放下。"
      ],
      ["Return to a relaxed position and repeat.", "回到放鬆位置並重複。"]
    ],
    ["Use a small, unforced circle.", "小幅度繞圈，不要勉強。"]
  ),
  move(
    "standing-hip-hinge",
    "Standing hip hinge",
    "站姿髖部折疊",
    [],
    [
      [
        "Stand with soft knees and feet hip-width apart.",
        "雙腳與髖同寬，膝蓋微彎。"
      ],
      [
        "Send your hips back as your torso tips forward.",
        "臀部向後推，軀幹隨之向前傾。"
      ],
      ["Drive through your feet to stand tall.", "腳掌穩定踩地，回復站姿。"]
    ],
    ["Keep your back long; move at the hips.", "背部保持延伸，以髖部帶動。"]
  ),
  move(
    "bodyweight-squat",
    "Bodyweight squat",
    "徒手深蹲",
    [],
    [
      ["Stand with feet about shoulder-width apart.", "雙腳約與肩同寬。"],
      [
        "Bend hips and knees, sitting down between your feet.",
        "屈髖屈膝，臀部往雙腳之間下降。"
      ],
      ["Push through your feet to stand.", "腳掌踩地，起身站直。"]
    ],
    [
      "Keep heels grounded and knees following toes.",
      "腳跟貼地，膝蓋順着腳尖方向。"
    ]
  ),
  move(
    "chair-sit-to-stand",
    "Chair sit-to-stand",
    "椅子坐站",
    ["chair"],
    [
      [
        "Sit near the front of a stable chair, feet flat.",
        "坐在穩固椅子的前緣，雙腳平放地上。"
      ],
      [
        "Lean forward slightly and press through your feet to stand.",
        "身體略向前傾，雙腳踩地起身。"
      ],
      ["Reach hips back and sit down slowly.", "臀部向後移，慢慢坐下。"]
    ],
    ["Use a chair that cannot slide or roll.", "使用不會滑動或滾動的椅子。"]
  ),
  move(
    "wall-push-up",
    "Wall push-up",
    "牆壁掌上壓",
    ["wall"],
    [
      [
        "Place palms on a wall at shoulder height; step back.",
        "手掌放在牆上與肩同高，雙腳後退。"
      ],
      [
        "Bend elbows to bring your chest toward the wall.",
        "屈肘，胸部靠近牆壁。"
      ],
      ["Press the wall away to return.", "推牆回到起始位置。"]
    ],
    ["Keep your body in one line.", "身體保持一直線。"]
  ),
  move(
    "kneeling-push-up",
    "Kneeling push-up",
    "跪姿掌上壓",
    [],
    [
      [
        "Place hands below shoulders and knees on the floor.",
        "雙手置於肩下，膝蓋着地。"
      ],
      [
        "Keep a line from head to knees as you lower your chest.",
        "頭部至膝蓋保持一直線，降低胸部。"
      ],
      ["Press through your palms to rise.", "手掌推地回升。"]
    ],
    ["Move your chest and hips together.", "胸部與髖部同步移動。"]
  ),
  move(
    "standard-push-up",
    "Standard push-up",
    "標準掌上壓",
    [],
    [
      [
        "Start on hands and toes, hands just wider than shoulders.",
        "雙手與腳尖撐地，手距略寬於肩。"
      ],
      ["Bend elbows and lower your body as one unit.", "屈肘，身體整體下降。"],
      ["Press the floor away to straighten your arms.", "推地，伸直手臂。"]
    ],
    ["Keep hips level with your trunk.", "髖部與軀幹保持一直線。"]
  ),
  move(
    "supported-reverse-lunge",
    "Supported reverse lunge",
    "扶椅後跨弓步",
    ["chair"],
    [
      [
        "Stand beside a stable chair and hold its back lightly.",
        "站在穩固椅旁，輕扶椅背。"
      ],
      ["Step one foot back and bend both knees.", "一腳向後跨，雙膝彎曲。"],
      [
        "Press through the front foot to return; switch sides.",
        "前腳踩地返回；換邊進行。"
      ]
    ],
    ["Keep the front heel down and torso tall.", "前腳跟貼地，軀幹挺直。"]
  ),
  move(
    "glute-bridge",
    "Glute bridge",
    "臀橋",
    [],
    [
      [
        "Lie on your back, knees bent and feet flat.",
        "仰臥，屈膝，雙腳平放地上。"
      ],
      [
        "Press through your feet and lift hips toward a shoulder-to-knee line.",
        "雙腳踩地，抬髖至肩至膝約成一直線。"
      ],
      ["Lower your hips with control.", "有控制地放下臀部。"]
    ],
    [
      "Finish with your glutes, without arching your lower back.",
      "用臀部完成動作，不要拱腰。"
    ]
  ),
  move(
    "standing-calf-raise",
    "Standing calf raise",
    "站姿提踵",
    [],
    [
      ["Stand with feet hip-width apart.", "雙腳與髖同寬站立。"],
      [
        "Lift both heels, rising onto the balls of your feet.",
        "抬起雙腳跟，以前腳掌支撐。"
      ],
      ["Lower your heels slowly.", "慢慢放下腳跟。"]
    ],
    [
      "Rise straight up without rolling your ankles outward.",
      "垂直上升，腳踝不要向外翻。"
    ]
  ),
  move(
    "bird-dog",
    "Bird dog",
    "鳥狗式",
    [],
    [
      [
        "Start on hands and knees beneath shoulders and hips.",
        "四足跪姿，雙手在肩下，膝蓋在髖下。"
      ],
      [
        "Reach one arm forward and the opposite leg back.",
        "一手向前伸，另一側腿向後伸。"
      ],
      ["Return to all fours; alternate sides.", "回到四足跪姿；左右交替。"]
    ],
    ["Keep hips facing the floor.", "髖部保持朝向地面。"]
  ),
  move(
    "dead-bug",
    "Dead bug",
    "死蟲式",
    [],
    [
      [
        "Lie on your back with arms up and hips and knees bent.",
        "仰臥，雙臂朝上，髖膝彎曲。"
      ],
      [
        "Lower one arm overhead and extend the opposite leg.",
        "一臂向頭頂方向放下，另一側腿伸出。"
      ],
      ["Return to the start; alternate sides.", "回到起始位置；左右交替。"]
    ],
    [
      "Use a range that keeps your lower back steady.",
      "以能保持腰部穩定的幅度進行。"
    ]
  ),
  move(
    "forearm-plank",
    "Forearm plank",
    "前臂平板支撐",
    [],
    [
      [
        "Place forearms on the floor, elbows beneath shoulders, knees down.",
        "前臂着地，手肘在肩下，膝蓋着地。"
      ],
      [
        "Lift knees onto toes and hold a straight body line.",
        "抬膝，以腳尖支撐，身體保持一直線。"
      ],
      ["Lower knees to finish the hold.", "放下膝蓋，結束支撐。"]
    ],
    ["Breathe steadily; avoid letting hips sag.", "保持呼吸，髖部不要下沉。"],
    true
  ),
  move(
    "goblet-squat",
    "Goblet squat",
    "高腳杯深蹲",
    ["dumbbells"],
    [
      [
        "Hold one dumbbell close to your chest with both hands.",
        "雙手把一個啞鈴握在胸前。"
      ],
      [
        "Bend hips and knees to squat, keeping the weight close.",
        "屈髖屈膝下蹲，啞鈴貼近身體。"
      ],
      ["Press through your feet to stand.", "雙腳踩地，站起。"]
    ],
    [
      "Keep heels down and elbows inside your arm position.",
      "腳跟貼地，手肘自然收攏。"
    ]
  ),
  move(
    "dumbbell-romanian-deadlift",
    "Dumbbell Romanian deadlift",
    "啞鈴羅馬尼亞硬拉",
    ["dumbbells"],
    [
      [
        "Stand holding dumbbells in front of your thighs, knees soft.",
        "站立，啞鈴放在大腿前，膝蓋微彎。"
      ],
      [
        "Push hips back and lower weights close to your legs.",
        "臀部後推，啞鈴沿腿部附近下降。"
      ],
      ["Bring hips forward to stand tall.", "髖部向前回復站姿。"]
    ],
    [
      "Stop before your back rounds; the knees stay softly bent.",
      "在背部彎曲前停止下降；膝蓋保持微彎。"
    ]
  ),
  move(
    "supported-dumbbell-row",
    "Supported one-arm dumbbell row",
    "扶椅單臂啞鈴划船",
    ["chair", "dumbbells"],
    [
      [
        "Support one hand on a stable chair and hinge forward; let the weight hang.",
        "一手扶穩固椅面，屈髖前傾，另一手垂握啞鈴。"
      ],
      ["Pull your elbow back toward your hip.", "手肘往髖部方向向後拉。"],
      ["Lower slowly; repeat on the other side.", "慢慢放下；換邊重複。"]
    ],
    ["Keep your trunk still rather than twisting.", "軀幹保持穩定，不要扭轉。"]
  ),
  move(
    "dumbbell-floor-press",
    "Dumbbell floor press",
    "啞鈴地板臥推",
    ["dumbbells"],
    [
      [
        "Lie on your back, knees bent, elbows on the floor and weights above elbows.",
        "仰臥屈膝，手肘着地，啞鈴在手肘上方。"
      ],
      ["Press the weights up over your chest.", "把啞鈴推至胸部上方。"],
      [
        "Lower until upper arms gently meet the floor.",
        "慢慢下降，直到上臂輕觸地面。"
      ]
    ],
    ["Keep wrists stacked above elbows.", "手腕保持在手肘上方。"]
  ),
  move(
    "dumbbell-biceps-curl",
    "Dumbbell biceps curl",
    "啞鈴二頭肌彎舉",
    ["dumbbells"],
    [
      [
        "Stand with weights by your sides, palms forward.",
        "站立，雙手垂握啞鈴，掌心向前。"
      ],
      [
        "Bend elbows to curl weights toward your shoulders.",
        "屈肘，把啞鈴舉向肩部。"
      ],
      ["Lower the weights slowly.", "慢慢放下啞鈴。"]
    ],
    [
      "Keep upper arms beside your torso; avoid swinging.",
      "上臂貼近身側，不要擺動。"
    ]
  ),
  move(
    "band-pull-apart",
    "Band pull-apart",
    "彈力帶水平拉開",
    ["band"],
    [
      [
        "Hold a band in front of your chest with arms extended.",
        "雙臂在胸前伸展，握住彈力帶。"
      ],
      [
        "Open arms sideways to stretch the band across your chest.",
        "雙臂向兩側打開，把彈力帶拉至胸前。"
      ],
      [
        "Return slowly, keeping control of the band.",
        "慢慢收回，控制彈力帶張力。"
      ]
    ],
    [
      "Keep shoulders down and elbows softly unlocked.",
      "肩膀放低，手肘不要鎖死。"
    ]
  ),
  move(
    "standing-band-curl",
    "Standing band biceps curl",
    "站姿彈力帶二頭肌彎舉",
    ["band"],
    [
      [
        "Stand on the middle of the band and hold its ends, palms forward.",
        "踩住彈力帶中段，握住兩端，掌心向前。"
      ],
      [
        "Bend elbows to raise your hands toward shoulders.",
        "屈肘，雙手舉向肩部。"
      ],
      [
        "Lower hands slowly against the band's tension.",
        "控制張力，慢慢放下雙手。"
      ]
    ],
    ["Keep the band securely under both feet.", "雙腳穩穩踩住彈力帶。"]
  ),
  move(
    "handled-tube-curl", "Handled tube curl with foot straps", "腳套手柄拉力管彎舉",
    ["handled-tubes-foot-straps"],
    [
      ["Secure each tube to its matching foot strap and handle as the kit instructs. Stand on both feet, palms forward.", "依器材說明，將每條拉力管接好同側腳套及手柄。雙腳站穩，掌心向前。"],
      ["Keep upper arms beside your ribs and bend elbows to raise the handles.", "上臂留在肋骨旁，屈肘舉起手柄。"],
      ["Lower the handles slowly while keeping both feet planted.", "慢慢放下手柄，雙腳保持貼地。"]
    ], ["Keep wrists straight; use only the kit's permitted stretch range.", "手腕保持直線；只在器材允許的伸長範圍內動作。"]
  ),
  move(
    "handled-tube-romanian-deadlift", "Handled tube Romanian deadlift with foot straps", "腳套手柄拉力管羅馬尼亞硬拉",
    ["handled-tubes-foot-straps"],
    [
      ["Connect each handle to its matching foot strap using the kit's instructions. Stand hip-width apart, holding handles by your thighs, knees soft.", "依器材說明接好每側手柄、拉力管及腳套。雙腳與髖同寬，手柄放在大腿旁，膝蓋微彎。"],
      ["Push hips back and lower your hands close to your legs, keeping your back neutral.", "臀部後推，雙手沿腿旁下降，背部保持中立。"],
      ["Press through both feet and bring hips forward to stand tall.", "雙腳踩地，髖部向前回復站姿。"]
    ], ["Keep feet planted and stop the descent before your back rounds. Do not shorten or knot the tubes.", "雙腳保持貼地，在背部彎曲前停止下降。不要縮短拉力管或打結。"]
  ),
  move(
    "handled-tube-bent-over-row", "Handled tube bent-over row with foot straps", "腳套手柄拉力管俯身划船",
    ["handled-tubes-foot-straps"],
    [
      ["Secure each handle and matching foot strap as the kit instructs. Stand with soft knees, hinge forward and let arms hang, palms inward.", "依器材說明固定每側手柄及腳套。站穩微屈膝，屈髖前傾，雙臂垂下，掌心向內。"],
      ["Pull elbows back close to your body, bringing handles toward your lower ribs.", "手肘貼近身體向後拉，手柄靠近下肋。"],
      ["Slowly straighten your arms without moving your trunk or feet.", "慢慢伸直手臂，軀幹及雙腳保持穩定。"]
    ], ["Keep your back neutral and shoulders down; do not jerk the tubes.", "背部保持中立，肩膀放低；不要猛拉拉力管。"]
  ),
  move(
    "handled-tube-seated-row", "Handled tube seated row with foot straps", "腳套手柄拉力管坐姿划船",
    ["handled-tubes-foot-straps"],
    [
      ["Use the kit's secured foot straps, one tube to each handle. Sit tall on the floor, knees slightly bent and feet still; do not loosely loop tubes over your toes.", "使用器材配套的固定腳套，每條管接一個手柄。坐直於地上，膝蓋微彎、雙腳固定；不要把拉力管鬆套在腳尖。"],
      ["Draw elbows back beside your ribs while keeping your torso upright.", "手肘沿肋骨旁向後拉，軀幹保持直立。"],
      ["Extend your arms slowly, keeping your feet and torso in place.", "慢慢伸直手臂，雙腳及軀幹留在原位。"]
    ], ["Use only foot straps approved for seated pulling; do not lean back to increase the pull.", "只使用適用於坐姿拉動的腳套；不要後仰借力。"]
  ),
  move(
    "innstar-bar-floor-press", "Padded chest expander bar floor press", "背墊拉力器橫桿地板臥推",
    ["padded-chest-expander", "kit-bar"],
    [
      ["Assemble the bar fully and secure equal tubing on both sides to its end rings. Lie with the chest-expander pad across your upper back, knees bent, elbows resting on the floor and bar above your chest.", "把橫桿完整旋合，兩側等量拉力管牢接桿端扣環。仰臥屈膝，胸推器背墊置於上背，手肘着地，橫桿在胸部上方。"],
      ["Press the bar upward over your chest, keeping both wrists straight and the bar level.", "將橫桿往胸部上方推起，手腕保持直線，橫桿平穩。"],
      ["Lower slowly until your upper arms gently touch the floor. Release tension before removing the kit.", "慢慢下降至上臂輕觸地面。卸下器材前先解除張力。"]
    ], ["Keep the pad off your neck and hardware clear of your body. Use matched resistance and a comfortable range.", "背墊不要壓頸，金屬配件避免壓身。兩側阻力一致，使用舒適幅度。"]
  ),
  move(
    "innstar-standing-chest-press", "Padded chest expander standing press", "背墊拉力器站姿胸推",
    ["padded-chest-expander"],
    [
      ["Place the purpose-built chest pad across your upper back. Hold the connected handles beside your chest and stand with feet staggered, knees soft.", "把胸推器專用背墊放於上背。握住已接好的手柄置於胸旁，雙腳前後站穩，膝蓋微彎。"],
      ["Press both handles forward at chest height without leaning back or flaring your ribs.", "雙手在胸高向前推，避免後仰或肋骨外翻。"],
      ["Return the handles slowly to your chest while keeping your feet still.", "慢慢把手柄收回胸旁，雙腳保持不動。"]
    ], ["Use the padded chest unit, not loose tubes wrapped around your back. Keep shoulders down and breathe.", "使用有背墊的胸推組件，不要把獨立拉力管繞背。肩膀放低，保持呼吸。"]
  ),
  move(
    "handled-tube-side-bend", "Foot-strap handled tube side bend", "腳套手柄拉力管側彎",
    ["handled-tubes-foot-straps"],
    [
      ["Connect one tube between a foot strap and the handle on the same side. Stand tall with both feet planted, loaded arm down and free hand on your hip.", "一條拉力管接同側腳套及手柄。雙腳站穩，負重手臂垂下，另一手扶髖。"],
      ["Bend a small distance away from the loaded hand, raising that handle against tension. Keep hips still and face forward.", "向負重手的另一側小幅側彎，帶動手柄上升對抗張力。髖部不動，面向前方。"],
      ["Return slowly to upright. Release tension and change sides after the prescribed repetitions.", "慢慢回到直立。完成指定次數後解除張力，再換邊。"]
    ], ["Move at your waist without twisting, shrugging or lifting the anchored foot. Stop if your back hurts.", "腰部小幅側彎，不要扭轉、聳肩或抬起固定側腳。背部疼痛時停止。"]
  ),
  move(
    "wall-calf-stretch",
    "Wall calf stretch",
    "扶牆小腿伸展",
    ["wall"],
    [
      [
        "Face a wall with hands on it and one foot stepped back.",
        "面向牆，雙手扶牆，一腳後退。"
      ],
      [
        "Bend the front knee while keeping the back heel down; hold.",
        "前膝彎曲，後腳跟貼地；保持。"
      ],
      ["Ease out and switch legs.", "慢慢放鬆，再換腿。"]
    ],
    [
      "Point both feet forward and keep the back knee straight.",
      "雙腳朝前，後膝伸直。"
    ],
    true
  ),
  move(
    "seated-hamstring-stretch",
    "Seated hamstring stretch",
    "坐姿腿後側伸展",
    ["chair"],
    [
      [
        "Sit at the front of a stable chair; extend one leg with heel down.",
        "坐在穩固椅子前緣，一腿伸直，腳跟着地。"
      ],
      [
        "Hinge forward slightly at your hips and hold.",
        "從髖部略向前傾並保持。"
      ],
      ["Sit upright and switch legs.", "坐直，再換腿。"]
    ],
    [
      "Keep your back long rather than reaching with a rounded spine.",
      "背部保持延伸，不要彎腰勉強前伸。"
    ],
    true
  ),
  move(
    "supported-quad-stretch",
    "Standing quadriceps stretch with chair support",
    "扶椅站姿大腿前側伸展",
    ["chair"],
    [
      [
        "Stand beside a stable chair and hold it with one hand.",
        "站在穩固椅旁，一手扶椅。"
      ],
      [
        "Bend the other knee, hold the ankle behind you and hold.",
        "另一膝彎曲，握住身後腳踝並保持。"
      ],
      ["Release gently and switch sides.", "輕輕放開，再換邊。"]
    ],
    ["Keep knees close and avoid arching your back.", "雙膝靠近，不要拱腰。"],
    true
  ),
  move(
    "cross-body-shoulder-stretch",
    "Cross-body shoulder stretch",
    "橫臂肩部伸展",
    [],
    [
      [
        "Stand tall and bring one arm across your chest.",
        "站直，一臂橫過胸前。"
      ],
      [
        "Support the upper arm with the other hand and hold.",
        "另一手托住上臂並保持。"
      ],
      ["Release and repeat on the other side.", "放開，再換邊。"]
    ],
    [
      "Keep the stretched shoulder down; do not pull on the elbow joint.",
      "伸展側肩膀放低，不要拉扯肘關節。"
    ],
    true
  ),
  move(
    "childs-pose",
    "Child’s pose",
    "嬰兒式",
    [],
    [
      ["Start on hands and knees.", "從四足跪姿開始。"],
      [
        "Move hips toward heels and reach arms forward; hold.",
        "臀部往腳跟移，雙臂向前伸展並保持。"
      ],
      ["Return slowly to hands and knees.", "慢慢回到四足跪姿。"]
    ],
    [
      "Use a comfortable knee bend and relax your neck.",
      "膝蓋彎曲至舒適幅度，頸部放鬆。"
    ],
    true
  ),
  move(
    "palm-press", "Standing palm press", "站姿合掌夾胸", [],
    [
      ["Stand tall with elbows out and palms facing each other at chest height.", "站直，手肘向外，掌心相對置於胸前。"],
      ["Bring your palms together and press gently while breathing evenly.", "雙掌合攏，輕輕互壓，保持呼吸平穩。"],
      ["Ease off the pressure and separate your hands.", "慢慢放鬆，雙掌分開。"]
    ], ["Keep your shoulders relaxed and wrists comfortable.", "肩膀放鬆，手腕保持舒適。"], true
  ),
  move(
    "hand-release-push-up", "Hand-release push-up", "離手掌上壓", [],
    [
      ["Start in a high plank with hands just outside shoulder width.", "從直臂平板支撐開始，手距略寬於肩。"],
      ["Lower your whole body to the floor. Briefly lift both palms once your chest rests down.", "身體一起降至地面，胸部着地後短暫抬起雙掌。"],
      ["Replace both palms and push up with your hips and shoulders rising together.", "雙掌放回原位，肩髖同步推起。"]
    ], ["Reset your brace before pressing up.", "推起前先收緊腹部。"]
  ),
  move(
    "single-arm-floor-press", "Single-arm dumbbell floor press", "單臂啞鈴地板臥推", ["dumbbells"],
    [
      ["Lie on your back with knees bent. Rest one upper arm on the floor with a dumbbell above the elbow and the free palm down.", "仰臥屈膝，一側上臂貼地，啞鈴置於肘上方，另一手掌心向下撐地。"],
      ["Press the dumbbell up over that shoulder without rolling your trunk.", "將啞鈴推至同側肩膀上方，軀幹保持穩定。"],
      ["Lower until the upper arm touches down softly. Set the weight down before switching sides.", "慢慢放下至上臂輕觸地面，先放穩啞鈴再換邊。"]
    ], ["Keep both feet and the opposite shoulder grounded.", "雙腳和對側肩膀貼地。"]
  ),
  move(
    "prone-w-raise", "Prone W raise", "俯臥 W 字提臂", [],
    [
      ["Lie face down with elbows bent, upper arms angled out and thumbs pointing up in a W.", "俯臥，屈肘，上臂斜向外，拇指朝上，雙臂呈 W 字形。"],
      ["Draw the shoulder blades gently together and float elbows and hands just off the floor.", "肩胛骨輕輕向內收，雙肘和雙手微微離地。"],
      ["Lower both arms slowly and relax your shoulders.", "雙臂緩慢放下，放鬆肩膀。"]
    ], ["Look down and keep your chest resting on the floor.", "視線向下，胸部貼地。"]
  ),
  move(
    "prone-y-raise", "Prone Y raise", "俯臥 Y 字提臂", [],
    [
      ["Lie face down. Reach diagonally overhead in a wide Y with thumbs up.", "俯臥，雙臂往頭頂斜上方伸展成 Y 字形，拇指朝上。"],
      ["Reach long and lift both arms a little, keeping your chest down.", "雙臂向遠處伸並稍稍抬起，胸部保持貼地。"],
      ["Lower your arms gently along the same line.", "雙臂沿原路輕輕放下。"]
    ], ["Keep space between your ears and shoulders.", "肩膀遠離耳朵。"]
  ),
  move(
    "prone-opposite-lift", "Prone opposite arm and leg lift", "俯臥對側手腳抬起", [],
    [
      ["Lie face down with arms reaching forward and legs long.", "俯臥，雙臂前伸，雙腿伸直。"],
      ["Lift one arm and the opposite leg a little while keeping your pelvis down.", "一臂和對側腿稍稍抬起，骨盆貼地。"],
      ["Set both down gently and alternate sides.", "輕輕放下手腳，左右交替。"]
    ], ["Reach away from your body without arching your back.", "手腳往遠處伸展，避免拱腰。"]
  ),
  move(
    "dumbbell-bent-over-row", "Two-dumbbell bent-over row", "雙啞鈴俯身划船", ["dumbbells"],
    [
      ["Stand with a dumbbell in each hand. Soften your knees, hinge at the hips and let both arms hang.", "雙手各握一個啞鈴站立，膝蓋微彎，屈髖前傾，雙臂下垂。"],
      ["Draw both elbows back close to your sides, bringing the weights toward your lower ribs.", "兩肘沿身體兩側後拉，將啞鈴帶向下肋。"],
      ["Lower both weights slowly until your arms are long.", "慢慢放下啞鈴，雙臂伸直。"]
    ], ["Keep your spine neutral and torso still throughout.", "脊椎保持中立，軀幹全程穩定。"]
  ),
  move(
    "handled-tube-seated-row-hold", "Foot-strap seated row hold", "腳套拉力管坐姿划船靜止保持", ["handled-tubes-foot-straps"],
    [
      ["Use only straps approved for seated rows. Secure each tube to its matching foot strap and handle. Sit tall with knees soft and arms extended.", "只用適合坐姿划船的腳套。每條拉力管接好同側腳套及手柄，坐直，膝蓋微彎，雙臂前伸。"],
      ["Pull the handles toward your lower ribs and hold steady with elbows back. Keep breathing.", "手柄拉向下肋，雙肘向後，停留並保持呼吸。"],
      ["Let both arms extend slowly before releasing tension.", "慢慢伸直雙臂，再解除張力。"]
    ], ["Keep both feet still and avoid leaning back.", "雙腳固定，避免後仰。"], true
  ),
  move(
    "knee-side-plank", "Bent-knee side plank", "屈膝側平板支撐", [],
    [
      ["Lie on one side with knees bent and stacked. Place your lower elbow under your shoulder and top hand on your hip.", "側臥，雙膝屈曲疊放，下方手肘置於肩下，上方手扶髖。"],
      ["Press your forearm and bottom knee down. Lift your hips into a line from shoulder to knee and hold.", "前臂和下方膝蓋壓地，抬髖至肩、髖、膝成一直線並保持。"],
      ["Lower slowly and set up on the other side.", "慢慢放下，換邊準備。"]
    ], ["Keep your hips stacked and chest facing forward.", "兩髖上下對齊，胸口朝前。"], true
  ),
  move(
    "tabletop-toe-tap", "Alternating tabletop toe taps", "仰臥屈膝交替點地", [],
    [
      ["Lie on your back, arms down, knees over hips and shins parallel to the floor.", "仰臥，雙臂放在身旁，膝蓋置於髖部上方，小腿與地面平行。"],
      ["Keep one knee still. Lower the other bent leg until the toes lightly tap the floor.", "一膝保持不動，另一腿保持屈膝，慢慢下降至腳尖輕點地面。"],
      ["Bring the leg back above the hip and alternate sides.", "把腿收回髖部上方，左右交替。"]
    ], ["Shorten the reach if your lower back starts to lift.", "若腰部開始拱起，縮小動作幅度。"]
  ),
  move(
    "plank-shoulder-tap", "High plank shoulder taps", "直臂平板交替拍肩", [],
    [
      ["Set up on hands and toes with hands under shoulders and feet a little wider than hips.", "雙手和腳尖撐地，手掌置於肩下，腳距略寬於髖。"],
      ["Shift slightly onto one palm and tap the opposite shoulder with your free hand.", "重心稍移至一手，另一手輕拍對側肩膀。"],
      ["Plant the hand again before switching sides.", "手掌撐穩地面後再換邊。"]
    ], ["Keep both hips facing down and move slowly.", "兩髖保持朝下，緩慢動作。"]
  ),
  move(
    "handled-tube-suitcase-hold", "Foot-strap suitcase hold", "腳套拉力管單側直立保持", ["handled-tubes-foot-straps"],
    [
      ["Use a kit approved for a single same-side handle and foot strap. With both feet planted, bend your knees slightly and take up slack beside your thigh.", "只使用可單側連接同側腳套及手柄的器材。雙腳站穩，微屈膝，手柄置於大腿旁，輕收鬆弛部分。"],
      ["Stand tall against gentle tension. Hold both shoulders level with the loaded arm long and breathe normally.", "迎着輕微張力站直，負重側手臂自然伸直，雙肩維持水平，正常呼吸。"],
      ["Soften your knees to ease tension. Fully unload before changing sides.", "微屈膝減低張力，完全卸力後再換邊。"]
    ], ["Keep both feet down. Never shorten the tube or step with it loaded.", "雙腳貼地，切勿縮短拉力管或在受力時踏步。"], true
  ),
  move(
    "split-squat", "Stationary split squat", "原地分腿蹲", [],
    [
      ["Stand in a staggered stance, feet hip-width apart and back heel lifted.", "雙腳前後錯開，左右與髖同寬，後腳跟提起。"],
      ["Bend both knees, lowering the back knee toward the floor with your torso tall.", "軀幹挺直，雙膝彎曲，後膝向地面下降。"],
      ["Press through the front foot to rise without stepping. Change sides after the set.", "前腳踩地起身，雙腳留在原位，完成一組後換邊。"]
    ], ["Keep the front heel down and knee tracking over your toes.", "前腳跟貼地，膝蓋順着腳尖方向。"]
  ),
  move(
    "lateral-lunge", "Alternating lateral lunge", "交替側弓步", [],
    [
      ["Stand tall with feet under hips and hands together in front of your chest.", "雙腳置於髖下站直，雙手合於胸前。"],
      ["Step wide to one side. Sit your hips back over the stepping leg and keep the other leg long.", "向一側踏出大步，臀部往後坐向踏出一側，另一腿伸展。"],
      ["Push off that foot to return to centre and alternate sides.", "踏出的一腳蹬地返回中央，左右交替。"]
    ], ["Keep both soles down during the bend and toes facing forward.", "下蹲時雙腳掌貼地，腳尖朝前。"]
  ),
  move(
    "single-leg-bridge", "Single-leg glute bridge", "單腿臀橋", [],
    [
      ["Lie on your back with one foot flat and the other leg extended in line with the planted thigh.", "仰臥，一腳平放地面，另一腿順着支撐側大腿方向伸直。"],
      ["Press through the planted foot and raise both hips together.", "支撐腳踩地，兩髖同步抬高。"],
      ["Lower slowly. Reset both feet before changing sides.", "慢慢下降，雙腳放穩後換邊。"]
    ], ["Keep your pelvis level without arching your back.", "骨盆保持水平，避免拱腰。"]
  ),
  move(
    "wall-sit", "Wall sit", "靠牆靜蹲", ["wall"],
    [
      ["Rest your back against a solid wall with feet forward and hip-width apart.", "背靠穩固牆面，雙腳往前放，與髖同寬。"],
      ["Slide down to a comfortable bend and hold with feet flat.", "沿牆下滑至舒適的屈膝幅度，腳掌貼地並保持。"],
      ["Press through both feet to slide back up.", "雙腳踩地，沿牆回升。"]
    ], ["Breathe evenly and keep knees aligned with toes.", "保持呼吸，膝蓋對準腳尖。"], true
  ),
  move(
    "cat-cow", "Cat–cow", "貓牛式", [],
    [
      ["Start on hands and knees, wrists under shoulders and knees under hips.", "四足跪姿，手腕在肩下，膝蓋在髖下。"],
      ["Breathe out and slowly round your back, gently tucking your chin.", "呼氣，慢慢拱背，下巴微收。"],
      ["Breathe in and gently reverse the curve, then come back to neutral.", "吸氣，背部輕輕反向伸展，再回到中立。"]
    ], ["Keep the range easy and let your neck follow your spine.", "動作幅度以舒適為準，頸部隨脊椎自然移動。"]
  ),
  move(
    "knee-to-chest", "Single knee-to-chest stretch", "仰臥單膝抱胸伸展", [],
    [
      ["Lie on your back with knees bent and both feet flat.", "仰臥屈膝，雙腳平放地上。"],
      ["Bring one knee toward your chest, supporting the thigh with both hands. Hold gently.", "單膝靠近胸口，雙手托住大腿，輕輕保持。"],
      ["Return the foot to the floor and switch sides.", "把腳放回地上，再換邊。"]
    ], ["Rest your head on the floor and relax your shoulders.", "頭部貼地，肩膀放鬆。"], true
  ),
  move(
    "supine-chest-stretch", "Lying chest opener", "仰臥開胸伸展", [],
    [
      ["Lie on your back with knees bent. Rest your hands lightly behind your head, elbows pointing up.", "仰臥屈膝，雙手輕放腦後，手肘朝上。"],
      ["Let your elbows open out to a gentle chest stretch and hold.", "雙肘自然往外打開至胸前有輕微伸展感，保持姿勢。"],
      ["Bring your elbows back in and lower your arms.", "雙肘收回，放下手臂。"]
    ], ["Avoid pulling your head forward or pressing elbows down.", "不要拉頭向前或用力把肘壓下。"], true
  )
];
export const exerciseIds = exercises.map((exercise) => exercise.id);
export function getExercise(id: string | null | undefined) {
  return exercises.find((exercise) => exercise.id === id);
}
export function canonicalCopy(exercise: ExerciseDefinition) {
  return {
    title_en: exercise.title_en,
    title_zh: exercise.title_zh,
    description_en: exercise.steps.map(([en]) => en).join(" "),
    description_zh: exercise.steps.map(([, zh]) => zh).join("")
  };
}
// Historical matching is deliberately strict: both titles AND full movement copy must match.
// No fuzzy matching or partial-name matching (e.g. push-up vs kneeling push-up).
export function resolveExercise(item: StructuredPlanItem) {
  if (item.exercise_id) return getExercise(item.exercise_id);
  return exercises.find((exercise) => {
    const copy = canonicalCopy(exercise);
    return (
      item.title_en.trim().toLowerCase() === copy.title_en.toLowerCase() &&
      item.title_zh.trim() === copy.title_zh &&
      item.description_en.trim() === copy.description_en &&
      item.description_zh.trim() === copy.description_zh
    );
  });
}
