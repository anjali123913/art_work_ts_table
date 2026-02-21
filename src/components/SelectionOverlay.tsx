// src/components/SelectionOverlay.tsx
import React, { useState, useRef } from 'react';
import { OverlayPanel } from 'primereact/overlaypanel';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from 'primereact/button';
import { Divider } from 'primereact/divider';

interface SelectionOverlayProps {
  rows: Artwork[];
  onSelect: (n: number) => void;
}

export function SelectionOverlay({ rows, onSelect }: SelectionOverlayProps) {
  const [n, setN] = useState<number | null>(null);
  const op = useRef<OverlayPanel>(null);

  const handleSelect = () => {
    if (n && n > 0) {
      onSelect(Math.min(n, rows.length));
      op.current?.hide();
      setN(null);
    }
  };

  const selectAll = () => {
    onSelect(rows.length);
    op.current?.hide();
  };

  const clearCurrentPage = () => {
    onSelect(0);
    op.current?.hide();
    setN(null);
  };

  return (
    <>
      <Button
        type="button"
        icon="pi pi-sliders-h"
        label="Select"
        onClick={(e) => op.current?.toggle(e)}
        className="p-button-outlined p-button-sm"
        tooltip="Quick select options"
        tooltipOptions={{ position: 'bottom' }}
      />
      <OverlayPanel ref={op} className="shadow-4 border-round-lg">
        <div className="p-3" style={{ width: '280px' }}>
          <h3 className="text-md font-medium m-0 mb-3 text-gray-700">Quick Select</h3>
          
          <div className="mb-3">
            <label className="block text-sm text-gray-600 mb-2">Select first N rows</label>
            <div className="flex gap-2">
              <InputNumber
                value={n}
                onValueChange={(e) => setN(e.value)}
                placeholder="Enter number"
                min={0}
                max={rows.length}
                className="flex-1"
                size={5}
              />
              <Button 
                icon="pi pi-check" 
                onClick={handleSelect}
                disabled={!n || n <= 0}
                className="p-button-sm"
              />
            </div>
          </div>

          <Divider className="my-3" />
          
          <div className="flex flex-column gap-2">
            <Button 
              label={`Select all (${rows.length})`} 
              icon="pi pi-check-square" 
              onClick={selectAll}
              className="p-button-outlined p-button-sm w-full text-left"
            />
            <Button 
              label="Clear current page" 
              icon="pi pi-times" 
              onClick={clearCurrentPage}
              className="p-button-outlined p-button-secondary p-button-sm w-full text-left"
            />
          </div>

          <div className="mt-3 pt-2 border-top-1 surface-border text-xs text-gray-500">
            {rows.length} rows available on current page
          </div>
        </div>
      </OverlayPanel>
    </>
  );
}