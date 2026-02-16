import './Radio.css';
import defaultConfig from './radio.config.json';

/**
 * Преобразование JSON-конфигурации Radio в CSS-переменные
 */
const flattenConfig = (config) => {
  const result = {};
  if (config.colors?.border) result['--radio-border-color'] = config.colors.border;
  if (config.colors?.fill) result['--radio-fill-color'] = config.colors.fill;
  if (config.colors?.focusRing) result['--radio-focus-ring'] = config.colors.focusRing;
  if (config.colors?.label) result['--radio-label-color'] = config.colors.label;
  if (config.dimensions?.circleSize !== undefined) {
    result['--radio-size'] = typeof config.dimensions.circleSize === 'number'
      ? config.dimensions.circleSize + 'px'
      : config.dimensions.circleSize;
  }
  if (config.dimensions?.borderWidth !== undefined) {
    result['--radio-border-width'] = typeof config.dimensions.borderWidth === 'number'
      ? config.dimensions.borderWidth + 'px'
      : config.dimensions.borderWidth;
  }
  if (config.dimensions?.gap !== undefined) {
    result['--radio-gap'] = typeof config.dimensions.gap === 'number'
      ? config.dimensions.gap + 'px'
      : config.dimensions.gap;
  }
  if (config.dimensions?.groupGap !== undefined) {
    result['--radio-group-gap'] = typeof config.dimensions.groupGap === 'number'
      ? config.dimensions.groupGap + 'px'
      : config.dimensions.groupGap;
  }
  const circleSize = config.dimensions?.circleSize ?? 20;
  const borderWidth = config.dimensions?.borderWidth ?? 2;
  const dotSize = Math.max(2, (circleSize - 2 * borderWidth) * 0.5);
  result['--radio-dot-size'] = dotSize + 'px';
  if (config.typography?.fontSize !== undefined) {
    result['--radio-label-font-size'] = typeof config.typography.fontSize === 'number'
      ? config.typography.fontSize + 'px'
      : config.typography.fontSize;
  }
  if (config.typography?.fontWeight !== undefined) result['--radio-label-font-weight'] = config.typography.fontWeight;
  if (config.typography?.fontFamily) result['--radio-label-font-family'] = config.typography.fontFamily;
  if (config.effects?.transition) result['--radio-transition'] = config.effects.transition;
  if (config.states?.disabled?.opacity !== undefined) result['--radio-disabled-opacity'] = config.states.disabled.opacity;
  if (config.states?.disabled?.cursor) result['--radio-disabled-cursor'] = config.states.disabled.cursor;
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

export default {
  title: 'UI/Radio с JSON-конфигурацией',
  parameters: {
    jsonConfig: defaultConfig,
    docs: {
      description: {
        component: 'Настраиваемая радиокнопка: размер круга, толщина и цвет обводки, внутренняя заливка, позиция лейбла (слева / справа / без). Группа радио — общий name, массив options.'
      }
    }
  },
  args: {
    labelPosition: 'right',
    showFill: true
  },
  argTypes: {
    labelPosition: {
      control: { type: 'select' },
      options: ['left', 'right', 'none'],
      description: 'Позиция лейбла относительно круга',
      table: { category: 'Основные' }
    },
    showFill: {
      control: 'boolean',
      description: 'Внутренняя закраска при выборе',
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
    checkedValue: {
      control: 'text',
      description: 'value выбранной опции',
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
    circleSize: {
      control: { type: 'number', min: 12, max: 40, step: 2 },
      table: { category: 'Размеры круга' }
    },
    borderWidth: {
      control: { type: 'number', min: 1, max: 6, step: 0.5 },
      table: { category: 'Размеры круга' }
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
  if (args.circleSize !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.circleSize = args.circleSize; }
  if (args.borderWidth !== undefined) { mergedConfig.dimensions = mergedConfig.dimensions || {}; mergedConfig.dimensions.borderWidth = args.borderWidth; }
  if (args.labelPosition !== undefined) mergedConfig.labelPosition = args.labelPosition;
  if (args.showFill !== undefined) mergedConfig.appearance = mergedConfig.appearance || {}; mergedConfig.appearance.showFill = args.showFill;

  const options = args.options && Array.isArray(args.options) && args.options.length > 0
    ? args.options
    : (mergedConfig.options && mergedConfig.options.length > 0
      ? mergedConfig.options
      : (() => {
          const n = Math.max(1, Math.min(10, Number(args.optionCount) || 3));
          return Array.from({ length: n }, (_, i) => ({ value: `opt${i + 1}`, label: `Вариант ${i + 1}` }));
        })());
  const groupName = args.groupName || mergedConfig.groupName || 'radio-group-' + Math.random().toString(36).slice(2, 9);
  const checkedValue = args.checkedValue !== undefined && args.checkedValue !== '' ? args.checkedValue : (mergedConfig.checkedValue || options[0]?.value);

  const cssVars = flattenConfig(mergedConfig);
  const cssVarsString = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  const labelPosition = mergedConfig.labelPosition || 'right';
  const showFill = mergedConfig.appearance?.showFill !== false;
  const noFillClass = showFill ? '' : ' radio--no-fill';
  const wrapClassLeft = labelPosition === 'left' ? ' radio-wrap--label-left' : '';
  const wrapClassNoLabel = labelPosition === 'none' ? ' radio-wrap--no-label' : '';
  const disabledAttr = args.disabled ? ' disabled' : '';

  const groupId = 'rg-' + Math.random().toString(36).slice(2, 9);
  const items = options.map((opt, i) => {
    const id = `${groupId}-${i}`;
    const checked = opt.value === checkedValue ? ' checked' : '';
    const labelText = escapeHtml(opt.label || opt.value || '');
    return `<label class="radio-wrap${wrapClassLeft}${wrapClassNoLabel}" style="${cssVarsString}" for="${id}">
  <input type="radio" class="radio${noFillClass}" id="${id}" name="${groupName}" value="${escapeHtml(opt.value)}"${checked}${disabledAttr} style="${cssVarsString}">
  <span class="radio-label__text">${labelText}</span>
</label>`;
  }).join('\n');

  const html = `<div class="radio-group" style="${cssVarsString}">${items}</div>`;
  if (args.showJsonPreview) {
    return `<div>${html}<div class="radio__json-preview">${JSON.stringify({ labelPosition, showFill, options: options.length, groupName, checkedValue }, null, 2)}</div></div>`;
  }
  return html;
};

export const Playground = Template.bind({});
Playground.args = {
  labelPosition: 'right',
  showFill: true,
  groupName: 'radio-group',
  optionCount: 3,
  checkedValue: 'opt1',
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
    return `<div style="margin-bottom: 16px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${key}</div><label class="radio-wrap" style="${str}"><input type="radio" class="radio" name="${name}" value="v" style="${str}"><span class="radio-label__text">${variant.name}</span></label></div>`;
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
    return `<div style="margin-bottom: 16px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${key}</div><label class="radio-wrap" style="${str}"><input type="radio" class="radio" name="${name}" value="s" style="${str}"><span class="radio-label__text">${size.name}</span></label></div>`;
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
    const noFill = config.appearance?.showFill === false ? ' radio--no-fill' : '';
    const name = 'ap-' + preset.name.replace(/\s/g, '');
    return `<div style="margin-bottom: 16px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${preset.name}</div><label class="radio-wrap" style="${str}"><input type="radio" class="radio${noFill}" name="${name}" value="p" checked style="${str}"><span class="radio-label__text">${preset.name}</span></label></div>`;
  }).join('');
  return `<div style="padding: 20px;">${items}</div>`;
};
AllPresets.storyName = 'Пресеты';

export const LabelPositions = () => {
  const base = defaultConfig.defaults;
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
    const wrapLeft = key === 'left' ? ' radio-wrap--label-left' : '';
    const wrapNoLabel = key === 'none' ? ' radio-wrap--no-label' : '';
    return `<div style="margin-bottom: 20px;"><div style="font-size: 11px; color: #666; margin-bottom: 4px;">${label}</div><label class="radio-wrap${wrapLeft}${wrapNoLabel}" style="${str}"><input type="radio" class="radio" name="lp-${key}" value="a" style="${str}"><span class="radio-label__text">Лейбл</span></label></div>`;
  }).join('');
  return `<div style="padding: 20px;">${items}</div>`;
};
LabelPositions.storyName = 'Позиции лейбла';

export const States = () => {
  const cssVars = flattenConfig(defaultConfig.defaults);
  const str = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  return `
    <div style="padding: 20px;">
      <div style="margin-bottom: 16px;"><strong>Default</strong><br><label class="radio-wrap" style="${str}"><input type="radio" class="radio" name="st-default" value="a" style="${str}"><span class="radio-label__text">Не выбрано</span></label></div>
      <div style="margin-bottom: 16px;"><strong>Checked</strong><br><label class="radio-wrap" style="${str}"><input type="radio" class="radio" name="st-checked" value="b" checked style="${str}"><span class="radio-label__text">Выбрано</span></label></div>
      <div style="margin-bottom: 16px;"><strong>Disabled</strong><br><label class="radio-wrap" style="${str}"><input type="radio" class="radio" name="st-disabled" value="c" disabled style="${str}"><span class="radio-label__text">Отключено</span></label></div>
    </div>`;
};
States.storyName = 'Состояния';

export const GroupDemo = () => {
  const options = defaultConfig.defaults.options;
  const config = JSON.parse(JSON.stringify(defaultConfig.defaults));
  const cssVars = flattenConfig(config);
  const cssStr = Object.entries(cssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  const name = 'group-demo';
  const items = options.map((opt, i) => {
    const id = `gd-${i}`;
    const checked = opt.value === config.checkedValue ? ' checked' : '';
    return `<label class="radio-wrap" style="${cssStr}" for="${id}"><input type="radio" class="radio" id="${id}" name="${name}" value="${escapeHtml(opt.value)}"${checked} style="${cssStr}"><span class="radio-label__text">${escapeHtml(opt.label)}</span></label>`;
  }).join('');
  return `<div style="padding: 20px;"><p style="margin-bottom: 12px; color: #666;">Группа с общим name — выберите один вариант:</p><div class="radio-group" style="${cssStr}">${items}</div></div>`;
};
GroupDemo.storyName = 'Группа радио';

export const JSONExportView = () => {
  const configString = JSON.stringify(defaultConfig, null, 2);
  return `
    <div style="padding: 20px; max-width: 1200px;">
      <h3>Экспорт конфигурации Radio</h3>
      <p style="color: #666; margin-bottom: 20px;">Полная JSON-конфигурация. Скопируйте и используйте в своих проектах.</p>
      <button type="button" onclick="navigator.clipboard.writeText(document.getElementById('json-config-radio').textContent); this.textContent='Скопировано!'; setTimeout(() => this.textContent='Копировать JSON', 2000)" style="padding: 8px 16px; margin-bottom: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать JSON</button>
      <pre id="json-config-radio" style="background: #f5f5f5; padding: 20px; border-radius: 8px; overflow-x: auto; border: 1px solid #ddd;">${configString}</pre>
    </div>`;
};
JSONExportView.storyName = 'Экспорт JSON';

const getRadioCssContent = () => `.radio-wrap {
  display: inline-flex;
  align-items: center;
  gap: var(--radio-gap, 10px);
  cursor: pointer;
  font-family: var(--radio-label-font-family, Arial, sans-serif);
  font-size: var(--radio-label-font-size, 16px);
  font-weight: var(--radio-label-font-weight, 400);
  color: var(--radio-label-color, #333333);
}
.radio-wrap--label-left { flex-direction: row-reverse; }
.radio { appearance: none; margin: 0; width: var(--radio-size, 20px); height: var(--radio-size, 20px);
  border: var(--radio-border-width, 2px) solid var(--radio-border-color, #333);
  border-radius: 50%; background: transparent; box-sizing: border-box; cursor: pointer;
  position: relative; }
.radio::after { content: ""; position: absolute; inset: 0; margin: auto;
  width: var(--radio-dot-size, 10px); height: var(--radio-dot-size, 10px); border-radius: 50%;
  background: var(--radio-fill-color, #1E88E5); transform: scale(0); transition: 0.2s; }
.radio:checked::after { transform: scale(1); }
.radio.radio--no-fill:checked::after { display: none; }
.radio:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--radio-focus-ring); }
.radio:disabled { opacity: var(--radio-disabled-opacity, 0.6); cursor: not-allowed; }
.radio-group { display: flex; flex-direction: column; gap: var(--radio-group-gap, 12px); }`;

export const CodeToCopy = () => {
  const htmlCode = `<!-- Группа радио с общим name -->
<div class="radio-group">
  <label class="radio-wrap">
    <input type="radio" class="radio" name="choice" value="a">
    <span class="radio-label__text">Вариант A</span>
  </label>
  <label class="radio-wrap">
    <input type="radio" class="radio" name="choice" value="b" checked>
    <span class="radio-label__text">Вариант B</span>
  </label>
</div>`;
  const cssCode = getRadioCssContent();
  const jsonCode = JSON.stringify(defaultConfig, null, 2);
  const containerId = 'code-radio-' + Math.random().toString(36).slice(2, 9);
  const defaultCssVars = flattenConfig(defaultConfig.defaults);
  const defaultCssString = Object.entries(defaultCssVars).map(([k, v]) => `${k}: ${v}`).join('; ');
  return `
    <div id="${containerId}" style="padding: 20px; max-width: 1200px;">
      <h3>Код для копирования (Radio)</h3>
      <p style="color: #666; margin-bottom: 20px;">Выберите вкладку и нажмите «Копировать».</p>
      <div style="display: flex; gap: 4px; margin-bottom: 16px;">
        <button type="button" data-tab="html" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-radius: 8px 8px 0 0; background: #1E88E5; color: white; font-weight: 600;">HTML</button>
        <button type="button" data-tab="css" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-radius: 8px 8px 0 0; background: #e0e0e0; color: #333;">CSS</button>
        <button type="button" data-tab="json" style="padding: 10px 20px; cursor: pointer; border: 1px solid #ddd; border-radius: 8px 8px 0 0; background: #e0e0e0; color: #333;">JSON</button>
      </div>
      <div data-tab-content="html" style="display: block;"><p style="color: #666; margin-bottom: 8px;">Пример группы:</p><div class="radio-group" style="${defaultCssString}"><label class="radio-wrap" style="${defaultCssString}"><input type="radio" class="radio" name="cc" value="1" style="${defaultCssString}"><span class="radio-label__text">Вариант 1</span></label><label class="radio-wrap" style="${defaultCssString}"><input type="radio" class="radio" name="cc" value="2" checked style="${defaultCssString}"><span class="radio-label__text">Вариант 2</span></label></div><button type="button" class="copy-btn" data-copy="html" style="padding: 8px 16px; margin-top: 10px; cursor: pointer; background: #1E88E5; color: white; border: none; border-radius: 4px;">Копировать HTML</button><pre style="background: #f5f5f5; padding: 16px; border-radius: 8px; margin-top: 8px; font-size: 13px; overflow-x: auto;">${escapeHtml(htmlCode)}</pre></div>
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
  const name = 'events-radio';
  return `
    <div style="padding: 20px;">
      <h3 style="margin-bottom: 12px;">События</h3>
      <p style="color: #666; margin-bottom: 16px;">Переключайте опции и смотрите лог в панели Actions или консоли.</p>
      <div class="radio-group" style="${str}">
        <label class="radio-wrap" style="${str}" for="er-a"><input type="radio" class="radio" id="er-a" name="${name}" value="a" style="${str}"><span class="radio-label__text">Опция A</span></label>
        <label class="radio-wrap" style="${str}" for="er-b"><input type="radio" class="radio" id="er-b" name="${name}" value="b" style="${str}"><span class="radio-label__text">Опция B</span></label>
      </div>
      <div id="radio-event-log" style="margin-top: 16px; padding: 12px; background: #f5f5f5; border-radius: 8px; font-size: 12px; font-family: monospace;">Лог: переключайте радио...</div>
      <script>
        (function() {
          var log = document.getElementById('radio-event-log');
          var inputs = document.querySelectorAll('input[name="${name}"]');
          if (!log || !inputs.length) return;
          function addLog(msg) { log.innerHTML = '<div>' + new Date().toLocaleTimeString() + ' - ' + msg + '</div>' + (log.innerHTML.length < 600 ? log.innerHTML : ''); }
          inputs.forEach(function(inp) {
            inp.addEventListener('change', function() { addLog('change: value=' + this.value); });
            inp.addEventListener('focus', function() { addLog('focus: ' + this.value); });
            inp.addEventListener('blur', function() { addLog('blur'); });
          });
        })();
      </script>
    </div>`;
};
EventsDemo.storyName = 'События';
