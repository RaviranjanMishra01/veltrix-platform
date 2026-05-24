/**
 * Format price dynamically based on user currency settings, defaulting to INR (₹)
 * @param {number|string} price 
 * @param {string} currency 
 * @returns {string}
 */
export const formatPrice = (price, currency = "INR (₹)") => {
  const amount = Number(price) || 0;
  
  if (currency.includes("INR") || currency.includes("₹")) {
    return `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  if (currency.includes("EUR") || currency.includes("€")) {
    return `€${amount.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  if (currency.includes("GBP") || currency.includes("£")) {
    return `£${amount.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  if (currency.includes("USD") || currency.includes("$")) {
    return `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  
  // Default fallback to INR (₹)
  return `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
