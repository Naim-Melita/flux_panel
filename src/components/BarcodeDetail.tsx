import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Scan, Calendar, Package, Edit, Trash2 } from 'lucide-react';
import type { Barcode } from '@/types/barcode';

interface BarcodeDetailProps {
  barcode: Barcode | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: (barcode: Barcode) => void;
  onDelete: (id: string) => void;
}

export function BarcodeDetail({ barcode, open, onOpenChange, onEdit, onDelete }: BarcodeDetailProps) {
  if (!barcode) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('es-ES', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Detalle del Barcode</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Imagen */}
          <div className="flex justify-center">
            {barcode.imageUrl ? (
              <img
                src={barcode.imageUrl}
                alt={barcode.name || barcode.barcode}
                className="h-48 w-48 rounded-lg object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            ) : (
              <div className="flex h-48 w-48 items-center justify-center rounded-lg bg-muted">
                <Package className="h-20 w-20 text-muted-foreground" />
              </div>
            )}
          </div>

          {/* Información */}
          <div className="space-y-3">
            <div>
              <label className="text-sm text-muted-foreground">Nombre</label>
              <p className="text-lg font-semibold">{barcode.name || 'Sin nombre'}</p>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Código de Barras</label>
              <p className="font-mono text-lg">{barcode.barcode}</p>
            </div>

            <div className="flex items-center gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Escaneos</label>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Scan className="h-3 w-3" />
                    {barcode.scans}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Creado</label>
                <div className="flex items-center gap-1 text-sm">
                  <Calendar className="h-3 w-3" />
                  {formatDate(barcode.createdAt)}
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Actualizado</label>
                <div className="flex items-center gap-1 text-sm">
                  <Calendar className="h-3 w-3" />
                  {formatDate(barcode.updatedAt)}
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">ID</label>
              <p className="text-xs text-muted-foreground font-mono">{barcode._id}</p>
            </div>
          </div>

          {/* Acciones */}
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => onEdit(barcode)}>
              <Edit className="mr-2 h-4 w-4" />
              Editar
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                onDelete(barcode._id);
                onOpenChange(false);
              }}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Eliminar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
