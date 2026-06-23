function calculateRevenue(rows) {
  return rows.reduce((total, row) => total + Number(row.amount || row.revenue || 0), 0);
}

function calculateGrowthRate(current, previous) {
  if (!previous) {
    return current > 0 ? 100 : 0;
  }

  return Number((((current - previous) / previous) * 100).toFixed(1));
}

module.exports = {
  calculateRevenue,
  calculateGrowthRate,
};
