import React, { useState, useCallback } from "react";
import { Upload, CheckCircle, Crop, X } from "lucide-react";
import Cropper from "react-easy-crop";
import getCroppedImg from "../helper/cropImage";
import type { UploadedImage } from "../interface/IAadhaar";

interface ImageUploadProps {
  title: string;
  image: UploadedImage | null;
  onImageUpload: (file: File) => void;
  icon: React.ReactNode;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  title,
  image,
  onImageUpload,
  icon,
}) => {
  const [showCrop, setShowCrop] = useState(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [aspect, setAspect] = useState<number | undefined>(undefined); // updated
  const [isFreeform, setIsFreeform] = useState(true);

  const aspectRatios = [
    { label: "Freeform (Adjustable)", value: "null" },
    { label: "Square (1:1)", value: "1" },
    { label: "ID Card (4:3)", value: (4 / 3).toString() },
    { label: "Widescreen (16:9)", value: (16 / 9).toString() },
    { label: "Photo (3:2)", value: (3 / 2).toString() },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result as string);
        setShowCrop(true);
        setIsFreeform(true);
        setAspect(undefined);
        setZoom(1);
      };
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = useCallback((_: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleCropDone = async () => {
    if (imageSrc && croppedAreaPixels) {
      try {
        const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
        const croppedFile = new File([croppedBlob], "cropped-image.jpg", {
          type: "image/jpeg",
        });
        onImageUpload(croppedFile);
        setShowCrop(false);
        setImageSrc(null);
      } catch (error) {
        console.error("Error cropping image:", error);
      }
    }
  };

  const handleAspectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setZoom(1);
    if (value === "null") {
      setIsFreeform(true);
      setAspect(undefined);
    } else {
      const newAspect = parseFloat(value);
      setIsFreeform(false);
      setAspect(newAspect);
    }
  };

  return (
    <div className="bg-slate-900 rounded-xl shadow-2xl p-6 border border-slate-800 hover:shadow-orange-500/10 transition-shadow duration-300">
      <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="text-xl font-bold text-white tracking-wide">{title}</h3>
      </div>

      <div className="relative h-64 w-full group">
        {!image ? (
          <label
            htmlFor={`upload-${title}`}
            className="flex flex-col items-center justify-center w-full h-full border-2 border-dashed border-slate-700 rounded-lg cursor-pointer bg-slate-800/50 hover:bg-slate-800 transition-colors duration-200"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload
                className="w-10 h-10 mb-4 text-slate-500 group-hover:text-amber-500 transition-colors"
                aria-hidden="true"
              />
              <p className="mb-2 text-sm text-slate-400 group-hover:text-amber-100 transition-colors text-center">
                <span className="font-semibold text-slate-300 group-hover:text-white">
                  Click to upload
                </span>
              </p>
              <p className="text-xs text-slate-500">PNG, JPG, JPEG (MAX. 10MB)</p>
            </div>
            <input
              id={`upload-${title}`}
              type="file"
              className="hidden"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleFileChange}
              aria-label={`Upload ${title}`}
            />
          </label>
        ) : (
          <div className="relative w-full h-full rounded-lg overflow-hidden border border-slate-700 group">
            <img
              src={image.preview}
              alt={`${title} preview`}
              className="w-full h-full object-cover"
            />
            {/* Overlay Actions */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
              <label
                htmlFor={`upload-${title}-replace`}
                className="px-4 py-2 bg-slate-800/90 text-white rounded-lg cursor-pointer hover:bg-amber-500 hover:text-slate-900 transition-colors font-medium flex items-center gap-2 shadow-lg"
              >
                <Upload size={16} />
                Change
              </label>
            </div>

            <div className="absolute top-2 right-2 bg-emerald-500 text-white rounded-full p-1 shadow-lg pointer-events-none">
              <CheckCircle className="w-4 h-4" aria-hidden="true" />
            </div>

            {/* Hidden input for replacing */}
            <input
              id={`upload-${title}-replace`}
              type="file"
              className="hidden"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleFileChange}
              aria-label={`Replace ${title}`}
            />
          </div>
        )}
      </div>

      {showCrop && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 w-full max-w-xl overflow-hidden relative flex flex-col">
            <div className="relative h-96 bg-slate-950">
              <Cropper
                image={imageSrc!}
                crop={crop}
                zoom={zoom}
                minZoom={1}
                aspect={isFreeform ? undefined : aspect}
                restrictPosition={false}
                showGrid={true}
                cropShape="rect"
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
                style={{
                  containerStyle: { height: "100%", width: "100%" },
                  cropAreaStyle: {
                    border: "2px solid #f59e0b",
                    boxShadow: "0 0 0 9999px rgba(15, 23, 42, 0.85)",
                  },
                }}
              />
            </div>
            <div className="flex flex-col gap-4 p-4 bg-slate-900 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="aspect-ratio"
                  className="text-sm font-medium text-slate-300"
                >
                  Crop Mode:
                </label>
                <select
                  id="aspect-ratio"
                  value={isFreeform ? "null" : aspect?.toString()}
                  onChange={handleAspectChange}
                  className="px-3 py-2 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  aria-label="Select crop mode"
                >
                  {aspectRatios.map((ratio) => (
                    <option key={ratio.label} value={ratio.value}>
                      {ratio.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-3">
                <label
                  htmlFor="zoom-range"
                  className="text-sm font-medium text-slate-300"
                >
                  Zoom:
                </label>
                <input
                  type="range"
                  id="zoom-range"
                  min={1}
                  max={3}
                  step={0.1}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-slate-700 h-2 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm text-slate-400 font-mono">
                  {zoom.toFixed(1)}x
                </span>
              </div>
              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setShowCrop(false)}
                  className="flex items-center gap-1 px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors duration-200"
                  aria-label="Cancel cropping"
                >
                  <X size={16} />
                  Cancel
                </button>
                <button
                  onClick={handleCropDone}
                  className="flex items-center gap-1 px-4 py-2 bg-amber-500 text-slate-900 font-bold rounded-lg hover:bg-amber-400 transition-colors duration-200"
                  aria-label="Crop and save image"
                >
                  <Crop size={16} />
                  Crop & Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
