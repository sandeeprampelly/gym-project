export const programData = [
  {
    id: 1,
    img: "https://imgs.search.brave.com/e9NRpVMx8cIJWz1qiBixsPkNM7vUaqhnd15cr1JJkFw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMwMS5ueXQuY29t/L2ltYWdlcy8yMDIy/LzEwLzA0L3dlbGwv/U1RSRU5HVEgtVFJB/SU5JTkctQkVHSU5O/RVJTOC9TVFJFTkdU/SC1UUkFJTklORy1C/RUdJTk5FUlM4LWFy/dGljbGVMYXJnZS5q/cGc_cXVhbGl0eT03/NSZhdXRvPXdlYnAm/ZGlzYWJsZT11cHNj/YWxl",
    title: "Strength Training",
    tag: "Hypertrophy & Power",
    schedule: "4–5 Days / Week",
    description:
      "Build dense lean muscle and raw strength with structured compound lifts and coach form checks.",
  },
  {
    id: 2,
    img: "https://imgs.search.brave.com/N3UqXoBYHwBiinsGQjJ1qebtHXmjj4NTOETPOUCcoxk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi95b3Vu/Zy1hdHRyYWN0aXZl/LXdvbWFuLXByYWN0/aWNpbmcteW9nYS1k/b2luZy1zaWRlLWNy/YW5lLXBvc2UtZGFy/ay1yb29tLXBhcnN2/YS1iYWthc2FuYS1l/eGVyY2lzZS1iYWxh/bmNlLXJlY3JlYXRp/b24tY29uY2VwdC0x/NjA0NzA2ODcuanBn",
    title: "Yoga & Flexibility",
    tag: "Mobility & Recovery",
    schedule: "3 Days / Week",
    description:
      "Improve joint range of motion, posture, and mind-muscle recovery between heavy lifting days.",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
    title: "Nutrition Plans",
    tag: "Fuel & Macros",
    schedule: "Daily Guidance",
    description:
      "Hit exact protein and calorie targets with practical meal structures tailored to bulk or cut.",
  },
];

export const trainerData = [
  {
    id: 1,
    img: "https://imgs.search.brave.com/nXGxR5lS92ZRo9nVnrIgUADGB6eda9_lpqp43QeNM3E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/c3RhdHVzcXVlZW4u/Y29tL2RwaW1hZ2Vz/L3RodW1ibmFpbC9w/aG90bzUtMzYzLmpw/Zw",
    name: "Sandeep",
    role: "Strength & Conditioning Coach",
    experience: "6+ Years Experience",
  },
  {
    id: 2,
    img: "https://imgs.search.brave.com/55l1JLBwSFPWfY6hCdJG2puaYKEL9xJu0OqnEMnTICc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNTM5/MjU5NDkxL3Bob3Rv/L2JpY2Vwcy1jdXJs/LmpwZz9zPTYxMng2/MTImdz0wJms9MjAm/Yz02TXRoLTF2YmV6/WkNwVXRGWXhlUjFm/MXgzOEpxQlRtVThV/ZXBzek8yemRrPQ",
    name: "Sai Rakshith",
    role: "Cardio & HIIT Specialist",
    experience: "5+ Years Experience",
  },
  {
    id: 3,
    img: "https://imgs.search.brave.com/UMyc-3oA6kjbY1LuNeqqHhcVMDc84VN5cdB5GrrJsgc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9zdHJvbmctbXVz/Y3VsYXItbWFuLXdv/cmtzLW91dC1wdXNo/aW5nLXVwLWV4Y2Vy/Y2lzZS1neW0tZXhl/cmNpc2VzLXRyaWNl/cHMtY3Jvc3NmaXQt/c3BvcnQtaGVhbHRo/eS1saWZlc3R5bGUt/Y29uY2VwdF8yNjUy/MjMtMTIxOTUzLmpw/Zz9zZW10PWFpc19o/eWJyaWQmdz03NDAm/cT04MA",
    name: "Akshith",
    role: "Functional Training & Nutrition Coach",
    experience: "5+ Years Experience",
  },
  {
    id: 4,
    img: "https://imgs.search.brave.com/NDU-2_ol9PZ-iG3sW3F53aPbYGGSSu38PhzAnTwwuFQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzE5Lzg3/LzAwLzE5ODcwMDQw/NmNhZGMwZTc3Y2Iw/YTE0Y2JlNzVjMmIy/LmpwZw",
    name: "Charan",
    role: "Yoga & Mobility Expert",
    experience: "4+ Years Experience",
  },
];

export const bodyBuildingZones = [
  {
    id: 'chest-triceps',
    label: 'Chest & Triceps',
    splitDay: 'Push Day (Upper Front)',
    focusSummary: 'Build upper-chest fullness, pressing power, and horseshoe triceps definition.',
    targetMuscles: ['Upper & Mid Pectorals', 'Anterior Deltoids', 'Triceps Lateral & Long Head'],
    weeklySets: '14–18 working sets / week',
    exercises: [
      {
        name: 'Incline Dumbbell Press',
        setsReps: '4 sets × 8–10 reps',
        rest: '90s rest',
        cue: 'Keep elbows tucked at ~45° and control the 2-second lower.',
      },
      {
        name: 'Flat Barbell Bench Press',
        setsReps: '4 sets × 6–8 reps',
        rest: '2 min rest',
        cue: 'Retract shoulder blades into the bench and drive feet into the floor.',
      },
      {
        name: 'Cable Chest Flyes',
        setsReps: '3 sets × 12–15 reps',
        rest: '60s rest',
        cue: 'Squeeze hands together at chest level for a full 1-second peak contraction.',
      },
      {
        name: 'Overhead Rope Triceps Extension',
        setsReps: '3 sets × 10–12 reps',
        rest: '60s rest',
        cue: 'Stretch the long head behind your head without flaring elbows wide.',
      },
    ],
  },
  {
    id: 'back-biceps',
    label: 'Back & Biceps',
    splitDay: 'Pull Day (V-Taper & Arms)',
    focusSummary: 'Develop lat width, mid-back thickness, strong posture, and bicep peak.',
    targetMuscles: ['Latissimus Dorsi', 'Rhomboids & Traps', 'Biceps Brachii & Brachialis'],
    weeklySets: '16–20 working sets / week',
    exercises: [
      {
        name: 'Wide-Grip Lat Pulldown / Pull-Ups',
        setsReps: '4 sets × 8–12 reps',
        rest: '90s rest',
        cue: 'Pull elbows down toward your hips instead of pulling with your hands.',
      },
      {
        name: 'Chest-Supported Barbell or Dumbbell Row',
        setsReps: '4 sets × 8–10 reps',
        rest: '90s rest',
        cue: 'Pause at the top and squeeze your shoulder blades together.',
      },
      {
        name: 'Face Pulls (Rope)',
        setsReps: '3 sets × 15 reps',
        rest: '60s rest',
        cue: 'Pull rope toward forehead with thumbs pointing back for rear-delt health.',
      },
      {
        name: 'Incline Dumbbell Curl',
        setsReps: '3 sets × 10–12 reps',
        rest: '60s rest',
        cue: 'Keep upper arms locked behind your torso for maximum bicep stretch.',
      },
    ],
  },
  {
    id: 'legs-glutes',
    label: 'Legs & Glutes',
    splitDay: 'Lower Body Power Day',
    focusSummary: 'Drive lower-body hypertrophy, natural hormone support, and athletic stability.',
    targetMuscles: ['Quadriceps', 'Hamstrings', 'Glutes & Calves'],
    weeklySets: '16–20 working sets / week',
    exercises: [
      {
        name: 'Barbell Back Squat / Hack Squat',
        setsReps: '4 sets × 6–10 reps',
        rest: '2 min rest',
        cue: 'Brace your core before descending; track knees in line with toes.',
      },
      {
        name: 'Romanian Deadlift (RDL)',
        setsReps: '4 sets × 8–10 reps',
        rest: '90s rest',
        cue: 'Push hips straight back with a slight knee bend until hamstrings load.',
      },
      {
        name: 'Walking Lunges or Leg Press',
        setsReps: '3 sets × 12 reps / leg',
        rest: '75s rest',
        cue: 'Drive through the mid-foot and keep torso upright.',
      },
      {
        name: 'Standing Calf Raises',
        setsReps: '4 sets × 12–15 reps',
        rest: '45s rest',
        cue: 'Pause 2 seconds at the bottom stretch before exploding onto toes.',
      },
    ],
  },
  {
    id: 'shoulders-core',
    label: 'Shoulders & Core',
    splitDay: 'Sculpt & Stability Day',
    focusSummary: 'Create broad 3D shoulder caps and a tight, resilient midsection.',
    targetMuscles: ['Lateral & Rear Deltoids', 'Rectus Abdominis', 'Obliques & Transverse Core'],
    weeklySets: '12–16 working sets / week',
    exercises: [
      {
        name: 'Seated Dumbbell Shoulder Press',
        setsReps: '4 sets × 8–10 reps',
        rest: '90s rest',
        cue: 'Keep ribs stacked over pelvis and avoid overarching your lower back.',
      },
      {
        name: 'Cable or Dumbbell Lateral Raises',
        setsReps: '4 sets × 12–15 reps',
        rest: '60s rest',
        cue: 'Lead with elbows slightly forward in the scapular plane.',
      },
      {
        name: 'Hanging Leg Raises',
        setsReps: '3 sets × 10–15 reps',
        rest: '60s rest',
        cue: 'Curl pelvis upward toward ribs instead of swinging legs with momentum.',
      },
      {
        name: 'Weighted Cable Crunch / Plank Hold',
        setsReps: '3 sets × 15 reps or 60s',
        rest: '45s rest',
        cue: 'Exhale hard at peak contraction to engage deep abdominal fibers.',
      },
    ],
  },
];

export const goalMeta = {
  muscle: {
    label: 'Build Muscle (Clean Bulk)',
    calorieOffset: 300,
    proteinPerKg: 2.0,
    splitName: 'Push / Pull / Legs / Upper',
    cardioTip: '2 × 20 min low-impact incline walks weekly for heart health without burning surplus.',
  },
  fatloss: {
    label: 'Fat Loss & Lean Definition',
    calorieOffset: -450,
    proteinPerKg: 2.2,
    splitName: 'Upper / Lower + Metabolic Conditioning',
    cardioTip: '8,500–10,000 daily steps + 2 short HIIT sessions per week.',
  },
  strength: {
    label: 'Strength & Athletic Power',
    calorieOffset: 150,
    proteinPerKg: 1.9,
    splitName: 'Heavy Compound 4-Day Split',
    cardioTip: '2 × 15 min sled pushes or rowing sprints for explosive conditioning.',
  },
  recomp: {
    label: 'Body Recomposition (Tone + Muscle)',
    calorieOffset: 0,
    proteinPerKg: 2.1,
    splitName: 'Full-Body / Upper-Lower Hybrid',
    cardioTip: '3 × 25 min Zone-2 cycling or brisk walking on recovery days.',
  },
};
