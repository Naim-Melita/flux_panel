import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Scan, Edit, Trash2, ExternalLink, Package } from 'lucide-react';
import type { Barcode } from '@/types/barcode';

interface BarcodeTableProps {
  barcodes: Barcode[];
  onEdit: (barcode: Barcode) => void;
  onDelete: (id: string) => void;
  onView: (barcode: Barcode) => void;
}

export function BarcodeTable({ barcodes, onEdit, onDelete, onView }: BarcodeTableProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
    });
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">Img</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Código</TableHead>
            <TableHead className="text-center">Escaneos</TableHead>
            <TableHead>Fecha</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {barcodes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                No hay barcodes registrados
              </TableCell>
            </TableRow>
          ) : (
            barcodes.map((barcode) => (
              <TableRow key={barcode._id}>
                <TableCell>
                  {barcode.imageUrl ? (
                    <img
                      src={`http://localhost:3000/${barcode.imageUrl}`}
                      alt=""
                      className="h-8 w-8 rounded object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <Package className="h-8 w-8 text-muted-foreground" />
                  )}
                </TableCell>
                <TableCell className="font-medium">
                  {barcode.name || 'Sin nombre'}
                </TableCell>
                <TableCell className="font-mono text-sm">{barcode.barcode}</TableCell>
                <TableCell className="text-center">
                  <Badge variant="secondary" className="flex items-center justify-center gap-1">
                    <Scan className="h-3 w-3" />
                    {barcode.scans}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {formatDate(barcode.createdAt)}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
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
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
