import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Scan, Calendar, Package, Edit, Trash2, ExternalLink } from 'lucide-react';
import type { Barcode } from '@/types/barcode';

interface BarcodeCardProps {
  barcode: Barcode;
  onEdit: (barcode: Barcode) => void;
  onDelete: (id: string) => void;
  onView: (barcode: Barcode) => void;
}

export function BarcodeCard({ barcode, onEdit, onDelete, onView }: BarcodeCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };
console.log(barcode.imageUrl)
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <div className="flex">
        {/* Imagen */}
        <div className="w-24 flex-shrink-0 bg-muted">
           
          {
           
            
          barcode.imageUrl ? (
            <img
  src={barcode.imageUrl}
  alt={barcode.name}
/>

          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Package className="h-10 w-10 text-muted-foreground" />
            </div>
          )}
        </div>

        {/* Contenido */}
        <CardContent className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold">{barcode.name || 'Sin nombre'}</h3>
                <p className="text-sm text-muted-foreground font-mono">{barcode.barcode}</p>
              </div>
              <Badge variant="secondary" className="flex items-center gap-1">
                <Scan className="h-3 w-3" />
                {barcode.scans}
              </Badge>
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {formatDate(barcode.createdAt)}
            </div>
          </div>

          <div className="mt-3 flex justify-end gap-1">
            <Button variant="ghost" size="icon" onClick={() => onView(barcode)}>
              <ExternalLink className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => onEdit(barcode)}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-destructive hover:text-destructive"
              onClick={() => onDelete(barcode._id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}
