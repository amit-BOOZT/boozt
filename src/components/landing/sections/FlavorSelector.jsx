import FlavorCarousel from "../../FlavorCarousel";
import SectionTitle from "../SectionTitle";

export default function FlavorSelector() {
  return (
    <section id="product" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Choose Your Flavor"
          title="בחרו טעם והוסיפו להזמנה"
          text="מקבלים אנרגיה מיידית ושומרים על ריח פה רענן"
        />

        <div className="relative mx-auto mt-10 max-w-7xl">
          <FlavorCarousel />
        </div>
      </div>
    </section>
  );
}
