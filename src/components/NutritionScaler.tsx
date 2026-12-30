import { useMemo } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import type { NutritionEstimate } from '../types/recipe';
import { formatQuantity, scaleNutrition } from '../utils/recipeLogic';

interface NutritionScalerProps {
  nutrition: NutritionEstimate;
  baseServings: number;
  batchMultiplier: number;
  targetServings: number;
  portionCount: number;
  view: 'serving' | 'batch';
  onChangeTargetServings: (servings: number) => void;
  onChangePortionCount: (portions: number) => void;
  onChangeView: (view: 'serving' | 'batch') => void;
  onReset: () => void;
}

export function NutritionScaler({
  nutrition,
  baseServings,
  batchMultiplier,
  targetServings,
  portionCount,
  view,
  onChangeTargetServings,
  onChangePortionCount,
  onChangeView,
  onReset,
}: NutritionScalerProps) {
  const scaled = useMemo(
    () =>
      scaleNutrition(nutrition, {
        baseServings,
        batchMultiplier,
        portionCount,
        view,
      }),
    [nutrition, baseServings, batchMultiplier, portionCount, view]
  );

  const isAdjusted =
    targetServings !== baseServings || portionCount !== targetServings || view !== 'serving';

  const metrics = [
    { key: 'calories', label: 'Calories', value: scaled.calories.raw, accent: 'border-[#0B4F3A]/20' },
    { key: 'protein', label: 'Protein', value: scaled.protein.raw, accent: 'border-l-[3px] border-l-[#0B4F3A] border-[#0B4F3A]/14' },
    { key: 'carbs', label: 'Carbs', value: scaled.carbs.raw, accent: 'border-l-[3px] border-l-[#E8B85C] border-[#0B4F3A]/14' },
    { key: 'fat', label: 'Fat', value: scaled.fat.raw, accent: 'border-l-[3px] border-l-[#D95336] border-[#0B4F3A]/14' },
  ];

  const handleAdjustServings = (delta: number) => {
    const next = Math.min(48, Math.max(1, targetServings + delta));
    onChangeTargetServings(next);
  };

  const handleAdjustPortions = (delta: number) => {
    const next = Math.min(48, Math.max(1, portionCount + delta));
    onChangePortionCount(next);
  };

  return (
    <div
      id="nutrition-scaler"
      className="mt-10 border-t border-[#0B4F3A]/14 pt-8"
      aria-labelledby="nutrition-heading"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 id="nutrition-heading" className="font-serif text-lg font-bold text-[#222222]">
            Nutrition estimate
          </h3>
          <p className="mt-0.5 text-xs text-[#52524E] tabular-nums">{scaled.displayLabel}</p>
        </div>

        {/* View Toggle: Per Serving vs Full Batch */}
        <div className="flex flex-wrap items-center gap-2 no-print">
          <div
            role="group"
            aria-label="Nutrition display mode"
            className="inline-flex border border-[#0B4F3A]/22 bg-[#FFF8E7] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeView('serving')}
              aria-pressed={view === 'serving'}
              className={`px-3 py-1 text-xs font-medium transition-colors ${
                view === 'serving'
                  ? 'bg-[#0B4F3A] text-[#FFF8E7]'
                  : 'text-[#222222] hover:text-[#0B4F3A]'
              }`}
            >
              Per Serving
            </button>
            <button
              type="button"
              onClick={() => onChangeView('batch')}
              aria-pressed={view === 'batch'}
              className={`px-3 py-1 text-xs font-medium transition-colors ${
                view === 'batch'
                  ? 'bg-[#0B4F3A] text-[#FFF8E7]'
                  : 'text-[#222222] hover:text-[#0B4F3A]'
              }`}
            >
              Full Batch
            </button>
          </div>

          {isAdjusted && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 border border-[#0B4F3A]/20 px-2.5 py-1 text-xs font-medium text-[#52524E] hover:border-[#0B4F3A] hover:text-[#0B4F3A] transition-colors"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Interactive Serving & Portion Controls */}
      <div className="mt-4 grid gap-3 border border-[#0B4F3A]/12 bg-[#FFF8E7] p-3.5 sm:grid-cols-2 no-print">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#222222]">Recipe servings</p>
            <p className="text-[11px] text-[#52524E] tabular-nums">
              Scales ingredients ({formatQuantity(batchMultiplier)}× batch)
            </p>
          </div>
          <div className="inline-flex items-center border border-[#0B4F3A]/25 bg-[#FFFCF4]">
            <button
              type="button"
              onClick={() => handleAdjustServings(-1)}
              disabled={targetServings <= 1}
              aria-label="Decrease recipe servings"
              className="flex h-8 w-8 items-center justify-center text-[#0B4F3A] hover:bg-[#F7EED6] disabled:opacity-35"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span
              data-testid="nutrition-servings-value"
              className="min-w-[2.25rem] text-center text-sm font-semibold text-[#222222] tabular-nums"
            >
              {targetServings}
            </span>
            <button
              type="button"
              onClick={() => handleAdjustServings(1)}
              disabled={targetServings >= 48}
              aria-label="Increase recipe servings"
              className="flex h-8 w-8 items-center justify-center text-[#0B4F3A] hover:bg-[#F7EED6] disabled:opacity-35"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#0B4F3A]/10 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          <div>
            <p className="text-xs font-semibold text-[#222222]">Divide into portions</p>
            <p className="text-[11px] text-[#52524E]">Recalculates macros per bowl</p>
          </div>
          <div className="inline-flex items-center border border-[#0B4F3A]/25 bg-[#FFFCF4]">
            <button
              type="button"
              onClick={() => handleAdjustPortions(-1)}
              disabled={portionCount <= 1}
              aria-label="Decrease portion count"
              className="flex h-8 w-8 items-center justify-center text-[#0B4F3A] hover:bg-[#F7EED6] disabled:opacity-35"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span
              data-testid="nutrition-portions-value"
              className="min-w-[2.25rem] text-center text-sm font-semibold text-[#222222] tabular-nums"
            >
              {portionCount}
            </span>
            <button
              type="button"
              onClick={() => handleAdjustPortions(1)}
              disabled={portionCount >= 48}
              aria-label="Increase portion count"
              className="flex h-8 w-8 items-center justify-center text-[#0B4F3A] hover:bg-[#F7EED6] disabled:opacity-35"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Macro Readout Grid */}
      <dl className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.key}
            className={`border bg-[#FFF8E7] p-3 transition-colors ${metric.accent}`}
          >
            <dt className="text-[11px] uppercase tracking-wider text-[#52524E]">{metric.label}</dt>
            <dd
              data-testid={`macro-${metric.key}`}
              className="mt-1 text-base font-semibold text-[#222222] tabular-nums"
            >
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Macro Calorie Split Bar */}
      <div className="mt-4">
        <div
          className="flex h-2 w-full overflow-hidden bg-[#F7EED6]"
          role="img"
          aria-label={`Macro calorie split: ${scaled.macroSplit.proteinPct}% protein, ${scaled.macroSplit.carbsPct}% carbs, ${scaled.macroSplit.fatPct}% fat`}
        >
          <div
            className="h-full bg-[#0B4F3A] transition-all duration-300"
            style={{ width: `${scaled.macroSplit.proteinPct}%` }}
          />
          <div
            className="h-full bg-[#E8B85C] transition-all duration-300"
            style={{ width: `${scaled.macroSplit.carbsPct}%` }}
          />
          <div
            className="h-full bg-[#D95336] transition-all duration-300"
            style={{ width: `${scaled.macroSplit.fatPct}%` }}
          />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] text-[#52524E] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 bg-[#0B4F3A]" aria-hidden="true" />
            Protein {scaled.macroSplit.proteinPct}%
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 bg-[#E8B85C]" aria-hidden="true" />
            Carbs {scaled.macroSplit.carbsPct}%
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 bg-[#D95336]" aria-hidden="true" />
            Fat {scaled.macroSplit.fatPct}%
          </span>
        </div>
      </div>

      <p className="mt-3 text-xs italic text-[#52524E]">
        {nutrition.note
          ? nutrition.note.includes('not medical')
            ? `${nutrition.note.replace(/\.$/, '')} (USDA FoodData Central averages).`
            : `${nutrition.note} Estimates only, not medical or dietary advice.`
          : 'Calculated using standard USDA FoodData Central ingredient values. Estimates only, not medical or dietary advice.'}
      </p>
    </div>
  );
}
