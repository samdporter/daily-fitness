// Fixed programmes. Add a profile with its own weeks (Monday–Sunday), anchor Monday and recovery session ID.\n// Exercise tuple: name, sets, initial target, upper target, units, progression allowed, instructions.\nwindow.FITNESS = {
  "exercises": {
    "warm": [
      "Warm-up",
      1,
      4,
      4,
      "min",
      false,
      "Easy marching and comfortable joint movement."
    ],
    "cool": [
      "Gentle mobility",
      1,
      4,
      4,
      "min",
      false,
      "Choose comfortable movements; do not force a stretch."
    ],
    "pull": [
      "Pull-ups",
      3,
      4,
      8,
      "reps",
      true,
      "Overhand grip; use assistance if needed. Avoid swinging."
    ],
    "push": [
      "Press-ups",
      3,
      8,
      15,
      "reps",
      true,
      "Keep trunk straight; elevate hands if needed."
    ],
    "chair": [
      "Chair squats",
      2,
      8,
      12,
      "reps",
      false,
      "Use a stable chair and comfortable depth; support yourself if needed."
    ],
    "bridge": [
      "Glute bridges",
      2,
      12,
      15,
      "reps",
      false,
      "Lift hips without arching lower back."
    ],
    "dead": [
      "Dead bugs",
      2,
      8,
      12,
      "each side",
      false,
      "Extend opposite arm and leg slowly; keep trunk stable."
    ],
    "chin": [
      "Chin-ups",
      3,
      4,
      8,
      "reps",
      true,
      "Underhand grip; use assistance if needed. Avoid swinging."
    ],
    "pike": [
      "Pike press-ups",
      3,
      6,
      12,
      "reps",
      true,
      "Hips high; lower head with control. Use easier incline if needed."
    ],
    "shallow": [
      "Supported shallow squats",
      2,
      10,
      12,
      "reps",
      false,
      "Hold sturdy support; use comfortable depth."
    ],
    "hinge": [
      "Hip hinges",
      2,
      10,
      15,
      "reps",
      false,
      "Soft knees; move hips back; keep spine comfortable."
    ],
    "bird": [
      "Bird dogs",
      2,
      8,
      12,
      "each side",
      false,
      "Extend opposite limbs without rotating pelvis. Shorten range if needed."
    ],
    "abduct": [
      "Standing hip abduction",
      2,
      12,
      15,
      "each side",
      false,
      "Hold support; keep pelvis level and toes forward."
    ],
    "raise": [
      "Straight-leg raises",
      2,
      10,
      15,
      "each side",
      false,
      "Lie on back with one knee bent; lift the other straight leg slowly."
    ],
    "calf": [
      "Calf raises",
      2,
      15,
      20,
      "reps",
      false,
      "Use support; slowly lift and lower heels."
    ],
    "rotate": [
      "90/90 hip rotations",
      1,
      2,
      2,
      "min",
      false,
      "Use hands for support. Do not force the knees down. Skip if painful."
    ],
    "flexor": [
      "Hip flexor stretch",
      2,
      30,
      30,
      "sec each side",
      false,
      "Standing split stance; gently tuck pelvis, avoid arching back."
    ],
    "adductor": [
      "Adductor rock-backs",
      1,
      2,
      2,
      "min",
      false,
      "On hands and knees, extend one leg sideways and gently rock back. Skip if painful."
    ],
    "ankle": [
      "Ankle dorsiflexion",
      1,
      2,
      2,
      "min",
      false,
      "Move knee towards wall while keeping heel down; stay comfortable."
    ],
    "cat": [
      "Cat-cow",
      1,
      2,
      2,
      "min",
      false,
      "Gently flex and extend spine within comfortable range."
    ],
    "walk": [
      "Easy walk",
      1,
      20,
      20,
      "min",
      false,
      "Walk at a comfortable pace; shorten or skip if symptoms worsen."
    ],
    "gentle": [
      "Gentle movement",
      1,
      10,
      10,
      "min",
      false,
      "Choose only movements that do not worsen symptoms. Rest instead if needed."
    ]
  },
  "sessions": {
    "A": {
      "name": "Strength A",
      "minutes": 30,
      "ids": [
        "warm",
        "pull",
        "push",
        "chair",
        "bridge",
        "dead",
        "cool"
      ],
      "note": "Alternate pulling and pressing sets; rest around 60 seconds between pairs. Strength block: 22 min. Stop at 30 min, even if unfinished."
    },
    "B": {
      "name": "Strength B",
      "minutes": 30,
      "ids": [
        "warm",
        "chin",
        "pike",
        "shallow",
        "hinge",
        "bird",
        "cool"
      ],
      "note": "Alternate pulling and pressing sets. Strength block: 22 min. Leave 2–3 reps in reserve; lower-body work should remain easy."
    },
    "R": {
      "name": "Mobility & strength",
      "minutes": 30,
      "ids": [
        "abduct",
        "bridge",
        "raise",
        "calf",
        "bird",
        "rotate",
        "flexor",
        "adductor",
        "ankle",
        "cat"
      ],
      "note": "20 min controlled strength, then about 10 min gentle mobility. Keep intensity low; do not force stretches."
    },
    "W": {
      "name": "Active recovery",
      "minutes": 30,
      "ids": [
        "walk",
        "rotate",
        "flexor",
        "adductor",
        "ankle",
        "cat"
      ],
      "note": "20 min easy walking plus about 10 min mobility. Skip movements that provoke symptoms."
    },
    "E": {
      "name": "Optional gentle recovery",
      "minutes": 30,
      "ids": [
        "walk",
        "gentle"
      ],
      "note": "Only do comfortable activity; rest instead if necessary. Persistent or worsening symptoms warrant physiotherapy assessment. This is not a replacement for medical advice."
    }
  },
  "profiles": [
    {
      "id": "personal",
      "name": "Me",
      "weeks": [
        [
          "A",
          "R",
          "B",
          "R",
          "A",
          "W",
          "W"
        ],
        [
          "B",
          "R",
          "A",
          "R",
          "B",
          "W",
          "W"
        ]
      ],
      "recovery": "E",
      "anchor": "2026-11-30"
    }
  ]
};
