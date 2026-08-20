export const DEFAULT_DELIVERY_PRICING = {
  baseFee: 40,
  ratePerKm: 10,
  minFee: 40,
  maxFee: 500
};

export const calculateDeliveryFee = (distanceKm, customPricing = null) => {
  const pricing = customPricing || DEFAULT_DELIVERY_PRICING;
  const dist = Math.max(0, parseFloat(distanceKm) || 1);
  const rawFee = pricing.baseFee + (dist * pricing.ratePerKm);
  const roundedFee = Math.round(rawFee);
  return Math.min(Math.max(roundedFee, pricing.minFee), pricing.maxFee);
};
