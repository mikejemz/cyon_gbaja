import React from 'react';
import { PhoneIcon } from 'lucide-react';
interface ExecutiveCardProps {
  name: string;
  position: string;
  image: string;
  bio: string;
  phone: string;
}
export function ExecutiveCard({
  name,
  position,
  image,
  bio,
  phone
}: ExecutiveCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
      <div className="relative overflow-hidden h-64">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-deep-purple)]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h3
            className="text-xl font-bold text-[var(--color-deep-purple)] mb-1"
            style={{
              fontFamily: 'var(--font-heading)'
            }}>
            
            {name}
          </h3>
          <p className="text-[var(--color-terracotta)] font-semibold text-sm uppercase tracking-wide">
            {position}
          </p>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-4">{bio}</p>

        <a
          href={`tel:${phone.replace(/\s/g, '')}`}
          className="flex items-center gap-2 pt-4 border-t border-gray-100 text-sm text-gray-700 hover:text-[var(--color-terracotta)] transition-colors group/phone">
          
          <div className="w-8 h-8 rounded-full bg-[var(--color-cream)] flex items-center justify-center group-hover/phone:bg-[var(--color-terracotta)] transition-colors">
            <PhoneIcon className="w-4 h-4 text-[var(--color-terracotta)] group-hover/phone:text-white transition-colors" />
          </div>
          <span className="font-medium">{phone}</span>
        </a>
      </div>

      <div className="h-1 bg-gradient-to-r from-[var(--color-terracotta)] via-[var(--color-gold)] to-[var(--color-olive)]"></div>
    </div>);

}