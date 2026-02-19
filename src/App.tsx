import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, LayoutGrid, List, BarChart3, RefreshCw } from 'lucide-react';
import { Toaster, toast } from 'sonner';

import { StatsCards } from '@/components/StatsCards';
import { SearchBar } from '@/components/SearchBar';
import { BarcodeForm } from '@/components/BarcodeForm';
import { BarcodeCard } from '@/components/BarcodeCard';
import { BarcodeTable } from '@/components/BarcodeTable';
import { BarcodeDetail } from '@/components/BarcodeDetail';
import { TopBarcodes } from '@/components/TopBarcodes';
import BarcodeScanner from '@/components/BarcodeScanner';

import { useBarcodes, useBarcodeStats, useTopBarcodes, useSearchBarcode } from '@/hooks/useBarcodes';
import type { Barcode, BarcodeFormData } from '@/types/barcode';

function App() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [formOpen, setFormOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [editingBarcode, setEditingBarcode] = useState<Barcode | null>(null);
  const [viewingBarcode, setViewingBarcode] = useState<Barcode | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Para el scanner
  const [scanning, setScanning] = useState(false);

  // Para prellenar el formulario desde el scanner
  const [defaultFormData, setDefaultFormData] = useState<BarcodeFormData | undefined>();

  const { barcodes, loading, error, refresh, createBarcode, updateBarcode, deleteBarcode } = useBarcodes();
  const { stats, loading: statsLoading, refresh: refreshStats } = useBarcodeStats();
  const { barcodes: topBarcodes, loading: topLoading, refresh: refreshTop } = useTopBarcodes();
  const { result: searchResult, loading: searchLoading, search, clear: clearSearch } = useSearchBarcode();

  const handleRefresh = () => {
    refresh();
    refreshStats();
    refreshTop();
    toast.success('Datos actualizados');
  };

  const handleCreate = async (data: BarcodeFormData) => {
    try {
      setIsSubmitting(true);
      await createBarcode(data);
      toast.success('Barcode creado exitosamente');
      refreshStats();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al crear');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async (data: BarcodeFormData) => {
    if (!editingBarcode) return;
    try {
      setIsSubmitting(true);
      await updateBarcode(editingBarcode._id, data);
      toast.success('Barcode actualizado');
      setEditingBarcode(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al actualizar');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar este barcode?')) return;
    try {
      await deleteBarcode(id);
      toast.success('Barcode eliminado');
      refreshStats();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al eliminar');
    }
  };

  const handleEdit = (barcode: Barcode) => {
    setEditingBarcode(barcode);
    setDefaultFormData(undefined);
    setFormOpen(true);
  };

  const handleView = (barcode: Barcode) => {
    setViewingBarcode(barcode);
    setDetailOpen(true);
  };

  const handleSearch = async (query: string) => {
    try {
      await search(query);
    } catch {
      toast.error('Barcode no encontrado');
    }
  };

  // Scan handler
  const handleScan = async (code: string) => {
    setScanning(false); // cerrar modal
    try {
      await search(code);
      toast.success(`Código encontrado: ${code}`);
    } catch {
      // Si no existe, abrir formulario con el código prellenado
      setEditingBarcode(null); 
      setDefaultFormData({ barcode: code, name: '' });
      setFormOpen(true);
      toast.info(`Código no encontrado: ${code} - crear nuevo`);
    }
  };

  const displayedBarcodes = searchResult ? [searchResult] : barcodes;

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />

      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Barcode Manager</h1>
            <p className="text-sm text-muted-foreground">Gestión de códigos de barras</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handleRefresh}>
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button onClick={() => { setDefaultFormData(undefined); setFormOpen(true); }}>
              <Plus className="mr-2 h-4 w-4" /> Nuevo
            </Button>
            <Button onClick={() => setScanning(true)}>Escanear</Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="container mx-auto px-4 py-6">
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all" className="flex items-center gap-2">
              <LayoutGrid className="h-4 w-4" /> Todos
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" /> Estadísticas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <StatsCards stats={stats} loading={statsLoading} />

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <SearchBar onSearch={handleSearch} onClear={clearSearch} loading={searchLoading} />
                  </div>
                  <div className="flex items-center gap-1 rounded-lg border p-1">
                    <Button
                      variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                      size="icon"
                      onClick={() => setViewMode('grid')}
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                      size="icon"
                      onClick={() => setViewMode('list')}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {loading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-24 animate-pulse rounded-lg bg-muted" />
                    ))}
                  </div>
                ) : error ? (
                  <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-8 text-center">
                    <p className="text-destructive">{error}</p>
                    <Button variant="outline" className="mt-4" onClick={refresh}>
                      Reintentar
                    </Button>
                  </div>
                ) : viewMode === 'grid' ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {displayedBarcodes.map((barcode) => (
                      <BarcodeCard
                        key={barcode._id}
                        barcode={barcode}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onView={handleView}
                      />
                    ))}
                  </div>
                ) : (
                  <BarcodeTable
                    barcodes={displayedBarcodes}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onView={handleView}
                  />
                )}

                {!loading && displayedBarcodes.length === 0 && (
                  <div className="rounded-lg border border-dashed p-12 text-center">
                    <p className="text-muted-foreground">
                      {searchResult ? 'No se encontraron resultados' : 'No hay barcodes registrados'}
                    </p>
                    {!searchResult && (
                      <Button className="mt-4" onClick={() => { setDefaultFormData(undefined); setFormOpen(true); }}>
                        <Plus className="mr-2 h-4 w-4" /> Crear el primero
                      </Button>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <TopBarcodes barcodes={topBarcodes} loading={topLoading} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="stats" className="space-y-6">
            <StatsCards stats={stats} loading={statsLoading} />
            {stats && (
              <div className="grid gap-6 md:grid-cols-2">
                <TopBarcodes barcodes={topBarcodes} loading={topLoading} />
                <div className="rounded-lg border p-6">
                  <h3 className="text-lg font-semibold mb-4">Últimos Registros</h3>
                  <div className="space-y-3">
                    {stats.latest.map((barcode) => (
                      <div key={barcode._id} className="flex items-center justify-between rounded-lg border p-3">
                        <div>
                          <p className="font-medium">{barcode.name || 'Sin nombre'}</p>
                          <p className="text-sm text-muted-foreground font-mono">{barcode.barcode}</p>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(barcode.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Modales */}
      <BarcodeForm
        barcode={editingBarcode}
        defaultData={defaultFormData}
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingBarcode(null);
          if (!open) setDefaultFormData(undefined);
        }}
        onSubmit={editingBarcode ? handleUpdate : handleCreate}
        loading={isSubmitting}
      />

      <BarcodeDetail
        barcode={viewingBarcode}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onEdit={(barcode) => {
          setDetailOpen(false);
          handleEdit(barcode);
        }}
        onDelete={handleDelete}
      />

      {/* Scanner */}
      {scanning && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-4 rounded-lg w-full max-w-md">
            <div className="flex justify-between mb-2">
              <h2 className="font-bold">Escanear Código</h2>
              <Button onClick={() => setScanning(false)}>Cerrar</Button>
            </div>
            <BarcodeScanner onScan={handleScan} facingMode="environment" />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
