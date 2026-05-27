// data.js — Default disease dataset
// Edit this file to change the initial diseases,
// or use the Manage tab in the app to add/edit/delete via the UI.

const DEFAULT_DISEASES = [
  {
    id: "1",
    name: "Diabetes",
    category: "Metabolic",
    color: "#1D9E75",
    icdCode: "E11 / E10",
    definition: "A chronic condition where the body cannot properly regulate blood sugar (glucose) levels, either because it doesn't produce enough insulin (Type 1) or can't use insulin effectively (Type 2).",
    symptoms: ["Frequent urination", "Excessive thirst", "Unexplained weight loss", "Blurry vision", "Slow-healing wounds", "Fatigue", "Numbness in hands/feet"],
    treatments: ["Insulin therapy", "Metformin", "Blood sugar monitoring", "Dietary control", "Regular exercise", "GLP-1 agonists"],
    prevention: ["Healthy diet", "Regular physical activity", "Maintain healthy weight", "Avoid sugary drinks", "Annual screening"],
    seeDoctor: "If you notice frequent urination, unusual thirst, sudden weight loss, or blurry vision. Seek emergency care if blood sugar is dangerously high (hyperglycemia) or low (hypoglycemia)."
  },
  {
    id: "2",
    name: "Hypertension",
    category: "Cardiovascular",
    color: "#E24B4A",
    icdCode: "I10",
    definition: "Known as the 'silent killer,' hypertension is a condition where blood pressure is consistently ≥130/80 mmHg, straining the heart and blood vessels and increasing the risk of stroke and heart attack.",
    symptoms: ["Often no symptoms", "Headaches", "Shortness of breath", "Nosebleeds", "Dizziness", "Chest pain", "Vision problems"],
    treatments: ["ACE inhibitors", "Beta-blockers", "Diuretics", "Calcium channel blockers", "Low-sodium diet", "Lifestyle changes"],
    prevention: ["Reduce salt intake", "Quit smoking", "Limit alcohol", "Exercise regularly", "Manage stress", "Monitor BP regularly"],
    seeDoctor: "If BP readings consistently exceed 130/80 mmHg, or immediately for chest pain, severe headache, vision changes, or difficulty breathing."
  },
  {
    id: "3",
    name: "Asthma",
    category: "Respiratory",
    color: "#378ADD",
    icdCode: "J45",
    definition: "A chronic respiratory disease where airways become inflamed and narrow, making breathing difficult. Episodes can be triggered by allergens, exercise, cold air, smoke, or emotional stress.",
    symptoms: ["Wheezing", "Shortness of breath", "Chest tightness", "Night cough", "Difficulty sleeping", "Rapid breathing"],
    treatments: ["Rescue inhalers (albuterol)", "Corticosteroid inhalers", "Leukotriene modifiers", "Bronchodilators", "Biologics (severe)", "Allergy medications"],
    prevention: ["Avoid triggers", "Monitor air quality", "Use air purifiers", "No smoking", "Follow asthma action plan", "Annual flu vaccine"],
    seeDoctor: "If symptoms worsen, if your rescue inhaler is needed more than twice a week, or during a severe attack where breathing becomes very difficult — call emergency services immediately."
  },
  {
    id: "4",
    name: "Pneumonia",
    category: "Infectious",
    color: "#7F77DD",
    icdCode: "J18",
    definition: "An infection that inflames the air sacs (alveoli) in one or both lungs, which may fill with fluid or pus. Caused by bacteria, viruses, or fungi, it can be life-threatening especially in the elderly or immunocompromised.",
    symptoms: ["Chest pain when breathing", "Cough with phlegm", "High fever and chills", "Shortness of breath", "Fatigue", "Nausea", "Confusion in elderly"],
    treatments: ["Antibiotics (bacterial)", "Antivirals (viral)", "Antifungals (fungal)", "Rest and fluids", "Fever reducers", "Hospitalization if severe"],
    prevention: ["Pneumonia vaccine", "Annual flu vaccine", "Good hand hygiene", "Quit smoking", "Healthy immune system"],
    seeDoctor: "Immediately for high fever (>39°C), difficulty breathing, blue-tinted lips, or confusion. Elderly and children require prompt medical evaluation."
  },
  {
    id: "5",
    name: "Dengue Fever",
    category: "Infectious",
    color: "#639922",
    icdCode: "A97",
    definition: "A mosquito-borne viral infection caused by the dengue virus, transmitted by Aedes mosquitoes. It is endemic in tropical regions including the Philippines and can progress to severe dengue with fatal complications.",
    symptoms: ["High fever (40°C)", "Severe headache", "Pain behind eyes", "Joint and muscle pain", "Nausea", "Skin rash", "Mild bleeding"],
    treatments: ["Paracetamol for fever", "Oral rehydration", "IV fluids if severe", "Hospital monitoring", "Avoid NSAIDs/aspirin", "Platelet transfusion if needed"],
    prevention: ["Mosquito repellent", "Wear long clothing", "Remove standing water", "Mosquito nets", "Dengvaxia vaccine", "Screen windows and doors"],
    seeDoctor: "Immediately if fever persists more than 3 days, severe abdominal pain, persistent vomiting, bleeding from any site, or extreme fatigue. Dengue can be fatal if untreated."
  },
  {
    id: "6",
    name: "Tuberculosis",
    category: "Infectious",
    color: "#888780",
    icdCode: "A15",
    definition: "A serious airborne bacterial infection caused by Mycobacterium tuberculosis, primarily affecting the lungs. It is one of the top infectious killers globally and requires a full course of antibiotic treatment.",
    symptoms: ["Persistent cough (3+ weeks)", "Coughing blood", "Chest pain", "Unexplained weight loss", "Night sweats", "Fever", "Extreme fatigue"],
    treatments: ["DOTS therapy (6 months)", "Isoniazid", "Rifampin", "Pyrazinamide", "Ethambutol", "MDR-TB regimens"],
    prevention: ["BCG vaccine", "Good ventilation", "TB testing for high-risk", "Early detection", "Masks in risk areas", "Complete full treatment"],
    seeDoctor: "If you have a cough lasting more than 3 weeks, coughing blood, night sweats, or unexplained weight loss. Contact tracing is essential for people exposed to active TB cases."
  },
  {
    id: "7",
    name: "Migraine",
    category: "Neurological",
    color: "#BA7517",
    icdCode: "G43",
    definition: "A neurological disorder characterized by recurrent, severe headaches often on one side of the head, frequently accompanied by nausea, vomiting, and extreme sensitivity to light and sound.",
    symptoms: ["Intense throbbing headache", "Nausea and vomiting", "Light sensitivity", "Sound sensitivity", "Visual aura", "Dizziness", "Neck stiffness"],
    treatments: ["Triptans (sumatriptan)", "NSAIDs (ibuprofen)", "Anti-nausea medication", "Beta-blockers (preventive)", "CGRP antagonists", "Botox injections"],
    prevention: ["Identify triggers", "Regular sleep schedule", "Stay hydrated", "Stress management", "Limit caffeine", "Magnesium supplements"],
    seeDoctor: "For the sudden 'worst headache of your life,' headache with fever and stiff neck, headache after head injury, or if migraines are disabling your daily activities."
  },
  {
    id: "8",
    name: "Anemia",
    category: "Blood",
    color: "#D4537E",
    icdCode: "D64.9",
    definition: "A condition where the body lacks enough healthy red blood cells to carry adequate oxygen to tissues. The most common cause is iron deficiency, often seen in women of reproductive age and children.",
    symptoms: ["Extreme fatigue", "Weakness", "Pale or yellowish skin", "Irregular heartbeat", "Shortness of breath", "Dizziness", "Cold hands/feet", "Brittle nails"],
    treatments: ["Iron supplements", "Vitamin B12 injections", "Folic acid", "Blood transfusion", "Treating underlying cause", "Dietary changes"],
    prevention: ["Iron-rich diet", "Vitamin C to boost absorption", "Regular blood tests", "Prenatal vitamins", "Treat bleeding causes"],
    seeDoctor: "For extreme fatigue, pale skin, irregular heartbeat, or shortness of breath. Urgent care for severe symptoms like chest pain or fainting."
  },
  {
    id: "9",
    name: "Stroke",
    category: "Neurological",
    color: "#993556",
    icdCode: "I63 / I61",
    definition: "A medical emergency where blood supply to part of the brain is suddenly cut off (ischemic) or a blood vessel bursts (hemorrhagic). Brain cells die rapidly and immediate treatment is critical to limit damage.",
    symptoms: ["Sudden face drooping", "Arm weakness", "Speech difficulty", "Severe sudden headache", "Vision problems", "Confusion", "Loss of balance"],
    treatments: ["tPA clot-busting (ischemic)", "Mechanical thrombectomy", "Blood pressure control", "Surgery (hemorrhagic)", "Rehabilitation therapy", "Antiplatelet drugs"],
    prevention: ["Control blood pressure", "Quit smoking", "Manage diabetes", "Exercise regularly", "Healthy diet", "Treat atrial fibrillation"],
    seeDoctor: "CALL EMERGENCY IMMEDIATELY. Use FAST: Face drooping, Arm weakness, Speech difficulty, Time to call for help. Every single minute counts in stroke treatment."
  },
  {
    id: "10",
    name: "COVID-19",
    category: "Infectious",
    color: "#185FA5",
    icdCode: "U07.1",
    definition: "An infectious respiratory disease caused by the SARS-CoV-2 coronavirus. It ranges from mild illness to severe pneumonia, multi-organ failure, and long COVID, a condition with symptoms persisting for weeks or months.",
    symptoms: ["Fever or chills", "Cough", "Shortness of breath", "Fatigue", "Body aches", "Loss of taste/smell", "Sore throat", "Headache"],
    treatments: ["Antivirals (Paxlovid, Remdesivir)", "Supportive care", "Oxygen therapy", "Corticosteroids (severe)", "Rest and hydration"],
    prevention: ["Vaccination", "Wear masks", "Hand hygiene", "Ventilate rooms", "Avoid crowded places", "Isolate if symptomatic"],
    seeDoctor: "If you have difficulty breathing, persistent chest pain, confusion, or oxygen saturation below 95%. Seek emergency care immediately for severe symptoms."
  }
];
