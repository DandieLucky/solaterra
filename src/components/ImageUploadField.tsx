import React from 'react';
import { Camera, ImagePlus, X } from 'lucide-react';

interface Props {
  imagePreview: string;
  onImageSelected: (dataUrl: string) => void;
  onClear?: () => void;
  emptyHint?: string;
  accentBorderClass?: string;
}

export const ImageUploadField: React.FC<Props> = ({
  imagePreview,
  onImageSelected,
  onClear,
  emptyHint = 'Pilih foto dari galeri atau ambil langsung dengan kamera',
  accentBorderClass = 'border-[#79A95B]/60',
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImageSelected(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className={`border-2 border-dashed ${accentBorderClass} rounded-2xl p-3.5 bg-[#F4F1E7]/50 space-y-3`}>
      {imagePreview ? (
        <div className="relative flex justify-center">
          <img
            src={imagePreview}
            alt="Pratinjau Foto"
            className="max-h-44 rounded-xl object-contain"
          />
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              aria-label="Hapus foto"
              className="absolute top-1 right-1 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ) : (
        <p className="text-[11px] text-[#52685B] text-center py-1">{emptyHint}</p>
      )}

      <div className="grid grid-cols-2 gap-2">
        <label className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#24543A] text-white text-xs font-semibold cursor-pointer hover:bg-[#1C422D] transition-colors">
          <Camera className="w-4 h-4 text-[#E6C77A]" />
          <span>Ambil Foto</span>
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        <label className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white border border-[#24543A]/30 text-[#24543A] text-xs font-semibold cursor-pointer hover:bg-[#24543A]/5 transition-colors">
          <ImagePlus className="w-4 h-4 text-[#79A95B]" />
          <span>Dari Galeri</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
};
