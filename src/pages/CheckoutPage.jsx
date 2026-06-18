import Header from "../components/Header";

export default function CheckoutPage() {
  return (
    <div dir="rtl" className="relative min-h-screen text-center text-white">
      <div className="background-lightning" aria-hidden="true" />
      <Header />

      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="boozt-card rounded-[2rem] p-8 sm:p-12">
          <p dir="ltr" className="text-sm font-bold uppercase tracking-[0.35em] text-cyan-300">
            Checkout
          </p>
          <h1 className="mt-4 text-3xl font-black sm:text-4xl">בקרוב ניתן יהיה להשלים רכישה באתר</h1>
          <p className="mt-5 leading-8 text-slate-300">
            שלב התשלום עדיין לא מחובר. בינתיים אפשר להמשיך לגלוש, לעדכן את העגלה, או ליצור קשר בוואטסאפ.
          </p>
        </div>
      </main>
    </div>
  );
}
