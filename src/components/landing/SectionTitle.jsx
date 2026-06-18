export default function SectionTitle({ eyebrow, title, text, className = "" }) {
  return (
    <div className={`mx-auto max-w-3xl ${className}`.trim()}>
      <p dir="ltr" className="text-center text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">{title}</h2>
      <p className="mt-5 text-lg leading-8 text-slate-300">{text}</p>
    </div>
  );
}
