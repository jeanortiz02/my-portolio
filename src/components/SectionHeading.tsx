export function SectionHeading({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="section-title mb-10">
      {title}
    </h2>
  )
}
