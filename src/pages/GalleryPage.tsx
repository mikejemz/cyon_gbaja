import React, { useState } from 'react';
import { EventGallery } from '../components/EventGallery';
import { XIcon } from 'lucide-react';
export function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<{
    url: string;
    title: string;
    event: string;
  } | null>(null);
  const events = [
  {
    title: 'Annual Youth Retreat 2024',
    description:
    'A transformative three-day spiritual retreat focused on deepening our relationship with Christ through prayer, reflection, and fellowship.',
    images: [
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80',
    'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&q=80',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80']

  },
  {
    title: 'Community Outreach Program',
    description:
    'Serving the less privileged in our community through food distribution, medical care, and educational support.',
    images: [
    'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80',
    'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80',
    'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&q=80',
    'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80']

  },
  {
    title: 'Youth Sunday Celebration',
    description:
    'A special Sunday Mass where CYON members led worship, showcasing their talents in music, drama, and liturgical service.',
    images: [
    'https://images.unsplash.com/photo-1438032005730-c779502df39b?w=800&q=80',
    'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800&q=80',
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80',
    'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80']

  },
  {
    title: 'Leadership Training Workshop',
    description:
    'Empowering our youth with essential leadership skills, public speaking, and project management capabilities.',
    images: [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80']

  },
  {
    title: 'Sports & Recreation Day',
    description:
    'Building camaraderie and healthy competition through various sports activities and team-building games.',
    images: [
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80',
    'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&q=80',
    'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800&q=80',
    'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=800&q=80']

  },
  {
    title: 'Christmas Carol Service',
    description:
    'Celebrating the birth of our Lord Jesus Christ with beautiful carols, nativity play, and festive fellowship.',
    images: [
    'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80',
    'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=800&q=80',
    'https://images.unsplash.com/photo-1544273677-c433136021de?w=800&q=80',
    'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?w=800&q=80']

  }];

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[var(--color-olive)] to-[var(--color-deep-purple)] py-16 pattern-geometric">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1
            className="text-4xl md:text-5xl font-bold text-black mb-4"
            style={{
              fontFamily: 'var(--font-heading)'
            }}>
            
            Our Gallery
          </h1>
          <p className="text-xl text-black/90 max-w-3xl">
            Moments of faith, fellowship, and service captured through our
            various events and activities
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-[var(--color-warm-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {events.map((event, index) =>
            <EventGallery
              key={index}
              title={event.title}
              description={event.description}
              images={event.images}
              onImageClick={(url) =>
              setSelectedImage({
                url,
                title: event.title,
                event: event.title
              })
              } />

            )}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage &&
      <div
        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
        onClick={() => setSelectedImage(null)}>
        
          <button
          onClick={() => setSelectedImage(null)}
          className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
          
            <XIcon className="w-6 h-6 text-white" />
          </button>

          <div className="max-w-5xl w-full">
            <img
            src={selectedImage.url}
            alt={selectedImage.title}
            className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()} />
          
            <div className="text-center mt-4">
              <p className="text-white text-lg font-semibold">
                {selectedImage.event}
              </p>
            </div>
          </div>
        </div>
      }
    </div>);

}