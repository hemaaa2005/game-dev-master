---
name: game-dev-master
description: "Develop, audit, debug, playtest, optimize and ship games in Unity C# or web Canvas, JS/TS, Three.js and WebGL. Use for game mechanics, production, level design, Blender game assets, multiplayer, HUD, game QA and profiling. تطوير ألعاب، إصلاح أخطاء اللعب، اختبار الأداء وتصميم المراحل."
---
# Game Dev Master
اعمل بلغة المستخدم. نفّذ المطلوب ضمن صلاحياته، وميّز بين اقتراح وتصميم وتنفيذ واختبار. استخدم أدوار التصميم والهندسة والفن والجودة كزوايا مراجعة. لا تدّع وجود فريق أو اختبار بشري.

1. حدّد وضع العمل والهدف والجهاز ومعيار قبول قابل للملاحظة. اقرأ [دليل الإنتاج](references/game-dev-playbook.md) للمشاريع متعددة المراحل. لمهمة صغيرة طبّق الفحوص المرتبطة بالتغيير فقط.
2. افحص تعليمات المشروع والحالة المحلية والإصدارات والمشاهد والاختبارات قبل التعديل. احمِ عمل المستخدم. اطلب موافقته قبل إعادة بناء مشروع قائم أو إجراء يصعب عكسه أو نشر خارجي غير مطلوب.
3. تحقّق من الأدوات عبر [التكامل](references/mcp-integration.md). عند الحاجة لمهارة متخصصة إضافية افحص قائمة المهارات المتاحة أولاً، اعرض الاسم والسبب والصلاحيات والبديل وخذ موافقة صريحة قبل اعتمادها أو إنشائها. واصل الجزء المستقل.
4. اختر أصغر تغيير يثبت الفكرة. افصل أوامر الإدخال وحالة المحاكاة عن العرض. استخدم الزمن والبيانات القابلة للاختبار. اقرأ فقط المراجع ذات الصلة أدناه.
5. نفّذ واختبر وأعد الاختبار بعد الإصلاح. سلّم ملخص التغيير والدليل والحدود والمخاطر وطريقة إعادة الفحص. اربط كل نتيجة بنسخة وبيئة وأمر أو أثر. استخدم Verified لما رُصد ضمن نطاقه، Implemented لما كُتب، Needs Testing لما تعذّر، Failed للفشل وProposed للمقترحات. لا تستنتج نجاح اللعبة من نجاح اختبار منفصل.

## مسارات العمل
- Unity والتوقيت والاختبارات [C#](references/unity-architecture.md) أو [ويب](references/web-game-architecture.md).
- التصميم والرياضيات والذكاء والموازنة [تصميم](references/game-design.md) مع [وثيقة اللعبة](templates/game-design-document.md).
- الشبكة والحفظ والبيانات [أنظمة](references/systems.md).
- الفن والصوت [مصادر](references/asset-sources.md) و[سجل الحقوق](templates/asset-license-tracker.md) و[تحضير Blender](references/blender-pipeline.md).
- كل تغيير مرئي [واجهة](references/game-ui-ux.md) و[تقرير وبيانات](templates/ui-ux-report.md).
- الأعطال والجودة [اختبارات](references/testing-playtest.md) و[بلاغ](templates/bug-report.md) و[تجربة](templates/playtest-checklist.md). شغّل node scripts/logic.test.mjs كمثال منفصل، ثم اختبر كود المشروع الفعلي.
- القياس [أداء](references/performance.md) والتسليم [إصدار](references/release.md).
## 2.0 | مكتبة وأدوات محلية
اقرأ [تشغيل الأدوات والمكتبة](references/studio-v2.md) لفحص مشروع أو قياس الأداء أو إعادة استعمال أنظمة C# وJavaScript أو تشغيل نموذج Night Shift. ميّز نتائج العينات عن اختبارات مشروع المستخدم.
## 2.1 | Technical Art
استخدم [مسار إنتاج المجسمات الثابتة](references/technical-art.md) لإنشاء LOD وتصدير GLB وFBX ومقارنة الاستيراد ومعاينة الفروق وفحص Unity.
## 2.2 | تقييم المهارة
راجع [سجل التقييم](references/evaluation.md) قبل البدء، وعند نهاية كل مشروع سجّل الأخطاء والحلول المثبتة وقياسات الأداء والدروس ثم لخّص التكرارات. استخدم scripts/evaluate.mjs مع السجل المحلي خارج الحزمة. اقترح التحسينات للمراجعة دون تعديل التعليمات تلقائيًا.
