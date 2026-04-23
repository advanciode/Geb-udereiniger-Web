/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Star, 
  Building2, 
  Wind, 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';

const SERVICES = [
  {
    title: 'Büroreinigung',
    description: 'Tägliche oder wöchentliche Unterhaltsreinigung für ein motivierendes Arbeitsumfeld.',
    icon: <Building2 className="w-8 h-8 text-brand-blue" />,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop'
  },
  {
    title: 'Glas- & Fassadenreinigung',
    description: 'Streifenfreier Glanz für Ihre Fenster und professionelle Pflege Ihrer Gebäudefassade.',
    icon: <Wind className="w-8 h-8 text-brand-blue" />,
    image: 'https://images.unsplash.com/photo-1510003290637-299f2b8fdebe?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Treppenhausreinigung',
    description: 'Sorgen Sie für einen glänzenden ersten Eindruck in Ihrem Wohn- oder Geschäftshaus.',
    icon: <CheckCircle2 className="w-8 h-8 text-brand-blue" />,
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1931&auto=format&fit=crop'
  }
];

const REVIEWS = [
  {
    name: 'Michael Schmidt',
    role: 'Facility Manager',
    text: 'Hervorragende Qualität und Zuverlässigkeit. Unsere Geschäftsräume glänzen jeden Morgen!',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    name: 'Anna Weber',
    role: 'Privatkundin',
    text: 'Pünktlich, gründlich und sehr freundliches Personal. Absolut empfehlenswert.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop'
  }
];

const CITIES = ['München', 'Berlin', 'Hamburg', 'Köln', 'Frankfurt', 'Stuttgart', 'Düsseldorf', 'Leipzig'];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 1.1]);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-300 glass-morphism border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center">
              <Building2 className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight uppercase">GlasGlanz</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm lg:text-base">
            <a href="#services" className="hover:text-brand-blue transition-colors">Leistungen</a>
            <a href="#reviews" className="hover:text-brand-blue transition-colors">Kundenstimmen</a>
            <a href="#contact" className="hover:text-brand-blue transition-colors">Kontakt</a>
            <div className="flex items-center gap-4 border-l pl-8">
              <a href="tel:+4912345678" className="flex items-center gap-2 text-brand-blue font-bold">
                <Phone className="w-4 h-4" />
                <span>0800 123 4567</span>
              </a>
              <button className="bg-brand-blue text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 active:scale-95 shadow-md">
                Angebot anfordern
              </button>
            </div>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ opacity, scale }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Gebäudereiniger moderne Glasfassade" 
            className="w-full h-full object-cover brightness-[0.7]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-10 text-white text-center max-w-4xl px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm font-medium">4.9/5 von über 500 Kunden</span>
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold leading-tight mb-8"
          >
            Strahlende Sauberkeit <br />
            <span className="text-blue-400">für Ihr Gebäude</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
          >
            Wir sind Ihr zuverlässiger Partner für professionelle Reinigungslösungen. 
            Präzise, umweltgerecht und mit höchstem Qualitätsanspruch.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto bg-brand-blue text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-2xl group">
              Angebot anfordern
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all">
              Unsere Leistungen
            </button>
          </motion.div>
        </div>
      </section>

      {/* Trust Marquee */}
      <section className="py-12 bg-white border-b border-gray-100 overflow-hidden">
        <div className="flex items-center gap-20 animate-marquee whitespace-nowrap">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
              <Building2 className="w-8 h-8" />
              <span className="text-xl font-bold font-serif opacity-30 text-gray-400 uppercase italic">Partner Logo {i + 1}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Factors */}
      <section className="py-20 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                <ShieldCheck className="w-8 h-8 text-brand-blue" />
              </div>
              <h3 className="text-xl font-bold mb-2">Vollversichert</h3>
              <p className="text-gray-600">Maximale Sicherheit für Ihr Eigentum während jeder Reinigungseinheit.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                <Clock className="w-8 h-8 text-brand-blue" />
              </div>
              <h3 className="text-xl font-bold mb-2">Pünktlich & Zuverlässig</h3>
              <p className="text-gray-600">Wir halten Termine exakt ein, damit Ihr Betrieb ungestört bleibt.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-gray-100">
                <Star className="w-8 h-8 text-brand-blue" />
              </div>
              <h3 className="text-xl font-bold mb-2">99% Zufriedenheit</h3>
              <p className="text-gray-600">Über 500 zertifizierte 5-Sterne-Bewertungen sprechen für uns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Unsere Leistungen</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Maßgeschneiderte Reinigungskonzepte für gewerbliche und private Anforderungen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-xl shadow-gray-100/50"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <button className="flex items-center gap-2 text-brand-blue font-bold text-sm hover:underline group-hover:gap-3 transition-all">
                    Mehr erfahren <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 bg-brand-dark text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="staircase background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Was unsere <br /> Kunden sagen.</h2>
              <p className="text-gray-400 text-lg mb-12">
                Qualität, die man nicht nur sieht, sondern auch spürt. Hören Sie selbst von denen, die uns täglich vertrauen.
              </p>
              <div className="flex gap-4">
                <button className="bg-white text-brand-dark px-10 py-4 rounded-full font-bold hover:bg-gray-200 transition-all">
                  Alle Bewertungen
                </button>
              </div>
            </div>
            
            <div className="space-y-6">
              {REVIEWS.map((review, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <img 
                      src={review.image} 
                      alt={review.name} 
                      className="w-14 h-14 rounded-full object-cover border-2 border-brand-blue"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-lg">{review.name}</h4>
                      <p className="text-sm text-gray-500 uppercase tracking-widest">{review.role}</p>
                    </div>
                  </div>
                  <p className="text-xl italic leading-relaxed text-gray-300">
                    "{review.text}"
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations SEO Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Überall für Sie da</h2>
            <p className="text-gray-500">Wir bieten unsere Reinigungsdienstleistungen in ganz Deutschland an.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {CITIES.map(city => (
              <a 
                key={city} 
                href={`#${city}`} 
                className="px-6 py-3 border border-gray-100 rounded-full text-gray-600 hover:border-brand-blue hover:text-brand-blue transition-all bg-gray-50"
              >
                Gebäudereinigung in {city}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-gray pt-32 pb-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center">
                  <Building2 className="text-white w-6 h-6" />
                </div>
                <span className="font-bold text-2xl tracking-tight uppercase">GlasGlanz</span>
              </div>
              <p className="text-gray-500 max-w-sm text-lg leading-relaxed">
                Professionelle Reinigungslösungen für gewerbliche und private Immobilien. 
                Höchste Standards, modernste Technik und ein Team, das sein Handwerk versteht.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Leistungen</h4>
              <ul className="space-y-4 text-gray-500">
                <li><a href="#" className="hover:text-brand-blue transition-colors">Unterhaltsreinigung</a></li>
                <li><a href="#" className="hover:text-brand-blue transition-colors">Glasreinigung</a></li>
                <li><a href="#" className="hover:text-brand-blue transition-colors">Baureinigung</a></li>
                <li><a href="#" className="hover:text-brand-blue transition-colors">Sonderreinigung</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Kontakt</h4>
              <ul className="space-y-4 text-gray-500">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4" /> 0800 123 4567
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4" /> info@glasglanz.de
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4" /> Musterstraße 123, 12345 Berlin
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-sm">
              © 2026 GlasGlanz Gebärdereinigung. Alle Rechte vorbehalten.
            </p>
            <div className="flex gap-8 text-sm text-gray-400">
              <a href="#" className="hover:text-brand-dark transition-colors">Impressum</a>
              <a href="#" className="hover:text-brand-dark transition-colors">Datenschutz</a>
              <a href="#" className="hover:text-brand-dark transition-colors">AGB</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
