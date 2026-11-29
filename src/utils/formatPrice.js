// The Fake Store API gives prices in US dollars. For Indian users we
// show prices in rupees instead, using a fixed conversion rate
// (1 USD = 83 INR) and rounding to the nearest rupee.
const INR_RATE = 83;

export function formatPrice(usdPrice) {
  const rupees = Math.round(usdPrice * INR_RATE);
  return "₹" + rupees.toLocaleString("en-IN");
}
