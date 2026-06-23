function calculateConversionRate(purchases, visitors) {
  if (!visitors) {
    return 0;
  }

  return Number(((purchases / visitors) * 100).toFixed(2));
}

function calculateCartAbandonment(addToCart, purchases) {
  if (!addToCart) {
    return 0;
  }

  return Number((((addToCart - purchases) / addToCart) * 100).toFixed(2));
}

function calculateDropOff(previousStage, nextStage) {
  if (!previousStage) {
    return 0;
  }

  return Number((((previousStage - nextStage) / previousStage) * 100).toFixed(2));
}

module.exports = {
  calculateConversionRate,
  calculateCartAbandonment,
  calculateDropOff,
};
