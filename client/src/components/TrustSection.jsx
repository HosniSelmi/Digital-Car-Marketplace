export default function TrustSection() {
  return (
    <section className="bg-surface-container-low py-section-gap">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="text-center mb-16">
          <h2 className="text-display-lg text-on-surface mb-4">Why DriveTrust?</h2>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            We've reimagined car buying from the ground up to ensure every vehicle meets the highest standards of quality and trust.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: 'verified', title: '150-Point Inspection', desc: 'Every car undergoes a rigorous mechanical and safety inspection by our master technicians.' },
            { icon: 'published_with_changes', title: '7-Day Money-Back', desc: 'Not the perfect fit? Return it within 7 days or 250 miles for a full refund, no questions asked.' },
            { icon: 'local_shipping', title: 'Doorstep Delivery', desc: "Skip the dealership. We'll deliver your new car directly to your home or office on your schedule." },
          ].map((item, i) => (
            <div key={i} className="text-center group">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
              </div>
              <h3 className="text-headline-md mb-4 text-on-surface">{item.title}</h3>
              <p className="text-body-md text-on-surface-variant">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
