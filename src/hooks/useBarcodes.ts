import { useState, useEffect, useCallback } from 'react';
import { api } from '@/services/api';
import type { Barcode, BarcodeStats, BarcodeFormData } from '@/types/barcode';

export function useBarcodes() {
  const [barcodes, setBarcodes] = useState<Barcode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBarcodes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getAll();
      setBarcodes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBarcodes();
  }, [fetchBarcodes]);

  const createBarcode = async (data: BarcodeFormData) => {
    const newBarcode = await api.create(data);
    setBarcodes((prev) => [newBarcode, ...prev]);
    return newBarcode;
  };

  const updateBarcode = async (id: string, data: Partial<BarcodeFormData>) => {
    const updated = await api.update(id, data);
    setBarcodes((prev) =>
      prev.map((b) => (b._id === id ? updated : b))
    );
    return updated;
  };

  const deleteBarcode = async (id: string) => {
    await api.delete(id);
    setBarcodes((prev) => prev.filter((b) => b._id !== id));
  };

  return {
    barcodes,
    loading,
    error,
    refresh: fetchBarcodes,
    createBarcode,
    updateBarcode,
    deleteBarcode,
  };
}

export function useBarcodeStats() {
  const [stats, setStats] = useState<BarcodeStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getStats();
      setStats(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, loading, refresh: fetchStats };
}

export function useTopBarcodes() {
  const [barcodes, setBarcodes] = useState<Barcode[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTop = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getTop();
      setBarcodes(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTop();
  }, [fetchTop]);

  return { barcodes, loading, refresh: fetchTop };
}

export function useSearchBarcode() {
  const [result, setResult] = useState<Barcode | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = async (barcode: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.search(barcode);
      setResult(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No encontrado');
      setResult(null);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setResult(null);
    setError(null);
  };

  return { result, loading, error, search, clear };
}
