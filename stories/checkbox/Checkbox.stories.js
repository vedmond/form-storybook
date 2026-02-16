import './Checkbox.css';
import defaultConfig from './checkbox.config.json';

/**
 * Преобразование JSON-конфигурации Checkbox в CSS-переменные
 */
const flattenConfig = (config) => {
  const result = {};
  if (config.colors?.border) result['--checkbox-border-color'] = config.colors.border;
  if (config.colors?.fill) result['--checkbox-fill-color'] = config.colors.fill;
  if (config.colors?.focusRing) result['--checkbox-focus-ring'] = config.colors.focusRing;
  if (config.colors?.label) result['--checkbox-label-color'] = config.colors.label;
  if (config.dimensions?.boxSize !== undefined) {
    result['--checkbox-size'] = typeof config.dimensions.boxSize === 'number'
      ? config.dimensions.boxSize + 'px'
      : config.dimensions.boxSize;
  }
  if (config.dimensions?.borderWidth !== undefined) {
    result['--checkbox-border-width'] = typeof config.dimensions.borderWidth === 'number'
      ? config.dimensions.borderWidth + 'px'
      : config.dimensions.borderWidth;
  }
  if (config.dimensions?.gap !== undefined) {
    result['--checkbox-gap'] = typeof config.dimensions.gap === 'number'
      ? config.dimensions.gap + 'px'
      : config.dimensions.gap;
  }
  if (config.dimensions?.groupGap !== undefined) {
    result['--checkbox-group-gap'] = typeof config.dimensions.groupGap === 'number'
      ? config.dimensions.groupGap + 'px'
      : config.dimensions.groupGap;
  }
  const boxSize = config.dimensions?.boxSize ?? 20;
  const borderWidth = config.dimensions?.borderWidth ?? 2;
  const checkWidth = Math.round(boxSize * 0.3);
  const checkHeight = Math.round(boxSize * 0.55);
  const checkStroke = Math.max(1, borderWidth);
  result['--checkbox-check-width'] = checkWidth + 'px';
  result['--checkbox-check-height'] = checkHeight + 'px';
  result['--checkbox-check-stroke'] = checkStroke + 'px';
  result['--checkbox-check-margin-left'] = (-checkWidth / 2) + 'px';
  result['--checkbox-check-margin-top'] = (-checkHeight / 2) + 'px';
  if (config.dimensions?.radius !== undefined) {
    result['--checkbox-radius'] = typeof config.dimensions.radius === 'number'
      ? config.dimensions.radius + 'px'
      : config.dimensions.radius;
  }
  if (config.typography?.fontSize !== undefined) {
    result['--checkbox-label-font-size'] = typeof config.typography.fontSize === 'number'
      ? config.typography.fontSize + 'px'
      : config.typography.fontSize;
  }
  if (config.typography?.fontWeight !== undefined) result['--checkbox-label-font-weight'] = config.typography.fontWeight;
  if (config.typography?.fontFamily) result['--checkbox-label-font-family'] = config.typography.fontFamily;
  if (config.effects?.transition) result['--checkbox-transition'] = config.effects.transition;
  if (config.states?.disabled?.opacity !== undefined) result['--checkbox-disabled-opacity'] = config.states.disabled.opacity;
  if (config.states?.disabled?.cursor) result['--checkbox-disabled-cursor'] = config.states.disabled.cursor;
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

const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Парсит checkedValues из args: строка "opt1,opt2" или массив */
const parseCheckedValues = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === 'string' && value.trim()) return value.split(',').map(s => s.trim()).filter(Boolean);
  return [];
};

export default {
  title: 'UI/Checkbox с JSON-конфигурацией',
  parameters: {
    jsonConfig: defaultConfig,
    docs: {
      description: {
        component: 'Настраиваемый чекбокс: размер квадрата, обводка, галочка, позиция лейбла. Группа чекбоксов — общий name, массив options, множественный выбор через checkedValues.'
      }
    }
  },
  args: {
    labelPosition: 'right',
    showCheckmark: true
  },
  argTypes: {
    labelPosition: {
      control: { type: 'select' },
      options: ['left', 'right', 'none'],
      description: 'Позиция лейбла относительно квадрата',
      table: { category: 'Основные' }
    },
    showCheckmark: {
      control: 'boolean',
      description: 'Показывать галочку при выборе',
      table: { category: 'Основные' }
    },
    groupName: {
      control: 'text',
      description: 'name группы (общий для всех в группе)',
      table: { category: 'Группа' }
    },
    optionCount: {
      control: { type: 'number', min: 1, max: 10, step: 1 },
      description: 'Количество опций в группе',
      table: { category: 'Группа' }
    },
    checkedValuesStr: {
      control: 'text',
      description: 'Выбранные value через запятую (opt1, opt2)',
      table: { category: 'Группа' }
    },
    variant: {
      control: 'select',
      options: Object.keys(defaultConfig.variants),
      table: { category: 'Стили' }
    },
    size: {
      control: 'radio',
      options: Object.keys(defaultConfig.sizes),
      table: { category: 'Размеры' }
    },
    preset: {
      control: 'select',
      options: ['none', ...defaultConfig.presets.map(p => p.name.toLowerCase().replace(/\s+/g, '-'))],
      table: { category: 'Пресеты' }
    },
    boxSize: {
      control: { type: 'number', min: 12, max: 40, step: 2 },
      table: { category: 'Размеры квадрата' }
    },
    borderWidth: {
      control: { type: 'number', min: 1, max: 6, step: 0.5 },
      table: { category: 'Размеры квадрата' }
    },
    borderColor: { control: 'color', table: { category: 'Цвета' } },
    fillColor: { control: 'color', table: { category: 'Цвета' } },
    labelColor: { control: 'color', table: { category: 'Цвета' } },
    disabled: { control: 'boolean', table: { category: 'Состояния' } },
    showJsonPreview: { control: 'boolean', table: { category: 'Отладка' } }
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
  if (args.borderColor) { mergedConfig.colors = mergedConfig.colors || {}; mergedConfig.colors.border = args.borderColor; }
  if (args.fillColor) { mergedConfig.colors = mergedConfig.colors || {}; mergedConfig.colors.fill = args.fillColor; }
  if (args.labelColor) { mergedConfig.colors = mergedConfig.colors || {}; mergedConfig.colors.label = args.labelColor; }
  if (args.boxSize !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.boxSize = args.boxSize; }
  if (args.borderWidth !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.borderWidth = args.borderWidth; }
  if (args.labelPosition !== undefined) mergedConfig.labelPosition = args.labelPosition;
  if (args.showCheckmark !== undefined) mergedConfig.appearance = mergedConfig.appearance || {}; mergedConfig.appearance.showCheckmark = args.showCheckmark;

  const options = args.options && Array.isArray(args.options) && args.options.length > 0
    ? args.options
    : (mergedConfig.options && mergedConfig.options.length > 0
      ? mergedConfig.options
      : (() => {
          const n = Math.max(1, Math.min(10, Number(args.optionCount) || 3));
          return Array.from({ length: n }, (_, i) => ({ value: `opt${i + 1}`, label: `Вариант ${i + 1}` }));
        })());
  const groupName = args.groupName || mergedConfig.groupName || 'checkbox-group-' + Math.random().toString(36).slice(2, 9);
  const checkedValues = args.checkedValuesStr !== undefined && args.checkedValuesStr !== ''
    ? parseCheckedValues(args.checkedValuesStr)
    : (Array.isArray(mergedConfig.checkedValues) ? mergedConfig.checkedValues : []);

  const cssVars = flattenConfig(mergedConfig);
  const cssVarsString = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  const labelPosition = mergedConfig.labelPosition || 'right';
  const showCheckmark = mergedConfig.appearance?.showCheckmark !== false;
  const noCheckmarkClass = showCheckmark ? '' : ' checkbox--no-checkmark';
  const wrapClassLeft = labelPosition === 'left' ? ' checkbox-wrap--label-left' : '';
  const wrapClassNoLabel = labelPosition === 'none' ? ' checkbox-wrap--no-label' : '';
  const disabledAttr = args.disabled ? ' disabled' : '';

  const groupId = 'cb-' + Math.random().toString(36).slice(2, 9);
  const items = options.map((opt, i) => {
    const id = `${groupId}-${i}`;
    const checked = checkedValues.includes(opt.value) ? ' checked' : '';
    const labelText = escapeHtml(opt.label || opt.value || '');
    return `<label class="checkbox-wrap${wrapClassLeft}${wrapClassNoLabel}" style="${cssVarsString}" for="${id}">
  <input type="checkbox" class="checkbox${noCheckmarkClass}" id="${id}" name="${groupName}" value="${escapeHtml(opt.value)}"${checked}${disabledAttr} style="${cssVarsString}">
  <span class="checkbox-label__text">${labelText}</span>
</label>`;
  }).join('\n');

  const html = `<div class="checkbox-group" style="${cssVarsString}">${items}</div>`;
  if (args.showJsonPreview) {
    return `<div>${html}<div class="checkbox__json-preview">${JSON.stringify({ labelPosition, showCheckmark, options: options.length, groupName, checkedValues }, null, 2)}</div></div>`;
  }
  return html;
};

export const Playground = Template.bind({});
Playground.args = {
  labelPosition: 'right',
  showCheckmark: true,
  groupName: 'checkbox-group',
  optionCount: 3,
  checkedValuesStr: 'opt1',
  variant: 'default',
  size: 'medium',
  preset: 'none',
  disabled: false,
  showJsonPreview: false
};
Playground.storyName = 'Playground (Песочница)';

export const AllVariants = () => {
  const opts = [{ value: 'v', label: 'Вариант' }];
  const items = Object.entries(defaultConfig.variants).map(([key, variant]) => {
    const config = deepMerge(JSON.parse(JSON.stringify(defaultConfig.defaults)), variant);
    config.options = opts;
    const cssVars = flattenConfig(config);
    const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
    const name = 'av-' + key.replace(/\s/g, '');
    return `<div style="margin-bottom: 16px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${key}</div><label class="checkbox-wrap" style="${str}"><input type="checkbox" class="checkbox" name="${name}" value="v" style="${str}"><span class="checkbox-label__text">${variant.name}</span></label></div>`;
  }).join('');
  return `<div style="padding: 20px;">${items}</div>`;
};
AllVariants.storyName = 'Все варианты';

export const AllSizes = () => {
  const opts = [{ value: 's', label: 'Размер' }];
  const items = Object.entries(defaultConfig.sizes).map(([key, size]) => {
    const config = deepMerge(JSON.parse(JSON.stringify(defaultConfig.defaults)), size);
    config.options = opts;
    const cssVars = flattenConfig(config);
    const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
    const name = 'as-' + key.replace(/\s/g, '');
    return `<div style="margin-bottom: 16px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${key}</div><label class="checkbox-wrap" style="${str}"><input type="checkbox" class="checkbox" name="${name}" value="s" style="${str}"><span class="checkbox-label__text">${size.name}</span></label></div>`;
  }).join('');
  return `<div style="padding: 20px;">${items}</div>`;
};
AllSizes.storyName = 'Все размеры';

export const AllPresets = () => {
  const opts = [{ value: 'p', label: 'Пресет' }];
  const items = defaultConfig.presets.map(preset => {
    const config = deepMerge(JSON.parse(JSON.stringify(defaultConfig.defaults)), preset);
    config.options = opts;
    const cssVars = flattenConfig(config);
    const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
    const noCheck = config.appearance?.showCheckmark === false ? ' checkbox--no-checkmark' : '';
    const name = 'ap-' + preset.name.replace(/\s/g, '');
    return `<div style="margin-bottom: 16px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${preset.name}</div><label class="checkbox-wrap" style="${str}"><input type="checkbox" class="checkbox${noCheck}" name="${name}" value="p" checked style="${str}"><span class="checkbox-label__text">${preset.name}</span></label></div>`;
  }).join('');
  return `<div style="padding: 20px;">${items}</div>`;
};
AllPresets.storyName = 'Пресеты';

export const LabelPositions = () => {
  const base = JSON.parse(JSON.stringify(defaultConfig.defaults));
  const opts = [{ value: 'a', label: 'Лейбл' }];
  const positions = [
    { key: 'right', label: 'Лейбл справа', config: { ...base, labelPosition: 'right' } },
    { key: 'left', label: 'Лейбл слева', config: { ...base, labelPosition: 'left' } },
    { key: 'none', label: 'Без лейбла', config: { ...base, labelPosition: 'none' } }
  ];
  const items = positions.map(({ key, label, config }) => {
    config.options = opts;
    const cssVars = flattenConfig(config);
    const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
    const wrapLeft = key === 'left' ? ' checkbox-wrap--label-left' : '';
    const wrapNoLabel = key === 'none' ? ' checkbox-wrap--no-label' : '';
    return `<div style="margin-bottom: 20px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${label}</div><label class="checkbox-wrap${wrapLeft}${wrapNoLabel}" style="${str}"><input type="checkbox" class="checkbox" name="lp-${key}" value="a" style="${str}"><span class="checkbox-label__text">Лейбл</span></label></div>`;
  }).join('');
  return `<div style="padding: 20px;">${items}</div>`;
};
LabelPositions.storyName = 'Позиции лейбла';

export const States = () => {
  const cssVars = flattenConfig(defaultConfig.defaults);
  const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  return `
    <div style="padding: 20px;">
      <div style="margin-bottom: 16px;"><strong>Default</strong><br><label class="checkbox-wrap" style="${str}"><input type="checkbox" class="checkbox" name="st-default" value="a" style="${str}"><span class="checkbox-label__text">Не выбрано</span></label></div>
      <div style="margin-bottom: 16px;"><strong>Checked</strong><br><label class="checkbox-wrap" style="${str}"><input type="checkbox" class="checkbox" name="st-checked" value="b" checked style="${str}"><span class="checkbox-label__text">Выбрано</span></label></div>
      <div style="margin-bottom: 16px;"><strong>Disabled</strong><br><label class="checkbox-wrap" style="${str}"><input type="checkbox" class="checkbox" name="st-disabled" value="c" disabled style="${str}"><span class="checkbox-label__text">Отключено</span></label></div>
    </div>`;
};
States.storyName = 'Состояния';

export const GroupDemo = () => {
  const options = defaultConfig.defaults.options;
  const config = JSON.parse(JSON.stringify(defaultConfig.defaults));
  const cssVars = flattenConfig(config);
  const cssStr = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  const name = 'group-demo';
  const checkedSet = new Set(config.checkedValues || []);
  const items = options.map((opt, i) => {
    const id = `gd-${i}`;
    const checked = checkedSet.has(opt.value) ? ' checked' : '';
    return `<label class="checkbox-wrap" style="${cssStr}" for="${id}"><input type="checkbox" class="checkbox" id="${id}" name="${name}" value="${escapeHtml(opt.value)}"${checked} style="${cssStr}"><span class="checkbox-label__text">${escapeHtml(opt.label)}</span></label>`;
  }).join('');
  return `<div style="padding: 20px;"><p style="margin-bottom: 12px; color: #666;">Группа с общим name — можно выбрать несколько:</p><div class="checkbox-group" style="${cssStr}">${items}</div></div>`;
};
GroupDemo.storyName = 'Группа чекбоксов';

export const JSONExportView = () => {
  const configString = JSON.stringify(defaultConfig, null, 2);
  return `
    <div style="padding: 20px; max-width: 1200px;">
      <h3>Экспорт конфигурации Checkbox</h3>
      <p style="color: #666; margin-bottom: 20px;">Полная JSON-конфигурация. Скопируйте и используйте в своих проектах.</p>
      <button type="button" onclick="navigator.clipboard.writeText(document.getElementById('json-config-checkbox').textContent); this.textContent='Скопировано!'; setTimeout(() => this.textContent='Копировать JSON', 2000)" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать JSON</button>
      <pre id="json-config-checkbox" style="background: #f5f5f5; padding: 20px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd;">${configString}</pre>
    </div>`;
};
JSONExportView.storyName = 'Экспорт JSON';

const getCheckboxCssContent = () => `.checkbox-wrap {
  display: inline-flex;
  align-items: center;
  gap: var(--checkbox-gap, 10px);
  cursor: pointer;
  font-family: var(--checkbox-label-font-family, Arial, sans-serif);
  font-size: var(--checkbox-label-font-size, 16px);
  font-weight: var(--checkbox-label-font-weight, 400);
  color: var(--checkbox-label-color, #333333);
}
.checkbox-wrap--label-left { flex-direction: row-reverse; }
.checkbox { appearance: none; margin: 0; width: var(--checkbox-size, 20px); height: var(--checkbox-size, 20px);
  border: var(--checkbox-border-width, 2px) solid var(--checkbox-border-color, #333);
  border-radius: var(--checkbox-radius, 4px); background: transparent; box-sizing: border-box; cursor: pointer;
  position: relative; }
.checkbox::after { content: ""; position: absolute; left: 50%; top: 50%;
  width: var(--checkbox-check-width, 6px); height: var(--checkbox-check-height, 11px);
  margin-left: var(--checkbox-check-margin-left, -4px); margin-top: var(--checkbox-check-margin-top, -7px);
  border-left: var(--checkbox-check-stroke, 2px) solid var(--checkbox-fill-color, #1E88E5);
  border-bottom: var(--checkbox-check-stroke, 2px) solid var(--checkbox-fill-color, #1E88E5);
  transform: rotate(-45deg); opacity: 0; transition: 0.2s; }
.checkbox:checked::after { opacity: 1; }
.checkbox.checkbox--no-checkmark:checked::after { display: none; }
.checkbox:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--checkbox-focus-ring); }
.checkbox:disabled { opacity: var(--checkbox-disabled-opacity, 0.6); cursor: not-allowed; }
.checkbox-group { display: flex; flex-direction: column; gap: var(--checkbox-group-gap, 12px); }`;

export const CodeToCopy = () => {
  const htmlCode = `<!-- Группа чекбоксов с общим name -->
<div class="checkbox-group">
  <label class="checkbox-wrap">
    <input type="checkbox" class="checkbox" name="choice" value="a">
    <span class="checkbox-label__text">Вариант A</span>
  </label>
  <label class="checkbox-wrap">
    <input type="checkbox" class="checkbox" name="choice" value="b" checked>
    <span class="checkbox-label__text">Вариант B</span>
  </label>
</div>`;
  const cssCode = getCheckboxCssContent();
  const jsonCode = JSON.stringify(defaultConfig, null, 2);
  const containerId = 'code-checkbox-' + Math.random().toString(36).slice(2, 9);
  const defaultCssVars = flattenConfig(defaultConfig.defaults);
  const defaultCssString = Object.entries(defaultCssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  return `
    <div id="${containerId}" style="padding: 20px; max-width: 1200px;">
      <h3>Код для копирования (Checkbox)</h3>
      <p style="color: #666; margin-bottom: 20px;">Выберите вкладку и нажмите «Копировать».</p>
      <div style="display: flex; gap: 4px; margin-bottom: 16px;">
        <button type="button" data-tab="html" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-radius: 8px 8px 0 0; background: #1E88E5; color: white; font-weight: 600;">HTML</button>
        <button type="button" data-tab="css" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-radius: 8px 8px 0 0; background: #e0e0e0; color: #333;">CSS</button>
        <button type="button" data-tab="json" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-radius: 8px 8px 0 0; background: #e0e0e0; color: #333;">JSON</button>
      </div>
      <div data-tab-content="html" style="display: block;"><p style="color: #666; margin-bottom: 8px;">Пример группы:</p><div class="checkbox-group" style="${defaultCssString}"><label class="checkbox-wrap" style="${defaultCssString}"><input type="checkbox" class="checkbox" name="cc" value="1" style="${defaultCssString}"><span class="checkbox-label__text">Вариант 1</span></label><label class="checkbox-wrap" style="${defaultCssString}"><input type="checkbox" class="checkbox" name="cc" value="2" checked style="${defaultCssString}"><span class="checkbox-label__text">Вариант 2</span></label></div><button type="button" class="copy-btn" data-copy="html" style="padding: 8px 16px; margin-top: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать HTML</button><pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; margin-top: 8px; font-size: 13px; overflow-x: auto;">${escapeHtml(htmlCode)}</pre></div>
      <div data-tab-content="css" style="display: none;"><button type="button" class="copy-btn" data-copy="css" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать CSS</button><pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; font-size: 13px; overflow-x: auto;">${escapeHtml(cssCode)}</pre></div>
      <div data-tab-content="json" style="display: none;"><button type="button" class="copy-btn" data-copy="json" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать JSON</button><pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; font-size: 13px; overflow-x: auto;">${escapeHtml(jsonCode)}</pre></div>
      <script>
        (function() {
          var c = document.getElementById('${containerId}');
          var codes = { html: ${JSON.stringify(htmlCode)}, css: ${JSON.stringify(cssCode)}, json: ${JSON.stringify(jsonCode)} };
          c.querySelectorAll('[data-tab]').forEach(function(btn) {
            if (btn.getAttribute('data-tab-content')) return;
            btn.addEventListener('click', function() {
              var t = this.getAttribute('data-tab');
              c.querySelectorAll('[data-tab]').forEach(function(b) { b.style.background = b.getAttribute('data-tab') === t ? '#1E88E5' : '#e0e0e0'; b.style.color = b.getAttribute('data-tab') === t ? 'white' : '#333'; });
              c.querySelectorAll('[data-tab-content]').forEach(function(el) { el.style.display = el.getAttribute('data-tab-content') === t ? 'block' : 'none'; });
            });
          });
          c.querySelectorAll('.copy-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
              var text = codes[btn.getAttribute('data-copy')];
              if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function() { btn.textContent = 'Скопировано!'; setTimeout(function() { btn.textContent = btn.getAttribute('data-copy') === 'html' ? 'Копировать HTML' : (btn.getAttribute('data-copy') === 'css' ? 'Копировать CSS' : 'Копировать JSON'); }, 2000); });
            });
          });
        })();
      </script>
    </div>`;
};
CodeToCopy.storyName = 'Код для копирования';

export const EventsDemo = () => {
  const config = JSON.parse(JSON.stringify(defaultConfig.defaults));
  config.options = [{ value: 'a', label: 'Опция A' }, { value: 'b', label: 'Опция B' }];
  const cssVars = flattenConfig(config);
  const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  const name = 'events-checkbox';
  return `
    <div style="padding: 20px;">
      <h3 style="margin-bottom: 12px;">События</h3>
      <p style="color: #666; margin-bottom: 16px;">Отмечайте чекбоксы и смотрите лог ниже.</p>
      <div class="checkbox-group" style="${str}">
        <label class="checkbox-wrap" style="${str}" for="er-a"><input type="checkbox" class="checkbox" id="er-a" name="${name}" value="a" style="${str}"><span class="checkbox-label__text">Опция A</span></label>
        <label class="checkbox-wrap" style="${str}" for="er-b"><input type="checkbox" class="checkbox" id="er-b" name="${name}" value="b" style="${str}"><span class="checkbox-label__text">Опция B</span></label>
      </div>
      <div id="checkbox-event-log" style="margin-top: 16px; padding: 12px; background: #f5f5f5; border-radius: 8px; font-size: 12px; font-family: monospace;">Лог: отмечайте чекбоксы...</div>
      <script>
        (function() {
          var log = document.getElementById('checkbox-event-log');
          var inputs = document.querySelectorAll('input[name="${name}"]');
          if (!log || !inputs.length) return;
          function addLog(msg) { log.innerHTML = '<div>' + new Date().toLocaleTimeString() + ' - ' + msg + '</div>' + (log.innerHTML.length < 600 ? log.innerHTML : ''); }
          inputs.forEach(function(inp) {
            inp.addEventListener('change', function() { addLog('change: value=' + this.value + ', checked=' + this.checked); });
            inp.addEventListener('focus', function() { addLog('focus: ' + this.value); });
            inp.addEventListener('blur', function() { addLog('blur'); });
          });
        })();
      </script>
    </div>`;
};
EventsDemo.storyName = 'События';
