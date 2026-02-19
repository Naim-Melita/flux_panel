import { useEffect } from "react";
import { Html5QrcodeScanner, Html5QrcodeSupportedFormats } from "html5-qrcode";

interface Props {
  onScan: (code: string) => void;
  facingMode?: "environment" | "user"; // environment = trasera, user = frontal
}

export default function BarcodeScanner({ onScan, facingMode = "environment" }: Props) {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 10,
        qrbox: 250,
        formatsToSupport: [Html5QrcodeSupportedFormats.EAN_13, Html5QrcodeSupportedFormats.EAN_8, Html5QrcodeSupportedFormats.CODE_128],
        experimentalFeatures: { useBarCodeDetectorIfSupported: true },
        videoConstraints: { facingMode }, // <-- aquí forzamos la trasera por defecto
      },
      false
    );

    scanner.render(
      (decodedText) => {
        console.log("Código detectado:", decodedText);
        onScan(decodedText);
      },
      (errorMessage) => {
        console.warn("Error de escaneo:", errorMessage);
      }
    );

    return () => {
      scanner.clear().catch(err => console.error("Error al limpiar scanner:", err));
    };
  }, [onScan, facingMode]);

  return <div id="reader" style={{ width: "100%" }} />;
}
