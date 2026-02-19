import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Camera, X } from 'lucide-react';
import type { Barcode, BarcodeFormData } from '@/types/barcode';

interface BarcodeFormProps {
  barcode?: Barcode | null;
  defaultData?: BarcodeFormData; // <-- recibe datos por defecto
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: BarcodeFormData) => Promise<void>;
  loading?: boolean;
}

export function BarcodeForm({ barcode, defaultData, open, onOpenChange, onSubmit, loading }: BarcodeFormProps) {
  const [formData, setFormData] = useState<BarcodeFormData>({
    barcode: barcode?.barcode || defaultData?.barcode || '',
    name: barcode?.name || defaultData?.name || '',
  });

  const [preview, setPreview] = useState<string | null>(barcode?.imageUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ⚡ Cuando cambia el barcode o defaultData, actualizar el formulario automáticamente
  useEffect(() => {
    setFormData({
      barcode: defaultData?.barcode || barcode?.barcode || '',
      name: defaultData?.name || barcode?.name || '',
    });
    setPreview(barcode?.imageUrl || null);
  }, [barcode, defaultData]);

  // Manejo de archivo de imagen
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Limpiar imagen
  const clearImage = () => {
    setPreview(null);
    setFormData((prev) => ({ ...prev, image: undefined }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Enviar formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onSubmit(formData);

      if (!barcode) {
        setFormData({ barcode: '', name: '' });
        setPreview(null);
      }
      onOpenChange(false);
    } catch (error) {
      console.error("Error al enviar el formulario", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogDescription>
          Formulario para agregar o editar un código de barras.
        </DialogDescription>
        <DialogHeader>
          <DialogTitle>{barcode ? 'Editar Barcode' : 'Nuevo Barcode'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Código de barras */}
          <div className="space-y-2">
            <Label htmlFor="barcode">Código de Barras *</Label>
            <Input
              id="barcode"
              placeholder="Ej: 7501234567890"
              value={formData.barcode}
              onChange={(e) => setFormData((prev) => ({ ...prev, barcode: e.target.value }))}
              required
            />
          </div>

          {/* Nombre */}
          <div className="space-y-2">
            <Label htmlFor="name">Nombre del Producto</Label>
            <Input
              id="name"
              placeholder="Ej: Coca-Cola 600ml"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            />
          </div>

          {/* Imagen */}
          <div className="space-y-2">
            <Label>Imagen</Label>
            <div className="flex items-center gap-4">
              {preview ? (
                <div className="relative">
                  <img
                    src={preview}
                    alt="Preview"
                    className="h-24 w-24 rounded-lg object-cover"
                  />
                  <button
                    type="button"
                    onClick={clearImage}
                    className="absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-white"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50"
                >
                  <Camera className="h-8 w-8 text-muted-foreground" />
                  <span className="mt-1 text-xs text-muted-foreground">Subir</span>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Botones */}
          <DialogFooter className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading || !formData.barcode}>
              {loading ? 'Guardando...' : barcode ? 'Actualizar' : 'Crear'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default BarcodeForm;
