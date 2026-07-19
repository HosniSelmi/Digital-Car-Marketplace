export default function CTASection() {
  return (
    <section className="max-w-container-max mx-auto px-margin-desktop mb-section-gap">
      <div className="bg-primary rounded-3xl p-12 md:p-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuARfSFWQKEa6rzuYBZbvYitv9S6aWb4et8JDak-zDQnUs_EaNVUBI-B1rcl-4_ApyBMSSTuBcZXvKNUybxx-WjEEFFUMZ0spqX2X7NeQWa2U2iz2AAxzOZa5sYojNnCpKf_YPlQMQPQEoFqgPlidO0ej9qW9NmVtMVCioe6KEl0JfCMmI-1dCK9O1Zdv1qQsw-uo_O79Gr7_5balBaK8YFvZYhW9mBb9k1cWonWRJgbI35kILRiiKycW10P3XFsHQ9ovJt2mqc2wNDn')",
            }}
          />
        </div>
        <div className="relative z-10 max-w-xl">
          <h2 className="text-display-lg text-white mb-6">Ready to upgrade your journey?</h2>
          <p className="text-body-lg text-white/80 mb-10">
            Get a competitive instant offer for your trade-in and start your financing application in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-label-bold hover:bg-surface-container-low transition-all shadow-lg">
              Get Your Trade-In Value
            </button>
            <button className="bg-transparent border border-white/40 text-white px-8 py-4 rounded-xl font-bold text-label-bold hover:bg-white/10 transition-all">
              Start Purchase Flow
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
