/* =====================================================================
   قائمة صور المعرض  —  GALLERY DATA
   ---------------------------------------------------------------------
   لإضافة صورة جديدة (3 خطوات فقط):
     1) ضع الصورة داخل المجلد:  images/gallery/
     2) انسخ سطراً واحداً من الأسفل والصقه في أول القائمة (الأحدث يظهر أولاً)
     3) غيّر src و title و category — ثم احفظ. لا تلمس أي ملف آخر.

   الحقول:
     src       مسار الصورة            مثال: "images/gallery/ma-photo.jpg"
     title     العنوان الظاهر تحت الصورة
     category  اسم التصنيف (يُنشأ زر التصفية تلقائياً عند أول استعمال)
     date      (اختياري) تاريخ أو نص قصير مثل "2026-12" أو "Field Day"

   نصيحة: صغّر الصورة قبل رفعها (عرض 1400px كحد أقصى) لتبقى الصفحة سريعة.
   ===================================================================== */
window.GALLERY = [
  // ↓↓↓ الصق الصور الجديدة هنا (في الأعلى) ↓↓↓

  { src: "images/gallery/station-meteo-1.jpg",    title: "Station météo sur la parcelle expérimentale", category: "Parcelle expérimentale" },
  { src: "images/gallery/station-meteo-2.jpg",    title: "Station météo connectée (capteurs et panneau solaire)", category: "Parcelle expérimentale" },
  { src: "images/gallery/station-meteo-3.jpg",    title: "Capteurs de température et d'humidité", category: "Parcelle expérimentale" },
  { src: "images/gallery/station-meteo-4.jpg",    title: "Station météo et parcelle", category: "Parcelle expérimentale" },
  { src: "images/gallery/panneau-ita.jpg",        title: "Panneau d'entrée de l'ITSA Bir Mezoui", category: "Campus" },
  { src: "images/gallery/portail-ita.jpg",        title: "Portail de l'institut", category: "Campus" },
  { src: "images/gallery/allee-entree-ita.jpg",   title: "Allée d'entrée de l'institut", category: "Campus" },
  { src: "images/gallery/entree-ita.jpg",              title: "Entrée de l'ITA Bir Mezoui",       category: "Campus" },
  { src: "images/gallery/atelier-machinisme.jpg",      title: "Atelier de machinisme agricole",   category: "Ateliers" },
  { src: "images/gallery/salle-informatique.jpg",      title: "Salle informatique",               category: "Équipements" },
  { src: "images/gallery/bibliotheque-1.jpg",          title: "Bibliothèque",                     category: "Équipements" },
  { src: "images/gallery/bibliotheque-2.jpg",          title: "Bibliothèque et espace de travail", category: "Équipements" },
  { src: "images/gallery/salle-impression.jpg",        title: "Espace d'impression",              category: "Équipements" },
  { src: "images/gallery/salle-ecran-interactif.jpg",  title: "Salle avec écran interactif",      category: "Salles de cours" },
  { src: "images/gallery/salle-de-cours.jpg",          title: "Salle de cours",                   category: "Salles de cours" },
  { src: "images/gallery/salle-tableau.jpg",           title: "Salle de cours",                   category: "Salles de cours" },
  { src: "images/gallery/salle-sport-1.jpg",           title: "Salle de sport",                   category: "Vie étudiante" },
  { src: "images/gallery/salle-sport-2.jpg",           title: "Salle de sport",                   category: "Vie étudiante" },
  { src: "images/gallery/espace-detente-1.jpg",        title: "Espace de détente",                category: "Vie étudiante" },
  { src: "images/gallery/espace-detente-2.jpg",        title: "Espace de détente",                category: "Vie étudiante" },
  { src: "images/gallery/campus-nuit-1.jpg",           title: "Le campus de nuit",                category: "Campus" },
  { src: "images/gallery/campus-nuit-2.jpg",           title: "Allées du campus",                 category: "Campus" },
  { src: "images/gallery/campus-nuit-3.jpg",           title: "Allées du campus",                 category: "Campus" }
];
