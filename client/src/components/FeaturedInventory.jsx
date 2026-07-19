import CarCard from './CarCard';

export default function FeaturedInventory({ cars, onMakeOffer }) {
  return (
    <section id="inventory" className="py-section-gap max-w-container-max mx-auto px-margin-desktop">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-headline-md text-on-surface">Featured Inventory</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} onMakeOffer={onMakeOffer} />
        ))}
      </div>
    </section>
  );
}
