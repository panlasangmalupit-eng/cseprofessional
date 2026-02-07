import { BrowserQRCodeReader } from "@zxing/library";
import jsQR from "jsqr";
import React, { useEffect, useRef, useState } from "react";

interface PaymentQRProps {
  title?: string;
  defaultSrc?: string;
  imageOnly?: boolean;
}

const STORAGE_KEY = "paymentQRImage";

const PaymentQR: React.FC<PaymentQRProps> = ({
  title = "Payment QR",
  defaultSrc,
  imageOnly = false,
}) => {
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [decoded, setDecoded] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setImgUrl(saved);
    else if (defaultSrc) setImgUrl(defaultSrc);
  }, [defaultSrc]);

  useEffect(() => {
    const run = async () => {
      if (!imageOnly && imgUrl && !decoded) {
        await decodeFromUrl(imgUrl);
      }
    };
    run();
  }, [imgUrl, imageOnly, decoded]);

  const onFile = async (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      setImgUrl(url);
      localStorage.setItem(STORAGE_KEY, url);
    };
    reader.readAsDataURL(file);
    await decodeFile(file);
  };

  const decodeFile = async (file: File) => {
    try {
      setStatus("Decoding...");
      const BD = (window as any).BarcodeDetector;
      if (BD) {
        const detector = new BD({ formats: ["qr_code"] });
        const bitmap = await createImageBitmap(file);
        const results = await detector.detect(bitmap);
        if (results && results[0] && results[0].rawValue) {
          setDecoded(results[0].rawValue);
          setStatus("QR decoded");
          return true;
        }
      }
      const ok = await tryFallbackDecode(file);
      return ok;
    } catch {
      if (status !== "Decoding...") setStatus("QR decode failed");
      return false;
    }
  };

  const decodeFromUrl = async (url: string) => {
    try {
      if (url === defaultSrc) {
        return false;
      }

      setStatus("Decoding...");
      const BD = (window as any).BarcodeDetector;
      if (BD) {
        const detector = new BD({ formats: ["qr_code"] });
        const res = await fetch(url);
        const blob = await res.blob();
        const bitmap = await createImageBitmap(blob);
        const results = await detector.detect(bitmap);
        if (results && results[0] && results[0].rawValue) {
          setDecoded(results[0].rawValue);
          setStatus("QR decoded");
          return true;
        }
      }
      const ok = await tryFallbackDecode(url);
      return ok;
    } catch {
      setStatus("QR decode failed");
      return false;
    }
  };

  const clear = () => {
    localStorage.removeItem(STORAGE_KEY);
    if (defaultSrc) {
      setImgUrl(defaultSrc);
    } else {
      setImgUrl(null);
    }
    setDecoded("");
    setStatus("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const decodeWithJsQRFromBlob = async (blob: Blob) => {
    try {
      const bitmap = await createImageBitmap(blob);
      const canvas = document.createElement("canvas");
      const maxSize = 800;
      const scale = Math.min(
        1,
        maxSize / Math.max(bitmap.width, bitmap.height),
      );
      canvas.width = Math.floor(bitmap.width * scale);
      canvas.height = Math.floor(bitmap.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const res = jsQR(imageData.data, imageData.width, imageData.height);
      return res?.data || null;
    } catch {
      return null;
    }
  };

  const tryFallbackDecode = async (source: Blob | string) => {
    try {
      const blob =
        typeof source === "string"
          ? await (await fetch(source)).blob()
          : source;
      let payload = await decodeWithJsQRFromBlob(blob);
      if (payload) {
        setDecoded(payload);
        setStatus("QR decoded");
        return true;
      }
      try {
        const reader = new BrowserQRCodeReader();
        const url =
          typeof source === "string" ? source : URL.createObjectURL(blob);
        const result = await reader.decodeFromImageUrl(url);
        if (result?.getText()) {
          setDecoded(result.getText());
          setStatus("QR decoded");
          if (typeof source !== "string") URL.revokeObjectURL(url);
          return true;
        }
      } catch {}
      setStatus("No QR detected");
      return false;
    } catch {
      setStatus("QR decode failed");
      return false;
    }
  };

  if (imageOnly) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-4 mt-4">
        {imgUrl ? (
          <img
            src={imgUrl}
            alt="Payment QR"
            className="w-40 h-40 object-contain rounded-lg border border-slate-200"
          />
        ) : (
          <p className="text-sm text-slate-500 mt-3">Walang QR image</p>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 mt-4">
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold text-slate-800">{title}</div>
        {status &&
          status !== "QR decode failed" &&
          status !== "No QR detected" && (
            <div className="text-xs text-slate-500">{status}</div>
          )}
      </div>
      <div className="flex items-center gap-3">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              onFile(f);
              tryFallbackDecode(f);
            }
          }}
          style={{ display: "none" }}
        />
        <button
          className="px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          onClick={() => fileRef.current?.click()}
        >
          Upload QR Code
        </button>
        <button
          className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
          onClick={clear}
          disabled={!imgUrl && !decoded}
        >
          Clear
        </button>
      </div>
      {imgUrl && (
        <div className="mt-4 flex items-start gap-4">
          <img
            src={imgUrl}
            alt="Payment QR"
            className="w-40 h-40 object-contain rounded-lg border border-slate-200"
          />
          <div className="text-sm text-slate-700 break-all">
            {decoded ? decoded : ""}
          </div>
        </div>
      )}
      {!imgUrl && (
        <p className="text-sm text-slate-500 mt-3">
          Mag-upload ng QR image para ma-display at ma-decode.
        </p>
      )}
    </div>
  );
};

export default PaymentQR;
