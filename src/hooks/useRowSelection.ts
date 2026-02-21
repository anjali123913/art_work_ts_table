// src/hooks/useRowSelection.ts
import { useState, useCallback } from 'react';
import type { Artwork } from '../types/artwork';

export function useRowSelection() {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const toggleRow = useCallback((id: number, checked: boolean) => {
    setSelectedIds(prev => {
      const next = new Set(prev);

      if (checked) {
        next.add(id);
      } else {
        next.delete(id);
      }

      return next;
    });
  }, []);

  const toggleAll = useCallback((rows: Artwork[], checked: boolean) => {
    setSelectedIds(prev => {
      const next = new Set(prev);

      rows.forEach(row => {
        if (checked) {
          next.add(row.id);
        } else {
          next.delete(row.id);
        }
      });

      return next;
    });
  }, []);

  const selectNFromPage = useCallback((rows: Artwork[], n: number) => {
    if (n <= 0) return;

    setSelectedIds(prev => {
      const next = new Set(prev);

      rows.slice(0, n).forEach(row => {
        next.add(row.id);
      });

      return next;
    });
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  const isSelected = useCallback(
    (id: number) => selectedIds.has(id),
    [selectedIds]
  );

  return {
    selectedIds,
    toggleRow,
    toggleAll,
    selectNFromPage,
    clearSelection,
    isSelected
  };
}