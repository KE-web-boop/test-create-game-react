import { useState, useEffect } from 'react';

const DEFAULT_DATA = {
  countClicks: 0,
  passives: [],
};

export function useLocalStorage() {
  const [data, setData] = useState(() => {
    try {
      const savedData = localStorage.getItem('data');

      return savedData
        ? JSON.parse(savedData)
        : DEFAULT_DATA;
    } catch {
      return DEFAULT_DATA;
    }
  });

  useEffect(() => {
    localStorage.setItem('data', JSON.stringify(data));
  }, [data]);

  const setDate = (key, value) => {
    setData((oldData) => ({
      ...oldData,
      [key]: value,
    }));
  };

  return { data, setDate };
}
