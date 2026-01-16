import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  Layers,
  Hammer,
  Package,
  Scissors,
  Ruler,
  Gem,
  Factory
} from 'lucide-react';

// --- Components ---

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  // Updated base styles for a more premium feel
  const baseStyle = "inline-flex items-center justify-center px-8 py-3 rounded-none font-medium transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 tracking-wide uppercase text-sm";
  const variants = {
    // Amber/Gold for luxury industrial feel
    primary: "bg-amber-600 text-white hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-600/20 focus:ring-amber-500",
    secondary: "bg-slate-900 text-white border border-slate-800 hover:bg-slate-800 focus:ring-slate-700",
    outline: "bg-transparent border-2 border-white text-white hover:bg-white/10 focus:ring-white/50"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionHeading = ({ badge, title, subtitle, align = 'center', dark = false }) => (
  <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    {badge && (
      <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-[0.2em] text-amber-600 uppercase border border-amber-600/30 bg-amber-50 rounded-sm">
        {badge}
      </span>
    )}
    <h2 className={`text-3xl md:text-5xl font-bold tracking-tight mb-6 ${dark ? 'text-white' : 'text-slate-900'}`}>
      {title}
    </h2>
    <p className={`max-w-2xl mx-auto text-lg leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
      {subtitle}
    </p>
    <div className={`h-1 w-20 bg-amber-600 mt-6 ${align === 'center' ? 'mx-auto' : ''}`}></div>
  </div>
);

const FeatureCard = ({ icon: Icon, title, description, image }) => (
  <div className="group relative overflow-hidden bg-white h-full border-b-4 border-transparent hover:border-amber-600 transition-all duration-300 shadow-sm hover:shadow-xl">
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      <Icon size={80} className="text-slate-900" />
    </div>
    <div className="p-8">
      <div className="w-14 h-14 mb-6 bg-slate-100 text-amber-600 flex items-center justify-center rounded-sm group-hover:bg-slate-900 group-hover:text-amber-500 transition-colors duration-300">
        <Icon size={28} strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed mb-6">
        {description}
      </p>
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-amber-600 selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
              {/* Logo Mark */}
              <div className={`w-10 h-10 flex items-center justify-center font-bold text-xl border-2 ${scrolled ? 'border-slate-900 text-slate-900' : 'border-white text-white'}`}>
                EA
              </div>
              <span className={`text-xl font-bold tracking-widest uppercase ${scrolled ? 'text-slate-900' : 'text-white'}`}>
                Edgecraft
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'Services', 'About', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-xs font-bold uppercase tracking-widest hover:text-amber-500 transition-colors ${scrolled ? 'text-slate-900' : 'text-slate-300 hover:text-white'}`}
                >
                  {item}
                </button>
              ))}
              <Button 
                variant={scrolled ? 'primary' : 'outline'} 
                onClick={() => scrollToSection('contact')}
                className={!scrolled ? 'hover:bg-white hover:text-slate-900 border-white' : ''}
              >
                Get a Quote
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 ${scrolled ? 'text-slate-900' : 'text-white'}`}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-slate-900 border-t border-slate-800 shadow-xl md:hidden p-4 flex flex-col space-y-4">
            {['Home', 'Services', 'About', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-left px-4 py-3 text-slate-300 font-bold uppercase tracking-widest hover:bg-slate-800 hover:text-amber-500 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
        <img 
  src="https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=2069&auto=format&fit=crop" 
  alt="CNC Precision Cutting" 
  className="w-full h-full object-cover opacity-40"
/>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <span className="inline-block py-1 px-3 border border-amber-500 text-amber-500 text-xs font-bold tracking-[0.3em] uppercase mb-6 animate-fade-in-up">
            Edgecraft Atelier
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-tight">
            Precision Meets <span className="text-amber-500">Luxury</span>
            <br />
            <span className="text-2xl md:text-4xl lg:text-5xl font-light text-slate-300 block mt-4">
              Crafting Perfection at Every Edge
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-10 leading-relaxed font-light">
            Delivering efficiency, precision, and luxury for your project. We specialize in high-end MDF processing and assembly for spaces that demand excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => scrollToSection('contact')}>
              Start Your Project
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button variant="outline" onClick={() => scrollToSection('services')}>
              Explore Services
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            badge="Our Craft"
            title="Precision Services"
            subtitle="State-of-the-art machinery meets artisanal attention to detail."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={Scissors} // Represents Cutting
              title="Optimizing & Cutting"
              description="Computer-controlled precision sizing and optimization to minimize waste and ensure exact dimensions for every panel."
            />
            <FeatureCard 
              icon={Layers} // Represents Edging
              title="Edging Services"
              description="Premium edge banding application that fuses seamlessly with the board for a durable, moisture-resistant, and luxurious finish."
            />
            <FeatureCard 
              icon={Hammer} // Represents Assembly
              title="Assembling"
              description="Expert structural assembly of cabinetry and furniture components, ensuring rigidity and perfect alignment ready for installation."
            />
            <FeatureCard 
              icon={Package} // Represents Materials/Boards
              title="Premium Boards"
              description="A curated selection of high-grade MDFs and particle boards designed for superior surface finish and structural integrity."
            />
          </div>
        </div>
      </section>

      {/* Vision / About Section */}
      <section id="about" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-800/20 skew-x-12 transform origin-top translate-x-12"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=987&auto=format&fit=crop" 
                alt="Wood texture" 
                className="rounded-none w-full h-64 object-cover mb-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1504198458649-3128b932f49e?q=80&w=987&auto=format&fit=crop" 
                alt="Workshop precision" 
                className="rounded-none w-full h-64 object-cover mt-8"
              />
            </div>
            
            <div>
              <span className="text-amber-500 font-bold tracking-[0.2em] uppercase text-sm">The Atelier Vision</span>
              <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-8 leading-tight">
                Where Efficiency <br/>Meets <span className="text-amber-500">Elegance</span>
              </h2>
              <div className="space-y-6 text-slate-300 text-lg font-light leading-relaxed">
                <p>
                  At <strong className="text-white">Edgecraft Atelier</strong>, we believe that the foundation of luxury lies in the unseen details. Our facility is more than a workshop; it is a laboratory of precision.
                </p>
                <p>
                  Whether you are an interior designer, architect, or furniture manufacturer, our promise is consistent: absolute precision in cutting, flawless execution in edging, and superior quality in materials.
                </p>
              </div>
              
              <div className="mt-10 grid grid-cols-2 gap-8">
                <div>
                  <div className="text-4xl font-bold text-white mb-1">0.1<span className="text-amber-500 text-2xl">mm</span></div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">Cutting Tolerance</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white mb-1">100<span className="text-amber-500 text-2xl">%</span></div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">Quality Checked</div>
                </div>
              </div>

              <div className="mt-12">
                <Button variant="primary">Discover Our Process</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Icons */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 text-center">
             <div className="flex flex-col items-center">
               <div className="w-16 h-16 bg-white shadow-lg flex items-center justify-center text-amber-600 mb-6">
                 <Ruler size={32} />
               </div>
               <h3 className="text-lg font-bold text-slate-900 mb-2">Unmatched Precision</h3>
               <p className="text-slate-600">Advanced machinery ensures every cut is accurate to the fraction of a millimeter.</p>
             </div>
             <div className="flex flex-col items-center">
               <div className="w-16 h-16 bg-white shadow-lg flex items-center justify-center text-amber-600 mb-6">
                 <Factory size={32} />
               </div>
               <h3 className="text-lg font-bold text-slate-900 mb-2">High-Volume Efficiency</h3>
               <p className="text-slate-600">Optimized workflows allow us to handle large-scale projects without compromising quality.</p>
             </div>
             <div className="flex flex-col items-center">
               <div className="w-16 h-16 bg-white shadow-lg flex items-center justify-center text-amber-600 mb-6">
                 <Gem size={32} />
               </div>
               <h3 className="text-lg font-bold text-slate-900 mb-2">Luxury Standards</h3>
               <p className="text-slate-600">We treat MDF and particle board with the same reverence as solid hardwood.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-10">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-6">Contact the Atelier</h3>
                <p className="text-slate-600 leading-relaxed">
                  Ready to optimize your production or start a new project? Our team is ready to assist with precision and care.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center shrink-0 group-hover:bg-amber-600 transition-colors">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-wide text-sm mb-1">Visit Us</h4>
                    <p className="text-slate-600 text-sm">Industrial Area, Road C<br />Nairobi, Kenya</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center shrink-0 group-hover:bg-amber-600 transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-wide text-sm mb-1">Email Us</h4>
                    <p className="text-slate-600 text-sm">info@edgecraftatelier.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center shrink-0 group-hover:bg-amber-600 transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 uppercase tracking-wide text-sm mb-1">Call Us</h4>
                    <p className="text-slate-600 text-sm">+254 7118665170</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-slate-50 border border-slate-100 p-8 md:p-12 shadow-sm">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">First Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors outline-none rounded-none" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors outline-none rounded-none" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Project Type</label>
                  <select className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors outline-none rounded-none text-slate-600">
                    <option>Select a service...</option>
                    <option>Cutting & Optimization</option>
                    <option>Edging Services</option>
                    <option>Assembly</option>
                    <option>Material Purchase (MDF/Boards)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-colors outline-none rounded-none" placeholder="Tell us about your project requirements..."></textarea>
                </div>
                <Button className="w-full bg-slate-900 hover:bg-slate-800">Send Inquiry</Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 flex items-center justify-center border border-white font-bold text-sm">EA</div>
                <span className="text-xl font-bold uppercase tracking-widest">Edgecraft</span>
              </div>
              <p className="text-slate-500 max-w-sm text-sm leading-relaxed">
                Precision meets luxury. We are the premier destination for high-quality board processing, edging, and assembly services.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-amber-600">Services</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Cutting & Sizing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Edging</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Assembly</a></li>
                <li><a href="#" className="hover:text-white transition-colors">MDF Supply</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-amber-600">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-8 h-8 bg-slate-800 flex items-center justify-center hover:bg-amber-600 transition-colors text-white">
                  <Instagram size={16} />
                </a>
                <a href="#" className="w-8 h-8 bg-slate-800 flex items-center justify-center hover:bg-amber-600 transition-colors text-white">
                  <Facebook size={16} />
                </a>
                <a href="#" className="w-8 h-8 bg-slate-800 flex items-center justify-center hover:bg-amber-600 transition-colors text-white">
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
            <p>&copy; 2024 Edgecraft Atelier. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}