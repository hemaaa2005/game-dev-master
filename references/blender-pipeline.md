# Blender → runtime
اعمل على نسخة. طابق الوحدات بمرجع متر واحد وحدد pivot واتجاه الأمام. عدّل النسب والتفاصيل والمواد، افحص Face Orientation وUV checker والتداخل المقصود وكثافة texels. أصلح normals للأجزاء المغلقة نحو الخارج. طبّق Rotation وScale فقط بعد فحص تأثيرهما على modifiers والآباء والـrig. افصل الأصل عالي التفاصيل عن نسخ LOD.
احفظ النسخة في Object Mode مع تحديد عناصر التصدير فقط بما فيها الآباء المطلوبة. من جذر المهارة، استبدل المسارات وشغّل

    blender --background --factory-startup --disable-autoexec copy.blend --python-exit-code 1 --python scripts/blender-validate.py
    blender --background --factory-startup --disable-autoexec copy.blend --python-exit-code 1 --python scripts/blender-export-glb.py -- out.glb
    blender --background --factory-startup --disable-autoexec copy.blend --python-exit-code 1 --python scripts/blender-export-fbx.py -- out.fbx

راجع JSON قبل التصدير. الفحص يحسب مثلثات المجسمات المحددة بعد modifiers ويبلغ عن التحويلات المحلية وانعكاس العالم وغياب UV والأوجه المتدهورة. لا يثبت اتجاه كل وجه أو صحة UV أو تكلفة instances. التصدير يمنع الكتابة فوق الملف الرئيسي. اعزل كل تصدير في مجلد جديد. استخدم GLB للويب أو مستورد Unity متوافق مثبت، وFBX هنا للأصول الساكنة فقط. انقل خامات FBX التابعة وراجع روابطها. للحركة جهّز preset مستقل واختبر bind pose والوزن وroot motion وأول وآخر frame لكل clip.
أعد الاستيراد بمشهد فارغ ثم في المحرك. قارن المقاس والاتجاه والمحور والمثلثات والمواد والشفافية والإضاءة والتصادم في لقطة ثابتة. راجع https://docs.blender.org/api/current/bpy.ops.export_scene.html
