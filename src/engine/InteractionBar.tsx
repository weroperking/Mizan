import React, { useState } from 'react';
import type { InteractionControl } from '../types/types';
import { useI18n } from '../i18n/I18nContext';
import { formatUI } from '../i18n/ui';

interface InteractionBarProps {
  controls: InteractionControl[];
  state: Record<string, any>;
  onChange: (id: string, value: any) => void;
}

export const InteractionBar: React.FC<InteractionBarProps> = ({
  controls,
  state,
  onChange,
}) => {
  const { t } = useI18n();
  const [selectedDragItem, setSelectedDragItem] = useState<string | null>(null);

  if (!controls || controls.length === 0) return null;

  return (
    <div
      className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 shadow-[var(--shadow-card)] flex flex-wrap items-center gap-x-4 gap-y-2.5"
      aria-label="Interactive controls"
    >
      {controls.map((ctrl) => {
        if (ctrl.kind === 'toggle') {
          const val = state[ctrl.id] ?? ctrl.default;
          return (
            <div key={ctrl.id} className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[var(--ink-2)] whitespace-nowrap">{ctrl.label}:</span>
              <div className="inline-flex items-center p-0.5 rounded-lg bg-[var(--surface-2)] border border-[var(--line)]">
                {ctrl.options.map((opt) => {
                  const active = val === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onChange(ctrl.id, opt.value)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs border border-[var(--line)]'
                          : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        }

        if (ctrl.kind === 'pick') {
          const val = state[ctrl.id] ?? ctrl.default;
          return (
            <div key={ctrl.id} className="flex flex-wrap items-center gap-2">
              <label htmlFor={`pick-${ctrl.id}`} className="text-xs font-medium text-[var(--ink-2)] whitespace-nowrap">
                {ctrl.label}:
              </label>
              <select
                id={`pick-${ctrl.id}`}
                value={val}
                onChange={(e) => onChange(ctrl.id, e.target.value)}
                className="h-8 px-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-xs font-medium text-[var(--ink)] cursor-pointer"
              >
                {ctrl.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          );
        }

        if (ctrl.kind === 'slider') {
          const val = Number(state[ctrl.id] ?? ctrl.default);
          return (
            <div key={ctrl.id} className="flex items-center gap-2 min-w-[180px]">
              <label htmlFor={`slider-${ctrl.id}`} className="text-xs font-medium text-[var(--ink-2)] whitespace-nowrap">
                {ctrl.label}:
              </label>
              <input
                id={`slider-${ctrl.id}`}
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                step={ctrl.step}
                value={val}
                onChange={(e) => onChange(ctrl.id, Number(e.target.value))}
                className="w-24 sm:w-28 accent-[var(--accent)] cursor-pointer"
              />
              <span className="text-xs font-mono-num font-semibold text-[var(--ink)] min-w-[44px] text-end whitespace-nowrap">
                {val}{ctrl.unit ?? ''}
              </span>
            </div>
          );
        }

        if (ctrl.kind === 'number') {
          const val = Number(state[ctrl.id] ?? ctrl.default);
          return (
            <div key={ctrl.id} className="flex items-center gap-1.5">
              <label htmlFor={`num-${ctrl.id}`} className="text-xs font-medium text-[var(--ink-2)] whitespace-nowrap">
                {ctrl.label}:
              </label>
              <input
                id={`num-${ctrl.id}`}
                type="number"
                min={ctrl.min}
                max={ctrl.max}
                value={val}
                onChange={(e) => {
                  const parsed = Number(e.target.value);
                  onChange(ctrl.id, Number.isFinite(parsed) ? parsed : 0);
                }}
                className="w-24 h-8 px-2 rounded-lg border border-[var(--line)] bg-[var(--surface-2)] text-xs font-mono-num text-[var(--ink)]"
              />
              {ctrl.unit && <span className="text-xs text-[var(--ink-2)]">{ctrl.unit}</span>}
            </div>
          );
        }

        if (ctrl.kind === 'checkbox') {
          const checked = Boolean(state[ctrl.id] ?? ctrl.default);
          return (
            <label key={ctrl.id} className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(ctrl.id, e.target.checked)}
                className="w-4 h-4 accent-[var(--accent)] rounded cursor-pointer"
              />
              <span className="whitespace-nowrap">{ctrl.label}</span>
            </label>
          );
        }

        if (ctrl.kind === 'button') {
          const active = Boolean(state[ctrl.id]);
          return (
            <button
              key={ctrl.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(ctrl.id, !active)}
              className={`h-8 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[var(--rose-soft)] text-[var(--rose)] border-[var(--rose)]'
                  : 'bg-[var(--surface-2)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--accent)]'
              }`}
            >
              {ctrl.label}
            </button>
          );
        }

        if (ctrl.kind === 'drag') {
          const assignments: Record<string, string> = state[ctrl.id] ?? {};
          const assign = (itemId: string, targetId: string) => {
            onChange(ctrl.id, { ...assignments, [itemId]: targetId });
            setSelectedDragItem(null);
          };

          return (
            <div key={ctrl.id} className="w-full flex flex-col gap-2 pt-1 border-t border-[var(--line)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--ink-2)]">
                  {ctrl.label} {t('dragHint')}:
                </span>
                {Object.keys(assignments).length > 0 && (
                  <button
                    type="button"
                    onClick={() => onChange(ctrl.id, {})}
                    className="text-xs text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    {t('clearBtn')}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ctrl.items.map((item) => {
                  const isSel = selectedDragItem === item.id;
                  const assignedTarget = assignments[item.id];
                  const targetLabel = ctrl.targets.find((t) => t.id === assignedTarget)?.label;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', item.id);
                        setSelectedDragItem(item.id);
                      }}
                      onClick={() => setSelectedDragItem(isSel ? null : item.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors cursor-grab active:cursor-grabbing ${
                        isSel
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                          : assignedTarget
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/40'
                          : 'bg-[var(--surface-2)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {item.label}
                      {targetLabel ? ` → ${targetLabel}` : ''}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ctrl.targets.map((target) => (
                  <button
                    key={target.id}
                    type="button"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const itemId = e.dataTransfer.getData('text/plain') || selectedDragItem;
                      if (itemId) assign(itemId, target.id);
                    }}
                    onClick={() => {
                      if (selectedDragItem) assign(selectedDragItem, target.id);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs border border-dashed transition-colors ${
                      selectedDragItem
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]/50 text-[var(--ink)] cursor-pointer'
                        : 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink-2)]'
                    }`}
                  >
                    {formatUI(t('dropOnto'), { target: target.label })}
                  </button>
                ))}
              </div>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
};
