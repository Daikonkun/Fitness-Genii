# Exercise demonstrations

New generated plans use catalogue version 4 and plan schema version 3. All 54 IDs in
`src/lib/exercises/catalogue.ts` have authored SVG key poses in `poses.ts`. These
are original diagrams rendered locally, with no remote media, generated video,
or paid animation API. IDs identify exact variants: do not reuse an ID for a
materially different movement. Extend the database allowlist and tests when
adding an exercise.

The catalogue supplies authoritative names and movement instructions. For custom
plans the model selects IDs and prescribes sets, repetitions, rest and duration. It must return an
explicit unavailable response when the library cannot meet user constraints.
Injury/equipment suitability remains part of the coaching model's selection;
ID validation guarantees catalogue coverage, not medical suitability.

Historical v2 items are left intact. Demonstrations without a saved ID require
both exact canonical titles and exact canonical descriptions, deliberately
excluding ambiguous variants. Legacy Markdown rendering is unchanged.

## Chest, back, core and legs

Choose 30, 35 or 40 minutes in Exercise target, save inputs, then generate. The
shortcuts populate the existing focus and duration fields. They leave the
account unchanged until saved. A list containing exactly those four areas in
English or Chinese with any whole duration from 30 through 40 minutes also
selects this format. Free-form focus notes and other lengths retain custom plans.
Browse exercises shows the selected equipment's library without a generation
request. Browsing does not check injury notes. It does not edit a plan or timer.

The four areas have 9 chest, 9 back, 8 core and 12 leg movements across equipment
setups. Sixteen other entries include warm-ups, stretches and arm exercises.
The coach returns suitable choices and a work interval per main exercise.
The application restricts eligible IDs by equipment and section, then favours
less recently planned exercises. It prioritizes areas with fewer movements in
the last main workout and avoids similar variants where alternatives exist.
The newest 120 items include dates, revisions, IDs and sections. Completed work
and time spent are tracked separately from whether an exercise was suggested.

| Total minutes | Warm-up | Main exercises | Main minutes | Cool-down |
| --- | --- | --- | --- | --- |
| 30 | 4 min | 6 | 22 | 4 min |
| 35 | 4 min | 7 | 27 | 4 min |
| 40 | 4 min | 8 | 32 | 4 min |

Each main exercise has four intervals of 45 or 60 seconds including rest and
setup. For unilateral work, alternate sets give each side two intervals. Three
warm-ups and three cool-downs use separate time budgets. A missing area, too
few distinct options, or missing primary kit coverage cannot replace a saved plan.
The app never adds an exercise outside the returned pool. The provider still
judges suitability and may decline a request. When choices are limited, a
movement can recur on different days.

## Local verification

Use Node 24 and the locked dependencies. Run `npm test`, `npm run typecheck`,
`npm run lint`, and `npm run build`. `npm run test:supabase` uses the existing
`SUPABASE_TEST_URL`, `SUPABASE_TEST_ANON_KEY`, and
`SUPABASE_TEST_SERVICE_ROLE_KEY` variables; point them at an isolated local
Supabase stack with all migrations applied. It creates and removes test users.

With `npm run dev`, open `/dev/exercises` to review all 54 illustrations,
completed/read-only cards, keyboard expansion, playback and reduced motion.
This route returns not found in production. Normal workouts use the same
WorkoutPlan / PlanItemCard components. The demonstration speed control never
changes the workout prescription or stopwatch.

Tests cover 220 simulated rotations with four inventory configurations,
ID coverage, interpolation bounds, canonicalization, unsupported
responses without writes, historical compatibility, v2/v3 persistence, timer
switching, RLS and invalid-revision rollback. Browser checks additionally cover
one expanded card, animation pause/resume, hidden-page suspension, half speed,
mobile overflow and reduced-motion static poses. Provider responses in route
tests are fixtures; no live OpenRouter call is required by this suite.

## Review references

The [ACE exercise library](https://www.acefitness.org/resources/everyone/exercise-library/)
and movement-specific links in the catalogue support editorial review.
The drawings and bilingual wording are original; they are not ACE artwork or
an endorsement. Review each specific movement and its support/equipment before
changing its key poses. Front, side, and three-quarter views are schematic;
near and far limbs use different fill/stroke colors. Held movements demonstrate
entry, a hold, and release; the loop is not a prescribed hold duration.

The prone W and Y drawings use an overhead view with shadows to show the lift.
See [ACE's prone stabilization series](https://www.acefitness.org/resources/everyone/exercise-library/249/prone-scapular-shoulder-stabilization-series-i-y-t-w-o-formation/).
The new static seated row adapts the [Mayo Clinic tubing row](https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/seated-row/vid-20084669).
The suitcase hold adapts [unilateral loading](https://www.physioprint.org/en/exercise/suitcase-carry)
to the existing same-side handle and foot strap with both feet planted. These
are schematic adaptations, conditional on the kit permitting the illustrated
setup. They do not establish a tube's working load or allowed stretch. No
external anchors or walking with a foot strap are assumed.

## Release order

1. Apply `20261214080000_four_focus_exercises.sql` after the existing
   demonstration, handled tube and INNSTAR migrations and before deploying
   catalogue version 4. This extends the ID constraint. The v3 storage format,
   revision function and prior IDs remain unchanged.
2. Deploy the application and smoke-test generation, regeneration, saved IDs,
   current/historical demonstrations and stopwatch behavior.
3. Application rollback can retain the additive migration and saved v3 records;
   old clients ignore the extra field. Do not remove IDs or rewrite plan history.

No production migration or deployment is included in this change.

Handled-tube setup selection, historical compatibility findings, and the forward migration are described in [handled-tube-review.md](handled-tube-review.md).
