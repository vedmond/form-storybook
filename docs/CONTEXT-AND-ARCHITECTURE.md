# Контекст и архитектура проекта form-storybook

Документ для сохранения контекста разработки. Используйте его при продолжении работы в новом чате или при добавлении новых компонентов (Input, Card, Select и т.д.), чтобы не терять общую схему.

---

## 1. Назначение проекта

- **Storybook** для демонстрации UI-компонентов (Button, Textarea и др.).
- Все параметры и стили компонента задаются **внешним JSON-файлом**.
- Компоненты предназначены для использования в **конструкторе сайтов**: первый раз в iframe передаётся HTML + CSS + скрипт, далее приложение передаёт только **JSON-конфиг**, и вид обновляется без замены разметки.
- Стек: **Vanilla JS/HTML/CSS**, Storybook 7 (framework: `@storybook/html-webpack5`), без React/Vue.

---

## 2. Структура проекта

```
form-storybook/
├── .storybook/
│   ├── main.js          # stories: ['../stories/**/*.stories.@(js|jsx|mdx)']
│   ├── preview.js       # parameters: actions, controls, backgrounds, viewport
│   └── manager.js       # тема: base: 'light'
├── stories/
│   ├── button/          # Компонент Button
│   │   ├── Button.stories.js
│   │   ├── Button.css
│   │   ├── button.config.json
│   │   └── button.schema.json
│   ├── textarea/        # Компонент Textarea
│   │   ├── Textarea.stories.js
│   │   ├── Textarea.css
│   │   ├── textarea.config.json
│   │   └── textarea.schema.json
│   ├── radio/           # Компонент Radio
│   │   ├── Radio.stories.js
│   │   ├── Radio.css
│   │   ├── radio.config.json
│   │   └── radio.schema.json
│   └── checkbox/        # Компонент Checkbox
│       ├── Checkbox.stories.js
│       ├── Checkbox.css
│       ├── checkbox.config.json
│       └── checkbox.schema.json
├── docs/
│   ├── CONTEXT-AND-ARCHITECTURE.md  # этот файл
│   ├── IFRAME-EMBEDDING.md          # встраивание в iframe, postMessage
│   ├── RADIO-COMPONENT.md           # описание компонента Radio, группа кнопок
│   ├── CHECKBOX-COMPONENT.md        # описание компонента Checkbox, группа с множественным выбором
│   └── plan.md                     # планы (например, по Textarea)
├── README.md
├── BUGFIX.md
└── package.json
```

**Правило:** один UI-компонент — одна папка в `stories/<name>/` с четырьмя файлами: `*.stories.js`, `*.css`, `*.config.json`, `*.schema.json`.

---

## 3. Архитектура одного компонента

### 3.1. Роль файлов

| Файл | Назначение |
|------|------------|
| `Component.config.json` | Полная конфигурация: `metadata`, `defaults` (colors, typography, dimensions, effects, states, events), `variants`, `sizes`, `presets`. |
| `Component.schema.json` | JSON Schema (draft-07) для валидации конфига. В config указан `"$schema": "./component.schema.json"`. |
| `Component.css` | Стили с **CSS Custom Properties** (префикс, например `--btn-*` или `--textarea-*`). Все свойства заданы через `var(--...)`. Fallback-значения в самом CSS. |
| `Component.stories.js` | Импорт CSS и config; функции `flattenConfig(config)` и `deepMerge(target, ...sources)`; export default (title, parameters.jsonConfig, argTypes); Template; набор stories. |

### 3.2. Цепочка данных

1. **JSON** (config) описывает внешний вид и поведение (цвета, шрифты, отступы, границы, тени, состояния, события).
2. **flattenConfig(config)** превращает вложенный объект в плоский набор пар «имя CSS-переменной» → «значение». Имена должны совпадать с теми, что используются в CSS (например, `colors.background` → `--btn-bg`). Числовые значения при необходимости дополняются единицами (px).
3. **deepMerge(defaults, variant, size, preset)** собирает итоговый конфиг перед вызовом flattenConfig.
4. В **Template** результат flattenConfig записывается в `style` элемента (inline), поэтому достаточно передавать только JSON — HTML не пересобирается.

### 3.3. Важно для новых компонентов

- **Маппинг JSON → CSS** должен быть явным в `flattenConfig`: какое поле конфига в какую переменную попадает. Имена переменных в CSS и в flattenConfig обязаны совпадать.
- В CSS используются короткие имена (`--btn-bg`, `--textarea-placeholder-color`), а не «сырая» вложенность (`--btn-colors-background`), иначе стили не применятся.
- **deepMerge** можно копировать из любого существующего stories (Button или Textarea); логика одинаковая.

---

## 4. Набор Stories (шаблон для нового компонента)

Для каждого компонента рекомендуется реализовать:

1. **Playground** — Template.bind({}), args по умолчанию, полный набор Controls (основные поля, variant, size, preset, цвета, типографика, геометрия, состояния, отладка).
2. **Все варианты** — галерея из config.variants, каждая карточка с подписью (ключ варианта).
3. **Все размеры** — галерея из config.sizes.
4. **Пресеты** — галерея из config.presets.
5. **Состояния** — default, disabled, при необходимости focus, readonly, error.
6. **Экспорт JSON** — вывод полного config + кнопка «Копировать JSON».
7. **Код для копирования** — вкладки HTML / CSS / JSON с кнопками копирования; примеры кода и превью компонента.
8. **Матрица комбинаций** (опционально) — variant × size в виде таблицы.
9. **Кастомные размеры** (опционально) — несколько экземпляров с разными width/height/minHeight.
10. **События** — демо с логом (focus, blur, input, change и т.д.).
11. **Интерактивные события** — Template с акцентом на события и Controls.

В export default задать `parameters.jsonConfig: defaultConfig` и в Template получать конфиг из `parameters.jsonConfig`, иначе Controls не будут влиять на отображаемый конфиг.

---

## 5. Использование в iframe (кратко)

- Приложение передаёт в iframe: HTML элемента (например, `<button class="btn">` или `<textarea class="textarea">`), соответствующий CSS-файл, скрипт с `flattenConfig` (и при необходимости `deepMerge`) и подпиской на postMessage (или глобальной функцией).
- При изменении стилей в приложении в iframe отправляется только **JSON** (полный или частичный). Скрипт в iframe вызывает flattenConfig, формирует строку CSS-переменных и записывает её в `element.setAttribute('style', ...)`.
- Подробно: [docs/IFRAME-EMBEDDING.md](IFRAME-EMBEDDING.md).

---

## 6. Где смотреть примеры кода

- **Button (полный эталон):** [stories/button/](../stories/button/) — flattenConfig с маппингом для кнопки, все stories, CodeToCopy с вкладками, обработка событий.
- **Textarea (та же схема):** [stories/textarea/](../stories/textarea/) — flattenConfig для textarea (placeholder, focusBorder, resize, readonly), те же типы stories, свои варианты/размеры/пресеты.
- **Встраивание в iframe:** [docs/IFRAME-EMBEDDING.md](IFRAME-EMBEDDING.md).
- **Компонент Radio (группа, options):** [docs/RADIO-COMPONENT.md](RADIO-COMPONENT.md).
- **Компонент Checkbox (группа, options, checkedValues):** [docs/CHECKBOX-COMPONENT.md](CHECKBOX-COMPONENT.md), [stories/checkbox/](../stories/checkbox/).
- **Исправление бага с Controls (неприменение стилей):** [BUGFIX.md](../BUGFIX.md) — причина была в несовпадении имён CSS-переменных между flattenConfig и CSS.

---

## 7. Добавление нового компонента (чеклист)

1. Создать папку `stories/<component>/` (например, `input/`, `card/`).
2. Добавить `<component>.config.json`: metadata, defaults (colors, typography, dimensions, effects, states, events), variants, sizes, presets.
3. Добавить `<component>.schema.json` под структуру конфига.
4. Добавить `<Component>.css` с переменными `--<prefix>-*` и состояниями (:focus, :disabled и т.д.).
5. Добавить `<Component>.stories.js`: импорты, flattenConfig (маппинг под этот компонент), deepMerge, export default (title, parameters, argTypes), Template, все stories из п. 4.
6. Убедиться, что Storybook подхватывает файл (маска в main.js уже `../stories/**/*.stories.@(js|jsx|mdx)`).
7. При необходимости обновить README и IFRAME-EMBEDDING.md (новая секция для компонента).

При добавлении в новом чате можно написать: «Добавь компонент X по той же схеме, как Button и Textarea; смотри docs/CONTEXT-AND-ARCHITECTURE.md и stories/button/ и stories/textarea/».
