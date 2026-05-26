import React from 'react';
interface EventGalleryProps {
  title: string;
  description: string;
  images: string[];
  onImageClick: (url: string) => void;
}
export function EventGallery({
  title,
  description,
  images,
  onImageClick
}: EventGalleryProps) {
  return (
    <div className="space-y-6">
      {/* Event Header */}
      <div className="border-l-4 border-[var(--color-terracotta)] pl-6">
        <h2
          className="text-2xl md:text-3xl font-bold text-[var(--color-deep-purple)] mb-3"
          style={{
            fontFamily: 'var(--font-heading)'
          }}>
          
          {title}
        </h2>
        <p className="text-gray-700 leading-relaxed max-w-3xl">{description}</p>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((image, index) =>
        <div
          key={index}
          className="relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
          onClick={() => onImageClick(image)}>
          
            <img
            src={image}
            alt={`${title} - Image ${index + 1}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
          
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-deep-purple)]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
              <span className="text-white text-sm font-semibold">
                View Full Size
              </span>
            </div>
          </div>
        )}
      </div>
    </div>);

}