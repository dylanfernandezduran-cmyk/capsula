import type { Product } from "@/lib/types";
import { chartsFor, type SizeChart } from "@/lib/sizeCharts";
import { IconExternal } from "@/components/icons";

export function Medidas({ product }: { product: Product }) {
  const charts = chartsFor(product);
  if (charts.length === 0) return null;

  return (
    <details className="group border-b border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm [&::-webkit-details-marker]:hidden">
        <span className="text-mute">Medidas</span>
        <span className="text-mute text-base leading-none select-none" aria-hidden>
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">–</span>
        </span>
      </summary>
      <div className="pb-4 pt-1">
        {charts.map((chart, i) => (
          <ChartBlock key={i} chart={chart} stacked={i > 0} />
        ))}
      </div>
    </details>
  );
}

function ChartBlock({ chart, stacked }: { chart: SizeChart; stacked?: boolean }) {
  if (chart.kind === "unitalla") {
    return <p className="text-[11px] text-mute leading-relaxed">{chart.note}</p>;
  }

  return (
    <div className={stacked ? "mt-5" : undefined}>
      <div className="overflow-x-auto -mx-1 px-1">
        {chart.kind === "apparel" ? <ApparelTable chart={chart} /> : <FootwearTable chart={chart} />}
      </div>
      <p className="mt-3 text-[11px] text-mute leading-relaxed">
        {chart.note}{" "}
        <a
          href={chart.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-ink underline-offset-4 hover:underline"
        >
          {chart.sourceLabel} <IconExternal size={11} />
        </a>
      </p>
      {chart.footnotes?.map((fn) => (
        <p key={fn} className="mt-1.5 text-[11px] text-mute leading-relaxed">
          {fn}
        </p>
      ))}
    </div>
  );
}

function ApparelTable({ chart }: { chart: Extract<SizeChart, { kind: "apparel" }> }) {
  return (
    <table className="w-full min-w-[280px] text-left text-[11px] leading-relaxed">
      <thead>
        <tr className="border-b border-line">
          <th className="sticky left-0 bg-ivory py-1.5 pr-3 font-medium text-mute whitespace-nowrap">
            Talla
          </th>
          {chart.sizes.map((size) => (
            <th key={size} className="py-1.5 px-2 font-medium whitespace-nowrap">
              {size}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {chart.rows.map((row) => (
          <tr key={row.label} className="border-b border-line last:border-b-0">
            <th className="sticky left-0 bg-ivory py-1.5 pr-3 font-medium text-mute whitespace-nowrap text-left">
              {row.label}
            </th>
            {row.values.map((value, i) => (
              <td key={`${row.label}-${chart.sizes[i]}`} className="py-1.5 px-2 whitespace-nowrap">
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function FootwearTable({ chart }: { chart: Extract<SizeChart, { kind: "footwear" }> }) {
  return (
    <table className="w-full min-w-[220px] text-left text-[11px] leading-relaxed">
      <thead>
        <tr className="border-b border-line">
          {chart.columns.map((col) => (
            <th key={col} className="py-1.5 pr-3 font-medium text-mute whitespace-nowrap">
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {chart.rows.map((row) => (
          <tr key={row.join("-")} className="border-b border-line last:border-b-0">
            {row.map((cell, i) => (
              <td key={`${row[0]}-${i}`} className="py-1.5 pr-3 whitespace-nowrap">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
