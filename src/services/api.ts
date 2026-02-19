import type { Barcode, BarcodeStats, BarcodeFormData } from '@/types/barcode';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const API_KEY = import.meta.env.VITE_API_KEY || 'test123';

const headers = {
  'x-api-key': API_KEY,
};

export const api = {
  // Obtener todos los barcodes
  async getAll(): Promise<Barcode[]> {
    const res = await fetch(`${API_URL}/barcodes`, { headers });
    if (!res.ok) throw new Error('Error al obtener barcodes');
    return res.json();
  },

  // Obtener barcode por ID
  async getById(id: string): Promise<Barcode> {
    const res = await fetch(`${API_URL}/barcodes/${id}`, { headers });
    if (!res.ok) throw new Error('Barcode no encontrado');
    return res.json();
  },

  // Buscar por código
  async search(barcode: string): Promise<Barcode> {
    const res = await fetch(`${API_URL}/barcodes/search/${barcode}`, { headers });
    if (!res.ok) throw new Error('Barcode no encontrado');
    return res.json();
  },

  // Crear nuevo barcode (multipart/form-data)
  async create(data: BarcodeFormData): Promise<Barcode> {
  const formData = new FormData();
  formData.append("barcode", String(data.barcode)); // forzar string
  if (data.name) formData.append("name", data.name);
  if (data.image) formData.append("image", data.image);

  const res = await fetch(`${API_URL}/barcodes`, {
    method: "POST",
    headers: { "x-api-key": API_KEY },
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    console.error("Error detalle:", errorData);
    throw new Error(errorData.errors?.[0]?.msg || "Error al crear barcode");
  }

  return res.json();
}
,

  // Actualizar barcode (soporta imagen)
  async update(id: string, data: Partial<BarcodeFormData>): Promise<Barcode> {
    const hasImage = !!data.image;
    let res: Response;

    if (hasImage) {
      const formData = new FormData();
      if (data.barcode) formData.append('barcode', String(data.barcode));
      if (data.name) formData.append('name', data.name);
      if (data.image) formData.append('image', data.image);
 

      res = await fetch(`${API_URL}/barcodes/${id}`, {
        method: 'PUT',
        headers: { 'x-api-key': API_KEY },
        body: formData,
      });
    } else {
      res = await fetch(`${API_URL}/barcodes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY,
        },
        body: JSON.stringify(data),
      });
    }

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.error('Error detalle:', errorData);
      throw new Error(errorData.errors?.[0]?.msg || 'Error al actualizar barcode');
    }

    return res.json();
  },

  // Eliminar barcode
  async delete(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/barcodes/${id}`, {
      method: 'DELETE',
      headers,
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.error('Error detalle:', errorData);
      throw new Error(errorData.error || 'Error al eliminar barcode');
    }
  },

  // Obtener estadísticas
  async getStats(): Promise<BarcodeStats> {
    const res = await fetch(`${API_URL}/barcodes/stats`, { headers });
    if (!res.ok) throw new Error('Error al obtener estadísticas');
    return res.json();
  },

  // Obtener top barcodes
  async getTop(): Promise<Barcode[]> {
    const res = await fetch(`${API_URL}/barcodes/top`, { headers });
    if (!res.ok) throw new Error('Error al obtener top barcodes');
    return res.json();
  },

  // Últimos barcodes
  async getLatest(): Promise<Barcode[]> {
    const res = await fetch(`${API_URL}/barcodes/latest`, { headers });
    if (!res.ok) throw new Error('Error al obtener últimos barcodes');
    return res.json();
  },

  // Obtener conteo total
  async getCount(): Promise<{ total: number }> {
    const res = await fetch(`${API_URL}/barcodes/count`, { headers });
    if (!res.ok) throw new Error('Error al obtener conteo');
    return res.json();
  },
};