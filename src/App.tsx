// src/App.tsx
import React, { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Paginator } from 'primereact/paginator';
import { Checkbox } from 'primereact/checkbox';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Badge } from 'primereact/badge';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Toolbar } from 'primereact/toolbar';
import { Tag } from 'primereact/tag';
import { useArtworks } from './hooks/useArtworks';
import { useRowSelection } from './hooks/useRowSelection';
import { SelectionOverlay } from './components/SelectionOverlay';
import type { Artwork } from './types/artwork';

function App() {
  const { data, loading, totalRecords, page, setPage } = useArtworks();
  const { selectedIds, toggleRow, toggleAll, selectNFromPage, clearSelection } = useRowSelection();
  const [globalFilter, setGlobalFilter] = useState('');

  const onPageChange = (event: { page: number }) => {
    setPage(event.page + 1);
  };

  const onRowCheck = (rowData: Artwork, checked: boolean) => {
    toggleRow(rowData.id, checked);
  };

  const onHeaderCheck = (checked: boolean) => {
    toggleAll(data, checked);
  };

  const selectionCheckbox = (rowData: Artwork) => {
    return (
      <div className="flex align-items-center justify-content-center">
        <Checkbox
      checked={selectedIds.has(rowData.id)}
          onChange={(e) => onRowCheck(rowData, e.checked ?? false)}
          className={`p-checkbox-lg ${selectedIds.has(rowData.id) ? 'p-checkbox-checked' : ''}`}
        />
      </div>
    );
  };

  const headerCheckbox = () => {
    const allSelected = data.length > 0 && data.every(row => selectedIds.has(row.id));
    const someSelected = data.some(row => selectedIds.has(row.id));
    
    return (
      <div className="flex align-items-center justify-content-center gap-2">
        <Checkbox
          checked={allSelected}
          onChange={(e) => onHeaderCheck(e.checked ?? false)}
          className={`p-checkbox-lg ${allSelected ? 'p-checkbox-checked' : ''}`}
        />
      </div>
    );
  };

  const titleTemplate = (rowData: Artwork) => {
    return (
      <div className="font-medium text-primary">
        {rowData.title || 'Untitled'}
      </div>
    );
  };

  const artistTemplate = (rowData: Artwork) => {
    return (
      <div className="flex align-items-center gap-2">
        <i className="pi pi-user text-secondary" style={{ fontSize: '0.875rem' }}></i>
        <span>{rowData.artist_display || 'Unknown'}</span>
      </div>
    );
  };

  const originTemplate = (rowData: Artwork) => {
    return (
      <Tag 
        value={rowData.place_of_origin || 'Unknown'} 
        severity={rowData.place_of_origin ? 'info' : 'secondary'}
        rounded
      />
    );
  };

  const dateTemplate = (rowData: Artwork) => {
    return (
      <div className="flex align-items-center gap-2">
        <i className="pi pi-calendar text-secondary" style={{ fontSize: '0.875rem' }}></i>
        <span>{rowData.date_start} - {rowData.date_end}</span>
      </div>
    );
  };

  const inscriptionsTemplate = (rowData: Artwork) => {
    if (!rowData.inscriptions) return <span className="text-secondary">—</span>;
    return (
      <span className="text-sm text-secondary">
        {rowData.inscriptions.length > 50 
          ? `${rowData.inscriptions.substring(0, 50)}...` 
          : rowData.inscriptions}
      </span>
    );
  };

  const leftToolbarTemplate = () => {
    return (
      <div className="flex align-items-center gap-3 flex-wrap">
        <SelectionOverlay rows={data} onSelect={(n) => selectNFromPage(data, n)} />
        {selectedIds.size > 0 && (
          <Badge 
            value={`${selectedIds.size} selected`} 
            severity="success"
            className="p-mx-2"
          ></Badge>
        )}
      </div>
    );
  };

  const rightToolbarTemplate = () => {
    return (
      <div className="flex align-items-center gap-2">
        <span className="p-input-icon-left">
          <i className="pi pi-search" />
          <input 
            type="text" 
            className="p-inputtext p-component p-inputtext-sm"
            placeholder="Search..." 
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
          />
        </span>
        {selectedIds.size > 0 && (
          <Button 
            icon="pi pi-times" 
            className="p-button-rounded p-button-outlined p-button-secondary p-button-sm" 
            onClick={clearSelection}
            tooltip="Clear selection"
            tooltipOptions={{ position: 'bottom' }}
          />
        )}
      </div>
    );
  };

  if (loading && !data.length) {
    return (
      <div className="flex align-items-center justify-content-center min-h-screen bg-gray-50">
        <Card className="text-center p-5 shadow-2">
          <ProgressSpinner 
            style={{ width: '50px', height: '50px' }} 
            strokeWidth="4" 
            fill="var(--surface-ground)" 
            animationDuration=".5s"
          />
          <p className="mt-3 text-gray-600 font-medium">Loading artworks...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Card className="shadow-3">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-800 m-0 flex align-items-center gap-2">
            <i className="pi pi-images text-primary" style={{ fontSize: '1.5rem' }}></i>
            Art Institute of Chicago
          </h1>
          <p className="text-gray-500 mt-2 mb-0">Browse and select artworks from the collection</p>
        </div>

        <Toolbar 
          left={leftToolbarTemplate} 
          right={rightToolbarTemplate}
          className="mb-4 border-round-lg bg-gray-100"
        />

        <div className="border-1 border-gray-200 border-round-lg overflow-hidden">
         <DataTable
  key={selectedIds.size}   // 👈 THIS IS THE FIX
  value={data}
  dataKey="id"
  className="p-datatable-sm"
  stripedRows
  showGridlines
  globalFilter={globalFilter}
  emptyMessage="No artworks found."
>
            <Column 
              header={headerCheckbox}
              body={selectionCheckbox}
              style={{ width: '4rem' }}
              headerStyle={{ backgroundColor: '#f8f9fa' }}
            />
            <Column 
              field="title" 
              header="Title" 
              body={titleTemplate}
              sortable
              style={{ minWidth: '200px' }}
            />
            <Column 
              field="place_of_origin" 
              header="Origin" 
              body={originTemplate}
              sortable
              style={{ width: '150px' }}
            />
            <Column 
              field="artist_display" 
              header="Artist" 
              body={artistTemplate}
              sortable
              style={{ minWidth: '200px' }}
            />
            <Column 
              field="inscriptions" 
              header="Inscriptions" 
              body={inscriptionsTemplate}
              style={{ minWidth: '200px' }}
            />
            <Column 
              field="date_start" 
              header="Date" 
              body={dateTemplate}
              sortable
              style={{ width: '180px' }}
            />
          </DataTable>
        </div>

        <div className="mt-4 flex align-items-center justify-content-between flex-wrap gap-3">
          <div className="text-sm text-gray-500">
            Showing page {page} of {Math.ceil(totalRecords / 12)} • {totalRecords} total records
          </div>
          <Paginator
            first={(page - 1) * 12}
            rows={12}
            totalRecords={totalRecords}
            onPageChange={onPageChange}
            template={{
              layout: 'PrevPageLink PageLinks NextPageLink RowsPerPageDropdown CurrentPageReport'
            }}
            className="bg-transparent border-none"
          />
        </div>

        {selectedIds.size > 0 && (
          <div className="mt-4 p-3 bg-primary-50 border-round-lg border-1 border-primary-200 flex align-items-center gap-3">
            <i className="pi pi-check-circle text-primary" style={{ fontSize: '1.2rem' }}></i>
            <span className="font-medium text-primary-900">
              {selectedIds.size} artwork{selectedIds.size !== 1 ? 's' : ''} selected across all pages
            </span>
          </div>
        )}
      </Card>
    </div>
  );
}

export default App;