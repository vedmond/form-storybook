# Компонент Radio — полное описание

Документ описывает компонент радиокнопки (Radio): конфигурацию, группу кнопок с общим `name`, изменение количества элементов и реализацию в рамках архитектуры проекта (JSON-конфиг, CSS Custom Properties, Vanilla JS).

---

## 1. Назначение

- **Radio** — переключатель выбора одного варианта из нескольких. Визуально: круг (окружность) с опциональной внутренней точкой при выборе и опциональной подписью (лейблом).
- Все параметры задаются **внешним JSON-файлом** (`radio.config.json`).
- Стили применяются через **CSS Custom Properties** с префиксом `--radio-*`.
- Поддерживается **группа радио**: несколько элементов с общим атрибутом `name`, количество элементов задаётся массивом `options`.

---

## 2. Структура файлов

```
stories/radio/
├── Radio.stories.js    # stories, flattenConfig, deepMerge, Template
├── Radio.css           # стили с переменными --radio-*
├── radio.config.json   # metadata, defaults, variants, sizes, presets
└── radio.schema.json   # JSON Schema для конфига
```

---

## 3. Настраиваемые параметры окружности и лейбла

### 3.1. Окружность (круг)

| Параметр | Описание | Поле в config | CSS-переменная |
|----------|----------|---------------|----------------|
| **Размер** | Диаметр круга (px) | `dimensions.circleSize` | `--radio-size` |
| **Толщина линий** | Толщина обводки (px) | `dimensions.borderWidth` | `--radio-border-width` |
| **Цвет линий** | Цвет обводки круга | `colors.border` | `--radio-border-color` |
| **Внутренняя закраска** | Показывать ли точку при выборе | `appearance.showFill` | класс `radio--no-fill` при false |
| **Цвет заливки** | Цвет точки при checked | `colors.fill` | `--radio-fill-color` |

Размер внутренней точки (при `showFill: true`) вычисляется автоматически: `(circleSize - 2 * borderWidth) * 0.5` и записывается в `--radio-dot-size`.

### 3.2. Лейбл

| Параметр | Описание | Значения в config |
|----------|----------|-------------------|
| **Позиция** | Где показывать подпись | `labelPosition`: `"left"` \| `"right"` \| `"none"` |
| **Цвет текста** | Цвет подписи | `colors.label` → `--radio-label-color` |
| **Шрифт** | Размер, начертание, семейство | `typography.fontSize`, `fontWeight`, `fontFamily` → `--radio-label-font-size` и др. |
| **Расстояние от круга** | Отступ между кругом и текстом | `dimensions.gap` → `--radio-gap` |

- **Справа** (`right`) — текст справа от круга (стандарт).
- **Слева** (`left`) — текст слева от круга (обёртка с `flex-direction: row-reverse`).
- **Без лейбла** (`none`) — визуально только круг; текст для доступности скрыт в разметке (visually hidden).

---

## 4. Группа радио: общий name и массив options

### 4.1. Принцип

Одна **группа** радио = несколько `<input type="radio">` с **одним и тем же атрибутом `name`**. Браузер обеспечивает, что одновременно выбран только один элемент группы. Количество элементов в группе задаётся **массивом опций** в конфиге или в args.

### 4.2. Поля конфига для группы

| Поле | Тип | Описание |
|------|-----|----------|
| **groupName** | string | Значение атрибута `name` у всех радио в группе. Например: `"choice"`, `"delivery"`. |
| **options** | array | Массив опций. Каждый элемент: `{ "value": "…", "label": "…" }`. Длина массива = количество радио в группе. |
| **checkedValue** | string | Значение (`value`) предвыбранной опции. Должно совпадать с одним из `options[].value`. |

Пример в `radio.config.json`:

```json
{
  "defaults": {
    "groupName": "radio-group",
    "options": [
      { "value": "opt1", "label": "Вариант 1" },
      { "value": "opt2", "label": "Вариант 2" },
      { "value": "opt3", "label": "Вариант 3" }
    ],
    "checkedValue": "opt1"
  }
}
```

### 4.3. Как делается группа в разметке

В Template (в `Radio.stories.js`) по массиву `options` в цикле формируется по одному элементу на каждую опцию:

1. Для каждой опции создаётся `<input type="radio">` с:
   - `name="${groupName}"` — **общий для всех** в группе;
   - `value="${opt.value}"`;
   - `id` уникальный (например, `groupId-0`, `groupId-1`);
   - `checked` — если `opt.value === checkedValue`.
2. При наличии лейбла каждый инпут оборачивается в `<label for="…">`, внутри — инпут и `<span class="radio-label__text">${opt.label}</span>`.
3. Контейнер группы: `<div class="radio-group">` с отступом между строками `--radio-group-gap`.

Итог: у всех инпутов один и тот же `name`, разное `value`, разметка и количество элементов полностью определяются массивом `options`.

### 4.4. Изменение количества элементов в группе

Количество радио = длина массива `options`. Варианты:

1. **В конфиге** — изменить `defaults.options` в `radio.config.json`: добавить или удалить элементы массива.
2. **В Storybook (Playground)** — контроль **Option count** (1–10): Template при отсутствии переданного массива генерирует массив из N элементов с подписями «Вариант 1», «Вариант 2» и т.д.
3. **Через args** — передать в Template свой массив `args.options` (если в вашей среде есть контроль типа array или вы собираете options из другого источника).

Важно: общий `name` задаётся один раз (из `groupName` или сгенерированный id), а число элементов всегда определяется длиной массива опций.

---

## 5. Реализация по шагам

### 5.1. Конфиг (radio.config.json)

- **metadata** — name, version, description.
- **defaults**:
  - `labelPosition`, `colors` (border, fill, focusRing, label), `dimensions` (circleSize, borderWidth, gap, groupGap), `appearance.showFill`, `typography`, `effects`, `states`, `events`;
  - для группы: `options`, `groupName`, `checkedValue`.
- **variants**, **sizes**, **presets** — переопределения стилей (как у Button/Input).

### 5.2. CSS (Radio.css)

- Класс **`.radio`** на `<input type="radio">`: `appearance: none`, размер из `--radio-size`, обводка из `--radio-border-width` и `--radio-border-color`, `border-radius: 50%`.
- Псевдоэлемент **`.radio::after`** — внутренняя точка: размер `--radio-dot-size`, цвет `--radio-fill-color`, появление при `:checked` через `transform: scale(1)`.
- Класс **`.radio--no-fill`**: при `:checked::after` — `display: none` (нет внутренней заливки).
- **`.radio-wrap`** — обёртка для инпута и текста лейбла: flex, `gap: var(--radio-gap)`. Модификаторы:
  - `radio-wrap--label-left` — `flex-direction: row-reverse`;
  - `radio-wrap--no-label` — текст лейбла визуально скрыт (доступность).
- **`.radio-group`** — контейнер группы: `flex-direction: column`, `gap: var(--radio-group-gap)`.
- Состояния: `:focus-visible` (кольцо фокуса), `:disabled` (opacity, cursor).

Все перечисленные переменные должны совпадать с теми, что выставляет **flattenConfig**.

### 5.3. flattenConfig (Radio.stories.js)

Явный маппинг полей конфига в короткие имена `--radio-*`:

- `dimensions.circleSize` → `--radio-size` (с px);
- `dimensions.borderWidth` → `--radio-border-width`;
- `dimensions.gap` → `--radio-gap`;
- `dimensions.groupGap` → `--radio-group-gap`;
- `colors.border` → `--radio-border-color`;
- `colors.fill` → `--radio-fill-color`;
- `colors.focusRing` → `--radio-focus-ring`;
- `colors.label` → `--radio-label-color`;
- Вычисление `--radio-dot-size` по формуле от circleSize и borderWidth;
- типографика лейбла → `--radio-label-font-size`, `--radio-label-font-weight`, `--radio-label-font-family`;
- `effects.transition`, `states.disabled` → соответствующие переменные.

`labelPosition` и `appearance.showFill` в CSS-переменные не переводятся: они влияют на классы обёртки (label-left, no-label) и на класс `radio--no-fill`.

### 5.4. Template

1. Собрать итоговый конфиг: `deepMerge(defaults, variant, size, preset)` и переопределения из args.
2. Взять массив опций: `args.options` (если передан и не пустой), иначе `mergedConfig.options`, иначе сгенерировать по `args.optionCount`.
3. Определить `groupName` и `checkedValue` из args или mergedConfig.
4. Вызвать `flattenConfig(mergedConfig)`, записать результат в `style` обёртки/группы.
5. В цикле по `options` сформировать для каждой опции: `<label class="radio-wrap …">` (с модификаторами по labelPosition) и внутри — `<input type="radio" class="radio …">` и `<span class="radio-label__text">`. У всех инпутов `name="${groupName}"`, у одного — `checked` по совпадению с `checkedValue`.

---

## 6. Stories в Storybook

- **Playground** — полный набор Controls: labelPosition, showFill, groupName, optionCount, checkedValue, variant, size, preset, размеры круга, цвета, disabled.
- **Все варианты / Все размеры / Пресеты** — галереи по config.variants, sizes, presets.
- **Позиции лейбла** — три примера: слева, справа, без лейбла.
- **Состояния** — default, checked, disabled.
- **Группа радио** — несколько опций с общим name из конфига.
- **Экспорт JSON**, **Код для копирования** (HTML / CSS / JSON), **События** (лог change/focus/blur).

---

## 7. Использование в iframe

По той же схеме, что Button/Input: в iframe загружаются HTML (группа радио с общим name), `Radio.css` и скрипт с `flattenConfig` / `deepMerge`. Приложение передаёт JSON-конфиг (полный или частичный); скрипт применяет его к контейнеру группы (или к каждому элементу), записывая CSS-переменные в `style`. Количество элементов при динамическом обновлении можно менять, подставляя новый массив `options` и перерисовывая группу (или обновляя только стили, если разметка уже содержит нужное число радио).

---

## 8. Краткий чеклист

| Шаг | Действие |
|-----|-----------|
| 1 | Конфиг: options, groupName, checkedValue, labelPosition, showFill, dimensions, colors, typography, states. |
| 2 | CSS: переменные --radio-* для размера, обводки, заливки, лейбла; классы radio-wrap, radio-group, radio--no-fill. |
| 3 | flattenConfig: маппинг всех полей в --radio-*; расчёт --radio-dot-size. |
| 4 | Template: цикл по options, один name на группу, классы по labelPosition и showFill. |
| 5 | Менять количество элементов — менять длину массива options (в конфиге или через optionCount/args.options). |

Документ можно использовать при доработке компонента Radio или при переносе логики в другое окружение (iframe, другой проект).
