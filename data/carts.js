export const carts = [];

export function addToCart(productId) {
  let matchingId;

  carts.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      matchingId = cartItem;
    }
  });
  if (matchingId) {
    matchingId.quantity++;
  } else {
    carts.push({
      productId: productId,
      quantity: 1,
    });
  }
}
