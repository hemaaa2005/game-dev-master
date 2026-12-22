# Canvas / TypeScript / Three.js
اعتمد مدير الحزم وملف القفل الموجودين. افصل tick(state, commands, rng) عن draw(snapshot, alpha). استخدم discriminated unions للحالات في TS وتحقق من JSON عند التحميل. مثال حلقة محلية بالثواني

    let last, acc = 0, id;
    const dt = 1 / 60;
    function frame(ms) {
      const elapsed = last == null ? 0 : Math.max(0,(ms-last)/1000);
      last = ms;
      acc += Math.min(elapsed,0.1);
      while (acc >= dt) { tick(dt); acc -= dt; }
      draw(acc/dt);
      id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);

ألغِ id والمستمعين عند التفكيك. عند blur أو hidden صفّر last وacc والمدخلات وعلّق اللعب حتى الاستئناف. سجّل الزمن المقصوص. للشبكة أعد المزامنة مع الخادم. افصل حواف الأزرار عن الضغط المستمر.
Canvas 2D مناسب للـsprites. اضبط backing store بمقاس CSS في DPR محدود حسب القياس، وأعد setTransform بعد resize. حوّل المؤشر عبر bounding rect إلى وحدات العالم. اجمع الطبقات الثابتة وافحص تعبئة البكسلات.
في Three.js حدّث aspect وprojection بعد resize. راقب renderer.info وأعد استخدام geometry وinstances. حرّر المواد والخامات والهندسة عند انتهاء آخر مالك. في WebGL الخام أعد إنشاء buffers وprograms بعد context restoration. اختبر فقدان السياق وفشل تحميل GLB وCORS والصوت بعد أول تفاعل. اختبر البناء الإنتاجي عبر HTTP مع console وnetwork وتفاعل فعلي.
https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
https://threejs.org/manual/pages/cleanup.html
