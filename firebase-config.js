// =====================================================
//  إعدادات مزاين الحلال — عدّل هذا الملف فقط
// =====================================================

// 1) انسخ إعدادات مشروعك من Firebase:
//    Project settings ← Your apps ← Web app ← firebaseConfig
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDHaidYVE6cfzbDCSaytDwvN3Sy-5zPJHI",
  authDomain: "mzayinalhalal.firebaseapp.com",
  projectId: "mzayinalhalal",
  storageBucket: "mzayinalhalal.firebasestorage.app",
  messagingSenderId: "40320780755",
  appId: "1:40320780755:web:542499ce0f34da22e1c726"
};

// 2) بيانات الحساب البنكي اللي يحوّل عليه أصحاب المرحان
window.BANK = {
  name: "اسم البنك",
  holder: "اسم صاحب الحساب",
  iban: "SA00 0000 0000 0000 0000 0000"
};

// 3) قيمة الاشتراك الشهري بالريال
window.SUB_PRICE = 99;

// 4) رسوم إعلان سوق الحلال (30 يوم)
window.AD_PRICE = 33;

// 5) رسوم دخول المزاد (غير مستردة)
window.ENTRY_FEE = 100;

// 6) رسوم البيع على صاحب المزاد (نسبة مئوية من سعر البيع)
window.SELLER_PCT = 0.5;

// 7) رفع فيديو وصور المزاد (اختياري) — حساب Cloudinary مجاني
//    اترك القيم فاضية لو ما عندك حساب: الصور تتصغّر وتنحفظ، والفيديو يكون رابط يوتيوب
window.CLOUDINARY = {
  cloudName: "ekysqndi",
  uploadPreset: "mazayen"
};

// 8) البث المباشر داخل الموقع (Agora)
window.AGORA_APP_ID = "d43d9fc8b6624dae880ed3c04747b855";
window.AGORA_CERT = "fc241b15679549ef90c552837878d960";

// 9) إيميل التواصل للتطبيق
window.CONTACT_EMAIL = "mzayinalhalal@gmail.com";
