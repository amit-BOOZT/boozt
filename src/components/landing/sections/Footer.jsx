export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-center">
        <p>© {new Date().getFullYear()} BOOZT. כל הזכויות שמורות.</p>
        <p>אתר MVP ללא סליקה · מותאם מובייל · עברית RTL</p>
      </div>
    </footer>
  );
}
