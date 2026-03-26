import axios from 'axios';

const EXCHANGE_API_BASE = 'https://api.exchangerate-api.com/v4/latest';

export const fetchExchangeRates = async (baseCurrency = 'INR') => {
  try {
    const response = await axios.get(`${EXCHANGE_API_BASE}/${baseCurrency}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch exchange rates:', error);
    return null;
  }
};

export const convertCurrency = async (amount, from = 'INR', to = 'USD') => {
  try {
    const data = await fetchExchangeRates(from);
    if (data && data.rates && data.rates[to]) {
      return {
        amount: amount * data.rates[to],
        rate: data.rates[to],
        from,
        to,
      };
    }
    return null;
  } catch (error) {
    console.error('Currency conversion failed:', error);
    return null;
  }
};
