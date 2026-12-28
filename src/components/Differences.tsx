/* Bảng "Hai dòng khác nhau ở đâu" và bảng thông số */
export function SpecList({ rows }: { rows: string[][] }) {
  return (
    <dl className="m-0">
      {rows.map(([term, value]) => (
        <div key={term} className="flex flex-wrap justify-between gap-x-6 gap-y-0.5 border-0 border-t border-solid border-ke py-[15px] last:border-b">
          <dt className="text-phu">{term}</dt>
          <dd className="m-0 font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Differences({ title, rows, className = "" }: { title: string; rows: string[][]; className?: string }) {
  return (
    <section className={`grid grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] gap-x-[7vw] gap-y-8 max-[821px]:grid-cols-[minmax(0,1fr)] ${className}`}>
      <h2>{title}</h2>
      <SpecList rows={rows} />
    </section>
  );
}
