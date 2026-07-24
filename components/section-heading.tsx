export function SectionHeading({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="mb-12 flex items-baseline gap-5 border-b border-line pb-5">
      <span className="kicker shrink-0">{index}</span>
      <h2 className="text-3xl md:text-4xl">{title}</h2>
    </div>
  );
}
