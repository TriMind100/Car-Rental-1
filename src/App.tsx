/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Car, 
  Calendar, 
  Shield, 
  MapPin, 
  ChevronRight, 
  Star, 
  Clock, 
  Zap,
  Menu,
  X,
  Instagram,
  Twitter,
  Facebook
} from 'lucide-react';
import { useState, useRef } from 'react';

const CARS = [
  {
    id: 1,
    name: "Porsche 911 Carrera",
    type: "Sports",
    price: 450,
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800",
    specs: { hp: "450 HP", speed: "3.2s", seats: 2 }
  },
  {
    id: 2,
    name: "Ferrari F8 Tributo",
    type: "Supercar",
    price: 1200,
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800",
    specs: { hp: "710 HP", speed: "2.9s", seats: 2 }
  },
  {
    id: 3,
    name: "Mercedes G-Wagon",
    type: "Luxury SUV",
    price: 550,
    image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=800",
    specs: { hp: "577 HP", speed: "4.5s", seats: 5 }
  },
  {
    id: 4,
    name: "Tesla Model S Plaid",
    type: "Electric",
    price: 380,
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800",
    specs: { hp: "1020 HP", speed: "1.9s", seats: 5 }
  }
];

const BRANDS = ["Lamborghini", "BMW", "Tesla", "Porsche", "Mercedes", "Lexus", "Ferrari"];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen font-sans selection:bg-amber-900 selection:text-white bg-[#FDFDFB]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 h-20 bg-[#FDFDFB]/80 backdrop-blur-md border-b border-[#E5E2D9] pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 pointer-events-auto"
        >
          <div className="w-8 h-8 bg-[#1A1A1A] rounded-full flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45"></div>
          </div>
          <span className="text-xl font-bold tracking-tight italic font-display">Sample Website</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex items-center gap-10 pointer-events-auto"
        >
          {['The Fleet', 'Exotic Collection', 'Concierge', 'Locations'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]/60 hover:text-amber-800 transition-colors">
              {item}
            </a>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="pointer-events-auto"
        >
          <button className="px-6 py-2 border border-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest hover:bg-[#1A1A1A] hover:text-white transition-all">
            Client Login
          </button>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop" 
            alt="Cinematic Black Porsche" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FDFDFB] via-[#FDFDFB]/20 to-transparent z-10" />
        </motion.div>

        <div className="relative z-10 text-left w-full max-w-7xl px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <span className="text-amber-800 font-bold uppercase tracking-[0.4em] text-[10px] italic">Premier Rental Concierge</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-7xl md:text-9xl font-normal tracking-tight leading-[0.9] text-[#1A1A1A] mb-8 font-display"
          >
            Drive the <br/>
            <span className="italic font-light">Extraordinary</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-lg md:text-xl text-black/60 mb-12 max-w-md leading-relaxed font-light"
          >
            Experience the pinnacle of automotive engineering with our curated collection of royal prestige and performance vehicles.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col md:flex-row items-center justify-start gap-4"
          >
            <div className="frosted-glass p-1 w-full max-w-4xl shadow-2xl">
              <div className="bg-white flex flex-col md:flex-row items-stretch divide-y md:divide-y-0 md:divide-x divide-[#E5E2D9]">
                <div className="flex-1 px-8 py-6 flex flex-col justify-center">
                  <label className="text-[9px] uppercase font-bold text-gray-400 mb-2 tracking-tighter">Select Model</label>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium">Porsche 911 GT3 RS</span>
                    <Car className="w-4 h-4 text-gray-300" />
                  </div>
                </div>
                <div className="flex-1 px-8 py-6 flex flex-col justify-center">
                  <label className="text-[9px] uppercase font-bold text-gray-400 mb-2 tracking-tighter">Pick-up Location</label>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium">Manhattan, NY</span>
                    <MapPin className="text-gray-300 w-4 h-4" />
                  </div>
                </div>
                <div className="flex-1 px-8 py-6 flex flex-col justify-center">
                  <label className="text-[9px] uppercase font-bold text-gray-400 mb-2 tracking-tighter">Duration</label>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium">3 Days Rental</span>
                    <Calendar className="text-gray-300 w-4 h-4" />
                  </div>
                </div>
                <button className="bg-[#1A1A1A] text-white px-12 py-6 flex items-center justify-center uppercase text-xs font-bold tracking-widest hover:bg-amber-800 transition-colors">
                  Check Availability
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brands Marquee */}
      <section className="py-20 bg-white overflow-hidden border-y border-black/5">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...BRANDS, ...BRANDS].map((brand, i) => (
            <div key={i} className="mx-12 text-3xl font-bold text-black/10 hover:text-black transition-colors cursor-default">
              {brand}
            </div>
          ))}
        </div>
      </section>

      {/* Intro Section */}
      <section id="about" className="py-32 px-6 md:px-12 bg-[#F9F9F9]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
              Why choose royal for your <span className="font-display italic font-normal">journey?</span>
            </h2>
            <div className="space-y-8">
              {[
                { icon: Shield, title: "Full Insurance", desc: "Your safety is our priority. All our vehicles come with comprehensive premium insurance." },
                { icon: Zap, title: "Instant Booking", desc: "Get your car in minutes. Our digital process is entirely paperless and hassle-free." },
                { icon: Clock, title: "24/7 Concierge", desc: "Our premium support team is available around the clock to assist you anywhere." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                    <p className="text-black/60 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000" 
                alt="Luxury Car Side" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-black text-white p-10 rounded-[40px] hidden md:block">
              <p className="text-5xl font-bold mb-1">15+</p>
              <p className="text-black/50 text-sm uppercase font-bold tracking-widest">Premium Brands</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section id="cars" className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Our luxury <span className="font-display italic font-normal">fleet.</span></h2>
              <p className="text-black/60 text-lg">Curated collection of the world's most prestigious vehicles, maintained to perfection for your driving pleasure.</p>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-3 rounded-full border border-black/10 hover:border-black transition-colors font-bold text-sm">View All</button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CARS.map((car) => (
              <motion.div 
                key={car.id}
                whileHover={{ y: -10 }}
                className="group bg-[#fcfcfc] border border-black/5 rounded-[32px] overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {car.type}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-4">{car.name}</h3>
                  <div className="flex justify-between items-center mb-6 text-black/40">
                    <div className="flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      <span className="text-xs font-bold uppercase italic">{car.specs.hp}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span className="text-xs font-bold uppercase italic">{car.specs.speed}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-black/5">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-black/40 tracking-widest">Price / Day</p>
                      <p className="text-xl font-bold">${car.price}</p>
                    </div>
                    <button className="p-3 bg-black rounded-full text-white hover:rotate-12 transition-transform">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-black rounded-[60px] p-12 md:p-24 overflow-hidden relative text-white text-center">
            <div className="absolute inset-0 opacity-20">
              <img src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=2000" alt="Tesla" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">Ready to start your <span className="font-display italic font-normal text-white/60">journey?</span></h2>
              <p className="text-white/60 text-lg mb-12">Join thousands of satisfied premium drivers. Your keys are waiting for you in the heart of the city.</p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                <button className="w-full md:w-auto bg-white text-black px-12 py-5 rounded-full font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2">
                  Get Started
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button className="w-full md:w-auto px-12 py-5 rounded-full border border-white/20 hover:bg-white/5 transition-colors font-bold"> Contact Sales</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="h-20 px-6 md:px-12 border-t border-[#E5E2D9] flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] bg-[#FDFDFB]">
        <div className="hidden md:flex gap-8">
          <span className="text-amber-800">01. Porsche GT3 RS</span>
          <span className="text-gray-300">02. Rolls-Royce Dawn</span>
          <span className="text-gray-300">03. Ferrari Roma</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[#1A1A1A]/40">Global Services: London &bull; Dubai &bull; Paris &bull; NYC</span>
        </div>
      </footer>

      {/* CSS Animation for Marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
