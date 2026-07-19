export default function Footer() {
  return (
    <footer className="bg-surface-container-highest border-t border-outline-variant">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop py-section-gap max-w-container-max mx-auto">
        <div className="col-span-1">
          <div className="text-display-lg-mobile font-bold text-on-surface mb-6">DriveTrust</div>
          <p className="text-body-md text-on-surface-variant">
            The most trusted destination for premium pre-owned vehicles. Quality, transparency, and service delivered to your door.
          </p>
        </div>
        <div>
          <h4 className="text-label-bold text-on-surface mb-6 uppercase tracking-wider">Company</h4>
          <ul className="space-y-4">
            <li><a className="text-body-md text-on-surface-variant hover:text-primary transition-all" href="#">How it Works</a></li>
            <li><a className="text-body-md text-on-surface-variant hover:text-primary transition-all" href="#">Inspection Process</a></li>
            <li><a className="text-body-md text-on-surface-variant hover:text-primary transition-all" href="#">Shipping & Delivery</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-label-bold text-on-surface mb-6 uppercase tracking-wider">Support</h4>
          <ul className="space-y-4">
            <li><a className="text-body-md text-on-surface-variant hover:text-primary transition-all" href="#">Warranty</a></li>
            <li><a className="text-body-md text-on-surface-variant hover:text-primary transition-all" href="#">Privacy Policy</a></li>
            <li><a className="text-body-md text-on-surface-variant hover:text-primary transition-all" href="#">Contact Support</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-label-bold text-on-surface mb-6 uppercase tracking-wider">Subscribe</h4>
          <p className="text-body-md text-on-surface-variant mb-4">Get the latest inventory alerts.</p>
          <div className="flex gap-2">
            <input className="bg-surface-container-low border border-outline-variant rounded-lg px-4 py-2 w-full focus:ring-1 focus:ring-primary outline-none" placeholder="Email address" type="email" />
            <button className="bg-primary text-white p-2 rounded-lg hover:bg-primary-container transition-colors">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop py-8 border-t border-outline-variant/30 text-center">
        <p className="text-body-md text-on-surface-variant">&copy; 2024 DriveTrust Automotive. All rights reserved. Licensed Dealer.</p>
      </div>
    </footer>
  );
}
