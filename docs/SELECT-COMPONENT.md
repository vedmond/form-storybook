# Компонент Select — полное описание

Документ описывает компонент выпадающего списка (Select): конфигурацию, два режима работы (нативный и кастомный), массив опций и реализацию в рамках архитектуры проекта (JSON-конфиг, CSS Custom Properties, Vanilla JS).

---

## 1. Назначение

- **Select** — компонент выбора одного варианта из выпадающего списка опций.
- Поддерживает **два режима работы**: нативный (`<select>`) и кастомный (полностью настраиваемый dropdown).
- Все параметры задаются **внешним JSON-файлом** (`select.config.json`).
- Стили применяются через **CSS Custom Properties** с префиксом `--select-*`.

---

## 2. Структура файлов

```
stories/select/
├── Select.stories.js    # stories, flattenConfig, deepMerge, Template
├── Select.css           # стили с переменными --select-*
├── select.config.json   # metadata, defaults, variants, sizes, presets
└── select.schema.json   # JSON Schema для конфига
```

---

## 3. Два режима работы

### 3.1 Нативный режим (mode: "native")

**Преимущества:**
- ✅ Простота реализации
- ✅ Автоматическая доступность (ARIA, keyboard navigation)
- ✅ Работает на всех устройствах (мобильные используют нативный picker)
- ✅ Не требует JavaScript для базовой функциональности

**Недостатки:**
- ⚠️ Ограниченная кастомизация стилей (особенно dropdown)

**Использование:**
Стандартный HTML `<select>` с кастомными CSS-переменными для стилизации поля.

### 3.2 Кастомный режим (mode: "custom")

**Преимущества:**
- ✅ Полный контроль над стилями (цвета опций, hover, анимации)
- ✅ Кастомная анимация открытия/закрытия
- ✅ Визуально идентичен на всех платформах
- ✅ Возможность добавления иконок, картинок в опции (будущее расширение)

**Недостатки:**
- ⚠️ Требует JavaScript для функциональности
- ⚠️ Нужно поддерживать доступность вручную (ARIA-атрибуты, keyboard navigation)

**Использование:**
Button-trigger + div-dropdown с полной кастомизацией через CSS и JavaScript.

---

## 4. Настраиваемые параметры

### 4.1 Основные параметры

| Параметр | Описание | Поле в config | Значения |
|----------|----------|---------------|----------|
| **Режим** | Тип компонента | `mode` | `"native"` \| `"custom"` |
| **Опции** | Список вариантов | `options` | `[{ value, label }, ...]` |
| **Выбранное значение** | Текущий выбор | `selectedValue` | string (value опции) |
| **Placeholder** | Текст-заглушка | `placeholder` | string |

### 4.2 Цвета

| Параметр | Описание | CSS-переменная |
|----------|----------|----------------|
| **Фон поля** | Цвет фона | `--select-bg` |
| **Текст** | Цвет текста | `--select-color` |
| **Граница** | Цвет границы | `--select-border-color` |
| **Граница при фокусе** | Цвет границы в состоянии focus | `--select-focus-border` |
| **Placeholder** | Цвет текста-заглушки | `--select-placeholder-color` |
| **Hover опции** | Фон опции при наведении (custom) | `--select-option-hover-bg` |
| **Выбранная опция** | Фон выбранной опции (custom) | `--select-option-selected-bg` |
| **Стрелка** | Цвет иконки стрелки | `--select-arrow-color` |

### 4.3 Типографика

| Параметр | Поле в config | CSS-переменная |
|----------|---------------|----------------|
| Размер шрифта | `typography.fontSize` | `--select-font-size` |
| Жирность шрифта | `typography.fontWeight` | `--select-font-weight` |
| Семейство шрифта | `typography.fontFamily` | `--select-font-family` |
| Межбуквенный интервал | `typography.letterSpacing` | `--select-letter-spacing` |

### 4.4 Размеры

| Параметр | Поле в config | CSS-переменная |
|----------|---------------|----------------|
| Ширина | `dimensions.width` | `--select-width` |
| Минимальная высота | `dimensions.minHeight` | `--select-min-height` |
| Минимальная ширина | `dimensions.minWidth` | `--select-min-width` |
| Padding вертикальный | `dimensions.padding.vertical` | `--select-padding-y` |
| Padding горизонтальный | `dimensions.padding.horizontal` | `--select-padding-x` |
| Толщина границы | `dimensions.border.width` | `--select-border-width` |
| Скругление углов | `dimensions.border.radius` | `--select-border-radius` |
| Макс. высота dropdown | `dimensions.dropdownMaxHeight` | `--select-dropdown-max-height` |

### 4.5 Стрелка

| Параметр | Описание | Поле в config |
|----------|----------|---------------|
| **Показывать** | Отображение иконки | `arrow.show` (boolean) |
| **Размер** | Размер иконки (px) | `arrow.size` |
| **Позиция** | Расположение | `arrow.position` (`"right"`) |

### 4.6 Эффекты

| Параметр | Описание | CSS-переменная |
|----------|----------|----------------|
| Тень поля | Box-shadow | `--select-shadow` |
| Тень при фокусе | Box-shadow в focus | `--select-focus-shadow` |
| Переход | Transition анимация | `--select-transition` |
| Тень dropdown | Box-shadow dropdown (custom) | `--select-dropdown-shadow` |

---

## 5. Массив опций (options)

### 5.1 Принцип

Список опций задаётся **массивом объектов** в конфиге:

```json
{
  "options": [
    { "value": "opt1", "label": "Вариант 1" },
    { "value": "opt2", "label": "Вариант 2" },
    { "value": "opt3", "label": "Вариант 3" }
  ]
}
```

- **value** — уникальное значение опции (используется в onChange)
- **label** — отображаемый текст

### 5.2 Изменение количества опций

**Варианты:**

1. **В конфиге** — изменить массив `defaults.options` в `select.config.json`
2. **В Storybook (Playground)** — контроль **Option count** (1–30): Template генерирует массив из N элементов
3. **Через args** — передать в Template свой массив `args.options`

Количество опций = длина массива `options`.

### 5.3 Выбранное значение

Поле `selectedValue` должно совпадать с одним из `options[].value`. Если значение не найдено или пустое — отображается placeholder.

---

## 6. Реализация по шагам

### 6.1 Конфиг (select.config.json)

- **metadata** — name, version, description
- **defaults**:
  - `mode`, `placeholder`, `selectedValue`, `options`
  - `colors` (background, text, border, focusBorder, placeholder, optionHoverBg, optionSelectedBg, arrow)
  - `dimensions` (width, minHeight, padding, border, dropdownMaxHeight, optionPadding)
  - `arrow` (show, size, position)
  - `typography`, `effects`, `states`, `events`
- **variants** — стилевые варианты (default, outline, filled, primary)
- **sizes** — размеры (small, medium, large)
- **presets** — готовые модификаторы

### 6.2 CSS (Select.css)

**Нативный режим:**
- Класс `.select-native` с переменными для фона, цвета, границ, шрифтов
- Обёртка `.select-native-wrap` — `position: relative`
- Стрелка `.select-native-arrow` — абсолютное позиционирование справа
- Состояния: `:focus`, `:disabled`, `.select-native--error`

**Кастомный режим:**
- Класс `.select-custom` — контейнер
- `.select-custom__trigger` — кнопка-поле (те же переменные, что у native)
- `.select-custom__dropdown` — выпадающий список (position: absolute, z-index: 1000)
- `.select-custom__option` — опция (padding, cursor, hover, selected)
- `.select-custom__arrow` — стрелка с поворотом при открытии
- Анимация dropdown: opacity, transform, transition

Все переменные с префиксом `--select-*` должны совпадать с теми, что выставляет `flattenConfig`.

### 6.3 flattenConfig (Select.stories.js)

Явный маппинг полей конфига в короткие имена `--select-*`:

- `colors.background` → `--select-bg`
- `colors.text` → `--select-color`
- `colors.border` → `--select-border-color`
- `dimensions.width` → `--select-width` (с px при необходимости)
- `dimensions.padding.vertical` → `--select-padding-y`
- `arrow.size` → `--select-arrow-size`
- и т.д.

Числовые значения дополняются единицами (px), строковые передаются как есть.

### 6.4 Template

**Логика:**

1. Собрать итоговый конфиг: `deepMerge(defaults, variant, size, preset)` + переопределения из args
2. Взять массив `options` из args или конфига (или сгенерировать по `optionCount`)
3. Определить `mode`, `selectedValue`, `placeholder`, `disabled`, `error`, `showArrow`
4. Вызвать `flattenConfig(mergedConfig)`, записать CSS-переменные в `style`
5. Сгенерировать HTML в зависимости от `mode`

**Нативный режим:**

```html
<div class="select-wrap select-native-wrap" style="{cssVars}">
  <select class="select-native {errorClass}" {disabled}>
    <option value="" disabled {selected}>{placeholder}</option>
    {options.map(opt => `<option value="${opt.value}" ${selected}>${opt.label}</option>`)}
  </select>
  {showArrow ? '<span class="select-native-arrow">▼</span>' : ''}
</div>
```

Обработчики: `onchange`, `onfocus`, `onblur`.

**Кастомный режим:**

```html
<div class="select-wrap select-custom {errorClass}" style="{cssVars}">
  <button class="select-custom__trigger" type="button" {disabled}>
    <span class="select-custom__value">{selectedLabel || placeholder}</span>
    {showArrow ? '<span class="select-custom__arrow">▼</span>' : ''}
  </button>
  <div class="select-custom__dropdown">
    {options.map(opt => `<div class="select-custom__option {selectedClass}" data-value="${opt.value}">${opt.label}</div>`)}
  </div>
</div>
```

JavaScript обработчики:
- Клик на trigger → открытие/закрытие dropdown, добавление класса `select-custom--open`
- Клик на опцию → обновление `valueSpan`, класса `selected`, закрытие dropdown, вызов `onChange`
- Клик вне компонента → закрытие dropdown

---

## 7. Stories в Storybook

- **Playground** — полный набор Controls: mode, placeholder, optionCount, variant, size, preset, цвета, типографика, размеры, стрелка, состояния
- **All Variants** — галерея всех вариантов из config.variants
- **All Sizes** — галерея размеров (small, medium, large)
- **Presets** — галерея пресетов
- **Mode Comparison** — сравнение native и custom рядом
- **States** — состояния: default, selected, disabled, error
- **Long Lists** — демо с 25+ опциями для проверки прокрутки
- **Custom Dimensions** — примеры с разными width
- **Export JSON** — полный конфиг с кнопкой копирования
- **Code to Copy** — вкладки HTML / CSS / JSON с примерами кода
- **Events** — демонстрация событий (onChange, onFocus, onBlur)
- **Matrix** — таблица variant × size

---

## 8. Использование в iframe

По той же схеме, что и другие компоненты:

1. **Загрузка в iframe:**
   - HTML разметка (native `<select>` или custom структура)
   - `Select.css`
   - Скрипт с `flattenConfig`, `deepMerge` и обработчиками

2. **Обновление через postMessage:**
   - Приложение отправляет JSON-конфиг (полный или частичный)
   - Скрипт вызывает `flattenConfig`, формирует CSS-переменные
   - Применяет через `element.setAttribute('style', cssVars)`
   - Для изменения `options` или `mode` может потребоваться перерисовка HTML

3. **Кастомный режим в iframe:**
   - Скрипт должен инициализировать обработчики после загрузки/обновления
   - При клике вне dropdown использовать `document.addEventListener` внутри iframe
   - Важно: очистка обработчиков при удалении элемента (использовать MutationObserver)

---

## 9. Переключение режимов

- Контроль `mode` в Playground позволяет мгновенно переключаться между native и custom
- В конфиге можно задать дефолтный режим через `defaults.mode`
- В iframe можно динамически менять режим через JSON (потребуется перерисовка компонента)

**Рекомендации по выбору режима:**

- **Native** — для форм, где важна доступность, мобильная совместимость, простота
- **Custom** — для дизайн-систем, где нужен полный контроль над внешним видом, анимации, единообразие на всех платформах

---

## 10. Краткий чеклист

| Шаг | Действие |
|-----|----------|
| 1 | Конфиг: mode, options, selectedValue, placeholder, colors, dimensions, arrow, typography, effects, states |
| 2 | CSS: переменные --select-* для обоих режимов, классы для native и custom, состояния, анимации |
| 3 | flattenConfig: маппинг всех полей в --select-*, добавление px к числам |
| 4 | Template: условие по mode, генерация HTML, обработчики событий, JavaScript для custom режима |
| 5 | Менять количество опций — длину массива options (в конфиге или через optionCount/args.options) |
| 6 | Менять выбранное значение — изменять selectedValue (должно совпадать с options[].value) |

---

## 11. Дополнительные возможности (будущее)

1. **Поиск по опциям** — фильтрация при вводе текста (для custom mode)
2. **Группы опций (optgroup)** — вложенные группы `[{ group: "Group", items: [...] }]`
3. **Мультиселект** — режим `multiple: true` с чекбоксами
4. **Виртуальная прокрутка** — для списков 1000+ опций
5. **Иконки в опциях** — поддержка иконок слева от текста
6. **Кастомный рендер опций** — возможность передать функцию рендеринга

---

Документ можно использовать при доработке компонента Select, добавлении новых режимов или при переносе логики в другое окружение (iframe, другой проект).
