# Game Dev Master

**v3.0 · Codex skill · Unity C# · Web games · Blender**

[English](#english) · [العربية](#العربية) · [Install](#install) · [التثبيت](#التثبيت)

## English

Game Dev Master gives Codex a project workflow, reusable game code and local checks. Use it to turn an idea into a playable prototype, investigate a bug, prepare a static model or measure a change. The instructions, 24 technical guides, code and templates are in English. This README is bilingual. Ask Codex in your preferred language.

**Try it first.** Download this repository using **Code → Download ZIP**, extract it and open `assets/web/index.html` in a desktop browser. In *Night Shift*, move with **WASD** or the arrow keys, hold **Space** to fire at the nearest enemy and survive each wave. **Enter** starts or retries, **Esc** pauses or resumes. No installation or package download is needed for the demo.

### Install

Choose **one** location. The Git commands below work in PowerShell, macOS Terminal and Linux shells with Git installed.

**For your user account** — make the skill available across projects.

```sh
git clone https://github.com/hemaaa2005/game-dev-master.git "$HOME/.agents/skills/game-dev-master"
```

**For one project** — run this from the game project's root directory.

```sh
git clone https://github.com/hemaaa2005/game-dev-master.git .agents/skills/game-dev-master
```

**Without Git** — Extract the ZIP and rename `game-dev-master-main` to `game-dev-master`. Copy that folder into your home directory's `.agents/skills/` or your project's `.agents/skills/`. Create missing folders. For a project tracked by Git, use this copy method if you want the skill files in the parent repository without a nested clone.

**Verify the installation** — The path must end in `game-dev-master/SKILL.md` with no extra folder in between. Open your game project in Codex, type `$game-dev-master` and try the prompt below. If it does not appear, reopen Codex and check the path. See [official skill discovery and invocation](https://developers.openai.com/codex/skills/).

> $game-dev-master Inspect this project without editing it. Identify the engine, entry point and available tests. Separate confirmed findings from anything that requires a device.

**Update** — In a clean Git installation, open the skill folder and run `git pull --ff-only`. For a ZIP installation, back up local changes and replace the folder with a fresh copy. To disable local discovery, move the folder outside the skills directories. Keep evaluation data separate.

### What it does

| Task | What you get |
| --- | --- |
| [Design and production](references/game-dev-playbook.md) | Define a core loop, prototype the riskiest assumption, set acceptance criteria and plan a playable vertical slice. |
| [Unity](references/unity-architecture.md) and [web](references/web-game-architecture.md) | Separate input, simulation and rendering. Reuse [C#](assets/unity/GameCore.cs) or [JavaScript](assets/web/core.js) building blocks for movement, pursuit, cameras, health, inventory, events, state transitions, pooling and profiles. |
| [UI and playtesting](references/game-ui-ux.md) | Map screens to game states, isolate menu input, test focus loss, accessibility and feedback. Use the [playtest checklist](templates/playtest-checklist.md) and [bug report](templates/bug-report.md). |
| [Technical art](references/technical-art.md) | Check a static mesh, generate three levels of detail, export GLB and FBX, reimport them in Blender and render a comparison. Track [asset sources](references/asset-sources.md) and [licenses](templates/asset-license-tracker.md). |
| [QA and performance](references/studio-v2.md) | Run sample tests, inspect project files, compare frame times and benchmark simulation without rendering. |
| [Project evaluation](references/evaluation.md) | Record mistakes, retests, evidence, lessons and before/after metrics. Group recurring issues by key across projects. Review proposals before changing skill instructions. |

### Find an answer in v3.0

Start with the [reference index](references/index.md). Choose a symptom or engine, open one guide and run its verification command. Each guide states what the check covers, what still needs a device or editor, and when its sources were reviewed. The optional offline search uses English keywords. It returns up to three guides with matching terms.

**Worked example** — An enemy walks through mud because the planner minimizes steps. On the [six-tile grid](references/navigation.md), the two-step path costs 10. A four-step detour costs 4. Run `node --test tests/navigation.test.mjs` to compare [JavaScript](assets/web/pathfinding.mjs) and [C#](assets/unity/GridSearch.cs) across 135 maps with an independent cost calculation. This verifies the grid rules. Check collider clearance and movement in the target scene separately.

The [seven small examples](assets/web/labs.mjs) also cover time steps, input, collision, enemy decisions, key-and-door layouts, reloading and prediction. See [evaluation methods and results](references/evaluation.md) for the scope of the tests.

### Example requests

- `$game-dev-master Reproduce firing after closing a shop. Add a regression test for mouse release and Alt+Tab, then apply the smallest fix.`
- `$game-dev-master Compare enemy simulation at 10, 100 and 1,000 agents. Report p95 tick time separately from rendering.`
- `$game-dev-master Audit this static Blender prop. Export three LODs into a new directory and flag silhouette changes.`

### Requirements and limits

Run the [shared command examples](#commands) from the skill folder. Node.js 24 was used for the scripts. The full test runner also needs PowerShell 7 (`pwsh`) on PATH. Blender scripts use Blender's embedded Python. Use an appropriate Unity Editor for scene and import validation.

The supplied tests cover sample code. The C# checks run outside Unity, and the [Unity import checker](assets/unity/Editor/GdmImportCheck.cs) still needs an Editor test. Three.js, WebGL and multiplayer are covered by design guides. The bundled demo uses Canvas. The skill does not install engines, connect MCP servers, publish games or retrain itself.

---

## العربية

**Game Dev Master** مهارة تساعدك على تطوير الألعاب باستخدام Codex، من تجربة الفكرة إلى اختبار نسخة قابلة للعب. تجمع بين تعليمات عمل ومكتبة أكواد وأدوات فحص محلية. كُتبت تعليمات المهارة ومراجعها التقنية الـ24 وأكوادها وقوالبها بالإنجليزية. هذا الدليل متوفر بالعربية والإنجليزية، ويمكنك مخاطبة Codex باللغة التي تفضّلها.

**جرّب اللعبة أولًا.** اختر **Code → Download ZIP** في GitHub، وفك الضغط، ثم افتح `assets/web/index.html` في متصفح الكمبيوتر. في لعبة *Night Shift* تحاول النجاة من موجات الأعداء. اضغط **Enter** للبدء أو إعادة المحاولة، وتحرك بالأسهم أو **WASD**، واستمر بالضغط على **Space** لإطلاق النار على أقرب عدو. استخدم **Esc** للإيقاف المؤقت والاستئناف. لا تحتاج إلى تثبيت المهارة أو تنزيل مكتبات لتجربة اللعبة.

### التثبيت

اختر **طريقة واحدة** حسب المكان الذي تريد استخدام المهارة فيه. تعمل أوامر Git التالية في PowerShell على Windows وفي الطرفية على macOS وLinux عند توفر Git.

**لكل مشاريعك على الجهاز** افتح الطرفية ونفّذ الأمر التالي.

```sh
git clone https://github.com/hemaaa2005/game-dev-master.git "$HOME/.agents/skills/game-dev-master"
```

**لمشروع واحد فقط** افتح الطرفية من المجلد الرئيسي لمشروع اللعبة ثم نفّذ الأمر التالي.

```sh
git clone https://github.com/hemaaa2005/game-dev-master.git .agents/skills/game-dev-master
```

**بدون Git** نزّل ZIP وفك الضغط. غيّر اسم المجلد من `game-dev-master-main` إلى `game-dev-master` وانقله كاملًا إلى `.agents/skills/` داخل مجلد المستخدم أو داخل مجلد المشروع. أنشئ المجلدات الناقصة. إذا أردت تضمين ملفات المهارة داخل مستودع مشروعك دون إنشاء مستودع متداخل، استخدم طريقة النسخ هذه.

**تأكّد من التثبيت.** يجب أن تجد `SKILL.md` مباشرة داخل `game-dev-master`. افتح مشروع اللعبة في Codex واكتب `$game-dev-master` وجرّب الطلب التالي. إذا لم تظهر المهارة، راجع المسار وافتح Codex من جديد. راجع [دليل Codex الرسمي](https://developers.openai.com/codex/skills/).

> $game-dev-master افحص هذا المشروع بدون تعديل ملفاته. حدّد المحرك ونقطة التشغيل والاختبارات المتاحة، ووضّح ما تأكدت منه وما يحتاج تجربة على الجهاز.

**التحديث والإزالة.** إذا ثبّتّها عبر Git ولم تكن لديك تعديلات محلية، شغّل `git pull --ff-only` داخل مجلد المهارة. إذا استخدمت ZIP فاحتفظ بنسخة من تعديلاتك قبل استبدال المجلد. لإيقاف اكتشاف المهارة محليًا، انقل مجلدها خارج مسارات المهارات واحتفظ بسجلات التقييم منفصلة.

### ماذا تقدّم المهارة؟

| المهمة | النتيجة المتوقعة |
| --- | --- |
| [التصميم والإنتاج](references/game-dev-playbook.md) | تحديد ما يفعله اللاعب بشكل متكرر، وتجربة أكثر افتراضات التصميم مخاطرة، ووضع معايير قبول لمرحلة قصيرة قابلة للعب. |
| [Unity](references/unity-architecture.md) و[ألعاب الويب](references/web-game-architecture.md) | فصل الإدخال والمحاكاة والعرض، مع أمثلة [C#](assets/unity/GameCore.cs) و[JavaScript](assets/web/core.js) للحركة والمطاردة والكاميرا والصحة والمخزون والأحداث والحالات وإعادة استخدام الكائنات وحفظ إعدادات اللاعب. |
| [الواجهة وتجربة اللعب](references/game-ui-ux.md) | ربط الشاشات بالحالات ومنع تسرّب ضغطات القوائم إلى اللعب، وفحص فقدان التركيز ووضوح المؤثرات وسهولة الوصول. تتوفر [قائمة فحص](templates/playtest-checklist.md) و[نموذج بلاغ](templates/bug-report.md). |
| [تجهيز النماذج](references/technical-art.md) | فحص مجسم ثابت وإنشاء ثلاثة مستويات تفاصيل وتصدير GLB وFBX ثم إعادة الاستيراد في Blender وإنتاج صورة للمقارنة. راجع [مصادر الأصول](references/asset-sources.md) و[سجل التراخيص](templates/asset-license-tracker.md). |
| [الاختبار والأداء](references/studio-v2.md) | فحص ملفات المشروع وتشغيل اختبارات الأمثلة وتحليل أزمنة الإطارات وقياس تكلفة المحاكاة بمعزل عن الرسم. |
| [تقييم المهارة](references/evaluation.md) | توثيق الأخطاء والحلول وأدلة إعادة الاختبار والدروس ونتائج الأداء قبل التغيير وبعده. يجمع التقرير المشاكل المتكررة حسب مفتاح موحّد، وتبقى تغييرات التعليمات خاضعة للمراجعة. |

### كيف تصل إلى المرجع المناسب في الإصدار 3.0؟

ابدأ من [فهرس المراجع](references/index.md). اختر المشكلة التي يراها اللاعب أو المحرك المستخدم وافتح المرجع الأنسب. لكل مرجع أمر فحص يوضح ما يمكن إثباته وما يحتاج تجربة على الجهاز أو داخل المحرك، مع تاريخ مراجعة المصادر. يدعم البحث المحلي كلمات إنجليزية ويعرض حتى ثلاثة مراجع مع الكلمات التي طابقها. يمكنك وصف المشكلة بالعربية لـ Codex.

**مثال عملي** — عدو يمرّ في الوحل لأن نظام التنقل يختار أقل عدد من الخطوات. في [خريطة من ست خانات](references/navigation.md) كلفة الطريق المباشر من خطوتين هي 10، وكلفة الالتفاف من أربع خطوات هي 4. شغّل `node --test tests/navigation.test.mjs` لمقارنة [JavaScript](assets/web/pathfinding.mjs) و[C#](assets/unity/GridSearch.cs) على 135 خريطة مع حساب مستقل للكلفة. يبقى التأكد من مرور جسم العدو بين العوائق داخل مشهد اللعبة.

تغطي [سبعة أمثلة صغيرة](assets/web/labs.mjs) الزمن والإدخال والتصادم وقرارات الأعداء والأبواب والمفاتيح وإعادة التلقيم والتنبؤ بالحركة. راجع [طريقة التقييم ونتائجه](references/evaluation.md) لفهم حدود الاختبارات.

### أمثلة تطلبها من Codex

- `$game-dev-master أعد إنتاج مشكلة إطلاق النار بعد إغلاق المتجر. اختبر تحرير زر الماوس وتبديل النافذة ثم نفّذ أصغر إصلاح ممكن.`
- `$game-dev-master قارن زمن محاكاة 10 و100 و1000 عدو. افصل زمن المحاكاة عن الرسم واعرض قيمة p95.`
- `$game-dev-master افحص هذا المجسم الثابت في Blender وصدّر ثلاثة مستويات تفاصيل في مجلد جديد، ثم وضّح أين تغيّر الشكل الخارجي.`

### المتطلبات وحدود الاختبار

نفّذ الأوامر أدناه من مجلد المهارة. جُرّبت السكريبتات باستخدام Node.js 24. تحتاج مجموعة الاختبارات الكاملة أيضًا إلى PowerShell 7 وإمكانية تشغيل `pwsh` من الطرفية. تستخدم أدوات Blender نسخة Python المدمجة فيه. يحتاج اختبار المشاهد والاستيراد إلى محرر Unity المناسب للمشروع.

تختبر المجموعة المرفقة أمثلة المستودع. تعمل فحوص C# خارج Unity، وما زالت [أداة فحص الاستيراد](assets/unity/Editor/GdmImportCheck.cs) بحاجة إلى اختبار داخل المحرر. تغطي المراجع Three.js وWebGL واللعب الجماعي إرشاديًا، وتستخدم اللعبة المرفقة Canvas. لا تثبّت المهارة المحركات ولا تربط خوادم MCP ولا تنشر الألعاب أو تعيد تدريب نفسها تلقائيًا.

---

## Commands

**Run from the skill folder · شغّل من مجلد المهارة**

| Command | English | العربية |
| --- | --- | --- |
| `node scripts/route.mjs "weighted grid pathfinding"` | Find relevant guides offline using English keywords | البحث المحلي في المراجع بكلمات إنجليزية |
| `node scripts/knowledge-check.mjs` | Audit guide structure, local links and search examples offline | فحص بنية المراجع والروابط المحلية وأمثلة البحث دون إنترنت |
| `node scripts/studio.mjs test` | Run JavaScript, documentation and standalone C# checks | تشغيل فحوص التوثيق واختبارات JavaScript وC# المستقلة |
| `node scripts/studio.mjs build assets/web` | Check HTML and direct local resources only | فحص صفحة اللعبة ومواردها المحلية المباشرة، دون إنشاء نسخة تنفيذية |
| `node scripts/studio.mjs scan assets/web` | Inspect a folder. Substitute your project path. | فحص مجلد. استبدل المسار بمجلد مشروعك |
| `node scripts/studio.mjs bench` | Measure simulation ticks for 10, 100 and 1,000 enemies | قياس زمن خطوة المحاكاة دون الرسم لثلاثة أعداد من الأعداء |
| `node scripts/studio.mjs frames frames.json 16.67` | Check p95 against an example 16.67 ms budget | مقارنة المئين 95 بميزانية تجريبية قدرها 16.67 مللي ثانية |

For `frames`, provide a JSON array of measured milliseconds, e.g. `[12, 16, 20]`. للأمر الأخير، أنشئ ملفًا يحتوي على مصفوفة أزمنة الإطارات بالمللي ثانية. الأرقام المعروضة أمثلة فقط.

### Evaluation log · سجل التقييم

Run the first command, fill in the draft with actual evidence, then run the last two. Use a new draft filename for each review and store logs outside the public repository.

شغّل الأمر الأول واملأ المسودة بأدلة فعلية قبل تشغيل الأمرين التاليين. استخدم اسم مسودة جديدًا لكل مراجعة، واحفظ السجلات خارج المستودع العام.

```sh
node scripts/evaluate.mjs init ../game-dev-master-review.json
```

```sh
node scripts/evaluate.mjs record ../game-dev-master-evaluations ../game-dev-master-review.json
node scripts/evaluate.mjs report ../game-dev-master-evaluations
```

[SKILL.md](SKILL.md) · [References / المراجع](references/index.md) · [Templates / القوالب](templates/) · [Tests / الاختبارات](tests/)
