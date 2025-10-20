export async function generateUniqueToken(OrderModel) {
  let token;
  let exists = true;

  while (exists) {
    token = Math.floor(Math.random() * 1000) + 1; // 1–1000
    exists = await OrderModel.findOne({ pickupToken: token, redeemed: false });
  }

  return token;
}
