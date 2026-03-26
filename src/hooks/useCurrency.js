import { useState, useEffect, useCallback } from 'react';
import { fetchExchangeRates } from '../services/api';
import { formatCurrency } from '../utils/currencyFormatter';

export const useCurrency = (baseCurrency = 'INR') => {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(baseCurrency);

  useEffect(() => {
    const loadRates = async () => {
      setLoading(true);
      const data = await fetchExchangeRates(baseCurrency);
      if (data) {
        setRates(data.rates);
      }
      setLoading(false);
    };
    loadRates();
  }, [baseCurrency]);

  const convert = useCallback((amount, to) => {
    if (!rates || !rates[to]) return amount;
    return amount * rates[to];
  }, [rates]);

  const format = useCallback((amount, currency) => {
    const curr = currency || selectedCurrency;
    return formatCurrency(amount, curr);
  }, [selectedCurrency]);

  const POPULAR_CURRENCIES = ['INR', 'USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD'];

  return {
    rates,
    loading,
    selectedCurrency,
    setSelectedCurrency,
    convert,
    format,
    popularCurrencies: POPULAR_CURRENCIES,
  };
};
