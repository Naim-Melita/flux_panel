export interface Barcode {
  _id: string;
  barcode: string;
  name?: string;
  imageUrl?: string;
  scans: number;
  createdAt: string;
  updatedAt: string;
}

export interface BarcodeStats {
  totalBarcodes: number;
  totalScans: number;
  latest: Barcode[];
}

export interface BarcodeFormData {
  barcode: string;
  name?: string;
  image?: File;
}

export interface CreateBarcodeResponse {
  _id: string;
  barcode: string;
  name?: string;
  imageUrl?: string;
  scans: number;
  createdAt: string;
  updatedAt: string;
}
