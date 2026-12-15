import React, { useMemo, useState } from 'react';
import { Building2 } from 'lucide-react';
import type {
  ImplantationFloorEntry,
  ImplantationPlan,
} from '../data/paulistaPresentationData';

function formatInt(value: number): string {
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(value);
}

interface ImplantationStackingPlanProps {
  buildingName: string;
  plan: ImplantationPlan;
}

export function ImplantationStackingPlan({
  buildingName,
  plan,
}: ImplantationStackingPlanProps) {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const scenario = plan.scenarios[activeScenarioIdx] ?? plan.scenarios[0];

  const floorLookup = useMemo(() => {
    const rec: Record<number, ImplantationFloorEntry> = {};
    for (const entry of scenario.floors) {
      rec[entry.floor] = entry;
    }
    return rec;
  }, [scenario.floors]);

  const sortedFloorsDesc = useMemo(
    () => [...scenario.floors].sort((a, b) => b.floor - a.floor),
    [scenario.floors]
  );

  const totalAreaM2 = useMemo(
    () => scenario.floors.reduce((sum, f) => sum + f.areaM2, 0),
    [scenario.floors]
  );

  const floorCount = scenario.floors.length;
  const avgPerFloor = floorCount > 0 ? Math.round(totalAreaM2 / floorCount) : 0;

  const hasPartialFloors = useMemo(
    () =>
      scenario.floors.some(
        (f) => f.floorplateM2 !== undefined && f.areaM2 < f.floorplateM2 * 0.96
      ),
    [scenario.floors]
  );

  const allTowerFloorsDesc = useMemo(() => {
    const list: number[] = [];
    for (let fl = plan.totalBuildingFloors; fl >= 1; fl -= 1) {
      list.push(fl);
    }
    return list;
  }, [plan.totalBuildingFloors]);

  const isTallTower = plan.totalBuildingFloors >= 18;

  return (
    <div className="border-t border-slate-200 bg-[#f8fafc] px-6 py-5 print:px-4 print:py-2.5">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 print:pb-2 border-b border-slate-200">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs print:text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0a1d37]">
              <Building2 className="w-3.5 h-3.5 text-[#c59b27] print:w-3 print:h-3" />
              Mapa de implantação (stacking plan)
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-600 font-medium">{scenario.contiguityLabel}</span>
          </div>
          <p className="text-[11px] print:text-[9.5px] text-slate-500 mt-1 print:mt-0.5">
            Distribuição vertical proposta no edifício {buildingName} ({plan.totalBuildingFloors}{' '}
            pavimentos).
          </p>
        </div>

        {/* Scenario Switcher (e.g. Inspira Pamplona 2o-5o vs 5o-9o) */}
        {plan.scenarios.length > 1 && (
          <div className="inline-flex items-center bg-slate-200/70 p-1 self-start md:self-auto print:hidden">
            {plan.scenarios.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveScenarioIdx(idx)}
                className={`px-3 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeScenarioIdx === idx
                    ? 'bg-[#0a1d37] text-white'
                    : 'text-slate-700 hover:text-[#0a1d37]'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Split: Left Architectural Elevation | Right KPIs & Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-6 print:gap-3 pt-5 print:pt-2.5 items-start">
        {/* Left: Vertical Stacking Elevation */}
        <div className="lg:col-span-7 print:col-span-7 bg-white border border-slate-200 p-4 sm:p-5 print:p-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 print:mb-1.5 text-[11px] print:text-[9px] text-slate-500">
            <span className="font-medium text-[#0a1d37]">
              Corte esquemático da torre ({plan.totalBuildingFloors}º ao 1º andar)
            </span>
            <div className="flex flex-wrap items-center gap-3 print:gap-2">
              <span className="inline-flex items-center gap-1.5 print:gap-1">
                <span className="w-2.5 h-2.5 print:w-2 print:h-2 bg-[#0a1d37] inline-block" />
                Laje inteira
              </span>
              {hasPartialFloors && (
                <span className="inline-flex items-center gap-1.5 print:gap-1">
                  <span className="w-2.5 h-2.5 print:w-2 print:h-2 bg-[#c59b27] inline-block" />
                  Fração / salão
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 print:gap-1">
                <span className="w-2.5 h-2.5 print:w-2 print:h-2 bg-slate-200 border border-slate-300 inline-block" />
                {scenario.flexibleBlock ? 'Demais pav. vagos' : 'Outros andares'}
              </span>
            </div>
          </div>

          {/* Tower Stack */}
          <div
            className="space-y-[3px] print:space-y-[1.5px]"
            role="img"
            aria-label={`Mapa de implantação por andar do edifício ${buildingName}: ${scenario.summaryLine}`}
          >
            {allTowerFloorsDesc.map((fl) => {
              const entry = floorLookup[fl];
              const isAllocated = Boolean(entry);
              const isPartial =
                Boolean(entry?.floorplateM2) &&
                entry !== undefined &&
                entry.areaM2 < (entry.floorplateM2 ?? entry.areaM2) * 0.96;
              const widthPct =
                entry && entry.floorplateM2
                  ? Math.max(20, Math.min(100, Math.round((entry.areaM2 / entry.floorplateM2) * 100)))
                  : 100;

              const showFloorLabel =
                isAllocated ||
                fl === plan.totalBuildingFloors ||
                fl === 1 ||
                fl % 5 === 0;

              return (
                <div key={fl} className="flex items-center gap-2.5 print:gap-1.5">
                  {/* Floor Number */}
                  <span
                    className={`w-9 print:w-7 text-right font-mono tabular-nums shrink-0 leading-none ${
                      isAllocated
                        ? 'text-[11px] print:text-[9px] font-bold text-[#0a1d37]'
                        : showFloorLabel
                          ? 'text-[10px] print:text-[8px] text-slate-400'
                          : 'text-[10px] print:text-[8px] text-transparent select-none'
                    }`}
                  >
                    {fl}º
                  </span>

                  {/* Architectural Floor Slab */}
                  <div
                    className={`flex-1 relative overflow-hidden border transition-colors ${
                      isAllocated
                        ? 'h-6 print:h-[15px] border-[#0a1d37]/25 bg-slate-100'
                        : isTallTower
                          ? 'h-2 print:h-[4px] border-slate-200/80 bg-slate-100/80'
                          : 'h-2.5 print:h-[5px] border-slate-200/80 bg-slate-100/80'
                    }`}
                  >
                    {entry && (
                      <div
                        className={`h-full flex items-center justify-between px-2.5 print:px-1.5 ${
                          isPartial
                            ? 'bg-[#c59b27] text-[#0a1d37]'
                            : 'bg-[#0a1d37] text-white'
                        }`}
                        style={{ width: `${widthPct}%` }}
                      >
                        <span className="font-mono tabular-nums text-[11px] print:text-[8.5px] font-bold whitespace-nowrap leading-none">
                          {formatInt(entry.areaM2)} m²
                        </span>
                        {!isPartial && entry.note && (
                          <span className="hidden sm:inline print:inline text-[10px] print:text-[8px] opacity-80 truncate ml-2">
                            {entry.note}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Remaining floorplate label for partial floors */}
                    {entry && isPartial && entry.floorplateM2 && (
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] print:text-[8px] font-mono text-slate-500 hidden sm:inline print:inline">
                        {Math.round((entry.areaM2 / entry.floorplateM2) * 100)}% da laje
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Ground Baseline */}
            <div className="flex items-center gap-2.5 print:gap-1.5 pt-1 print:pt-0.5">
              <span className="w-9 print:w-7 text-right font-mono text-[10px] print:text-[8px] font-semibold text-slate-500 shrink-0">
                Térreo
              </span>
              <div className="flex-1 h-[2px] bg-[#0a1d37]" />
            </div>
          </div>

          {scenario.flexibleBlock && (
            <p className="text-[11px] print:text-[8.5px] text-slate-500 mt-3 print:mt-1.5 leading-relaxed print:leading-tight">
              * Prédio integralmente vago: o bloco destacado ilustra a altura de {floorCount}{' '}
              andares contíguos; os pavimentos exatos podem ser definidos na negociação.
            </p>
          )}
        </div>

        {/* Right: Implantation Metrics & Floor Breakdown */}
        <div className="lg:col-span-5 print:col-span-5 flex flex-col gap-4 print:gap-2">
          <dl className="grid grid-cols-3 border border-slate-200 bg-white divide-x divide-slate-200">
            <div className="p-3 print:p-2">
              <dt className="text-[11px] print:text-[8.5px] text-slate-500">Total implantado</dt>
              <dd className="text-base print:text-xs font-bold text-[#0a1d37] font-mono tabular-nums mt-0.5">
                {formatInt(totalAreaM2)} m²
              </dd>
            </div>
            <div className="p-3 print:p-2">
              <dt className="text-[11px] print:text-[8.5px] text-slate-500">Pavimentos</dt>
              <dd className="text-base print:text-xs font-bold text-[#0a1d37] font-mono tabular-nums mt-0.5">
                {floorCount} {floorCount === 1 ? 'andar' : 'andares'}
              </dd>
            </div>
            <div className="p-3 print:p-2">
              <dt className="text-[11px] print:text-[8.5px] text-slate-500">Média / andar</dt>
              <dd className="text-base print:text-xs font-semibold text-slate-800 font-mono tabular-nums mt-0.5">
                {formatInt(avgPerFloor)} m²
              </dd>
            </div>
          </dl>

          {/* Breakdown Table */}
          <div className="border border-slate-200 bg-white">
            <table className="w-full text-left border-collapse text-xs print:text-[9.5px]">
              <thead>
                <tr className="bg-[#f8fafc] border-b border-slate-200 text-[11px] print:text-[9px] font-semibold text-slate-600">
                  <th className="py-2 px-3 print:py-1 print:px-2">Pavimento</th>
                  <th className="py-2 px-3 print:py-1 print:px-2 text-right">Área</th>
                  <th className="py-2 px-3 print:py-1 print:px-2 text-right">Tipo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {scenario.flexibleBlock ? (
                  <tr>
                    <td className="py-2.5 px-3 print:py-1 print:px-2 font-medium text-[#0a1d37]">
                      {floorCount} andares contíguos (a definir)
                    </td>
                    <td className="py-2.5 px-3 print:py-1 print:px-2 text-right font-mono tabular-nums font-semibold text-[#0a1d37]">
                      {formatInt(scenario.floors[0].areaM2)} m² / andar
                    </td>
                    <td className="py-2.5 px-3 print:py-1 print:px-2 text-right text-slate-600">
                      Laje inteira
                    </td>
                  </tr>
                ) : (
                  sortedFloorsDesc.map((entry) => {
                    const isPartial =
                      Boolean(entry.floorplateM2) &&
                      entry.areaM2 < (entry.floorplateM2 ?? entry.areaM2) * 0.96;
                    return (
                      <tr key={entry.floor}>
                        <td className="py-2 px-3 print:py-1 print:px-2 font-mono font-semibold text-[#0a1d37]">
                          {entry.floor}º andar
                        </td>
                        <td className="py-2 px-3 print:py-1 print:px-2 text-right font-mono tabular-nums font-semibold text-[#0a1d37]">
                          {formatInt(entry.areaM2)} m²
                        </td>
                        <td className="py-2 px-3 print:py-1 print:px-2 text-right text-slate-600">
                          {entry.note ?? (isPartial ? 'Fração' : 'Laje inteira')}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
              <tfoot>
                <tr className="bg-[#f8fafc] border-t border-slate-200 font-semibold text-[#0a1d37]">
                  <td className="py-2 px-3 print:py-1 print:px-2">Total da implantação</td>
                  <td className="py-2 px-3 print:py-1 print:px-2 text-right font-mono tabular-nums">
                    {formatInt(totalAreaM2)} m²
                  </td>
                  <td className="py-2 px-3 print:py-1 print:px-2 text-right font-mono text-[11px] print:text-[9px] text-slate-600">
                    {floorCount} {floorCount === 1 ? 'pav.' : 'pavs.'}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {scenario.footnote && (
            <p className="text-xs print:text-[9px] text-slate-600 leading-relaxed print:leading-snug">
              {scenario.footnote}
            </p>
          )}

          {plan.scenarios.length > 1 && (
            <div className="hidden print:block border border-slate-200 bg-white px-2.5 py-1.5 text-[9px] text-slate-700">
              <span className="font-semibold text-[#0a1d37]">Alternativas disponíveis: </span>
              {plan.scenarios.map((sc) => sc.summaryLine).join(' | ')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
