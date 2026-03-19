import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, Zap, Shield, Globe, Cpu, ArrowRight, Mail, MapPin, Phone, Linkedin, Award, Factory, GraduationCap, TrendingUp, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PolicyModal } from './components/PolicyModal';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { ContactForm } from './components/ContactForm';

const navLinks = [
  { name: 'HOME', href: '#home' },
  { name: 'THE PROMISE', href: '#promise' },
  { name: 'CAPABILITIES', href: '#capabilities' },
  { name: 'INNOVATION', href: '#innovation' },
  { name: 'LEADERSHIP', href: '#leadership' },
  { name: 'CONTACT', href: '#contact' },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'terms' | null>(null);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);
  const [adminToken, setAdminToken] = useState<string>(() => localStorage.getItem('admin_token') || '');
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleAdminLogin = (token: string) => {
    setAdminToken(token);
    setAdminLoginOpen(false);
    setAdminDashboardOpen(true);
  };

  const handleAdminLogout = () => {
    setAdminToken('');
    setAdminDashboardOpen(false);
  };

  const openAdmin = () => {
    if (adminToken) {
      setAdminDashboardOpen(true);
    } else {
      setAdminLoginOpen(true);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playVideo = () => {
      video.play().catch(() => {});
    };
    if (video.readyState >= 2) {
      playVideo();
    } else {
      video.addEventListener('loadeddata', playVideo, { once: true });
    }
    return () => {
      video.removeEventListener('loadeddata', playVideo);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-zinc-950/95 backdrop-blur-md transform-gpu border-b border-zinc-800 py-4 shadow-md' : 'bg-transparent py-6'
        }`}
      >
        <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-4 group justify-start">
            <img 
              src="/fulcrum-logo-white.png" 
              alt="Fulcrum Mobility Logo" 
              className="h-16 sm:h-18 md:h-24 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold tracking-widest uppercase transition-colors hover:text-brand-500 ${
                  link.name === 'CONTACT' 
                    ? 'border border-zinc-500/50 hover:border-brand-500 px-6 py-2.5 rounded-sm' 
                    : ''
                } ${isScrolled ? 'text-zinc-300' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`lg:hidden p-2 text-white`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white dark:bg-zinc-900 pt-24 px-6"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-display font-medium text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-4"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-zinc-950 pt-24">
          <div className="absolute inset-0 z-0">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              poster="https://storage.googleapis.com/fulcrum_mobility_website/Homepage%20Vision.png"
              className="w-full h-full object-cover opacity-70"
            >
              <source src="https://storage.googleapis.com/fulcrum_mobility_website/V1%20Hero%20Video.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/22 via-zinc-950/47 to-zinc-950"></div>
          </div>

          <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20 relative z-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="pr-0 lg:pr-8"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.1] font-display font-bold mb-4 md:mb-6 text-white tracking-tight max-w-4xl">
                Accelerating World's <span className="text-brand-500">Electric Transition</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-zinc-300 mb-8 md:mb-10 max-w-2xl leading-relaxed font-light">
                Premium electric mobility engineered for everyday riders.
              </p>
              
              <div className="w-16 h-1 bg-brand-500 mb-10"></div>

              <div className="flex flex-wrap gap-4">
                <a href="#innovation" className="px-8 py-4 bg-white text-zinc-950 font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-zinc-200 transition-colors flex items-center gap-2 group">
                  EXPLORE THE TECH
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#contact" className="px-8 py-4 bg-transparent border border-zinc-500 text-white font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-zinc-800 transition-colors">
                  GET IN TOUCH
                </a>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative mt-12 md:mt-0 hidden lg:block"
            >
              <div className="aspect-square rounded-full border border-zinc-800 absolute inset-0 animate-[spin_60s_linear_infinite]"></div>
              <div className="aspect-square rounded-full border border-zinc-800 absolute inset-8 animate-[spin_40s_linear_infinite_reverse]"></div>
              <div className="relative z-10 bg-zinc-900/80 backdrop-blur-xl transform-gpu border border-zinc-700/50 p-8 rounded-3xl shadow-2xl">
                <h3 className="font-display text-2xl font-medium mb-4 text-white">A Defining Moment</h3>
                <p className="text-zinc-300 mb-6 text-base leading-relaxed">
                  As the world moves toward net-zero by 2050, with transport decarbonisation at its core, the shift to electric mobility across all vehicle categories is accelerating. This isn't merely regulatory compliance—it represents a fundamental shift in how we move, work, and live in increasingly congested urban environments.
                </p>
                <ul className="space-y-3">
                  {['Technical excellence with commercial pragmatism', 'British engineering heritage', 'Advanced technology with accessible pricing'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-base text-zinc-200">
                      <ChevronRight size={16} className="text-brand-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mobile "A Defining Moment" Section */}
        <section className="py-16 bg-zinc-950 block lg:hidden relative overflow-hidden">
          <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-full border border-zinc-800 absolute -inset-12 animate-[spin_60s_linear_infinite] opacity-50"></div>
              <div className="aspect-square rounded-full border border-zinc-800 absolute -inset-4 animate-[spin_40s_linear_infinite_reverse] opacity-50"></div>
              <div className="relative z-10 bg-zinc-900/80 backdrop-blur-xl transform-gpu border border-zinc-700/50 p-8 rounded-3xl shadow-2xl">
                <h3 className="font-display text-2xl font-medium mb-4 text-white">A Defining Moment</h3>
                <p className="text-zinc-300 mb-6 text-base leading-relaxed">
                  As the world moves toward net-zero by 2050, with transport decarbonisation at its core, the shift to electric mobility across all vehicle categories is accelerating. This isn't merely regulatory compliance—it represents a fundamental shift in how we move, work, and live in increasingly congested urban environments.
                </p>
                <ul className="space-y-3">
                  {['Technical excellence with commercial pragmatism', 'British engineering heritage', 'Advanced technology with accessible pricing'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-base text-zinc-200">
                      <ChevronRight size={16} className="text-brand-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section id="capabilities" className="py-24 bg-zinc-50 dark:bg-zinc-900 overflow-hidden">
          <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20 mb-12">
            <h2 className="text-brand-500 font-medium tracking-widest uppercase text-sm mb-3">Capabilities</h2>
            <h3 className="text-4xl md:text-5xl font-display font-semibold text-zinc-900 dark:text-white mb-6">Precision at Every Stage</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl leading-relaxed">
              Our operations are built upon three integrated pillars, each employing rigorous, stage-gated frameworks that ensure every concept is commercially viable, technically robust, and regulatory compliant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20 pb-12 pt-4">
            {[
              {
                title: 'Advanced R&D & OEM Manufacturing',
                subtitle: 'From Concept to Certification',
                points: [
                  { name: 'Market Intelligence', desc: 'Comprehensive market research and robust business cases ensuring commercial viability.' },
                  { name: 'Engineering Excellence', desc: 'Advanced simulation (CAE, FEA, CFD) and cutting-edge battery systems with thermal management.' },
                  { name: 'Smart Integration', desc: 'ECU systems, IoT connectivity, mobile interfaces, and rapid prototyping.' },
                  { name: 'Validation & Sustainability', desc: 'Rigorous testing for UK/EU approval and embedded circular economy principles.' }
                ]
              },
              {
                title: 'Multi-Brand Dealership Networks',
                subtitle: 'Connecting Innovation to Infrastructure',
                points: [
                  { name: 'Digital-First Retail', desc: 'Omnichannel platforms connecting online research with physical showroom experiences.' },
                  { name: 'Multi-Brand Showrooms', desc: 'Comprehensive choice across electric, ICE, and smart platforms without brand bias.' },
                  { name: 'Fleet & B2B Solutions', desc: 'Tailored packages for logistics, delivery, and ride-sharing, including leasing models.' },
                  { name: 'Integrated After-Sales', desc: 'Routine maintenance, warranty management, and battery health monitoring.' }
                ]
              },
              {
                title: 'Strategic Consulting Services',
                subtitle: 'Advisory for the Mobility Transition',
                points: [
                  { name: 'Product Development Advisory', desc: 'Design validation, engineering feasibility, and go-to-market strategy.' },
                  { name: 'Manufacturing Optimisation', desc: 'Plant setup, supply chain design, and cost efficiency programmes.' },
                  { name: 'Sales & Distribution Strategy', desc: 'Dealership frameworks and digital-first distribution models.' },
                  { name: 'Regulatory & Policy Alignment', desc: 'UK, EU and Other global markets compliance requirements, subsidies, and certification.' }
                ]
              }
            ].map((pillar, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "200px" }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="w-full bg-white dark:bg-zinc-950 p-8 md:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl hover:border-brand-500/50 transition-all duration-500 group relative overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-full blur-3xl transform-gpu -mr-10 -mt-10 group-hover:bg-brand-500/10 transition-colors duration-500"></div>
                
                <h4 className="text-3xl font-display font-bold text-zinc-900 dark:text-white mb-3 relative z-10 leading-tight">{pillar.title}</h4>
                <p className="text-md font-medium text-brand-600 dark:text-brand-400 mb-8 relative z-10">{pillar.subtitle}</p>
                
                <div className="space-y-6 relative z-10 flex-grow">
                  {pillar.points.map((point, j) => (
                    <div key={j} className="group/point">
                      <h5 className="text-base font-semibold text-zinc-900 dark:text-zinc-200 mb-1 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-500 opacity-50 group-hover/point:opacity-100 transition-opacity"></div>
                        {point.name}
                      </h5>
                      <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed pl-3.5 border-l border-zinc-100 dark:border-zinc-800 group-hover/point:border-brand-500/30 transition-colors">
                        {point.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
            
            {/* Spacer for end alignment */}
            <div className="hidden md:block shrink-0 w-6 2xl:w-[calc((100vw-100rem)/2)]"></div>
          </div>
        </section>

        {/* Leadership Section */}
        <section id="leadership" className="py-24 bg-zinc-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
          </div>
          <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-brand-500 font-medium tracking-widest uppercase text-sm mb-3">Leadership</h2>
              <h3 className="text-4xl md:text-5xl font-display font-semibold mb-6">Visionary Founders Steering the Transformation</h3>
            </div>

            <div className="flex flex-col md:flex-row justify-center gap-12 lg:gap-24 mb-20">
              {/* Ashish */}
              <div className="group w-full max-w-[22rem] md:max-w-[24rem] mx-auto flex flex-col">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-8 border border-zinc-800 shrink-0">
                  <img src="https://storage.googleapis.com/fulcrum_mobility_website/Ashish-Photo.png" alt="Ashish Joshi" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80"></div>
                  <div className="absolute bottom-0 left-0 p-8">
                    <h4 className="text-3xl font-display font-semibold mb-2">Ashish Joshi</h4>
                    <p className="text-brand-400 font-medium tracking-wide uppercase text-sm">Founder & Director</p>
                  </div>
                </div>
                <div className="px-2 flex flex-col flex-grow">
                  <p className="text-brand-400 font-medium tracking-wide uppercase text-sm mb-3">Global Mobility & Enterprise Growth Leader</p>
                  <div className="flex flex-wrap gap-2 md:max-w-xs">
                    <span className="px-3 py-1.5 bg-zinc-900/50 border border-zinc-800 rounded-full text-xs text-zinc-400 font-medium">MBA, London Business School</span>
                    <span className="px-3 py-1.5 bg-zinc-900/50 border border-zinc-800 rounded-full text-xs text-zinc-400 font-medium">B.E. Electrical Engineering</span>
                    <span className="px-3 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full text-xs text-brand-400 font-medium flex items-center gap-1.5">
                      <Award size={12} />
                      Strategic Leadership
                    </span>
                  </div>
                </div>
              </div>

              {/* Imran */}
              <div className="group w-full max-w-[22rem] md:max-w-[24rem] mx-auto flex flex-col">
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-8 border border-zinc-800 shrink-0">
                  <img src="https://storage.googleapis.com/fulcrum_mobility_website/Imran-Photo.png" alt="Imran Mulla" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80"></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <div className="flex justify-between items-end">
                      <div>
                        <h4 className="text-3xl font-display font-semibold mb-2">Imran Mulla</h4>
                        <p className="text-brand-400 font-medium tracking-wide uppercase text-sm">Founder & Director</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-2 flex flex-col flex-grow">
                  <p className="text-brand-400 font-medium tracking-wide uppercase text-sm mb-3">Global Mobility & Enterprise Leader</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1.5 bg-zinc-900/50 border border-zinc-800 rounded-full text-xs text-zinc-400 font-medium">MS Automotive Engineering, University of Leeds</span>
                    <span className="px-3 py-1.5 bg-zinc-900/50 border border-zinc-800 rounded-full text-xs text-zinc-400 font-medium">B.E. Mechanical Engineering</span>
                    <span className="px-3 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full text-xs text-brand-400 font-medium flex items-center gap-1.5">
                      <Award size={12} />
                      4 International Patents
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Common Vision Text */}
            <div className="mt-24 mb-32 w-full">
              <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                <p className="text-zinc-300 leading-relaxed">
                  Ashish and Imran bring 60+ years of combined leadership in reviving heritage brands and scaling global mobility businesses. Their shared technical expertise in AI-integrated vehicle systems fuels future-ready platform industrialisation. With combined strengths in product strategy, product engineering, strategic go-to-market execution, and rigorous Customer Acquisition Cost (CAC) optimisation tailored to the UK and EU markets, they empower Fulcrum Mobility to deliver scalable, commercially viable electric two-wheelers that balance advanced technology with accessible pricing.
                </p>
              </div>
            </div>

            {/* Successful Projects Delivered Globally */}
            <div className="mb-16 relative group">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-500/20 via-brand-400/20 to-brand-500/20 rounded-[2.5rem] blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 transform-gpu"></div>
              
              <div className="relative bg-zinc-950/90 border border-brand-500/50 rounded-[2rem] p-8 md:p-12 backdrop-blur-xl transform-gpu shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                <div className="flex flex-col items-center text-center mb-12">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-500/10 border border-brand-500/20 rounded-full text-brand-400 text-xs font-bold tracking-widest uppercase mb-4">
                    <Award size={14} />
                    Proven Track Record
                  </div>
                  <h3 className="text-3xl md:text-4xl font-display font-semibold text-white">
                    Successful Projects <span className="text-brand-500">Delivered Globally</span>
                  </h3>
                </div>

                <div className="mb-12 pb-12 border-b border-zinc-800/50">
                  <div className="flex flex-wrap justify-center items-center gap-4 text-sm md:text-base font-medium text-zinc-400">
                    <span>PLANNING</span>
                    <span className="text-brand-500/40">|</span>
                    <span>DESIGN DEVELOPMENT</span>
                    <span className="text-brand-500/40">|</span>
                    <span>ENGINEERING</span>
                    <span className="text-brand-500/40">|</span>
                    <span>INDUSTRIALIZATION</span>
                    <span className="text-brand-500/40">|</span>
                    <span>LAUNCH</span>
                    <span className="text-brand-500/40">|</span>
                    <span>DISTRIBUTION</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {/* UK Market Column */}
                  <div>
                    <div className="text-center mb-8">
                      <h4 className="text-2xl font-display font-semibold text-white pb-3 inline-block border-b-2 border-brand-500">UK Market</h4>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      {[
                        'APC16 - HV, Performance Heritage EV Motorcycle',
                        '652CC Single Cylinder Heritage Motorcycle',
                        '334CC Single Cylinder Modern Classic Motorcycle',
                        '652 CC Single Cylinder Scrambler Motorcycle'
                      ].map((project, i) => (
                        <div key={i} className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 hover:border-brand-500/50 transition-colors flex items-start gap-3">
                          <CheckCircle size={20} className="text-brand-500 flex-shrink-0 mt-1" />
                          <h5 className="text-base font-display font-medium text-white">{project}</h5>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Global Market Column */}
                  <div>
                    <div className="text-center mb-8">
                      <h4 className="text-2xl font-display font-semibold text-white pb-3 inline-block border-b-2 border-brand-500">Global Market</h4>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      {[
                        '1500+ Distribution setup & Strategic tie-ups with global OEMs towards technology sharing',
                        'Strategic tie-ups with global universities – UK, Austria, Dubai, India & KSA',
                        '100+ Vehicle platforms delivered – EV, ICE, 2,3,4 wheelers & Global supply chain partnerships',
                        'Strategic tie-ups with consulting/design houses & Compliance expertise – UK, EU, India, GCC, America, SEA'
                      ].map((item, i) => (
                        <div key={i} className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 hover:border-brand-500/50 transition-colors flex items-start gap-3">
                          <CheckCircle size={20} className="text-brand-500 flex-shrink-0 mt-1" />
                          <h5 className="text-base font-display font-medium text-white">{item}</h5>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Common Experience Banner */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 md:p-12 text-center backdrop-blur-sm transform-gpu">
              <p className="text-sm font-medium tracking-widest uppercase text-zinc-500 mb-6">Collective Brand Experience</p>
              <div className="flex flex-wrap justify-center items-center gap-x-4 md:gap-x-8 gap-y-4 text-xl md:text-2xl font-display font-medium text-zinc-300 mb-12">
                <div className="flex items-center gap-4 md:gap-8"><span>BSA</span><span className="text-zinc-700">•</span></div>
                <div className="flex items-center gap-4 md:gap-8"><span>JAWA</span><span className="text-zinc-700">•</span></div>
                <div className="flex items-center gap-4 md:gap-8"><span>YEZDI</span><span className="text-zinc-700">•</span></div>
                <div className="flex items-center gap-4 md:gap-8"><span>ROYAL ENFIELD</span><span className="text-zinc-700">•</span></div>
                <div className="flex items-center gap-4 md:gap-8"><span>TRIUMPH</span><span className="text-zinc-700">•</span></div>
                <div className="flex items-center gap-4 md:gap-8"><span>KTM</span><span className="text-zinc-700">•</span></div>
                <div><span>BAJAJ</span></div>
              </div>
              
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent mx-auto mb-12"></div>
              
              <p className="text-sm font-medium tracking-widest uppercase text-zinc-500 mb-6">Global Experience Across</p>
              <div className="flex flex-wrap justify-center items-center gap-x-3 md:gap-x-6 gap-y-3 text-sm md:text-base text-zinc-400 font-medium">
                <div className="flex items-center gap-3 md:gap-6"><span>USA</span><span className="text-brand-500">•</span></div>
                <div className="flex items-center gap-3 md:gap-6"><span>UK</span><span className="text-brand-500">•</span></div>
                <div className="flex items-center gap-3 md:gap-6"><span>EU</span><span className="text-brand-500">•</span></div>
                <div className="flex items-center gap-3 md:gap-6"><span>East Europe</span><span className="text-brand-500">•</span></div>
                <div className="flex items-center gap-3 md:gap-6"><span>MENA</span><span className="text-brand-500">•</span></div>
                <div className="flex items-center gap-3 md:gap-6"><span>SA</span><span className="text-brand-500">•</span></div>
                <div className="flex items-center gap-3 md:gap-6"><span>ANZ</span><span className="text-brand-500">•</span></div>
                <div className="flex items-center gap-3 md:gap-6"><span>ASEAN</span><span className="text-brand-500">•</span></div>
                <div className="flex items-center gap-3 md:gap-6"><span>Japan</span><span className="text-brand-500">•</span></div>
                <div><span>Korea</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* Partnerships Section */}
        <section id="partnerships" className="py-24 bg-zinc-950 text-white relative overflow-hidden border-t border-zinc-900">
          <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(242,125,38,0.15)_0,transparent_50%)]"></div>
          </div>
          <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-brand-500 font-medium tracking-widest uppercase text-sm mb-3">Ecosystem</h2>
              <h3 className="text-4xl md:text-5xl font-display font-semibold mb-6">Global Partnerships</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center relative z-10">
              {/* Left Column (Items 1-3) */}
              <div className="flex flex-col gap-6 lg:gap-10 order-1 lg:order-1">
                {/* Item 1 */}
                <div className="flex flex-col lg:items-end lg:text-right bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800/50 hover:border-brand-500/30 transition-colors group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-full blur-2xl transform-gpu -mr-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100"></div>
                  <div className="flex items-center gap-4 mb-3 lg:flex-row-reverse">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-brand-500 shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <Factory size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-brand-500 mb-1">Sister Concern</p>
                      <h4 className="text-xl font-display font-semibold text-white">Yerth Motors</h4>
                    </div>
                  </div>
                  <p className="text-zinc-400 text-base leading-relaxed">Indian OEM specialised in R&D, Manufacturing, Distribution and Marketing.</p>
                </div>
                {/* Item 2 */}
                <div className="flex flex-col lg:items-end lg:text-right bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800/50 hover:border-brand-500/30 transition-colors group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-full blur-2xl transform-gpu -mr-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100"></div>
                  <div className="flex items-center gap-4 mb-3 lg:flex-row-reverse">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-brand-500 shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-brand-500 mb-1">Academic Partners</p>
                      <h4 className="text-xl font-display font-semibold text-white">WMG</h4>
                    </div>
                  </div>
                  <p className="text-zinc-400 text-base leading-relaxed">Warwick Manufacturing Group (University of Warwick).</p>
                </div>
                {/* Item 3 */}
                <div className="flex flex-col lg:items-end lg:text-right bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800/50 hover:border-brand-500/30 transition-colors group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-full blur-2xl transform-gpu -mr-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100"></div>
                  <div className="flex items-center gap-4 mb-3 lg:flex-row-reverse">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-brand-500 shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <Cpu size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-brand-500 mb-1">Industrial Partners</p>
                      <h4 className="text-xl font-display font-semibold text-white">iNetic, Denchi Group, GL Tech</h4>
                    </div>
                  </div>
                  <p className="text-zinc-400 text-base leading-relaxed">iNetic for Motors & Controllers, Denchi Group for Battery & BMS, GL Tech for Power Electronics & Control Systems.</p>
                </div>
              </div>

              {/* Center Column (Flywheel) */}
              <div className="order-2 lg:order-2 flex justify-center py-12 lg:py-0 relative">
                <div className="relative w-[280px] h-[280px] md:w-[360px] md:h-[360px] flex items-center justify-center shrink-0">
                  {/* Outer rotating dashed ring */}
                  <div className="absolute inset-0 rounded-full border border-dashed border-zinc-600 animate-[spin_20s_linear_infinite]"></div>
                  
                  {/* Middle rotating ring with dots */}
                  <div className="absolute inset-6 rounded-full border border-zinc-700 animate-[spin_30s_linear_infinite_reverse]">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-brand-500 rounded-full shadow-[0_0_15px_rgba(242,125,38,0.8)]"></div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-4 h-4 bg-brand-500 rounded-full shadow-[0_0_15px_rgba(242,125,38,0.8)]"></div>
                    <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-zinc-400 rounded-full"></div>
                    <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-zinc-400 rounded-full"></div>
                  </div>

                  {/* Inner rotating ring */}
                  <div className="absolute inset-12 rounded-full border border-zinc-800 animate-[spin_40s_linear_infinite]"></div>
                  
                  {/* Inner static circle with Logo and Text */}
                  <div className="absolute inset-14 md:inset-16 bg-zinc-900 rounded-full border border-zinc-800 shadow-2xl flex flex-col items-center justify-center p-4 md:p-6 text-center z-10">
                    <span className="font-display font-bold text-base md:text-xl leading-tight text-white">Fulcrum Mobility<br/><span className="text-brand-500">Partnerships</span></span>
                  </div>
                  
                  {/* Glow effect behind */}
                  <div className="absolute inset-1/4 bg-brand-500/20 blur-3xl transform-gpu rounded-full"></div>
                </div>
              </div>

              {/* Right Column (Items 4-6) */}
              <div className="flex flex-col gap-6 lg:gap-10 order-3 lg:order-3">
                {/* Item 4 */}
                <div className="flex flex-col bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800/50 hover:border-brand-500/30 transition-colors group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-32 h-32 bg-brand-500/5 rounded-full blur-2xl transform-gpu -ml-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100"></div>
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-brand-500 shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <Globe size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-brand-500 mb-1">Strategic Partnership</p>
                      <h4 className="text-xl font-display font-semibold text-white">Falkyn Global & Falkyn FZC</h4>
                    </div>
                  </div>
                  <p className="text-zinc-400 text-base leading-relaxed">Falkyn Global in KSA (Kingdom of Saudi Arabia), Falkyn FZC in Dubai for Distribution and Logistics.</p>
                </div>
                {/* Item 5 */}
                <div className="flex flex-col bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800/50 hover:border-brand-500/30 transition-colors group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-32 h-32 bg-brand-500/5 rounded-full blur-2xl transform-gpu -ml-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100"></div>
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-brand-500 shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <Shield size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-brand-500 mb-1">Global OEM Partnerships</p>
                      <h4 className="text-xl font-display font-semibold text-white">Confidential</h4>
                    </div>
                  </div>
                  <p className="text-zinc-400 text-base leading-relaxed">Partnered with 2 large global OEMs</p>
                </div>
                {/* Item 6 */}
                <div className="flex flex-col bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800/50 hover:border-brand-500/30 transition-colors group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-32 h-32 bg-brand-500/5 rounded-full blur-2xl transform-gpu -ml-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100"></div>
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-brand-500 shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-brand-500 mb-1">Growth Partners</p>
                      <h4 className="text-xl font-display font-semibold text-white">DBT, WMGC, Invest C&W</h4>
                    </div>
                  </div>
                  <p className="text-zinc-400 text-base leading-relaxed">Department of Business & Trade Government of UK, West Midlands Growth Company, Invest Coventry and Warwickshire.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Promise Section */}
        <section id="promise" className="py-16 bg-white dark:bg-zinc-950">
          <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-brand-500 font-medium tracking-widest uppercase text-sm mb-3">The Promise</h2>
              <h3 className="text-4xl md:text-5xl font-display font-semibold text-zinc-900 dark:text-white mb-6">Built on Conviction, Driven by Purpose</h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
                We're not another electric vehicle manufacturer chasing headlines. We're engineers, strategists, and mobility specialists who understand that lasting change requires more than good intentions.
              </p>
            </div>
          </div>
        </section>

        {/* Next Horizon Section */}
        <section id="horizon" className="py-24 bg-zinc-100 dark:bg-zinc-900">
          <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="order-2 md:order-1">
                <h2 className="text-brand-500 font-medium tracking-widest uppercase text-sm mb-3">The Next Horizon:</h2>
                <h3 className="text-4xl md:text-5xl font-display font-semibold text-zinc-900 dark:text-white mb-6">The Next Horizon: Coming Soon</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-8 leading-relaxed">
                  We are currently engineering a ground-breaking electric motorcycle platform designed to shatter the barriers to EV adoption. Born from the conviction that safety and sustainability should not be luxury assets.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { icon: <Zap size={24} />, title: 'Uncompromising Range', desc: 'Ride without worrying about range' },
                    { icon: <Shield size={24} />, title: 'Intelligent Safety', desc: 'Advanced safety systems protecting every journey' },
                    { icon: <Globe size={24} />, title: 'Accessible Premium', desc: 'Premium experience at an accessible price' },
                    { icon: <Cpu size={24} />, title: 'Sustainable Power', desc: 'Thermally stable battery systems' },
                  ].map((feature, i) => (
                    <div key={i} className="bg-white dark:bg-zinc-800 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-700">
                      <div className="text-brand-500 mb-4">{feature.icon}</div>
                      <h5 className="font-medium text-zinc-900 dark:text-white mb-2">{feature.title}</h5>
                      <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="order-1 md:order-2 relative">
                <div className="aspect-square rounded-3xl overflow-hidden">
                  <img 
                    src="https://storage.googleapis.com/fulcrum_mobility_website/Homepage%20Vision.png" 
                    alt="Next Horizon" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Innovation Section */}
        <section id="innovation" className="py-24 bg-zinc-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]"></div>
          </div>
          
          <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-brand-500 font-medium tracking-widest uppercase text-sm mb-3">Innovation</h2>
                <h3 className="text-4xl md:text-5xl font-display font-semibold mb-6">Where Engineering Discipline Meets Visionary Design</h3>
                
                <div className="space-y-8">
                  {[
                    { title: 'Next-Generation Powertrain Architecture', desc: 'High-efficiency motors paired with intelligent battery management systems deliver optimal performance whilst maximising range. Modular architecture enables swappable configurations.' },
                    { title: 'Safety Without Compromise', desc: 'V2X communication systems, ABS anti-lock braking, traction control, thermal stability systems, and smart range management. Safety is fundamental architecture.' },
                    { title: 'Connected Mobility Ecosystem', desc: 'GPS tracking, mobile app integration, real-time telemetry, over-the-air software updates, and remote diagnostics. Our vehicles improve throughout their lifecycle.' },
                    { title: 'Circular Economy Integration', desc: 'Battery recycling research, low-carbon material specifications, and modular design enabling component reuse and upgrade.' }
                  ].map((item, i) => (
                    <div key={i} className="border-l-2 border-zinc-800 pl-6 hover:border-brand-500 transition-colors">
                      <h4 className="text-xl font-display font-medium mb-2">{item.title}</h4>
                      <p className="text-zinc-400 text-base leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative mt-8 md:mt-0">
                <div className="aspect-square rounded-full bg-gradient-to-tr from-brand-900/40 to-transparent absolute -inset-4 blur-3xl transform-gpu"></div>
                <img 
                  src="https://storage.googleapis.com/fulcrum_mobility_website/Tech%20Section%20image.png" 
                  alt="Innovation Detail" 
                  className="rounded-3xl relative z-10 border border-zinc-800 w-full"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>



        {/* Contact Section */}
        <section id="contact" className="py-24 bg-zinc-50 dark:bg-zinc-900">
          <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-brand-500 font-medium tracking-widest uppercase text-sm mb-3">Contact</h2>
                <h3 className="text-4xl md:text-5xl font-display font-semibold text-zinc-900 dark:text-white mb-6">Initiate the Conversation</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mb-12 leading-relaxed">
                  Whether you're interested in our upcoming electric two-wheelers, exploring partnership opportunities, or discussing investment possibilities, we welcome substantive conversations.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-200 dark:border-zinc-700">
                      <Mail size={20} className="text-zinc-900 dark:text-white" />
                    </div>
                    <div>
                      <p className="text-base text-zinc-500 dark:text-zinc-400 font-medium mb-1">Email</p>
                      <a href="mailto:contact@fulcrummobility.co.uk" className="text-lg font-medium text-zinc-900 dark:text-white hover:text-brand-500 transition-colors">contact@fulcrummobility.co.uk</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-200 dark:border-zinc-700">
                      <Globe size={20} className="text-zinc-900 dark:text-white" />
                    </div>
                    <div>
                      <p className="text-base text-zinc-500 dark:text-zinc-400 font-medium mb-1">Website</p>
                      <a href="https://www.fulcrummobility.co.uk" className="text-lg font-medium text-zinc-900 dark:text-white hover:text-brand-500 transition-colors">www.fulcrummobility.co.uk</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-950 p-8 md:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl">
                {isSubmitted ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="text-brand-500 w-8 h-8" />
                    </div>
                    <h4 className="text-2xl font-display font-bold text-zinc-900 dark:text-white mb-2">Thank You!</h4>
                    <p className="text-zinc-600 dark:text-zinc-400">Your message has been received. We will be in touch shortly.</p>
                  </div>
                ) : (
                  <ContactForm
                    setIsSubmitted={setIsSubmitted}
                    setActivePolicy={setActivePolicy}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-900">
        <div className="w-full max-w-[100rem] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <a href="#home" className="flex items-center gap-4 mb-6">
                <img 
                  src="/fulcrum-logo-white.png" 
                  alt="Fulcrum Mobility Logo" 
                  className="h-16 sm:h-18 md:h-24 w-auto object-contain"
                />
              </a>
              <p className="text-sm leading-relaxed max-w-sm mb-6">
                Engineering the critical shift towards sustainable, intelligent, and accessible urban transport.
              </p>
              <div className="text-sm space-y-2">
                <p><strong className="text-zinc-300">Company Information:</strong></p>
                <p>Registered in England & Wales | Company No. 16379710</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-6">Navigation</h4>
              <ul className="space-y-3 text-sm">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-brand-400 transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium mb-6">Strategic Investor</h4>
              <p className="text-sm mb-6">Falkyn Global</p>
              
              <h4 className="text-white font-medium mb-4">Follow Our Journey</h4>
              <p className="text-sm text-zinc-500 mb-4">Stay informed about our electric two-wheeler launch.</p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
            <p>© 2026 Fulcrum Mobility Limited. All rights reserved.</p>
            <div className="flex gap-6 items-center">
              <a href="#privacy" onClick={(e) => { e.preventDefault(); setActivePolicy('privacy'); }} className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
              <a href="#terms" onClick={(e) => { e.preventDefault(); setActivePolicy('terms'); }} className="hover:text-zinc-300 transition-colors">Terms of Service</a>
              <button
                onClick={openAdmin}
                className="text-zinc-800 hover:text-zinc-500 transition-colors text-xs"
                aria-label="Admin"
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </footer>

      <PolicyModal 
        isOpen={!!activePolicy} 
        type={activePolicy} 
        onClose={() => setActivePolicy(null)} 
      />

      <AdminLogin
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onLogin={handleAdminLogin}
      />

      <AdminDashboard
        isOpen={adminDashboardOpen}
        token={adminToken}
        onClose={() => setAdminDashboardOpen(false)}
        onLogout={handleAdminLogout}
      />
    </div>
  );
}
