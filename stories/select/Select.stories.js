import './Select.css';
import defaultConfig from './select.config.json';
import { action } from '@storybook/addon-actions';

/**
 * Преобразование JSON-конфигурации Select в CSS-переменные
 */
const flattenConfig = (config) => {
  const result = {};
  
  // Цвета
  if (config.colors?.background) result['--select-bg'] = config.colors.background;
  if (config.colors?.text) result['--select-color'] = config.colors.text;
  if (config.colors?.border) result['--select-border-color'] = config.colors.border;
  if (config.colors?.focusBorder) result['--select-focus-border'] = config.colors.focusBorder;
  if (config.colors?.placeholder) result['--select-placeholder-color'] = config.colors.placeholder;
  if (config.colors?.optionHoverBg) result['--select-option-hover-bg'] = config.colors.optionHoverBg;
  if (config.colors?.optionSelectedBg) result['--select-option-selected-bg'] = config.colors.optionSelectedBg;
  if (config.colors?.arrow) result['--select-arrow-color'] = config.colors.arrow;
  
  // Типографика
  if (config.typography?.fontSize !== undefined) {
    result['--select-font-size'] = typeof config.typography.fontSize === 'number'
      ? config.typography.fontSize + 'px'
      : config.typography.fontSize;
  }
  if (config.typography?.fontWeight !== undefined) result['--select-font-weight'] = config.typography.fontWeight;
  if (config.typography?.fontFamily) result['--select-font-family'] = config.typography.fontFamily;
  if (config.typography?.letterSpacing !== undefined) {
    result['--select-letter-spacing'] = typeof config.typography.letterSpacing === 'number'
      ? config.typography.letterSpacing + 'px'
      : config.typography.letterSpacing;
  }
  
  // Размеры
  if (config.dimensions?.width !== undefined) {
    result['--select-width'] = typeof config.dimensions.width === 'number'
      ? config.dimensions.width + 'px'
      : config.dimensions.width;
  }
  if (config.dimensions?.minHeight !== undefined) {
    result['--select-min-height'] = typeof config.dimensions.minHeight === 'number'
      ? config.dimensions.minHeight + 'px'
      : config.dimensions.minHeight;
  }
  if (config.dimensions?.minWidth !== undefined) {
    result['--select-min-width'] = typeof config.dimensions.minWidth === 'number'
      ? config.dimensions.minWidth + 'px'
      : config.dimensions.minWidth;
  }
  if (config.dimensions?.maxWidth !== undefined) {
    result['--select-max-width'] = typeof config.dimensions.maxWidth === 'number'
      ? config.dimensions.maxWidth + 'px'
      : config.dimensions.maxWidth;
  }
  if (config.dimensions?.padding?.vertical !== undefined) {
    result['--select-padding-y'] = typeof config.dimensions.padding.vertical === 'number'
      ? config.dimensions.padding.vertical + 'px'
      : config.dimensions.padding.vertical;
  }
  if (config.dimensions?.padding?.horizontal !== undefined) {
    result['--select-padding-x'] = typeof config.dimensions.padding.horizontal === 'number'
      ? config.dimensions.padding.horizontal + 'px'
      : config.dimensions.padding.horizontal;
  }
  if (config.dimensions?.border?.width !== undefined) {
    result['--select-border-width'] = typeof config.dimensions.border.width === 'number'
      ? config.dimensions.border.width + 'px'
      : config.dimensions.border.width;
  }
  if (config.dimensions?.border?.radius !== undefined) {
    result['--select-border-radius'] = typeof config.dimensions.border.radius === 'number'
      ? config.dimensions.border.radius + 'px'
      : config.dimensions.border.radius;
  }
  if (config.dimensions?.border?.style) result['--select-border-style'] = config.dimensions.border.style;
  if (config.dimensions?.dropdownMaxHeight !== undefined) {
    result['--select-dropdown-max-height'] = typeof config.dimensions.dropdownMaxHeight === 'number'
      ? config.dimensions.dropdownMaxHeight + 'px'
      : config.dimensions.dropdownMaxHeight;
  }
  if (config.dimensions?.optionPadding?.vertical !== undefined) {
    result['--select-option-padding-y'] = typeof config.dimensions.optionPadding.vertical === 'number'
      ? config.dimensions.optionPadding.vertical + 'px'
      : config.dimensions.optionPadding.vertical;
  }
  if (config.dimensions?.optionPadding?.horizontal !== undefined) {
    result['--select-option-padding-x'] = typeof config.dimensions.optionPadding.horizontal === 'number'
      ? config.dimensions.optionPadding.horizontal + 'px'
      : config.dimensions.optionPadding.horizontal;
  }
  
  // Стрелка
  if (config.arrow?.size !== undefined) {
    result['--select-arrow-size'] = typeof config.arrow.size === 'number'
      ? config.arrow.size + 'px'
      : config.arrow.size;
  }
  
  // Эффекты
  if (config.effects?.shadow) result['--select-shadow'] = config.effects.shadow;
  if (config.effects?.focusShadow) result['--select-focus-shadow'] = config.effects.focusShadow;
  if (config.effects?.transition) result['--select-transition'] = config.effects.transition;
  if (config.effects?.dropdownShadow) result['--select-dropdown-shadow'] = config.effects.dropdownShadow;
  
  // Состояния
  if (config.states?.disabled?.opacity !== undefined) result['--select-disabled-opacity'] = config.states.disabled.opacity;
  if (config.states?.disabled?.cursor) result['--select-disabled-cursor'] = config.states.disabled.cursor;
  if (config.states?.error?.borderColor) result['--select-error-border'] = config.states.error.borderColor;
  
  return result;
};

/**
 * Глубокое слияние объектов конфигурации
 */
const deepMerge = (target, ...sources) => {
  if (!sources.length) return target;
  const source = sources.shift();
  
  if (source && typeof source === 'object' && !Array.isArray(source)) {
    for (const key in source) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        if (!target[key]) target[key] = {};
        deepMerge(target[key], source[key]);
      } else {
        target[key] = source[key];
      }
    }
  }
  return deepMerge(target, ...sources);
};

const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Template для рендеринга Select
 */
const Template = (args, context) => {
  const container = document.createElement('div');
  
  // Получаем конфиг из parameters
  const baseConfig = context?.parameters?.jsonConfig || defaultConfig;
  const defaults = JSON.parse(JSON.stringify(baseConfig.defaults));
  
  // Собираем конфигурацию с учетом variant, size, preset
  let mergedConfig = { ...defaults };
  
  if (args.variant && baseConfig.variants?.[args.variant]) {
    mergedConfig = deepMerge(mergedConfig, baseConfig.variants[args.variant]);
  }
  
  if (args.size && baseConfig.sizes?.[args.size]) {
    mergedConfig = deepMerge(mergedConfig, baseConfig.sizes[args.size]);
  }
  
  if (args.preset && args.preset !== 'none') {
    const preset = baseConfig.presets?.find(p => p.name.toLowerCase().replace(/\s+/g, '-') === args.preset);
    if (preset) {
      mergedConfig = deepMerge(mergedConfig, preset);
    }
  }
  
  // Применяем переопределения из args
  if (args.mode !== undefined) mergedConfig.mode = args.mode;
  if (args.placeholder !== undefined) mergedConfig.placeholder = args.placeholder;
  if (args.selectedValue !== undefined) mergedConfig.selectedValue = args.selectedValue;
  
  // Цвета
  if (args.backgroundColor !== undefined) {
    if (!mergedConfig.colors) mergedConfig.colors = {};
    mergedConfig.colors.background = args.backgroundColor;
  }
  if (args.textColor !== undefined) {
    if (!mergedConfig.colors) mergedConfig.colors = {};
    mergedConfig.colors.text = args.textColor;
  }
  if (args.borderColor !== undefined) {
    if (!mergedConfig.colors) mergedConfig.colors = {};
    mergedConfig.colors.border = args.borderColor;
  }
  if (args.focusBorderColor !== undefined) {
    if (!mergedConfig.colors) mergedConfig.colors = {};
    mergedConfig.colors.focusBorder = args.focusBorderColor;
  }
  if (args.arrowColor !== undefined) {
    if (!mergedConfig.colors) mergedConfig.colors = {};
    mergedConfig.colors.arrow = args.arrowColor;
  }
  
  // Типографика
  if (args.fontSize !== undefined) {
    if (!mergedConfig.typography) mergedConfig.typography = {};
    mergedConfig.typography.fontSize = args.fontSize;
  }
  if (args.fontWeight !== undefined) {
    if (!mergedConfig.typography) mergedConfig.typography = {};
    mergedConfig.typography.fontWeight = args.fontWeight;
  }
  
  // Размеры
  if (args.width !== undefined) {
    if (!mergedConfig.dimensions) mergedConfig.dimensions = {};
    mergedConfig.dimensions.width = args.width;
  }
  if (args.minHeight !== undefined) {
    if (!mergedConfig.dimensions) mergedConfig.dimensions = {};
    mergedConfig.dimensions.minHeight = args.minHeight;
  }
  if (args.borderRadius !== undefined) {
    if (!mergedConfig.dimensions) mergedConfig.dimensions = {};
    if (!mergedConfig.dimensions.border) mergedConfig.dimensions.border = {};
    mergedConfig.dimensions.border.radius = args.borderRadius;
  }
  
  // Стрелка
  if (args.showArrow !== undefined) {
    if (!mergedConfig.arrow) mergedConfig.arrow = {};
    mergedConfig.arrow.show = args.showArrow;
  }
  if (args.arrowSize !== undefined) {
    if (!mergedConfig.arrow) mergedConfig.arrow = {};
    mergedConfig.arrow.size = args.arrowSize;
  }
  
  // Опции
  let options = mergedConfig.options || [];
  if (args.options && args.options.length > 0) {
    options = args.options;
  } else if (args.optionCount && args.optionCount > 0) {
    options = Array.from({ length: args.optionCount }, (_, i) => ({
      value: `opt${i + 1}`,
      label: `Вариант ${i + 1}`
    }));
  }
  
  const mode = mergedConfig.mode || 'native';
  const placeholder = mergedConfig.placeholder || 'Выберите опцию';
  const selectedValue = mergedConfig.selectedValue || '';
  const disabled = args.disabled || false;
  const error = args.error || false;
  const showArrow = mergedConfig.arrow?.show !== false;
  
  // Получаем CSS-переменные
  const cssVars = flattenConfig(mergedConfig);
  const cssVarsString = Object.entries(cssVars).map(([key, value]) => `${key}: ${value}`).join('; ');
  
  // Actions для событий
  const onChange = action('onChange');
  const onFocus = action('onFocus');
  const onBlur = action('onBlur');
  
  // Генерируем HTML в зависимости от режима
  if (mode === 'native') {
    // Нативный режим
    const errorClass = error ? 'select-native--error' : '';
    const disabledAttr = disabled ? 'disabled' : '';
    
    const selectId = `select-${Math.random().toString(36).substr(2, 9)}`;
    
    container.innerHTML = `
      <div class="select-wrap select-native-wrap" style="${cssVarsString}">
        <select 
          id="${selectId}"
          class="select-native ${errorClass}" 
          ${disabledAttr}
        >
          <option value="" disabled ${selectedValue === '' ? 'selected' : ''}>${escapeHtml(placeholder)}</option>
          ${options.map(opt => `
            <option value="${escapeHtml(opt.value)}" ${opt.value === selectedValue ? 'selected' : ''}>
              ${escapeHtml(opt.label)}
            </option>
          `).join('')}
        </select>
        ${showArrow ? '<span class="select-native-arrow">▼</span>' : ''}
      </div>
    `;
    
    const selectElement = container.querySelector(`#${selectId}`);
    
    selectElement.addEventListener('change', (e) => {
      onChange({ value: e.target.value, label: e.target.options[e.target.selectedIndex].text });
    });
    
    selectElement.addEventListener('focus', (e) => {
      onFocus(e);
    });
    
    selectElement.addEventListener('blur', (e) => {
      onBlur(e);
    });
    
  } else {
    // Кастомный режим
    const errorClass = error ? 'select-custom--error' : '';
    const disabledClass = disabled ? 'select--disabled' : '';
    const disabledAttr = disabled ? 'disabled' : '';
    
    const selectedOption = options.find(opt => opt.value === selectedValue);
    const selectedLabel = selectedOption ? selectedOption.label : '';
    const displayValue = selectedLabel || placeholder;
    const isPlaceholder = !selectedLabel;
    
    const selectId = `select-${Math.random().toString(36).substr(2, 9)}`;
    
    container.innerHTML = `
      <div class="select-wrap select-custom ${errorClass} ${disabledClass}" style="${cssVarsString}" id="${selectId}">
        <button 
          class="select-custom__trigger" 
          type="button" 
          ${disabledAttr}
        >
          <span class="select-custom__value ${isPlaceholder ? 'select-custom__value--placeholder' : ''}">
            ${escapeHtml(displayValue)}
          </span>
          ${showArrow ? '<span class="select-custom__arrow">▼</span>' : ''}
        </button>
        
        <div class="select-custom__dropdown">
          ${options.map(opt => `
            <div 
              class="select-custom__option ${opt.value === selectedValue ? 'select-custom__option--selected' : ''}" 
              data-value="${escapeHtml(opt.value)}"
            >
              ${escapeHtml(opt.label)}
            </div>
          `).join('')}
        </div>
      </div>
    `;
    
    if (!disabled) {
      setTimeout(() => {
        const wrapper = container.querySelector(`#${selectId}`);
        if (!wrapper) return;
        
        const trigger = wrapper.querySelector('.select-custom__trigger');
        const dropdown = wrapper.querySelector('.select-custom__dropdown');
        const valueSpan = wrapper.querySelector('.select-custom__value');
        
        // Открытие/закрытие dropdown
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          const isOpen = wrapper.classList.contains('select-custom--open');
          
          if (!isOpen) {
            wrapper.classList.add('select-custom--open');
            dropdown.classList.add('select-custom__dropdown--open');
            onFocus(e);
          } else {
            wrapper.classList.remove('select-custom--open');
            dropdown.classList.remove('select-custom__dropdown--open');
          }
        });
        
        // Выбор опции
        const optionElements = dropdown.querySelectorAll('.select-custom__option');
        optionElements.forEach(option => {
          option.addEventListener('click', (e) => {
            e.stopPropagation();
            const value = option.dataset.value;
            const label = option.textContent.trim();
            
            // Обновить выбранное значение
            valueSpan.textContent = label;
            valueSpan.classList.remove('select-custom__value--placeholder');
            
            // Обновить класс selected
            optionElements.forEach(opt => opt.classList.remove('select-custom__option--selected'));
            option.classList.add('select-custom__option--selected');
            
            // Закрыть dropdown
            wrapper.classList.remove('select-custom--open');
            dropdown.classList.remove('select-custom__dropdown--open');
            
            // Вызвать onChange
            onChange({ value, label });
          });
        });
        
        // Закрытие при клике вне
        const closeDropdown = () => {
          wrapper.classList.remove('select-custom--open');
          dropdown.classList.remove('select-custom__dropdown--open');
        };
        
        document.addEventListener('click', closeDropdown);
        
        // Очистка при удалении элемента
        const observer = new MutationObserver((mutations) => {
          mutations.forEach((mutation) => {
            mutation.removedNodes.forEach((node) => {
              if (node === wrapper || node.contains?.(wrapper)) {
                document.removeEventListener('click', closeDropdown);
                observer.disconnect();
              }
            });
          });
        });
        
        if (wrapper.parentNode) {
          observer.observe(wrapper.parentNode, { childList: true, subtree: true });
        }
      }, 0);
    }
  }
  
  // Отладка: показать JSON
  if (args.showJsonPreview) {
    const pre = document.createElement('pre');
    pre.style.cssText = 'margin-top: 16px; padding: 12px; background: #f5f5f5; border-radius: 4px; font-size: 12px; overflow: auto;';
    pre.textContent = JSON.stringify(mergedConfig, null, 2);
    container.appendChild(pre);
  }
  
  return container;
};

export default {
  title: 'UI/Select с JSON-конфигурацией',
  parameters: {
    jsonConfig: defaultConfig,
    docs: {
      description: {
        component: 'Выпадающий список с двумя режимами работы: нативный (стандартный <select>) и кастомный (полностью настраиваемый dropdown). Все параметры задаются через JSON-конфигурацию.'
      }
    }
  },
  args: {
    mode: 'native'
  },
  argTypes: {
    // Основные
    mode: {
      control: { type: 'radio' },
      options: ['native', 'custom'],
      description: 'Режим работы: native (стандартный) или custom (кастомный)',
      table: { category: 'Основные' }
    },
    placeholder: {
      control: 'text',
      description: 'Текст-заглушка',
      table: { category: 'Основные' }
    },
    selectedValue: {
      control: 'text',
      description: 'Выбранное значение (value опции)',
      table: { category: 'Основные' }
    },
    
    // Опции
    optionCount: {
      control: { type: 'number', min: 1, max: 30, step: 1 },
      description: 'Количество опций (генерируются автоматически)',
      table: { category: 'Опции' }
    },
    options: {
      control: 'object',
      description: 'Массив опций [{ value, label }, ...]',
      table: { category: 'Опции' }
    },
    
    // Стили
    variant: {
      control: 'select',
      options: Object.keys(defaultConfig.variants),
      description: 'Вариант стилизации',
      table: { category: 'Стили' }
    },
    size: {
      control: 'radio',
      options: Object.keys(defaultConfig.sizes),
      description: 'Размер компонента',
      table: { category: 'Размеры' }
    },
    preset: {
      control: 'select',
      options: ['none', ...defaultConfig.presets.map(p => p.name.toLowerCase().replace(/\s+/g, '-'))],
      description: 'Пресет (готовый модификатор)',
      table: { category: 'Пресеты' }
    },
    
    // Цвета
    backgroundColor: {
      control: 'color',
      description: 'Цвет фона',
      table: { category: 'Цвета' }
    },
    textColor: {
      control: 'color',
      description: 'Цвет текста',
      table: { category: 'Цвета' }
    },
    borderColor: {
      control: 'color',
      description: 'Цвет границы',
      table: { category: 'Цвета' }
    },
    focusBorderColor: {
      control: 'color',
      description: 'Цвет границы при фокусе',
      table: { category: 'Цвета' }
    },
    arrowColor: {
      control: 'color',
      description: 'Цвет стрелки',
      table: { category: 'Цвета' }
    },
    
    // Типографика
    fontSize: {
      control: { type: 'number', min: 12, max: 24, step: 1 },
      description: 'Размер шрифта (px)',
      table: { category: 'Типографика' }
    },
    fontWeight: {
      control: { type: 'number', min: 100, max: 900, step: 100 },
      description: 'Жирность шрифта',
      table: { category: 'Типографика' }
    },
    
    // Размеры компонента
    width: {
      control: 'text',
      description: 'Ширина (px или %)',
      table: { category: 'Размеры компонента' }
    },
    minHeight: {
      control: { type: 'number', min: 30, max: 80, step: 2 },
      description: 'Минимальная высота (px)',
      table: { category: 'Размеры компонента' }
    },
    borderRadius: {
      control: { type: 'number', min: 0, max: 40, step: 2 },
      description: 'Скругление углов (px)',
      table: { category: 'Размеры компонента' }
    },
    
    // Стрелка
    showArrow: {
      control: 'boolean',
      description: 'Показывать стрелку',
      table: { category: 'Стрелка' }
    },
    arrowSize: {
      control: { type: 'number', min: 8, max: 20, step: 1 },
      description: 'Размер стрелки (px)',
      table: { category: 'Стрелка' }
    },
    
    // Состояния
    disabled: {
      control: 'boolean',
      description: 'Отключено',
      table: { category: 'Состояния' }
    },
    error: {
      control: 'boolean',
      description: 'Состояние ошибки',
      table: { category: 'Состояния' }
    },
    
    // Отладка
    showJsonPreview: {
      control: 'boolean',
      description: 'Показать JSON конфигурацию',
      table: { category: 'Отладка' }
    }
  }
};

// Story: Playground
export const Playground = Template.bind({});
Playground.args = {
  optionCount: 5,
  mode: 'native'
};

// Story: Все варианты
export const AllVariants = () => {
  const container = document.createElement('div');
  container.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; padding: 20px;';
  
  Object.keys(defaultConfig.variants).forEach(variantKey => {
    const variant = defaultConfig.variants[variantKey];
    const card = document.createElement('div');
    card.style.cssText = 'padding: 16px; border: 1px solid #e0e0e0; border-radius: 8px;';
    
    const title = document.createElement('h3');
    title.textContent = variant.name;
    title.style.cssText = 'margin: 0 0 12px 0; font-size: 16px; font-weight: 600;';
    card.appendChild(title);
    
    const selectContainer = Template({ variant: variantKey, optionCount: 3 }, { parameters: { jsonConfig: defaultConfig } });
    card.appendChild(selectContainer);
    
    container.appendChild(card);
  });
  
  return container;
};

// Story: Все размеры
export const AllSizes = () => {
  const container = document.createElement('div');
  container.style.cssText = 'display: flex; flex-direction: column; gap: 24px; padding: 20px;';
  
  Object.keys(defaultConfig.sizes).forEach(sizeKey => {
    const size = defaultConfig.sizes[sizeKey];
    const card = document.createElement('div');
    card.style.cssText = 'padding: 16px; border: 1px solid #e0e0e0; border-radius: 8px;';
    
    const title = document.createElement('h3');
    title.textContent = size.name;
    title.style.cssText = 'margin: 0 0 12px 0; font-size: 16px; font-weight: 600;';
    card.appendChild(title);
    
    const selectContainer = Template({ size: sizeKey, optionCount: 3 }, { parameters: { jsonConfig: defaultConfig } });
    card.appendChild(selectContainer);
    
    container.appendChild(card);
  });
  
  return container;
};

// Story: Пресеты
export const Presets = () => {
  const container = document.createElement('div');
  container.style.cssText = 'display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; padding: 20px;';
  
  defaultConfig.presets.forEach(preset => {
    const presetKey = preset.name.toLowerCase().replace(/\s+/g, '-');
    const card = document.createElement('div');
    card.style.cssText = 'padding: 16px; border: 1px solid #e0e0e0; border-radius: 8px;';
    
    const title = document.createElement('h3');
    title.textContent = preset.name;
    title.style.cssText = 'margin: 0 0 12px 0; font-size: 16px; font-weight: 600;';
    card.appendChild(title);
    
    const selectContainer = Template({ preset: presetKey, optionCount: 3 }, { parameters: { jsonConfig: defaultConfig } });
    card.appendChild(selectContainer);
    
    container.appendChild(card);
  });
  
  return container;
};

// Story: Сравнение режимов
export const ModeComparison = () => {
  const container = document.createElement('div');
  container.style.cssText = 'padding: 20px;';
  
  const title = document.createElement('h2');
  title.textContent = 'Сравнение режимов';
  title.style.cssText = 'margin: 0 0 24px 0; font-size: 20px; font-weight: 600;';
  container.appendChild(title);
  
  const grid = document.createElement('div');
  grid.style.cssText = 'display: grid; grid-template-columns: 1fr 1fr; gap: 32px;';
  
  // Native
  const nativeCard = document.createElement('div');
  nativeCard.style.cssText = 'padding: 20px; border: 2px solid #1E88E5; border-radius: 8px;';
  const nativeTitle = document.createElement('h3');
  nativeTitle.textContent = 'Native (Нативный)';
  nativeTitle.style.cssText = 'margin: 0 0 16px 0; font-size: 18px; color: #1E88E5;';
  nativeCard.appendChild(nativeTitle);
  const nativeSelect = Template({ mode: 'native', optionCount: 5 }, { parameters: { jsonConfig: defaultConfig } });
  nativeCard.appendChild(nativeSelect);
  grid.appendChild(nativeCard);
  
  // Custom
  const customCard = document.createElement('div');
  customCard.style.cssText = 'padding: 20px; border: 2px solid #43A047; border-radius: 8px;';
  const customTitle = document.createElement('h3');
  customTitle.textContent = 'Custom (Кастомный)';
  customTitle.style.cssText = 'margin: 0 0 16px 0; font-size: 18px; color: #43A047;';
  customCard.appendChild(customTitle);
  const customSelect = Template({ mode: 'custom', optionCount: 5 }, { parameters: { jsonConfig: defaultConfig } });
  customCard.appendChild(customSelect);
  grid.appendChild(customCard);
  
  container.appendChild(grid);
  return container;
};

// Story: Состояния
export const States = () => {
  const container = document.createElement('div');
  container.style.cssText = 'display: flex; flex-direction: column; gap: 24px; padding: 20px;';
  
  const states = [
    { name: 'Default', args: { optionCount: 3 } },
    { name: 'Selected', args: { optionCount: 3, selectedValue: 'opt2' } },
    { name: 'Disabled', args: { optionCount: 3, disabled: true } },
    { name: 'Error', args: { optionCount: 3, error: true } },
  ];
  
  states.forEach(state => {
    const card = document.createElement('div');
    card.style.cssText = 'padding: 16px; border: 1px solid #e0e0e0; border-radius: 8px;';
    
    const title = document.createElement('h3');
    title.textContent = state.name;
    title.style.cssText = 'margin: 0 0 12px 0; font-size: 16px; font-weight: 600;';
    card.appendChild(title);
    
    const selectContainer = Template(state.args, { parameters: { jsonConfig: defaultConfig } });
    card.appendChild(selectContainer);
    
    container.appendChild(card);
  });
  
  return container;
};

// Story: Длинные списки
export const LongLists = () => {
  const container = document.createElement('div');
  container.style.cssText = 'padding: 20px;';
  
  const title = document.createElement('h2');
  title.textContent = 'Длинный список (25 опций)';
  title.style.cssText = 'margin: 0 0 16px 0; font-size: 20px; font-weight: 600;';
  container.appendChild(title);
  
  const selectContainer = Template({ mode: 'custom', optionCount: 25 }, { parameters: { jsonConfig: defaultConfig } });
  container.appendChild(selectContainer);
  
  return container;
};

// Story: Экспорт JSON
export const ExportJSON = () => {
  const container = document.createElement('div');
  container.style.cssText = 'padding: 20px;';
  
  const title = document.createElement('h2');
  title.textContent = 'Полная JSON-конфигурация';
  title.style.cssText = 'margin: 0 0 16px 0; font-size: 20px; font-weight: 600;';
  container.appendChild(title);
  
  const buttonContainer = document.createElement('div');
  buttonContainer.style.cssText = 'margin-bottom: 16px;';
  
  const copyButton = document.createElement('button');
  copyButton.textContent = '📋 Копировать JSON';
  copyButton.style.cssText = 'padding: 10px 20px; background: #1E88E5; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 500;';
  copyButton.onclick = () => {
    navigator.clipboard.writeText(JSON.stringify(defaultConfig, null, 2));
    copyButton.textContent = '✓ Скопировано!';
    setTimeout(() => {
      copyButton.textContent = '📋 Копировать JSON';
    }, 2000);
  };
  buttonContainer.appendChild(copyButton);
  container.appendChild(buttonContainer);
  
  const pre = document.createElement('pre');
  pre.style.cssText = 'padding: 16px; background: #f5f5f5; border-radius: 8px; overflow: auto; max-height: 600px; font-size: 13px; line-height: 1.5;';
  pre.textContent = JSON.stringify(defaultConfig, null, 2);
  container.appendChild(pre);
  
  return container;
};

// Story: Код для копирования
export const CodeToCopy = () => {
  const container = document.createElement('div');
  container.style.cssText = 'padding: 20px;';
  
  const title = document.createElement('h2');
  title.textContent = 'Код для копирования';
  title.style.cssText = 'margin: 0 0 24px 0; font-size: 20px; font-weight: 600;';
  container.appendChild(title);
  
  // Превью компонента
  const previewTitle = document.createElement('h3');
  previewTitle.textContent = 'Превью:';
  previewTitle.style.cssText = 'margin: 0 0 12px 0; font-size: 16px; font-weight: 600;';
  container.appendChild(previewTitle);
  
  const selectContainer = Template({ optionCount: 3 }, { parameters: { jsonConfig: defaultConfig } });
  selectContainer.style.marginBottom = '24px';
  container.appendChild(selectContainer);
  
  // Вкладки
  const tabs = document.createElement('div');
  tabs.style.cssText = 'margin-bottom: 16px; border-bottom: 2px solid #e0e0e0;';
  
  const tabButtons = ['HTML', 'CSS', 'JSON'];
  const tabContents = {
    'HTML': `<!-- Native режим -->
<div class="select-wrap select-native-wrap">
  <select class="select-native">
    <option value="" disabled selected>Выберите опцию</option>
    <option value="opt1">Вариант 1</option>
    <option value="opt2">Вариант 2</option>
    <option value="opt3">Вариант 3</option>
  </select>
  <span class="select-native-arrow">▼</span>
</div>

<!-- Custom режим -->
<div class="select-wrap select-custom">
  <button class="select-custom__trigger" type="button">
    <span class="select-custom__value">Выберите опцию</span>
    <span class="select-custom__arrow">▼</span>
  </button>
  <div class="select-custom__dropdown">
    <div class="select-custom__option" data-value="opt1">Вариант 1</div>
    <div class="select-custom__option" data-value="opt2">Вариант 2</div>
    <div class="select-custom__option" data-value="opt3">Вариант 3</div>
  </div>
</div>`,
    'CSS': `/* Импортируйте Select.css */
@import './Select.css';

/* Или скопируйте стили из stories/select/Select.css */`,
    'JSON': JSON.stringify(defaultConfig, null, 2)
  };
  
  const contentDiv = document.createElement('div');
  
  tabButtons.forEach((tabName, index) => {
    const button = document.createElement('button');
    button.textContent = tabName;
    button.style.cssText = `padding: 12px 24px; background: ${index === 0 ? '#1E88E5' : 'transparent'}; color: ${index === 0 ? 'white' : '#666'}; border: none; cursor: pointer; font-size: 14px; font-weight: 500; border-bottom: 3px solid ${index === 0 ? '#1E88E5' : 'transparent'};`;
    button.onclick = () => {
      tabs.querySelectorAll('button').forEach(btn => {
        btn.style.background = 'transparent';
        btn.style.color = '#666';
        btn.style.borderBottom = '3px solid transparent';
      });
      button.style.background = '#1E88E5';
      button.style.color = 'white';
      button.style.borderBottom = '3px solid #1E88E5';
      
      contentDiv.innerHTML = '';
      const pre = document.createElement('pre');
      pre.style.cssText = 'padding: 16px; background: #f5f5f5; border-radius: 8px; overflow: auto; max-height: 500px; font-size: 13px; line-height: 1.5; margin: 0;';
      pre.textContent = tabContents[tabName];
      
      const copyBtn = document.createElement('button');
      copyBtn.textContent = '📋 Копировать';
      copyBtn.style.cssText = 'margin-bottom: 12px; padding: 8px 16px; background: #43A047; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 13px;';
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(tabContents[tabName]);
        copyBtn.textContent = '✓ Скопировано!';
        setTimeout(() => {
          copyBtn.textContent = '📋 Копировать';
        }, 2000);
      };
      
      contentDiv.appendChild(copyBtn);
      contentDiv.appendChild(pre);
    };
    tabs.appendChild(button);
  });
  
  container.appendChild(tabs);
  
  // Контент первой вкладки
  const pre = document.createElement('pre');
  pre.style.cssText = 'padding: 16px; background: #f5f5f5; border-radius: 8px; overflow: auto; max-height: 500px; font-size: 13px; line-height: 1.5; margin: 0;';
  pre.textContent = tabContents['HTML'];
  
  const copyBtn = document.createElement('button');
  copyBtn.textContent = '📋 Копировать';
  copyBtn.style.cssText = 'margin-bottom: 12px; padding: 8px 16px; background: #43A047; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 13px;';
  copyBtn.onclick = () => {
    navigator.clipboard.writeText(tabContents['HTML']);
    copyBtn.textContent = '✓ Скопировано!';
    setTimeout(() => {
      copyBtn.textContent = '📋 Копировать';
    }, 2000);
  };
  
  contentDiv.appendChild(copyBtn);
  contentDiv.appendChild(pre);
  container.appendChild(contentDiv);
  
  return container;
};

// Story: События
export const Events = () => {
  const container = document.createElement('div');
  container.style.cssText = 'padding: 20px;';
  
  const title = document.createElement('h2');
  title.textContent = 'Демонстрация событий';
  title.style.cssText = 'margin: 0 0 16px 0; font-size: 20px; font-weight: 600;';
  container.appendChild(title);
  
  const description = document.createElement('p');
  description.textContent = 'Выберите опцию, чтобы увидеть события в панели Actions (внизу экрана)';
  description.style.cssText = 'margin: 0 0 24px 0; color: #666;';
  container.appendChild(description);
  
  const selectContainer = Template({ optionCount: 5 }, { parameters: { jsonConfig: defaultConfig } });
  container.appendChild(selectContainer);
  
  const info = document.createElement('div');
  info.style.cssText = 'margin-top: 24px; padding: 16px; background: #E3F2FD; border-radius: 8px;';
  info.innerHTML = `
    <h4 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600; color: #1565C0;">Доступные события:</h4>
    <ul style="margin: 0; padding-left: 20px; color: #1976D2; font-size: 14px;">
      <li><strong>onChange</strong> - при изменении значения</li>
      <li><strong>onFocus</strong> - при получении фокуса</li>
      <li><strong>onBlur</strong> - при потере фокуса</li>
    </ul>
  `;
  container.appendChild(info);
  
  return container;
};

// Story: Матрица комбинаций
export const Matrix = () => {
  const container = document.createElement('div');
  container.style.cssText = 'padding: 20px; overflow: auto;';
  
  const title = document.createElement('h2');
  title.textContent = 'Матрица: Варианты × Размеры';
  title.style.cssText = 'margin: 0 0 24px 0; font-size: 20px; font-weight: 600;';
  container.appendChild(title);
  
  const table = document.createElement('table');
  table.style.cssText = 'border-collapse: collapse; width: 100%;';
  
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  const emptyTh = document.createElement('th');
  emptyTh.style.cssText = 'border: 1px solid #e0e0e0; padding: 12px; background: #f5f5f5; font-weight: 600;';
  headerRow.appendChild(emptyTh);
  
  Object.keys(defaultConfig.sizes).forEach(sizeKey => {
    const th = document.createElement('th');
    th.textContent = defaultConfig.sizes[sizeKey].name;
    th.style.cssText = 'border: 1px solid #e0e0e0; padding: 12px; background: #f5f5f5; font-weight: 600;';
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);
  
  const tbody = document.createElement('tbody');
  Object.keys(defaultConfig.variants).forEach(variantKey => {
    const row = document.createElement('tr');
    const variantTh = document.createElement('th');
    variantTh.textContent = defaultConfig.variants[variantKey].name;
    variantTh.style.cssText = 'border: 1px solid #e0e0e0; padding: 12px; background: #f5f5f5; font-weight: 600; text-align: left;';
    row.appendChild(variantTh);
    
    Object.keys(defaultConfig.sizes).forEach(sizeKey => {
      const td = document.createElement('td');
      td.style.cssText = 'border: 1px solid #e0e0e0; padding: 16px;';
      const selectContainer = Template({ variant: variantKey, size: sizeKey, optionCount: 2 }, { parameters: { jsonConfig: defaultConfig } });
      td.appendChild(selectContainer);
      row.appendChild(td);
    });
    
    tbody.appendChild(row);
  });
  table.appendChild(tbody);
  
  container.appendChild(table);
  return container;
};

// Story: Кастомные размеры
export const CustomDimensions = () => {
  const container = document.createElement('div');
  container.style.cssText = 'display: flex; flex-direction: column; gap: 24px; padding: 20px;';
  
  const title = document.createElement('h2');
  title.textContent = 'Кастомные размеры';
  title.style.cssText = 'margin: 0 0 16px 0; font-size: 20px; font-weight: 600;';
  container.appendChild(title);
  
  const dimensions = [
    { name: 'Узкий (200px)', width: '200px' },
    { name: 'Средний (300px)', width: '300px' },
    { name: 'Широкий (500px)', width: '500px' },
    { name: 'Полная ширина (100%)', width: '100%' },
  ];
  
  dimensions.forEach(dim => {
    const card = document.createElement('div');
    card.style.cssText = 'padding: 16px; border: 1px solid #e0e0e0; border-radius: 8px;';
    
    const dimTitle = document.createElement('h3');
    dimTitle.textContent = dim.name;
    dimTitle.style.cssText = 'margin: 0 0 12px 0; font-size: 16px; font-weight: 600;';
    card.appendChild(dimTitle);
    
    const selectContainer = Template({ width: dim.width, optionCount: 3 }, { parameters: { jsonConfig: defaultConfig } });
    card.appendChild(selectContainer);
    
    container.appendChild(card);
  });
  
  return container;
};
