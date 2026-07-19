import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getOffers } from '../api';

export default function AdminPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!token) { navigate('/admin/login'); return; }
    getOffers(token)
      .then(setOffers)
      .catch(() => { logout(); navigate('/admin/login'); })
      .finally(() => setLoading(false));
  }, [token, navigate, logout]);

  const statusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-surface pt-20">
      <div className="max-w-6xl mx-auto px-margin-desktop py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-display-lg text-on-surface">Offers Dashboard</h1>
            <p className="text-body-lg text-on-surface-variant mt-2">
              View all client purchase offers
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={logout}
              className="text-on-surface-variant hover:text-error transition-colors text-sm font-semibold flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
              Logout
            </button>
            <a
              href="/"
              className="text-primary font-bold text-label-bold hover:underline flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              Back to Store
            </a>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-on-surface-variant">Loading offers...</div>
        ) : offers.length === 0 ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-outline mb-4">inbox</span>
            <p className="text-body-lg text-on-surface-variant">No offers yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer"
                onClick={() => setExpanded(expanded === offer.id ? null : offer.id)}
              >
                <div className="p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-on-surface text-lg">{offer.client_name}</div>
                    <div className="text-body-md text-on-surface-variant">{offer.client_email}</div>
                    {offer.client_phone && (
                      <div className="text-body-md text-on-surface-variant">{offer.client_phone}</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold">{offer.Car?.make} {offer.Car?.model}</div>
                    <div className="text-body-md text-on-surface-variant">{offer.Car?.year}</div>
                  </div>
                  <div className="text-left md:text-right">
                    <div className="text-body-md text-on-surface-variant">List price</div>
                    <div className="font-semibold">${Number(offer.Car?.price).toLocaleString()}</div>
                  </div>
                  <div className="text-left md:text-right">
                    <div className="text-body-md text-on-surface-variant">Client offer</div>
                    <div className="text-price-display text-primary font-bold">
                      ${Number(offer.offered_price).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-2">
                    <span className={`inline-block px-3 py-1 rounded-full text-label-bold text-xs font-bold uppercase ${statusColor(offer.status)}`}>
                      {offer.status}
                    </span>
                    <span className="text-body-md text-on-surface-variant text-xs">
                      {new Date(offer.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="text-on-surface-variant">
                    <span className={`material-symbols-outlined transition-transform ${expanded === offer.id ? 'rotate-180' : ''}`}>
                      expand_more
                    </span>
                  </div>
                </div>
                {expanded === offer.id && offer.message && (
                  <div className="px-6 pb-6 pt-2 border-t border-outline-variant/30">
                    <p className="text-label-bold text-on-surface-variant mb-1">Message:</p>
                    <p className="text-body-md text-on-surface">{offer.message}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
