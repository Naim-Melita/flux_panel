import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Scan, Trophy, Package } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Barcode } from '@/types/barcode';

interface TopBarcodesProps {
  barcodes: Barcode[];
  loading: boolean;
}

export function TopBarcodes({ barcodes, loading }: TopBarcodesProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-12" />
          ))}
        </CardContent>
      </Card>
    );
  }

  const getRankColor = (index: number) => {
    switch (index) {
      case 0:
        return 'bg-yellow-500 text-white';
      case 1:
        return 'bg-gray-400 text-white';
      case 2:
        return 'bg-amber-600 text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <Trophy className="h-5 w-5 text-yellow-500" />
        <CardTitle className="text-lg">Más Consultados</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {barcodes.length === 0 ? (
          <p className="text-center text-muted-foreground py-4">
            No hay datos disponibles
          </p>
        ) : (
          barcodes.map((barcode, index) => (
            <div
              key={barcode._id}
              className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${getRankColor(
                  index
                )}`}
              >
                {index + 1}
              </div>

              <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                {barcode.imageUrl ? (
                  <img
                    src={barcode.imageUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Package className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="truncate font-medium">{barcode.name || 'Sin nombre'}</p>
                <p className="text-xs text-muted-foreground font-mono truncate">
                  {barcode.barcode}
                </p>
              </div>

              <Badge variant="secondary" className="flex items-center gap-1 flex-shrink-0">
                <Scan className="h-3 w-3" />
                {barcode.scans}
              </Badge>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
