# Портфолио · настольные приложения

Личный сайт-портфолио с кейсами приложений для Windows и Linux. Тёмная тема, «аврора» на фоне,
стеклянные панели и слайдер проектов.

**[wnilbit.github.io](https://wnilbit.github.io)**

![Сайт-портфолио](docs/images/site-preview.jpg)

## Кейсы

| Проект | Что это | Стек |
|---|---|---|
| **Opus** | График смен и расчёт зарплаты: календарь, повторы, будильники, таблица на 11 колонок | Electron · React · TypeScript |
| **Grimnox** | Локальный блокнот: Markdown-заметки, папки, календарь, доска и граф связей | Tauri 2 · Rust · React |
| **Отдел кадров** | Портативный кадровый учёт: карточки сотрудников, приказы, отчёты и печатные формы | Tauri 2 · Rust · Vue 3 · SQLite |
| **BG3 Compendium** | Офлайн-справочник по Baldur's Gate 3: классы, расы, заклинания, предметы | Tauri · React · TypeScript |

Каждый проект — отдельная страница с задачей, решениями и результатом.
Отдельные репозитории: [opus](https://github.com/wnilbit/opus), [grimnox](https://github.com/wnilbit/grimnox),
[kadry](https://github.com/wnilbit/kadry), [bg3-compendium](https://github.com/wnilbit/bg3-compendium).

> **Демонстрационные данные.** Скриншоты сняты на демонстрационных данных;
> в кадре «Отдела кадров» ФИО сотрудников скрыты.

## Языки

Сайт двуязычный: русская версия в корне, английская — в `/en/`. Переключатель RU/EN в шапке,
контент кейсов продублирован в `src/content/work` и `src/content/work-en`.

## Стек

- [Astro](https://astro.build) 5 — статическая сборка, без бэкенда и баз данных
- собственный CSS (дизайн-токены в `src/styles/global.css`), без UI-фреймворков
- контент кейсов — Markdown в `src/content/work/`
- переключение светлой/тёмной темы, слайдер проектов на чистом JS
- деплой на GitHub Pages через Actions (`.github/workflows/deploy.yml`)

## Запуск

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # сборка в dist/
npm run preview  # проверить собранный сайт
```

## Структура

```
src/
  config.ts            имя, контакты, домен
  content/work/*.md    кейсы (frontmatter + текст)
  components/          шапка, подвал, слайдер
  layouts/BaseLayout   общая обёртка и тема
  pages/               главная, работы, кейс, обо мне, резюме, 404
  styles/global.css    дизайн-система
public/
  covers/  shots/      скриншоты программ
docs/                  документация кейсов и превью
```

Кейс добавляется новым `.md` файлом: `kicker`, `tagline`, `chips` и `caption` отвечают
за содержимое слайда.

## GitHub Pages

Репозиторий: `wnilbit.github.io`. После пуша в `main` workflow собирает сайт и публикует его.
В настройках репозитория: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Лицензия

Код распространяется по [PolyForm Noncommercial 1.0.0](LICENSE): можно смотреть, запускать,
изучать и менять для личного и некоммерческого использования. Коммерческое использование —
продажа, встраивание в платный продукт, платные услуги на основе этого кода — запрещено.

© 2026 Ирина Дубровская. Полный текст лицензии — в файле [LICENSE](LICENSE).
