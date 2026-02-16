# Компонент Checkbox — полное описание

Документ описывает компонент чекбокса (Checkbox): конфигурацию, группу с множественным выбором (общий `name`, массив `options`, массив `checkedValues`) и реализацию в рамках архитектуры проекта (JSON-конфиг, CSS Custom Properties, Vanilla JS).

---

## 1. Назначение

- **Checkbox** — переключатель выбора одного или нескольких вариантов. Визуально: квадрат с опциональной галочкой при выборе и опциональной подписью (лейблом).
- Все параметры задаются **внешним JSON-файлом** (`checkbox.config.json`).
- Стили применяются через **CSS Custom Properties** с префиксом `--checkbox-*`.
- Поддерживается **группа чекбоксов**: несколько элементов с общим атрибутом `name`, количество задаётся массивом `options`, выбранные значения — массивом `checkedValues`.

---

## 2. Структура файлов

```
stories/checkbox/
├── Checkbox.stories.js    # stories, flattenConfig, deepMerge, Template
├── Checkbox.css           # стили с переменными --checkbox-*
├── checkbox.config.json  # metadata, defaults, variants, sizes, presets
└── checkbox.schema.json   # JSON Schema для конфига
```

---

## 3. Настраиваемые параметры квадрата и лейбла

### 3.1. Квадрат (бокс)

| Параметр | Описание | Поле в config | CSS-переменная |
|----------|----------|---------------|----------------|
| **Размер** | Сторона квадрата (px) | `dimensions.boxSize` | `--checkbox-size` |
| **Толщина обводки** | Толщина границы (px) | `dimensions.borderWidth` | `--checkbox-border-width` |
| **Цвет обводки** | Цвет границы | `colors.border` | `--checkbox-border-color` |
| **Галочка** | Показывать ли галочку при выборе | `appearance.showCheckmark` | класс `checkbox--no-checkmark` при false |
| **Цвет галочки** | Цвет галочки при checked | `colors.fill` | `--checkbox-fill-color` |

Размер и толщина галочки (при `showCheckmark: true`) вычисляются в flattenConfig от `boxSize` и `borderWidth` и записываются в `--checkbox-check-width`, `--checkbox-check-height`, `--checkbox-check-stroke`, `--checkbox-check-margin-left`, `--checkbox-check-margin-top`.

### 3.2. Лейбл

| Параметр | Описание | Значения в config |
|----------|----------|-------------------|
| **Позиция** | Где показывать подпись | `labelPosition`: `"left"` \| `"right"` \| `"none"` |
| **Цвет текста** | Цвет подписи | `colors.label` → `--checkbox-label-color` |
| **Шрифт** | Размер, начертание, семейство | `typography.fontSize`, `fontWeight`, `fontFamily` → `--checkbox-label-font-size` и др. |
| **Расстояние от квадрата** | Отступ между квадратом и текстом | `dimensions.gap` → `--checkbox-gap` |

- **Справа** (`right`) — текст справа от квадрата (стандарт).
- **Слева** (`left`) — текст слева от квадрата (обёртка с `flex-direction: row-reverse`).
- **Без лейбла** (`none`) — визуально только квадрат; текст для доступности скрыт в разметке (visually hidden).

---

## 4. Группа чекбоксов: общий name и массив options, checkedValues

### 4.1. Принцип

Одна **группа** чекбоксов = несколько `<input type="checkbox">` с **одним и тем же атрибутом `name`**. Можно выбрать несколько элементов. Количество элементов задаётся массивом `options`, выбранные значения — массивом `checkedValues` (список `value` выбранных опций).

### 4.2. Поля конфига для группы

| Поле | Тип | Описание |
|------|-----|----------|
| **groupName** | string | Значение атрибута `name` у всех чекбоксов в группе. |
| **options** | array | Массив опций. Каждый элемент: `{ "value": "…", "label": "…" }`. Длина массива = количество чекбоксов в группе. |
| **checkedValues** | array of string | Массив `value` предвыбранных опций. Может быть пустым или содержать несколько значений. |

Пример в `checkbox.config.json`:

```json
{
  "defaults": {
    "groupName": "checkbox-group",
    "options": [
      { "value": "opt1", "label": "Вариант 1" },
      { "value": "opt2", "label": "Вариант 2" },
      { "value": "opt3", "label": "Вариант 3" }
    ],
    "checkedValues": ["opt1"]
  }
}
```

### 4.3. Как делается группа в разметке

В Template (в `Checkbox.stories.js`) по массиву `options` в цикле формируется по одному элементу на каждую опцию:

1. Для каждой опции создаётся `<input type="checkbox">` с:
   - `name="${groupName}"` — **общий для всех** в группе;
   - `value="${opt.value}"`;
   - `id` уникальный (например, `groupId-0`, `groupId-1`);
   - `checked` — если `opt.value` входит в массив `checkedValues`.
2. Каждый инпут оборачивается в `<label for="…">`, внутри — инпут и `<span class="checkbox-label__text">${opt.label}</span>`.
3. Контейнер группы: `<div class="checkbox-group">` с отступом между строками `--checkbox-group-gap`.

Итог: у всех инпутов один и тот же `name`, разное `value`, можно выбрать несколько; разметка и количество элементов определяются массивом `options`.

### 4.4. Изменение количества и выбранных значений

- Количество чекбоксов = длина массива `options`. В Playground — контроль **Option count** (1–10) или передача `args.options`.
- Выбранные значения: в конфиге — `defaults.checkedValues`; в Playground — строка **checkedValuesStr** (значения через запятую, например `opt1, opt3`), парсится в массив в Template.

---

## 5. Реализация по шагам

### 5.1. Конфиг (checkbox.config.json)

- **metadata** — name, version, description.
- **defaults**:
  - `labelPosition`, `colors` (border, fill, focusRing, label), `dimensions` (boxSize, borderWidth, gap, groupGap), `appearance.showCheckmark`, `typography`, `effects`, `states`, `events`;
  - для группы: `options`, `groupName`, `checkedValues` (массив строк).
- **variants**, **sizes**, **presets** — переопределения стилей (как у Radio/Button).

### 5.2. CSS (Checkbox.css)

- Класс **`.checkbox`** на `<input type="checkbox">`: `appearance: none`, размер из `--checkbox-size`, обводка из `--checkbox-border-width` и `--checkbox-border-color`, `border-radius: var(--checkbox-radius, 4px)`.
- Псевдоэлемент **`.checkbox::after`** — галочка (два border, rotate -45deg): размеры и отступы из `--checkbox-check-width`, `--checkbox-check-height`, `--checkbox-check-stroke`, `--checkbox-check-margin-left`, `--checkbox-check-margin-top`, цвет `--checkbox-fill-color`; появление при `:checked` через `opacity: 1`.
- Класс **`.checkbox--no-checkmark`**: при `:checked::after` — `display: none`.
- **`.checkbox-wrap`** — обёртка для инпута и текста лейбла: flex, `gap: var(--checkbox-gap)`. Модификаторы:
  - `checkbox-wrap--label-left` — `flex-direction: row-reverse`;
  - `checkbox-wrap--no-label` — текст лейбла визуально скрыт.
- **`.checkbox-group`** — контейнер группы: `flex-direction: column`, `gap: var(--checkbox-group-gap)`.
- Состояния: `:focus-visible` (кольцо фокуса), `:disabled` (opacity, cursor).

Все перечисленные переменные должны совпадать с теми, что выставляет **flattenConfig**.

### 5.3. flattenConfig (Checkbox.stories.js)

Явный маппинг полей конфига в короткие имена `--checkbox-*`:

- `dimensions.boxSize` → `--checkbox-size` (с px);
- `dimensions.borderWidth` → `--checkbox-border-width`;
- `dimensions.gap` → `--checkbox-gap`;
- `dimensions.groupGap` → `--checkbox-group-gap`;
- `colors.border` → `--checkbox-border-color`;
- `colors.fill` → `--checkbox-fill-color`;
- `colors.focusRing` → `--checkbox-focus-ring`;
- `colors.label` → `--checkbox-label-color`;
- Вычисление размеров галочки от boxSize и borderWidth → `--checkbox-check-width`, `--checkbox-check-height`, `--checkbox-check-stroke`, `--checkbox-check-margin-left`, `--checkbox-check-margin-top`;
- типографика лейбла → `--checkbox-label-font-size`, `--checkbox-label-font-weight`, `--checkbox-label-font-family`;
- `effects.transition`, `states.disabled` → соответствующие переменные.

`labelPosition` и `appearance.showCheckmark` в CSS-переменные не переводятся: влияют на классы обёртки и на класс `checkbox--no-checkmark`.

### 5.4. Template

1. Собрать итоговый конфиг: `deepMerge(defaults, variant, size, preset)` и переопределения из args.
2. Взять массив опций: `args.options` (если передан и не пустой), иначе `mergedConfig.options`, иначе сгенерировать по `args.optionCount`.
3. Определить `groupName` и `checkedValues` из args (например `checkedValuesStr` — строка через запятую) или из mergedConfig.
4. Вызвать `flattenConfig(mergedConfig)`, записать результат в `style` обёртки/группы.
5. В цикле по `options` сформировать для каждой опции: `<label class="checkbox-wrap …">` и внутри — `<input type="checkbox" class="checkbox …">` и `<span class="checkbox-label__text">`. У всех инпутов `name="${groupName}"`, у каждого — `checked` по вхождению `opt.value` в `checkedValues`.

---

## 6. Stories в Storybook

- **Playground** — полный набор Controls: labelPosition, showCheckmark, groupName, optionCount, checkedValuesStr (строка через запятую), variant, size, preset, размеры квадрата, цвета, disabled.
- **Все варианты / Все размеры / Пресеты** — галереи по config.variants, sizes, presets.
- **Позиции лейбла** — три примера: слева, справа, без лейбла.
- **Состояния** — default (unchecked), checked, disabled.
- **Группа чекбоксов** — несколько опций с общим name, можно выбрать несколько (checkedValues из конфига).
- **Экспорт JSON**, **Код для копирования** (HTML / CSS / JSON), **События** (лог change/focus/blur).

---

## 7. Использование в iframe

По той же схеме, что Radio: в iframe загружаются HTML (группа чекбоксов с общим name), `Checkbox.css` и скрипт с `flattenConfig` / `deepMerge`. Приложение передаёт JSON-конфиг; скрипт применяет CSS-переменные к контейнеру. При динамическом обновлении можно менять массив `options` и `checkedValues` и при необходимости перерисовывать группу.

---

## 8. Краткий чеклист

| Шаг | Действие |
|-----|----------|
| 1 | Конфиг: options, groupName, checkedValues (массив), labelPosition, showCheckmark, dimensions, colors, typography, states. |
| 2 | CSS: переменные --checkbox-* для размера, обводки, галочки, лейбла; классы checkbox-wrap, checkbox-group, checkbox--no-checkmark. |
| 3 | flattenConfig: маппинг всех полей в --checkbox-*; расчёт размеров галочки. |
| 4 | Template: цикл по options, один name на группу, checked по вхождению value в checkedValues, классы по labelPosition и showCheckmark. |
| 5 | Менять количество элементов — длину массива options; выбранные — массив checkedValues (в конфиге или через checkedValuesStr в Playground). |

Документ можно использовать при доработке компонента Checkbox или при переносе логики в другое окружение (iframe, другой проект).
