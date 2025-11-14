

const axios = require("axios");
const { getCache, setCache } = require("../utils/cache");

async function getYahooCMP(symbol) {
  const cacheKey = `cmp_${symbol}`;
  const cached = getCache(cacheKey);

  if (cached) return cached;

  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}`;
    const res = await axios.get(url);

    const result = res.data.chart.result[0];
    const meta = result.meta;

    const cmp = meta.regularMarketPrice; 

  
    setCache(cacheKey, cmp, 15000);

    return cmp;
  } catch (error) {
    console.error("CMP fetch failed:", error.message);
    return null;
  }
}

module.exports = { getYahooCMP };
