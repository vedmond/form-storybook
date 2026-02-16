# Встраивание компонента Button в iframe и передача данных из приложения

Документ описывает, как использовать компонент кнопки (Button) внутри iframe в конструкторе сайтов: первичная загрузка кода, обновление стилей через JSON и коммуникация между приложением и iframe.

---

## 1. Общая схема

- **Приложение (родитель)** — конструктор сайтов, в котором пользователь настраивает стили кнопки.
- **iframe** — страница с отрисованной кнопкой и скриптом, который принимает конфиг и применяет его к кнопке.

Обновление внешнего вида кнопки выполняется **без замены HTML**: приложение передаёт в iframe только **JSON-конфиг** (полный или частичный). Скрипт в iframe преобразует конфиг в CSS Custom Properties и записывает их в `style` кнопки.

```
┌─────────────────────────────────────┐
│  Приложение (конструктор)            │
│  • Пользователь меняет стили         │
│  • Формируется JSON-конфиг           │
│  • postMessage(iframe, { config })    │
└─────────────────┬───────────────────┘
                   │
                   ▼
┌─────────────────────────────────────┐
│  iframe                              │
│  • HTML: <button class="btn">        │
│  • CSS: Button.css (var(--btn-*))    │
│  • Скрипт: слушает message,          │
│    flattenConfig(config) → style     │
└─────────────────────────────────────┘
```

---

## 2. Что должно быть внутри iframe

### 2.1. HTML

Один раз при загрузке страницы в iframe рендерится кнопка:

```html
<button class="btn" id="builder-btn-1">Текст кнопки</button>
```

При необходимости можно задать начальные стили через inline-переменные (см. раздел 4).

### 2.2. CSS

Подключается файл стилей кнопки (из Storybook — вкладка «Код для копирования» → CSS), в котором используются CSS Custom Properties:

- `--btn-bg`, `--btn-color`, `--btn-border-color`
- `--btn-font-size`, `--btn-font-weight`, `--btn-padding-y`, `--btn-padding-x`
- `--btn-border-radius`, `--btn-shadow`, `--btn-hover-bg` и т.д.

Все свойства кнопки заданы через `var(--btn-*)`, поэтому достаточно менять эти переменные в атрибуте `style` элемента, чтобы обновлять вид без замены разметки.

### 2.3. Скрипт в iframe

В iframe должен быть скрипт, который:

1. Содержит логику преобразования JSON → строка CSS-переменных (аналог `flattenConfig` из Storybook).
2. При необходимости мержит переданный конфиг с конфигом по умолчанию (`deepMerge`).
3. Слушает сообщения от родительского окна (например, `postMessage`) или предоставляет глобальную функцию для применения конфига.
4. Находит кнопку (по `id` или классу) и записывает результат в её `style`.

Без этого скрипта передача JSON сама по себе ничего не изменит.

---

## 3. Формат JSON-конфига

Используется тот же формат, что и в `button.config.json` (или его подмножество). Пример полной структуры:

```json
{
  "colors": {
    "background": "#1E88E5",
    "text": "#FFFFFF",
    "border": "#0D47A1",
    "hoverBackground": "#1565C0",
    "activeBackground": "#0D47A1"
  },
  "typography": {
    "fontSize": 16,
    "fontWeight": 600,
    "fontFamily": "Arial, sans-serif",
    "letterSpacing": 0.5,
    "textTransform": "none"
  },
  "dimensions": {
    "width": "auto",
    "height": "auto",
    "minWidth": 100,
    "minHeight": 40,
    "padding": { "vertical": 12, "horizontal": 24 },
    "border": { "width": 2, "radius": 8, "style": "solid" }
  },
  "effects": {
    "shadow": "0px 4px 6px rgba(0, 0, 0, 0.1)",
    "hoverShadow": "0px 6px 10px rgba(0, 0, 0, 0.15)",
    "activeShadow": "inset 0px 2px 4px rgba(0, 0, 0, 0.2)",
    "transition": "all 0.3s ease"
  }
}
```

Можно передавать **только изменённые поля**. Скрипт в iframe должен мержить их с конфигом по умолчанию. Пример частичного конфига:

```json
{
  "colors": { "background": "#43A047", "text": "#fff" },
  "dimensions": { "border": { "radius": 20 } }
}
```

---

## 4. Первая загрузка: передача кода кнопки в iframe

При первой инициализации вы передаёте в iframe:

1. **HTML** — разметка кнопки (как в Storybook, раздел «Код для копирования» → HTML).
2. **CSS** — содержимое стилей кнопки (вкладка CSS того же раздела) — либо как отдельный файл, либо инлайном в странице iframe.
3. **Скрипт** — логика `flattenConfig` (и при необходимости `deepMerge`) плюс обработка входящих сообщений или вызовов API (см. разделы 5–6).

Опционально при первой загрузке можно сразу передать **начальный JSON** (предустановленные стили). Скрипт в iframe применяет его к кнопке так же, как и при последующих обновлениях.

---

## 5. Передача данных из приложения в iframe

После загрузки страницы в iframe обновление стилей кнопки выполняется **только путём передачи нового конфига** (полного или частичного). HTML заново не передаётся.

### 5.1. Вариант A: postMessage (рекомендуется)

Подходит для любых origin (в т.ч. кросс-домен). Родительское приложение отправляет сообщение, iframe его обрабатывает.

**В приложении (родитель):**

```javascript
const iframe = document.getElementById('builder-iframe');

iframe.contentWindow.postMessage(
  {
    type: 'BUTTON_STYLE_UPDATE',
    payload: {
      colors: { background: '#43A047', text: '#fff' },
      dimensions: { border: { radius: 20 } }
    }
  },
  '*'  // или конкретный origin iframe
);
```

**В iframe (скрипт на странице):**

```javascript
window.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'BUTTON_STYLE_UPDATE') {
    var config = event.data.payload;
    applyButtonConfig(config);
  }
});

function applyButtonConfig(config) {
  var defaults = { /* конфиг по умолчанию */ };
  var merged = deepMerge(defaults, config);
  var cssVars = flattenConfig(merged);
  var cssString = Object.entries(cssVars)
    .map(function (kv) { return kv[0] + ': ' + kv[1]; })
    .join('; ');
  var btn = document.querySelector('.btn');
  if (btn) btn.setAttribute('style', cssString);
}
```

Здесь `flattenConfig` и `deepMerge` — те же по смыслу функции, что в Storybook (преобразование конфига в плоский набор `--btn-*` и слияние объектов).

### 5.2. Вариант B: вызов функции в iframe (same-origin)

Если приложение и iframe с одного origin, можно экспонировать в iframe глобальную функцию и вызывать её из родителя:

**В iframe:**

```javascript
window.applyButtonConfig = function (config) {
  var merged = deepMerge(getDefaults(), config);
  var cssString = toCssVarsString(flattenConfig(merged));
  var btn = document.querySelector('.btn');
  if (btn) btn.setAttribute('style', cssString);
};
```

**В приложении:**

```javascript
iframe.contentWindow.applyButtonConfig({
  colors: { background: '#E53935' },
  typography: { fontSize: 18 }
});
```

В кросс-доменном случае этот способ недоступен — используйте postMessage.

---

## 6. Преобразование JSON в CSS-переменные (flattenConfig)

Логика должна совпадать с той, что в Storybook: конфиг превращается в набор свойств вида `--btn-*`, которые понимает ваш `Button.css`.

Пример маппинга (как в проекте):

| Путь в JSON | CSS-переменная |
|-------------|----------------|
| `colors.background` | `--btn-bg` |
| `colors.text` | `--btn-color` |
| `colors.border` | `--btn-border-color` |
| `colors.hoverBackground` | `--btn-hover-bg` |
| `colors.activeBackground` | `--btn-active-bg` |
| `typography.fontSize` | `--btn-font-size` |
| `typography.fontWeight` | `--btn-font-weight` |
| `dimensions.padding.vertical` | `--btn-padding-y` |
| `dimensions.padding.horizontal` | `--btn-padding-x` |
| `dimensions.border.radius` | `--btn-border-radius` |
| `dimensions.border.width` | `--btn-border-width` |
| `effects.shadow` | `--btn-shadow` |
| … | … |

Числовые значения (fontSize, padding, radius, width, height и т.п.) при выводе в CSS дополняются единицей `px`, если в конфиге указано число. Реализацию можно взять из `stories/button/Button.stories.js` (функция `flattenConfig`) и при необходимости перенести в отдельный файл, подключаемый в iframe.

---

## 7. Слияние конфигов (deepMerge)

Если приложение присылает только изменённые поля, в iframe нужно смержить их с полным конфигом по умолчанию (как в `defaults` из `button.config.json`), и уже результат передавать в `flattenConfig`. Алгоритм глубокого слияния объектов — тот же, что в Storybook (`deepMerge`). Так один и тот же конфиг по умолчанию можно хранить в iframe, а снаружи передавать лишь «дельту».

---

## 8. Краткий чеклист использования

| Шаг | Действие |
|-----|-----------|
| 1 | В iframe загрузить HTML кнопки, Button.css и скрипт с `flattenConfig` / `deepMerge` и обработкой сообщений или `applyButtonConfig`. |
| 2 | При первом показе при необходимости передать начальный JSON (postMessage или `applyButtonConfig`). |
| 3 | При изменении стилей в приложении формировать JSON (полный или частичный) и отправлять его в iframe через postMessage или вызов функции. |
| 4 | В iframe по получению конфига: merge с defaults → flattenConfig → записать строку CSS-переменных в `button.style` (или `setAttribute('style', ...)`). |

Передавать повторно полный HTML/CSS кнопки при каждом изменении стилей не требуется — достаточно передавать только JSON.

---

## 9. Где взять код

- **HTML и CSS кнопки** — в Storybook: сценарий «Код для копирования», вкладки HTML и CSS (с кнопками «Копировать»).
- **Логика flattenConfig и deepMerge** — в `stories/button/Button.stories.js`; при встраивании в iframe её нужно вынести в отдельный скрипт или скопировать в скрипт страницы iframe.
- **Пример полного конфига** — `stories/button/button.config.json` или вкладка JSON в «Код для копирования».

---

## 10. Компонент Textarea

Схема встраивания и передачи данных для Textarea та же, что для Button.

- **HTML в iframe:** `<textarea class="textarea" id="...">...</textarea>` (и при необходимости `<label>`).
- **CSS:** подключается `Textarea.css` с переменными `--textarea-bg`, `--textarea-color`, `--textarea-border-color`, `--textarea-placeholder-color`, `--textarea-focus-border-color`, `--textarea-font-size`, `--textarea-padding-y`, `--textarea-padding-x`, `--textarea-min-height`, `--textarea-resize` и т.д.
- **Скрипт в iframe:** логика `flattenConfig` для textarea (преобразование JSON в строку CSS-переменных) и применение к элементу `textarea` через `setAttribute('style', ...)`. Конфиг по умолчанию и слияние через `deepMerge` — по тому же принципу, что для кнопки.
- **Передача из приложения:** postMessage с `type: 'TEXTAREA_STYLE_UPDATE'` и `payload: { ...config }` или вызов глобальной функции в iframe с конфигом. Формат конфига — как в `stories/textarea/textarea.config.json` (defaults, variants, sizes, presets, events).

**Где взять код Textarea:**

- **HTML и CSS** — Storybook: «UI/Textarea с JSON-конфигурацией» → «Код для копирования», вкладки HTML и CSS.
- **Логика flattenConfig** — в `stories/textarea/Textarea.stories.js`.
- **Пример конфига** — `stories/textarea/textarea.config.json`.

---

## 11. Компонент Input

Схема встраивания для Input та же: JSON-конфиг → flattenConfig → CSS-переменные в `style` элемента.

- **HTML в iframe:** `<input class="input" type="text" id="...">` или для поиска с иконкой: обёртка `<div class="input-wrap input-wrap--has-leading">`, внутри `<span class="input-icon input-icon--leading">` (SVG лупы) и `<input class="input" type="search">`. Тип задаётся атрибутом `type` (text, number, search, email, tel, password, url); для number при необходимости добавляются атрибуты `min`, `max`, `step`.
- **CSS:** подключается `Input.css` с переменными `--input-bg`, `--input-color`, `--input-border-color`, `--input-placeholder-color`, `--input-focus-border-color`, `--input-error-border-color`, `--input-font-size`, `--input-padding-y`, `--input-padding-x`, `--input-min-height`, `--input-border-radius` и т.д. Обёртка с иконкой использует те же переменные и классы `.input-wrap`, `.input-icon`, `.input-wrap--has-leading`.
- **Скрипт в iframe:** логика `flattenConfig` для input (как в `stories/input/Input.stories.js`), слияние с конфигом по умолчанию через `deepMerge`, применение результата к элементу `input` (и при наличии — к обёртке) через `setAttribute('style', ...)`. Конфиг может содержать `inputType`, `colors`, `typography`, `dimensions`, `appearance` (leadingIcon/trailingIcon), `number` (min, max, step), `effects`, `states`, `events`.

**Где взять код Input:**

- **HTML и CSS** — Storybook: «UI/Input с JSON-конфигурацией» → «Код для копирования», вкладки HTML и CSS.
- **Логика flattenConfig** — в `stories/input/Input.stories.js`.
- **Пример конфига** — `stories/input/input.config.json`.

---

## 12. Компонент Radio

Схема та же: JSON-конфиг → flattenConfig → CSS-переменные в `style` контейнера группы или обёртки.

- **HTML в iframe:** группа радио — контейнер `<div class="radio-group">`, внутри для каждой опции: `<label class="radio-wrap">` (при позиции лейбла слева — добавить класс `radio-wrap--label-left`, без лейбла — `radio-wrap--no-label`), внутри `<input type="radio" class="radio" name="…" value="…">` и `<span class="radio-label__text">Текст</span>`. У всех инпутов один и тот же атрибут `name`. При отключённой внутренней заливке — класс `radio--no-fill` на инпуте.
- **CSS:** подключается `Radio.css` с переменными `--radio-size`, `--radio-border-width`, `--radio-border-color`, `--radio-fill-color`, `--radio-gap`, `--radio-group-gap`, `--radio-label-font-size`, `--radio-label-color`, `--radio-focus-ring`, `--radio-disabled-opacity` и т.д.
- **Скрипт в iframe:** логика `flattenConfig` для radio (как в `stories/radio/Radio.stories.js`), слияние через `deepMerge`, применение стиля к `.radio-group` или к каждой обёртке. Конфиг может содержать `labelPosition`, `colors`, `dimensions` (circleSize, borderWidth, gap, groupGap), `appearance.showFill`, `typography`, `options`, `groupName`, `checkedValue`, `states`, `events`.

**Где взять код Radio:**

- **HTML и CSS** — Storybook: «UI/Radio с JSON-конфигурацией» → «Код для копирования», вкладки HTML и CSS.
- **Логика flattenConfig** — в `stories/radio/Radio.stories.js`.
- **Пример конфига** — `stories/radio/radio.config.json`.
- **Подробное описание группы и смены количества элементов** — [docs/RADIO-COMPONENT.md](RADIO-COMPONENT.md).
