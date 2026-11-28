import { useState, useEffect } from 'react';
import { initDB } from '../lib/db';

export function useDB() {
  const [state, setState] = useState({ db: null, loading: true, error: null });

  useEffect(() => {
    initDB()
      .then(db  => setState({ db, loading: false, error: null }))
      .catch(err => setState({ db: null, loading: false, error: err }));
  }, []);

  return state;
}
