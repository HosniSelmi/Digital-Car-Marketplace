export default function HeroSection({ searchParams, onSearchChange, onSearch }) {
  return (
    <section className="relative min-h-[870px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-90 scale-105"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDZX98bRWvSlm0qa0dgDqarvlh7Ot1XyxERVvypIQqu-faTXL1teKj5PrOAdjIJtqqN-HSGKDSEAqLZDO6wDNfLXCh8sgEM4vCepLgIwJ8OlxqF4PFmwAVapQuDb_Daobk3jTQmhhKYUtMzN1rVPNPN8NBsHkKv21YYbwRcu7YEura6t7c5RczrFS97C31G-lCFs4AfDGizFB7tLfuSkMiKGo1Qm5vjijAr_1fN7bRSl2guH--il8obEcnkTsg8DKw1cU8GWkuhb8Lk')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/60 to-transparent" />
      </div>
      <div className="relative z-10 w-full max-w-container-max mx-auto px-margin-desktop">
        <div className="max-w-2xl">
          <h1 className="text-display-lg text-on-surface mb-6 leading-tight">
            Find your <br /><span className="text-primary">perfect drive.</span>
          </h1>
          <p className="text-body-lg text-on-surface-variant mb-10">
            Experience the future of car buying with total transparency and door-to-door delivery. Every vehicle is DriveTrust certified.
          </p>
          <div className="bg-white p-2 rounded-xl shadow-lg border border-outline-variant/30 flex flex-col md:flex-row gap-2">
            <div className="flex-1 px-4 py-3 flex items-center gap-3 border-b md:border-b-0 md:border-r border-outline-variant/30">
              <span className="material-symbols-outlined text-outline">directions_car</span>
              <input
                className="w-full border-none focus:ring-0 text-body-md text-on-surface placeholder:text-outline bg-transparent outline-none"
                placeholder="Make or Model"
                type="text"
                value={searchParams.search}
                onChange={(e) => onSearchChange('search', e.target.value)}
              />
            </div>
            <div className="flex-1 px-4 py-3 flex items-center gap-3">
              <span className="material-symbols-outlined text-outline">payments</span>
              <select
                className="w-full border-none focus:ring-0 text-body-md text-on-surface bg-transparent outline-none"
                value={searchParams.max_price}
                onChange={(e) => onSearchChange('max_price', e.target.value)}
              >
                <option value="">Max Price</option>
                <option value="20000">$20,000</option>
                <option value="40000">$40,000</option>
                <option value="60000">$60,000+</option>
              </select>
            </div>
            <button
              onClick={onSearch}
              className="bg-primary text-white px-8 py-3 rounded-lg font-bold text-label-bold hover:bg-primary-container transition-all flex items-center justify-center gap-2"
            >
              Search Inventory
              <span className="material-symbols-outlined text-[20px]">search</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
