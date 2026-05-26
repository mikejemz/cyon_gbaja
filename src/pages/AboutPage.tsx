import React from 'react';
import { ExecutiveCard } from '../components/ExecutiveCard';
import { MailIcon, PhoneIcon, MapPinIcon } from 'lucide-react';
export function AboutPage() {
  const executives = [
  {
    name: 'Chidinma Okafor',
    position: 'President',
    image:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    bio: 'Leading CYON Gbaja with passion and dedication to youth empowerment and spiritual growth.',
    phone: '+234 803 123 4567'
  },
  {
    name: 'Emeka Nwosu',
    position: 'Vice President',
    image:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: 'Supporting our mission through strategic planning and community engagement initiatives.',
    phone: '+234 805 234 5678'
  },
  {
    name: 'Blessing Adeyemi',
    position: 'Secretary',
    image:
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    bio: 'Ensuring smooth operations and effective communication within our organization.',
    phone: '+234 807 345 6789'
  },
  {
    name: 'Chukwudi Eze',
    position: 'Treasurer',
    image:
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    bio: 'Managing our resources responsibly to support youth programs and activities.',
    phone: '+234 809 456 7890'
  },
  {
    name: 'Ngozi Okonkwo',
    position: 'Spiritual Director',
    image:
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    bio: 'Guiding our spiritual formation and organizing faith-building activities.',
    phone: '+234 802 567 8901'
  },
  {
    name: 'Tunde Balogun',
    position: 'Social Director',
    image:
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    bio: 'Coordinating community outreach and social events that bring our members together.',
    phone: '+234 806 678 9012'
  }];

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[var(--color-terracotta)] to-[var(--color-deep-purple)] py-16 pattern-geometric">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1
            className="text-4xl md:text-5xl font-bold text-black mb-4"
            style={{
              fontFamily: 'var(--font-heading)'
            }}>
            
            About CYON
          </h1>
          <p className="text-xl text-black/90 max-w-3xl">
            Learn about our mission, history, and the dedicated team leading our
            youth community
          </p>
        </div>
      </section>

      {/* CYON National Section */}
      <section className="py-16 bg-[var(--color-warm-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-3xl md:text-4xl font-bold text-[var(--color-deep-purple)] mb-6"
                style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                
                Catholic Youth Organization of Nigeria
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  The Catholic Youth Organization of Nigeria (CYON) is the
                  official youth wing of the Catholic Church in Nigeria,
                  established to provide a platform for young Catholics to grow
                  in faith, develop their talents, and contribute meaningfully
                  to the Church and society.
                </p>
                <p>
                  Founded on the principles of Catholic social teaching, CYON
                  serves as a unifying body for Catholic youth across all
                  dioceses in Nigeria. We are committed to forming young people
                  who are spiritually mature, socially responsible, and actively
                  engaged in building a better Nigeria.
                </p>
                <p>
                  Through various programs including spiritual retreats,
                  leadership training, community service, and social activities,
                  CYON empowers young Catholics to live out their faith
                  authentically while addressing contemporary challenges facing
                  Nigerian youth.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80"
                alt="CYON National"
                className="rounded-lg shadow-xl w-full h-[450px] object-cover" />
              
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-[var(--color-gold)]/10 rounded-lg -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CYON Gbaja Section */}
      <section className="py-16 bg-[var(--color-cream)] pattern-adinkra">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 relative">
              <img
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80"
                alt="CYON Gbaja"
                className="rounded-lg shadow-xl w-full h-[450px] object-cover" />
              
              <div className="absolute -top-6 -left-6 w-full h-full bg-[var(--color-terracotta)]/10 rounded-lg -z-10"></div>
            </div>
            <div className="order-1 md:order-2">
              <h2
                className="text-3xl md:text-4xl font-bold text-[var(--color-deep-purple)] mb-6"
                style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                
                CYON St. Anthony's Gbaja
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  CYON St. Anthony's Catholic Church, Gbaja, is a vibrant and
                  dynamic chapter of the Catholic Youth Organization, serving
                  the youth community in Gbaja and surrounding areas. We are a
                  family of young believers united by our love for Christ and
                  commitment to making a positive impact.
                </p>
                <p>
                  Our parish youth group is known for its active participation
                  in church activities, community service projects, and
                  spiritual development programs. We organize regular prayer
                  meetings, Bible study sessions, talent shows, sports
                  activities, and outreach programs to the less privileged.
                </p>
                <p>
                  At CYON Gbaja, we believe in the power of youth to transform
                  society. We provide a safe and welcoming space where young
                  Catholics can explore their faith, develop their gifts, build
                  lasting friendships, and prepare for leadership roles in the
                  Church and society.
                </p>
                <p>
                  Whether you're seeking spiritual growth, looking to serve your
                  community, or simply want to connect with other young
                  Catholics, CYON Gbaja welcomes you with open arms. Join us as
                  we journey together in faith, hope, and love.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executives Section */}
      <section className="py-20 bg-[var(--color-warm-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-4xl font-bold text-[var(--color-deep-purple)] mb-4"
              style={{
                fontFamily: 'var(--font-heading)'
              }}>
              
              Meet Our Executives
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Dedicated leaders committed to serving our youth community with
              passion and integrity
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {executives.map((executive, index) =>
            <ExecutiveCard key={index} {...executive} />
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[var(--color-deep-purple)] pattern-geometric">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              style={{
                fontFamily: 'var(--font-heading)'
              }}>
              
              Contact Us
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Have questions or want to get involved? We'd love to hear from
              you!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center border border-white/20">
              <div className="w-14 h-14 bg-[var(--color-gold)] rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPinIcon className="w-7 h-7 text-[var(--color-deep-purple)]" />
              </div>
              <h3
                className="text-xl font-bold text-white mb-3"
                style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                
                Visit Us
              </h3>
              <p className="text-white/80">
                St. Anthony's Catholic Church
                <br />
                Gbaja, Lagos
                <br />
                Nigeria
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center border border-white/20">
              <div className="w-14 h-14 bg-[var(--color-gold)] rounded-full flex items-center justify-center mx-auto mb-4">
                <MailIcon className="w-7 h-7 text-[var(--color-deep-purple)]" />
              </div>
              <h3
                className="text-xl font-bold text-white mb-3"
                style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                
                Email Us
              </h3>
              <p className="text-white/80">
                cyon.gbaja@stanthonys.org
                <br />
                info@cyongbaja.org
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center border border-white/20">
              <div className="w-14 h-14 bg-[var(--color-gold)] rounded-full flex items-center justify-center mx-auto mb-4">
                <PhoneIcon className="w-7 h-7 text-[var(--color-deep-purple)]" />
              </div>
              <h3
                className="text-xl font-bold text-white mb-3"
                style={{
                  fontFamily: 'var(--font-heading)'
                }}>
                
                Call Us
              </h3>
              <p className="text-white/80">
                +234 XXX XXX XXXX
                <br />
                +234 XXX XXX XXXX
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <a
              href="https://forms.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-10 py-4 bg-[var(--color-gold)] text-[var(--color-deep-purple)] rounded-lg font-bold text-lg hover:bg-white transition-all shadow-lg hover:shadow-xl">
              
              Join CYON Gbaja Today
            </a>
          </div>
        </div>
      </section>
    </div>);

}