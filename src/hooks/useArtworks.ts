// src/hooks/useArtworks.ts
import { useState, useEffect, useCallback } from 'react';

interface UseArtworksReturn {
  data: Artwork[];
  loading: boolean;
  totalRecords: number;
  page: number;
  setPage: (page: number) => void;
}

export function useArtworks(initialPage = 1): UseArtworksReturn {
  const [data, setData] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalRecords, setTotalRecords] = useState(0);
  const [page, setPage] = useState(initialPage);

  const fetchPage = useCallback(async (pageNum: number) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.artic.edu/api/v1/artworks?page=${pageNum}`
      );
      const result = await response.json();
      setData(result.data);
      setTotalRecords(result.pagination.total);
    } catch (error) {
      console.error('Failed to fetch artworks:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPage(page);
  }, [page, fetchPage]);

  return { data, loading, totalRecords, page, setPage };
}