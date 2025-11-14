

const axios = require("axios");
const { getCache, setCache } = require("../utils/cache");

async function getGoogleMetrics(symbol) {
  const cacheKey = `metrics_${symbol}`;
  const cached = getCache(cacheKey);

  if (cached) return cached;

  try {
    const url = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${symbol}?modules=summaryDetail,defaultKeyStatistics`;
    const res = await axios.get(url);

    const summary = res.data.quoteSummary.result[0];

    const peRatio =
      summary.summaryDetail.trailingPE?.raw ||
      summary.defaultKeyStatistics.forwardPE?.raw ||
      null;

    const earnings =
      summary.defaultKeyStatistics.trailingEps?.raw ||
      summary.defaultKeyStatistics.forwardEps?.raw ||
      null;

    const metrics = { peRatio, earnings };

    setCache(cacheKey, metrics, 15000);

    return metrics;
  } catch (error) {
    console.error("Metrics fetch failed:", error.message);
    return {
      peRatio: null,
      earnings: null,
    };
  }
}

module.exports = { getGoogleMetrics };
