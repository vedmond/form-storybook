import './Button.css';
import defaultConfig from './button.config.json';
import { action } from '@storybook/addon-actions';

/**
 * Функция для преобразования JSON-конфигурации в CSS-переменные
 * Маппинг структуры JSON на короткие имена CSS-переменных
 */
const flattenConfig = (config) => {
  const result = {};
  
  // Цвета
  if (config.colors?.background) result['--btn-bg'] = config.colors.background;
  if (config.colors?.text) result['--btn-color'] = config.colors.text;
  if (config.colors?.border) result['--btn-border-color'] = config.colors.border;
  if (config.colors?.hoverBackground) result['--btn-hover-bg'] = config.colors.hoverBackground;
  if (config.colors?.activeBackground) result['--btn-active-bg'] = config.colors.activeBackground;
  
  // Типографика
  if (config.typography?.fontSize !== undefined) {
    result['--btn-font-size'] = typeof config.typography.fontSize === 'number' 
      ? config.typography.fontSize + 'px' 
      : config.typography.fontSize;
  }
  if (config.typography?.fontWeight !== undefined) result['--btn-font-weight'] = config.typography.fontWeight;
  if (config.typography?.fontFamily) result['--btn-font-family'] = config.typography.fontFamily;
  if (config.typography?.letterSpacing !== undefined) {
    result['--btn-letter-spacing'] = typeof config.typography.letterSpacing === 'number' 
      ? config.typography.letterSpacing + 'px' 
      : config.typography.letterSpacing;
  }
  if (config.typography?.textTransform) result['--btn-text-transform'] = config.typography.textTransform;
  
  // Размеры
  if (config.dimensions?.width !== undefined) {
    result['--btn-width'] = typeof config.dimensions.width === 'number' 
      ? config.dimensions.width + 'px' 
      : config.dimensions.width;
  }
  if (config.dimensions?.height !== undefined) {
    result['--btn-height'] = typeof config.dimensions.height === 'number' 
      ? config.dimensions.height + 'px' 
      : config.dimensions.height;
  }
  if (config.dimensions?.minWidth !== undefined) {
    result['--btn-min-width'] = typeof config.dimensions.minWidth === 'number' 
      ? config.dimensions.minWidth + 'px' 
      : config.dimensions.minWidth;
  }
  if (config.dimensions?.minHeight !== undefined) {
    result['--btn-min-height'] = typeof config.dimensions.minHeight === 'number' 
      ? config.dimensions.minHeight + 'px' 
      : config.dimensions.minHeight;
  }
  if (config.dimensions?.padding?.vertical !== undefined) {
    result['--btn-padding-y'] = typeof config.dimensions.padding.vertical === 'number' 
      ? config.dimensions.padding.vertical + 'px' 
      : config.dimensions.padding.vertical;
  }
  if (config.dimensions?.padding?.horizontal !== undefined) {
    result['--btn-padding-x'] = typeof config.dimensions.padding.horizontal === 'number' 
      ? config.dimensions.padding.horizontal + 'px' 
      : config.dimensions.padding.horizontal;
  }
  if (config.dimensions?.border?.width !== undefined) {
    result['--btn-border-width'] = typeof config.dimensions.border.width === 'number' 
      ? config.dimensions.border.width + 'px' 
      : config.dimensions.border.width;
  }
  if (config.dimensions?.border?.radius !== undefined) {
    result['--btn-border-radius'] = typeof config.dimensions.border.radius === 'number' 
      ? config.dimensions.border.radius + 'px' 
      : config.dimensions.border.radius;
  }
  if (config.dimensions?.border?.style) result['--btn-border-style'] = config.dimensions.border.style;
  
  // Эффекты
  if (config.effects?.shadow) result['--btn-shadow'] = config.effects.shadow;
  if (config.effects?.hoverShadow) result['--btn-hover-shadow'] = config.effects.hoverShadow;
  if (config.effects?.activeShadow) result['--btn-active-shadow'] = config.effects.activeShadow;
  if (config.effects?.transition) result['--btn-transition'] = config.effects.transition;
  
  // Состояния
  if (config.states?.disabled?.opacity !== undefined) result['--btn-disabled-opacity'] = config.states.disabled.opacity;
  if (config.states?.disabled?.cursor) result['--btn-disabled-cursor'] = config.states.disabled.cursor;
  
  return result;
};

/**
 * Функция для глубокого слияния объектов конфигурации
 */
const deepMerge = (target, ...sources) => {
  if (!sources.length) return target;
  const source = sources.shift();

  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (isObject(source[key])) {
        if (!target[key]) Object.assign(target, { [key]: {} });
        deepMerge(target[key], source[key]);
      } else {
        Object.assign(target, { [key]: source[key] });
      }
    }
  }

  return deepMerge(target, ...sources);
};

const isObject = (item) => {
  return item && typeof item === 'object' && !Array.isArray(item);
};

/**
 * Создает обработчики событий на основе конфигурации
 */
const createEventHandlers = (eventConfig, customHandlers = {}) => {
  const handlers = {};
  
  if (!eventConfig) return handlers;
  
  Object.entries(eventConfig).forEach(([eventName, config]) => {
    if (config.enabled) {
      const eventKey = eventName.toLowerCase();
      
      // Если есть кастомный обработчик, используем его
      if (customHandlers[eventName]) {
        handlers[eventKey] = (e) => {
          if (config.preventDefault) {
            e.preventDefault();
          }
          customHandlers[eventName](e);
        };
      } else {
        // Иначе используем Storybook action
        handlers[eventKey] = (e) => {
          if (config.preventDefault) {
            e.preventDefault();
          }
          action(eventName)(config.logMessage || eventName);
        };
      }
    }
  });
  
  return handlers;
};

// Конфигурация Storybook
export default {
  title: 'UI/Button с JSON-конфигурацией',
  parameters: {
    jsonConfig: defaultConfig,
    docs: {
      description: {
        component: `
# Кнопка с JSON-конфигурацией

Полностью настраиваемый компонент кнопки, все параметры которого загружаются из внешнего JSON-файла.

## Возможности:
- **5 встроенных вариантов** (primary, success, danger, warning, outline)
- **3 размера** (small, medium, large)
- **Готовые пресеты** для быстрой настройки
- **Storybook Controls** для интерактивного управления
- **Экспорт конфигурации** в JSON
- **JSON Schema валидация**

## Технологии:
- CSS Custom Properties
- JSON-конфигурация
- Storybook Controls
- Vanilla JS/HTML/CSS
        `
      }
    }
  },
  argTypes: {
    // Основные параметры
    label: { 
      control: 'text',
      description: 'Текст кнопки',
      table: {
        category: 'Основные'
      }
    },
    
    // Выбор варианта
    variant: {
      control: 'select',
      options: Object.keys(defaultConfig.variants),
      description: 'Вариант оформления кнопки',
      table: {
        category: 'Стили',
        defaultValue: { summary: 'primary' }
      }
    },
    
    // Выбор размера
    size: {
      control: 'radio',
      options: Object.keys(defaultConfig.sizes),
      description: 'Размер кнопки',
      table: {
        category: 'Размеры',
        defaultValue: { summary: 'medium' }
      }
    },
    
    // Выбор пресета
    preset: {
      control: 'select',
      options: ['none', ...defaultConfig.presets.map(p => p.name.toLowerCase().replace(/\s+/g, '-'))],
      description: 'Дополнительный пресет стилизации',
      table: {
        category: 'Пресеты'
      }
    },
    
    // Кастомные цвета
    backgroundColor: { 
      control: 'color',
      description: 'Цвет фона',
      table: {
        category: 'Кастомизация цветов'
      }
    },
    textColor: { 
      control: 'color',
      description: 'Цвет текста',
      table: {
        category: 'Кастомизация цветов'
      }
    },
    borderColor: { 
      control: 'color',
      description: 'Цвет границы',
      table: {
        category: 'Кастомизация цветов'
      }
    },
    
    // Типографика
    fontSize: { 
      control: { type: 'range', min: 10, max: 30, step: 1 },
      description: 'Размер шрифта (px)',
      table: {
        category: 'Типографика'
      }
    },
    fontWeight: {
      control: 'select',
      options: [400, 500, 600, 700],
      description: 'Жирность шрифта',
      table: {
        category: 'Типографика'
      }
    },
    
    // Размеры
    borderRadius: { 
      control: { type: 'range', min: 0, max: 50, step: 1 },
      description: 'Радиус скругления углов (px)',
      table: {
        category: 'Геометрия'
      }
    },
    paddingVertical: { 
      control: { type: 'range', min: 4, max: 40, step: 2 },
      description: 'Вертикальный отступ (px)',
      table: {
        category: 'Геометрия'
      }
    },
    paddingHorizontal: { 
      control: { type: 'range', min: 8, max: 80, step: 4 },
      description: 'Горизонтальный отступ (px)',
      table: {
        category: 'Геометрия'
      }
    },
    borderWidth: { 
      control: { type: 'range', min: 0, max: 10, step: 1 },
      description: 'Толщина границы (px)',
      table: {
        category: 'Геометрия'
      }
    },
    
    // Размеры кнопки
    width: {
      control: { type: 'range', min: 100, max: 500, step: 10 },
      description: 'Ширина кнопки (px, или auto)',
      table: {
        category: 'Размеры кнопки'
      }
    },
    height: {
      control: { type: 'range', min: 40, max: 200, step: 5 },
      description: 'Высота кнопки (px, или auto)',
      table: {
        category: 'Размеры кнопки'
      }
    },
    useAutoWidth: {
      control: 'boolean',
      description: 'Использовать автоматическую ширину',
      table: {
        category: 'Размеры кнопки',
        defaultValue: { summary: true }
      }
    },
    useAutoHeight: {
      control: 'boolean',
      description: 'Использовать автоматическую высоту',
      table: {
        category: 'Размеры кнопки',
        defaultValue: { summary: true }
      }
    },
    
    // Эффекты
    hasShadow: { 
      control: 'boolean',
      description: 'Показывать тень',
      table: {
        category: 'Эффекты'
      }
    },
    
    // Состояния
    disabled: { 
      control: 'boolean',
      description: 'Неактивное состояние',
      table: {
        category: 'Состояния'
      }
    },
    
    // Отладка
    showJsonPreview: { 
      control: 'boolean',
      description: 'Показать текущую конфигурацию в JSON',
      table: {
        category: 'Отладка'
      }
    },
    
    // События
    onClick: {
      action: 'clicked',
      description: 'Обработчик клика',
      table: {
        category: 'События'
      }
    },
    onMouseEnter: {
      action: 'mouseEnter',
      description: 'Обработчик наведения мыши',
      table: {
        category: 'События'
      }
    },
    onMouseLeave: {
      action: 'mouseLeave',
      description: 'Обработчик ухода мыши',
      table: {
        category: 'События'
      }
    },
    onFocus: {
      action: 'focused',
      description: 'Обработчик фокуса',
      table: {
        category: 'События'
      }
    },
    onBlur: {
      action: 'blurred',
      description: 'Обработчик потери фокуса',
      table: {
        category: 'События'
      }
    },
    onDoubleClick: {
      action: 'doubleClicked',
      description: 'Обработчик двойного клика',
      table: {
        category: 'События'
      }
    },
    
    // Настройки событий
    enableClickEvent: {
      control: 'boolean',
      description: 'Включить событие клика',
      table: {
        category: 'Настройки событий',
        defaultValue: { summary: true }
      }
    },
    enableHoverEvents: {
      control: 'boolean',
      description: 'Включить события наведения (mouseEnter/Leave)',
      table: {
        category: 'Настройки событий',
        defaultValue: { summary: true }
      }
    },
    enableFocusEvents: {
      control: 'boolean',
      description: 'Включить события фокуса',
      table: {
        category: 'Настройки событий',
        defaultValue: { summary: true }
      }
    }
  }
};

// Основной шаблон
const Template = (args, { parameters: { jsonConfig } }) => {
  // Базовая конфигурация
  let mergedConfig = JSON.parse(JSON.stringify(jsonConfig.defaults));
  
  // Применяем вариант
  if (args.variant && jsonConfig.variants[args.variant]) {
    mergedConfig = deepMerge(mergedConfig, jsonConfig.variants[args.variant]);
  }
  
  // Применяем размер
  if (args.size && jsonConfig.sizes[args.size]) {
    mergedConfig = deepMerge(mergedConfig, jsonConfig.sizes[args.size]);
  }
  
  // Применяем пресет
  if (args.preset && args.preset !== 'none') {
    const preset = jsonConfig.presets.find(p => 
      p.name.toLowerCase().replace(/\s+/g, '-') === args.preset
    );
    if (preset) {
      mergedConfig = deepMerge(mergedConfig, preset);
    }
  }
  
  // Применяем кастомные значения
  if (args.backgroundColor) {
    mergedConfig.colors = mergedConfig.colors || {};
    mergedConfig.colors.background = args.backgroundColor;
  }
  if (args.textColor) {
    mergedConfig.colors = mergedConfig.colors || {};
    mergedConfig.colors.text = args.textColor;
  }
  if (args.borderColor) {
    mergedConfig.colors = mergedConfig.colors || {};
    mergedConfig.colors.border = args.borderColor;
  }
  if (args.fontSize !== undefined) {
    mergedConfig.typography = mergedConfig.typography || {};
    mergedConfig.typography.fontSize = args.fontSize;
  }
  if (args.fontWeight !== undefined) {
    mergedConfig.typography = mergedConfig.typography || {};
    mergedConfig.typography.fontWeight = args.fontWeight;
  }
  if (args.borderRadius !== undefined) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.border = mergedConfig.dimensions.border || {};
    mergedConfig.dimensions.border.radius = args.borderRadius;
  }
  if (args.paddingVertical !== undefined) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.padding = mergedConfig.dimensions.padding || {};
    mergedConfig.dimensions.padding.vertical = args.paddingVertical;
  }
  if (args.paddingHorizontal !== undefined) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.padding = mergedConfig.dimensions.padding || {};
    mergedConfig.dimensions.padding.horizontal = args.paddingHorizontal;
  }
  if (args.borderWidth !== undefined) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.border = mergedConfig.dimensions.border || {};
    mergedConfig.dimensions.border.width = args.borderWidth;
  }
  
  // Ширина и высота кнопки
  if (args.useAutoWidth === false && args.width !== undefined) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.width = args.width;
  } else if (args.useAutoWidth !== false) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.width = 'auto';
  }
  
  if (args.useAutoHeight === false && args.height !== undefined) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.height = args.height;
  } else if (args.useAutoHeight !== false) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.height = 'auto';
  }
  
  // Тень
  if (args.hasShadow === false) {
    mergedConfig.effects = mergedConfig.effects || {};
    mergedConfig.effects.shadow = 'none';
    mergedConfig.effects.hoverShadow = 'none';
  }
  
  // Конвертируем в CSS-переменные
  const cssVars = flattenConfig(mergedConfig);
  const cssVarsString = Object.entries(cssVars)
    .map(([key, value]) => `${key}: ${value};`)
    .join(' ');
  
  // Создаем обработчики событий
  const eventConfig = mergedConfig.events || jsonConfig.defaults.events || {};
  const customHandlers = {};
  
  // Формируем кастомные обработчики из args
  if (args.onClick && args.enableClickEvent !== false) {
    customHandlers.onClick = args.onClick;
  }
  if (args.onMouseEnter && args.enableHoverEvents !== false) {
    customHandlers.onMouseEnter = args.onMouseEnter;
  }
  if (args.onMouseLeave && args.enableHoverEvents !== false) {
    customHandlers.onMouseLeave = args.onMouseLeave;
  }
  if (args.onFocus && args.enableFocusEvents !== false) {
    customHandlers.onFocus = args.onFocus;
  }
  if (args.onBlur && args.enableFocusEvents !== false) {
    customHandlers.onBlur = args.onBlur;
  }
  if (args.onDoubleClick) {
    customHandlers.onDoubleClick = args.onDoubleClick;
  }
  
  // Создаем строку с event listeners для inline HTML
  const eventHandlers = [];
  if (customHandlers.onClick) {
    eventHandlers.push(`data-event-click="true"`);
  }
  if (customHandlers.onMouseEnter) {
    eventHandlers.push(`data-event-mouseenter="true"`);
  }
  if (customHandlers.onMouseLeave) {
    eventHandlers.push(`data-event-mouseleave="true"`);
  }
  if (customHandlers.onFocus) {
    eventHandlers.push(`data-event-focus="true"`);
  }
  if (customHandlers.onBlur) {
    eventHandlers.push(`data-event-blur="true"`);
  }
  if (customHandlers.onDoubleClick) {
    eventHandlers.push(`data-event-dblclick="true"`);
  }
  
  // Генерируем уникальный ID для кнопки
  const buttonId = `btn-${Math.random().toString(36).substr(2, 9)}`;
  
  // HTML кнопки
  const disabledAttr = args.disabled ? 'disabled' : '';
  const eventAttrs = eventHandlers.join(' ');
  
  const buttonHtml = `
    <button 
      id="${buttonId}"
      class="btn" 
      style="${cssVarsString}" 
      ${disabledAttr}
      ${eventAttrs}
    >
      ${args.label || 'Нажми меня'}
    </button>
    <script>
      (function() {
        const btn = document.getElementById('${buttonId}');
        if (!btn) return;
        
        // Привязываем обработчики событий
        ${Object.entries(customHandlers).map(([eventName, handler]) => {
          const domEvent = eventName.replace('on', '').toLowerCase();
          return `
        btn.addEventListener('${domEvent === 'doubleclick' ? 'dblclick' : domEvent}', function(e) {
          console.log('${eventConfig[eventName]?.logMessage || eventName}');
        });`;
        }).join('')}
      })();
    </script>
  `;
  
  // JSON превью
  if (args.showJsonPreview) {
    const currentJson = {
      variant: args.variant,
      size: args.size,
      preset: args.preset,
      customizations: {
        backgroundColor: args.backgroundColor,
        textColor: args.textColor,
        borderColor: args.borderColor,
        fontSize: args.fontSize,
        fontWeight: args.fontWeight,
        borderRadius: args.borderRadius,
        paddingVertical: args.paddingVertical,
        paddingHorizontal: args.paddingHorizontal,
        borderWidth: args.borderWidth,
        hasShadow: args.hasShadow
      },
      disabled: args.disabled
    };
    
    return `
      <div>
        ${buttonHtml}
        <div class="btn__json-preview">${JSON.stringify(currentJson, null, 2)}</div>
      </div>
    `;
  }
  
  return buttonHtml;
};

// === ОСНОВНЫЕ ИСТОРИИ ===

export const Playground = Template.bind({});
Playground.args = {
  label: 'Нажми меня',
  variant: 'primary',
  size: 'medium',
  preset: 'none',
  hasShadow: true,
  disabled: false,
  showJsonPreview: false,
  useAutoWidth: true,
  useAutoHeight: true,
  width: 200,
  height: 50,
  enableClickEvent: true,
  enableHoverEvents: true,
  enableFocusEvents: true
};
Playground.storyName = 'Playground (Песочница)';

// === ВАРИАНТЫ ===

export const AllVariants = () => {
  const variants = defaultConfig.variants;
  const buttons = Object.entries(variants).map(([key, variant]) => {
    const config = deepMerge(
      JSON.parse(JSON.stringify(defaultConfig.defaults)),
      variant
    );
    const cssVars = flattenConfig(config);
    const cssVarsString = Object.entries(cssVars)
      .map(([k, v]) => `${k}: ${v};`)
      .join(' ');
    
    return `
      <div style="margin: 15px; display: inline-block; text-align: center;">
        <button class="btn" style="${cssVarsString}">
          ${variant.name}
        </button>
        <div style="font-size: 11px; margin-top: 8px; color: #666; font-family: monospace;">
          ${key}
        </div>
      </div>
    `;
  }).join('');
  
  return `
    <div style="padding: 20px;">
      <h3 style="margin-bottom: 20px;">Все варианты из JSON</h3>
      ${buttons}
    </div>
  `;
};
AllVariants.storyName = 'Все варианты';

// === РАЗМЕРЫ ===

export const AllSizes = () => {
  const sizes = defaultConfig.sizes;
  const buttons = Object.entries(sizes).map(([key, size]) => {
    const config = deepMerge(
      JSON.parse(JSON.stringify(defaultConfig.defaults)),
      size
    );
    const cssVars = flattenConfig(config);
    const cssVarsString = Object.entries(cssVars)
      .map(([k, v]) => `${k}: ${v};`)
      .join(' ');
    
    return `
      <div style="margin: 15px; display: inline-block; text-align: center;">
        <button class="btn" style="${cssVarsString}">
          ${size.name}
        </button>
        <div style="font-size: 11px; margin-top: 8px; color: #666; font-family: monospace;">
          ${key}
        </div>
      </div>
    `;
  }).join('');
  
  return `
    <div style="padding: 20px;">
      <h3 style="margin-bottom: 20px;">Все размеры из JSON</h3>
      ${buttons}
    </div>
  `;
};
AllSizes.storyName = 'Все размеры';

// === ПРЕСЕТЫ ===

export const AllPresets = () => {
  const presets = defaultConfig.presets;
  const buttons = presets.map((preset) => {
    const config = deepMerge(
      JSON.parse(JSON.stringify(defaultConfig.defaults)),
      preset
    );
    const cssVars = flattenConfig(config);
    const cssVarsString = Object.entries(cssVars)
      .map(([k, v]) => `${k}: ${v};`)
      .join(' ');
    
    return `
      <div style="margin: 15px; display: inline-block; text-align: center;">
        <button class="btn" style="${cssVarsString}">
          ${preset.name}
        </button>
        <div style="font-size: 11px; margin-top: 8px; color: #666; font-family: monospace;">
          ${preset.name.toLowerCase().replace(/\s+/g, '-')}
        </div>
      </div>
    `;
  }).join('');
  
  return `
    <div style="padding: 20px;">
      <h3 style="margin-bottom: 20px;">Все пресеты из JSON</h3>
      ${buttons}
    </div>
  `;
};
AllPresets.storyName = 'Пресеты';

// === СОСТОЯНИЯ ===

export const States = () => {
  const cssVars = flattenConfig(defaultConfig.defaults);
  const cssVarsString = Object.entries(cssVars)
    .map(([k, v]) => `${k}: ${v};`)
    .join(' ');
  
  return `
    <div style="padding: 20px;">
      <h3 style="margin-bottom: 20px;">Состояния кнопки</h3>
      <div style="display: flex; gap: 15px; flex-wrap: wrap; align-items: center;">
        <div>
          <button class="btn" style="${cssVarsString}">
            Обычная
          </button>
          <div style="font-size: 11px; margin-top: 8px; color: #666;">default</div>
        </div>
        <div>
          <button class="btn" style="${cssVarsString}" onmouseover="this.style.backgroundColor='var(--btn-hover-bg)'">
            Hover (наведи)
          </button>
          <div style="font-size: 11px; margin-top: 8px; color: #666;">hover</div>
        </div>
        <div>
          <button class="btn" style="${cssVarsString}" disabled>
            Неактивная
          </button>
          <div style="font-size: 11px; margin-top: 8px; color: #666;">disabled</div>
        </div>
      </div>
    </div>
  `;
};
States.storyName = 'Состояния';

// === ЭКСПОРТ JSON ===

export const JSONExportView = () => {
  const configString = JSON.stringify(defaultConfig, null, 2);
  
  return `
    <div style="padding: 20px; max-width: 1200px;">
      <h3>Экспорт текущей конфигурации</h3>
      <p style="color: #666; margin-bottom: 20px;">
        Полная JSON-конфигурация компонента Button. Скопируйте и используйте в своих проектах.
      </p>
      
      <div style="position: relative;">
        <button 
          onclick="navigator.clipboard.writeText(document.getElementById('json-config').textContent); this.textContent='Скопировано!'; setTimeout(() => this.textContent='Копировать JSON', 2000)"
          style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;"
        >
          Копировать JSON
        </button>
        <pre id="json-config" style="background: #f5f5f5; padding: 20px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd;">${configString}</pre>
      </div>
      
      <div style="margin-top: 30px; padding: 15px; background: #E3F2FD; border-left: 4px solid #1E88E5; border-radius: 4px;">
        <strong>Как использовать:</strong>
        <ol style="margin: 10px 0 0 20px; line-height: 1.8;">
          <li>Скопируйте JSON выше</li>
          <li>Сохраните в файл <code>button.config.json</code></li>
          <li>Импортируйте в Storybook: <code>import config from './button.config.json'</code></li>
          <li>Настройте параметры под ваши нужды</li>
        </ol>
      </div>
    </div>
  `;
};
JSONExportView.storyName = 'Экспорт JSON';

// === КОД ДЛЯ КОПИРОВАНИЯ (вкладки HTML / CSS / JSON) ===

const escapeHtml = (s) => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const getButtonCssContent = () => {
  return `.btn {
  --btn-bg: #1E88E5;
  --btn-color: #FFFFFF;
  --btn-border-color: #0D47A1;
  --btn-border-width: 2px;
  --btn-border-style: solid;
  --btn-border-radius: 8px;
  --btn-font-size: 16px;
  --btn-font-weight: 600;
  --btn-font-family: Arial, sans-serif;
  --btn-letter-spacing: 0.5px;
  --btn-text-transform: none;
  --btn-padding-y: 12px;
  --btn-padding-x: 24px;
  --btn-width: auto;
  --btn-height: auto;
  --btn-min-width: 100px;
  --btn-min-height: 40px;
  --btn-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  --btn-hover-bg: #1565C0;
  --btn-hover-shadow: 0px 6px 10px rgba(0, 0, 0, 0.15);
  --btn-active-bg: #0D47A1;
  --btn-active-shadow: inset 0px 2px 4px rgba(0, 0, 0, 0.2);
  --btn-transition: all 0.3s ease;
  --btn-disabled-opacity: 0.6;
  --btn-disabled-cursor: not-allowed;
  background-color: var(--btn-bg);
  color: var(--btn-color);
  border: var(--btn-border-width) var(--btn-border-style) var(--btn-border-color);
  border-radius: var(--btn-border-radius);
  font-size: var(--btn-font-size);
  font-weight: var(--btn-font-weight);
  font-family: var(--btn-font-family);
  letter-spacing: var(--btn-letter-spacing);
  text-transform: var(--btn-text-transform);
  padding: var(--btn-padding-y) var(--btn-padding-x);
  width: var(--btn-width);
  height: var(--btn-height);
  min-width: var(--btn-min-width);
  min-height: var(--btn-min-height);
  box-shadow: var(--btn-shadow);
  transition: var(--btn-transition);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1.4;
  text-decoration: none;
  text-align: center;
  user-select: none;
}
.btn:hover {
  background-color: var(--btn-hover-bg);
  box-shadow: var(--btn-hover-shadow);
}
.btn:active {
  background-color: var(--btn-active-bg);
  box-shadow: var(--btn-active-shadow);
}
.btn:disabled,
.btn[disabled] {
  opacity: var(--btn-disabled-opacity);
  cursor: var(--btn-disabled-cursor);
  pointer-events: none;
}`;
};

export const CodeToCopy = () => {
  const htmlCode = `<!-- Подключите Button.css на странице (см. вкладку CSS), затем: -->
<button class="btn">Текст кнопки</button>

<!-- С кастомными цветами через CSS-переменные: -->
<button class="btn" style="--btn-bg: #43A047; --btn-color: #fff;">Успех</button>
<button class="btn" style="--btn-bg: #E53935; --btn-color: #fff;">Опасность</button>`;

  const cssCode = getButtonCssContent();
  const jsonCode = JSON.stringify(defaultConfig, null, 2);

  const htmlEscaped = escapeHtml(htmlCode);
  const cssEscaped = escapeHtml(cssCode);
  const jsonEscaped = escapeHtml(jsonCode);

  const containerId = 'code-copy-' + Math.random().toString(36).slice(2, 9);
  const tabHtmlId = containerId + '-html';
  const tabCssId = containerId + '-css';
  const tabJsonId = containerId + '-json';

  const defaultCssVars = flattenConfig(defaultConfig.defaults);
  const defaultCssString = Object.entries(defaultCssVars).map(([k, v]) => `${k}: ${v}`).join('; ');

  return `
    <div id="${containerId}" style="padding: 20px; max-width: 1200px;">
      <h3 style="margin-bottom: 8px;">Код для копирования</h3>
      <p style="color: #666; margin-bottom: 20px;">
        Выберите вкладку, посмотрите код и нажмите «Копировать», чтобы вставить его в свой проект.
      </p>

      <div style="display: flex; gap: 4px; margin-bottom: 16px; border-bottom: 1px solid #ddd;">
        <button type="button" data-tab="html" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-bottom: none; border-radius: 8px 8px 0 0; background: #1E88E5; color: white; font-weight: 600;">
          HTML
        </button>
        <button type="button" data-tab="css" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-bottom: none; border-radius: 8px 8px 0 0; background: #e0e0e0; color: #333;">
          CSS
        </button>
        <button type="button" data-tab="json" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-bottom: none; border-radius: 8px 8px 0 0; background: #e0e0e0; color: #333;">
          JSON
        </button>
      </div>

      <div id="${tabHtmlId}" class="code-tab-content" style="display: block;">
        <p style="color: #666; margin-bottom: 8px;">Так будет выглядеть кнопка по умолчанию и с кастомными цветами:</p>
        <div style="margin-bottom: 16px; display: flex; gap: 12px; flex-wrap: wrap;">
          <button class="btn" style="${defaultCssString}">Текст кнопки</button>
          <button class="btn" style="--btn-bg: #43A047; --btn-color: #fff;">Успех</button>
          <button class="btn" style="--btn-bg: #E53935; --btn-color: #fff;">Опасность</button>
        </div>
        <p style="color: #666; margin-bottom: 12px;">Вставьте этот HTML в разметку. Не забудьте подключить стили (вкладка CSS).</p>
        <button type="button" class="copy-btn" data-copy="html" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">
          Копировать HTML
        </button>
        <pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd; margin: 0; font-size: 13px; line-height: 1.5;"><code>${htmlEscaped}</code></pre>
      </div>

      <div id="${tabCssId}" class="code-tab-content" style="display: none;">
        <p style="color: #666; margin-bottom: 12px;">Сохраните в файл <code>Button.css</code> и подключите на странице: <code>&lt;link rel="stylesheet" href="Button.css"&gt;</code></p>
        <button type="button" class="copy-btn" data-copy="css" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">
          Копировать CSS
        </button>
        <pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd; margin: 0; font-size: 13px; line-height: 1.5;"><code>${cssEscaped}</code></pre>
      </div>

      <div id="${tabJsonId}" class="code-tab-content" style="display: none;">
        <p style="color: #666; margin-bottom: 12px;">Полная JSON-конфигурация для использования в Storybook или своих скриптах.</p>
        <button type="button" class="copy-btn" data-copy="json" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">
          Копировать JSON
        </button>
        <pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd; margin: 0; font-size: 13px; line-height: 1.5;"><code>${jsonEscaped}</code></pre>
      </div>

      <script>
        (function() {
          var container = document.getElementById('${containerId}');
          if (!container) return;
          var codes = {
            html: ${JSON.stringify(htmlCode)},
            css: ${JSON.stringify(cssCode)},
            json: ${JSON.stringify(jsonCode)}
          };
          container.querySelectorAll('[data-tab]').forEach(function(btn) {
            btn.addEventListener('click', function() {
              var tab = this.getAttribute('data-tab');
              container.querySelectorAll('[data-tab]').forEach(function(b) {
                b.style.background = b.getAttribute('data-tab') === tab ? '#1E88E5' : '#e0e0e0';
                b.style.color = b.getAttribute('data-tab') === tab ? 'white' : '#333';
              });
              document.getElementById('${tabHtmlId}').style.display = tab === 'html' ? 'block' : 'none';
              document.getElementById('${tabCssId}').style.display = tab === 'css' ? 'block' : 'none';
              document.getElementById('${tabJsonId}').style.display = tab === 'json' ? 'block' : 'none';
            });
          });
          container.querySelectorAll('.copy-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
              var key = this.getAttribute('data-copy');
              var text = codes[key];
              if (typeof navigator.clipboard !== 'undefined' && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function() {
                  var label = btn.textContent;
                  btn.textContent = 'Скопировано!';
                  setTimeout(function() { btn.textContent = label; }, 2000);
                });
              } else {
                btn.textContent = 'Скопировано!';
                setTimeout(function() { btn.textContent = 'Копировать ' + key.toUpperCase(); }, 2000);
              }
            });
          });
        })();
      </script>
    </div>
  `;
};
CodeToCopy.storyName = 'Код для копирования';

// === МАТРИЦА ВАРИАНТОВ × РАЗМЕРОВ ===

export const VariantSizeMatrix = () => {
  const variants = Object.keys(defaultConfig.variants);
  const sizes = Object.keys(defaultConfig.sizes);
  
  let html = `
    <div style="padding: 20px;">
      <h3 style="margin-bottom: 20px;">Матрица: Варианты x Размеры</h3>
      <table style="border-collapse: collapse; width: 100%; background: white;">
        <thead>
          <tr style="background: #f5f5f5;">
            <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Вариант \\ Размер</th>
  `;
  
  sizes.forEach(size => {
    html += `<th style="padding: 12px; border: 1px solid #ddd;">${defaultConfig.sizes[size].name}</th>`;
  });
  
  html += `</tr></thead><tbody>`;
  
  variants.forEach(variant => {
    html += `<tr><td style="padding: 12px; border: 1px solid #ddd; font-weight: 600;">${defaultConfig.variants[variant].name}</td>`;
    
    sizes.forEach(size => {
      const config = deepMerge(
        JSON.parse(JSON.stringify(defaultConfig.defaults)),
        defaultConfig.variants[variant],
        defaultConfig.sizes[size]
      );
      const cssVars = flattenConfig(config);
      const cssVarsString = Object.entries(cssVars)
        .map(([k, v]) => `${k}: ${v};`)
        .join(' ');
      
      html += `
        <td style="padding: 12px; border: 1px solid #ddd; text-align: center;">
          <button class="btn" style="${cssVarsString}">Кнопка</button>
        </td>
      `;
    });
    
    html += `</tr>`;
  });
  
  html += `</tbody></table></div>`;
  
  return html;
};
VariantSizeMatrix.storyName = 'Матрица комбинаций';

// === КАСТОМНЫЕ РАЗМЕРЫ ===

export const CustomSizes = () => {
  const baseConfig = defaultConfig.defaults;
  const sizes = [
    { width: 'auto', height: 'auto', label: 'Auto x Auto' },
    { width: 150, height: 50, label: '150 x 50' },
    { width: 200, height: 60, label: '200 x 60' },
    { width: 300, height: 80, label: '300 x 80' },
    { width: 400, height: 100, label: '400 x 100' },
  ];
  
  const buttons = sizes.map(({ width, height, label }) => {
    const config = JSON.parse(JSON.stringify(baseConfig));
    config.dimensions.width = width;
    config.dimensions.height = height;
    
    const cssVars = flattenConfig(config);
    const cssVarsString = Object.entries(cssVars)
      .map(([k, v]) => `${k}: ${v};`)
      .join(' ');
    
    return `
      <div style="margin: 15px; display: inline-block; text-align: center;">
        <button class="btn" style="${cssVarsString}">
          ${label}
        </button>
        <div style="font-size: 11px; margin-top: 8px; color: #666; font-family: monospace;">
          ${width} x ${height}
        </div>
      </div>
    `;
  }).join('');
  
  return `
    <div style="padding: 20px;">
      <h3 style="margin-bottom: 20px;">Кастомные размеры кнопок</h3>
      <p style="color: #666; margin-bottom: 15px;">
        Примеры кнопок с различными фиксированными размерами (ширина x высота)
      </p>
      ${buttons}
    </div>
  `;
};
CustomSizes.storyName = 'Кастомные размеры';

// === ДЕМОНСТРАЦИЯ СОБЫТИЙ ===

export const EventsDemo = () => {
  const cssVars = flattenConfig(defaultConfig.defaults);
  const cssVarsString = Object.entries(cssVars)
    .map(([k, v]) => `${k}: ${v};`)
    .join(' ');
  
  return `
    <div style="padding: 20px;">
      <h3 style="margin-bottom: 20px;">Демонстрация событий</h3>
      <p style="color: #666; margin-bottom: 15px;">
        Взаимодействуйте с кнопками и следите за событиями в панели Actions или в консоли браузера
      </p>
      
      <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-bottom: 20px;">
        <button 
          id="btn-click-demo" 
          class="btn" 
          style="${cssVarsString}"
          onclick="logEvent('onClick', 'Button clicked!')"
        >
          Нажми меня (Click)
        </button>
        
        <button 
          id="btn-hover-demo" 
          class="btn" 
          style="${cssVarsString}"
          onmouseenter="logEvent('onMouseEnter', 'Mouse entered!')"
          onmouseleave="logEvent('onMouseLeave', 'Mouse left!')"
        >
          Наведи мышь (Hover)
        </button>
        
        <button 
          id="btn-focus-demo" 
          class="btn" 
          style="${cssVarsString}"
          onfocus="logEvent('onFocus', 'Button focused!')"
          onblur="logEvent('onBlur', 'Button blurred!')"
        >
          Фокус (Tab)
        </button>
        
        <button 
          id="btn-dblclick-demo" 
          class="btn" 
          style="${cssVarsString}"
          ondblclick="logEvent('onDoubleClick', 'Button double clicked!')"
        >
          Двойной клик
        </button>
      </div>
      
      <div style="margin-top: 20px; padding: 15px; background: #f5f5f5; border-radius: 8px; border: 1px solid #ddd;">
        <h4 style="margin: 0 0 10px 0;">Лог событий:</h4>
        <div id="event-log" style="font-family: monospace; font-size: 12px; max-height: 200px; overflow-y: auto;">
          <div style="color: #999;">Ожидание событий...</div>
        </div>
        <button 
          onclick="document.getElementById('event-log').innerHTML = '<div style=\\'color: #999;\\'>Ожидание событий...</div>'"
          style="margin-top: 10px; padding: 5px 10px; cursor: pointer; background: #fff; border: 1px solid #ddd; border-radius: 4px;"
        >
          Очистить лог
        </button>
      </div>
      
      <script>
        let eventCounter = 0;
        
        function logEvent(eventName, message) {
          eventCounter++;
          const logDiv = document.getElementById('event-log');
          const timestamp = new Date().toLocaleTimeString();
          const eventHtml = \`
            <div style="padding: 5px; margin: 2px 0; background: white; border-left: 3px solid #1E88E5; border-radius: 2px;">
              <strong style="color: #1E88E5;">#\${eventCounter}</strong> 
              <span style="color: #666;">[\${timestamp}]</span> 
              <strong>\${eventName}:</strong> 
              <span style="color: #43A047;">\${message}</span>
            </div>
          \`;
          
          if (logDiv.querySelector('div').textContent === 'Ожидание событий...') {
            logDiv.innerHTML = eventHtml;
          } else {
            logDiv.innerHTML = eventHtml + logDiv.innerHTML;
          }
          
          // Ограничиваем количество записей
          const entries = logDiv.querySelectorAll('div');
          if (entries.length > 20) {
            entries[entries.length - 1].remove();
          }
          
          // Автоскролл
          logDiv.scrollTop = 0;
        }
      </script>
      
      <div style="margin-top: 30px; padding: 15px; background: #E3F2FD; border-left: 4px solid #1E88E5; border-radius: 4px;">
        <strong>Типы событий:</strong>
        <ul style="margin: 10px 0 0 20px; line-height: 1.8;">
          <li><strong>onClick</strong> - Клик по кнопке</li>
          <li><strong>onMouseEnter / onMouseLeave</strong> - Наведение и уход курсора мыши</li>
          <li><strong>onFocus / onBlur</strong> - Получение и потеря фокуса (Tab)</li>
          <li><strong>onDoubleClick</strong> - Двойной клик</li>
        </ul>
      </div>
    </div>
  `;
};
EventsDemo.storyName = 'События (Events)';

// === ИНТЕРАКТИВНЫЕ СОБЫТИЯ ===

export const InteractiveEvents = Template.bind({});
InteractiveEvents.args = {
  label: 'Кликни меня',
  variant: 'primary',
  size: 'medium',
  showJsonPreview: false,
  enableClickEvent: true,
  enableHoverEvents: true,
  enableFocusEvents: true
};
InteractiveEvents.storyName = 'Интерактивные события';
InteractiveEvents.parameters = {
  docs: {
    description: {
      story: 'Используйте Controls для включения/отключения событий. Смотрите панель Actions для отслеживания событий.'
    }
  }
};
