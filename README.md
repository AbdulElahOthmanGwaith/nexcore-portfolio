# NexCore Innovations - Portfolio Website
## موقع معرض الأعمال والشركة

<div align="center">

![NexCore Logo](assets/images/logo.svg)

**رائدو مستقبل الذكاء الاصطناعي والحلول التقنية المتقدمة**

[Pусский](README.md) | [English](README-en.md) | **العربية**

</div>

---

## 📋 نظرة عامة

هذا المشروع عبارة عن موقع ويب شامل ومتكامل لشركة NexCore Innovations، يعرض خدمات الشركة ومشاريعها وأعمالها بطريقة احترافية وعصرية. يتميز الموقع بدعم ثنائي اللغة (العربية والإنجليزية)، ونظام سمات داكن/فاتح، وتصميم متجاوب يعمل على جميع الأجهزة.

### ✨ المميزات الرئيسية

- 🌙 **نظام الوضع الداكن/الفاتح** - تبديل سلس بين الثيمات
- 🌍 **دعم ثنائي اللغة** - العربية مع دعم RTL والإنجليزية
- 📱 **تصميم متجاوب** - يعمل بشكل مثالي على جميع الأجهزة
- 🚀 **محسّن لمحركات البحث** - SEO متكامل مع Schema.org
- 🔒 **آمن ومؤمّن** - روابط HTTPS وترويسات أمنية
- ⚡ **أداء عالي** - تحميل سريع وتجربة مستخدم سلسة
- 🔄 **حفظ تلقائي** - حفظ النماذج تلقائياً
- 💾 **نسخ احتياطي تلقائي** - إنشاء نسخ احتياطية دورية
- 📊 **مخططات تفصيلية** - عرض المشاريع الكبيرة
- 🎥 **دعم الوسائط** - صور وفيديوهات
- 💻 **مستودع أكواد** - أمثلة برمجية مفتوحة المصدر

---

## 📁 هيكل المشروع

```
nexcore-portfolio/
├── index.html                    # الصفحة الرئيسية
├── google-site-verification.html # ملف تحقق جوجل
├── robots.txt                    # ملف robots لمحركات البحث
├── sitemap.xml                   # خريطة الموقع
├── assets/
│   ├── css/
│   │   ├── main.css             # الأنماط الرئيسية
│   │   ├── rtl.css              # أنماط اللغة العربية
│   │   └── themes.css           # نظام الثيمات
│   ├── js/
│   │   └── app.js               # سكريبتات التطبيق الرئيسية
│   ├── images/                  # صور الموقع
│   ├── svg/                     # ملفات SVG
│   ├── media/                   # الوسائط (صور وفيديو)
│   └── videos/                  # ملفات الفيديو
├── data/
│   ├── translations.json        # بيانات الترجمات
│   └── projects.json            # بيانات المشاريع
└── deployment/
    ├── github-workflows/        # GitHub Actions
    │   └── deploy.yml
    ├── netlify/
    │   └── netlify.toml         # Netlify configuration
    └── vercel/
        └── vercel.json          # Vercel configuration
```

---

## 🚀 كيفية النشر

### النشر على GitHub Pages

1. ارفع المشروع إلى مستودع GitHub
2. اذهب إلى Settings > Pages
3. اختر الفرع الرئيسي (main/master)
4. انقر على Save

أو استخدم GitHub Actions الموجود في `deployment/github-workflows/deploy.yml`

### النشر على Netlify

1. سجل الدخول إلى Netlify
2. اسحب مجلد المشروع أو صلّه بـ Git
3. Netlify سيكتشف الإعدادات من `netlify.toml`
4. انقر على Deploy site

### النشر على Vercel

1. سجل الدخول إلى Vercel
2. استورد المشروع من GitHub
3. Vercel سيقرأ الإعدادات من `vercel.json`
4. انقر على Deploy

---

## 🎨 التخصيص

### تغيير الألوان

عدل ملف `assets/css/themes.css`:

```css
:root {
  --accent-primary: #your-color;
  --accent-secondary: #your-color;
}
```

### إضافة لغات جديدة

1. عدل `data/translations.json`
2. أضف اللغة الجديدة في `initializeLanguage()` بـ `assets/js/app.js`

### إضافة مشاريع جديدة

1. أضف المشروع في `data/projects.json`
2. أضف الصور في `assets/images/`
3. أضف الفيديوهات في `assets/videos/`

---

## 📱 المتصفحات المدعومة

- Chrome (الإصدار الأخير)
- Firefox (الإصدار الأخير)
- Safari (الإصدار الأخير)
- Edge (الإصدار الأخير)
- Opera (الإصدار الأخير)
- iOS Safari
- Android Chrome

---

## 🔒 الأمان

- ✅ HTTPS تلقائي (عند النشر)
- ✅ XSS Protection
- ✅ Content Security Policy
- ✅ Strict Transport Security
- ✅ X-Frame-Options: DENY

---

## 📈 SEO

- ✅ Schema.org markup
- ✅ Open Graph meta tags
- ✅ Twitter Cards
- ✅ XML Sitemap
- ✅ Robots.txt
- ✅ Canonical URLs
- ✅ Multi-language hreflang

---

## 🛠️ التقنيات المستخدمة

- **HTML5** - بنية الصفحة
- **CSS3** - الأنماط والتصميم
- **JavaScript (ES6+)** - التفاعلية
- **CSS Variables** - نظام الثيمات
- **JSON** - بيانات الترجمة والمشاريع
- **SVG** - الرسومات المتجهة

---

## 📝 الترخيص

هذا المشروع مرخص تحت MIT License.

---

## 📞 التواصل

- **البريد الإلكتروني:** hello@nexcore.io
- **الموقع:** https://nexcore.io
- **GitHub:** https://github.com/nexcore
- **LinkedIn:** https://linkedin.com/company/nexcore

---

<div align="center">

**صُنع بـ ❤️ بواسطة NexCore Innovations**

© 2026 NexCore Innovations. جميع الحقوق محفوظة.

</div>
 
