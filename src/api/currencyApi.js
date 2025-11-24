import axios from 'axios';

const EXCHANGE_API_URL = 'https://api.exchangerate-api.com/v4/latest';

let ratesCache = null;
let cacheTimestamp = null;
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

export const currencyApi = {
  getExchangeRates: async (baseCurrency = 'USD') => {
    if (ratesCache && cacheTimestamp && (Date.now() - cacheTimestamp < CACHE_DURATION)) {
      return ratesCache;
    }

    try {
      const response = await axios.get(`${EXCHANGE_API_URL}/${baseCurrency}`);
      ratesCache = response.data.rates;
      cacheTimestamp = Date.now();
      return ratesCache;
    } catch (error) {
      console.error('Failed to fetch exchange rates:', error);
      return {
        USD: 1,
        TRY: 42.5 
      };
    }
  },

  convertAmount: async (amount, fromCurrency, toCurrency) => {
    if (fromCurrency === toCurrency) {
      return amount;
    }

    const rates = await currencyApi.getExchangeRates('USD');

    const amountInUSD = fromCurrency === 'USD' ? amount : amount / rates[fromCurrency];
    const convertedAmount = toCurrency === 'USD' ? amountInUSD : amountInUSD * rates[toCurrency];

    return convertedAmount;
  }
};
