
import React, { useState, useRef, useCallback } from 'react';
import type { ImageFile } from '../types';
import { UploadCloudIcon, XIcon } from './IconComponents';

interface ImageUploaderProps {
  onImageUpload: (file: ImageFile | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setFileName(file.name);
        onImageUpload({
          base64: (reader.result as string).split(',')[1],
          mimeType: file.type,
        });
      };
      reader.readAsDataURL(file);
    } else {
      // Handle non-image file selection if needed
      onImageUpload(null);
    }
  };

  const handleRemoveImage = useCallback(() => {
    setPreview(null);
    setFileName('');
    onImageUpload(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [onImageUpload]);

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      const syntheticEvent = { target: { files: [file] } } as unknown as React.ChangeEvent<HTMLInputElement>;
      handleFileChange(syntheticEvent);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">Upload Jewelry Image</label>
      <div 
        className="group relative flex justify-center items-center w-full h-48 rounded-lg border-2 border-dashed border-gray-600 hover:border-purple-500 transition-colors duration-300 cursor-pointer bg-gray-900/50"
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/png, image/jpeg, image/webp"
          className="sr-only"
        />
        {preview ? (
          <>
            <img src={preview} alt="Jewelry preview" className="h-full w-full object-contain rounded-lg p-2" />
            <button
              onClick={(e) => { e.stopPropagation(); handleRemoveImage(); }}
              className="absolute top-2 right-2 bg-gray-900/70 rounded-full p-1 text-white hover:bg-red-600/80 transition-all duration-200"
              aria-label="Remove image"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </>
        ) : (
          <div className="text-center text-gray-500 group-hover:text-purple-400 transition-colors">
            <UploadCloudIcon className="mx-auto h-12 w-12" />
            <p className="mt-2 text-sm">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs">PNG, JPG, WEBP</p>
          </div>
        )}
      </div>
      {fileName && (
         <p className="text-xs text-gray-400 mt-2 truncate">File: {fileName}</p>
      )}
    </div>
  );
};
