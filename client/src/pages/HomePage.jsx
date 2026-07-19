import { useState, useEffect, useCallback } from 'react';
import { getCars } from '../api';
import HeroSection from '../components/HeroSection';
import Categories from '../components/Categories';
import TrustSection from '../components/TrustSection';
import FeaturedInventory from '../components/FeaturedInventory';
import OfferModal from '../components/OfferModal';
import CTASection from '../components/CTASection';

export default function HomePage() {
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [toast, setToast] = useState(null);
  const [searchParams, setSearchParams] = useState({ search: '', max_price: '' });

  const fetchCars = useCallback(async (params = {}) => {
    try {
      const data = await getCars(params);
      setCars(data);
    } catch (err) {
      console.error('Failed to fetch cars:', err);
    }
  }, []);

  useEffect(() => { fetchCars(); }, [fetchCars]);

  const handleSearchChange = (key, value) => {
    setSearchParams((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearch = () => {
    fetchCars(searchParams);
    setTimeout(() => {
      document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleMakeOffer = (car) => setSelectedCar(car);

  const handleOfferSuccess = (car) => {
    setSelectedCar(null);
    setToast(`Offer submitted for ${car.year} ${car.make} ${car.model}!`);
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <>
      <main className="pt-20">
        <HeroSection
          searchParams={searchParams}
          onSearchChange={handleSearchChange}
          onSearch={handleSearch}
        />
        <Categories />
        <TrustSection />
        <FeaturedInventory cars={cars} onMakeOffer={handleMakeOffer} />
        <CTASection />
      </main>

      {selectedCar && (
        <OfferModal
          car={selectedCar}
          onClose={() => setSelectedCar(null)}
          onSuccess={handleOfferSuccess}
        />
      )}

      {toast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-primary text-white px-6 py-4 rounded-xl shadow-lg text-body-md font-bold animate-bounce">
          {toast}
        </div>
      )}
    </>
  );
}
