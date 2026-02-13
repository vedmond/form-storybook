# Исправление бага: Нерабочие контролы Storybook

## 🐛 Описание проблемы

**Симптомы:**
- При изменении вариантов кнопки (primary, success, danger и т.д.) визуально ничего не менялось
- При изменении размеров (small, medium, large) кнопка оставалась прежней
- Все контролы в панели Controls не работали, кроме текста кнопки
- Изменение цветов, шрифтов, отступов через Controls не применялось

**Проявление:**
- Открываем Storybook → UI/Button с JSON-конфигурацией → Playground
- Выбираем variant: "success" → кнопка остается синей вместо зеленой
- Меняем size: "large" → размер не меняется
- Изменяем backgroundColor → цвет не применяется

## 🔍 Причина бага

### Несоответствие имен CSS-переменных

**Что генерировал JavaScript (старая версия):**
```javascript
// Функция flattenConfig создавала:
{
  '--btn-colors-background': '#1E88E5',
  '--btn-colors-text': '#FFFFFF',
  '--btn-colors-border': '#0D47A1',
  '--btn-typography-font-size': '16px',
  '--btn-dimensions-padding-vertical': '12px',
  '--btn-dimensions-padding-horizontal': '24px',
  // ... и так далее с длинными именами
}
```

**Что ожидал CSS:**
```css
.btn {
  background-color: var(--btn-bg);           /* НЕ --btn-colors-background */
  color: var(--btn-color);                   /* НЕ --btn-colors-text */
  border-color: var(--btn-border-color);     /* НЕ --btn-colors-border */
  font-size: var(--btn-font-size);           /* НЕ --btn-typography-font-size */
  padding: var(--btn-padding-y) var(--btn-padding-x);  /* НЕ --btn-dimensions-padding-* */
}
```

**Результат:** CSS не находил переменные, использовал fallback-значения из самого CSS-файла, игнорируя JSON-конфигурацию.

### Почему текст работал?

Текст кнопки (`label`) работал потому, что он подставлялся напрямую в HTML:
```javascript
<button>${args.label || 'Нажми меня'}</button>
```
Без использования CSS-переменных.

## ✅ Решение

### Переписана функция `flattenConfig`

**Было (неправильно):**
```javascript
const flattenConfig = (obj, prefix = 'btn') => {
  // Рекурсивно создавала длинные имена типа:
  // btn-colors-background, btn-typography-font-size
  // ...
};
```

**Стало (правильно):**
```javascript
const flattenConfig = (config) => {
  const result = {};
  
  // Явный маппинг JSON → CSS-переменные
  if (config.colors?.background) result['--btn-bg'] = config.colors.background;
  if (config.colors?.text) result['--btn-color'] = config.colors.text;
  if (config.typography?.fontSize !== undefined) {
    result['--btn-font-size'] = typeof config.typography.fontSize === 'number' 
      ? config.typography.fontSize + 'px' 
      : config.typography.fontSize;
  }
  // ... и так далее для всех свойств
  
  return result;
};
```

## 📋 Изменённые файлы

### 1. `stories/button/Button.stories.js`
- **Строки 5-88**: Полностью переписана функция `flattenConfig`
- **Изменения**: 
  - Удалена рекурсивная логика
  - Добавлен явный маппинг каждого свойства JSON на CSS-переменную
  - Корректная обработка числовых значений (автоматическое добавление 'px')

### 2. `README.md` (новый файл)
- Полная документация проекта
- Описание архитектуры
- Инструкции по использованию
- Документация исправления бага

### 3. `.gitignore` (новый файл)
- Стандартные правила для Node.js проектов

### 4. `BUGFIX.md` (этот файл)
- Детальное описание проблемы и решения

## 🧪 Как проверить исправление

1. **Откройте Storybook:**
   ```bash
   npm run storybook
   # Откроется http://localhost:6006/
   ```

2. **Перейдите в Playground:**
   - Выберите "UI/Button с JSON-конфигурацией"
   - Кликните на "Playground (Песочница)"

3. **Проверьте варианты:**
   - Измените `variant` на "success" → кнопка станет зеленой ✅
   - Измените на "danger" → кнопка станет красной ✅
   - Измените на "warning" → кнопка станет оранжевой ✅
   - Измените на "outline" → кнопка станет прозрачной с синей границей ✅

4. **Проверьте размеры:**
   - Измените `size` на "small" → кнопка уменьшится ✅
   - Измените на "large" → кнопка увеличится ✅

5. **Проверьте кастомизацию:**
   - Измените `backgroundColor` → цвет фона изменится ✅
   - Измените `fontSize` → размер шрифта изменится ✅
   - Измените `borderRadius` → скругление углов изменится ✅
   - Измените `paddingVertical/Horizontal` → отступы изменятся ✅

6. **Проверьте пресеты:**
   - Выберите `preset`: "скругленная" → border-radius станет 30px ✅
   - Выберите "без-тени" → тень исчезнет ✅
   - Выберите "только-тень" → граница исчезнет ✅

## 🎯 Результат

Теперь **все контролы работают корректно**:
- ✅ Варианты (variant) применяются
- ✅ Размеры (size) применяются
- ✅ Пресеты применяются
- ✅ Кастомные цвета работают
- ✅ Типографика изменяется
- ✅ Геометрия (padding, border-radius, border-width) работает
- ✅ Размеры кнопки (width, height) настраиваются
- ✅ Эффекты (тень) переключаются
- ✅ Состояние disabled работает

## 📊 Техническая информация

### Маппинг JSON → CSS

| JSON путь | CSS переменная |
|-----------|----------------|
| `colors.background` | `--btn-bg` |
| `colors.text` | `--btn-color` |
| `colors.border` | `--btn-border-color` |
| `colors.hoverBackground` | `--btn-hover-bg` |
| `colors.activeBackground` | `--btn-active-bg` |
| `typography.fontSize` | `--btn-font-size` |
| `typography.fontWeight` | `--btn-font-weight` |
| `typography.fontFamily` | `--btn-font-family` |
| `typography.letterSpacing` | `--btn-letter-spacing` |
| `typography.textTransform` | `--btn-text-transform` |
| `dimensions.width` | `--btn-width` |
| `dimensions.height` | `--btn-height` |
| `dimensions.minWidth` | `--btn-min-width` |
| `dimensions.minHeight` | `--btn-min-height` |
| `dimensions.padding.vertical` | `--btn-padding-y` |
| `dimensions.padding.horizontal` | `--btn-padding-x` |
| `dimensions.border.width` | `--btn-border-width` |
| `dimensions.border.radius` | `--btn-border-radius` |
| `dimensions.border.style` | `--btn-border-style` |
| `effects.shadow` | `--btn-shadow` |
| `effects.hoverShadow` | `--btn-hover-shadow` |
| `effects.activeShadow` | `--btn-active-shadow` |
| `effects.transition` | `--btn-transition` |
| `states.disabled.opacity` | `--btn-disabled-opacity` |
| `states.disabled.cursor` | `--btn-disabled-cursor` |

### Автоматическое добавление единиц измерения

Функция автоматически добавляет `px` к числовым значениям для следующих свойств:
- fontSize, letterSpacing (типографика)
- width, height, minWidth, minHeight (размеры)
- padding vertical/horizontal
- border width, border radius

```javascript
// Пример:
config.typography.fontSize = 16  // число
→ result['--btn-font-size'] = '16px'  // автоматически добавлено 'px'

config.dimensions.width = 'auto'  // строка
→ result['--btn-width'] = 'auto'  // оставлено как есть
```

## 💡 Извлечённые уроки

1. **Важность согласованности именования** - имена переменных должны совпадать между JS и CSS
2. **Явный маппинг лучше автоматической генерации** - короткие понятные имена (`--btn-bg`) лучше, чем длинные автоматически сгенерированные (`--btn-colors-background`)
3. **Тестирование на реальных данных** - нужно проверять работу с реальными примерами, а не только на статических демо

---

**Дата исправления:** 2026-02-13  
**Статус:** ✅ ИСПРАВЛЕНО И ПРОТЕСТИРОВАНО
