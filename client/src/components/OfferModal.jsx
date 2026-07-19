import { useState } from 'react';
import { submitOffer } from '../api';

export default function OfferModal({ car, onClose, onSuccess }) {
  const [form, setForm] = useState({
    client_name: '',
    client_email: '',
    client_phone: '',
    offered_price: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.client_name || !form.client_email || !form.offered_price) {
      setError('Name, email, and offer price are required.');
      return;
    }
    setSubmitting(true);
    try {
      await submitOffer({ car_id: car.id, ...form });
      onSuccess(car);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="bg-surface rounded-2xl max-w-lg w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
        <button className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface" onClick={onClose}>
          <span className="material-symbols-outlined">close</span>
        </button>
        <h2 className="text-headline-md mb-2">Make an Offer</h2>
        <p className="text-body-md text-on-surface-variant mb-6">
          {car.year} {car.make} {car.model} &mdash; <span className="text-primary font-bold">${car.price?.toLocaleString()}</span>
        </p>
        {error && <p className="text-error text-sm mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input name="client_name" placeholder="Full Name" value={form.client_name} onChange={handleChange}
              className="border border-outline-variant rounded-lg px-4 py-3 text-body-md bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary" required />
            <input name="client_email" type="email" placeholder="Email" value={form.client_email} onChange={handleChange}
              className="border border-outline-variant rounded-lg px-4 py-3 text-body-md bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary" required />
          </div>
          <input name="client_phone" placeholder="Phone" value={form.client_phone} onChange={handleChange}
            className="w-full border border-outline-variant rounded-lg px-4 py-3 text-body-md bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary" />
          <div>
            <label className="text-label-bold text-on-surface-variant block mb-1">Your Offer</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold">$</span>
              <input name="offered_price" type="number" step="0.01" placeholder="0.00" value={form.offered_price} onChange={handleChange}
                className="w-full border border-outline-variant rounded-lg pl-8 pr-4 py-3 text-price-display bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary" required />
            </div>
          </div>
          <textarea name="message" placeholder="Message (optional)" rows={3} value={form.message} onChange={handleChange}
            className="w-full border border-outline-variant rounded-lg px-4 py-3 text-body-md bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary resize-none" />
          <button type="submit" disabled={submitting}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-label-bold hover:bg-primary-container transition-all disabled:opacity-50">
            {submitting ? 'Submitting...' : 'Submit Offer'}
          </button>
        </form>
      </div>
    </div>
  );
}
