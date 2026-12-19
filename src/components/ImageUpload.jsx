import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCamera, faSpinner } from '@fortawesome/free-solid-svg-icons';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const ImageUpload = ({
  value,
  onChange,
  label = 'Upload Image',
  accept = 'image/*',
  maxSize = 5 * 1024 * 1024,
  uploadPath = '/upload/public-image',
  disabled = false
}) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(value || '');

  useEffect(() => {
    setPreview(value || '');
  }, [value]);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > maxSize) {
      toast.error(`File size must be less than ${maxSize / (1024 * 1024)}MB`);
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);

    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const resolvedPath = uploadPath.startsWith('/') ? uploadPath : `/${uploadPath}`;
      const res = await axios.post(`${API_BASE_URL}${resolvedPath}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      const imageUrl = res.data.url;
      setPreview(imageUrl);
      onChange(imageUrl);
      toast.success('Image uploaded successfully');
    } catch (error) {
      const message = error?.response?.data?.message || 'Failed to upload image';
      toast.error(message);
    } finally {
      setUploading(false);
      URL.revokeObjectURL(localPreview);
    }
  };

  return (
    <div className="mb-4">
      {label && <label className="mb-2 block text-sm font-semibold text-slate-700">{label}</label>}

      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-dashed border-slate-300 bg-slate-100">
            {preview ? (
              <img src={preview} alt="Preview" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <FontAwesomeIcon icon={faCamera} className="text-xl text-slate-400" />
              </div>
            )}
          </div>

          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50">
              <FontAwesomeIcon icon={faSpinner} className="animate-spin text-white" />
            </div>
          )}

          <label className="absolute -bottom-1 -right-1 cursor-pointer rounded-full bg-teal-700 p-2 text-white shadow hover:bg-teal-800">
            <FontAwesomeIcon icon={faCamera} className="text-xs" />
            <input
              type="file"
              accept={accept}
              onChange={handleFileChange}
              className="hidden"
              disabled={uploading || disabled}
            />
          </label>
        </div>

        {preview && (
          <button
            type="button"
            onClick={() => {
              setPreview('');
              onChange('');
            }}
            disabled={uploading || disabled}
            className="rounded-lg border border-rose-300 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50"
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;
