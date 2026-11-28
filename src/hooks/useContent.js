import { useState, useEffect, useCallback } from 'react';
import { getContent, saveContent } from '../lib/db';

export function useContent(id, defaultValue) {
  const [value,  setValueState] = useState(defaultValue);

  useEffect(() => {
    getContent(id).then(stored => {
      if (stored !== null) setValueState(stored);
    });
  }, [id]);

  const setValue = useCallback((newVal) => {
    setValueState(newVal);
    saveContent(id, newVal);
  }, [id]);

  return [value, setValue];
}
