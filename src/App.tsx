const steps = [
  {
    title: "Пропишите base под Pages",
    desc: "В vite.config.ts укажите base: \"/<repo>/\" — это главный фикс белого экрана (404 на ассетах).",
    command: "base: \"/<repo>/\"",
  },
  {
    title: "Соберите проект",
    desc: "npm run build → папка dist/. Проверить прод-режим можно npm run preview.",
    command: "npm run build",
  },
  {
    title: "Залейте dist в gh-pages",
    desc: "Отправьте собранный dist/ в ветку gh-pages (вручную или через GitHub Actions).",
    command: "git push origin gh-pages",
  },
  {
    title: "Включите Pages",
    desc: "Settings → Pages → Deploy from a branch → gh-pages / (root). Итоговый URL: https://username.github.io/<repo>/",
    command: "Pages: gh-pages / root",
  },
];

const diagnostics = [
  {
    title: "Браузер ищет /assets/*.js в корне",
    hint: "В DevTools Network видите 404 на /assets/... — значит base не совпадает с именем репозитория. Поставьте base: \"/<repo>/\" и пересоберите.",
  },
  {
    title: "Открываете dist/index.html как file://",
    hint: "Статические импорты ломаются. Поднимите локальный сервер: npm run preview или npx serve dist.",
  },
  {
    title: "Не тот URL в Settings → Pages",
    hint: "Убедитесь, что выбрана ветка gh-pages и корень /. После смены настроек дождитесь зелёной галочки Deployments.",
  },
  {
    title: "Кастомный домен",
    hint: "Если используете свой домен — ставьте base: \"/\" перед сборкой.",
  },
];

const quickCommands = [
  {
    label: "Запуск dev",
    cmd: "npm run dev",
    desc: "Локальная разработка http://localhost:5173",
  },
  {
    label: "Прод сборка",
    cmd: "npm run build",
    desc: "Формирует dist/ с учётом base",
  },
  {
    label: "Предпросмотр",
    cmd: "npm run preview",
    desc: "Эмуляция прода локально",
  },
  {
    label: "Ветка gh-pages",
    cmd: "git subtree push --prefix dist origin gh-pages",
    desc: "Быстрая публикация без Actions",
  },
];

const faq = [
  {
    q: "Какой путь указать?",
    a: "Всегда base: \"/<repo>/\". Пример: repo = my-app → base: \"/my-app/\" и итоговый URL https://username.github.io/my-app/.",
  },
  {
    q: "Почему белый экран?",
    a: "Ассеты ищутся по /assets/... и отдают 404. Исправьте base, пересоберите и заново залейте dist/ на gh-pages.",
  },
  {
    q: "Нужно ли менять пути к картинкам?",
    a: "Нет, Vite сам перелинковывает ассеты. Главное — не жёстко прописывать /img.png, а использовать импорт или относительные пути.",
  },
  {
    q: "SPA и обновление страницы",
    a: "Для gh-pages достаточно base. Дополнительно можно скопировать dist/index.html в dist/404.html, чтобы роуты SPA открывались сразу.",
  },
];

export default function App() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-50">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-10 top-[-10rem] h-80 w-80 rounded-full bg-indigo-500/20 blur-[110px]" />
        <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-violet-400/20 blur-[120px]" />
        <div className="absolute bottom-[-6rem] left-1/3 h-72 w-72 rounded-full bg-cyan-400/15 blur-[120px]" />
      </div>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16">
        <header className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/70 p-10 shadow-xl shadow-indigo-900/30 backdrop-blur">
          <div className="inline-flex items-center gap-3 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-100">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            Белый экран на GitHub Pages? Проверьте base
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-4">
              <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Готовый путь для Vite/React на GitHub Pages: base = "/&lt;repo&gt;/"
              </h1>
              <p className="text-lg text-slate-200/80">
                Белый экран чаще всего из-за 404 на ассетах. Добавьте base, соберите dist и
                опубликуйте в gh-pages — ниже полный чеклист и диагностика.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#steps"
                  className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-[1px] hover:bg-indigo-400"
                >
                  Шаги деплоя
                  <span aria-hidden>→</span>
                </a>
                <a
                  href="#diagnostics"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/90 transition hover:-translate-y-[1px] hover:border-indigo-300/70 hover:text-white"
                >
                  Исправить белый экран
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/40 backdrop-blur">
              <div className="flex items-center justify-between text-sm text-slate-200/80">
                <span className="font-semibold text-indigo-100">vite.config.ts</span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-100">
                  GitHub Pages
                </span>
              </div>
              <div className="mt-4 rounded-xl bg-slate-900/80 p-5 text-sm font-mono text-slate-100">
                <p className="text-slate-300">Пример настройки пути</p>
                <pre className="mt-3 text-emerald-200">
                  {`import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: "/<repo>/",
  plugins: [react()],
});`}
                </pre>
              </div>
              <div className="mt-4 rounded-lg border border-indigo-400/30 bg-indigo-500/10 px-4 py-3 text-xs text-indigo-50">
                Итоговый адрес: <span className="font-semibold">https://<span className="text-white">username</span>.github.io/<span className="text-white">repo</span>/</span>
              </div>
            </div>
          </div>
        </header>

        <section id="steps" className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-xl shadow-black/30 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-200">Пошагово</p>
              <h2 className="text-2xl font-semibold text-white">От base в конфиге до работающего gh-pages</h2>
            </div>
            <span className="rounded-full bg-white/5 px-4 py-2 text-xs text-slate-200">
              Проверяйте URL перед сборкой
            </span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, i) => (
              <article
                key={step.title}
                className="group flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-indigo-300/40 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-base font-semibold text-indigo-100">
                    {i + 1}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-300">Шаг</span>
                </div>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="text-sm text-slate-200/90">{step.desc}</p>
                <div className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-50">
                  <span className="font-mono">{step.command}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="diagnostics" className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-xl shadow-black/30 backdrop-blur">
            <div className="flex items-center gap-3 text-sm text-indigo-100">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Диагностика белого экрана
            </div>
            <h2 className="text-2xl font-semibold text-white">Быстрые проверки</h2>
            <p className="text-slate-200/80">
              Эти пункты повторяют решения из ответа на ru.stackoverflow: 404 → неверный путь. Пройдитесь по списку — обычно хватает правки base.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {diagnostics.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-inner shadow-black/10"
                >
                  <p className="text-sm font-semibold text-indigo-100">{item.title}</p>
                  <p className="mt-2 text-sm text-slate-200/90">{item.hint}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-emerald-200/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-50">
              Если ассеты открываются по адресу https://username.github.io/<span className="font-semibold text-white">repo</span>/assets/... — всё настроено правильно.
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-900/40 to-indigo-900/50 p-8 shadow-xl shadow-black/30 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-indigo-100">Путь и ссылки</p>
                <h3 className="text-xl font-semibold text-white">Проверьте конечный URL</h3>
              </div>
              <div className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-100">
                base = /repo/
              </div>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/50 p-5 font-mono text-xs text-slate-100">
              <p>Пример для репозитория <span className="text-emerald-300">my-site</span>:</p>
              <p className="text-emerald-200">base: "/my-site/"</p>
              <p className="text-indigo-200">URL: https://username.github.io/my-site/</p>
            </div>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                После пуша в gh-pages проверьте вкладку Pages → Visit site.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Если видите 404 на ассетах — правьте base и пересоберите.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Для собственного домена ставьте base: "/" и снова npm run build.
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-xl shadow-black/30 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white">FAQ по деплою</h2>
            <span className="rounded-full bg-white/5 px-4 py-2 text-xs text-slate-200">Проверка перед релизом</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {faq.map((item) => (
              <div key={item.q} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-indigo-100">{item.q}</p>
                <p className="mt-2 text-sm text-slate-200/90">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-600/40 via-indigo-600/30 to-slate-900 p-8 text-white shadow-2xl shadow-indigo-900/50">
          <div className="grid gap-6 items-center lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-100">Готово к публикации</p>
              <h2 className="text-3xl font-semibold">Проверьте base и нажмите Deploy</h2>
              <p className="text-lg text-indigo-50/80">
                Всё нужное здесь: путь, команды, диагностика белого экрана. Настройте base,
                соберите проект и залейте dist/ в gh-pages.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#steps"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-lg shadow-black/20 transition hover:-translate-y-[1px]"
                >
                  Повторить шаги
                  <span aria-hidden>↺</span>
                </a>
                <a
                  href="https://docs.github.com/en/pages"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-[1px] hover:bg-white/10"
                >
                  Документация Pages
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur">
              <p className="text-sm font-semibold text-indigo-50">Мини-чеклист</p>
              <ul className="mt-3 space-y-3 text-sm text-indigo-50/90">
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-300" />
                  base в vite.config.ts совпадает с названием репозитория
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-300" />
                  npm run build завершился без ошибок
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-300" />
                  dist/ загружен в gh-pages (через Actions или вручную)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-300" />
                  Итоговый URL вида https://username.github.io/repo/ открыт без 404
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-300" />
                  (Опционально) скопировали dist/index.html → dist/404.html для SPA
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-xl shadow-black/30 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-200">Команды</p>
              <h2 className="text-2xl font-semibold text-white">Быстрые команды под рукой</h2>
            </div>
            <span className="rounded-full bg-white/5 px-4 py-2 text-xs text-slate-200">Скопируйте и запустите</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {quickCommands.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-inner shadow-black/10"
              >
                <p className="text-sm font-semibold text-indigo-100">{item.label}</p>
                <p className="mt-2 rounded-lg bg-slate-950/60 px-3 py-2 font-mono text-xs text-emerald-100">
                  {item.cmd}
                </p>
                <p className="mt-2 text-xs text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
