import './Input.css';
import defaultConfig from './input.config.json';
import { action } from '@storybook/addon-actions';

/**
 * Преобразование JSON-конфигурации Input в CSS-переменные
 */
const flattenConfig = (config) => {
  const result = {};
  if (config.colors?.background) result['--input-bg'] = config.colors.background;
  if (config.colors?.text) result['--input-color'] = config.colors.text;
  if (config.colors?.border) result['--input-border-color'] = config.colors.border;
  if (config.colors?.placeholder) result['--input-placeholder-color'] = config.colors.placeholder;
  if (config.colors?.focusBorder) result['--input-focus-border-color'] = config.colors.focusBorder;
  if (config.colors?.errorBorder) result['--input-error-border-color'] = config.colors.errorBorder;
  if (config.states?.error?.borderColor) result['--input-error-border-color'] = config.states.error.borderColor;
  if (config.typography?.fontSize !== undefined) {
    result['--input-font-size'] = typeof config.typography.fontSize === 'number' ? config.typography.fontSize + 'px' : config.typography.fontSize;
  }
  if (config.typography?.fontWeight !== undefined) result['--input-font-weight'] = config.typography.fontWeight;
  if (config.typography?.fontFamily) result['--input-font-family'] = config.typography.fontFamily;
  if (config.typography?.letterSpacing !== undefined) {
    result['--input-letter-spacing'] = typeof config.typography.letterSpacing === 'number' ? config.typography.letterSpacing + 'px' : config.typography.letterSpacing;
  }
  if (config.typography?.textAlign) result['--input-text-align'] = config.typography.textAlign;
  if (config.dimensions?.width !== undefined) {
    result['--input-width'] = typeof config.dimensions.width === 'number' ? config.dimensions.width + 'px' : config.dimensions.width;
  }
  if (config.dimensions?.minHeight !== undefined) {
    result['--input-min-height'] = typeof config.dimensions.minHeight === 'number' ? config.dimensions.minHeight + 'px' : config.dimensions.minHeight;
  }
  if (config.dimensions?.minWidth !== undefined) {
    result['--input-min-width'] = typeof config.dimensions.minWidth === 'number' ? config.dimensions.minWidth + 'px' : config.dimensions.minWidth;
  }
  if (config.dimensions?.maxWidth !== undefined) {
    result['--input-max-width'] = config.dimensions.maxWidth === 'none' || config.dimensions.maxWidth === null ? 'none' : (typeof config.dimensions.maxWidth === 'number' ? config.dimensions.maxWidth + 'px' : config.dimensions.maxWidth);
  }
  if (config.dimensions?.padding?.vertical !== undefined) {
    result['--input-padding-y'] = typeof config.dimensions.padding.vertical === 'number' ? config.dimensions.padding.vertical + 'px' : config.dimensions.padding.vertical;
  }
  if (config.dimensions?.padding?.horizontal !== undefined) {
    result['--input-padding-x'] = typeof config.dimensions.padding.horizontal === 'number' ? config.dimensions.padding.horizontal + 'px' : config.dimensions.padding.horizontal;
  }
  if (config.dimensions?.border?.width !== undefined) {
    result['--input-border-width'] = typeof config.dimensions.border.width === 'number' ? config.dimensions.border.width + 'px' : config.dimensions.border.width;
  }
  if (config.dimensions?.border?.radius !== undefined) {
    result['--input-border-radius'] = typeof config.dimensions.border.radius === 'number' ? config.dimensions.border.radius + 'px' : config.dimensions.border.radius;
  }
  if (config.dimensions?.border?.style) result['--input-border-style'] = config.dimensions.border.style;
  if (config.effects?.shadow) result['--input-shadow'] = config.effects.shadow;
  if (config.effects?.focusShadow) result['--input-focus-shadow'] = config.effects.focusShadow;
  if (config.effects?.transition) result['--input-transition'] = config.effects.transition;
  if (config.states?.disabled?.opacity !== undefined) result['--input-disabled-opacity'] = config.states.disabled.opacity;
  if (config.states?.disabled?.cursor) result['--input-disabled-cursor'] = config.states.disabled.cursor;
  if (config.states?.readOnly?.opacity !== undefined) result['--input-readonly-opacity'] = config.states.readOnly.opacity;
  if (config.states?.readOnly?.cursor) result['--input-readonly-cursor'] = config.states.readOnly.cursor;
  return result;
};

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

const SEARCH_ICON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>';

/** Placeholder по умолчанию для каждого типа поля */
const DEFAULT_PLACEHOLDERS = {
  text: 'Введите текст...',
  number: 'Введите число',
  search: 'Поиск...',
  email: 'email@example.com',
  tel: '+7 (999) 000-00-00',
  password: 'Пароль',
  url: 'https://example.com'
};

export default {
  title: 'UI/Input с JSON-конфигурацией',
  parameters: {
    jsonConfig: defaultConfig,
    docs: {
      description: {
        component: 'Настраиваемое поле ввода (text, number, search и др.). Конфигурация из JSON, стили через CSS Custom Properties. Поддержка иконки поиска (лупа слева).'
      }
    }
  },
  args: {
    inputType: 'text'
  },
  argTypes: {
    placeholder: { control: 'text', description: 'Подсказка (если пусто — подставляется по типу поля)', table: { category: 'Основные' } },
    value: { control: 'text', description: 'Значение поля', table: { category: 'Основные' } },
    label: { control: 'text', description: 'Подпись над полем', table: { category: 'Основные' } },
    inputType: {
      control: { type: 'select' },
      options: ['text', 'number', 'search', 'email', 'tel', 'password', 'url'],
      description: 'Тип поля ввода (атрибут type)',
      table: { category: 'Основные', defaultValue: { summary: 'text' } }
    },
    variant: {
      control: 'select',
      options: Object.keys(defaultConfig.variants),
      table: { category: 'Стили', defaultValue: { summary: 'default' } }
    },
    size: {
      control: 'radio',
      options: Object.keys(defaultConfig.sizes),
      table: { category: 'Размеры', defaultValue: { summary: 'medium' } }
    },
    preset: {
      control: 'select',
      options: ['none', ...defaultConfig.presets.map(p => p.name.toLowerCase().replace(/\s+/g, '-'))],
      table: { category: 'Пресеты' }
    },
    showSearchIcon: {
      control: 'boolean',
      description: 'Показать иконку лупы (для типа search; по умолчанию включено)',
      table: { category: 'Основные' }
    },
    backgroundColor: { control: 'color', table: { category: 'Цвета' } },
    textColor: { control: 'color', table: { category: 'Цвета' } },
    borderColor: { control: 'color', table: { category: 'Цвета' } },
    placeholderColor: { control: 'color', table: { category: 'Цвета' } },
    focusBorderColor: { control: 'color', table: { category: 'Цвета' } },
    fontSize: { control: { type: 'range', min: 12, max: 24, step: 1 }, table: { category: 'Типографика' } },
    fontWeight: { control: 'select', options: [400, 500, 600], table: { category: 'Типографика' } },
    borderRadius: { control: { type: 'range', min: 0, max: 24, step: 1 }, table: { category: 'Геометрия' } },
    paddingVertical: { control: { type: 'range', min: 4, max: 32, step: 2 }, table: { category: 'Геометрия' } },
    paddingHorizontal: { control: { type: 'range', min: 8, max: 48, step: 2 }, table: { category: 'Геометрия' } },
    borderWidth: { control: { type: 'range', min: 0, max: 6, step: 1 }, table: { category: 'Геометрия' } },
    width: {
      control: { type: 'number', min: 0, max: 800, step: 10 },
      description: 'Ширина (px). 0 = 100% (на всю ширину)',
      table: { category: 'Размеры' }
    },
    minWidth: {
      control: { type: 'number', min: 0, max: 600, step: 10 },
      description: 'Минимальная ширина (px)',
      table: { category: 'Размеры' }
    },
    maxWidth: {
      control: { type: 'number', min: 0, max: 800, step: 10 },
      description: 'Макс. ширина (px). 0 = без ограничения',
      table: { category: 'Размеры' }
    },
    minHeight: { control: { type: 'range', min: 32, max: 80, step: 4 }, table: { category: 'Размеры' } },
    disabled: { control: 'boolean', table: { category: 'Состояния' } },
    readOnly: { control: 'boolean', table: { category: 'Состояния' } },
    hasError: { control: 'boolean', description: 'Состояние ошибки', table: { category: 'Состояния' } },
    numberMin: { control: { type: 'number' }, table: { category: 'Number' } },
    numberMax: { control: { type: 'number' }, table: { category: 'Number' } },
    numberStep: { control: { type: 'number', step: 0.1 }, table: { category: 'Number' } },
    maxLength: { control: { type: 'number', min: 0, max: 500 }, table: { category: 'Поведение' } },
    required: { control: 'boolean', table: { category: 'Поведение' } },
    showJsonPreview: { control: 'boolean', table: { category: 'Отладка' } },
    onFocus: { action: 'focused', table: { category: 'События' } },
    onBlur: { action: 'blurred', table: { category: 'События' } },
    onInput: { action: 'input', table: { category: 'События' } },
    onChange: { action: 'changed', table: { category: 'События' } }
  }
};

const Template = (args, { parameters: { jsonConfig } }) => {
  let mergedConfig = JSON.parse(JSON.stringify(jsonConfig.defaults));
  if (args.variant && jsonConfig.variants[args.variant]) {
    mergedConfig = deepMerge(mergedConfig, jsonConfig.variants[args.variant]);
  }
  if (args.size && jsonConfig.sizes[args.size]) {
    mergedConfig = deepMerge(mergedConfig, jsonConfig.sizes[args.size]);
  }
  if (args.preset && args.preset !== 'none') {
    const preset = jsonConfig.presets.find(p => p.name.toLowerCase().replace(/\s+/g, '-') === args.preset);
    if (preset) mergedConfig = deepMerge(mergedConfig, preset);
  }
  if (args.backgroundColor) { mergedConfig.colors = mergedConfig.colors || {}; mergedConfig.colors.background = args.backgroundColor; }
  if (args.textColor) { mergedConfig.colors = mergedConfig.colors || {}; mergedConfig.colors.text = args.textColor; }
  if (args.borderColor) { mergedConfig.colors = mergedConfig.colors || {}; mergedConfig.colors.border = args.borderColor; }
  if (args.placeholderColor) { mergedConfig.colors = mergedConfig.colors || {}; mergedConfig.colors.placeholder = args.placeholderColor; }
  if (args.focusBorderColor) { mergedConfig.colors = mergedConfig.colors || {}; mergedConfig.colors.focusBorder = args.focusBorderColor; }
  if (args.fontSize !== undefined) { mergedConfig.typography = mergedConfig.typography || {}; mergedConfig.typography.fontSize = args.fontSize; }
  if (args.fontWeight !== undefined) { mergedConfig.typography = mergedConfig.typography || {}; mergedConfig.typography.fontWeight = args.fontWeight; }
  if (args.borderRadius !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.border = mergedConfig.dimensions.border || {}; mergedConfig.dimensions.border.radius = args.borderRadius; }
  if (args.paddingVertical !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.padding = mergedConfig.dimensions.padding || {}; mergedConfig.dimensions.padding.vertical = args.paddingVertical; }
  if (args.paddingHorizontal !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.padding = mergedConfig.dimensions.padding || {}; mergedConfig.dimensions.padding.horizontal = args.paddingHorizontal; }
  if (args.borderWidth !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.border = mergedConfig.dimensions.border || {}; mergedConfig.dimensions.border.width = args.borderWidth; }
  if (args.minHeight !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.minHeight = args.minHeight; }
  if (args.width !== undefined && args.width > 0) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.width = args.width;
  }
  if (args.minWidth !== undefined) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.minWidth = args.minWidth;
  }
  if (args.maxWidth !== undefined) {
    mergedConfig.dimensions = mergedConfig.dimensions || {};
    mergedConfig.dimensions.maxWidth = args.maxWidth > 0 ? args.maxWidth : 'none';
  }

  const allowedTypes = ['text', 'number', 'search', 'email', 'tel', 'password', 'url'];
  const rawType = args.inputType ?? mergedConfig.inputType ?? 'text';
  const inputType = allowedTypes.includes(rawType) ? rawType : 'text';
  const showSearchIcon = args.showSearchIcon !== false;
  const hasLeading = inputType === 'search' && showSearchIcon;
  const numberConfig = mergedConfig.number || {};
  const numMin = args.numberMin !== undefined && args.numberMin !== '' ? args.numberMin : numberConfig.min;
  const numMax = args.numberMax !== undefined && args.numberMax !== '' ? args.numberMax : numberConfig.max;
  const numStep = args.numberStep !== undefined && args.numberStep !== '' ? args.numberStep : numberConfig.step;

  const placeholderText = (args.placeholder && String(args.placeholder).trim() !== '')
    ? args.placeholder
    : (DEFAULT_PLACEHOLDERS[inputType] || DEFAULT_PLACEHOLDERS.text);
  const placeholderEsc = placeholderText.replace(/"/g, '&quot;');

  const cssVars = flattenConfig(mergedConfig);
  const cssVarsString = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  const inputId = 'inp-' + Math.random().toString(36).slice(2, 9);
  const disabledAttr = args.disabled ? 'disabled' : '';
  const readonlyAttr = args.readOnly ? 'readonly' : '';
  const requiredAttr = args.required ? 'required' : '';
  const maxLengthAttr = args.maxLength ? `maxlength="${args.maxLength}"` : '';
  const errorAttr = args.hasError ? 'data-error="true"' : '';
  const valueEsc = (args.value || '').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  let numberAttrs = '';
  if (inputType === 'number') {
    if (numMin != null && numMin !== '') numberAttrs += ` min="${numMin}"`;
    if (numMax != null && numMax !== '') numberAttrs += ` max="${numMax}"`;
    if (numStep != null && numStep !== '') numberAttrs += ` step="${numStep}"`;
  }

  const labelHtml = args.label ? `<label for="${inputId}" style="display:block;margin-bottom:8px;font-size:14px;color:#333;">${args.label}</label>` : '';

  let inputHtml;
  if (hasLeading) {
    const wrapClasses = 'input-wrap input-wrap--has-leading';
    inputHtml = `
      <div class="${wrapClasses}" style="${cssVarsString}">
        <span class="input-icon input-icon--leading" aria-hidden="true">${SEARCH_ICON_SVG}</span>
        <input id="${inputId}" class="input" type="${inputType}" placeholder="${placeholderEsc}" value="${valueEsc}" ${maxLengthAttr} ${requiredAttr} ${disabledAttr} ${readonlyAttr} ${errorAttr} ${numberAttrs} style="${cssVarsString}">
      </div>`;
  } else {
    inputHtml = `<input id="${inputId}" class="input" type="${inputType}" placeholder="${placeholderEsc}" value="${valueEsc}" ${maxLengthAttr} ${requiredAttr} ${disabledAttr} ${readonlyAttr} ${errorAttr} ${numberAttrs} style="${cssVarsString}">`;
  }

  const scriptHtml = `
    <script>
      (function() {
        var el = document.getElementById('${inputId}');
        if (!el) return;
        el.addEventListener('focus', function() { console.log('Input focused'); });
        el.addEventListener('blur', function() { console.log('Input blurred'); });
        el.addEventListener('input', function() { console.log('Input input'); });
        el.addEventListener('change', function() { console.log('Input changed'); });
      })();
    </script>`;
  const html = `<div style="max-width: 500px;">${labelHtml}${inputHtml}${scriptHtml}</div>`;
  if (args.showJsonPreview) {
    return `<div>${html}<div class="input__json-preview">${JSON.stringify({ variant: args.variant, size: args.size, preset: args.preset, inputType, disabled: args.disabled, readOnly: args.readOnly, hasError: args.hasError }, null, 2)}</div></div>`;
  }
  return html;
};

export const Playground = Template.bind({});
Playground.args = {
  placeholder: '',
  value: '',
  label: 'Поле ввода',
  inputType: 'text',
  variant: 'default',
  size: 'medium',
  preset: 'none',
  width: 0,
  minWidth: 200,
  maxWidth: 0,
  disabled: false,
  readOnly: false,
  hasError: false,
  required: false,
  maxLength: 0,
  showJsonPreview: false
};
Playground.storyName = 'Playground (Песочница)';

export const AllVariants = () => {
  const items = Object.entries(defaultConfig.variants).map(([key, variant]) => {
    const config = deepMerge(JSON.parse(JSON.stringify(defaultConfig.defaults)), variant);
    const cssVars = flattenConfig(config);
    const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
    return `<div style="margin-bottom: 20px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${key}</div><input class="input" type="text" placeholder="${variant.name}" style="${str}"></div>`;
  }).join('');
  return `<div style="padding: 20px; max-width: 400px;">${items}</div>`;
};
AllVariants.storyName = 'Все варианты';

export const AllSizes = () => {
  const items = Object.entries(defaultConfig.sizes).map(([key, size]) => {
    const config = deepMerge(JSON.parse(JSON.stringify(defaultConfig.defaults)), size);
    const cssVars = flattenConfig(config);
    const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
    return `<div style="margin-bottom: 20px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${key}</div><input class="input" type="text" placeholder="${size.name}" style="${str}"></div>`;
  }).join('');
  return `<div style="padding: 20px; max-width: 400px;">${items}</div>`;
};
AllSizes.storyName = 'Все размеры';

export const AllPresets = () => {
  const items = defaultConfig.presets.map(preset => {
    const config = deepMerge(JSON.parse(JSON.stringify(defaultConfig.defaults)), preset);
    const cssVars = flattenConfig(config);
    const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
    const type = preset.inputType || config.inputType || 'text';
    const hasLeading = type === 'search' && (config.appearance && config.appearance.leadingIcon === 'search');
    const name = preset.name;
    if (hasLeading) {
      return `<div style="margin-bottom: 20px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${name}</div><div class="input-wrap input-wrap--has-leading" style="${str}"><span class="input-icon input-icon--leading" aria-hidden="true">${SEARCH_ICON_SVG}</span><input class="input" type="search" placeholder="${name}" style="${str}"></div></div>`;
    }
    return `<div style="margin-bottom: 20px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${name}</div><input class="input" type="${type}" placeholder="${name}" style="${str}"></div>`;
  }).join('');
  return `<div style="padding: 20px; max-width: 400px;">${items}</div>`;
};
AllPresets.storyName = 'Пресеты';

export const States = () => {
  const cssVars = flattenConfig(defaultConfig.defaults);
  const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  return `
    <div style="padding: 20px; max-width: 400px;">
      <div style="margin-bottom: 16px;"><strong>Default</strong><input class="input" type="text" placeholder="Обычное поле" style="${str}"></div>
      <div style="margin-bottom: 16px;"><strong>Disabled</strong><input class="input" type="text" placeholder="Неактивное" style="${str}" disabled></div>
      <div style="margin-bottom: 16px;"><strong>Readonly</strong><input class="input" type="text" value="Только для чтения" style="${str}" readonly></div>
      <div style="margin-bottom: 16px;"><strong>Error</strong><input class="input" type="text" placeholder="Ошибка" style="${str}" data-error="true"></div>
    </div>`;
};
States.storyName = 'Состояния';

export const InputTypes = () => {
  const base = defaultConfig.defaults;
  const cssVars = flattenConfig(base);
  const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  const searchConfig = deepMerge(JSON.parse(JSON.stringify(base)), { appearance: { leadingIcon: 'search' } });
  const searchVars = flattenConfig(searchConfig);
  const searchStr = Object.entries(searchVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  return `
    <div style="padding: 20px; max-width: 400px;">
      <div style="margin-bottom: 16px;"><label style="display:block;margin-bottom:4px;font-size:12px;color:#666;">text</label><input class="input" type="text" placeholder="Текст" style="${str}"></div>
      <div style="margin-bottom: 16px;"><label style="display:block;margin-bottom:4px;font-size:12px;color:#666;">number</label><input class="input" type="number" placeholder="0" min="0" max="100" step="1" style="${str}"></div>
      <div style="margin-bottom: 16px;"><label style="display:block;margin-bottom:4px;font-size:12px;color:#666;">search (с иконкой)</label><div class="input-wrap input-wrap--has-leading" style="${searchStr}"><span class="input-icon input-icon--leading" aria-hidden="true">${SEARCH_ICON_SVG}</span><input class="input" type="search" placeholder="Поиск..." style="${searchStr}"></div></div>
      <div style="margin-bottom: 16px;"><label style="display:block;margin-bottom:4px;font-size:12px;color:#666;">email</label><input class="input" type="email" placeholder="email@example.com" style="${str}"></div>
      <div style="margin-bottom: 16px;"><label style="display:block;margin-bottom:4px;font-size:12px;color:#666;">password</label><input class="input" type="password" placeholder="Пароль" style="${str}"></div>
    </div>`;
};
InputTypes.storyName = 'Типы полей';

export const JSONExportView = () => {
  const configString = JSON.stringify(defaultConfig, null, 2);
  return `
    <div style="padding: 20px; max-width: 1200px;">
      <h3>Экспорт конфигурации Input</h3>
      <p style="color: #666; margin-bottom: 20px;">Полная JSON-конфигурация. Скопируйте и используйте в своих проектах.</p>
      <button type="button" onclick="navigator.clipboard.writeText(document.getElementById('json-config-inp').textContent); this.textContent='Скопировано!'; setTimeout(() => this.textContent='Копировать JSON', 2000)" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать JSON</button>
      <pre id="json-config-inp" style="background: #f5f5f5; padding: 20px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd;">${configString}</pre>
    </div>`;
};
JSONExportView.storyName = 'Экспорт JSON';

const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const getInputCssContent = () => {
  return `.input {
  --input-bg: #FFFFFF;
  --input-color: #333333;
  --input-border-color: #CCCCCC;
  --input-placeholder-color: #999999;
  --input-focus-border-color: #1E88E5;
  --input-error-border-color: #E53935;
  --input-border-width: 1px;
  --input-border-style: solid;
  --input-border-radius: 8px;
  --input-font-size: 16px;
  --input-font-weight: 400;
  --input-font-family: Arial, sans-serif;
  --input-letter-spacing: 0;
  --input-padding-y: 10px;
  --input-padding-x: 16px;
  --input-width: 100%;
  --input-min-height: 44px;
  --input-min-width: 200px;
  --input-max-width: none;
  --input-shadow: 0px 1px 3px rgba(0, 0, 0, 0.08);
  --input-focus-shadow: 0px 0px 0px 3px rgba(30, 136, 229, 0.2);
  --input-transition: all 0.2s ease;
  --input-disabled-opacity: 0.6;
  --input-disabled-cursor: not-allowed;
  --input-readonly-opacity: 0.9;
  --input-readonly-cursor: default;
  background-color: var(--input-bg);
  color: var(--input-color);
  border: var(--input-border-width) var(--input-border-style) var(--input-border-color);
  border-radius: var(--input-border-radius);
  font-size: var(--input-font-size);
  font-weight: var(--input-font-weight);
  font-family: var(--input-font-family);
  padding: var(--input-padding-y) var(--input-padding-x);
  width: var(--input-width);
  min-height: var(--input-min-height);
  min-width: var(--input-min-width);
  max-width: var(--input-max-width);
  box-shadow: var(--input-shadow);
  transition: var(--input-transition);
  display: block;
  box-sizing: border-box;
  outline: none;
}
.input::placeholder { color: var(--input-placeholder-color); }
.input:focus { border-color: var(--input-focus-border-color); box-shadow: var(--input-focus-shadow); }
.input:disabled, .input[disabled] { opacity: var(--input-disabled-opacity); cursor: var(--input-disabled-cursor); pointer-events: none; }
.input[readonly] { opacity: var(--input-readonly-opacity); cursor: var(--input-readonly-cursor); }
.input[data-error="true"] { border-color: var(--input-error-border-color); }`;
};

export const CodeToCopy = () => {
  const htmlCode = `<!-- Подключите Input.css (вкладка CSS), затем: -->
<input class="input" type="text" placeholder="Введите текст...">

<!-- Поиск с иконкой (обёртка): -->
<div class="input-wrap input-wrap--has-leading">
  <span class="input-icon input-icon--leading" aria-hidden="true"><!-- SVG лупы --></span>
  <input class="input" type="search" placeholder="Поиск...">
</div>`;
  const cssCode = getInputCssContent();
  const jsonCode = JSON.stringify(defaultConfig, null, 2);
  const htmlEscaped = escapeHtml(htmlCode);
  const cssEscaped = escapeHtml(cssCode);
  const jsonEscaped = escapeHtml(jsonCode);
  const containerId = 'code-copy-inp-' + Math.random().toString(36).slice(2, 9);
  const tabHtmlId = containerId + '-html';
  const tabCssId = containerId + '-css';
  const tabJsonId = containerId + '-json';
  const defaultCssVars = flattenConfig(defaultConfig.defaults);
  const defaultCssString = Object.entries(defaultCssVars).map(([k, v]) => `${k}: ${v}`).join('; ');

  return `
    <div id="${containerId}" style="padding: 20px; max-width: 1200px;">
      <h3 style="margin-bottom: 8px;">Код для копирования (Input)</h3>
      <p style="color: #666; margin-bottom: 20px;">Выберите вкладку и нажмите «Копировать».</p>
      <div style="display: flex; gap: 4px; margin-bottom: 16px; border-bottom: 1px solid #ddd;">
        <button type="button" data-tab="html" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-bottom: none; border-radius: 8px 8px 0 0; background: #1E88E5; color: white; font-weight: 600;">HTML</button>
        <button type="button" data-tab="css" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-bottom: none; border-radius: 8px 8px 0 0; background: #e0e0e0; color: #333;">CSS</button>
        <button type="button" data-tab="json" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-bottom: none; border-radius: 8px 8px 0 0; background: #e0e0e0; color: #333;">JSON</button>
      </div>
      <div id="${tabHtmlId}" class="code-tab-content" style="display: block;">
        <p style="color: #666; margin-bottom: 8px;">Пример:</p>
        <div style="margin-bottom: 16px; max-width: 300px;"><input class="input" style="${defaultCssString}" placeholder="Введите текст..."></div>
        <p style="color: #666; margin-bottom: 12px;">HTML для вставки:</p>
        <button type="button" class="copy-btn" data-copy="html" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать HTML</button>
        <pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd; margin: 0; font-size: 13px;"><code>${htmlEscaped}</code></pre>
      </div>
      <div id="${tabCssId}" class="code-tab-content" style="display: none;">
        <p style="color: #666; margin-bottom: 12px;">Сохраните в <code>Input.css</code> и подключите на странице.</p>
        <button type="button" class="copy-btn" data-copy="css" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать CSS</button>
        <pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd; margin: 0; font-size: 13px;"><code>${cssEscaped}</code></pre>
      </div>
      <div id="${tabJsonId}" class="code-tab-content" style="display: none;">
        <p style="color: #666; margin-bottom: 12px;">JSON-конфигурация.</p>
        <button type="button" class="copy-btn" data-copy="json" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать JSON</button>
        <pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd; margin: 0; font-size: 13px;"><code>${jsonEscaped}</code></pre>
      </div>
      <script>
        (function() {
          var container = document.getElementById('${containerId}');
          if (!container) return;
          var codes = { html: ${JSON.stringify(htmlCode)}, css: ${JSON.stringify(cssCode)}, json: ${JSON.stringify(jsonCode)} };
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
              var key = btn.getAttribute('data-copy');
              var text = codes[key];
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function() {
                  var label = btn.textContent;
                  btn.textContent = 'Скопировано!';
                  setTimeout(function() { btn.textContent = label; }, 2000);
                });
              }
            });
          });
        })();
      </script>
    </div>`;
};
CodeToCopy.storyName = 'Код для копирования';

export const VariantSizeMatrix = () => {
  const variants = Object.keys(defaultConfig.variants);
  const sizes = Object.keys(defaultConfig.sizes);
  let table = '<div style="padding: 20px;"><h3 style="margin-bottom: 20px;">Вариант × Размер</h3><table style="border-collapse: collapse;"><thead><tr style="background: #f5f5f5;"><th style="padding: 12px; border: 1px solid #ddd;">Вариант \\ Размер</th>';
  sizes.forEach(s => { table += `<th style="padding: 12px; border: 1px solid #ddd;">${defaultConfig.sizes[s].name}</th>`; });
  table += '</tr></thead><tbody>';
  variants.forEach(v => {
    table += `<tr><td style="padding: 12px; border: 1px solid #ddd; font-weight: 600;">${defaultConfig.variants[v].name}</td>`;
    sizes.forEach(s => {
      const config = deepMerge(JSON.parse(JSON.stringify(defaultConfig.defaults)), defaultConfig.variants[v], defaultConfig.sizes[s]);
      const str = Object.entries(flattenConfig(config)).map(([k, val]) => `${k}: ${val}`).join('; ');
      table += `<td style="padding: 12px; border: 1px solid #ddd;"><input class="input" type="text" style="${str}" placeholder="Текст"></td>`;
    });
    table += '</tr>';
  });
  table += '</tbody></table></div>';
  return table;
};
VariantSizeMatrix.storyName = 'Матрица комбинаций';

export const EventsDemo = () => {
  const cssVars = flattenConfig(defaultConfig.defaults);
  const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  return `
    <div style="padding: 20px; max-width: 500px;">
      <h3 style="margin-bottom: 12px;">События</h3>
      <p style="color: #666; margin-bottom: 16px;">Фокус, ввод, смена значения — смотрите панель Actions и консоль.</p>
      <input id="events-demo-inp" class="input" type="text" style="${str}" placeholder="Печатайте здесь...">
      <div id="event-log-inp" style="margin-top: 16px; padding: 12px; background: #f5f5f5; border-radius: 8px; font-size: 12px; font-family: monospace;">Лог событий...</div>
      <script>
        (function() {
          var inp = document.getElementById('events-demo-inp');
          var log = document.getElementById('event-log-inp');
          if (!inp || !log) return;
          function addLog(msg) { log.innerHTML = '<div>' + new Date().toLocaleTimeString() + ' - ' + msg + '</div>' + (log.innerHTML.length < 500 ? log.innerHTML : ''); }
          inp.addEventListener('focus', function() { addLog('focus'); });
          inp.addEventListener('blur', function() { addLog('blur'); });
          inp.addEventListener('input', function() { addLog('input'); });
          inp.addEventListener('change', function() { addLog('change'); });
        })();
      </script>
    </div>`;
};
EventsDemo.storyName = 'События';

export const InteractiveEvents = Template.bind({});
InteractiveEvents.args = {
  placeholder: 'Кликните и введите текст',
  label: 'Поле с событиями',
  inputType: 'text',
  variant: 'default',
  size: 'medium',
  showJsonPreview: false
};
InteractiveEvents.storyName = 'Интерактивные события';
