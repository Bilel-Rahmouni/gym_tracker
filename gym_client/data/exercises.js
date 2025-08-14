// ========================================
// EXERCISE CATEGORIES
// ========================================
export const EXERCISE_CATEGORIES = [
  'custom_lists',
  'back',
  'chest', 
  'shoulders',
  'upper_arms',
  'lower_arms',
  'upper_legs',
  'lower_legs',
  'core',
  'cardio',
  'mobility',
  'olympic_lifts',
  'plyometrics',
  'kettlebell',
  'resistance_band'
];

// ========================================
// DIFFICULTY LEVELS
// ========================================
export const DIFFICULTY_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate', 
  ADVANCED: 'advanced'
};

// ========================================
// EQUIPMENT TYPES
// ========================================
export const EQUIPMENT_TYPES = {
  BARBELL: 'barbell',
  DUMBBELL: 'dumbbell',
  CABLE: 'cable',
  MACHINE: 'machine',
  BODYWEIGHT: 'bodyweight',
  KETTLEBELL: 'kettlebell',
  RESISTANCE_BAND: 'resistance_band',
  SMITH_MACHINE: 'smith_machine',
  NONE: 'none',
  JUMP_ROPE: 'jump_rope',
  MEDICINE_BALL: 'medicine_ball',
  TRX: 'trx',
  FOAM_ROLLER: 'foam_roller'
};

// ========================================
// COMPLETE EXERCISE DATABASE
// ========================================
export const EXERCISES = {
  // ========================================
  // BACK EXERCISES
  // ========================================
  back: [
    {
      name: "Barbell Deadlift",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Stand with feet shoulder-width apart. Bend at hips and knees to grip barbell. Keep back straight, lift by extending hips and knees. Lower with control.",
      gifUrl: "https://example.com/deadlift.gif",
      targetMuscles: ["lower_back", "glutes", "hamstrings", "traps"]
    },
    {
      name: "Pull-up",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Hang from bar with palms facing away. Pull body up until chin is over bar. Lower with control.",
      gifUrl: "https://example.com/pullup.gif",
      targetMuscles: ["lats", "biceps", "rear_deltoids"]
    },
    {
      name: "Bent Over Row",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Bend at hips and knees. Hold dumbbells with arms extended. Pull weights to lower chest while keeping back straight.",
      gifUrl: "https://example.com/row.gif",
      targetMuscles: ["lats", "rhomboids", "biceps"]
    },
    {
      name: "Lat Pulldown",
      equipment: "cable",
      difficulty: "beginner",
      instructions: "Sit at lat pulldown machine. Grip bar wider than shoulders. Pull bar down to upper chest while keeping chest up.",
      gifUrl: "https://example.com/latpulldown.gif",
      targetMuscles: ["lats", "biceps", "rear_deltoids"]
    },
    {
      name: "T-Bar Row",
      equipment: "machine",
      difficulty: "intermediate",
      instructions: "Stand over T-bar row machine. Bend at hips, grip handles. Pull weight to lower chest while keeping back straight.",
      gifUrl: "https://example.com/tbarrow.gif",
      targetMuscles: ["lats", "rhomboids", "biceps"]
    },
    {
      name: "Chin-up",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Hang from bar with palms facing you. Pull body up until chin is over bar. Lower with control.",
      gifUrl: "https://example.com/chinup.gif",
      targetMuscles: ["lats", "biceps", "rear_deltoids"]
    },
    {
      name: "Cable Row",
      equipment: "cable",
      difficulty: "beginner",
      instructions: "Sit at cable row machine. Grip handles, pull towards lower chest while keeping chest up and back straight.",
      gifUrl: "https://example.com/cablerow.gif",
      targetMuscles: ["lats", "rhomboids", "biceps"]
    },
    {
      name: "Single-Arm Dumbbell Row",
      equipment: "dumbbell",
      difficulty: "intermediate",
      instructions: "Place knee and hand on bench. Hold dumbbell in other hand. Pull weight to hip while keeping elbow close.",
      gifUrl: "https://example.com/singlearmrow.gif",
      targetMuscles: ["lats", "rhomboids", "biceps"]
    },
    {
      name: "Inverted Row",
      equipment: "bodyweight",
      difficulty: "beginner",
      instructions: "Lie under bar or TRX straps. Pull body up to bar while keeping body straight.",
      gifUrl: "https://example.com/invertedrow.gif",
      targetMuscles: ["lats", "rhomboids", "biceps"]
    },
    {
      name: "Face Pull",
      equipment: "cable",
      difficulty: "beginner",
      instructions: "Set cable at shoulder height. Pull rope towards face while keeping elbows high.",
      gifUrl: "https://example.com/facepull.gif",
      targetMuscles: ["rear_deltoids", "rhomboids", "traps"]
    }
  ],

  // ========================================
  // CHEST EXERCISES
  // ========================================
  chest: [
    {
      name: "Bench Press",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Lie on bench. Grip barbell slightly wider than shoulders. Lower to chest, then press up.",
      gifUrl: "https://example.com/benchpress.gif",
      targetMuscles: ["chest", "triceps", "front_deltoids"]
    },
    {
      name: "Push-up",
      equipment: "bodyweight",
      difficulty: "beginner",
      instructions: "Start in plank position. Lower body until chest nearly touches ground. Push back up.",
      gifUrl: "https://example.com/pushup.gif",
      targetMuscles: ["chest", "triceps", "front_deltoids"]
    },
    {
      name: "Dumbbell Fly",
      equipment: "dumbbell",
      difficulty: "intermediate",
      instructions: "Lie on bench. Hold dumbbells above chest. Lower arms in arc motion, then return.",
      gifUrl: "https://example.com/fly.gif",
      targetMuscles: ["chest", "front_deltoids"]
    },
    {
      name: "Incline Bench Press",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Lie on inclined bench. Grip barbell and press up. Lower to upper chest.",
      gifUrl: "https://example.com/inclinebench.gif",
      targetMuscles: ["upper_chest", "triceps", "front_deltoids"]
    },
    {
      name: "Decline Bench Press",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Lie on declined bench. Grip barbell and press up. Lower to lower chest.",
      gifUrl: "https://example.com/declinebench.gif",
      targetMuscles: ["lower_chest", "triceps", "front_deltoids"]
    },
    {
      name: "Dumbbell Press",
      equipment: "dumbbell",
      difficulty: "intermediate",
      instructions: "Lie on bench. Hold dumbbells at shoulder level. Press up and together.",
      gifUrl: "https://example.com/dumbbellpress.gif",
      targetMuscles: ["chest", "triceps", "front_deltoids"]
    },
    {
      name: "Cable Fly",
      equipment: "cable",
      difficulty: "intermediate",
      instructions: "Stand between cable machines. Pull cables together in front of chest.",
      gifUrl: "https://example.com/cablefly.gif",
      targetMuscles: ["chest", "front_deltoids"]
    },
    {
      name: "Diamond Push-up",
      equipment: "bodyweight",
      difficulty: "advanced",
      instructions: "Form diamond shape with hands under chest. Do push-up with narrow grip.",
      gifUrl: "https://example.com/diamondpushup.gif",
      targetMuscles: ["chest", "triceps"]
    },
    {
      name: "Pike Push-up",
      equipment: "bodyweight",
      difficulty: "advanced",
      instructions: "Start in downward dog position. Lower head towards ground, then push back up.",
      gifUrl: "https://example.com/pikepushup.gif",
      targetMuscles: ["chest", "shoulders", "triceps"]
    },
    {
      name: "Decline Push-up",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Place feet on elevated surface. Do push-up with feet higher than hands.",
      gifUrl: "https://example.com/declinepushup.gif",
      targetMuscles: ["upper_chest", "triceps", "front_deltoids"]
    }
  ],

  // ========================================
  // SHOULDERS EXERCISES
  // ========================================
  shoulders: [
    {
      name: "Overhead Press",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Stand with feet shoulder-width. Hold barbell at shoulder height. Press overhead until arms are straight.",
      gifUrl: "https://example.com/overheadpress.gif",
      targetMuscles: ["shoulders", "triceps", "traps"]
    },
    {
      name: "Lateral Raise",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Stand with dumbbells at sides. Raise arms out to sides until parallel to ground.",
      gifUrl: "https://example.com/lateralraise.gif",
      targetMuscles: ["lateral_deltoids"]
    },
    {
      name: "Front Raise",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Stand with dumbbells in front. Raise arms forward until parallel to ground.",
      gifUrl: "https://example.com/frontraise.gif",
      targetMuscles: ["front_deltoids"]
    },
    {
      name: "Arnold Press",
      equipment: "dumbbell",
      difficulty: "intermediate",
      instructions: "Start with dumbbells at shoulder level, palms facing you. Press up while rotating palms forward.",
      gifUrl: "https://example.com/arnoldpress.gif",
      targetMuscles: ["shoulders", "triceps"]
    },
    {
      name: "Military Press",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Stand with feet together. Hold barbell at shoulders. Press overhead with strict form.",
      gifUrl: "https://example.com/militarypress.gif",
      targetMuscles: ["shoulders", "triceps", "traps"]
    },
    {
      name: "Rear Delt Fly",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Bend at hips, hold dumbbells. Raise arms out to sides, keeping elbows slightly bent.",
      gifUrl: "https://example.com/reardeltfly.gif",
      targetMuscles: ["rear_deltoids"]
    },
    {
      name: "Cable Lateral Raise",
      equipment: "cable",
      difficulty: "intermediate",
      instructions: "Stand sideways to cable machine. Pull cable out to side until arm is parallel to ground.",
      gifUrl: "https://example.com/cablelateralraise.gif",
      targetMuscles: ["lateral_deltoids"]
    },
    {
      name: "Upright Row",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Hold barbell with narrow grip. Pull bar up to chin while keeping elbows high.",
      gifUrl: "https://example.com/uprightrow.gif",
      targetMuscles: ["shoulders", "traps", "biceps"]
    },
    {
      name: "Push Press",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Hold barbell at shoulders. Dip slightly and drive barbell overhead using leg drive.",
      gifUrl: "https://example.com/pushpress.gif",
      targetMuscles: ["shoulders", "triceps", "legs"]
    },
    {
      name: "Shrug",
      equipment: "barbell",
      difficulty: "beginner",
      instructions: "Hold barbell at sides. Shrug shoulders up towards ears, then lower.",
      gifUrl: "https://example.com/shrug.gif",
      targetMuscles: ["traps"]
    }
  ],

  // ========================================
  // UPPER ARMS EXERCISES
  // ========================================
  upper_arms: [
    {
      name: "Bicep Curl",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Stand with dumbbells at sides. Curl weights up while keeping elbows close to body.",
      gifUrl: "https://example.com/bicepcurl.gif",
      targetMuscles: ["biceps"]
    },
    {
      name: "Tricep Extension",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Hold dumbbell overhead. Lower behind head, then extend arms back up.",
      gifUrl: "https://example.com/tricepextension.gif",
      targetMuscles: ["triceps"]
    },
    {
      name: "Hammer Curl",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Stand with dumbbells at sides. Curl weights up with palms facing each other.",
      gifUrl: "https://example.com/hammercurl.gif",
      targetMuscles: ["biceps", "forearms"]
    },
    {
      name: "Cable Bicep Curl",
      equipment: "cable",
      difficulty: "intermediate",
      instructions: "Stand facing cable machine. Curl cable towards shoulders.",
      gifUrl: "https://example.com/cablebicepcurl.gif",
      targetMuscles: ["biceps"]
    },
    {
      name: "Tricep Pushdown",
      equipment: "cable",
      difficulty: "beginner",
      instructions: "Stand facing cable machine. Push cable down while keeping elbows at sides.",
      gifUrl: "https://example.com/triceppushdown.gif",
      targetMuscles: ["triceps"]
    },
    {
      name: "Preacher Curl",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Sit at preacher bench. Curl barbell up while keeping arms on pad.",
      gifUrl: "https://example.com/preachercurl.gif",
      targetMuscles: ["biceps"]
    },
    {
      name: "Skull Crusher",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Lie on bench. Lower barbell towards forehead, then extend arms back up.",
      gifUrl: "https://example.com/skullcrusher.gif",
      targetMuscles: ["triceps"]
    },
    {
      name: "Concentration Curl",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Sit with elbow on inner thigh. Curl dumbbell up towards shoulder.",
      gifUrl: "https://example.com/concentrationcurl.gif",
      targetMuscles: ["biceps"]
    },
    {
      name: "Diamond Push-up",
      equipment: "bodyweight",
      difficulty: "advanced",
      instructions: "Form diamond shape with hands under chest. Do push-up with narrow grip.",
      gifUrl: "https://example.com/diamondpushup.gif",
      targetMuscles: ["triceps", "chest"]
    },
    {
      name: "Overhead Tricep Extension",
      equipment: "cable",
      difficulty: "intermediate",
      instructions: "Stand with back to cable machine. Extend arms overhead.",
      gifUrl: "https://example.com/overheadtricepextension.gif",
      targetMuscles: ["triceps"]
    }
  ],

  // ========================================
  // LOWER ARMS EXERCISES
  // ========================================
  lower_arms: [
    {
      name: "Wrist Curl",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Sit with forearms on thighs. Curl wrists up and down.",
      gifUrl: "https://example.com/wristcurl.gif",
      targetMuscles: ["forearms"]
    },
    {
      name: "Reverse Wrist Curl",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Sit with forearms on thighs. Curl wrists up and down with palms down.",
      gifUrl: "https://example.com/reversewristcurl.gif",
      targetMuscles: ["forearms"]
    },
    {
      name: "Farmer's Walk",
      equipment: "dumbbell",
      difficulty: "intermediate",
      instructions: "Hold heavy dumbbells at sides. Walk while maintaining grip.",
      gifUrl: "https://example.com/farmerswalk.gif",
      targetMuscles: ["forearms", "grip"]
    },
    {
      name: "Plate Pinch",
      equipment: "none",
      difficulty: "intermediate",
      instructions: "Pinch weight plates between fingers and thumb. Hold for time.",
      gifUrl: "https://example.com/platepinch.gif",
      targetMuscles: ["forearms", "grip"]
    },
    {
      name: "Dead Hang",
      equipment: "bodyweight",
      difficulty: "beginner",
      instructions: "Hang from pull-up bar for as long as possible.",
      gifUrl: "https://example.com/deadhang.gif",
      targetMuscles: ["forearms", "grip", "lats"]
    }
  ],

  // ========================================
  // UPPER LEGS EXERCISES
  // ========================================
  upper_legs: [
    {
      name: "Squat",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Stand with barbell on shoulders. Squat down until thighs are parallel to ground.",
      gifUrl: "https://example.com/squat.gif",
      targetMuscles: ["quadriceps", "glutes", "hamstrings"]
    },
    {
      name: "Front Squat",
      equipment: "barbell",
      difficulty: "advanced",
      instructions: "Hold barbell in front of shoulders. Squat down while keeping elbows high.",
      gifUrl: "https://example.com/frontsquat.gif",
      targetMuscles: ["quadriceps", "glutes", "core"]
    },
    {
      name: "Leg Press",
      equipment: "machine",
      difficulty: "beginner",
      instructions: "Sit in leg press machine. Press weight away from body using legs.",
      gifUrl: "https://example.com/legpress.gif",
      targetMuscles: ["quadriceps", "glutes", "hamstrings"]
    },
    {
      name: "Lunge",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Step forward with one leg. Lower body until both knees are bent.",
      gifUrl: "https://example.com/lunge.gif",
      targetMuscles: ["quadriceps", "glutes", "hamstrings"]
    },
    {
      name: "Bulgarian Split Squat",
      equipment: "dumbbell",
      difficulty: "advanced",
      instructions: "Place rear foot on bench behind. Squat down with front leg.",
      gifUrl: "https://example.com/bulgariansplitsquat.gif",
      targetMuscles: ["quadriceps", "glutes", "hamstrings"]
    },
    {
      name: "Romanian Deadlift",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Hold barbell in front. Hinge at hips, keeping legs straight.",
      gifUrl: "https://example.com/romaniandeadlift.gif",
      targetMuscles: ["hamstrings", "glutes", "lower_back"]
    },
    {
      name: "Leg Extension",
      equipment: "machine",
      difficulty: "beginner",
      instructions: "Sit in leg extension machine. Extend legs to straighten knees.",
      gifUrl: "https://example.com/legextension.gif",
      targetMuscles: ["quadriceps"]
    },
    {
      name: "Leg Curl",
      equipment: "machine",
      difficulty: "beginner",
      instructions: "Lie in leg curl machine. Curl legs to bend knees.",
      gifUrl: "https://example.com/legcurl.gif",
      targetMuscles: ["hamstrings"]
    },
    {
      name: "Goblet Squat",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Hold dumbbell at chest level. Squat down while keeping chest up.",
      gifUrl: "https://example.com/gobletsquat.gif",
      targetMuscles: ["quadriceps", "glutes", "core"]
    },
    {
      name: "Step Up",
      equipment: "dumbbell",
      difficulty: "intermediate",
      instructions: "Step up onto bench with one leg. Step down and repeat.",
      gifUrl: "https://example.com/stepup.gif",
      targetMuscles: ["quadriceps", "glutes", "hamstrings"]
    }
  ],

  // ========================================
  // LOWER LEGS EXERCISES
  // ========================================
  lower_legs: [
    {
      name: "Calf Raise",
      equipment: "dumbbell",
      difficulty: "beginner",
      instructions: "Stand with dumbbells at sides. Raise heels up, then lower.",
      gifUrl: "https://example.com/calfraise.gif",
      targetMuscles: ["calves"]
    },
    {
      name: "Seated Calf Raise",
      equipment: "machine",
      difficulty: "beginner",
      instructions: "Sit in calf raise machine. Raise heels up, then lower.",
      gifUrl: "https://example.com/seatedcalfraise.gif",
      targetMuscles: ["calves"]
    },
    {
      name: "Standing Calf Raise",
      equipment: "machine",
      difficulty: "beginner",
      instructions: "Stand in calf raise machine. Raise heels up, then lower.",
      gifUrl: "https://example.com/standingcalfraise.gif",
      targetMuscles: ["calves"]
    },
    {
      name: "Jump Rope",
      equipment: "jump_rope",
      difficulty: "beginner",
      instructions: "Jump rope while maintaining rhythm and form.",
      gifUrl: "https://example.com/jumprope.gif",
      targetMuscles: ["calves", "cardio"]
    },
    {
      name: "Box Jump",
      equipment: "none",
      difficulty: "advanced",
      instructions: "Jump onto box with both feet. Step down and repeat.",
      gifUrl: "https://example.com/boxjump.gif",
      targetMuscles: ["calves", "explosive_power"]
    }
  ],

  // ========================================
  // CORE EXERCISES
  // ========================================
  core: [
    {
      name: "Plank",
      equipment: "bodyweight",
      difficulty: "beginner",
      instructions: "Hold plank position with body straight from head to heels.",
      gifUrl: "https://example.com/plank.gif",
      targetMuscles: ["core", "shoulders"]
    },
    {
      name: "Crunch",
      equipment: "bodyweight",
      difficulty: "beginner",
      instructions: "Lie on back with knees bent. Curl upper body towards knees.",
      gifUrl: "https://example.com/crunch.gif",
      targetMuscles: ["abs"]
    },
    {
      name: "Russian Twist",
      equipment: "dumbbell",
      difficulty: "intermediate",
      instructions: "Sit with knees bent, feet off ground. Twist torso side to side.",
      gifUrl: "https://example.com/russiantwist.gif",
      targetMuscles: ["obliques", "abs"]
    },
    {
      name: "Leg Raise",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Lie on back. Raise legs up to vertical, then lower with control.",
      gifUrl: "https://example.com/legraise.gif",
      targetMuscles: ["abs", "hip_flexors"]
    },
    {
      name: "Mountain Climber",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Start in plank position. Alternate bringing knees to chest.",
      gifUrl: "https://example.com/mountainclimber.gif",
      targetMuscles: ["core", "cardio"]
    },
    {
      name: "Dead Bug",
      equipment: "bodyweight",
      difficulty: "beginner",
      instructions: "Lie on back with arms and legs up. Lower opposite arm and leg.",
      gifUrl: "https://example.com/deadbug.gif",
      targetMuscles: ["core", "stability"]
    },
    {
      name: "Side Plank",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Hold plank position on side with body straight.",
      gifUrl: "https://example.com/sideplank.gif",
      targetMuscles: ["obliques", "shoulders"]
    },
    {
      name: "Bicycle Crunch",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Lie on back. Alternate bringing opposite elbow to opposite knee.",
      gifUrl: "https://example.com/bicyclecrunch.gif",
      targetMuscles: ["abs", "obliques"]
    },
    {
      name: "Hollow Hold",
      equipment: "bodyweight",
      difficulty: "advanced",
      instructions: "Lie on back. Lift shoulders and legs off ground, hold position.",
      gifUrl: "https://example.com/hollowhold.gif",
      targetMuscles: ["core", "abs"]
    },
    {
      name: "Turkish Get-up",
      equipment: "kettlebell",
      difficulty: "advanced",
      instructions: "Complex movement from lying to standing while holding kettlebell overhead.",
      gifUrl: "https://example.com/turkishgetup.gif",
      targetMuscles: ["core", "shoulders", "full_body"]
    }
  ],

  // ========================================
  // CARDIO EXERCISES
  // ========================================
  cardio: [
    {
      name: "Running",
      equipment: "none",
      difficulty: "beginner",
      instructions: "Run at moderate to high intensity for cardiovascular fitness.",
      gifUrl: "https://example.com/running.gif",
      targetMuscles: ["cardio", "legs"]
    },
    {
      name: "Cycling",
      equipment: "none",
      difficulty: "beginner",
      instructions: "Cycle at moderate to high intensity for cardiovascular fitness.",
      gifUrl: "https://example.com/cycling.gif",
      targetMuscles: ["cardio", "legs"]
    },
    {
      name: "Burpee",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Start standing. Drop to push-up position. Do push-up. Jump feet forward. Jump up.",
      gifUrl: "https://example.com/burpee.gif",
      targetMuscles: ["full_body", "cardio"]
    },
    {
      name: "Jumping Jack",
      equipment: "bodyweight",
      difficulty: "beginner",
      instructions: "Jump while raising arms overhead and spreading legs apart.",
      gifUrl: "https://example.com/jumpingjack.gif",
      targetMuscles: ["cardio", "legs"]
    },
    {
      name: "High Knees",
      equipment: "bodyweight",
      difficulty: "beginner",
      instructions: "Run in place while bringing knees up to waist level.",
      gifUrl: "https://example.com/highknees.gif",
      targetMuscles: ["cardio", "legs"]
    },
    {
      name: "Mountain Climber",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Start in plank position. Alternate bringing knees to chest.",
      gifUrl: "https://example.com/mountainclimber.gif",
      targetMuscles: ["core", "cardio"]
    },
    {
      name: "Jump Rope",
      equipment: "jump_rope",
      difficulty: "beginner",
      instructions: "Jump rope while maintaining rhythm and form.",
      gifUrl: "https://example.com/jumprope.gif",
      targetMuscles: ["calves", "cardio"]
    },
    {
      name: "Rowing",
      equipment: "machine",
      difficulty: "intermediate",
      instructions: "Use rowing machine for full-body cardiovascular workout.",
      gifUrl: "https://example.com/rowing.gif",
      targetMuscles: ["cardio", "full_body"]
    },
    {
      name: "Elliptical",
      equipment: "machine",
      difficulty: "beginner",
      instructions: "Use elliptical machine for low-impact cardiovascular workout.",
      gifUrl: "https://example.com/elliptical.gif",
      targetMuscles: ["cardio", "legs"]
    },
    {
      name: "Stair Climber",
      equipment: "machine",
      difficulty: "intermediate",
      instructions: "Use stair climber machine for cardiovascular and leg workout.",
      gifUrl: "https://example.com/stairclimber.gif",
      targetMuscles: ["cardio", "legs"]
    }
  ],

  // ========================================
  // MOBILITY EXERCISES
  // ========================================
  mobility: [
    {
      name: "Hip Flexor Stretch",
      equipment: "none",
      difficulty: "beginner",
      instructions: "Kneel with one foot forward. Lean forward to stretch hip flexor of back leg.",
      gifUrl: "https://example.com/hipflexorstretch.gif",
      targetMuscles: ["hip_flexors", "mobility"]
    },
    {
      name: "Hamstring Stretch",
      equipment: "none",
      difficulty: "beginner",
      instructions: "Sit with legs straight. Reach forward to touch toes.",
      gifUrl: "https://example.com/hamstringstretch.gif",
      targetMuscles: ["hamstrings", "mobility"]
    },
    {
      name: "Shoulder Dislocate",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Hold barbell with wide grip. Move bar from front to back overhead.",
      gifUrl: "https://example.com/shoulderdislocate.gif",
      targetMuscles: ["shoulders", "mobility"]
    },
    {
      name: "Ankle Mobility",
      equipment: "none",
      difficulty: "beginner",
      instructions: "Kneel with toes against wall. Move knee forward while keeping heel down.",
      gifUrl: "https://example.com/anklemobility.gif",
      targetMuscles: ["ankles", "mobility"]
    },
    {
      name: "Thoracic Extension",
      equipment: "foam_roller",
      difficulty: "beginner",
      instructions: "Lie on foam roller under upper back. Extend arms overhead.",
      gifUrl: "https://example.com/thoracicextension.gif",
      targetMuscles: ["upper_back", "mobility"]
    },
    {
      name: "Hip Circle",
      equipment: "none",
      difficulty: "beginner",
      instructions: "Stand on one leg. Circle other leg in circular motion.",
      gifUrl: "https://example.com/hipcircle.gif",
      targetMuscles: ["hips", "mobility"]
    },
    {
      name: "Cat-Cow Stretch",
      equipment: "none",
      difficulty: "beginner",
      instructions: "On hands and knees. Alternate between arching and rounding back.",
      gifUrl: "https://example.com/catcowstretch.gif",
      targetMuscles: ["spine", "mobility"]
    },
    {
      name: "World's Greatest Stretch",
      equipment: "none",
      difficulty: "intermediate",
      instructions: "Step forward into lunge. Place elbow inside front foot. Rotate torso.",
      gifUrl: "https://example.com/worldsgreateststretch.gif",
      targetMuscles: ["full_body", "mobility"]
    },
    {
      name: "Pigeon Pose",
      equipment: "none",
      difficulty: "intermediate",
      instructions: "From downward dog, bring one knee forward. Extend other leg back.",
      gifUrl: "https://example.com/pigeonpose.gif",
      targetMuscles: ["hips", "mobility"]
    },
    {
      name: "Child's Pose",
      equipment: "none",
      difficulty: "beginner",
      instructions: "Kneel and sit back on heels. Extend arms forward and lower chest to ground.",
      gifUrl: "https://example.com/childspose.gif",
      targetMuscles: ["back", "mobility"]
    }
  ],

  // ========================================
  // OLYMPIC LIFTS
  // ========================================
  olympic_lifts: [
    {
      name: "Clean & Jerk",
      equipment: "barbell",
      difficulty: "advanced",
      instructions: "Start with barbell on ground. Clean to shoulders, then jerk overhead. Complete movement with proper form.",
      gifUrl: "https://example.com/cleanjerk.gif",
      targetMuscles: ["full_body", "explosive_power"]
    },
    {
      name: "Snatch",
      equipment: "barbell",
      difficulty: "advanced",
      instructions: "Start with barbell on ground. Explosively lift barbell overhead in one fluid motion.",
      gifUrl: "https://example.com/snatch.gif",
      targetMuscles: ["full_body", "explosive_power"]
    },
    {
      name: "Power Clean",
      equipment: "barbell",
      difficulty: "advanced",
      instructions: "Start with barbell on ground. Explosively clean to shoulders while catching in quarter squat position.",
      gifUrl: "https://example.com/powerclean.gif",
      targetMuscles: ["full_body", "explosive_power"]
    },
    {
      name: "Hang Clean",
      equipment: "barbell",
      difficulty: "advanced",
      instructions: "Start with barbell at mid-thigh level. Explosively clean to shoulders.",
      gifUrl: "https://example.com/hangclean.gif",
      targetMuscles: ["full_body", "explosive_power"]
    },
    {
      name: "Push Press",
      equipment: "barbell",
      difficulty: "intermediate",
      instructions: "Hold barbell at shoulders. Dip slightly and drive barbell overhead using leg drive.",
      gifUrl: "https://example.com/pushpress.gif",
      targetMuscles: ["shoulders", "triceps", "legs"]
    }
  ],

  // ========================================
  // PLYOMETRICS
  // ========================================
  plyometrics: [
    {
      name: "Box Jump",
      equipment: "none",
      difficulty: "advanced",
      instructions: "Stand in front of box. Jump onto box with both feet. Step down and repeat.",
      gifUrl: "https://example.com/boxjump.gif",
      targetMuscles: ["legs", "explosive_power"]
    },
    {
      name: "Jump Squat",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Start in squat position. Explosively jump up, then land softly in squat position.",
      gifUrl: "https://example.com/jumpsquat.gif",
      targetMuscles: ["legs", "explosive_power"]
    },
    {
      name: "Burpee",
      equipment: "bodyweight",
      difficulty: "intermediate",
      instructions: "Start standing. Drop to push-up position. Do push-up. Jump feet forward. Jump up.",
      gifUrl: "https://example.com/burpee.gif",
      targetMuscles: ["full_body", "cardio"]
    },
    {
      name: "Tuck Jump",
      equipment: "bodyweight",
      difficulty: "advanced",
      instructions: "Jump up while bringing knees to chest. Land softly and repeat.",
      gifUrl: "https://example.com/tuckjump.gif",
      targetMuscles: ["legs", "core", "explosive_power"]
    },
    {
      name: "Split Jump",
      equipment: "bodyweight",
      difficulty: "advanced",
      instructions: "Start in lunge position. Jump and switch legs in air. Land in opposite lunge position.",
      gifUrl: "https://example.com/splitjump.gif",
      targetMuscles: ["legs", "explosive_power"]
    },
    {
      name: "Clap Push-up",
      equipment: "bodyweight",
      difficulty: "advanced",
      instructions: "Do push-up with explosive force. Clap hands together at top of movement.",
      gifUrl: "https://example.com/clappushup.gif",
      targetMuscles: ["chest", "triceps", "explosive_power"]
    },
    {
      name: "Medicine Ball Slam",
      equipment: "medicine_ball",
      difficulty: "intermediate",
      instructions: "Hold medicine ball overhead. Slam ball to ground with force. Catch and repeat.",
      gifUrl: "https://example.com/medicineballslam.gif",
      targetMuscles: ["core", "explosive_power"]
    },
    {
      name: "Depth Jump",
      equipment: "none",
      difficulty: "advanced",
      instructions: "Step off box. Immediately jump up upon landing.",
      gifUrl: "https://example.com/depthjump.gif",
      targetMuscles: ["legs", "explosive_power"]
    }
  ],

  // ========================================
  // KETTLEBELL EXERCISES
  // ========================================
  kettlebell: [
    {
      name: "Kettlebell Swing",
      equipment: "kettlebell",
      difficulty: "intermediate",
      instructions: "Stand with feet shoulder-width. Swing kettlebell between legs and up to shoulder height.",
      gifUrl: "https://example.com/kettlebellswing.gif",
      targetMuscles: ["glutes", "hamstrings", "core"]
    },
    {
      name: "Turkish Get-up",
      equipment: "kettlebell",
      difficulty: "advanced",
      instructions: "Complex movement from lying to standing while holding kettlebell overhead.",
      gifUrl: "https://example.com/turkishgetup.gif",
      targetMuscles: ["core", "shoulders", "full_body"]
    },
    {
      name: "Kettlebell Clean",
      equipment: "kettlebell",
      difficulty: "intermediate",
      instructions: "Swing kettlebell up to shoulder level while catching in rack position.",
      gifUrl: "https://example.com/kettlebellclean.gif",
      targetMuscles: ["full_body", "explosive_power"]
    },
    {
      name: "Kettlebell Snatch",
      equipment: "kettlebell",
      difficulty: "advanced",
      instructions: "Swing kettlebell overhead in one fluid motion.",
      gifUrl: "https://example.com/kettlebellsnatch.gif",
      targetMuscles: ["full_body", "explosive_power"]
    },
    {
      name: "Kettlebell Goblet Squat",
      equipment: "kettlebell",
      difficulty: "beginner",
      instructions: "Hold kettlebell at chest level. Squat down while keeping chest up.",
      gifUrl: "https://example.com/kettlebellgobletsquat.gif",
      targetMuscles: ["quadriceps", "glutes", "core"]
    }
  ],

  // ========================================
  // RESISTANCE BAND EXERCISES
  // ========================================
  resistance_band: [
    {
      name: "Band Pull-apart",
      equipment: "resistance_band",
      difficulty: "beginner",
      instructions: "Hold band at shoulder height. Pull band apart while keeping arms straight.",
      gifUrl: "https://example.com/bandpullapart.gif",
      targetMuscles: ["rear_deltoids", "rhomboids"]
    },
    {
      name: "Band Squat",
      equipment: "resistance_band",
      difficulty: "beginner",
      instructions: "Stand on band with feet shoulder-width. Hold handles at shoulders. Squat down.",
      gifUrl: "https://example.com/bandsquat.gif",
      targetMuscles: ["quadriceps", "glutes"]
    },
    {
      name: "Band Row",
      equipment: "resistance_band",
      difficulty: "beginner",
      instructions: "Anchor band at chest height. Pull handles towards chest while keeping elbows close.",
      gifUrl: "https://example.com/bandrow.gif",
      targetMuscles: ["lats", "biceps", "rhomboids"]
    },
    {
      name: "Band Chest Press",
      equipment: "resistance_band",
      difficulty: "beginner",
      instructions: "Anchor band behind back. Press handles forward at chest level.",
      gifUrl: "https://example.com/bandchestpress.gif",
      targetMuscles: ["chest", "triceps"]
    },
    {
      name: "Band Lateral Raise",
      equipment: "resistance_band",
      difficulty: "beginner",
      instructions: "Stand on band with feet shoulder-width. Raise handles out to sides.",
      gifUrl: "https://example.com/bandlateralraise.gif",
      targetMuscles: ["lateral_deltoids"]
    }
  ]
}; 