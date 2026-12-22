# Unity
اقرأ ProjectSettings/ProjectVersion.txt وPackages/manifest.json وpackages-lock.json والـrender pipeline ونظام الإدخال. احفظ ملفات meta مع أصولها. افحص overrides ومراجع Inspector المفقودة قبل تعديل Prefab.
اجعل Domain مكتبة C# مستقلة، وApplication يطبق الأوامر ويرسل أحداثاً بعد التغيير، وMonoBehaviour يربط المشهد. مثال داخل Domain

    public sealed class Health {
        public int Hp { get; private set; }
        public Health(int hp) => Hp = System.Math.Max(0, hp);
        public bool Hit(int amount) {
            if (Hp == 0 || amount <= 0) return false;
            Hp = System.Math.Max(0, Hp - amount);
            return Hp == 0;
        }
    }

في EditMode أنشئ Health(3) وتحقق بـ NUnit من true ثم false لضربتين بقيمة 4 ومن Hp يساوي صفر. في PlayMode بدّل المشهد مرتين وتأكد من حدث موت واحد فقط. اربط قنوات ScriptableObject ذات نوع محدد في OnEnable وافصل في OnDisable. صفّر حالة الجلسة عند إعادة التشغيل حتى مع تعطيل Domain Reload. انسخ إعدادات الأصل إلى حالة تشغيل مستقلة.
التقط حواف الإدخال في Update أو callbacks حسب ضبط الحزمة. خزّن الأمر برقم tick واستهلكه مرة في FixedUpdate للفيزياء. لا تضرب سرعة Rigidbody في dt عند تعيينها. حرّك الكاميرا بعد الهدف في LateUpdate. عالج Pause بتبديل Action Maps وحارس داخل المحاكاة. استخدم unscaledDeltaTime للقوائم وأعد قيمة timeScale السابقة عند انتهاء آخر سبب للتجميد.
راجع https://docs.unity3d.com/6000.0/Documentation/ScriptReference/MonoBehaviour.FixedUpdate.html وطابق الإصدار. نفّذ لكل وضع بمسارات مطلقة ونتائج جديدة في مشروع غير مفتوح بمحرر آخر

    Unity.exe -batchmode -projectPath PROJECT -runTests -testPlatform EditMode -testResults RESULTS.xml -logFile LOG

كرّر مع PlayMode وافحص عدد الاختبارات والفشل والتخطي والـlog. لا تعتبر ملفًا قديمًا أو صفر اختبارات نجاحًا.
