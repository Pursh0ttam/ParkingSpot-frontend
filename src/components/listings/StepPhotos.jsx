import { FiImage, FiX } from 'react-icons/fi';

const StepPhotos = ({ formData, setFormData }) => {
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newPhotos = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name,
    }));
    setFormData((prev) => ({
      ...prev,
      photos: [...prev.photos, ...newPhotos].slice(0, 5), // max 5 photos
    }));
  };

  const removePhoto = (index) => {
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }));
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <FiImage className="text-primary-600 text-xl" />
        <h2 className="text-xl font-bold text-gray-900">Add Photos</h2>
      </div>

      <div className="space-y-4">
        <p className="text-sm text-gray-500">
          Add up to 5 photos of your parking space. Good photos attract more bookings!
        </p>

        {/* Upload Area */}
        <label className="block">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-primary-400 hover:bg-primary-50/30 transition-all">
            <FiImage className="mx-auto text-4xl text-gray-400 mb-3" />
            <p className="text-sm font-medium text-gray-600">
              Click to upload or drag & drop
            </p>
            <p className="text-xs text-gray-400 mt-1">
              JPG, PNG up to 5MB each (max 5 photos)
            </p>
          </div>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {/* Photo Previews */}
        {formData.photos.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {formData.photos.map((photo, index) => (
              <div key={index} className="relative group">
                <img
                  src={photo.preview}
                  alt={`Parking space photo ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(index)}
                  className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`Remove photo ${index + 1}`}
                >
                  <FiX className="text-sm" />
                </button>
                {index === 0 && (
                  <span className="absolute bottom-2 left-2 text-xs bg-black/60 text-white px-2 py-0.5 rounded">
                    Cover
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Tips */}
        <div className="bg-yellow-50 rounded-xl p-4">
          <p className="text-sm font-medium text-yellow-800 mb-2">📸 Photo Tips</p>
          <ul className="text-xs text-yellow-700 space-y-1">
            <li>• Show the entrance clearly so drivers can find it easily</li>
            <li>• Include a photo of the parking space itself</li>
            <li>• Show surroundings/landmarks for easy navigation</li>
            <li>• Good lighting makes your listing more attractive</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StepPhotos;
