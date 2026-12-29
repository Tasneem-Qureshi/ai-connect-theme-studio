import { COLOR_FIELDS } from '../data/presets.ts';
import type { AicColorTokens, AicDimensionTokens, BrandPreset } from '../data/presets.ts';
import { isValidHex } from '../utils/contrast.ts';

interface TokenEditorProps {
  preset: BrandPreset;
  activeMode: 'light' | 'dark';
  tokens: AicColorTokens;
  dimensions: AicDimensionTokens;
  onChangeColor: (key: keyof AicColorTokens, value: string) => void;
  onChangeDimension: (key: keyof AicDimensionTokens, value: number) => void;
  onReset: () => void;
}

const GROUPS = ['Surfaces', 'Typography', 'Actions'] as const;

export function TokenEditor({
  preset,
  activeMode,
  tokens,
  dimensions,
  onChangeColor,
  onChangeDimension,
  onReset,
}: TokenEditorProps) {
  return (
    <div className="panel-card" dir="ltr">
      <div className="panel-card-head">
        <h3>
          {preset.name} ({activeMode})
        </h3>
        <button type="button" className="btn-secondary" onClick={onReset}>
          Reset preset
        </button>
      </div>
      <p className="preset-note">{preset.intent}</p>

      {GROUPS.map((group) => {
        const fields = COLOR_FIELDS.filter((field) => field.group === group);
        return (
          <fieldset key={group} className="token-fieldset">
            <legend className="token-legend">{group}</legend>
            {fields.map((field) => {
              const value = tokens[field.key];
              const valid = isValidHex(value);
              const pickerValue = valid ? value : '#000000';
              const idPrefix = `tok-${field.key}`;
              return (
                <div key={field.key} className="token-row">
                  <label htmlFor={`${idPrefix}-hex`}>{field.label}</label>
                  <input
                    id={`${idPrefix}-pick`}
                    type="color"
                    className="color-swatch-input"
                    aria-label={`${field.label} color picker`}
                    value={pickerValue}
                    onChange={(event) => onChangeColor(field.key, event.target.value)}
                  />
                  <input
                    id={`${idPrefix}-hex`}
                    type="text"
                    className="hex-input"
                    value={value}
                    maxLength={7}
                    spellCheck={false}
                    aria-invalid={!valid}
                    onChange={(event) => onChangeColor(field.key, event.target.value)}
                  />
                </div>
              );
            })}
          </fieldset>
        );
      })}

      <fieldset className="token-fieldset">
        <legend className="token-legend">Geometry</legend>
        <div className="range-row">
          <label htmlFor="dim-radius">
            <span>Corner radius (--aic-radius)</span>
            <span>{dimensions.radius}px</span>
          </label>
          <input
            id="dim-radius"
            type="range"
            min={0}
            max={28}
            step={2}
            value={dimensions.radius}
            onChange={(event) => onChangeDimension('radius', Number(event.target.value))}
          />
        </div>

        <div className="range-row">
          <label htmlFor="dim-panel-width">
            <span>Panel width (--aic-panel-width)</span>
            <span>{dimensions.panelWidth}px</span>
          </label>
          <input
            id="dim-panel-width"
            type="range"
            min={340}
            max={520}
            step={10}
            value={dimensions.panelWidth}
            onChange={(event) => onChangeDimension('panelWidth', Number(event.target.value))}
          />
        </div>
      </fieldset>
    </div>
  );
}
