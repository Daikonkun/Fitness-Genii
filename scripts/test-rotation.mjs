import assert from "node:assert/strict";
import { loadTypeScriptModule as load } from "./lib/load-typescript.mjs";

const { rotationSize, fourAreaFocus } = load("src/lib/exercises/rotationSettings.ts");
const { buildRotation, rotationSchema } = load("src/lib/exercises/rotation.ts");
const { trainingAreas, exercises, getExercise } = load("src/lib/exercises/catalogue.ts");
const { missingKitFocus } = load("src/lib/exercises/equipment.ts");
const { emptyEquipment, serializeEquipment, configAllows } = load("src/lib/equipmentConfig.ts");
const { generatedPlanSchema } = load("src/lib/planSchema.ts");

for (const focus of [fourAreaFocus, "Chest/back/core/leg", "Legs, chest, back and core", "胸、背、核心及腿部"]) {
  assert.equal(rotationSize({focus,exercise_minutes:35}),7,focus);
}
for (const focus of [null, "avoid legs, chest, core, back", "upper body", "chest back core"]) {
  assert.equal(rotationSize({focus,exercise_minutes:35}),0);
}
for (const exercise_minutes of [29, 41, 30.5]) assert.equal(rotationSize({focus:fourAreaFocus,exercise_minutes}),0);

const body = emptyEquipment();
const kit = {...body, selected:["kit","bodyweight"], primary:"kit", kit:{rating:null,unit:"kg",basis:"unknown",tubesPerSide:null}};
const one = {...body, selected:["dumbbells"], primary:"dumbbells", dumbbells:{weight:5,unit:"kg",count:1}};
const two = {...one, dumbbells:{...one.dumbbells,count:2}, supports:{chair:true,wall:true}};
for (const config of [body,kit,one,two]) {
  for (let minutes = 30; minutes <= 40; minutes++) {
    const target = {focus:fourAreaFocus, exercise_minutes:minutes, equipment:serializeEquipment(config)};
    const size = rotationSize(target);
    const pool = {
      warm_up:["march-in-place","step-jack","arm-circle","shoulder-roll","standing-hip-hinge","cat-cow"],
      main_workout:exercises.filter(e=>e.focus && configAllows(e,config)).map(e=>({exercise_id:e.id,work_seconds:e.held?10:30})),
      cool_down:["knee-to-chest","supine-chest-stretch","childs-pose","cross-body-shoulder-stretch"]
    };
    // A realistic bounded model response, with all four areas available.
    const schema = rotationSchema(target);
    const response = {status:"ready",reason_en:"",reason_zh:"",plan:{...pool,main_workout:pool.main_workout.slice(-20)}};
    assert.ok(schema.safeParse(response).success);
    const history = [];
    const seen = new Set();
    for (let day = 0; day < 5; day++) {
      const plan=buildRotation(response.plan,target,history);
      assert.ok(plan, JSON.stringify({minutes,config}));
      assert.ok(generatedPlanSchema.safeParse(plan).success);
      const items=plan.sections.flatMap(s=>s.items);
      const main=plan.sections[1].items.map(item=>getExercise(item.exercise_id));
      assert.deepEqual(plan.sections.map(s=>s.items.length),[3,size,3]);
      assert.equal(items.reduce((t,i)=>t+i.planned_seconds,0),minutes*60);
      assert.equal(new Set(items.map(i=>i.exercise_id)).size,items.length);
      assert.deepEqual(new Set(main.map(e=>e.focus)),new Set(trainingAreas));
      assert.deepEqual(missingKitFocus(main,target.equipment),[]);
      for (const item of items) {
        assert.ok(configAllows(getExercise(item.exercise_id),config));
        const times=item.prescription.match(/\d+/g).map(Number);
        assert.equal(times[0]*(times[1]+times[2]),item.planned_seconds);
      }
      const ids=main.map(e=>e.id).sort().join(',');
      assert.notEqual(ids,history.filter(i=>i.plan_id===String(day-1)&&i.section_type==="main_workout").map(i=>i.exercise_id).sort().join(','));
      main.forEach(e=>seen.add(e.id));
      history.unshift(...plan.sections.flatMap(s=>s.items.map(i=>({...i,plan_id:String(day),section_type:s.section_type}))));
    }
    assert.ok(seen.size>=size+4);
    const withoutBack=pool.main_workout.filter(i=>getExercise(i.exercise_id).focus!=="back");
    assert.equal(buildRotation({...pool,main_workout:withoutBack},target,history),null);
    assert.equal(buildRotation({...pool,warm_up:Array(3).fill("arm-circle")},target,history),null);
  }
}
console.log("Four areas, exact 30–40 minute budgets, rotation across 220 plans, equipment and insufficient pools passed.");
