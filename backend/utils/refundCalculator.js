function calculateRefundRate(refundedOrders, totalOrders) {
  if (!totalOrders) {
    return 0;
  }

  return Number(((refundedOrders / totalOrders) * 100).toFixed(2));
}

module.exports = {
  calculateRefundRate,
};
