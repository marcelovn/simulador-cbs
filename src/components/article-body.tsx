import type { ArticleBlock } from "@/lib/articles";

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="space-y-5 text-base leading-7 text-ink">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2
              key={block.id}
              id={block.id}
              className="pt-4 font-display text-3xl leading-tight text-ink"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5 text-ink">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "note") {
          return (
            <aside key={index} className="rounded-xl border border-gold bg-gold/50 px-4 py-3 text-sm leading-6">
              {block.text}
            </aside>
          );
        }
        if (block.type === "table") {
          return (
            <div key={index} className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                <caption className="px-3 py-3 text-left text-sm leading-6 text-ink-soft">
                  {block.caption}
                </caption>
                <thead className="bg-paper">
                  <tr>
                    {block.headers.map((header) => (
                      <th key={header} scope="col" className="px-3 py-2 font-semibold text-ink">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-line align-top">
                      {row.map((cell, cellIndex) =>
                        cellIndex === 0 ? (
                          <th key={cell} scope="row" className="px-3 py-3 font-semibold">
                            {cell}
                          </th>
                        ) : (
                          <td key={cell} className="px-3 py-3 text-ink-soft">
                            {cell}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}

export function formatLongDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
