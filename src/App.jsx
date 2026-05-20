import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Phone,
  Mail,
  Clock,
  MapPin,
  ChevronRight,
  ChevronLeft,
  Award,
  Sparkles,
  Layers,
  ShieldCheck,
  Grid,
  Send,
  ArrowRight,
  Check,
  Info
} from 'lucide-react';
import {
  businessDetails,
  heroSlides,
  categories,
  featuredProducts,
  galleryItems,
  valuePillars,
  wholesaleFeatures
} from './data/fashionData';
import './App.css';

// Map icon strings to Lucide components
const iconMap = {
  Award: Award,
  Sparkles: Sparkles,
  Layers: Layers,
  ShieldCheck: ShieldCheck,
  Grid: Grid,
  MapPin: MapPin
};

// Premium high-fidelity official WhatsApp brand SVG logo
const WhatsAppIcon = ({ className = "w-5 h-5", fill = "currentColor" }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className} 
    fill={fill} 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.012 2C6.485 2 2 6.485 2 12.012c0 1.764.46 3.48 1.332 5.004L2 22l5.148-1.348a10.02 10.02 0 004.864 1.272c5.527 0 10.012-4.485 10.012-10.012A10.012 10.012 0 0012.012 2zm0 1.84c4.513 0 8.172 3.66 8.172 8.172 0 4.513-3.66 8.172-8.172 8.172a8.132 8.132 0 01-4.148-1.127l-.298-.178-3.084.81.823-3.006-.195-.31a8.132 8.132 0 01-1.253-4.361c0-4.512 3.66-8.172 8.172-8.172zm-3.52 3.125a.86.86 0 00-.606.286c-.23.25-.873.856-.873 2.083 0 1.228.892 2.41 1.012 2.574.12.164 1.758 2.686 4.26 3.766.595.257 1.06.41 1.424.526.6.19 1.144.163 1.576.099.48-.072 1.479-.604 1.683-1.189.205-.584.205-1.087.144-1.189-.06-.103-.223-.164-.467-.286-.244-.122-1.442-.712-1.666-.793-.223-.082-.387-.122-.547.122-.162.245-.626.793-.767.956-.142.162-.284.184-.528.062-.244-.122-1.03-.38-1.96-1.21-.724-.647-1.213-1.446-1.355-1.69-.142-.244-.015-.376.107-.497.11-.11.244-.286.366-.43.122-.143.163-.244.244-.408.082-.164.04-.307-.02-.43-.06-.122-.547-1.319-.75-1.808-.197-.48-.396-.41-.547-.417a3.52 3.52 0 00-.317-.006z" />
  </svg>
);

function App() {
  // Navigation & Scroll states
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideInterval = useRef(null);

  // Collection & Filtering States
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Lightbox Modal State for Gallery
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Quick Inquiry Modal State for Products
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState(null);

  // Contact Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    category: 'designer-suits',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});

  // Quick Inquiry Form State inside modal
  const [quickFormData, setQuickFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [quickFormSubmitted, setQuickFormSubmitted] = useState(false);

  // Handle scroll effects (navbar styling & active section tracker)
  useEffect(() => {
    const handleScroll = () => {
      // Navbar opaque check
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = ['home', 'collection', 'wholesale', 'about', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hero carousel auto cycling
  const stopSlideTimer = useCallback(() => {
    if (slideInterval.current) {
      clearInterval(slideInterval.current);
    }
  }, []);

  const startSlideTimer = useCallback(() => {
    stopSlideTimer();
    slideInterval.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
  }, [stopSlideTimer]);

  useEffect(() => {
    startSlideTimer();
    return () => stopSlideTimer();
  }, [startSlideTimer, stopSlideTimer]);

  // Manage body scroll lock during Lightbox view to conform to React standard effects
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [lightboxOpen]);

  // Category click handler (scrolls to Featured Products & filters)
  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    const featuredSection = document.getElementById('featured-section');
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Form handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number';
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Client-side mock success submission
    setFormSubmitted(true);
    // Reset form after submission
    setTimeout(() => {
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: '',
        category: 'designer-suits',
        message: ''
      });
      setFormSubmitted(false);
    }, 8000);
  };

  // Quick Inquiry handlers
  const handleQuickInputChange = (e) => {
    const { name, value } = e.target;
    setQuickFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (!quickFormData.name.trim() || !quickFormData.phone.trim()) {
      alert('Please fill out your name and phone number.');
      return;
    }

    setQuickFormSubmitted(true);
    setTimeout(() => {
      setInquiryModalOpen(false);
      setQuickFormSubmitted(false);
      setQuickFormData({ name: '', phone: '', message: '' });
    }, 3000);
  };

  // Lightbox handlers
  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const prevLightboxItem = () => {
    setLightboxIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  const nextLightboxItem = () => {
    setLightboxIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  // WhatsApp click handler for products
  const handleWhatsAppInquiry = (productName, price) => {
    const text = `Hello New Top Selection, I am interested in inquiring about the *${productName}* (${price}) from your Featured Collection. Please provide more details. Thank you!`;
    const encodedText = encodeURIComponent(text);
    const url = `https://wa.me/${businessDetails.whatsappNumber}?text=${encodedText}`;
    window.open(url, '_blank');
  };

  // WhatsApp general float click
  const handleWhatsAppFloat = () => {
    const text = `Hello New Top Selection, I would like to inquire about your designer suits and premium fabrics collection.`;
    const encodedText = encodeURIComponent(text);
    const url = `https://wa.me/${businessDetails.whatsappNumber}?text=${encodedText}`;
    window.open(url, '_blank');
  };

  // Filtered featured products
  const filteredProducts = selectedCategory === 'all'
    ? featuredProducts
    : featuredProducts.filter(p => p.category === selectedCategory);

  return (
    <div className="relative min-h-screen bg-brand-cream text-zinc-800 font-montserrat">
      {/* 1. Header & Navigation */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-brand-black/95 backdrop-blur-md py-3 shadow-lg border-b border-brand-gold/15'
            : 'bg-gradient-to-b from-brand-black/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="h-14 w-14 sm:h-18 sm:w-18 shrink-0 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center rounded-full overflow-hidden bg-white">
              <img
                src="/favicon.png"
                alt="New Top Selection Logo"
                className="h-full w-full object-contain rounded-full"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="font-playfair text-xl sm:text-2xl font-bold tracking-widest text-gold-gradient">
                NEW TOP SELECTION
              </span>
              <span className="text-[9px] tracking-[0.25em] text-brand-cream uppercase font-poppins -mt-1 group-hover:text-brand-gold transition-colors duration-300">
                Designer Suits & Fabrics
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {['home', 'collection', 'wholesale', 'about', 'gallery', 'contact'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`relative font-poppins text-xs font-semibold tracking-widest uppercase transition-colors duration-300 py-2 hover:text-brand-gold ${
                  activeSection === item ? 'text-brand-gold' : 'text-brand-cream'
                }`}
              >
                {item}
                {activeSection === item && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-red-gradient text-brand-cream hover:text-white px-5 py-2.5 rounded-sm font-poppins text-xs font-bold uppercase tracking-widest border border-brand-red hover:border-brand-gold transition-all duration-500 shadow-md hover:shadow-brand-red/20"
            >
              Inquire Now
            </button>
          </nav>

          {/* Hamburger Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-brand-cream hover:text-brand-gold transition-colors duration-300"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-brand-black border-t border-brand-gold/10 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col items-center">
                {['home', 'collection', 'wholesale', 'about', 'gallery', 'contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`font-poppins text-sm font-medium tracking-widest uppercase transition-colors duration-300 py-1 hover:text-brand-gold ${
                      activeSection === item ? 'text-brand-gold' : 'text-brand-cream'
                    }`}
                  >
                    {item}
                  </a>
                ))}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    const contactSection = document.getElementById('contact');
                    if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full max-w-xs bg-red-gradient text-brand-cream px-6 py-3 rounded-sm font-poppins text-xs font-bold uppercase tracking-widest border border-brand-red hover:border-brand-gold transition-all duration-300"
                >
                  Quick Inquiry
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section id="home" className="relative h-screen bg-brand-black overflow-hidden select-none">
        {/* Background Slide Carousel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/75 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/40 z-10" />
            <img
              src={heroSlides[currentSlide].image}
              alt={heroSlides[currentSlide].title}
              style={{ objectPosition: heroSlides[currentSlide].position || 'center center' }}
              className="w-full h-full object-cover scale-105"
            />
          </motion.div>
        </AnimatePresence>

        {/* Carousel Content */}
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl text-left">
              {/* Gold Badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-brand-red/20 border border-brand-gold/30 rounded-full mb-6"
              >
                <Sparkles size={12} className="text-brand-gold animate-pulse" />
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-gold font-poppins">
                  Luxury Ethnic Fashion Store
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-brand-cream mb-6"
              >
                {heroSlides[currentSlide].title.split(" & ").map((part, idx) => (
                  <span key={idx} className="block">
                    {idx === 1 ? <span className="text-gold-gradient font-playfair italic">{part}</span> : part}
                  </span>
                ))}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="font-montserrat text-sm sm:text-base md:text-lg text-zinc-300 leading-relaxed mb-8 max-w-xl"
              >
                {heroSlides[currentSlide].subtitle}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                <a
                  href="#collection"
                  className="px-8 py-3.5 bg-red-gradient text-brand-cream hover:text-white rounded-sm font-poppins text-xs font-bold uppercase tracking-widest border border-brand-red hover:border-brand-gold transition-all duration-500 shadow-lg shadow-brand-red/10"
                >
                  {heroSlides[currentSlide].ctaPrimary}
                </a>
                <a
                  href="#contact"
                  className="px-8 py-3.5 bg-transparent text-brand-cream hover:text-brand-gold rounded-sm font-poppins text-xs font-bold uppercase tracking-widest border border-brand-gold/45 hover:border-brand-gold transition-all duration-300"
                >
                  {heroSlides[currentSlide].ctaSecondary}
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Carousel Indicators (Dots) */}
        <div className="absolute bottom-10 left-0 w-full z-20 flex justify-center items-center gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentSlide(index);
                startSlideTimer();
              }}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                currentSlide === index ? 'w-8 bg-brand-gold' : 'w-2 bg-brand-cream/30 hover:bg-brand-cream/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Animated Scroll Down Indicator */}
        <div className="absolute bottom-6 right-8 z-20 hidden sm:flex flex-col items-center gap-2 select-none">
          <span className="text-[10px] tracking-[0.3em] text-brand-cream/60 uppercase font-poppins rotate-90 translate-y-6 origin-right">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent mt-8"
          />
        </div>
      </section>

      {/* 3. About Section */}
      <section id="about" className="py-24 bg-brand-cream relative overflow-hidden">
        {/* Subtle Gold Background Accent Details */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-red/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Image Columns (Left / Front visual) */}
            <div className="lg:col-span-6 relative">
              <div className="relative z-10 overflow-hidden border border-brand-gold/25 p-2 bg-white shadow-xl rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=75&w=800&auto=format&fit=crop&fm=webp"
                  alt="New Top Selection Boutique Showroom"
                  className="w-full h-[400px] sm:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Accent Badge */}
              <div className="absolute -bottom-6 -right-6 z-20 bg-brand-black text-brand-cream border border-brand-gold/30 p-6 shadow-2xl max-w-[200px] hidden sm:block rounded-sm">
                <div className="flex flex-col items-center text-center">
                  <span className="font-playfair text-4xl font-bold text-brand-gold">Delhi</span>
                  <span className="text-[10px] tracking-[0.2em] font-poppins uppercase text-zinc-400 mt-2">
                    Lajpat Nagar Part-II
                  </span>
                </div>
              </div>

              {/* Decorative gold wireframe offset back panel */}
              <div className="absolute -top-6 -left-6 w-full h-full border border-brand-gold/15 -z-10 hidden sm:block" />
            </div>

            {/* Content Columns (Right text details) */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-bold font-poppins tracking-[0.3em] text-brand-red uppercase block">
                  A Legacy of Elegance
                </span>
                <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-black leading-tight">
                  About <span className="text-gold-gradient font-playfair italic">New Top Selection</span>
                </h2>
                <div className="w-20 h-[1.5px] bg-brand-gold mt-2" />
              </div>

              <div className="space-y-6 font-montserrat text-sm sm:text-base text-zinc-700 leading-relaxed text-justify">
                <p>
                  Established at the heart of Delhi's bustling fashion capital, 
                  <strong className="text-brand-black font-semibold"> New Top Selection </strong> 
                  has emerged as a premium name in luxury ethnic fashion. Situated at the lower ground floor in 
                  Lajpat Nagar Part-II, we specialize in high-end wholesale and retail designer suits, boutique 
                  catalogs, and luxury drapes.
                </p>
                <p>
                  Founded and guided by <strong className="text-brand-black">K.L. Khurana</strong> and actively managed by 
                  <strong className="text-brand-black"> Jitender Khurana</strong>, our house has built generations of deep-rooted trust. 
                  We specialize in bridge-sourcing fine Indian heritage textiles, delicate weavers' embroideries, 
                  and supplying designer materials to exclusive boutiques, boutique startup creators, and discerning shoppers across India.
                </p>
                <p>
                  Whether you are planning a magnificent wedding, replenishing your retail showroom inventory in bulk, 
                  or selecting a singular designer masterpiece for a private occasion, New Top Selection guarantees 
                  exceptional materials, unparalleled authenticity, and highly competitive wholesale pricing structures.
                </p>
              </div>

              {/* Owner Profile Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-200">
                {businessDetails.owners.map((owner, idx) => (
                  <div key={idx} className="flex flex-col bg-white p-4 border border-zinc-100 rounded-sm shadow-sm">
                    <span className="font-playfair text-lg font-bold text-brand-black">{owner.name}</span>
                    <span className="text-xs font-poppins tracking-wider text-brand-red uppercase font-semibold mt-1">
                      {owner.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="py-24 bg-brand-black text-brand-cream relative overflow-hidden">
        {/* Subtle background red accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold font-poppins tracking-[0.3em] text-brand-gold uppercase block animate-pulse">
              Our Value Pillars
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-cream">
              Why Choose <span className="text-gold-gradient font-playfair italic">New Top Selection</span>
            </h2>
            <div className="w-24 h-[1.5px] bg-brand-red mx-auto mt-2" />
            <p className="text-xs sm:text-sm font-poppins tracking-widest text-zinc-400 max-w-md mx-auto uppercase">
              Delhi's Trustworthy Hub for Premium Suits & Weaves
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {valuePillars.map((pillar, idx) => {
              const IconComponent = iconMap[pillar.icon] || Award;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -8, borderColor: 'rgba(197, 168, 128, 0.4)' }}
                  className="bg-brand-charcoal/40 p-8 border border-zinc-800 rounded-sm hover:bg-brand-charcoal/80 transition-all duration-300 group flex flex-col items-start text-left"
                >
                  <div className="p-3.5 bg-brand-red/10 border border-brand-red/20 group-hover:border-brand-gold/30 rounded-sm mb-6 transition-all duration-300">
                    <IconComponent size={24} className="text-brand-gold group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-brand-cream mb-3 group-hover:text-brand-gold transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-montserrat leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Collections Section */}
      <section id="collection" className="py-24 bg-brand-cream relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold font-poppins tracking-[0.3em] text-brand-red uppercase block">
              Boutique Curations
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-black">
              Explore Our <span className="text-gold-gradient font-playfair italic">Premium Collections</span>
            </h2>
            <div className="w-20 h-[1.5px] bg-brand-gold mx-auto mt-2" />
            <p className="text-sm font-montserrat text-zinc-600 max-w-lg mx-auto leading-relaxed">
              Explore beautiful designs sorted by category. Click any category to view our featured products and customize order inquiries.
            </p>
          </div>

          {/* Elegant Category Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {categories.map((category) => (
              <motion.div
                key={category.id}
                whileHover={{ y: -6 }}
                onClick={() => handleCategoryClick(category.id)}
                className="bg-white border border-zinc-200 rounded-sm overflow-hidden shadow-sm hover:shadow-lg hover:border-brand-gold/40 transition-all duration-300 cursor-pointer group"
              >
                {/* Visual Area */}
                <div className="relative h-64 overflow-hidden bg-brand-black">
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent opacity-80 z-10 transition-opacity duration-300 group-hover:opacity-90" />
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  {/* Category Title Overlay */}
                  <div className="absolute bottom-5 left-5 right-5 z-20">
                    <span className="text-[10px] tracking-[0.2em] font-poppins uppercase text-brand-gold font-bold mb-1 block">
                      Curated Tier
                    </span>
                    <h3 className="font-playfair text-xl font-bold text-brand-cream group-hover:text-brand-gold-light transition-colors duration-300">
                      {category.name}
                    </h3>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-5 text-left space-y-3">
                  <p className="text-xs sm:text-sm text-zinc-500 font-montserrat leading-relaxed min-h-[40px]">
                    {category.description}
                  </p>
                  <div className="flex items-center gap-2 font-poppins text-xs font-bold text-brand-red group-hover:text-brand-red-light tracking-widest uppercase transition-colors duration-300">
                    <span>View Collection</span>
                    <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Products Section */}
      <section id="featured-section" className="py-24 bg-white border-t border-b border-zinc-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-12">
            <div className="text-left space-y-2">
              <span className="text-xs font-bold font-poppins tracking-[0.3em] text-brand-red uppercase block">
                Featured Pieces
              </span>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-brand-black">
                Featured <span className="text-gold-gradient font-playfair italic">Designer Catalog</span>
              </h2>
              <div className="w-16 h-[1.5px] bg-brand-gold mt-1" />
            </div>

            {/* Category Filter Horizontal Scrollbar Tabs */}
            <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-none font-poppins max-w-full">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all duration-300 border ${
                  selectedCategory === 'all'
                    ? 'bg-brand-black text-brand-gold border-brand-black'
                    : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                }`}
              >
                All Catalog
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm whitespace-nowrap transition-all duration-300 border ${
                    selectedCategory === cat.id
                      ? 'bg-brand-black text-brand-gold border-brand-black'
                      : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="bg-brand-cream/35 border border-zinc-200 rounded-sm overflow-hidden flex flex-col justify-between group hover:border-brand-gold/45 hover:shadow-lg transition-all duration-300 text-left"
                >
                  {/* Photo area */}
                  <div className="relative h-80 overflow-hidden bg-brand-black">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10 bg-brand-black/85 backdrop-blur-sm border border-brand-gold/30 px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest text-brand-gold">
                      {product.price}
                    </div>
                  </div>

                  {/* Information area */}
                  <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="font-playfair text-xl font-bold text-brand-black line-clamp-1 group-hover:text-brand-red transition-colors duration-300">
                        {product.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 font-montserrat leading-relaxed line-clamp-3">
                        {product.description}
                      </p>

                      {/* Specifications Preview */}
                      <div className="pt-2">
                        <ul className="space-y-1 text-[11px] text-zinc-500 font-poppins">
                          {product.specifications.slice(0, 3).map((spec, i) => (
                            <li key={i} className="flex items-center gap-1.5">
                              <Check size={10} className="text-brand-gold" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Inquiry Actions CTA Row */}
                    <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-zinc-200/60 w-full font-poppins">
                      {/* WhatsApp Inquiry Button */}
                      <button
                        onClick={() => handleWhatsAppInquiry(product.name, product.price)}
                        className="flex-1 bg-[#25D366] hover:bg-[#1ebd54] text-white py-2.5 px-4 rounded-sm flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>WhatsApp Ask</span>
                      </button>

                      {/* Quick Form Modal Trigger */}
                      <button
                        onClick={() => {
                          setInquiryProduct(product);
                          setInquiryModalOpen(true);
                        }}
                        className="flex-1 bg-brand-black hover:bg-brand-accent text-brand-gold hover:text-brand-cream border border-brand-gold/30 hover:border-brand-cream py-2.5 px-4 rounded-sm flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider transition-all duration-300"
                      >
                        <Info size={14} />
                        <span>Quick Inquiry</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Fallback empty view */}
          {filteredProducts.length === 0 && (
            <div className="py-16 text-center text-zinc-500 font-montserrat">
              No products found in this category. Please check back later.
            </div>
          )}
        </div>
      </section>

      {/* 7. Wholesale Section */}
      <section id="wholesale" className="py-24 bg-brand-charcoal text-brand-cream relative overflow-hidden">
        {/* Subtle gold line accent */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/25 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/25 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Text description */}
            <div className="lg:col-span-7 text-left space-y-6">
              <span className="text-xs font-bold font-poppins tracking-[0.3em] text-brand-gold uppercase block">
                Partnership & Supply
              </span>
              <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-cream leading-tight">
                Premium Wholesale <span className="text-gold-gradient font-playfair italic">Supply Services</span>
              </h2>
              <div className="w-16 h-[1.5px] bg-brand-red" />
              
              <p className="font-montserrat text-sm sm:text-base text-zinc-300 leading-relaxed text-justify">
                At <strong className="text-brand-gold">New Top Selection</strong>, our core engine revolves around 
                robust wholesale distribution. We supply extensive catalogs of premium designer suits, semi-stitched ethnic ensembles, 
                and bulk running yards of luxury fabrics (Pure Silks, Brocades, Georgettes, Organzas) to designer houses, boutique startups, 
                and retail stores across India.
              </p>

              {/* Bullet Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {wholesaleFeatures.map((feat, idx) => (
                  <div key={idx} className="flex gap-3 text-left">
                    <div className="mt-1">
                      <div className="w-5 h-5 rounded-full bg-brand-red/20 border border-brand-red/35 flex items-center justify-center">
                        <Check size={10} className="text-brand-gold" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-playfair text-base font-bold text-brand-cream mb-1">
                        {feat.title}
                      </h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp direct wholesale inquiry button */}
              <div className="pt-6">
                <button
                  onClick={() => {
                    const text = "Hello New Top Selection, I am interested in inquiring about your wholesale catalog, pricing packages, and bulk designer suit bundles.";
                    const encodedText = encodeURIComponent(text);
                    window.open(`https://wa.me/${businessDetails.whatsappNumber}?text=${encodedText}`, '_blank');
                  }}
                  className="bg-red-gradient text-brand-cream hover:text-white px-8 py-3.5 rounded-sm font-poppins text-xs font-bold uppercase tracking-widest border border-brand-red hover:border-brand-gold transition-all duration-500 inline-flex items-center gap-3 shadow-lg shadow-brand-red/10"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Wholesale Inquiry</span>
                </button>
              </div>
            </div>

            {/* Collage Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative z-10 p-2 border border-brand-gold/20 bg-brand-black/90 shadow-2xl rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop"
                  alt="Wholesale Designer Fabrics Stocks"
                  className="w-full h-[350px] sm:h-[450px] object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Gold frame offset outline behind visual */}
              <div className="absolute -bottom-6 -left-6 w-full h-full border border-brand-gold/15 -z-10 hidden sm:block" />

              {/* Mini tag stats */}
              <div className="absolute top-8 -right-4 z-20 bg-brand-red text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest px-4 py-2 border border-brand-gold/30 shadow-lg rounded-sm font-poppins">
                Direct Mill Sourcing
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Gallery Section */}
      <section id="gallery" className="py-24 bg-brand-cream relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold font-poppins tracking-[0.3em] text-brand-red uppercase block">
              Visual Narrative
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-black">
              Our Boutique <span className="text-gold-gradient font-playfair italic">Visual Gallery</span>
            </h2>
            <div className="w-20 h-[1.5px] bg-brand-gold mx-auto mt-2" />
            <p className="text-xs sm:text-sm font-poppins tracking-widest text-zinc-500 uppercase">
              A Glimpse into Delhi's Premier Fabrics & Ethnic Catalog
            </p>
          </div>

          {/* Masonry Style Grid Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[250px]">
            {galleryItems.map((item, idx) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => openLightbox(idx)}
                className={`relative overflow-hidden group cursor-pointer border border-zinc-200 bg-brand-black rounded-sm ${item.cols}`}
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/25 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-300 z-10 flex flex-col justify-end p-5 text-left" />

                {/* Overlay Text content on hover */}
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-5 text-left opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-3 group-hover:translate-y-0">
                  <span className="text-[9px] font-bold tracking-[0.25em] font-poppins text-brand-gold uppercase mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-playfair text-base sm:text-lg font-bold text-brand-cream line-clamp-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1 text-[10px] text-zinc-400 font-poppins mt-2">
                    <span>Immersive View</span>
                    <ArrowRight size={10} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Contact Section */}
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
        {/* Subtle background blur accents */}
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold font-poppins tracking-[0.3em] text-brand-red uppercase block">
              Connect With Us
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-black">
              Visit Our <span className="text-gold-gradient font-playfair italic">Lajpat Nagar Showroom</span>
            </h2>
            <div className="w-20 h-[1.5px] bg-brand-gold mx-auto mt-2" />
            <p className="text-sm font-montserrat text-zinc-500 max-w-md mx-auto leading-relaxed">
              We look forward to serving your bridal retail purchases or setting up your commercial wholesale supplies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Contact Details (Left Column - 5 spans) */}
            <div className="lg:col-span-5 space-y-8 text-left">
              {/* Address details */}
              <div className="flex gap-4">
                <div className="p-3 bg-brand-cream border border-brand-gold/20 rounded-sm text-brand-red shrink-0 self-start">
                  <MapPin size={20} />
                </div>
                <div className="space-y-1.5 font-montserrat text-sm">
                  <h4 className="font-playfair text-lg font-bold text-brand-black">Our Showroom Address</h4>
                  <p className="text-zinc-600 leading-relaxed font-semibold">
                    {businessDetails.address.line1},
                    <br />
                    {businessDetails.address.line2},
                    <br />
                    {businessDetails.address.city} - {businessDetails.address.pincode}
                  </p>
                  <p className="text-xs text-zinc-400 font-poppins uppercase tracking-wider">
                    Lower Ground Floor Location
                  </p>
                </div>
              </div>

              {/* Phone Details */}
              <div className="flex gap-4">
                <div className="p-3 bg-brand-cream border border-brand-gold/20 rounded-sm text-brand-red shrink-0 self-start">
                  <Phone size={20} />
                </div>
                <div className="space-y-2 font-montserrat text-sm">
                  <h4 className="font-playfair text-lg font-bold text-brand-black">Direct Contacts</h4>
                  <div className="flex flex-col gap-1">
                    {businessDetails.phones.map((phone, idx) => (
                      <a
                        key={idx}
                        href={`tel:${phone.value.replace(/\s+/g, '')}`}
                        className="text-zinc-600 hover:text-brand-red hover:underline transition-colors duration-200 flex items-center gap-1.5"
                      >
                        <span className="font-medium text-zinc-700">{phone.label}:</span>
                        <span>{phone.number}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Email Timings details */}
              <div className="flex gap-4">
                <div className="p-3 bg-brand-cream border border-brand-gold/20 rounded-sm text-brand-red shrink-0 self-start">
                  <Clock size={20} />
                </div>
                <div className="space-y-1.5 font-montserrat text-sm">
                  <h4 className="font-playfair text-lg font-bold text-brand-black">Business Timings</h4>
                  <p className="text-zinc-700 font-semibold">{businessDetails.timings}</p>
                  <div className="flex items-center gap-1.5 text-zinc-500 pt-1">
                    <Mail size={14} className="text-brand-gold shrink-0" />
                    <a
                      href={`mailto:${businessDetails.email}`}
                      className="hover:text-brand-red hover:underline transition-colors duration-200 font-poppins text-xs"
                    >
                      {businessDetails.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Click-To-Call Hotlines Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <a
                  href={`tel:${businessDetails.phones[1].value.replace(/\s+/g, '')}`}
                  className="bg-brand-black hover:bg-brand-accent text-brand-gold hover:text-brand-cream border border-brand-gold/30 hover:border-brand-cream py-3 px-5 rounded-sm flex items-center justify-center gap-2 text-xs font-bold font-poppins uppercase tracking-wider transition-all duration-300"
                >
                  <Phone size={14} />
                  <span>Call Mobile</span>
                </a>
                <a
                  href={`tel:${businessDetails.phones[0].value.replace(/\s+/g, '')}`}
                  className="bg-brand-cream hover:bg-zinc-100 text-brand-red border border-brand-red/30 py-3 px-5 rounded-sm flex items-center justify-center gap-2 text-xs font-bold font-poppins uppercase tracking-wider transition-all duration-300 animate-pulse"
                >
                  <Phone size={14} />
                  <span>Call Landline</span>
                </a>
              </div>
            </div>

            {/* Inquiry Form (Right Column - 7 spans) */}
            <div className="lg:col-span-7 bg-brand-cream/40 p-8 border border-zinc-200 rounded-sm shadow-sm relative">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-6"
                  >
                    <div className="text-left mb-6">
                      <h4 className="font-playfair text-xl font-bold text-brand-black">Online Inquiry Form</h4>
                      <p className="text-xs text-zinc-500 font-poppins mt-1">
                        Fill in details below. Our managing staff will reply within 24 business hours.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-xs font-semibold font-poppins uppercase tracking-wider text-zinc-600 block">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full bg-white border ${
                            formErrors.name ? 'border-red-500' : 'border-zinc-300'
                          } px-4 py-2.5 rounded-sm focus:outline-none focus:border-brand-gold text-sm font-poppins`}
                          placeholder="Your Name"
                        />
                        {formErrors.name && (
                          <span className="text-[10px] text-red-500 font-poppins font-medium">{formErrors.name}</span>
                        )}
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label htmlFor="phone" className="text-xs font-semibold font-poppins uppercase tracking-wider text-zinc-600 block">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full bg-white border ${
                            formErrors.phone ? 'border-red-500' : 'border-zinc-300'
                          } px-4 py-2.5 rounded-sm focus:outline-none focus:border-brand-gold text-sm font-poppins`}
                          placeholder="e.g. +91 9818934070"
                        />
                        {formErrors.phone && (
                          <span className="text-[10px] text-red-500 font-poppins font-medium">{formErrors.phone}</span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-xs font-semibold font-poppins uppercase tracking-wider text-zinc-600 block">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full bg-white border ${
                            formErrors.email ? 'border-red-500' : 'border-zinc-300'
                          } px-4 py-2.5 rounded-sm focus:outline-none focus:border-brand-gold text-sm font-poppins`}
                          placeholder="name@gmail.com"
                        />
                        {formErrors.email && (
                          <span className="text-[10px] text-red-500 font-poppins font-medium">{formErrors.email}</span>
                        )}
                      </div>

                      {/* Category select */}
                      <div className="space-y-1.5">
                        <label htmlFor="category" className="text-xs font-semibold font-poppins uppercase tracking-wider text-zinc-600 block">
                          Product Interest Tier
                        </label>
                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-zinc-300 px-4 py-2.5 rounded-sm focus:outline-none focus:border-brand-gold text-sm font-poppins"
                        >
                          <option value="designer-suits">Designer Suits Catalog</option>
                          <option value="premium-fabrics">Premium Running Fabrics</option>
                          <option value="wedding-collection">Wedding Exclusive Collection</option>
                          <option value="party-wear">Semi-stitched Party Wear</option>
                          <option value="wholesale-collection">Wholesale Bulk supply</option>
                        </select>
                      </div>
                    </div>

                    {/* Subject input */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="subject" className="text-xs font-semibold font-poppins uppercase tracking-wider text-zinc-600 block">
                        Subject of Inquiry (Optional)
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-zinc-300 px-4 py-2.5 rounded-sm focus:outline-none focus:border-brand-gold text-sm font-poppins"
                        placeholder="e.g. Wedding bulk order query, Custom suit details"
                      />
                    </div>

                    {/* Message input */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="message" className="text-xs font-semibold font-poppins uppercase tracking-wider text-zinc-600 block">
                        Inquiry Message Details *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className={`w-full bg-white border ${
                          formErrors.message ? 'border-red-500' : 'border-zinc-300'
                        } px-4 py-2.5 rounded-sm focus:outline-none focus:border-brand-gold text-sm font-poppins resize-none`}
                        placeholder="Please write product specifications, catalogs or quantities you are looking for..."
                      />
                      {formErrors.message && (
                        <span className="text-[10px] text-red-500 font-poppins font-medium">{formErrors.message}</span>
                      )}
                    </div>

                    {/* Submit button */}
                    <button
                      type="submit"
                      className="w-full bg-red-gradient hover:bg-brand-red-light text-brand-cream hover:text-white py-3.5 px-6 rounded-sm font-poppins text-xs font-bold uppercase tracking-widest border border-brand-red hover:border-brand-gold transition-all duration-500 shadow-md shadow-brand-red/10 flex items-center justify-center gap-2"
                    >
                      <Send size={14} />
                      <span>Send Online Inquiry</span>
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 px-4 flex flex-col items-center justify-center space-y-6 text-center h-full min-h-[450px]"
                  >
                    <div className="w-16 h-16 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] rounded-full flex items-center justify-center animate-bounce">
                      <Check size={32} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-playfair text-2xl font-bold text-brand-black">Inquiry Submitted Successfully</h4>
                      <p className="text-sm font-montserrat text-zinc-600 max-w-md">
                        Thank you for contacting New Top Selection. A receipt of your submission has been logged. 
                        Owner <strong className="text-brand-black">Jitender Khurana</strong> or our boutique associates will reach back to you shortly.
                      </p>
                    </div>
                    {/* Fast backup action */}
                    <div className="pt-4 border-t border-zinc-200/80 w-full max-w-sm">
                      <p className="text-[10px] text-zinc-400 font-poppins uppercase tracking-wider mb-3">
                        Want instant replies? Connect via WhatsApp
                      </p>
                      <button
                        onClick={() => {
                          const text = `Hello New Top Selection, I just submitted an online form under the name *${formData.name}* regarding *${formData.category}*. Checking if you received it!`;
                          window.open(`https://wa.me/${businessDetails.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
                        }}
                        className="w-full bg-[#25D366] hover:bg-[#1ebd54] text-white py-3 px-5 rounded-sm font-poppins text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Instant WhatsApp Followup</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Google Maps Integration (Stylized gold frame, 100% width) */}
          <div className="mt-16 border border-brand-gold/25 p-2 bg-white shadow-md rounded-sm overflow-hidden relative group">
            <iframe
              src="https://maps.google.com/maps?q=E-14/A%20Lower%20Ground%20Floor%20Lajpat%20Nagar%20Part%20II%20New%20Delhi%20110024&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="New Top Selection Google Maps Location"
              className="grayscale contrast-[1.1] brightness-[0.98] group-hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>
      </section>

      {/* 10. Footer Section */}
      <footer className="bg-brand-black text-brand-cream pt-16 pb-8 border-t border-brand-gold/15 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 text-left mb-12">
            {/* Branding Details column (Spans 4) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 flex items-center justify-center rounded-full overflow-hidden bg-white">
                  <img
                    src="/favicon.png"
                    alt="New Top Selection Logo"
                    className="h-full w-full object-contain rounded-full"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <span className="font-playfair text-xl font-bold tracking-widest text-gold-gradient block">
                  NEW TOP SELECTION
                </span>
              </div>
              <p className="font-montserrat text-xs text-zinc-400 leading-relaxed max-w-sm">
                Delhi's boutique landmark in Lajpat Nagar Part-II. Specializing in retail designer suits, 
                heritage Banarasi weaves, party ensembles, and custom boutique fabric packages for bulk suppliers nationwide.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <span className="text-[10px] tracking-[0.2em] font-poppins uppercase text-brand-gold">Owners:</span>
                <span className="font-poppins text-xs font-semibold text-zinc-300">K.L. Khurana & J. Khurana</span>
              </div>
            </div>

            {/* Quick Links Column (Spans 3) */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-playfair text-base font-bold text-brand-gold tracking-wider uppercase border-b border-zinc-800 pb-2">
                Quick Navigation
              </h4>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 font-poppins text-xs text-zinc-400">
                {['home', 'collection', 'wholesale', 'about', 'gallery', 'contact'].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item}`}
                      className="hover:text-brand-gold transition-colors duration-200 flex items-center gap-1 uppercase tracking-wider"
                    >
                      <ChevronRight size={10} className="text-brand-gold/50" />
                      <span>{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Address & Timings Column (Spans 5) */}
            <div className="lg:col-span-5 space-y-4">
              <h4 className="font-playfair text-base font-bold text-brand-gold tracking-wider uppercase border-b border-zinc-800 pb-2">
                Store Locations & Contacts
              </h4>
              <div className="font-montserrat text-xs text-zinc-400 space-y-3">
                <p className="flex items-start gap-2.5 leading-relaxed">
                  <MapPin size={15} className="text-brand-gold shrink-0 mt-0.5" />
                  <span>
                    E-14/A, Lower Ground Floor, Lajpat Nagar Part-II, New Delhi - 110024
                  </span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <p className="flex items-center gap-2">
                    <Phone size={13} className="text-brand-gold" />
                    <span>011-41552170 (Landline)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <WhatsAppIcon className="w-3.5 h-3.5" fill="#25D366" />
                    <span>+91 9818934070 (Mobile)</span>
                  </p>
                </div>
                <p className="flex items-center gap-2.5 pt-1">
                  <Clock size={14} className="text-brand-gold shrink-0" />
                  <span className="font-semibold text-zinc-300">{businessDetails.timings}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom copyright rules */}
          <div className="pt-8 border-t border-zinc-900 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-zinc-500 font-poppins">
            <p className="uppercase tracking-wider">
              &copy; {new Date().getFullYear()} New Top Selection. All Rights Reserved.
            </p>
            <p className="uppercase tracking-widest text-brand-gold flex items-center gap-1.5">
              <span>Crafted for Luxury Suits & Fabrics</span>
              <span className="text-brand-red font-bold">•</span>
              <span>Delhi Boutique House</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Persistent WhatsApp Floating Button (Bottom Right) */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleWhatsAppFloat}
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl border border-white/20 flex items-center justify-center hover:bg-[#1ebd54] transition-colors duration-300"
        aria-label="Direct Chat on WhatsApp"
      >
        <WhatsAppIcon className="w-7 h-7 animate-pulse" />
      </motion.button>

      {/* Persistent Call Floating Button (Bottom Left on Mobile viewports) */}
      <div className="fixed bottom-6 left-6 z-40 sm:hidden">
        <a
          href={`tel:${businessDetails.phones[1].value.replace(/\s+/g, '')}`}
          className="bg-brand-red text-brand-cream p-4 rounded-full shadow-2xl border border-white/20 flex items-center justify-center hover:bg-brand-red-light transition-colors duration-300"
          aria-label="Direct phone call dialer"
        >
          <Phone size={24} />
        </a>
      </div>

      {/* Dynamic Lightbox Modal overlay */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/98 flex flex-col justify-between p-4"
          >
            {/* Header controls inside lightbox */}
            <div className="flex justify-between items-center py-2 px-4 max-w-7xl mx-auto w-full">
              <div className="text-left">
                <span className="text-[10px] font-bold font-poppins uppercase tracking-widest text-brand-gold">
                  {galleryItems[lightboxIndex].category}
                </span>
                <h4 className="font-playfair text-base sm:text-lg font-bold text-brand-cream line-clamp-1">
                  {galleryItems[lightboxIndex].title}
                </h4>
              </div>
              <button
                onClick={closeLightbox}
                className="p-3 bg-zinc-900 border border-zinc-800 text-brand-cream hover:text-brand-gold rounded-full transition-colors duration-300"
                aria-label="Close Lightbox Viewer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Immersive Center image area */}
            <div className="relative flex-grow flex items-center justify-center max-w-6xl mx-auto w-full my-4 group">
              {/* Previous arrow selector */}
              <button
                onClick={prevLightboxItem}
                className="absolute left-4 z-10 p-3 bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 text-brand-cream hover:text-brand-gold rounded-full transition-all duration-300 cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Central Img component */}
              <motion.img
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={galleryItems[lightboxIndex].image}
                alt={galleryItems[lightboxIndex].title}
                className="max-w-full max-h-[70vh] sm:max-h-[78vh] object-contain border border-zinc-800/80 shadow-2xl rounded-sm"
              />

              {/* Next arrow selector */}
              <button
                onClick={nextLightboxItem}
                className="absolute right-4 z-10 p-3 bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 text-brand-cream hover:text-brand-gold rounded-full transition-all duration-300 cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Footer thumbnails navigation selector inside lightbox */}
            <div className="py-4 overflow-x-auto max-w-4xl mx-auto w-full flex justify-center items-center gap-2 scrollbar-none pb-6">
              {galleryItems.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setLightboxIndex(i)}
                  className={`w-14 h-14 sm:w-16 sm:h-16 border rounded-sm overflow-hidden shrink-0 transition-all duration-300 ${
                    lightboxIndex === i ? 'border-brand-gold opacity-100 scale-105 shadow-md' : 'border-zinc-800 opacity-40 hover:opacity-75'
                  }`}
                >
                  <img src={img.image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Quick Inquiry Modal for Products */}
      <AnimatePresence>
        {inquiryModalOpen && inquiryProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white border border-brand-gold/30 rounded-sm shadow-2xl max-w-lg w-full overflow-hidden text-left"
            >
              {/* Modal header details */}
              <div className="bg-brand-black p-5 flex justify-between items-center text-brand-cream border-b border-brand-gold/15">
                <div>
                  <span className="text-[9px] font-bold font-poppins uppercase tracking-widest text-brand-gold block">
                    Product Inquiry Form
                  </span>
                  <h4 className="font-playfair text-lg font-bold text-brand-cream line-clamp-1">
                    {inquiryProduct.name}
                  </h4>
                </div>
                <button
                  onClick={() => setInquiryModalOpen(false)}
                  className="p-2 text-zinc-400 hover:text-brand-cream transition-colors duration-200"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal body contents */}
              <div className="p-6">
                {!quickFormSubmitted ? (
                  <form onSubmit={handleQuickSubmit} className="space-y-4">
                    {/* Small product card snapshot inside form */}
                    <div className="flex gap-4 p-3 bg-brand-cream/50 border border-zinc-200 rounded-sm items-center">
                      <img
                        src={inquiryProduct.image}
                        alt=""
                        className="w-14 h-14 object-cover rounded-sm border border-zinc-300"
                      />
                      <div>
                        <h5 className="font-playfair text-sm font-bold text-brand-black line-clamp-1">
                          {inquiryProduct.name}
                        </h5>
                        <span className="text-[10px] font-bold font-poppins text-brand-red uppercase">
                          {inquiryProduct.price}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 font-poppins text-left">
                      {/* Name input */}
                      <div className="space-y-1">
                        <label htmlFor="quick-name" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          id="quick-name"
                          name="name"
                          required
                          value={quickFormData.name}
                          onChange={handleQuickInputChange}
                          className="w-full bg-zinc-50 border border-zinc-300 px-3 py-2 rounded-sm focus:outline-none focus:border-brand-gold text-sm"
                          placeholder="Full Name"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1">
                        <label htmlFor="quick-phone" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          id="quick-phone"
                          name="phone"
                          required
                          value={quickFormData.phone}
                          onChange={handleQuickInputChange}
                          className="w-full bg-zinc-50 border border-zinc-300 px-3 py-2 rounded-sm focus:outline-none focus:border-brand-gold text-sm"
                          placeholder="e.g. +91 9818934070"
                        />
                      </div>

                      {/* Custom note to business */}
                      <div className="space-y-1">
                        <label htmlFor="quick-message" className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                          Inquiry Note / Custom Measurements (Optional)
                        </label>
                        <textarea
                          id="quick-message"
                          name="message"
                          rows={3}
                          value={quickFormData.message}
                          onChange={handleQuickInputChange}
                          className="w-full bg-zinc-50 border border-zinc-300 px-3 py-2 rounded-sm focus:outline-none focus:border-brand-gold text-sm resize-none"
                          placeholder="e.g. Inquiring about single piece price, fabric length, custom sizing..."
                        />
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-3 pt-3 border-t border-zinc-100 font-poppins">
                      <button
                        type="button"
                        onClick={() => setInquiryModalOpen(false)}
                        className="flex-1 border border-zinc-300 hover:bg-zinc-50 text-zinc-600 text-xs font-bold uppercase py-3 rounded-sm transition-colors duration-200"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-red-gradient text-white text-xs font-bold uppercase py-3 rounded-sm hover:opacity-95 transition-opacity duration-200 flex items-center justify-center gap-1.5"
                      >
                        <Send size={12} />
                        <span>Send Inquiry</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="py-8 px-4 flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="w-12 h-12 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] rounded-full flex items-center justify-center animate-bounce">
                      <Check size={22} />
                    </div>
                    <div>
                      <h4 className="font-playfair text-lg font-bold text-brand-black">Inquiry Submitted!</h4>
                      <p className="text-xs font-montserrat text-zinc-500 max-w-xs mt-1">
                        Your inquiry regarding <strong>{inquiryProduct.name}</strong> was submitted successfully. Our boutique staff will contact you shortly!
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
