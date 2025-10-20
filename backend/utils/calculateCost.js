export function calculateCost(items, weight, serviceType) {
  let cost = 0;

  items.forEach((item) => {
    const itemName = item.trim().toLowerCase();
    
    if (itemName.includes("shoe") || itemName.includes("sport")) {
      // Sport shoes cleaning - fixed 100 rupees per item
      cost += 100;
    } else if (itemName.includes("blanket") || itemName.includes("bedsheet")) {
      // Blanket/Bedsheet - 80 rupees per kg
      cost += 80 * weight;
    } else {
      // Regular clothes - price depends on service type
      if (serviceType === "Wash, Fold & Iron") {
        cost += 55 * weight; // Wash and steam iron
      } else {
        cost += 35 * weight; // Wash and fold
      }
    }
  });

  return Math.round(cost); // Round to nearest rupee
}