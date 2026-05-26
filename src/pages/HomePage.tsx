import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRightIcon,
  HeartIcon,
  UsersIcon,
  BookOpenIcon } from
'lucide-react';
const heroSlides = [
'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1600&q=80',
'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=1600&q=80',
'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600&q=80',
'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1600&q=80',
'https://images.unsplash.com/photo-1438032005730-c779502df39b?w=1600&q=80'];

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="page-transition">
      {/* Hero Section - Slideshow */}
      <section className="relative overflow-hidden h-[600px] md:h-[700px]">
        {/* Slideshow Images */}
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide}
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            transition={{
              duration: 1.5,
              ease: 'easeInOut'
            }}
            className="absolute inset-0">
            
            <img
              src={heroSlides[currentSlide]}
              alt="CYON Gbaja"
              className="w-full h-full object-cover" />
            
          </motion.div>
        </AnimatePresence>

        {/* Brown Tint Overlay - ensures text legibility on bright images */}
        <div className="absolute inset-0 bg-[#3A2817]/60"></div>

        {/* Color Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brown)]/70 via-[var(--color-deep-purple)]/60 to-[#1A1208]/80"></div>

        {/* Pattern Overlay */}
        <div className="absolute inset-0 pattern-geometric opacity-30"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl">
            <h1
              className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
              style={{
                fontFamily: 'var(--font-heading)'
              }}>
              
              Building Faith, Community & Purpose
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Join the Catholic Youth Organization at St. Anthony's Catholic
              Church, Gbaja — where young hearts unite in faith, service, and
              fellowship.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://forms.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-[var(--color-gold)] text-[var(--color-deep-purple)] rounded-lg font-bold text-lg hover:bg-white transition-all shadow-lg hover:shadow-xl group">
                
                Join CYON Today
                <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg font-bold text-lg hover:bg-white/20 transition-all border-2 border-white/30">
                
                Learn More
              </Link>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {heroSlides.map((_, index) =>
          <div
            key={index}
            className={`h-1 rounded-full transition-all duration-500 ${index === currentSlide ? 'w-12 bg-[var(--color-gold)]' : 'w-6 bg-white/40'}`} />

          )}
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-[var(--color-warm-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-3xl md:text-4xl font-bold text-[var(--color-deep-purple)] mb-6"
                style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                
                Who We Are
              </h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                The Catholic Youth Organization of Nigeria (CYON) is the
                official youth wing of the Catholic Church in Nigeria, dedicated
                to nurturing young Catholics in their faith journey while
                empowering them to become active contributors to society.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                At St. Anthony's Gbaja, we are a vibrant community of young
                believers committed to spiritual growth, social development, and
                service to God and humanity.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center text-[var(--color-terracotta)] font-semibold text-lg hover:text-[var(--color-deep-purple)] transition-colors group">
                
                Read More About Us
                <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&q=80"
                alt="Youth fellowship"
                className="rounded-lg shadow-2xl w-full h-[400px] object-cover" />
              
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[var(--color-gold)]/20 rounded-lg -z-10"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-[var(--color-terracotta)]/20 rounded-lg -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[var(--color-cream)] pattern-adinkra">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-4xl font-bold text-[var(--color-deep-purple)] mb-4"
              style={{
                fontFamily: 'var(--font-heading)'
              }}>
              
              Our Mission & Values
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Guided by Catholic teachings and African values of community, we
              strive to make a difference
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-[var(--color-terracotta)] rounded-full flex items-center justify-center mb-6">
                <HeartIcon className="w-7 h-7 text-white" />
              </div>
              <h3
                className="text-xl font-bold text-[var(--color-deep-purple)] mb-3"
                style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                
                Faith Formation
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Deepening our relationship with Christ through prayer,
                sacraments, and spiritual activities that strengthen our
                Catholic identity.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-[var(--color-olive)] rounded-full flex items-center justify-center mb-6">
                <UsersIcon className="w-7 h-7 text-white" />
              </div>
              <h3
                className="text-xl font-bold text-[var(--color-deep-purple)] mb-3"
                style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                
                Community Service
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Living out our faith through acts of charity, outreach programs,
                and service to the less privileged in our society.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-[var(--color-gold)] rounded-full flex items-center justify-center mb-6">
                <BookOpenIcon className="w-7 h-7 text-white" />
              </div>
              <h3
                className="text-xl font-bold text-[var(--color-deep-purple)] mb-3"
                style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                
                Youth Development
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Empowering young Catholics with leadership skills, education,
                and opportunities to grow spiritually and professionally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--color-deep-purple)] pattern-geometric relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-6"
            style={{
              fontFamily: 'var(--font-heading)'
            }}>
            
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Be part of a dynamic youth movement that's making a difference in
            our church and community. Register today and start your journey with
            CYON Gbaja.
          </p>
          <a
            href="https://forms.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-4 bg-[var(--color-gold)] text-[var(--color-deep-purple)] rounded-lg font-bold text-lg hover:bg-white transition-all shadow-lg hover:shadow-xl group">
            
            Register Now
            <ArrowRightIcon className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </section>
    </div>);

}