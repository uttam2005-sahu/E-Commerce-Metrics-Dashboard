function calculateAov(revenue, orderCount) {
  if (!orderCount) {
    return 0;
  }

  return Number((revenue / orderCount).toFixed(2));
}

module.exports = {
  calculateAov,
};
