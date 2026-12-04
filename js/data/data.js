/* ==========================================================================
   SEBA SETU — BANGLADESH MOCK DOMAIN DATA & DESIGN TOKEN METADATA
   ========================================================================== */

(function (global) {
  const DOCTORS = [
    {
      id: "doc-1",
      initials: "FR",
      name: "Dr. Farhana Rahman",
      bmdcId: "BM&DC A-48219",
      spec: "Cardiologist",
      degrees: "MBBS, MD (Cardiology), FCPS",
      hospitalId: "hosp-1",
      hospital: "Evercare Hospital Dhaka",
      area: "Bashundhara",
      fee: 1200,
      onlineFee: 1000,
      feeText: "৳1,200",
      nextSlot: "10:30 AM",
      availability: "Today",
      acceptingBookings: true,
      scheduleDays: ["Sat", "Sun", "Tue", "Thu"],
      availableDates: ["2026-12-02", "2026-12-03", "2026-12-05"],
      slots: ["10:30 AM", "11:45 AM", "04:00 PM"],
      mode: ["In-person", "Online"],
      rating: "4.9",
      experience: "14 yrs",
      bio: "Senior interventional cardiologist focusing on hypertension, lipid disorders, and preventive cardiac care."
    },
    {
      id: "doc-2",
      initials: "MH",
      name: "Dr. Mahmud Hasan",
      bmdcId: "BM&DC A-51304",
      spec: "Medicine Specialist",
      degrees: "MBBS, FCPS (Medicine), MACP",
      hospitalId: "hosp-2",
      hospital: "Square Hospital",
      area: "Panthapath",
      fee: 900,
      onlineFee: 750,
      feeText: "৳900",
      nextSlot: "11:00 AM",
      availability: "Today",
      acceptingBookings: true,
      scheduleDays: ["Sun", "Mon", "Wed", "Thu"],
      availableDates: ["2026-12-02", "2026-12-04", "2026-12-06"],
      slots: ["11:00 AM", "01:00 PM", "05:30 PM"],
      mode: ["In-person", "Online"],
      rating: "4.8",
      experience: "11 yrs",
      bio: "Internal medicine consultant managing fever syndromes, diabetes, thyroid care, and adult chronic conditions."
    },
    {
      id: "doc-3",
      initials: "NJ",
      name: "Dr. Nusrat Jahan",
      bmdcId: "BM&DC A-57890",
      spec: "Dermatologist",
      degrees: "MBBS, DDV, MCPS",
      hospitalId: "hosp-3",
      hospital: "United Hospital",
      area: "Gulshan",
      fee: 1000,
      onlineFee: 850,
      feeText: "৳1,000",
      nextSlot: "12:30 PM",
      availability: "Tomorrow",
      acceptingBookings: true,
      scheduleDays: ["Sat", "Mon", "Wed"],
      availableDates: ["2026-12-03", "2026-12-05"],
      slots: ["12:30 PM", "03:00 PM", "06:00 PM"],
      mode: ["Online"],
      rating: "4.9",
      experience: "9 yrs",
      bio: "Clinical dermatologist treating eczema, fungal infections, allergic skin reactions, and hair disorders."
    },
    {
      id: "doc-4",
      initials: "AH",
      name: "Dr. Arif Hossain",
      bmdcId: "BM&DC A-39412",
      spec: "Neurologist",
      degrees: "MBBS, MD (Neurology)",
      hospitalId: "hosp-4",
      hospital: "Labaid Specialized Hospital",
      area: "Dhanmondi",
      fee: 1500,
      onlineFee: 1500,
      feeText: "৳1,500",
      nextSlot: "02:00 PM",
      availability: "Weekend",
      acceptingBookings: true,
      scheduleDays: ["Fri", "Sat"],
      availableDates: ["2026-12-04", "2026-12-05"],
      slots: ["02:00 PM", "04:30 PM", "07:00 PM"],
      mode: ["In-person"],
      rating: "4.7",
      experience: "16 yrs",
      bio: "Neurology consultant specialising in migraine, stroke rehabilitation, neuropathy, and seizure management."
    },
    {
      id: "doc-5",
      initials: "ST",
      name: "Dr. Samira Tasnim",
      bmdcId: "BM&DC A-49201",
      spec: "Gynaecologist",
      degrees: "MBBS, FCPS (Obs & Gynae)",
      hospitalId: "hosp-5",
      hospital: "Ibn Sina Specialized Hospital",
      area: "Dhanmondi",
      fee: 1000,
      onlineFee: 800,
      feeText: "৳1,000",
      nextSlot: "04:00 PM",
      availability: "Today",
      acceptingBookings: true,
      scheduleDays: ["Sat", "Sun", "Tue", "Wed"],
      availableDates: ["2026-12-02", "2026-12-03"],
      slots: ["04:00 PM", "05:30 PM", "07:30 PM"],
      mode: ["In-person", "Online"],
      rating: "4.9",
      experience: "12 yrs",
      bio: "Obstetrics and gynaecology specialist supporting antenatal care, PCOS management, and maternal wellness."
    },
    {
      id: "doc-6",
      initials: "RK",
      name: "Dr. Rafiqul Karim",
      bmdcId: "BM&DC A-33108",
      spec: "Paediatrician",
      degrees: "MBBS, DCH, FCPS",
      hospitalId: "hosp-2",
      hospital: "Square Hospital",
      area: "Panthapath",
      fee: 700,
      onlineFee: 600,
      feeText: "৳700",
      nextSlot: "05:30 PM",
      availability: "Tomorrow",
      acceptingBookings: true,
      scheduleDays: ["Sun", "Mon", "Thu", "Sat"],
      availableDates: ["2026-12-03", "2026-12-06"],
      slots: ["09:30 AM", "05:30 PM", "07:00 PM"],
      mode: ["In-person", "Online"],
      rating: "4.8",
      experience: "18 yrs",
      bio: "Senior child health specialist focused on paediatric nutrition, immunization, and neonatal follow-ups."
    }
  ];

  const HOSPITALS = [
    {
      id: "hosp-1",
      name: "Evercare Hospital Dhaka",
      area: "Bashundhara R/A",
      address: "Plot 81, Block E, Bashundhara R/A, Dhaka 1229",
      beds: 18, bedsTotal: 120,
      icu: 4, icuTotal: 16,
      ccu: 2, ccuTotal: 10,
      hdu: 3, hduTotal: 12,
      nicu: 2, nicuTotal: 8,
      specialisations: ["Cardiology", "Neurology", "Trauma & Emergency", "Paediatrics"],
      facilities: ["ICU", "CCU", "HDU", "NICU", "24/7 Emergency", "Cath Lab"],
      serviceStatuses: { "24/7 Emergency": "Operational", "Cath Lab": "Operational", "Diagnostic Lab": "Operational", "Ambulance Dispatch": "Operational" },
      phone: "10678",
      emergency: "24/7 Trauma & Cardiac ER"
    },
    {
      id: "hosp-2",
      name: "Square Hospital",
      area: "Panthapath",
      address: "18/F Bir Uttam Qazi Nuruzzaman Sarak, Panthapath, Dhaka 1205",
      beds: 12, bedsTotal: 100,
      icu: 3, icuTotal: 14,
      ccu: 1, ccuTotal: 8,
      hdu: 2, hduTotal: 10,
      nicu: 1, nicuTotal: 6,
      specialisations: ["Medicine", "Cardiology", "Neurology", "Paediatrics"],
      facilities: ["ICU", "CCU", "HDU", "NICU", "24/7 Emergency", "Stroke Unit"],
      serviceStatuses: { "24/7 Emergency": "Operational", "Stroke Unit": "Operational", "Diagnostic Lab": "Operational", "Ambulance Dispatch": "Operational" },
      phone: "10616",
      emergency: "24/7 Emergency & Stroke Unit"
    },
    {
      id: "hosp-3",
      name: "United Hospital",
      area: "Gulshan 2",
      address: "Plot 15, Road 71, Gulshan 2, Dhaka 1212",
      beds: 8, bedsTotal: 90,
      icu: 2, icuTotal: 12,
      ccu: 2, ccuTotal: 8,
      hdu: 1, hduTotal: 8,
      nicu: 2, nicuTotal: 6,
      specialisations: ["Cardiology", "Dermatology", "Medicine", "Paediatrics"],
      facilities: ["ICU", "CCU", "HDU", "NICU", "24/7 Emergency"],
      serviceStatuses: { "24/7 Emergency": "Operational", "Diagnostic Lab": "Operational", "Ambulance Dispatch": "Operational" },
      phone: "10666",
      emergency: "24/7 Emergency Care"
    },
    {
      id: "hosp-4",
      name: "Labaid Specialized Hospital",
      area: "Dhanmondi",
      address: "House 06, Road 04, Dhanmondi, Dhaka 1205",
      beds: 6, bedsTotal: 75,
      icu: 1, icuTotal: 10,
      ccu: 1, ccuTotal: 8,
      hdu: 2, hduTotal: 8,
      nicu: 0, nicuTotal: 0,
      specialisations: ["Cardiology", "Neurology", "Trauma & Emergency"],
      facilities: ["ICU", "CCU", "HDU", "24/7 Emergency", "Cardiac Diagnostic"],
      serviceStatuses: { "24/7 Emergency": "Operational", "Cardiac Diagnostic": "Operational", "Ambulance Dispatch": "Limited" },
      phone: "10606",
      emergency: "24/7 Cardiac Diagnostic & ER"
    },
    {
      id: "hosp-5",
      name: "Ibn Sina Specialized Hospital",
      area: "Dhanmondi",
      address: "House 68, Road 15/A, Dhanmondi, Dhaka 1209",
      beds: 14, bedsTotal: 85,
      icu: 2, icuTotal: 10,
      ccu: 2, ccuTotal: 6,
      hdu: 3, hduTotal: 10,
      nicu: 1, nicuTotal: 4,
      specialisations: ["Gynaecology", "Medicine", "Paediatrics"],
      facilities: ["ICU", "CCU", "HDU", "NICU", "24/7 Emergency", "Diagnostic Lab"],
      serviceStatuses: { "24/7 Emergency": "Operational", "Diagnostic Lab": "Operational", "Maternity ER": "Operational" },
      phone: "10615",
      emergency: "24/7 Diagnostic & Emergency"
    }
  ];

  const CONDITION_NEEDS = [
    {
      id: "cardiac",
      label: "Acute chest pain / Cardiac care",
      requiredSpec: "Cardiology",
      requiredFacility: "CCU",
      reason: "Matched for Cardiology specialists, CCU capacity, and 24/7 cardiac emergency support."
    },
    {
      id: "neuro",
      label: "Stroke symptoms / Neurological evaluation",
      requiredSpec: "Neurology",
      requiredFacility: "ICU",
      reason: "Matched for Neurology specialists, ICU beds, and rapid emergency imaging."
    },
    {
      id: "neonatal",
      label: "Newborn / Paediatric critical care",
      requiredSpec: "Paediatrics",
      requiredFacility: "NICU",
      reason: "Matched for Paediatric care and available NICU capacity."
    },
    {
      id: "respiratory",
      label: "Severe breathing distress / ICU observation",
      requiredSpec: "Medicine",
      requiredFacility: "ICU",
      reason: "Matched for Internal Medicine & available ICU/HDU monitoring units."
    },
    {
      id: "maternal",
      label: "Maternity / Gynaecological consultation",
      requiredSpec: "Gynaecology",
      requiredFacility: "24/7 Emergency",
      reason: "Matched for Gynaecology specialists and 24/7 maternity/diagnostic support."
    }
  ];

  const MEDICINES = [
    {
      id: "med-1",
      name: "Napa 500mg",
      brand: "Napa",
      generic: "Paracetamol",
      strength: "500mg",
      form: "Tablet",
      manufacturer: "Beximco Pharmaceuticals",
      price: "৳12 / strip (10 tabs)",
      priceValue: 12,
      stock: "Available",
      pharmacies: ["Lazz Pharma — Kalabagan", "Tamanna Pharmacy — Gulshan 2", "Wellbeing Pharmacy — Bashundhara"],
      uses: "Relief of mild-to-moderate pain and fever management.",
      similarGenerics: ["Ace 500mg (Square)", "Fast 500mg (ACME)", "Reset 500mg (Incepta)"],
      dose: "1 tablet",
      frequency: "Thrice daily (1+1+1)",
      dosesPerDay: 3,
      startDate: "2026-12-01",
      endDate: "2026-12-06",
      availableQty: 15,
      takenToday: 1,
      timing: "08:00 AM",
      slot: "Morning",
      days: 5,
      instruction: "After meal",
      taken: true
    },
    {
      id: "med-2",
      name: "Seclo 20mg",
      brand: "Seclo",
      generic: "Omeprazole",
      strength: "20mg",
      form: "Capsule",
      manufacturer: "Square Pharmaceuticals",
      price: "৳60 / strip (10 caps)",
      priceValue: 60,
      stock: "Available",
      pharmacies: ["Lazz Pharma — Kalabagan", "Popular Medicine Corner"],
      uses: "Acidity, gastroesophageal reflux (GERD), and gastric ulcer protection.",
      similarGenerics: ["Losectil 20mg (Eskayef)", "Omepral 20mg (Opsonin)"],
      dose: "1 capsule",
      frequency: "Once daily (1+0+0)",
      dosesPerDay: 1,
      startDate: "2026-11-28",
      endDate: "2026-12-12",
      availableQty: 10,
      takenToday: 0,
      timing: "07:30 AM",
      slot: "Morning",
      days: 14,
      instruction: "30 min before breakfast",
      taken: false
    },
    {
      id: "med-3",
      name: "Monas 10mg",
      brand: "Monas",
      generic: "Montelukast",
      strength: "10mg",
      form: "Tablet",
      manufacturer: "ACME Laboratories",
      price: "৳90 / strip (10 tabs)",
      priceValue: 90,
      stock: "Limited",
      pharmacies: ["Lazz Pharma — Kalabagan", "Wellbeing Pharmacy — Bashundhara"],
      uses: "Long-term asthma control and seasonal allergic rhinitis relief.",
      similarGenerics: ["Montair 10mg (Incepta)", "Miras 10mg (Square)", "Arokast 10mg (Aristopharma)"],
      dose: "1 tablet",
      frequency: "Once daily (0+0+1)",
      dosesPerDay: 1,
      startDate: "2026-11-20",
      endDate: "2026-12-20",
      availableQty: 3,
      takenToday: 0,
      timing: "09:30 PM",
      slot: "Night",
      days: 30,
      instruction: "Before sleep",
      taken: false
    },
    {
      id: "med-4",
      name: "Ceevit 250mg",
      brand: "Ceevit",
      generic: "Ascorbic Acid (Vitamin C)",
      strength: "250mg",
      form: "Chewable Tablet",
      manufacturer: "Square Pharmaceuticals",
      price: "৳30 / strip (10 tabs)",
      priceValue: 30,
      stock: "Available",
      pharmacies: ["Tamanna Pharmacy — Gulshan 2", "Wellbeing Pharmacy — Bashundhara"],
      uses: "Vitamin C supplementation and immune recovery support.",
      similarGenerics: ["Vascit 250mg (Beximco)", "Cevit 250mg (Opsonin)"],
      dose: "1 tablet",
      frequency: "Once daily (0+1+0)",
      dosesPerDay: 1,
      startDate: "2026-11-25",
      endDate: "2026-12-10",
      availableQty: 12,
      takenToday: 0,
      timing: "01:30 PM",
      slot: "Afternoon",
      days: 15,
      instruction: "After lunch",
      taken: false
    },
    {
      id: "med-5",
      name: "Sergel 20mg",
      brand: "Sergel",
      generic: "Esomeprazole",
      strength: "20mg",
      form: "Capsule",
      manufacturer: "Healthcare Pharmaceuticals",
      price: "৳70 / strip (10 caps)",
      priceValue: 70,
      stock: "Available",
      pharmacies: ["Lazz Pharma — Kalabagan", "Popular Medicine Corner"],
      uses: "Acid reflux, heartburn, and gastric mucosal healing.",
      similarGenerics: ["Maxpro 20mg (Renata)", "Nexum 20mg (Square)", "Esomep 20mg (Aristopharma)"],
      dose: "1 capsule",
      frequency: "Twice daily (1+0+1)",
      dosesPerDay: 2,
      startDate: "2026-11-29",
      endDate: "2026-12-13",
      availableQty: 18,
      takenToday: 0,
      timing: "08:00 PM",
      slot: "Night",
      days: 14,
      instruction: "Before dinner",
      taken: false
    },
    {
      id: "med-6",
      name: "Azithrocin 500mg",
      brand: "Azithrocin",
      generic: "Azithromycin",
      strength: "500mg",
      form: "Tablet",
      manufacturer: "Square Pharmaceuticals",
      price: "৳105 / strip (3 tabs)",
      priceValue: 105,
      stock: "Available",
      pharmacies: ["Tamanna Pharmacy — Gulshan 2", "Popular Medicine Corner"],
      uses: "Bacterial respiratory and throat infections (prescription antibiotic).",
      similarGenerics: ["Zimax 500mg (Square)", "Azin 500mg (Acme)"],
      dose: "1 tablet",
      frequency: "Once daily (0+1+0)",
      dosesPerDay: 1,
      startDate: "2026-12-01",
      endDate: "2026-12-04",
      availableQty: 2,
      takenToday: 0,
      timing: "02:00 PM",
      slot: "Afternoon",
      days: 3,
      instruction: "After lunch",
      taken: false
    }
  ];

  const PATIENT_PROFILES = [
    {
      id: "self",
      initials: "SA",
      name: "Sadman Abid",
      relation: "Primary Patient",
      bloodGroup: "O+",
      age: "26 yrs",
      dob: "2000-04-12",
      gender: "Male",
      phone: "01711000111",
      email: "sadman@sebasetu.bd",
      allergies: "None reported",
      conditions: "Seasonal rhinitis",
      activeMedsList: ["Napa 500mg", "Seclo 20mg", "Monas 10mg"],
      historySummary: "Seasonal allergic rhinitis (2022–present); mild dengue fever recovery (2024); tetanus booster up to date.",
      lastCheckup: "12 Nov 2026 · BP 118/76 mmHg",
      emergencyContact: "+880 1711-000112"
    }
  ];

  const INITIAL_BOOKINGS = [
    {
      id: "bk-1",
      ref: "SS-2026-4108",
      doctorId: "doc-1",
      name: "Dr. Farhana Rahman",
      spec: "Cardiologist",
      hospitalId: "hosp-1",
      hospital: "Evercare Hospital Dhaka",
      date: "2026-12-03",
      time: "10:30 AM",
      type: "In-person",
      patientId: "self",
      patientName: "Sadman Abid",
      attachedReport: "CBC_Lipid_Panel_Nov2026.pdf",
      serial: 14,
      servingSerial: 11,
      status: "Waiting"
    }
  ];

  const INITIAL_REPORTS = [
    {
      id: "rep-1",
      name: "CBC_Lipid_Panel_Nov2026.pdf",
      type: "Blood report",
      lab: "Popular Diagnostic Centre, Dhanmondi",
      date: "2026-11-24",
      ownerId: "self",
      findings: [
        { test: "Hemoglobin (Hb)", result: "13.8 g/dL", range: "13.0 – 17.0 g/dL", status: "Normal", tone: "success" },
        { test: "Fasting Blood Glucose", result: "6.4 mmol/L", range: "3.9 – 5.5 mmol/L", status: "Borderline", tone: "warning" },
        { test: "LDL Cholesterol", result: "148 mg/dL", range: "< 100 mg/dL", status: "Elevated", tone: "error" },
        { test: "Serum Creatinine", result: "0.9 mg/dL", range: "0.7 – 1.3 mg/dL", status: "Normal", tone: "success" }
      ],
      aiSummary: "Hemoglobin and kidney function are within normal bounds. LDL cholesterol and fasting glucose are mildly above reference ranges; discuss lifestyle and follow-up testing with your physician."
    },
    {
      id: "rep-4",
      name: "Rx_Cardiology_Followup.pdf",
      type: "Prescription",
      lab: "Evercare Hospital OPD",
      date: "2026-11-26",
      ownerId: "self",
      extractedMeds: ["Seclo 20mg", "Monas 10mg"],
      findings: [
        { test: "Prescribed Items", result: "Seclo 20mg, Monas 10mg", range: "14 – 30 days", status: "Active", tone: "primary" }
      ],
      aiSummary: "Contains 2 daily medications synced with Seba Setu Medication Tracking."
    }
  ];

  const INITIAL_RECOVERY_STEPS = [
    { id: "rec-1", text: "Review discharge medication timing with treating physician", done: true },
    { id: "rec-2", text: "Complete fasting blood glucose check before follow-up visit", done: false },
    { id: "rec-3", text: "Monitor resting blood pressure twice daily for 7 days", done: false },
    { id: "rec-4", text: "Book 14-day cardiology follow-up appointment", done: false }
  ];

  const BLOOD_BANK_LIST = [
    { id: "bb-1", name: "Quantum Blood Bank Lab", area: "Shantinagar, Dhaka", groups: ["A+", "B+", "O+", "AB+", "O-"], status: "24/7 Open", phone: "02-9351969", note: "Cross-matching & platelet separation available" },
    { id: "bb-2", name: "Sandhani — DMCH Unit", area: "Bakshibazar, Dhaka", groups: ["A+", "A-", "B+", "O+", "AB-"], status: "Active Donors", phone: "01819-284878", note: "Voluntary student-run donor network" },
    { id: "bb-3", name: "Bangladesh Red Crescent Blood Center", area: "Aurangzeb Road, Mohammadpur", groups: ["A+", "B+", "B-", "O+", "AB+"], status: "24/7 Open", phone: "02-9116563", note: "Screened whole blood & packed RBC" },
    { id: "bb-4", name: "Badhan Blood Bank — DU Zone", area: "TSC, Shahbagh, Dhaka", groups: ["A+", "B+", "O+", "O-", "AB+"], status: "Donor Call", phone: "01715-000888", note: "Rapid emergency student donor coordination" }
  ];

  const PHARMACIES = [
    {
      id: "ph-1",
      name: "Lazz Pharma — Kalabagan",
      area: "Dhanmondi",
      address: "64/2 Mirpur Road, Kalabagan, Dhaka",
      hours: "Open 24 Hours",
      is24h: true,
      delivery: "Home delivery · 45 min",
      phone: "01755-660011",
      inventory: [
        { name: "Napa 500mg", price: "৳12", status: "In stock" },
        { name: "Seclo 20mg", price: "৳60", status: "In stock" },
        { name: "Monas 10mg", price: "৳88", status: "Limited" },
        { name: "Sergel 20mg", price: "৳70", status: "In stock" }
      ]
    },
    {
      id: "ph-2",
      name: "Tamanna Pharmacy — Gulshan 2",
      area: "Gulshan",
      address: "Plot 12, Gulshan Circle 2, Dhaka",
      hours: "08:00 AM – 11:30 PM",
      is24h: false,
      delivery: "Home delivery · 60 min",
      phone: "01711-224466",
      inventory: [
        { name: "Napa 500mg", price: "৳12", status: "In stock" },
        { name: "Ceevit 250mg", price: "৳30", status: "In stock" },
        { name: "Azithrocin 500mg", price: "৳105", status: "In stock" }
      ]
    },
    {
      id: "ph-3",
      name: "Popular Medicine Corner",
      area: "Panthapath",
      address: "Green Road Crossing, Panthapath, Dhaka",
      hours: "Open 24 Hours",
      is24h: true,
      delivery: "Pickup & courier",
      phone: "01819-334455",
      inventory: [
        { name: "Seclo 20mg", price: "৳58", status: "In stock" },
        { name: "Sergel 20mg", price: "৳68", status: "In stock" },
        { name: "Azithrocin 500mg", price: "৳105", status: "In stock" }
      ]
    },
    {
      id: "ph-4",
      name: "Wellbeing Pharmacy — Bashundhara",
      area: "Bashundhara",
      address: "Road 4, Block C, Bashundhara R/A, Dhaka",
      hours: "09:00 AM – 11:00 PM",
      is24h: false,
      delivery: "Home delivery · 30 min",
      phone: "01911-778899",
      inventory: [
        { name: "Napa 500mg", price: "৳12", status: "In stock" },
        { name: "Monas 10mg", price: "৳90", status: "Limited" },
        { name: "Ceevit 250mg", price: "৳30", status: "In stock" }
      ]
    }
  ];

  const MEDICAL_TIMELINE = [
    { id: "tl-1", category: "Prescriptions", date: "2026-11-26", title: "Cardiology Follow-up Prescription", detail: "Dr. Farhana Rahman · Seclo 20mg & Monas 10mg", ownerId: "self" },
    { id: "tl-2", category: "Medical Reports", date: "2026-11-24", title: "CBC & Lipid Panel Uploaded", detail: "Popular Diagnostic Centre · LDL 148 mg/dL, Hb 13.8 g/dL", ownerId: "self" },
    { id: "tl-4", category: "Previous Medications", date: "2026-10-14", title: "Completed Course: Cefuroxime 500mg", detail: "7-day sinusitis course completed without adverse reactions", ownerId: "self" },
    { id: "tl-5", category: "Medical Events", date: "2024-09-08", title: "Dengue Fever Recovery & Platelet Follow-up", detail: "Managed with oral hydration & monitoring; full recovery recorded", ownerId: "self" }
  ];

  const BLOOD_DONORS = [
    { id: "dn-1", name: "Tanvir Ahmed (Demo)", group: "O+", location: "Dhanmondi", lastDonation: "2026-07-15", availability: "Available Now", phone: "01712-000201" },
    { id: "dn-2", name: "Mehnaz Karim (Demo)", group: "B+", location: "Gulshan", lastDonation: "2026-08-20", availability: "Available Now", phone: "01811-000202" },
    { id: "dn-3", name: "Sajidul Islam (Demo)", group: "A+", location: "Mirpur", lastDonation: "2026-10-28", availability: "Recovering", phone: "01912-000203" },
    { id: "dn-4", name: "Nabila Chowdhury (Demo)", group: "O-", location: "Uttara", lastDonation: "2026-06-10", availability: "On Call", phone: "01611-000204" },
    { id: "dn-5", name: "Faisal Mahmud (Demo)", group: "AB+", location: "Mohammadpur", lastDonation: "2026-08-01", availability: "Available Now", phone: "01715-000205" }
  ];

  const FAQ_TOPICS = [
    { tag: "Booking appointments", q: "How do I book an appointment and track my serial?", a: "Go to Find doctors, open a Doctor Profile, select In-person or Online, date, and slot. After confirming, you get a serial number, reference ID, and simulated queue updates." },
    { tag: "Finding hospitals", q: "How can I find hospitals for a medical need?", a: "Open Hospitals, filter by Dhaka area, specialisation, or ICU/CCU/NICU availability, or select a condition under Condition-Based Matching." },
    { tag: "Understanding medicines", q: "How do I check medicine prices and generic info?", a: "Open Medicines to search Bangladesh brands, BDT prices, and informational similar generics—or test simulated strip image identification." },
    { tag: "Uploading medical reports", q: "How do I upload and preview medical reports?", a: "Go to Report interpreter to upload Blood reports, ECGs, X-rays, or Prescriptions, preview findings, and view simulated AI summaries." },
    { tag: "Tracking prescriptions", q: "How do I track prescriptions and run-out dates?", a: "Open Medication tracking to add medicines manually or upload a sample prescription. Remaining quantity and projected run-out dates update automatically." },
    { tag: "Blood donation", q: "How do blood requests and donor registration work?", a: "Open Blood bank to filter fictional demo donors by blood group, location, and availability, post a blood request, or register as a voluntary donor." },
    { tag: "Privacy", q: "How is my privacy handled in Seba Setu?", a: "All records, uploads, and consents stay inside your browser's localStorage for this Round 1 frontend prototype—nothing is sent to external servers." }
  ];

  const NOTIFICATIONS = [
    { id: "notif-1", title: "Morning dose due: Seclo 20mg", meta: "Scheduled 07:30 AM · 30 min before meal", unread: true },
    { id: "notif-2", title: "Low medicine alert: Monas 10mg", meta: "3 tablets remaining · Projected run-out in 3 days", unread: true },
    { id: "notif-3", title: "Serial #14 · 3 patients ahead", meta: "Dr. Farhana Rahman · Evercare Hospital · 10:30 AM", unread: false }
  ];

  const SAMPLE_LAB_ROWS = INITIAL_REPORTS[0].findings;

  const DESIGN_TOKENS_META = {
    swatches: [
      { name: "Primary", token: "--color-primary" },
      { name: "Primary Hover", token: "--color-primary-hover" },
      { name: "Secondary (Mist Blue)", token: "--color-secondary" },
      { name: "Light Grey Accent", token: "--color-accent" },
      { name: "Background (Light Grey)", token: "--color-bg" },
      { name: "Surface (Card)", token: "--color-surface" },
      { name: "Text Primary", token: "--color-text" },
      { name: "Text Muted", token: "--color-text-muted" },
      { name: "Border", token: "--color-border" },
      { name: "Success", token: "--color-success" },
      { name: "Warning", token: "--color-warning" },
      { name: "Error", token: "--color-error" }
    ]
  };

  global.SebaData = {
    DOCTORS,
    HOSPITALS,
    CONDITION_NEEDS,
    MEDICINES,
    PATIENT_PROFILES,
    INITIAL_BOOKINGS,
    INITIAL_REPORTS,
    INITIAL_RECOVERY_STEPS,
    MEDICAL_TIMELINE,
    BLOOD_BANK_LIST,
    BLOOD_DONORS,
    PHARMACIES,
    FAQ_TOPICS,
    NOTIFICATIONS,
    SAMPLE_LAB_ROWS,
    DESIGN_TOKENS_META
  };
})(window);
