# Developer Portfolio | البورتفوليو الشخصي

[English](#english) | [العربية](#arabic)

<a id="english"></a>

## English

A personal portfolio built with Angular 17 to present full-stack .NET and Angular experience, technical skills, education, and selected software and AI projects. The application includes a prerendered page for static hosting, with an optional Express-based server-rendering entry point.

### Features

- Dedicated sections for introduction, experience, skills, education, projects, and contact.
- Project search and filtering by **All**, **Full Stack**, and **AI**.
- Project cards with optional source, documentation, demo, and video links.
- Downloadable CV served from public assets.
- Section-aware navigation using `IntersectionObserver`.
- Smooth navigation that respects the visitor's reduced-motion preference.
- Contact form that sends messages through Web3Forms without publishing the recipient's email address in the page.
- GitHub Pages deployment workflow and Netlify configuration.

### Technology stack

| Area | Technology |
| --- | --- |
| Frontend | Angular 17.3, standalone components, TypeScript 5.4 |
| UI | HTML, CSS, Angular Forms |
| Reactive library | RxJS 7.8 |
| Rendering | Angular SSR and prerendering |
| Optional server | Express 4 |
| Test tooling | Jasmine and Karma |
| Deployment | GitHub Actions / Pages, Netlify configuration |

### Run locally

Use a Node.js version compatible with Angular 17.3. The committed GitHub Actions workflow uses Node.js 20; this identifies the repository's build configuration, rather than a claim about current runtime support.

```powershell
git clone https://github.com/tasneem2ahmad/my-protfolio.git
cd my-protfolio
npm ci
npm start
```

Open `http://localhost:4200/`.

### Commands

| Command | Purpose |
| --- | --- |
| `npm start` | Run the development server |
| `npm run build` | Build the production application and prerendered output |
| `npm run watch` | Rebuild in development mode when files change |
| `npm test` | Run the configured Jasmine/Karma tests |
| `npm run serve:ssr:my-protfolio` | Run the built Express SSR server |

Run a production build before using the SSR command.

### Project structure

| Path | Responsibility |
| --- | --- |
| `src/app/protfilo/portfolio.data.ts` | Experience, education, skills, and project data |
| `src/app/protfilo/components/` | Individual portfolio sections |
| `src/app/protfilo/protfilo.component.ts` | Section navigation and intersection tracking |
| `src/app/protfilo/protfilo.component.css` | Portfolio styling |
| `src/assets/Tasneem-Shehata-CV.pdf` | Public downloadable CV |
| `server.ts` | Express SSR entry point |
| `.github/workflows/deploy-pages.yml` | GitHub Pages build and deployment |
| `netlify.toml` | Netlify build and publish configuration |

The `protfilo` directory spelling matches the existing source.

### Customize content

1. Edit `portfolio.data.ts` to update skills, employment, education, and projects.
2. Replace the CV PDF in `src/assets/` and keep the template's filename reference consistent.
3. Update section templates or the portfolio stylesheet as needed.
4. Rebuild and verify project links, the CV download, navigation, and contact behavior.

The contact form sends messages to Web3Forms. Its access key is public and acts as an alias for the recipient's email address. Keep private contact details out of source files and the public CV. The public repository's earlier commits may still contain older copies of those details.

### Build and deploy

#### Static output

```powershell
npm run build
```

Publish the contents of **`dist/my-protfolio/browser`**. Its root should contain `index.html`.

#### GitHub Pages

The included workflow builds on pushes to `master` and supports manual execution. Configure the repository's Pages source as **GitHub Actions**. The workflow builds with:

```powershell
npm run build -- --base-href /my-protfolio/
```

Use the deployment URL reported by the workflow after a successful deployment.

#### Netlify

Import the repository into Netlify and use the committed configuration: build command `npm run build`, publish directory `dist/my-protfolio/browser`. For manual deployment, build locally and upload the browser output folder using Netlify Drop.

#### Cloudflare Pages manual upload

Build locally and upload `dist/my-protfolio/browser` through a Pages Direct Upload project. Upload the browser output rather than the source repository or SSR server directory.

### Roadmap

Planned improvements are listed separately from the existing portfolio features.

- [ ] Add stronger abuse controls if the form begins receiving unwanted submissions.
- [ ] Expand automated coverage for project filtering, navigation, and contact behavior.
- [ ] Add automated checks for project links and the published CV asset.
- [ ] Add richer project case studies as supporting material becomes available.

The current contact form submits to Web3Forms and shows a success or failure message.

### Verification

The portfolio is built locally before publication; verify the GitHub Pages workflow and live contact form after each deployment.

### Author

[Tasneem Shehata](https://github.com/tasneem2ahmad)

---

<a id="arabic"></a>

## العربية

### نبذة عن المشروع

موقع شخصي مبني باستخدام Angular 17 لعرض الخبرة العملية في تطوير تطبيقات Full Stack باستخدام .NET وAngular، والمهارات والتعليم والمشاريع المختارة في البرمجيات والذكاء الاصطناعي.

يدعم المشروع إنشاء صفحة مسبقة التصيير للنشر كملفات ثابتة، ويحتوي أيضًا على نقطة تشغيل اختيارية باستخدام Express للتصيير على الخادم.

### المميزات

- أقسام للتعريف الشخصي والخبرات والمهارات والتعليم والمشاريع والتواصل.
- البحث في أسماء المشاريع وتصفيتها حسب All وFull Stack وAI.
- بطاقات مشاريع بروابط اختيارية للكود والتوثيق والعروض والفيديوهات.
- تنزيل السيرة الذاتية من ملفات الموقع العامة.
- تحديث القسم النشط في التنقل باستخدام `IntersectionObserver`.
- تنقل سلس يحترم تفضيل المستخدم لتقليل الحركة.
- نموذج تواصل يرسل الرسائل عبر Web3Forms من غير نشر عنوان البريد المستلم داخل الصفحة.
- إعدادات للنشر على GitHub Pages وNetlify.

### التقنيات المستخدمة

| الجزء | التقنية |
| --- | --- |
| الواجهة | Angular 17.3 وStandalone Components وTypeScript 5.4 |
| تصميم الواجهة | HTML وCSS وAngular Forms |
| البرمجة التفاعلية | RxJS 7.8 |
| التصيير | Angular SSR وPrerendering |
| خادم اختياري | Express 4 |
| أدوات الاختبار | Jasmine وKarma |
| النشر | GitHub Actions وGitHub Pages وإعداد Netlify |

### التشغيل محليًا

استخدم إصدار Node.js متوافقًا مع Angular 17.3. ملف GitHub Actions الموجود في المستودع يستخدم Node.js 20؛ هذه معلومة عن إعداد البناء المسجّل في المشروع، ولا تعني تأكيد حالة دعم هذا الإصدار حاليًا.

```powershell
git clone https://github.com/tasneem2ahmad/my-protfolio.git
cd my-protfolio
npm ci
npm start
```

افتح `http://localhost:4200/`.

### الأوامر المتاحة

| الأمر | الوظيفة |
| --- | --- |
| `npm start` | تشغيل خادم التطوير |
| `npm run build` | إنشاء نسخة الإنتاج والصفحة مسبقة التصيير |
| `npm run watch` | إعادة البناء عند تغيير الملفات في وضع التطوير |
| `npm test` | تشغيل الاختبارات المضبوطة باستخدام Jasmine وKarma |
| `npm run serve:ssr:my-protfolio` | تشغيل خادم Express بعد البناء |

نفّذ أمر بناء الإنتاج قبل تشغيل SSR.

### تنظيم المشروع

| المسار | المسؤولية |
| --- | --- |
| `src/app/protfilo/portfolio.data.ts` | بيانات الخبرة والتعليم والمهارات والمشاريع |
| `src/app/protfilo/components/` | مكوّنات أقسام البورتفوليو |
| `src/app/protfilo/protfilo.component.ts` | التنقل وتتبع الأقسام الظاهرة |
| `src/app/protfilo/protfilo.component.css` | تنسيق البورتفوليو |
| `src/assets/Tasneem-Shehata-CV.pdf` | ملف السيرة الذاتية المنشور |
| `server.ts` | نقطة تشغيل Express للتصيير على الخادم |
| `.github/workflows/deploy-pages.yml` | خطوات البناء والنشر على GitHub Pages |
| `netlify.toml` | إعداد بناء ونشر Netlify |

تهجئة `protfilo` في المسارات مطابقة للمجلد الموجود في الكود.

### تعديل المحتوى

1. حدّث بيانات الخبرة والمهارات والتعليم والمشاريع في `portfolio.data.ts`.
2. استبدل السيرة الذاتية داخل `src/assets/` مع الحفاظ على تطابق اسم الملف مع الرابط في القالب.
3. عدّل قوالب الأقسام أو ملف التنسيق عند الحاجة.
4. أعد البناء وراجع روابط المشاريع والسيرة الذاتية والتنقل والتواصل.

نموذج التواصل يرسل الرسائل عبر Web3Forms. مفتاح النموذج ظاهر في الواجهة ويعمل كبديل لعنوان البريد المستلم. احتفظ ببيانات التواصل الخاصة خارج الكود والسيرة المنشورة؛ قد تظل نسخ قديمة منها في سجل المستودع العام.

### البناء والنشر

#### ملفات النشر الثابت

```powershell
npm run build
```

ارفع محتويات مجلد `dist/my-protfolio/browser`، بحيث يكون `index.html` في جذر ملفات النشر.

#### GitHub Pages

ملف Workflow يعمل عند الدفع إلى فرع `master` ويدعم التشغيل اليدوي. اضبط مصدر Pages داخل إعدادات المستودع على GitHub Actions. أمر البناء المستخدم هو:

```powershell
npm run build -- --base-href /my-protfolio/
```

استخدم رابط النشر الذي تعرضه نتيجة Workflow الناجحة.

#### Netlify

اربط المستودع بالموقع واستخدم الإعداد الموجود: أمر البناء `npm run build`، ومجلد النشر `dist/my-protfolio/browser`. للنشر اليدوي، ارفع مجلد browser الناتج إلى Netlify Drop.

#### Cloudflare Pages

يمكن رفع مجلد `dist/my-protfolio/browser` بعد البناء باستخدام Direct Upload. المطلوب هو ناتج المتصفح، وليس مجلد الكود أو ملفات خادم SSR.

### خطط التطوير القادمة

التحسينات التالية مخططة بصورة منفصلة عن المميزات الموجودة بالفعل.

- [ ] إضافة حماية أقوى من إساءة الاستخدام إذا زادت الرسائل غير المرغوبة.
- [ ] توسيع الاختبارات الآلية للبحث والتصفية والتنقل والتواصل.
- [ ] إضافة فحوصات آلية لروابط المشاريع وملف السيرة الذاتية المنشور.
- [ ] إضافة دراسات حالة أكثر تفصيلًا للمشاريع عند توافر المواد الداعمة.

نموذج التواصل الحالي يرسل عبر Web3Forms ويعرض نتيجة الإرسال أو الفشل.

### التحقق

ابنِ الموقع محليًا قبل النشر، وراجع نتيجة GitHub Pages ونموذج التواصل بعد كل تحديث.

### المطوّرة

[تسنيم شحاتة](https://github.com/tasneem2ahmad)
