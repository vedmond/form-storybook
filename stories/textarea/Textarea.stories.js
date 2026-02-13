import './Textarea.css';
import defaultConfig from './textarea.config.json';
import { action } from '@storybook/addon-actions';

/**
 * Преобразование JSON-конфигурации Textarea в CSS-переменные
 */
const flattenConfig = (config) => {
  const result = {};
  if (config.colors?.background) result['--textarea-bg'] = config.colors.background;
  if (config.colors?.text) result['--textarea-color'] = config.colors.text;
  if (config.colors?.border) result['--textarea-border-color'] = config.colors.border;
  if (config.colors?.placeholder) result['--textarea-placeholder-color'] = config.colors.placeholder;
  if (config.colors?.focusBorder) result['--textarea-focus-border-color'] = config.colors.focusBorder;
  if (config.typography?.fontSize !== undefined) {
    result['--textarea-font-size'] = typeof config.typography.fontSize === 'number' ? config.typography.fontSize + 'px' : config.typography.fontSize;
  }
  if (config.typography?.fontWeight !== undefined) result['--textarea-font-weight'] = config.typography.fontWeight;
  if (config.typography?.fontFamily) result['--textarea-font-family'] = config.typography.fontFamily;
  if (config.typography?.letterSpacing !== undefined) {
    result['--textarea-letter-spacing'] = typeof config.typography.letterSpacing === 'number' ? config.typography.letterSpacing + 'px' : config.typography.letterSpacing;
  }
  if (config.typography?.lineHeight !== undefined) result['--textarea-line-height'] = config.typography.lineHeight;
  if (config.dimensions?.width !== undefined) {
    result['--textarea-width'] = typeof config.dimensions.width === 'number' ? config.dimensions.width + 'px' : config.dimensions.width;
  }
  if (config.dimensions?.minHeight !== undefined) {
    result['--textarea-min-height'] = typeof config.dimensions.minHeight === 'number' ? config.dimensions.minHeight + 'px' : config.dimensions.minHeight;
  }
  if (config.dimensions?.minWidth !== undefined) {
    result['--textarea-min-width'] = typeof config.dimensions.minWidth === 'number' ? config.dimensions.minWidth + 'px' : config.dimensions.minWidth;
  }
  if (config.dimensions?.maxWidth !== undefined) {
    result['--textarea-max-width'] = config.dimensions.maxWidth === 'none' || config.dimensions.maxWidth === null ? 'none' : (typeof config.dimensions.maxWidth === 'number' ? config.dimensions.maxWidth + 'px' : config.dimensions.maxWidth);
  }
  if (config.dimensions?.maxHeight !== undefined) {
    result['--textarea-max-height'] = config.dimensions.maxHeight === 'none' || config.dimensions.maxHeight === null ? 'none' : (typeof config.dimensions.maxHeight === 'number' ? config.dimensions.maxHeight + 'px' : config.dimensions.maxHeight);
  }
  if (config.dimensions?.padding?.vertical !== undefined) {
    result['--textarea-padding-y'] = typeof config.dimensions.padding.vertical === 'number' ? config.dimensions.padding.vertical + 'px' : config.dimensions.padding.vertical;
  }
  if (config.dimensions?.padding?.horizontal !== undefined) {
    result['--textarea-padding-x'] = typeof config.dimensions.padding.horizontal === 'number' ? config.dimensions.padding.horizontal + 'px' : config.dimensions.padding.horizontal;
  }
  if (config.dimensions?.border?.width !== undefined) {
    result['--textarea-border-width'] = typeof config.dimensions.border.width === 'number' ? config.dimensions.border.width + 'px' : config.dimensions.border.width;
  }
  if (config.dimensions?.border?.radius !== undefined) {
    result['--textarea-border-radius'] = typeof config.dimensions.border.radius === 'number' ? config.dimensions.border.radius + 'px' : config.dimensions.border.radius;
  }
  if (config.dimensions?.border?.style) result['--textarea-border-style'] = config.dimensions.border.style;
  if (config.dimensions?.resize) result['--textarea-resize'] = config.dimensions.resize;
  if (config.effects?.shadow) result['--textarea-shadow'] = config.effects.shadow;
  if (config.effects?.focusShadow) result['--textarea-focus-shadow'] = config.effects.focusShadow;
  if (config.effects?.transition) result['--textarea-transition'] = config.effects.transition;
  if (config.states?.disabled?.opacity !== undefined) result['--textarea-disabled-opacity'] = config.states.disabled.opacity;
  if (config.states?.disabled?.cursor) result['--textarea-disabled-cursor'] = config.states.disabled.cursor;
  if (config.states?.readOnly?.opacity !== undefined) result['--textarea-readonly-opacity'] = config.states.readOnly.opacity;
  if (config.states?.readOnly?.cursor) result['--textarea-readonly-cursor'] = config.states.readOnly.cursor;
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

export default {
  title: 'UI/Textarea с JSON-конфигурацией',
  parameters: {
    jsonConfig: defaultConfig,
    docs: {
      description: {
        component: 'Настраиваемое поле ввода текста. Конфигурация из JSON, стили через CSS Custom Properties.'
      }
    }
  },
  argTypes: {
    placeholder: { control: 'text', description: 'Подсказка', table: { category: 'Основные' } },
    value: { control: 'text', description: 'Начальный текст', table: { category: 'Основные' } },
    label: { control: 'text', description: 'Подпись над полем', table: { category: 'Основные' } },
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
    backgroundColor: { control: 'color', table: { category: 'Цвета' } },
    textColor: { control: 'color', table: { category: 'Цвета' } },
    borderColor: { control: 'color', table: { category: 'Цвета' } },
    placeholderColor: { control: 'color', table: { category: 'Цвета' } },
    focusBorderColor: { control: 'color', table: { category: 'Цвета' } },
    fontSize: { control: { type: 'range', min: 12, max: 24, step: 1 }, table: { category: 'Типографика' } },
    fontWeight: { control: 'select', options: [400, 500, 600], table: { category: 'Типографика' } },
    lineHeight: { control: { type: 'range', min: 1.2, max: 2, step: 0.1 }, table: { category: 'Типографика' } },
    borderRadius: { control: { type: 'range', min: 0, max: 24, step: 1 }, table: { category: 'Геометрия' } },
    paddingVertical: { control: { type: 'range', min: 4, max: 32, step: 2 }, table: { category: 'Геометрия' } },
    paddingHorizontal: { control: { type: 'range', min: 8, max: 48, step: 2 }, table: { category: 'Геометрия' } },
    borderWidth: { control: { type: 'range', min: 0, max: 6, step: 1 }, table: { category: 'Геометрия' } },
    minHeight: { control: { type: 'range', min: 60, max: 300, step: 20 }, table: { category: 'Размеры' } },
    resize: { control: 'select', options: ['none', 'both', 'horizontal', 'vertical'], table: { category: 'Размеры' } },
    disabled: { control: 'boolean', table: { category: 'Состояния' } },
    readOnly: { control: 'boolean', table: { category: 'Состояния' } },
    rows: { control: { type: 'number', min: 2, max: 20 }, table: { category: 'Поведение' } },
    maxLength: { control: { type: 'number', min: 0, max: 1000 }, table: { category: 'Поведение' } },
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
  if (args.lineHeight !== undefined) { mergedConfig.typography = mergedConfig.typography || {}; mergedConfig.typography.lineHeight = args.lineHeight; }
  if (args.borderRadius !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.border = mergedConfig.dimensions.border || {}; mergedConfig.dimensions.border.radius = args.borderRadius; }
  if (args.paddingVertical !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.padding = mergedConfig.dimensions.padding || {}; mergedConfig.dimensions.padding.vertical = args.paddingVertical; }
  if (args.paddingHorizontal !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.padding = mergedConfig.dimensions.padding || {}; mergedConfig.dimensions.padding.horizontal = args.paddingHorizontal; }
  if (args.borderWidth !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.border = mergedConfig.dimensions.border || {}; mergedConfig.dimensions.border.width = args.borderWidth; }
  if (args.minHeight !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.minHeight = args.minHeight; }
  if (args.resize !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.resize = args.resize; }
  const cssVars = flattenConfig(mergedConfig);
  const cssVarsString = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  const textareaId = 'ta-' + Math.random().toString(36).slice(2, 9);
  const disabledAttr = args.disabled ? 'disabled' : '';
  const readonlyAttr = args.readOnly ? 'readonly' : '';
  const rowsAttr = args.rows ? `rows="${args.rows}"` : '';
  const maxLengthAttr = args.maxLength ? `maxlength="${args.maxLength}"` : '';
  const requiredAttr = args.required ? 'required' : '';
  const labelHtml = args.label ? `<label for="${textareaId}" style="display:block;margin-bottom:8px;font-size:14px;color:#333;">${args.label}</label>` : '';
  const textareaHtml = `<textarea id="${textareaId}" class="textarea" placeholder="${(args.placeholder || '').replace(/"/g, '&quot;')}" ${rowsAttr} ${maxLengthAttr} ${requiredAttr} ${disabledAttr} ${readonlyAttr} style="${cssVarsString}">${(args.value || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>`;
  const scriptHtml = `
    <script>
      (function() {
        var el = document.getElementById('${textareaId}');
        if (!el) return;
        el.addEventListener('focus', function() { console.log('Textarea focused'); });
        el.addEventListener('blur', function() { console.log('Textarea blurred'); });
        el.addEventListener('input', function() { console.log('Textarea input'); });
        el.addEventListener('change', function() { console.log('Textarea changed'); });
      })();
    </script>`;
  const html = `<div style="max-width: 500px;">${labelHtml}${textareaHtml}${scriptHtml}</div>`;
  if (args.showJsonPreview) {
    return `<div>${html}<div class="textarea__json-preview">${JSON.stringify({ variant: args.variant, size: args.size, preset: args.preset, disabled: args.disabled, readOnly: args.readOnly }, null, 2)}</div></div>`;
  }
  return html;
};

export const Playground = Template.bind({});
Playground.args = {
  placeholder: 'Введите текст...',
  value: '',
  label: 'Комментарий',
  variant: 'default',
  size: 'medium',
  preset: 'none',
  disabled: false,
  readOnly: false,
  rows: 4,
  maxLength: 0,
  required: false,
  showJsonPreview: false
};
Playground.storyName = 'Playground (Песочница)';

export const AllVariants = () => {
  const items = Object.entries(defaultConfig.variants).map(([key, variant]) => {
    const config = deepMerge(JSON.parse(JSON.stringify(defaultConfig.defaults)), variant);
    const cssVars = flattenConfig(config);
    const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
    return `<div style="margin-bottom: 20px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${key}</div><textarea class="textarea" placeholder="${variant.name}" style="${str}" rows="3"></textarea></div>`;
  }).join('');
  return `<div style="padding: 20px; max-width: 400px;">${items}</div>`;
};
AllVariants.storyName = 'Все варианты';

export const AllSizes = () => {
  const items = Object.entries(defaultConfig.sizes).map(([key, size]) => {
    const config = deepMerge(JSON.parse(JSON.stringify(defaultConfig.defaults)), size);
    const cssVars = flattenConfig(config);
    const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
    return `<div style="margin-bottom: 20px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${key}</div><textarea class="textarea" placeholder="${size.name}" style="${str}" rows="2"></textarea></div>`;
  }).join('');
  return `<div style="padding: 20px; max-width: 400px;">${items}</div>`;
};
AllSizes.storyName = 'Все размеры';

export const AllPresets = () => {
  const items = defaultConfig.presets.map(preset => {
    const config = deepMerge(JSON.parse(JSON.stringify(defaultConfig.defaults)), preset);
    const cssVars = flattenConfig(config);
    const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
    return `<div style="margin-bottom: 20px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${preset.name}</div><textarea class="textarea" placeholder="${preset.name}" style="${str}" rows="3"></textarea></div>`;
  }).join('');
  return `<div style="padding: 20px; max-width: 400px;">${items}</div>`;
};
AllPresets.storyName = 'Пресеты';

export const States = () => {
  const cssVars = flattenConfig(defaultConfig.defaults);
  const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  return `
    <div style="padding: 20px; max-width: 400px;">
      <div style="margin-bottom: 16px;"><strong>Default</strong><textarea class="textarea" placeholder="Обычное поле" style="${str}" rows="3"></textarea></div>
      <div style="margin-bottom: 16px;"><strong>Disabled</strong><textarea class="textarea" placeholder="Неактивное" style="${str}" rows="2" disabled></textarea></div>
      <div style="margin-bottom: 16px;"><strong>Readonly</strong><textarea class="textarea" style="${str}" rows="2" readonly>Только для чтения</textarea></div>
    </div>`;
};
States.storyName = 'Состояния';

export const JSONExportView = () => {
  const configString = JSON.stringify(defaultConfig, null, 2);
  return `
    <div style="padding: 20px; max-width: 1200px;">
      <h3>Экспорт конфигурации Textarea</h3>
      <p style="color: #666; margin-bottom: 20px;">Полная JSON-конфигурация. Скопируйте и используйте в своих проектах.</p>
      <button type="button" onclick="navigator.clipboard.writeText(document.getElementById('json-config-ta').textContent); this.textContent='Скопировано!'; setTimeout(() => this.textContent='Копировать JSON', 2000)" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать JSON</button>
      <pre id="json-config-ta" style="background: #f5f5f5; padding: 20px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd;">${configString}</pre>
    </div>`;
};
JSONExportView.storyName = 'Экспорт JSON';

const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const getTextareaCssContent = () => {
  return `.textarea {
  --textarea-bg: #FFFFFF;
  --textarea-color: #333333;
  --textarea-border-color: #CCCCCC;
  --textarea-placeholder-color: #999999;
  --textarea-focus-border-color: #1E88E5;
  --textarea-border-width: 1px;
  --textarea-border-style: solid;
  --textarea-border-radius: 8px;
  --textarea-font-size: 16px;
  --textarea-font-weight: 400;
  --textarea-font-family: Arial, sans-serif;
  --textarea-letter-spacing: 0;
  --textarea-line-height: 1.5;
  --textarea-padding-y: 12px;
  --textarea-padding-x: 16px;
  --textarea-width: 100%;
  --textarea-min-height: 120px;
  --textarea-min-width: 200px;
  --textarea-max-width: none;
  --textarea-max-height: none;
  --textarea-shadow: 0px 1px 3px rgba(0, 0, 0, 0.08);
  --textarea-focus-shadow: 0px 0px 0px 3px rgba(30, 136, 229, 0.2);
  --textarea-transition: all 0.2s ease;
  --textarea-disabled-opacity: 0.6;
  --textarea-disabled-cursor: not-allowed;
  --textarea-readonly-opacity: 0.9;
  --textarea-readonly-cursor: default;
  --textarea-resize: vertical;
  background-color: var(--textarea-bg);
  color: var(--textarea-color);
  border: var(--textarea-border-width) var(--textarea-border-style) var(--textarea-border-color);
  border-radius: var(--textarea-border-radius);
  font-size: var(--textarea-font-size);
  font-weight: var(--textarea-font-weight);
  font-family: var(--textarea-font-family);
  letter-spacing: var(--textarea-letter-spacing);
  line-height: var(--textarea-line-height);
  padding: var(--textarea-padding-y) var(--textarea-padding-x);
  width: var(--textarea-width);
  min-height: var(--textarea-min-height);
  min-width: var(--textarea-min-width);
  max-width: var(--textarea-max-width);
  max-height: var(--textarea-max-height);
  box-shadow: var(--textarea-shadow);
  transition: var(--textarea-transition);
  resize: var(--textarea-resize);
  display: block;
  box-sizing: border-box;
  outline: none;
}
.textarea::placeholder { color: var(--textarea-placeholder-color); }
.textarea:focus { border-color: var(--textarea-focus-border-color); box-shadow: var(--textarea-focus-shadow); }
.textarea:disabled, .textarea[disabled] { opacity: var(--textarea-disabled-opacity); cursor: var(--textarea-disabled-cursor); pointer-events: none; }
.textarea[readonly] { opacity: var(--textarea-readonly-opacity); cursor: var(--textarea-readonly-cursor); }`;
};

export const CodeToCopy = () => {
  const htmlCode = `<!-- Подключите Textarea.css (вкладка CSS), затем: -->
<textarea class="textarea" placeholder="Введите текст..."></textarea>

<!-- С кастомными переменными: -->
<textarea class="textarea" style="--textarea-min-height: 80px; --textarea-border-radius: 12px;" placeholder="Компактное поле"></textarea>`;
  const cssCode = getTextareaCssContent();
  const jsonCode = JSON.stringify(defaultConfig, null, 2);
  const htmlEscaped = escapeHtml(htmlCode);
  const cssEscaped = escapeHtml(cssCode);
  const jsonEscaped = escapeHtml(jsonCode);
  const containerId = 'code-copy-ta-' + Math.random().toString(36).slice(2, 9);
  const tabHtmlId = containerId + '-html';
  const tabCssId = containerId + '-css';
  const tabJsonId = containerId + '-json';
  const defaultCssVars = flattenConfig(defaultConfig.defaults);
  const defaultCssString = Object.entries(defaultCssVars).map(([k, v]) => `${k}: ${v}`).join('; ');

  return `
    <div id="${containerId}" style="padding: 20px; max-width: 1200px;">
      <h3 style="margin-bottom: 8px;">Код для копирования (Textarea)</h3>
      <p style="color: #666; margin-bottom: 20px;">Выберите вкладку и нажмите «Копировать».</p>
      <div style="display: flex; gap: 4px; margin-bottom: 16px; border-bottom: 1px solid #ddd;">
        <button type="button" data-tab="html" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-bottom: none; border-radius: 8px 8px 0 0; background: #1E88E5; color: white; font-weight: 600;">HTML</button>
        <button type="button" data-tab="css" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-bottom: none; border-radius: 8px 8px 0 0; background: #e0e0e0; color: #333;">CSS</button>
        <button type="button" data-tab="json" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-bottom: none; border-radius: 8px 8px 0 0; background: #e0e0e0; color: #333;">JSON</button>
      </div>
      <div id="${tabHtmlId}" class="code-tab-content" style="display: block;">
        <p style="color: #666; margin-bottom: 8px;">Пример:</p>
        <div style="margin-bottom: 16px;"><textarea class="textarea" style="${defaultCssString}" placeholder="Введите текст..." rows="3"></textarea></div>
        <p style="color: #666; margin-bottom: 12px;">HTML для вставки:</p>
        <button type="button" class="copy-btn" data-copy="html" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать HTML</button>
        <pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd; margin: 0; font-size: 13px;"><code>${htmlEscaped}</code></pre>
      </div>
      <div id="${tabCssId}" class="code-tab-content" style="display: none;">
        <p style="color: #666; margin-bottom: 12px;">Сохраните в <code>Textarea.css</code> и подключите на странице.</p>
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
      table += `<td style="padding: 12px; border: 1px solid #ddd;"><textarea class="textarea" style="${str}" rows="2" placeholder="Текст"></textarea></td>`;
    });
    table += '</tr>';
  });
  table += '</tbody></table></div>';
  return table;
};
VariantSizeMatrix.storyName = 'Матрица комбинаций';

export const CustomSizes = () => {
  const base = defaultConfig.defaults;
  const examples = [
    { minHeight: 60, label: '60px' },
    { minHeight: 120, label: '120px' },
    { minHeight: 200, label: '200px' }
  ];
  const items = examples.map(({ minHeight, label }) => {
    const config = JSON.parse(JSON.stringify(base));
    config.dimensions.minHeight = minHeight;
    const str = Object.entries(flattenConfig(config)).map(([k, v]) => `${k}: ${v}`).join('; ');
    return `<div style="margin-bottom: 16px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">min-height: ${label}</div><textarea class="textarea" style="${str}" placeholder="${label}"></textarea></div>`;
  }).join('');
  return `<div style="padding: 20px; max-width: 400px;">${items}</div>`;
};
CustomSizes.storyName = 'Кастомные размеры';

export const EventsDemo = () => {
  const cssVars = flattenConfig(defaultConfig.defaults);
  const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  return `
    <div style="padding: 20px; max-width: 500px;">
      <h3 style="margin-bottom: 12px;">События</h3>
      <p style="color: #666; margin-bottom: 16px;">Фокус, ввод, смена значения — смотрите панель Actions и консоль.</p>
      <textarea id="events-demo-ta" class="textarea" style="${str}" placeholder="Печатайте здесь..." rows="4"></textarea>
      <div id="event-log-ta" style="margin-top: 16px; padding: 12px; background: #f5f5f5; border-radius: 8px; font-size: 12px; font-family: monospace;">Лог событий...</div>
      <script>
        (function() {
          var ta = document.getElementById('events-demo-ta');
          var log = document.getElementById('event-log-ta');
          if (!ta || !log) return;
          function addLog(msg) { log.innerHTML = '<div>' + new Date().toLocaleTimeString() + ' - ' + msg + '</div>' + (log.innerHTML.length < 500 ? log.innerHTML : ''); }
          ta.addEventListener('focus', function() { addLog('focus'); });
          ta.addEventListener('blur', function() { addLog('blur'); });
          ta.addEventListener('input', function() { addLog('input'); });
          ta.addEventListener('change', function() { addLog('change'); });
        })();
      </script>
    </div>`;
};
EventsDemo.storyName = 'События';

export const InteractiveEvents = Template.bind({});
InteractiveEvents.args = {
  placeholder: 'Кликните и введите текст',
  label: 'Поле с событиями',
  variant: 'default',
  size: 'medium',
  showJsonPreview: false
};
InteractiveEvents.storyName = 'Интерактивные события';
