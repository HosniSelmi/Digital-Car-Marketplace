export default function CarCard({ car, onMakeOffer }) {
  return (
    <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(15,23,42,0.05)] hover:shadow-[0px_10px_30px_rgba(15,23,42,0.10)] transition-all group">
      <div className="aspect-[3/2] relative overflow-hidden">
        <img
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
          src={car.image_url}
          alt={`${car.make} ${car.model}`}
        />
        {car.badge && (
          <div className={`absolute top-4 left-4 px-3 py-1 rounded text-label-bold text-label-bold ${car.badge === 'Just Listed' ? 'bg-error text-white' : 'bg-white/90 backdrop-blur text-primary'}`}>
            {car.badge}
          </div>
        )}
      </div>
      <div className="p-6">
        <p className="text-label-bold text-on-surface-variant uppercase mb-1">{car.year} {car.make}</p>
        <h3 className="text-headline-md mb-4 text-on-surface">{car.model}</h3>
        <div className="flex gap-4 mb-6">
          <div className="flex items-center gap-1 text-on-surface-variant">
            <span className="material-symbols-outlined text-[18px]">speed</span>
            <span className="text-body-md">{car.mileage?.toLocaleString()} mi</span>
          </div>
          <div className="flex items-center gap-1 text-on-surface-variant">
            <span className="material-symbols-outlined text-[18px]">settings</span>
            <span className="text-body-md">{car.transmission}</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-outline-variant pt-4">
          <span className="text-price-display text-primary font-bold">
            ${car.price?.toLocaleString()}
          </span>
          <button
            onClick={() => onMakeOffer(car)}
            className="bg-primary text-white px-4 py-2 rounded-lg text-label-bold font-bold hover:bg-primary-container transition-all text-sm"
          >
            Make Offer
          </button>
        </div>
      </div>
    </div>
  );
}
