
## Project reference documentation

- [x] Task: توحيد تعريف المنتج ومصادر البيانات مع فكرة البورتفوليو وباني brief.
  - Acceptance: README وPROJECT-CHARTER وPROJECT-DATA تصف نفس النطاق والحدود.
  - Verify: مراجعة الملفات ومقارنة المصادر المركزية.
  - Files: `README.md`, `docs/PROJECT-CHARTER.md`, `docs/PROJECT-DATA.md`, `project_research.md`

- [x] Task: إنشاء المتطلبات والتحليل والعمارة ومخططات التطوير.
  - Acceptance: وجود PRODUCT-REQUIREMENTS وUX-CONTENT-MODEL وTECHNICAL-ARCHITECTURE وDEVELOPMENT-ROADMAP ومخططين Mermaid.
  - Verify: تدقيق الروابط الداخلية وقابلية قراءة المخططات.
  - Files: `docs/`, `SPEC-MAM_Tkno.md`

- [x] Task: تشغيل الفحوص وحفظ checkpoint للتحديث المرجعي.
  - Acceptance: نجاح check/build/verify:seo/test:visual.
  - Verify: أوامر التحقق والتنظيف النهائي.
  - Files: project metadata and checkpoint

## MAM_Tkno — متابعة مرحلة الهوية والخدمات

- [x] صفحة تعريف رسمية بالهوية والخدمات على المسار `/identity`.
  - تشمل قصة مختصرة، الشعار الرسمي، الخدمات الأربع، الألوان، خط Almarai، وروابط بدء الطلب.
  - أضيفت metadata وJSON-LD من نوع AboutPage.
- [x] توحيد صور المشاريع بقالب `ProjectBrandFrame`.
  - يحافظ على الصور الأصلية ويضيف شريط MAM_Tkno، رقم المشروع، التصنيف، لون accent وطبقة تباين موحدة.
  - استُخدم في بطاقات المشاريع ودراسات الحالة.
- [x] إضافة `ServiceContactCard` داخل صفحات خدمات البرمجة والتصميم.
  - الاسم وملخص الاحتياج فقط، مع تفعيل واتساب والبريد بعد اكتمال الحد الأدنى.
  - لا يوجد إرسال تلقائي؛ الرسالة تُجهز للمراجعة قبل الإرسال.
- [x] توسيع `scripts/visual-smoke.mjs` ليغطي الصفحة الرئيسية، دراسة حالة، صفحة الهوية، وصفحة خدمة عند 390 و768 بكسل، مع تحقق من النموذج المختصر.
- [x] تشغيل `check` و`build` و`verify:seo` و`test:visual` بنجاح.

## MAM_Tkno — تحسين تجربة التمرير والتنقل

- [x] تطبيق هيدر ثابت مصغّر عالي التباين مع إخفاء لطيف أثناء النزول وإظهار عند الصعود أو قرب أعلى الصفحة.
- [x] إضافة مؤشر تقدم التمرير، حالة المسار الحالي، رابط تخطي للمحتوى، وزر عودة إلى أعلى الصفحة.
- [x] تحسين القائمة الجوالة: إغلاق عبر Escape والخلفية، قفل تمرير الصفحة، وإبراز أهداف لمس مناسبة.
- [x] ضبط `scroll-margin-top` للأقسام حتى لا يغطيها الهيدر عند الانتقال بالروابط.
- [x] إضافة تحقق متصفح آلي لسلوكيات التنقل الجديدة في `scripts/visual-smoke.mjs` على 390 و768 بكسل.
- [x] نجاح `check` و`build` و`verify:seo` و`test:visual` بعد التعديلات.
- [x] توثيق الدراسة والمراجع في `docs/navigation-ux-study.md`.

### المتبقي لاحقًا

- مراجعة صور المعاينة النهائية يدويًا عبر preview قبل النشر.
- تحسين تقسيم حزمة JavaScript إذا أصبح حجم chunk عائقًا في الأداء؛ التحذير الحالي غير حاجب.
