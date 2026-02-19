import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Scan, TrendingUp } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { BarcodeStats } from '@/types/barcode';

interface StatsCardsProps {
  stats: BarcodeStats | null;
  loading: boolean;
}

export function StatsCards({ stats, loading }: StatsCardsProps) {
  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
    );
  }

  const items = [
    {
      title: 'Total Barcodes',
      value: stats?.totalBarcodes || 0,
      icon: Package,
      description: 'Códigos registrados',
    },
    {
      title: 'Total Escaneos',
      value: stats?.totalScans || 0,
      icon: Scan,
      description: 'Escaneos acumulados',
    },
    {
      title: 'Promedio',
      value: stats
        ? Math.round((stats.totalScans / stats.totalBarcodes) * 10) / 10 || 0
        : 0,
      icon: TrendingUp,
      description: 'Escaneos por código',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <item.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
            <p className="text-xs text-muted-foreground">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
