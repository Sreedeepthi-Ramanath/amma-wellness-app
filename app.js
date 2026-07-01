const translations = {
  en: {
    appName: "🌸 Amma Wellness Companion",
    todayMenu: "🍽️ Today's Kannada-Style Menu",
    medicineTitle: "💊 Medicine Checklist",
    medicineNote: "Take medicines only as prescribed by the doctor.",
    hydrationTitle: "💧 Hydration Tracker",
    hydrationNote: "Gentle water reminders during school hours.",
    walkTitle: "🚶 Walk Reminders",
    prepTitle: "🌙 Tonight's Preparation",
    tomorrowTitle: "📅 Tomorrow Preview",
    resetBtn: "Reset Today's Checklist",
    footer: "Made with love for Amma 💛",
    enableNotifications: "Enable Notifications 🔔",
    notificationsOn: "Notifications On ✅",
    kannada: "ಕನ್ನಡ",
    english: "English",
    breakfast: "Breakfast",
    snack: "Mid-morning fruit",
    lunch: "Lunch",
    evening: "Evening snack",
    dinner: "Dinner",
    tomorrow: "Tomorrow"
  },
  kn: {
    appName: "🌸 ಅಮ್ಮ ಆರೋಗ್ಯ ಜೊತೆಗಾರ",
    todayMenu: "🍽️ ಇಂದಿನ ಕನ್ನಡ ಶೈಲಿಯ ಊಟ",
    medicineTitle: "💊 ಔಷಧಿ ಚೆಕ್‌ಲಿಸ್ಟ್",
    medicineNote: "ವೈದ್ಯರು ಹೇಳಿದಂತೆ ಮಾತ್ರ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳಿ.",
    hydrationTitle: "💧 ನೀರು ಕುಡಿಯುವ ನೆನಪು",
    hydrationNote: "ಶಾಲಾ ಸಮಯದಲ್ಲಿ ಸೌಮ್ಯವಾದ ನೀರಿನ ನೆನಪುಗಳು.",
    walkTitle: "🚶 ನಡೆ ನೆನಪುಗಳು",
    prepTitle: "🌙 ನಾಳೆಯ ತಯಾರಿ",
    tomorrowTitle: "📅 ನಾಳೆಯ ಮೆನು",
    resetBtn: "ಇಂದಿನ ಚೆಕ್‌ಲಿಸ್ಟ್ ರಿಸೆಟ್ ಮಾಡಿ",
    footer: "ಅಮ್ಮನಿಗಾಗಿ ಪ್ರೀತಿಯಿಂದ 💛",
    enableNotifications: "ನೆನಪುಗಳನ್ನು ಆನ್ ಮಾಡಿ 🔔",
    notificationsOn: "ನೆನಪುಗಳು ಆನ್ ✅",
    kannada: "ಕನ್ನಡ",
    english: "English",
    breakfast: "ಬೆಳಗಿನ ತಿಂಡಿ",
    snack: "ಮಧ್ಯಾಹ್ನದ ಮುಂಚಿನ ಹಣ್ಣು",
    lunch: "ಮಧ್ಯಾಹ್ನದ ಊಟ",
    evening: "ಸಂಜೆ ತಿಂಡಿ",
    dinner: "ರಾತ್ರಿ ಊಟ",
    tomorrow: "ನಾಳೆ"
  }
};

const dietPlan = [
  {
    day: 1,
    breakfast: "Vegetable oats upma + unsweetened buttermilk",
    breakfast_kn: "ತರಕಾರಿ ಓಟ್ಸ್ ಉಪ್ಮಾ + ಸಕ್ಕರೆ ಇಲ್ಲದ ಮಜ್ಜಿಗೆ",
    snack: "Guava",
    snack_kn: "ಸೀಬೆಹಣ್ಣು",
    lunch: "Small ragi mudde + bassaru + beans palya + cucumber kosambari + curd",
    lunch_kn: "ಚಿಕ್ಕ ರಾಗಿ ಮುದ್ದೆ + ಬಸ್ಸಾರು + ಬೀನ್ಸ್ ಪಲ್ಯ + ಸೌತೆಕಾಯಿ ಕೋಸಂಬರಿ + ಮೊಸರು",
    evening: "Roasted chana",
    evening_kn: "ಹುರಿದ ಕಡಲೆ",
    dinner: "2 jowar rotis + palak dal + carrot cucumber salad",
    dinner_kn: "2 ಜೋಳದ ರೊಟ್ಟಿ + ಪಾಲಕ್ ದಾಲ್ + ಕ್ಯಾರೆಟ್ ಸೌತೆಕಾಯಿ ಸಲಾಡ್",
    prep: ["Soak almonds and walnuts", "Wash/cut vegetables for tomorrow", "Pack fruit for school"],
    prep_kn: ["ಬಾದಾಮಿ ಮತ್ತು ವಾಲ್ನಟ್ ನೆನೆಸಿಡಿ", "ನಾಳೆಯ ತರಕಾರಿಗಳನ್ನು ತೊಳೆದು/ಕತ್ತರಿಸಿ", "ಶಾಲೆಗೆ ಹಣ್ಣು ಪ್ಯಾಕ್ ಮಾಡಿ"]
  },
  {
    day: 2,
    breakfast: "Ragi dosa + sambar",
    breakfast_kn: "ರಾಗಿ ದೋಸೆ + ಸಾಂಬಾರ್",
    snack: "Papaya",
    snack_kn: "ಪಪ್ಪಾಯಿ",
    lunch: "Brown rice + huli + cabbage palya + moong kosambari",
    lunch_kn: "ಬ್ರೌನ್ ರೈಸ್ + ಹುಳಿ + ಎಲೆಕೋಸು ಪಲ್ಯ + ಹೆಸರುಬೇಳೆ ಕೋಸಂಬರಿ",
    evening: "Roasted makhana",
    evening_kn: "ಹುರಿದ ಮಖಾನಾ",
    dinner: "Vegetable soup + tofu pepper fry",
    dinner_kn: "ತರಕಾರಿ ಸೂಪ್ + ಟೋಫು ಪೆಪ್ಪರ್ ಫ್ರೈ",
    prep: ["Soak nuts", "Soak moong for kosambari/sprouts", "Keep ragi dosa batter ready if needed"],
    prep_kn: ["ನಟ್ಸ್ ನೆನೆಸಿಡಿ", "ಕೋಸಂಬರಿ/ಸ್ಪ್ರೌಟ್ಸ್‌ಗೆ ಹೆಸರು ನೆನೆಸಿಡಿ", "ಬೇಕಾದರೆ ರಾಗಿ ದೋಸೆ ಹಿಟ್ಟು ಸಿದ್ಧವಾಗಿಡಿ"]
  },
  {
    day: 3,
    breakfast: "Akki rotti with vegetables, mixed with some ragi flour + tomato chutney",
    breakfast_kn: "ತರಕಾರಿ ಅಕ್ಕಿ ರೊಟ್ಟಿ, ಸ್ವಲ್ಪ ರಾಗಿ ಹಿಟ್ಟಿನೊಂದಿಗೆ + ಟೊಮೇಟೊ ಚಟ್ನಿ",
    snack: "Apple",
    snack_kn: "ಸೇಬು",
    lunch: "Millet bisibele bath with more vegetables + curd",
    lunch_kn: "ಹೆಚ್ಚು ತರಕಾರಿಗಳಿರುವ ಮಿಲೆಟ್ ಬಿಸಿಬೇಳೆ ಬಾತ್ + ಮೊಸರು",
    evening: "Tender coconut water",
    evening_kn: "ಎಳನೀರು",
    dinner: "Chapati + soppina palya + dal",
    dinner_kn: "ಚಪಾತಿ + ಸೊಪ್ಪಿನ ಪಲ್ಯ + ದಾಲ್",
    prep: ["Soak nuts", "Chop greens for soppu", "Keep dal washed for morning cooking"],
    prep_kn: ["ನಟ್ಸ್ ನೆನೆಸಿಡಿ", "ಸೊಪ್ಪನ್ನು ಕತ್ತರಿಸಿ", "ಬೆಳಗ್ಗೆ ಅಡುಗೆಗೆ ದಾಲ್ ತೊಳೆದು ಇಡಿ"]
  },
  {
    day: 4,
    breakfast: "2 idlis + sambar + mint chutney",
    breakfast_kn: "2 ಇಡ್ಲಿ + ಸಾಂಬಾರ್ + ಪುದೀನಾ ಚಟ್ನಿ",
    snack: "Orange",
    snack_kn: "ಕಿತ್ತಳೆ",
    lunch: "Ragi mudde + menthe soppu saaru + beetroot palya",
    lunch_kn: "ರಾಗಿ ಮುದ್ದೆ + ಮೆಂತ್ಯ ಸೊಪ್ಪು ಸಾರು + ಬೀಟ್ರೂಟ್ ಪಲ್ಯ",
    evening: "Pumpkin seeds",
    evening_kn: "ಕುಂಬಳಕಾಯಿ ಬೀಜಗಳು",
    dinner: "Vegetable avalakki",
    dinner_kn: "ತರಕಾರಿ ಅವಲಕ್ಕಿ",
    prep: ["Soak nuts", "Soak idli rice/urad dal if idli is planned after tomorrow", "Cut vegetables for avalakki"],
    prep_kn: ["ನಟ್ಸ್ ನೆನೆಸಿಡಿ", "ಮುಂದೆ ಇಡ್ಲಿ ಇದ್ದರೆ ಅಕ್ಕಿ/ಉದ್ದಿನ ಬೇಳೆ ನೆನೆಸಿಡಿ", "ಅವಲಕ್ಕಿಗೆ ತರಕಾರಿ ಕತ್ತರಿಸಿ"]
  },
  {
    day: 5,
    breakfast: "Whole wheat vegetable semiya",
    breakfast_kn: "ಗೋಧಿ ತರಕಾರಿ ಶಾವಿಗೆ",
    snack: "Pear",
    snack_kn: "ಪೇರ್ ಹಣ್ಣು",
    lunch: "Jowar rotti + brinjal ennegayi with very little oil + hesaru bele saaru",
    lunch_kn: "ಜೋಳದ ರೊಟ್ಟಿ + ಕಡಿಮೆ ಎಣ್ಣೆಯ ಬದನೆಕಾಯಿ ಎಣ್ಣಗಾಯಿ + ಹೆಸರುಬೇಳೆ ಸಾರು",
    evening: "Buttermilk",
    evening_kn: "ಮಜ್ಜಿಗೆ",
    dinner: "Tomato soup + paneer tikka",
    dinner_kn: "ಟೊಮೇಟೊ ಸೂಪ್ + ಪನೀರ್ ಟಿಕ್ಕಾ",
    prep: ["Soak nuts", "Prepare jowar flour and cut brinjal", "Keep curd/buttermilk ready"],
    prep_kn: ["ನಟ್ಸ್ ನೆನೆಸಿಡಿ", "ಜೋಳದ ಹಿಟ್ಟು ಸಿದ್ಧವಾಗಿಡಿ ಮತ್ತು ಬದನೆಕಾಯಿ ಕತ್ತರಿಸಿ", "ಮೊಸರು/ಮಜ್ಜಿಗೆ ಸಿದ್ಧವಾಗಿಡಿ"]
  }
];

// Continue days 6-15 by reusing English-style plan with Kannada labels where not manually translated.
while (dietPlan.length < 15) {
  const d = dietPlan.length + 1;
  dietPlan.push({
    day: d,
    breakfast: ["Broken wheat upma", "Ragi idli + sambar", "Vegetable pesarattu", "Millet pongal", "Oats dosa", "Vegetable poha", "Ragi malt without sugar + sprouts", "2 idlis + sambar", "Akki rotti with vegetables", "Oats vegetable chilla"][d-6] || "Ragi dosa + sambar",
    breakfast_kn: ["ಗೋಧಿ ನುಚ್ಚಿನ ಉಪ್ಮಾ", "ರಾಗಿ ಇಡ್ಲಿ + ಸಾಂಬಾರ್", "ತರಕಾರಿ ಪೆಸರಟ್ಟು", "ಮಿಲೆಟ್ ಪೊಂಗಲ್", "ಓಟ್ಸ್ ದೋಸೆ", "ತರಕಾರಿ ಅವಲಕ್ಕಿ", "ಸಕ್ಕರೆ ಇಲ್ಲದ ರಾಗಿ ಮಾಲ್ಟ್ + ಸ್ಪ್ರೌಟ್ಸ್", "2 ಇಡ್ಲಿ + ಸಾಂಬಾರ್", "ತರಕಾರಿ ಅಕ್ಕಿ ರೊಟ್ಟಿ", "ಓಟ್ಸ್ ತರಕಾರಿ ಚಿಲ್ಲಾ"][d-6] || "ರಾಗಿ ದೋಸೆ + ಸಾಂಬಾರ್",
    snack: ["Guava","Papaya","Apple","Guava","Orange","Papaya","Apple","Guava","Pear","Papaya"][d-6] || "Guava",
    snack_kn: ["ಸೀಬೆಹಣ್ಣು","ಪಪ್ಪಾಯಿ","ಸೇಬು","ಸೀಬೆಹಣ್ಣು","ಕಿತ್ತಳೆ","ಪಪ್ಪಾಯಿ","ಸೇಬು","ಸೀಬೆಹಣ್ಣು","ಪೇರ್ ಹಣ್ಣು","ಪಪ್ಪಾಯಿ"][d-6] || "ಸೀಬೆಹಣ್ಣು",
    lunch: ["Brown rice + sambar + snake gourd palya","Navane rice + tomato rasam + beans palya + kosambari","Ragi mudde + avarekalu saaru + cabbage palya","Brown rice + mixed vegetable sambar + carrot beans palya","Jolada rotti + ridge gourd curry + dal","Little millet pulao + curd + cucumber salad","Brown rice + soppu saaru + ladies finger palya","Ragi mudde + bassaru + pumpkin palya","Jowar rotti + mixed vegetable curry + dal","Millet khichdi + curd"][d-6] || "Ragi mudde + saaru + palya",
    lunch_kn: ["ಬ್ರೌನ್ ರೈಸ್ + ಸಾಂಬಾರ್ + ಪಡವಲಕಾಯಿ ಪಲ್ಯ","ನವಣೆ ಅನ್ನ + ಟೊಮೇಟೊ ರಸಂ + ಬೀನ್ಸ್ ಪಲ್ಯ + ಕೋಸಂಬರಿ","ರಾಗಿ ಮುದ್ದೆ + ಅವರೆಕಾಳು ಸಾರು + ಎಲೆಕೋಸು ಪಲ್ಯ","ಬ್ರೌನ್ ರೈಸ್ + ಮಿಶ್ರ ತರಕಾರಿ ಸಾಂಬಾರ್ + ಕ್ಯಾರೆಟ್ ಬೀನ್ಸ್ ಪಲ್ಯ","ಜೋಳದ ರೊಟ್ಟಿ + ಹೀರೇಕಾಯಿ ಪಲ್ಯ + ದಾಲ್","ಸಾಮೆ ಪುಲಾವ್ + ಮೊಸರು + ಸೌತೆಕಾಯಿ ಸಲಾಡ್","ಬ್ರೌನ್ ರೈಸ್ + ಸೊಪ್ಪು ಸಾರು + ಬೆಂಡೆಕಾಯಿ ಪಲ್ಯ","ರಾಗಿ ಮುದ್ದೆ + ಬಸ್ಸಾರು + ಕುಂಬಳಕಾಯಿ ಪಲ್ಯ","ಜೋಳದ ರೊಟ್ಟಿ + ಮಿಶ್ರ ತರಕಾರಿ ಪಲ್ಯ + ದಾಲ್","ಮಿಲೆಟ್ ಖಿಚಡಿ + ಮೊಸರು"][d-6] || "ರಾಗಿ ಮುದ್ದೆ + ಸಾರು + ಪಲ್ಯ",
    evening: ["2 walnuts","Small handful roasted peanuts","Buttermilk","Roasted makhana","Pumpkin seeds","Roasted chana","Buttermilk","Makhana","Curd or buttermilk","Roasted chana"][d-6] || "Buttermilk",
    evening_kn: ["2 ವಾಲ್ನಟ್","ಸ್ವಲ್ಪ ಹುರಿದ ಕಡಲೆಕಾಯಿ","ಮಜ್ಜಿಗೆ","ಹುರಿದ ಮಖಾನಾ","ಕುಂಬಳಕಾಯಿ ಬೀಜಗಳು","ಹುರಿದ ಕಡಲೆ","ಮಜ್ಜಿಗೆ","ಮಖಾನಾ","ಮೊಸರು ಅಥವಾ ಮಜ್ಜಿಗೆ","ಹುರಿದ ಕಡಲೆ"][d-6] || "ಮಜ್ಜಿಗೆ",
    dinner: ["Moong sprouts salad + vegetable soup","Chapati + low-fat palak paneer","Vegetable stew + chapati","Tofu stir fry + salad","Vegetable soup + small chapati if hungry","Chapati + mixed vegetable kurma with less oil","Millet tomato bath + cucumber salad","Vegetable salad + paneer","Vegetable soup + chapati","Ragi dosa + sambar"][d-6] || "Vegetable soup + chapati",
    dinner_kn: ["ಹೆಸರುಕಾಳು ಸ್ಪ್ರೌಟ್ಸ್ ಸಲಾಡ್ + ತರಕಾರಿ ಸೂಪ್","ಚಪಾತಿ + ಕಡಿಮೆ ಕೊಬ್ಬಿನ ಪಾಲಕ್ ಪನೀರ್","ತರಕಾರಿ ಸ್ಟ್ಯೂ + ಚಪಾತಿ","ಟೋಫು ಸ್ಟಿರ್ ಫ್ರೈ + ಸಲಾಡ್","ತರಕಾರಿ ಸೂಪ್ + ಹಸಿವಿದ್ದರೆ ಚಿಕ್ಕ ಚಪಾತಿ","ಚಪಾತಿ + ಕಡಿಮೆ ಎಣ್ಣೆಯ ಮಿಶ್ರ ತರಕಾರಿ ಕುರ್ಮಾ","ಮಿಲೆಟ್ ಟೊಮೇಟೊ ಬಾತ್ + ಸೌತೆಕಾಯಿ ಸಲಾಡ್","ತರಕಾರಿ ಸಲಾಡ್ + ಪನೀರ್","ತರಕಾರಿ ಸೂಪ್ + ಚಪಾತಿ","ರಾಗಿ ದೋಸೆ + ಸಾಂಬಾರ್"][d-6] || "ತರಕಾರಿ ಸೂಪ್ + ಚಪಾತಿ",
    prep: ["Soak nuts", "Fill water bottle for school", "Keep fruit/lunch box ready"],
    prep_kn: ["ನಟ್ಸ್ ನೆನೆಸಿಡಿ", "ಶಾಲೆಗೆ ನೀರಿನ ಬಾಟಲ್ ತುಂಬಿಡಿ", "ಹಣ್ಣು/ಲಂಚ್ ಬಾಕ್ಸ್ ಸಿದ್ಧವಾಗಿಡಿ"]
  });
}

const affirmations = {
  en: [
    "You are strong, Amma. Small healthy steps every day matter.",
    "Your health is precious. Take care of yourself with love today.",
    "Drink water, breathe slowly, and smile. You are doing well.",
    "You care for everyone. Today, care for yourself too.",
    "A calm mind and healthy meal can make the day lighter."
  ],
  kn: [
    "ಅಮ್ಮ, ನೀವು ತುಂಬಾ ಬಲಶಾಲಿ. ಪ್ರತಿದಿನದ ಚಿಕ್ಕ ಆರೋಗ್ಯಕರ ಹೆಜ್ಜೆಗಳು ಮುಖ್ಯ.",
    "ನಿಮ್ಮ ಆರೋಗ್ಯ ಅಮೂಲ್ಯ. ಇಂದು ಪ್ರೀತಿಯಿಂದ ನಿಮ್ಮನ್ನು ನೋಡಿಕೊಳ್ಳಿ.",
    "ನೀರು ಕುಡಿಯಿರಿ, ನಿಧಾನವಾಗಿ ಉಸಿರಾಡಿ, ನಗು ಮಾಡಿ. ನೀವು ಚೆನ್ನಾಗಿ ಮಾಡುತ್ತಿದ್ದೀರಿ.",
    "ನೀವು ಎಲ್ಲರನ್ನೂ ನೋಡಿಕೊಳ್ಳುತ್ತೀರಿ. ಇಂದು ನಿಮ್ಮನ್ನೂ ನೋಡಿಕೊಳ್ಳಿ.",
    "ಶಾಂತ ಮನಸ್ಸು ಮತ್ತು ಆರೋಗ್ಯಕರ ಊಟ ದಿನವನ್ನು ಹಗುರ ಮಾಡುತ್ತದೆ."
  ]
};

const medicines = {
  en: ["Sugar tablet before morning breakfast", "BP tablet after breakfast", "BP tablet after dinner"],
  kn: ["ಬೆಳಗಿನ ತಿಂಡಿಗೆ ಮುಂಚೆ ಶುಗರ್ ಟ್ಯಾಬ್ಲೆಟ್", "ತಿಂಡಿಯ ನಂತರ BP ಟ್ಯಾಬ್ಲೆಟ್", "ರಾತ್ರಿ ಊಟದ ನಂತರ BP ಟ್ಯಾಬ್ಲೆಟ್"]
};

const walks = {
  en: ["Walk for 10 minutes after lunch", "Walk for 10 minutes after dinner"],
  kn: ["ಮಧ್ಯಾಹ್ನದ ಊಟದ ನಂತರ 10 ನಿಮಿಷ ನಡೆ", "ರಾತ್ರಿ ಊಟದ ನಂತರ 10 ನಿಮಿಷ ನಡೆ"]
};

const reminderSchedule = [
  { time: "06:15", title_en: "Good morning Amma 💛", body_en: "Start with warm water and a peaceful breath.", title_kn: "ಶುಭೋದಯ ಅಮ್ಮ 💛", body_kn: "ಬೆಚ್ಚಗಿನ ನೀರಿನಿಂದ ದಿನ ಶುರು ಮಾಡಿ." },
  { time: "07:00", title_en: "Medicine reminder 💊", body_en: "Sugar tablet before breakfast, as prescribed.", title_kn: "ಔಷಧಿ ನೆನಪು 💊", body_kn: "ವೈದ್ಯರು ಹೇಳಿದಂತೆ ತಿಂಡಿಗೆ ಮುಂಚೆ ಶುಗರ್ ಟ್ಯಾಬ್ಲೆಟ್." },
  { time: "08:00", title_en: "Medicine reminder 💊", body_en: "BP tablet after breakfast, as prescribed.", title_kn: "ಔಷಧಿ ನೆನಪು 💊", body_kn: "ತಿಂಡಿಯ ನಂತರ BP ಟ್ಯಾಬ್ಲೆಟ್." },
  { time: "10:30", title_en: "Fruit time 🍎", body_en: "Have today’s fruit snack.", title_kn: "ಹಣ್ಣಿನ ಸಮಯ 🍎", body_kn: "ಇಂದಿನ ಹಣ್ಣು ತಿನ್ನಿ." },
  { time: "13:00", title_en: "Lunch time 🍽️", body_en: "Have your planned lunch slowly.", title_kn: "ಊಟದ ಸಮಯ 🍽️", body_kn: "ಇಂದಿನ ಊಟವನ್ನು ನಿಧಾನವಾಗಿ ತಿನ್ನಿ." },
  { time: "13:30", title_en: "Short walk 🚶", body_en: "Walk gently for 10 minutes after lunch.", title_kn: "ಚಿಕ್ಕ ನಡೆ 🚶", body_kn: "ಊಟದ ನಂತರ 10 ನಿಮಿಷ ನಿಧಾನವಾಗಿ ನಡೆಯಿರಿ." },
  { time: "16:30", title_en: "Evening snack 🌼", body_en: "Have your healthy snack.", title_kn: "ಸಂಜೆ ತಿಂಡಿ 🌼", body_kn: "ಆರೋಗ್ಯಕರ ಸಂಜೆ ತಿಂಡಿ ತಿನ್ನಿ." },
  { time: "20:00", title_en: "Medicine reminder 💊", body_en: "BP tablet after dinner, as prescribed.", title_kn: "ಔಷಧಿ ನೆನಪು 💊", body_kn: "ರಾತ್ರಿ ಊಟದ ನಂತರ BP ಟ್ಯಾಬ್ಲೆಟ್." },
  { time: "20:30", title_en: "Short walk 🚶", body_en: "Walk gently for 10 minutes after dinner.", title_kn: "ಚಿಕ್ಕ ನಡೆ 🚶", body_kn: "ರಾತ್ರಿ ಊಟದ ನಂತರ 10 ನಿಮಿಷ ನಿಧಾನವಾಗಿ ನಡೆಯಿರಿ." },
  { time: "21:00", title_en: "Tomorrow prep 🌙", body_en: "Soak nuts and prepare tomorrow’s meal items.", title_kn: "ನಾಳೆಯ ತಯಾರಿ 🌙", body_kn: "ನಟ್ಸ್ ನೆನೆಸಿಡಿ ಮತ್ತು ನಾಳೆಯ ಊಟದ ತಯಾರಿ ಮಾಡಿ." }
];

const waterTimes = ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00","19:00"];

let lang = localStorage.getItem("lang") || "en";

const startDateKey = "ammaAppStartDate";
if (!localStorage.getItem(startDateKey)) localStorage.setItem(startDateKey, new Date().toISOString().slice(0, 10));

function getDayIndex() {
  const start = new Date(localStorage.getItem(startDateKey));
  const today = new Date();
  start.setHours(0,0,0,0);
  today.setHours(0,0,0,0);
  return Math.floor((today - start) / 86400000) % dietPlan.length;
}

function saveCheck(id, checked) { localStorage.setItem(id, checked ? "true" : "false"); }

function makeCheckbox(text, id) {
  const checked = localStorage.getItem(id) === "true";
  return `<label class="check-item ${checked ? "done" : ""}">
    <input type="checkbox" ${checked ? "checked" : ""} onchange="saveCheck('${id}', this.checked); this.parentElement.classList.toggle('done', this.checked)">
    <span>${text}</span>
  </label>`;
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = translations[lang][el.dataset.i18n];
  });
  document.getElementById("langBtn").textContent = lang === "en" ? translations.en.kannada : translations.kn.english;
  document.getElementById("notifyBtn").textContent =
    Notification.permission === "granted" ? translations[lang].notificationsOn : translations[lang].enableNotifications;
}

function field(item, name) {
  return lang === "kn" ? item[`${name}_kn`] : item[name];
}

function render() {
  applyTranslations();
  const idx = getDayIndex();
  const today = dietPlan[idx];
  const tomorrow = dietPlan[(idx + 1) % dietPlan.length];
  const hour = new Date().getHours();

  document.getElementById("greeting").textContent =
    lang === "kn"
      ? (hour < 12 ? "ಶುಭೋದಯ ಅಮ್ಮ 💛" : hour < 18 ? "ಶುಭ ಮಧ್ಯಾಹ್ನ ಅಮ್ಮ 🌼" : "ಶುಭ ಸಂಜೆ ಅಮ್ಮ 🌙")
      : (hour < 12 ? "Good Morning Amma 💛" : hour < 18 ? "Good Afternoon Amma 🌼" : "Good Evening Amma 🌙");

  document.getElementById("todayLabel").textContent = lang === "kn" ? `ದಿನ ${today.day}` : `Day ${today.day}`;
  document.getElementById("affirmation").textContent = affirmations[lang][idx % affirmations[lang].length];

  document.getElementById("menu").innerHTML = `
    <div class="meal"><strong>${translations[lang].breakfast}</strong>${field(today, "breakfast")}</div>
    <div class="meal"><strong>${translations[lang].snack}</strong>${field(today, "snack")}</div>
    <div class="meal"><strong>${translations[lang].lunch}</strong>${field(today, "lunch")}</div>
    <div class="meal"><strong>${translations[lang].evening}</strong>${field(today, "evening")}</div>
    <div class="meal"><strong>${translations[lang].dinner}</strong>${field(today, "dinner")}</div>`;

  document.getElementById("medicines").innerHTML = medicines[lang].map((m, i) => makeCheckbox(m, `d${today.day}-med-${i}`)).join("");
  document.getElementById("walks").innerHTML = walks[lang].map((w, i) => makeCheckbox(w, `d${today.day}-walk-${i}`)).join("");
  document.getElementById("prep").innerHTML = (lang === "kn" ? today.prep_kn : today.prep).map((p, i) => makeCheckbox(p, `d${today.day}-prep-${i}`)).join("");

  document.getElementById("water").innerHTML = waterTimes.map((t, i) => {
    const id = `d${today.day}-water-${i}`;
    const checked = localStorage.getItem(id) === "true";
    return `<label class="water"><input type="checkbox" ${checked ? "checked" : ""} onchange="saveCheck('${id}', this.checked)">💧 ${t}</label>`;
  }).join("");

  document.getElementById("tomorrow").innerHTML = `<div class="preview">
    <strong>${lang === "kn" ? "ದಿನ" : "Day"} ${tomorrow.day}</strong><br>
    ${translations[lang].breakfast}: ${field(tomorrow, "breakfast")}<br>
    ${translations[lang].lunch}: ${field(tomorrow, "lunch")}<br>
    ${translations[lang].dinner}: ${field(tomorrow, "dinner")}
  </div>`;
}

function scheduleNotifications() {
  if (!("Notification" in window)) {
    alert("Notifications are not supported in this browser.");
    return;
  }

  Notification.requestPermission().then(permission => {
    render();
    if (permission !== "granted") return;

    const now = new Date();
    const reminders = [...reminderSchedule];

    waterTimes.forEach(t => {
      reminders.push({
        time: t,
        title_en: "Water time 💧",
        body_en: "Please drink a glass of water.",
        title_kn: "ನೀರಿನ ಸಮಯ 💧",
        body_kn: "ದಯವಿಟ್ಟು ಒಂದು ಗ್ಲಾಸ್ ನೀರು ಕುಡಿಯಿರಿ."
      });
    });

    reminders.forEach(r => {
      const [h, m] = r.time.split(":").map(Number);
      const target = new Date();
      target.setHours(h, m, 0, 0);
      if (target < now) return;

      setTimeout(() => {
        new Notification(lang === "kn" ? r.title_kn : r.title_en, {
          body: lang === "kn" ? r.body_kn : r.body_en,
          icon: "icon-192.png"
        });
      }, target - now);
    });

    new Notification(lang === "kn" ? "ನೆನಪುಗಳು ಆನ್ ✅" : "Notifications enabled ✅", {
      body: lang === "kn" ? "ಇಂದಿನ ನೆನಪುಗಳು ಸಿದ್ಧವಾಗಿವೆ." : "Today's reminders are ready."
    });
  });
}

document.getElementById("langBtn").addEventListener("click", () => {
  lang = lang === "en" ? "kn" : "en";
  localStorage.setItem("lang", lang);
  render();
});

document.getElementById("notifyBtn").addEventListener("click", scheduleNotifications);

document.getElementById("resetBtn").addEventListener("click", () => {
  const day = dietPlan[getDayIndex()].day;
  Object.keys(localStorage).forEach(key => { if (key.startsWith(`d${day}-`)) localStorage.removeItem(key); });
  render();
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js").catch(() => {});
}

render();
