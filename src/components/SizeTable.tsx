import type { SizeTable as Table } from "@/domain/catalog/types";

/** Medidas que a loja tirou de cada tamanho. Só existe quando alguém mediu. */
export function SizeTable({ table }: { table: Table }) {
  return (
    <div
      role="region"
      aria-labelledby="medidas-da-peca"
      tabIndex={0}
      className="mt-8 overflow-x-auto"
    >
      <table className="w-full text-left tabular-nums">
        <caption id="medidas-da-peca" className="pb-2 text-left font-semibold">
          Medidas {table.of === "body" ? "do corpo" : "da peça esticada"}, em centímetros
        </caption>
        <thead className="text-sm text-muted-foreground">
          <tr>
            {["Tamanho", ...table.columns].map((name) => (
              <th key={name} scope="col" className="py-2 pr-4 font-medium">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.size} className="border-t border-border">
              <th scope="row" className="py-2.5 pr-4 font-semibold">
                {row.size}
              </th>
              {row.cells.map((cell, i) => (
                <td key={table.columns[i]} className="py-2.5 pr-4">
                  {cell || <span aria-label="não medido">–</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
