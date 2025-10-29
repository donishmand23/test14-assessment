import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  const fetchItems = useCallback(async (params = {}) => {
    const { limit = 20, offset = 0, q = '' } = params;
    const queryParams = new URLSearchParams({ limit, offset, q }).toString();
    
    setLoading(true);
    const abortController = new AbortController();
    
    try {
      const res = await fetch(`/api/items?${queryParams}`, {
        signal: abortController.signal
      });
      const json = await res.json();
      
      return { items: json.items || json, total: json.total, abortController };
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Fetch error:', err);
      }
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateItems = useCallback((items, total) => {
    setItems(items);
    setTotal(total || items.length);
  }, []);

  return (
    <DataContext.Provider value={{ items, loading, total, fetchItems, updateItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);