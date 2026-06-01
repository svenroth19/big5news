import { useState, useEffect } from 'react';
import type { Transfer } from '../types/football';
import { FALLBACK_TRANSFERS } from '../data/fallback';

interface UseTransfersResult {
  transfers: Transfer[];
  loading: boolean;
  error: string | null;
}

export function useTransfers(): UseTransfersResult {
  const [transfers, setTransfers] = useState<Transfer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    // Transfers kommen direkt aus Fallback-Daten (API-Limit schont)
    setTransfers(FALLBACK_TRANSFERS);
    setLoading(false);
    setError(null);
  }, []);

  return { transfers, loading, error };
}
