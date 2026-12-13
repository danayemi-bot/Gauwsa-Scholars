import { useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { addMediaItem, deleteMediaItem, getMedia, STORE_KEYS, subscribeStore } from '../lib/staticStore';
import type { MediaItem } from '../data/staticData';

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const maxSide = 1200;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas is unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function Gallery() {
  const { user } = useContext(AuthContext)!;
  const isAdmin = user?.role === 'ADMIN';
  const [media, setMedia] = useState<MediaItem[]>(() => getMedia());

  const [imageUrl, setImageUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<MediaItem | null>(null);

  useEffect(() => {
    return subscribeStore(STORE_KEYS.media, () => {
      setMedia(getMedia());
    });
  }, []);

  useEffect(() => {
    if (!selectedPhoto) {
      document.body.style.overflow = 'unset';
      return;
    }

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhoto]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const trimmedUrl = imageUrl.trim();
    if (!selectedFile && (trimmedUrl.length < 5 || !/^https?:\/\//i.test(trimmedUrl))) {
      toast.error('Please pick an image file or enter a valid http/https image URL.');
      return;
    }

    setIsUploading(true);
    try {
      const finalUrl = selectedFile ? await compressImageFile(selectedFile) : trimmedUrl.slice(0, 1000);
      const trimmedTitle = title.trim().slice(0, 120);
      addMediaItem({
        url: finalUrl,
        title: trimmedTitle || null,
        type: 'IMAGE',
        userId: user.id,
        username: user.username.slice(0, 50),
        authorName: user.name.slice(0, 100),
      });

      setImageUrl('');
      setSelectedFile(null);
      setTitle('');
      toast.success('Photo added to gallery!');
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Unable to add photo');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = (id: string) => {
    deleteMediaItem(id);
    toast.success('Photo deleted.');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Association Gallery</h1>
      </div>

      {isAdmin && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
          <h2 className="text-lg font-bold mb-4">Add a photo (Device Upload or Image URL)</h2>
          <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Photo Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Annual Meetup 2026"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pick from Device</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="w-full px-3 py-1.5 border rounded text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Or Image URL</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                disabled={Boolean(selectedFile)}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              />
            </div>
            <button
              type="submit"
              disabled={isUploading}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
            >
              {isUploading ? 'Adding...' : 'Add Photo'}
            </button>
          </form>
        </div>
      )}

      {media.length === 0 ? (
        <p className="text-gray-500">No photos have been uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {media.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <button
                type="button"
                onClick={() => setSelectedPhoto(item)}
                aria-label={`View ${item.title || 'gallery photo'} clearly`}
                className="w-full h-64 bg-gray-100 flex items-center justify-center cursor-zoom-in group overflow-hidden focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                <img
                  src={item.url}
                  alt={item.title || 'Gallery image'}
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </button>
              <div className="p-4">
                <h3 className="font-bold text-gray-800">{item.title || 'Untitled'}</h3>
                <p className="text-sm text-gray-500">Uploaded by @{item.username}</p>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="mt-3 bg-red-50 text-red-700 px-3 py-1.5 rounded border border-red-200 text-sm font-medium hover:bg-red-100 transition"
                  >
                    Delete Photo
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title || 'Enlarged gallery photo'}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-[70] bg-slate-950/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 cursor-zoom-out"
        >
          <img
            src={selectedPhoto.url}
            alt={selectedPhoto.title || 'Gallery image'}
            className="max-h-[82vh] max-w-[94vw] w-auto h-auto object-contain rounded-lg shadow-2xl select-none"
          />
          <div className="mt-4 text-center max-w-2xl px-4">
            <p className="text-base sm:text-lg font-bold text-white">
              {selectedPhoto.title || 'Untitled'}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Uploaded by @{selectedPhoto.username} · Click anywhere to return
            </p>
          </div>
        </div>
      )}
    </div>
  );
}