Storybook с JSON-конфигурацией компонента Button

Структура проекта

form-storybook/
├── .storybook/
│ ├── main.js # Конфигурация Storybook
│ └── preview.js # Preview настройки
├── stories/
│ ├── Button.stories.js # Stories компонента
│ ├── Button.css # CSS с Custom Properties
│ ├── button.config.json # JSON-конфигурация
│ └── button.schema.json # JSON Schema для валидации
└── package.json # Зависимости проекта

Технологии и аддоны

Storybook 7.6 для HTML (vanilla JS)

Аддоны: controls, docs, actions, viewport, backgrounds

CSS Custom Properties для динамической стилизации

JSON Schema (draft-07) для валидации конфигурации

Ключевые компоненты

1. JSON-конфигурация (button.config.json)

Структура с секциями:

metadata - информация о компоненте

defaults - базовые настройки (colors, typography, dimensions, effects, states, events)

variants - 5 вариантов (primary, success, danger, warning, outline)

sizes - 3 размера (small, medium, large)

presets - готовые модификаторы стилей

2. CSS-стили (Button.css)

25+ CSS Custom Properties с fallback-значениями

Состояния: default, hover, active, disabled

Дополнительный класс .btn\_\_json-preview для отладки

3. Stories (Button.stories.js)

Хелпер-функции:

flattenConfig() - конвертация JSON → CSS-переменные

deepMerge() - слияние конфигураций

createEventHandlers() - создание обработчиков событий

Stories:

Playground - интерактивная песочница со всеми контролами

AllVariants - галерея всех вариантов

AllSizes - галерея всех размеров

AllPresets - галерея пресетов

States - демонстрация состояний (default, hover, disabled)

JSONExportView - экспорт конфигурации с кнопкой копирования

VariantSizeMatrix - матрица комбинаций вариант × размер

CustomSizes - примеры кастомных размеров

EventsDemo - демонстрация событий с логом

InteractiveEvents - интерактивные события через Controls

ArgTypes организованы по категориям:

Основные (label)

Стили (variant)

Размеры (size, width, height, useAutoWidth, useAutoHeight)

Пресеты (preset)

Кастомизация цветов (backgroundColor, textColor, borderColor)

Типографика (fontSize, fontWeight)

Геометрия (borderRadius, padding, borderWidth)

Эффекты (hasShadow)

Состояния (disabled)

События (onClick, onMouseEnter, onMouseLeave, onFocus, onBlur, onDoubleClick)

Настройки событий (enableClickEvent, enableHoverEvents, enableFocusEvents)

Отладка (showJsonPreview)

4. Storybook конфигурация

main.js:

Framework: @storybook/html

Builder: webpack5

Аддоны: controls, docs, actions, viewport, backgrounds

preview.js:

Actions regex для автоматического определения событий

Цветовые матчеры для контролов

Backgrounds: light, dark, gray

Viewports: mobile, tablet, desktop

Зависимости

{
"@storybook/addon-actions": "^7.6.0",
"@storybook/addon-backgrounds": "^7.6.0",
"@storybook/addon-controls": "^7.6.0",
"@storybook/addon-docs": "^7.6.0",
"@storybook/addon-viewport": "^7.6.0",
"@storybook/builder-webpack5": "^7.6.0",
"@storybook/html": "^7.6.0",
"storybook": "^7.6.0"
}

Команды для запуска

npm install
npm run storybook # Запуск на порту 6006
npm run build-storybook # Статическая сборка
