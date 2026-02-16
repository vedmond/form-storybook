# Storybook с JSON-конфигурацией компонента Button

Полнофункциональный Storybook для демонстрации UI-компонента "Кнопка" (Button), где все параметры и стили загружаются из внешнего JSON-файла.

## 🚀 Быстрый старт

```bash
# Установка зависимостей (если еще не установлены)
npm install

# Запуск Storybook
npm run storybook

# Откроется по адресу http://localhost:6006/
```

## 📁 Структура проекта

```
form-storybook/
├── .storybook/
│   ├── main.js          # Конфигурация Storybook
│   └── preview.js       # Preview настройки (backgrounds, viewports)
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
│   ├── input/           # Компонент Input
│   │   ├── Input.stories.js
│   │   ├── Input.css
│   │   ├── input.config.json
│   │   └── input.schema.json
│   ├── radio/           # Компонент Radio
│   │   ├── Radio.stories.js
│   │   ├── Radio.css
│   │   ├── radio.config.json
│   │   └── radio.schema.json
│   ├── checkbox/        # Компонент Checkbox
│   │   ├── Checkbox.stories.js
│   │   ├── Checkbox.css
│   │   ├── checkbox.config.json
│   │   └── checkbox.schema.json
│   └── select/          # Компонент Select
│       ├── Select.stories.js
│       ├── Select.css
│       ├── select.config.json
│       └── select.schema.json
├── docs/                # Документация
└── package.json         # Зависимости проекта
```

Каждый UI-компонент лежит в своей папке внутри `stories/` (button, textarea и т.д.). Схема одна: JSON-конфиг, CSS Custom Properties, Storybook Controls, stories и вкладка «Код для копирования».

## ✨ Возможности

### 🎨 5 встроенных вариантов
- **Primary** (Основная) - синий цвет #1E88E5
- **Success** (Успех) - зеленый цвет #43A047
- **Danger** (Опасность) - красный цвет #E53935
- **Warning** (Предупреждение) - оранжевый цвет #FF9800
- **Outline** (Контурная) - прозрачная с синей границей

### 📏 3 размера
- **Small** (Маленькая) - fontSize: 14px, padding: 8/16px
- **Medium** (Средняя) - fontSize: 16px, padding: 12/24px
- **Large** (Большая) - fontSize: 18px, padding: 16/32px

### ⚙️ Готовые пресеты
- **Скругленная** - border-radius: 30px
- **Без тени** - shadow: none
- **Только тень** - border-width: 0

### 🎛️ Интерактивные контролы
- Текст кнопки
- Выбор варианта (variant)
- Выбор размера (size)
- Выбор пресета
- Кастомные цвета (фон, текст, граница)
- Типографика (размер шрифта, жирность)
- Геометрия (border-radius, padding, border-width)
- Размеры кнопки (ширина, высота, авто-режим)
- Эффекты (тень)
- Состояния (disabled)

### ⚡ Система событий
- onClick - клик по кнопке
- onMouseEnter / onMouseLeave - наведение мыши
- onFocus / onBlur - фокус/потеря фокуса
- onDoubleClick - двойной клик
- Все события логируются в панель Actions

### Компонент Textarea
В каталоге **UI/Textarea с JSON-конфигурацией** — поле ввода текста с той же схемой: варианты (default, outline, filled), размеры (small, medium, large), пресеты, цвета (включая placeholder и focus), типографика, resize, состояния disabled/readOnly, события onFocus/onBlur/onInput/onChange. Stories: Playground, все варианты/размеры/пресеты, состояния, экспорт JSON, «Код для копирования», матрица, кастомные размеры, события.

### Компонент Input
В каталоге **UI/Input с JSON-конфигурацией** — однострочное поле ввода с типами text, number, search, email, tel, password, url. Та же схема: варианты (default, outline, filled, search), размеры (small, medium, large), пресеты. Поддержка иконки поиска (лупа слева) через обёртку `.input-wrap`, атрибуты min/max/step для number, состояния disabled/readOnly/error, события onFocus/onBlur/onInput/onChange. Stories: Playground, все варианты/размеры/пресеты, состояния, типы полей, экспорт JSON, «Код для копирования», матрица, события.

### Компонент Radio
В каталоге **UI/Radio с JSON-конфигурацией** — радиокнопка с настраиваемой окружностью: размер круга, толщина и цвет обводки, внутренняя заливка (при выборе), позиция лейбла (слева / справа / без). Группа радио: общий `name`, массив `options` задаёт количество и подписи. Варианты, размеры, пресеты; состояния default/checked/disabled. Подробно: [docs/RADIO-COMPONENT.md](docs/RADIO-COMPONENT.md).

### Компонент Checkbox
В каталоге **UI/Checkbox с JSON-конфигурацией** — чекбокс с настраиваемым квадратом: размер, толщина обводки, галочка при выборе, позиция лейбла (слева / справа / без). Группа чекбоксов: общий `name`, массив `options`, множественный выбор через `checkedValues`. Варианты, размеры, пресеты; состояния default/checked/disabled. Подробно: [docs/CHECKBOX-COMPONENT.md](docs/CHECKBOX-COMPONENT.md).

### Компонент Select
В каталоге **UI/Select с JSON-конфигурацией** — выпадающий список с **двумя режимами работы**:
- **Native (нативный)** — стандартный `<select>` с кастомной стилизацией через CSS-переменные. Преимущества: доступность, мобильная совместимость, не требует JavaScript.
- **Custom (кастомный)** — полностью настраиваемый dropdown с button-trigger и div-опциями. Преимущества: полный контроль над стилями, анимации, единообразие на всех платформах.

Массив `options` задаёт список вариантов `[{ value, label }, ...]`, `selectedValue` определяет выбранную опцию. Варианты (default, outline, filled, primary), размеры (small, medium, large), пресеты (скругленный, с тенью, без стрелки). Состояния: default, selected, disabled, error. Полная документация: [docs/SELECT-COMPONENT.md](docs/SELECT-COMPONENT.md).

## 📚 Доступные Stories

### 1. **Playground (Песочница)**
Интерактивная песочница со всеми контролами для экспериментов

### 2. **Все варианты**
Галерея всех 5 вариантов кнопок

### 3. **Все размеры**
Галерея всех 3 размеров кнопок

### 4. **Пресеты**
Демонстрация готовых пресетов стилизации

### 5. **Состояния**
Показывает состояния: default, hover, disabled

### 6. **Экспорт JSON**
Полная JSON-конфигурация с кнопкой копирования

### 7. **Матрица комбинаций**
Таблица всех комбинаций вариант × размер

### 8. **Кастомные размеры**
Примеры кнопок с фиксированными размерами

### 9. **События (Events)**
Демонстрация событий с интерактивным логом

### 10. **Интерактивные события**
Управление событиями через Controls

## 🔧 Технологии

- **Storybook 7.6** для HTML (vanilla JS)
- **CSS Custom Properties** для динамической стилизации
- **JSON-конфигурация** всех параметров
- **JSON Schema** (draft-07) для валидации
- **Storybook Addons**:
  - Controls - интерактивное управление
  - Docs - автодокументация
  - Actions - логирование событий
  - Viewport - адаптивность
  - Backgrounds - фоны

## 🛠️ Как это работает

### Архитектура

1. **JSON-конфигурация** (`stories/button/button.config.json`)
   - Содержит все настройки: цвета, типографику, размеры, эффекты, события
   - Структурирована по секциям: defaults, variants, sizes, presets

2. **CSS Custom Properties** (`stories/button/Button.css`)
   - 25+ CSS-переменных с fallback-значениями
   - Короткие имена: `--btn-bg`, `--btn-color`, `--btn-padding-x`

3. **Функция flattenConfig** (`stories/button/Button.stories.js`)
   - Преобразует JSON-структуру в CSS-переменные
   - Автоматически добавляет единицы измерения (px)
   - Маппинг: `colors.background` → `--btn-bg`

4. **Функция deepMerge**
   - Объединяет конфигурации (defaults + variant + size + preset)
   - Применяет кастомные значения из Controls

5. **Template**
   - Генерирует HTML-кнопку с inline-стилями
   - Использует CSS-переменные для стилизации
   - Подключает обработчики событий

### Пример работы

```javascript
// 1. JSON конфигурация
{
  "colors": {
    "background": "#1E88E5",
    "text": "#FFFFFF"
  }
}

// 2. flattenConfig преобразует в:
{
  "--btn-bg": "#1E88E5",
  "--btn-color": "#FFFFFF"
}

// 3. CSS применяет:
.btn {
  background-color: var(--btn-bg);
  color: var(--btn-color);
}

// 4. HTML кнопка:
<button class="btn" style="--btn-bg: #1E88E5; --btn-color: #FFFFFF;">
  Нажми меня
</button>
```

## 🐛 Исправленные баги

### Баг с несоответствием CSS-переменных (ИСПРАВЛЕНО ✅)

**Проблема**: Контролы не работали, кнопка не изменялась при смене вариантов/размеров.

**Причина**: Функция `flattenConfig` генерировала переменные вида `--btn-colors-background`, а CSS ожидал `--btn-bg`.

**Решение**: Переписана функция `flattenConfig` с явным маппингом JSON → CSS-переменные.

## 📝 Расширение функционала

### Добавление нового варианта

В `stories/button/button.config.json`:

```json
"variants": {
  "info": {
    "name": "Информация",
    "colors": {
      "background": "#2196F3",
      "border": "#1976D2",
      "hoverBackground": "#1976D2"
    }
  }
}
```

### Добавление нового размера

```json
"sizes": {
  "extra-large": {
    "name": "Очень большая",
    "typography": { "fontSize": 20 },
    "dimensions": {
      "padding": { "vertical": 20, "horizontal": 40 }
    }
  }
}
```

### Добавление нового пресета

```json
"presets": [
  {
    "name": "Неоновая",
    "effects": {
      "shadow": "0 0 20px rgba(30, 136, 229, 0.8)",
      "hoverShadow": "0 0 30px rgba(30, 136, 229, 1)"
    }
  }
]
```

## 📦 Команды

```bash
# Запуск Storybook в режиме разработки
npm run storybook

# Сборка статического Storybook
npm run build-storybook
```

## 🎯 Использование

1. Откройте Storybook: http://localhost:6006/
2. Выберите "UI/Button с JSON-конфигурацией"
3. Перейдите в "Playground (Песочница)"
4. Используйте панель Controls справа для изменения параметров:
   - **Основные**: текст кнопки
   - **Стили**: выбор варианта (primary, success, danger, warning, outline)
   - **Размеры**: выбор размера (small, medium, large)
   - **Пресеты**: дополнительные модификаторы
   - **Кастомизация цветов**: цвет фона, текста, границы
   - **Типографика**: размер шрифта, жирность
   - **Геометрия**: border-radius, padding, border-width
   - **Размеры кнопки**: ширина, высота (с авто-режимом)
   - **Эффекты**: показать/скрыть тень
   - **Состояния**: disabled
   - **События**: настройка обработчиков
   - **Отладка**: показать JSON конфигурацию

## 💡 Полезные советы

- Используйте **showJsonPreview** для просмотра текущей конфигурации
- События можно отслеживать в панели **Actions**
- Попробуйте комбинировать варианты + размеры + пресеты
- Экспортируйте JSON и используйте в своих проектах
- Все изменения отображаются в реальном времени

## 📄 Лицензия

MIT

---

**Создано для демонстрации возможностей JSON-driven UI компонентов в Storybook**
