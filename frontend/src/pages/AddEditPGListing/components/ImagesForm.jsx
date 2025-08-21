import React, { useState } from 'react';

const ImagesForm = ({ formData, onChange }) => {
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (files) => {
    if (!files || files.length === 0) return;

    setUploading(true);
    const newImages = [];

    // In a real application, you would upload to a cloud storage service
    // For now, we'll create placeholder image objects
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} is not a valid image file`);
        continue;
      }
      
      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} is too large. Maximum size is 5MB`);
        continue;
      }

      // Create a temporary URL for preview
      const imageUrl = URL.createObjectURL(file);
      
      const imageObj = {
        id: `temp_${Date.now()}_${i}`,
        image_url: imageUrl,
        alt_text: file.name,
        is_primary: (formData.property_images?.length || 0) === 0 && i === 0,
        display_order: (formData.property_images?.length || 0) + i,
        file: file // Keep reference to original file for actual upload later
      };
      
      newImages.push(imageObj);
    }

    const updatedImages = [...(formData.property_images || []), ...newImages];
    onChange({ property_images: updatedImages });
    setUploading(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleImageUpload(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    handleImageUpload(files);
    e.target.value = ''; // Reset input
  };

  const handleRemoveImage = (imageId) => {
    const updatedImages = (formData.property_images || []).filter(img => img.id !== imageId);
    
    // If we removed the primary image, make the first image primary
    if (updatedImages.length > 0 && !updatedImages.some(img => img.is_primary)) {
      updatedImages[0].is_primary = true;
    }
    
    // Reorder display_order
    updatedImages.forEach((img, index) => {
      img.display_order = index;
    });
    
    onChange({ property_images: updatedImages });
  };

  const handleSetPrimary = (imageId) => {
    const updatedImages = (formData.property_images || []).map(img => ({
      ...img,
      is_primary: img.id === imageId
    }));
    
    onChange({ property_images: updatedImages });
  };

  const handleReorder = (dragIndex, hoverIndex) => {
    const updatedImages = [...(formData.property_images || [])];
    const draggedImage = updatedImages[dragIndex];
    
    updatedImages.splice(dragIndex, 1);
    updatedImages.splice(hoverIndex, 0, draggedImage);
    
    // Update display_order
    updatedImages.forEach((img, index) => {
      img.display_order = index;
    });
    
    onChange({ property_images: updatedImages });
  };

  const handleUpdateAltText = (imageId, altText) => {
    const updatedImages = (formData.property_images || []).map(img =>
      img.id === imageId ? { ...img, alt_text: altText } : img
    );
    
    onChange({ property_images: updatedImages });
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-6">Property Images</h2>
      
      <div className="space-y-6">
        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragOver 
              ? 'border-primary bg-primary/5' 
              : 'border-border bg-background hover:border-primary/50'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="max-w-md mx-auto">
            <svg className="w-12 h-12 mx-auto text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="text-lg font-medium text-foreground mb-2">
              {uploading ? 'Uploading images...' : 'Upload Property Images'}
            </h3>
            <p className="text-muted-foreground mb-4">
              Drag and drop images here, or click to select files
            </p>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
              disabled={uploading}
            />
            <label
              htmlFor="file-upload"
              className={`inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 cursor-pointer transition-colors ${
                uploading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Uploading...
                </>
              ) : (
                'Select Images'
              )}
            </label>
            <p className="text-xs text-muted-foreground mt-2">
              PNG, JPG, JPEG up to 5MB each. Maximum 10 images.
            </p>
          </div>
        </div>

        {/* Image Guidelines */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm font-medium text-blue-900 mb-1">Image Guidelines</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Upload high-quality, well-lit photos</li>
                <li>• Include exterior, bedrooms, common areas, kitchen, and bathrooms</li>
                <li>• The first image will be used as the main photo</li>
                <li>• Properties with more images get 3x more enquiries</li>
                <li>• Avoid blurry or dark images</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Uploaded Images Grid */}
        {formData.property_images?.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-foreground">
                Uploaded Images ({formData.property_images.length})
              </h3>
              <p className="text-sm text-muted-foreground">
                Drag to reorder • Click to set as primary
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {formData.property_images.map((image, index) => (
                <div
                  key={image.id}
                  className="relative group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* Primary Badge */}
                  {image.is_primary && (
                    <div className="absolute top-2 left-2 z-10">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-primary text-primary-foreground text-xs font-medium">
                        Primary
                      </span>
                    </div>
                  )}
                  
                  {/* Image */}
                  <div className="aspect-w-16 aspect-h-12">
                    <img
                      src={image.image_url}
                      alt={image.alt_text}
                      className="w-full h-32 object-cover"
                    />
                  </div>
                  
                  {/* Image Actions */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                    {!image.is_primary && (
                      <button
                        onClick={() => handleSetPrimary(image.id)}
                        className="p-2 bg-white/90 text-gray-900 rounded-md hover:bg-white transition-colors"
                        title="Set as primary image"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                      </button>
                    )}
                    <button
                      onClick={() => handleRemoveImage(image.id)}
                      className="p-2 bg-red-500/90 text-white rounded-md hover:bg-red-500 transition-colors"
                      title="Remove image"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Alt Text Input */}
                  <div className="p-2">
                    <input
                      type="text"
                      value={image.alt_text}
                      onChange={(e) => handleUpdateAltText(image.id, e.target.value)}
                      placeholder="Image description..."
                      className="w-full px-2 py-1 text-xs border border-border rounded focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Images State */}
        {(!formData.property_images || formData.property_images.length === 0) && (
          <div className="text-center py-8">
            <svg className="w-16 h-16 mx-auto text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-muted-foreground">
              No images uploaded yet. Add some photos to showcase your property!
            </p>
          </div>
        )}

        {/* Upload Limit Warning */}
        {formData.property_images?.length >= 10 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-sm text-yellow-800">
                You've reached the maximum limit of 10 images. Remove some images to add new ones.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImagesForm;