import React, { useState, useEffect } from 'react';
import { requestService } from '../../services/requestService';
import Badge from '../../components/common/Badge';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import { ShoppingBag } from 'lucide-react';

export const MyPurchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const res = await requestService.getMyRequests();
        if (res.success) {
          // Filter only AFFORDABLE item purchases
          const affordableOnly = res.data.filter((r) => r.listingType === 'AFFORDABLE');
          setPurchases(affordableOnly);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPurchases();
  }, []);

  if (loading) return <Loader label="Loading your affordable purchase history..." />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <ShoppingBag className="w-6 h-6 text-amber-500" />
          My Affordable Purchases
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          History of affordable second-hand resources acquired through ReShare.
        </p>
      </div>

      {purchases.length === 0 ? (
        <EmptyState
          title="No affordable purchases yet"
          description="Explore second-hand laptops, textbooks, and furniture listed at reasonable prices."
          actionText="Browse Affordable Exchange"
          onAction={() => window.location.href = '/explore?type=AFFORDABLE'}
        />
      ) : (
        <div className="space-y-4">
          {purchases.map((p) => (
            <div key={p._id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                  {p.resource?.category || 'Second-Hand Item'}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">{p.resource?.title || 'Resource'}</h3>
                <p className="text-xs text-slate-500">Provider: {p.provider?.name} • Qty: {p.requestedQuantity}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-extrabold text-amber-600">₹{p.totalAmount}</p>
                <Badge type={p.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPurchases;
