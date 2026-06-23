function calculateReturningCustomerRate(returningCustomers, totalCustomers) {
  if (!totalCustomers) {
    return 0;
  }

  return Number(((returningCustomers / totalCustomers) * 100).toFixed(2));
}

module.exports = {
  calculateReturningCustomerRate,
};
