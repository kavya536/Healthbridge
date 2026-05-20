import React, { useState, useEffect } from 'react';
import './App.css';
import heroImg from './assets/hero_doctors.png';
const hospitalImg = "/hospital.png";
import patientAppImg from './assets/patient_app.png';
import hospitalBuildingImg from './assets/hospital_building.png';

/* Shared UI Icons */
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const MissionIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
  </svg>
);

const VisionIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const ValuesIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const PromiseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <polyline points="9 11 11 13 15 9"></polyline>
  </svg>
);

const UserIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const LockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const CrossStarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <path d="M5 9H9V5" stroke="#00b2a9" strokeWidth="2.5" />
    <path d="M5 15H9V19" stroke="#00b2a9" strokeWidth="2.5" />
    <path d="M19 9H15V5" stroke="#0ea5e9" strokeWidth="2.5" />
    <path d="M19 15H15V19" stroke="#0ea5e9" strokeWidth="2.5" />
    <polygon points="12 8.5 13.5 12 12 15.5 10.5 12" fill="#00b2a9" stroke="none" />
  </svg>
);

const LogoIcon = () => (
  <img src="/logo.png" className="logo-icon" alt="HealthBridge Logo" style={{ height: '38px', width: 'auto', display: 'block', objectFit: 'contain' }} />
);

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  
  /* Solutions Tab state */
  const [activeSolutionTab, setActiveSolutionTab] = useState('patients');
  
  /* Patients Simulator Active Step */
  const [simStep, setSimStep] = useState('onboarding');
  const [mapZoom, setMapZoom] = useState(1);
  const [activeDirTab, setActiveDirTab] = useState('patients');
  const [isConsoleDrawerOpen, setIsConsoleDrawerOpen] = useState(false);
  
  /* Doctor EMR Prescription pad state */
  const [rxMeds, setRxMeds] = useState([
    { id: 1, name: 'Paracetamol 500mg', dosage: '1 tab every 6h', duration: '5 days' },
    { id: 2, name: 'Vitamin C 500mg', dosage: '1 tab daily', duration: '10 days' }
  ]);
  const [newMedName, setNewMedName] = useState('');
  const [newMedDosage, setNewMedDosage] = useState('1 tab twice daily');
  const [newMedDur, setNewMedDur] = useState('5 days');
  
  const handleAddMed = () => {
    if (!newMedName) return;
    setRxMeds([...rxMeds, {
      id: Date.now(),
      name: newMedName,
      dosage: newMedDosage,
      duration: newMedDur
    }]);
    setNewMedName('');
  };
  
  const handleRemoveMed = (id) => {
    setRxMeds(rxMeds.filter(med => med.id !== id));
  };
  
  /* PG Student Poll Drill of the Day */
  const [drillAnswer, setDrillAnswer] = useState(null);
  const [pollVotes, setPollVotes] = useState({ A: 120, B: 24, C: 15, D: 8 });
  
  const handleVote = (option) => {
    if (drillAnswer) return; // one vote only
    setDrillAnswer(option);
    setPollVotes(prev => ({ ...prev, [option]: prev[option] + 1 }));
  };

  /* Hospital ABHA check-in simulation */
  const [abhaId, setAbhaId] = useState('');
  const [abhaLinked, setAbhaLinked] = useState(false);
  const [abhaChecking, setAbhaChecking] = useState(false);
  const [abhaError, setAbhaError] = useState('');

  const handleAbhaSubmit = (e) => {
    e.preventDefault();
    if (!abhaId) return;
    setAbhaChecking(true);
    setAbhaError('');
    setTimeout(() => {
      if (abhaId.match(/^\d{14}$/) || abhaId.includes('@')) {
        setAbhaLinked(true);
        setAbhaChecking(false);
      } else {
        setAbhaError('Invalid format. Please enter a 14-digit ABHA Number or ABHA Address (e.g. name@abdm)');
        setAbhaChecking(false);
      }
    }, 1200);
  };

  /* Solutions FAQ accordion states */
  const [faqExpanded, setFaqExpanded] = useState({});
  const toggleFaq = (index) => {
    setFaqExpanded(prev => ({ ...prev, [index]: !prev[index] }));
  };

  /* Scroll Animation Observer (EduQra Style) */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-in-view');
            // Unobserve after revealing to prevent re-animating unless desired
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 } // Triggers when 10% of the section is visible
    );

    // Observe all main semantic sections and specific containers across the app
    const elementsToObserve = document.querySelectorAll('section, .contact-page-container > div, .solutions-page-container > div, .blog-grid');
    elementsToObserve.forEach((el) => {
      // Exclude Hero Section from global scroll animations as it has its own specialized load sequence
      if (!el.classList.contains('hero-section')) {
        el.classList.add('reveal-wrapper');
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [currentPage, activeSolutionTab]);


  /* Ecosystem active stakeholder node relationship */
  const [ecoSelectedNode, setEcoSelectedNode] = useState('patients');

  /* NEW STATES FOR EXTENDED DYNAMIC FLOWS */
  const [ecoDocSlice, setEcoDocSlice] = useState(0); // active doctor chart slice
  const [ecoStudentHours, setEcoStudentHours] = useState(15); // pg student interactive slider value
  const [ecoHospitalLane, setEcoHospitalLane] = useState('abha'); // hospital active glowing lane
  
  const [selectedBlogPost, setSelectedBlogPost] = useState(null); // blog article popup reader overlay
  
  const [aboutRevokedLedger, setAboutRevokedLedger] = useState({
    apollo: false,
    sharma: false,
    continental: false
  }); // DPDP Sandbox consent revoker state
  const [aboutNmcInput, setAboutNmcInput] = useState('');
  const [aboutNmcVerifiedResult, setAboutNmcVerifiedResult] = useState(null);
  const [aboutNmcChecking, setAboutNmcChecking] = useState(false);
  
  const [chatMessages, setChatMessages] = useState([
    { sender: 'assistant', text: "Hello! Welcome to HealthBridge's 24/7 Live Support AI. I am trained in ABDM interoperability, DPDP compliance, physician onboarding, and local logistics pharmacy shipping. How can I help you today?" }
  ]);
  const [chatInputText, setChatInputText] = useState('');
  const [chatIsTyping, setChatIsTyping] = useState(false);

  const handleSendChatMessage = (textToSend) => {
    const text = textToSend || chatInputText;
    if (!text.trim()) return;
    
    // Add user message
    const updatedMessages = [...chatMessages, { sender: 'user', text: text }];
    setChatMessages(updatedMessages);
    setChatInputText('');
    setChatIsTyping(true);
    
    // Simulate smart replies depending on keywords
    setTimeout(() => {
      let reply = "I've analyzed your question. HealthBridge operates under Gachibowli HQ & Apollo Logistics nodes. Let me route you to our local desk agent for direct assistance.";
      const query = text.toLowerCase();
      
      if (query.includes('abha') || query.includes('digit') || query.includes('link')) {
        reply = "To link your 14-digit ABHA ID, navigate to the 'Solutions' page, choose 'Hospitals', enter your ABHA number in the 'ABHA ID Patient Link' form, and submit. This directly queries the NHA National Health Registry database.";
      } else if (query.includes('nmc') || query.includes('doctor') || query.includes('license') || query.includes('signup')) {
        reply = "Physicians can onboard securely by providing their state medical council register details. We cross-reference your license against the NMC database in real-time. Once validated, your cryptographic NMC e-signature is activated.";
      } else if (query.includes('dpdp') || query.includes('consent') || query.includes('ledger') || query.includes('revoke')) {
        reply = "HealthBridge complies fully with the DPDP Act. In the 'About' section, you can interact with our 'DPDP Consent Ledger Sandbox' to instantly revoke or grant access permissions to Dr. Sharma, Continental Hospital, or Gachibowli Apollo Pharmacy.";
      } else if (query.includes('pharmacy') || query.includes('delivery') || query.includes('schedule h') || query.includes('rider')) {
        reply = "Pharmacy benefits include auto-routing certified prescriptions to local Gachibowli MedPlus/Apollo hubs. Schedule H drugs trigger automatic e-signature validation and dispatch local riders for doorstep clinical packaging within 20 minutes.";
      } else if (query.includes('support') || query.includes('contact') || query.includes('24/7') || query.includes('phone')) {
        reply = "Our Hyderabad clinical coordination team is available 24/7. Call us at 1800-4012-BRIDGE or ping us on WhatsApp to directly track shipping status or resolve registration holds.";
      }
      
      setChatMessages(prev => [...prev, { sender: 'assistant', text: reply }]);
      setChatIsTyping(false);
    }, 1000);
  };

  const handleNmcLicenseVerifySubmit = (e) => {
    e.preventDefault();
    if (!aboutNmcInput) return;
    setAboutNmcChecking(true);
    setAboutNmcVerifiedResult(null);
    setTimeout(() => {
      if (aboutNmcInput.match(/^\d+$/) || aboutNmcInput.toUpperCase().includes('NMC')) {
        setAboutNmcVerifiedResult({
          license: aboutNmcInput.toUpperCase().startsWith('NMC') ? aboutNmcInput.toUpperCase() : `NMC-${aboutNmcInput}`,
          name: "Dr. Ananya Sharma",
          council: "Telangana State Medical Council",
          qualification: "MD, General Medicine (Osmania Medical College)",
          status: "Active & NMC Verified Practitioner",
          hash: "SHA256: 8e4b7b21a8d0293b7498cda98241"
        });
      } else {
        setAboutNmcVerifiedResult({
          error: "License record not verified in public registry. Please verify the registration number format."
        });
      }
      setAboutNmcChecking(false);
    }, 1200);
  };

  /* Blog filter category */
  const [blogFilter, setBlogFilter] = useState('all');

  /* Contact inquiry state */
  const [contactForm, setContactForm] = useState({ name: '', email: '', role: 'Patient', subject: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    setContactSubmitted(true);
  };

  /* Scroll top on page switch */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleSolutionsTabSwitch = (tab) => {
    setCurrentPage('solutions');
    setActiveSolutionTab(tab);
  };

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo" style={{ cursor: 'pointer' }} onClick={() => setCurrentPage('home')}>
            <LogoIcon />
          </div>
          
          <div className="nav-links">
            <a className={currentPage === 'home' ? 'active' : ''} onClick={() => setCurrentPage('home')}>Home</a>
            
            {/* Custom Dropdown Trigger for Solutions */}
            <div className="nav-item-dropdown">
              <a className={currentPage === 'solutions' ? 'active' : ''} onClick={() => handleSolutionsTabSwitch('patients')}>Solutions ▾</a>
              <div className="dropdown-menu">
                <button className="dropdown-item" onClick={() => handleSolutionsTabSwitch('patients')}>For Patients</button>
                <button className="dropdown-item" onClick={() => handleSolutionsTabSwitch('doctors')}>For Doctors</button>
                <button className="dropdown-item" onClick={() => handleSolutionsTabSwitch('students')}>For PG Students</button>
                <button className="dropdown-item" onClick={() => handleSolutionsTabSwitch('pharmacies')}>For Pharmacies</button>
                <button className="dropdown-item" onClick={() => handleSolutionsTabSwitch('hospitals')}>For Hospitals/Clinics</button>
              </div>
            </div>
            
            <a className={currentPage === 'ecosystem' ? 'active' : ''} onClick={() => setCurrentPage('ecosystem')}>Platform Ecosystem</a>
            <a className={currentPage === 'blog' ? 'active' : ''} onClick={() => setCurrentPage('blog')}>Blog</a>
            <a className={currentPage === 'about' ? 'active' : ''} onClick={() => setCurrentPage('about')}>About</a>
            <a className={currentPage === 'contact' ? 'active' : ''} onClick={() => setCurrentPage('contact')}>Contact</a>
          </div>
          
          <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button className="btn btn-outline" onClick={() => handleSolutionsTabSwitch('patients')}>Download App</button>
            <button 
              className="btn btn-primary" 
              style={{ background: '#00b2a9', borderColor: '#00b2a9', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 0 15px rgba(0, 178, 169, 0.2)' }} 
              onClick={() => setIsConsoleDrawerOpen(true)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(90deg)' }}>
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="3" x2="9" y2="21"></line>
              </svg>
              Control Console
            </button>
          </div>
        </div>
      </nav>

      {/* RENDER PAGES DYNAMICALLY */}
      
      {/* --------------------------------------------------------------------------
         A. Home Page View
         -------------------------------------------------------------------------- */}
      {currentPage === 'home' && (
        <div className="page-fade-in">
          {/* Hero Section */}
          <section className="hero-section" id="home">
            <div className="hero-container-split">
              <div className="hero-text-side">
                <div className="hero-text-content">
                  <h1 className="hero-title">India's connected <br /><span style={{ whiteSpace: 'nowrap' }}>healthcare ecosystem</span></h1>
                  <h4 className="hero-subtitle">Consultations, digital prescriptions, medicine delivery, and medical learning – <span className="highlight-text">unified in one intelligent platform.</span></h4>
                  
                  <div className="flex gap-4">
                    <button className="btn btn-primary" onClick={() => handleSolutionsTabSwitch('patients')}>Explore the platform →</button>
                    <button className="btn btn-accent-outline" style={{ background: 'white' }} onClick={() => handleSolutionsTabSwitch('doctors')}>Join as doctor →</button>
                  </div>

                  <div className="hero-features">
                    <div>
                      <svg className="feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 11 2 2 4-4"></path></svg>
                      NMC Verified
                    </div>
                    <div>
                      <svg className="feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M12 9v6M9 12h6"></path></svg>
                      ABHA Ready
                    </div>
                    <div>
                      <svg className="feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M9 15a2 2 0 1 1 4 0"></path><rect x="8" y="15" width="6" height="4" rx="1"></rect></svg>
                      Secure Prescriptions
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-image-side">
                <img src={heroImg} alt="HealthBridge Care Redefined" className="hero-split-img" />
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <div className="hero-stats-bar">
            <div className="hero-stats-grid">
              <div className="hero-stat-card">
                <div className="hero-stat-icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                </div>
                <div className="hero-stat-info">
                  <h3>50K+</h3>
                  <p>Consultations</p>
                </div>
              </div>
              <div className="hero-stat-card">
                <div className="hero-stat-icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
                <div className="hero-stat-info">
                  <h3>10K+</h3>
                  <p>Doctors</p>
                </div>
              </div>
              <div className="hero-stat-card">
                <div className="hero-stat-icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                </div>
                <div className="hero-stat-info">
                  <h3>1M+</h3>
                  <p>Prescriptions</p>
                </div>
              </div>
              <div className="hero-stat-card">
                <div className="hero-stat-icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                </div>
                <div className="hero-stat-info">
                  <h3>500+</h3>
                  <p>Pharmacies</p>
                </div>
              </div>
            </div>
          </div>

          {/* About Section */}
          <section className="about-section" id="about">
            <div className="about-container-split">
              <div className="about-text-side">
                <div className="about-text-content">
                  <h6 className="section-tag" style={{ marginBottom: '0.6rem' }}>ABOUT US</h6>
                  <h2 className="section-title" style={{ marginBottom: '20px' }}>Building the future of healthcare in India</h2>
                  <div className="about-editorial-paragraphs" style={{ marginBottom: '32px' }}>
                    <p className="about-editorial-p">At HealthBridge, we design advanced digital solutions to help patients and clinical hospitals connect seamlessly in real-time. Whether you are consulting a specialist or managing daily pharmacy runs, we make your journey effortless.</p>
                    <p className="about-editorial-p" style={{ marginTop: '20px' }}>Our approach is deeply clinical and patient-centric, going far beyond basic calls—we deliver an integrated, secure, and fully compliant digital ecosystem that secures your health records under the highest standards.</p>
                    <p className="about-editorial-p highlight-line" style={{ marginTop: '20px' }}>We don't just bridge technology gaps; we build lasting clinical trust to elevate care for every single Indian.</p>
                  </div>
                  
                  <div className="about-cards-grid">
                    <div className="about-card-horizontal">
                      <div className="about-icon-badge amber"><MissionIcon /></div>
                      <div className="about-card-text">
                        <h4>Our Mission</h4>
                        <p>Make quality healthcare accessible, affordable and effortless for all.</p>
                      </div>
                    </div>
                    <div className="about-card-horizontal">
                      <div className="about-icon-badge sky"><VisionIcon /></div>
                      <div className="about-card-text">
                        <h4>Our Vision</h4>
                        <p>A connected India where healthcare is intelligent, transparent and inclusive.</p>
                      </div>
                    </div>
                    <div className="about-card-horizontal">
                      <div className="about-icon-badge emerald"><ValuesIcon /></div>
                      <div className="about-card-text">
                        <h4>Our Values</h4>
                        <p>Trust, innovation, empathy and excellence drive everything we do.</p>
                      </div>
                    </div>
                    <div className="about-card-horizontal">
                      <div className="about-icon-badge purple"><PromiseIcon /></div>
                      <div className="about-card-text">
                        <h4>Our Promise</h4>
                        <p>We protect your trust with secure, compliant and reliable healthcare.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="about-image-side">
                <img src={hospitalImg} alt="Modern Hospital Building" />
              </div>
            </div>
          </section>

          {/* Solutions Section */}
          <section className="solutions-section text-center" id="solutions">
            <div className="container">
              <h2 className="section-title">Solutions for everyone in healthcare</h2>
              
              <div className="solutions-grid text-left">
                {[
                  { id: 'patients', title: "Patients", desc: "Consultations • Prescriptions Delivery • Health records", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80" },
                  { id: 'doctors', title: "Doctors", desc: "Smart consultations • E-prescriptions Earnings • Analytics", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80" },
                  { id: 'students', title: "PG Students", desc: "Learn • Discuss • Grow Mentorship • Community", img: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80" },
                  { id: 'pharmacies', title: "Pharmacies", desc: "Digital orders • e-Prescriptions Inventory • Growth", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=80" },
                  { id: 'hospitals', title: "Hospitals", desc: "Patient management • OPD Digital records • Insights", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80" }
                ].map((sol, idx) => (
                  <div className="solution-card" key={idx} onClick={() => handleSolutionsTabSwitch(sol.id)}>
                    <img src={sol.img} alt={sol.title} />
                    <div className="solution-content">
                      <h4>{sol.title}</h4>
                      <p>{sol.desc}</p>
                      <span className="learn-more">Learn more →</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Patients Section */}
          <section className="patients-section" id="patients">
            <div className="container">
              <div className="patients-container-split">
                <div className="patients-image-side">
                  <img src="/circle_patient.png" alt="Circle Patient Mockup" />
                </div>
                <div className="patients-text-side">
                  <div className="patients-text-content">
                    <h6 className="section-tag" style={{ marginBottom: '0.6rem' }}>FOR PATIENTS</h6>
                    <h2 className="section-title" style={{ marginBottom: '20px' }}>Designed around you</h2>
                    <div className="about-editorial-paragraphs" style={{ marginBottom: '32px' }}>
                      <p className="about-editorial-p">Access quality healthcare, anytime, anywhere. Everything you need, in one simple app. Connect with verified specialists, consult instantly, and keep all your reports in one secure place.</p>
                    </div>
                    
                    <div className="patients-check-list" style={{ marginBottom: '40px' }}>
                      <div className="patients-check-item"><CrossStarIcon /> Search & connect with trusted doctors</div>
                      <div className="patients-check-item"><CrossStarIcon /> Instant video consultations</div>
                      <div className="patients-check-item"><CrossStarIcon /> Digital prescriptions & reports</div>
                      <div className="patients-check-item"><CrossStarIcon /> Medicine tracking & reminders</div>
                      <div className="patients-check-item"><CrossStarIcon /> Family health profiles</div>
                    </div>
                    <button className="btn btn-outline" onClick={() => handleSolutionsTabSwitch('patients')}><DownloadIcon /> Download the app</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* PG Students Section (Unique Centered Panel Layout) */}
          <section className="pg-students-unique-section" id="pg-students">
            <div className="container">
              <div className="pg-header-centered">
                <span className="section-tag">FOR PG STUDENTS</span>
                <h2 className="section-title">Real conversations. Real learning.</h2>
              </div>

              <div className="pg-premium-panel">
                <div className="pg-panel-left">
                  <p className="pg-editorial-p">
                    Join India's most active clinical learning network for future doctors. Elevate your medical expertise by analyzing real cases, participating in expert-led doubt resolutions, and gaining deep insights that go beyond standard medical textbooks.
                  </p>
                  <div className="pg-callout-quote">
                    <span className="quote-mark">“</span>
                    <p>An integrated learning hub designed to help future medical specialists connect, collaborate, and grow together.</p>
                  </div>
                  <button className="btn btn-primary pg-cta-btn" onClick={() => handleSolutionsTabSwitch('students')}>Join the community →</button>
                </div>
                
                <div className="pg-panel-right">
                  <div className="pg-check-list-unique">
                    <div className="pg-check-item-unique">
                      <div className="pg-bullet-wrap"><CrossStarIcon /></div>
                      <span>Access verified clinical case discussions</span>
                    </div>
                    <div className="pg-check-item-unique">
                      <div className="pg-bullet-wrap"><CrossStarIcon /></div>
                      <span>Participate in daily mock drills & clinical prep</span>
                    </div>
                    <div className="pg-check-item-unique">
                      <div className="pg-bullet-wrap"><CrossStarIcon /></div>
                      <span>Connect directly with verified senior mentors</span>
                    </div>
                    <div className="pg-check-item-unique">
                      <div className="pg-bullet-wrap"><CrossStarIcon /></div>
                      <span>Gain insights into surgical & medical protocols</span>
                    </div>
                    <div className="pg-check-item-unique">
                      <div className="pg-bullet-wrap"><CrossStarIcon /></div>
                      <span>Discuss rare diagnostics & pathology findings</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Ecosystem Services Map & Gateway Directory - Custom Orbital Telemetry Dash Console (Full-Width light clinical teal layout!) */}
          <section className="ecosystem-orbital-light-section" style={{
            width: '100%',
            background: 'radial-gradient(circle at 50% 30%, #f0fbfb 0%, #e3f5f5 100%)',
            margin: '40px 0 40px 0',
            padding: '48px 0 54px 0',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
              
              {/* Header Title section */}
              <div style={{ marginBottom: '40px' }}>
                <span className="section-tag" style={{ color: '#00b2a9', letterSpacing: '1.5px', fontWeight: 'bold', fontSize: '0.85rem' }}>ECOSYSTEM CONTROL PORTALS</span>
                <h2 className="section-title" style={{ fontSize: '3rem', fontWeight: 900, color: '#003b5c', marginTop: '12px' }}>
                  Every Service We Provide, Connected
                </h2>
                <p style={{ fontSize: '1.15rem', color: '#475569', marginTop: '16px', maxWidth: '780px', margin: '16px auto 0 auto', lineHeight: '1.8' }}>
                  Interact with the operational dashboard keys below to map real-time integration nodes and professional compliance desks across the ecosystem.
                </p>
              </div>

              {/* The Orbital Telemetry Nodes Diagram */}
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '800px',
                height: '420px',
                margin: '30px auto',
                background: 'transparent'
              }}>
                {/* SVG Connections & dashed paths */}
                <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
                  {/* Dashed lines connecting orbital nodes to active core */}
                  <line x1="400" y1="210" x2="400" y2="55" stroke={activeDirTab === 'patients' ? '#0ea5e9' : '#cceded'} strokeWidth={activeDirTab === 'patients' ? '3' : '1.5'} strokeDasharray="6,4" style={{ transition: 'all 0.3s' }} />
                  <line x1="400" y1="210" x2="160" y2="160" stroke={activeDirTab === 'students' ? '#a855f7' : '#cceded'} strokeWidth={activeDirTab === 'students' ? '3' : '1.5'} strokeDasharray="6,4" style={{ transition: 'all 0.3s' }} />
                  <line x1="400" y1="210" x2="240" y2="350" stroke={activeDirTab === 'pharmacies' ? '#10b981' : '#cceded'} strokeWidth={activeDirTab === 'pharmacies' ? '3' : '1.5'} strokeDasharray="6,4" style={{ transition: 'all 0.3s' }} />
                  <line x1="400" y1="210" x2="640" y2="160" stroke={activeDirTab === 'doctors' ? '#00b2a9' : '#cceded'} strokeWidth={activeDirTab === 'doctors' ? '3' : '1.5'} strokeDasharray="6,4" style={{ transition: 'all 0.3s' }} />
                  <line x1="400" y1="210" x2="560" y2="350" stroke={activeDirTab === 'hospitals' ? '#ea580c' : '#cceded'} strokeWidth={activeDirTab === 'hospitals' ? '3' : '1.5'} strokeDasharray="6,4" style={{ transition: 'all 0.3s' }} />
                </svg>

                {/* Central Core Active Node */}
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '110px',
                  height: '110px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #ffffff 0%, #f0fbfb 100%)',
                  border: '3px solid #00b2a9',
                  boxShadow: '0 0 25px rgba(0, 178, 169, 0.25), inset 0 0 15px rgba(0, 178, 169, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  zIndex: 10
                }}>
                  <LogoIcon />
                  <span style={{ fontSize: '0.62rem', fontWeight: 'bold', letterSpacing: '1.5px', color: '#00b2a9', textTransform: 'uppercase' }}>CORE ACTIVE</span>
                </div>

                {/* Satellites Placement */}
                {[
                  { id: 'patients', label: 'Patients', icon: '👥', color: '#0ea5e9', top: '13%', left: '50%' },
                  { id: 'students', label: 'PG Students', icon: '🎓', color: '#a855f7', top: '38%', left: '20%' },
                  { id: 'pharmacies', label: 'Pharmacies', icon: '💊', color: '#10b981', top: '83%', left: '30%' },
                  { id: 'doctors', label: 'Doctors', icon: '👩‍⚕️', color: '#00b2a9', top: '38%', left: '80%' },
                  { id: 'hospitals', label: 'Hospitals', icon: '🏥', color: '#ea580c', top: '83%', left: '70%' }
                ].map((node) => {
                  const isActive = activeDirTab === node.id;
                  return (
                    <div key={node.id} style={{
                      position: 'absolute',
                      top: node.top,
                      left: node.left,
                      transform: 'translate(-50%, -50%)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      zIndex: 11
                    }}>
                      <button
                        onClick={() => setActiveDirTab(node.id)}
                        style={{
                          width: '68px',
                          height: '68px',
                          borderRadius: '50%',
                          background: 'radial-gradient(circle, #ffffff 0%, #f4fcfc 100%)',
                          border: '2px solid ' + (isActive ? node.color : '#bceae8'),
                          boxShadow: isActive ? '0 0 20px ' + node.color : '0 4px 12px rgba(0, 59, 92, 0.06)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.6rem',
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          position: 'relative'
                        }}
                        className="orbital-node-btn"
                      >
                        {isActive && (
                          <div style={{
                            position: 'absolute',
                            inset: '-8px',
                            borderRadius: '50%',
                            border: '1px solid ' + node.color,
                            opacity: 0.4,
                            animation: 'pulse-glow 2s infinite'
                          }} />
                        )}
                        {node.icon}
                      </button>
                      <span style={{
                        fontSize: '0.9rem',
                        fontWeight: isActive ? 800 : 600,
                        color: isActive ? '#003b5c' : '#64748b',
                        letterSpacing: '0.5px',
                        transition: 'color 0.3s',
                        textShadow: isActive ? '0 0 8px rgba(0, 59, 92, 0.1)' : 'none'
                      }}>
                        {node.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Ledger Diagnostic Card Details */}
              <div style={{
                background: '#ffffff',
                border: '1px solid #bceae8',
                borderRadius: '24px',
                padding: '32px',
                marginTop: '24px',
                boxShadow: '0 15px 30px rgba(0, 59, 92, 0.05)',
                textAlign: 'left'
              }} className="page-fade-in">
                
                {/* Patients Portal Render */}
                {activeDirTab === 'patients' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="page-fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', marginBottom: '8px' }}>
                      <div>
                        <span style={{ color: '#0ea5e9', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', fontFamily: 'monospace' }}>SYS.PATIENTS.01 // CORE WORKFLOWS</span>
                        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#003b5c', margin: '4px 0 0 0' }}>Patient Integration Nodes</h3>
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#16a34a', background: 'rgba(22, 163, 74, 0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(22, 163, 74, 0.2)' }}>ONLINE</span>
                    </div>
                    
                    {[
                      { title: 'Search Symptom & Book Doctor Specialist', desc: 'Dynamic scheduling engine linked with physical doctor calendars.', badge: '⚡ APPOINTMENT SYNC', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('patients'); setSimStep('search'); } },
                      { title: 'NMC-Verified Tele-Video Consultation Pad', desc: 'Secure medical tele-consult module with full consultation auditing.', badge: '🔒 AES-256 VIDEO', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('patients'); setSimStep('consult'); } },
                      { title: 'GPS Pharmacy Coordinate Routing & Match', desc: 'Auto-allocates prescriptions nearest to patient GPS coordinates.', badge: '📍 20-MIN DISPATCH', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('patients'); setSimStep('order'); } },
                      { title: 'Multi-Profile Family Care Switchboard', desc: 'Manage appointments and care histories for your family members.', badge: '👥 PROFILE SWITCH', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('patients'); setSimStep('family'); } },
                      { title: 'Granular DPDP Consent Revocation Ledger', desc: 'Compliant consent manager to audit and revoke history access.', badge: '✓ DPDP COMPLIANT', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('patients'); setSimStep('dpdp'); } }
                    ].map((svc, idx) => (
                      <div key={idx} className="dir-ledger-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', cursor: 'pointer', transition: 'all 0.25s' }} onClick={svc.action}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#0ea5e9', marginTop: '8px', boxShadow: '0 0 6px #0ea5e9' }} />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <h4 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700, color: '#003b5c' }}>{svc.title}</h4>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>{svc.desc}</p>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 'bold', color: '#0ea5e9', fontFamily: 'monospace' }}>{svc.badge}</span>
                          <span style={{ fontSize: '0.85rem', color: '#0ea5e9', fontWeight: 'bold' }} className="dir-ledger-arrow">Test Workflow →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Doctors Console Render */}
                {activeDirTab === 'doctors' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="page-fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', marginBottom: '8px' }}>
                      <div>
                        <span style={{ color: '#00b2a9', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', fontFamily: 'monospace' }}>SYS.DOCTORS.02 // CLINICAL SUITE</span>
                        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#003b5c', margin: '4px 0 0 0' }}>Consultants OPD Telemetry Console</h3>
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#16a34a', background: 'rgba(22, 163, 74, 0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(22, 163, 74, 0.2)' }}>ONLINE</span>
                    </div>
                    
                    {[
                      { title: 'In-App Encrypted OPD Tele-Consult Rooms', desc: 'Ultra-low latency diagnostic video rooms linked with live clinical dashboards.', badge: '📹 WEBRTC VIDEO', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('doctors'); } },
                      { title: 'NMC-Sign Cryptographic Prescriptions Pad', desc: 'Secure prescriptions generator issuing verified, unmodifiable receipts directly.', badge: '🔒 CRYPTO E-SIGN', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('doctors'); } },
                      { title: 'Live Waitlist Patient Load Balancers', desc: 'Telemetry dashboard matching physical OPD patient queues with real-time tele-health queues.', badge: '⚡ TRIAGE SYNCH', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('doctors'); } }
                    ].map((svc, idx) => (
                      <div key={idx} className="dir-ledger-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', cursor: 'pointer', transition: 'all 0.25s' }} onClick={svc.action}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00b2a9', marginTop: '8px', boxShadow: '0 0 6px #00b2a9' }} />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <h4 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700, color: '#003b5c' }}>{svc.title}</h4>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>{svc.desc}</p>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 'bold', color: '#00b2a9', fontFamily: 'monospace' }}>{svc.badge}</span>
                          <span style={{ fontSize: '0.85rem', color: '#00b2a9', fontWeight: 'bold' }} className="dir-ledger-arrow">Test Workflow →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* PG Students Hub Render */}
                {activeDirTab === 'students' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="page-fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', marginBottom: '8px' }}>
                      <div>
                        <span style={{ color: '#a855f7', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', fontFamily: 'monospace' }}>SYS.STUDENTS.03 // ACADEMIC PORTAL</span>
                        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#003b5c', margin: '4px 0 0 0' }}>Postgraduate Observership Registry</h3>
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#16a34a', background: 'rgba(22, 163, 74, 0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(22, 163, 74, 0.2)' }}>ONLINE</span>
                    </div>
                    
                    {[
                      { title: 'Anonymized Case Study Observerships', desc: 'Secure access to patient history logs, diagnostics, and doctor consultation outcomes with zero PII exposure.', badge: '✓ DPDP SECURE', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('students'); } },
                      { title: 'Surgical & Medical Prep Forums', desc: 'Specialized clinical discussion matrices mapping real-world derm case studies and pathology trends.', badge: '📖 MOCK PREP', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('students'); } },
                      { title: 'Mentor Consultation Case Thread Syncs', desc: 'Direct interaction corridors connecting postgraduate observers with verified NMC mentors.', badge: '👥 MENTOR SYNC', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('students'); } }
                    ].map((svc, idx) => (
                      <div key={idx} className="dir-ledger-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', cursor: 'pointer', transition: 'all 0.25s' }} onClick={svc.action}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#a855f7', marginTop: '8px', boxShadow: '0 0 6px #a855f7' }} />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <h4 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700, color: '#003b5c' }}>{svc.title}</h4>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>{svc.desc}</p>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 'bold', color: '#a855f7', fontFamily: 'monospace' }}>{svc.badge}</span>
                          <span style={{ fontSize: '0.85rem', color: '#a855f7', fontWeight: 'bold' }} className="dir-ledger-arrow">Test Workflow →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Pharmacies Desks Render */}
                {activeDirTab === 'pharmacies' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="page-fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', marginBottom: '8px' }}>
                      <div>
                        <span style={{ color: '#10b981', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', fontFamily: 'monospace' }}>SYS.PHARMACY.04 // LOGISTICS CORE</span>
                        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#003b5c', margin: '4px 0 0 0' }}>Proximity GPS Dispatch Desks</h3>
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#16a34a', background: 'rgba(22, 163, 74, 0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(22, 163, 74, 0.2)' }}>ONLINE</span>
                    </div>
                    
                    {[
                      { title: 'Dynamic Proximity GPS Courier Allocation', desc: 'Autonomic routing matrix calculation assigning order courier lines directly inside local clinical parameters.', badge: '📍 2KM RADIUS', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('pharmacies'); } },
                      { title: 'Schedule H Apothecary Compliance Desks', desc: 'Secure logging systems storing authorized physician electronic signatures and pharmacy logs.', badge: '✓ NMC VERIFIED', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('pharmacies'); } },
                      { title: 'Direct Tele-Prescription Linked Dispatch', desc: 'Auto-allocates medications instantly when doctors issue digitally-signed consultation prescripts.', badge: '⚡ AUTOMATED RX', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('pharmacies'); } }
                    ].map((svc, idx) => (
                      <div key={idx} className="dir-ledger-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', cursor: 'pointer', transition: 'all 0.25s' }} onClick={svc.action}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', marginTop: '8px', boxShadow: '0 0 6px #10b981' }} />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <h4 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700, color: '#003b5c' }}>{svc.title}</h4>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>{svc.desc}</p>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 'bold', color: '#10b981', fontFamily: 'monospace' }}>{svc.badge}</span>
                          <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 'bold' }} className="dir-ledger-arrow">Test Workflow →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Hospital Triages Render */}
                {activeDirTab === 'hospitals' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="page-fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', marginBottom: '8px' }}>
                      <div>
                        <span style={{ color: '#ea580c', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', fontFamily: 'monospace' }}>SYS.HOSPITAL.05 // NETWORK NODES</span>
                        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#003b5c', margin: '4px 0 0 0' }}>Clinical Command Coordination Hub</h3>
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#16a34a', background: 'rgba(22, 163, 74, 0.1)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(22, 163, 74, 0.2)' }}>ONLINE</span>
                    </div>
                    
                    {[
                      { title: '14-Digit National ABHA Consent Triages', desc: 'Secure linking systems matching incoming patient registrations directly with national health records.', badge: '✓ ABHA GATEWAY', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('hospitals'); } },
                      { title: 'Bed Matrices & Clinical CT Sync Telemetry', desc: 'Live operational dashboards tracking bed matrix status and equipment availability.', badge: '📡 REALTIME SYNC', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('hospitals'); } },
                      { title: 'Multi-Node Coordination Command Consoles', desc: 'Enterprise telemetry ledger connecting doctors, observership observers, and pharmacies across systems.', badge: '⚡ ENTERPRISE HQ', action: () => { setCurrentPage('solutions'); setActiveSolutionTab('hospitals'); } }
                    ].map((svc, idx) => (
                      <div key={idx} className="dir-ledger-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', cursor: 'pointer', transition: 'all 0.25s' }} onClick={svc.action}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ea580c', marginTop: '8px', boxShadow: '0 0 6px #ea580c' }} />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <h4 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700, color: '#003b5c' }}>{svc.title}</h4>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>{svc.desc}</p>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 'bold', color: '#ea580c', fontFamily: 'monospace' }}>{svc.badge}</span>
                          <span style={{ fontSize: '0.85rem', color: '#ea580c', fontWeight: 'bold' }} className="dir-ledger-arrow">Test Workflow →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>

              {/* Bottom Network Latency & Monitor Card (Ecosystem Data Flow, matching image) */}
              <div style={{
                background: '#ffffff',
                border: '1px solid #bceae8',
                borderRadius: '24px',
                padding: '32px',
                marginTop: '32px',
                boxShadow: '0 15px 30px rgba(0, 59, 92, 0.05)',
                textAlign: 'left'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', marginBottom: '24px' }}>
                  <div>
                    <span style={{ color: '#00b2a9', fontWeight: 'bold', fontSize: '0.78rem', letterSpacing: '1px', textTransform: 'uppercase', fontFamily: 'monospace' }}>NETWORK_LATENCY // MONITOR</span>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#003b5c', margin: '4px 0 0 0' }}>Ecosystem Data Flow</h3>
                  </div>
                  {/* SVG Bar Chart Icon */}
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00b2a9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10"></line>
                    <line x1="12" y1="20" x2="12" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="14"></line>
                  </svg>
                </div>

                {/* Graph bars container */}
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '110px', padding: '0 20px', marginBottom: '24px', }}>
                  <div style={{ width: '13%', height: '45px', background: 'linear-gradient(to top, rgba(14, 165, 233, 0.05), rgba(14, 165, 233, 0.35))', borderRadius: '6px 6px 0 0', border: '1px solid rgba(14, 165, 233, 0.2)' }} />
                  <div style={{ width: '13%', height: '70px', background: 'linear-gradient(to top, rgba(0, 178, 169, 0.05), rgba(0, 178, 169, 0.35))', borderRadius: '6px 6px 0 0', border: '1px solid rgba(0, 178, 169, 0.2)' }} />
                  <div style={{ width: '13%', height: '35px', background: 'linear-gradient(to top, rgba(16, 185, 129, 0.05), rgba(16, 185, 129, 0.35))', borderRadius: '6px 6px 0 0', border: '1px solid rgba(16, 185, 129, 0.2)' }} />
                  <div style={{ width: '13%', height: '85px', background: 'linear-gradient(to top, rgba(168, 85, 247, 0.05), rgba(168, 85, 247, 0.35))', borderRadius: '6px 6px 0 0', border: '1px solid rgba(168, 85, 247, 0.2)' }} />
                  <div style={{ width: '13%', height: '55px', background: 'linear-gradient(to top, rgba(14, 165, 233, 0.05), rgba(14, 165, 233, 0.35))', borderRadius: '6px 6px 0 0', border: '1px solid rgba(14, 165, 233, 0.2)' }} />
                  <div style={{ width: '13%', height: '65px', background: 'linear-gradient(to top, rgba(234, 88, 12, 0.05), rgba(234, 88, 12, 0.35))', borderRadius: '6px 6px 0 0', border: '1px solid rgba(234, 88, 12, 0.2)' }} />
                  <div style={{ width: '13%', height: '30px', background: 'linear-gradient(to top, rgba(148, 163, 184, 0.05), rgba(148, 163, 184, 0.35))', borderRadius: '6px 6px 0 0', border: '1px solid rgba(148, 163, 184, 0.2)' }} />
                </div>

                {/* Footer Metrics */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', textAlign: 'center', paddingTop: '8px' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.8px', textTransform: 'uppercase', display: 'block' }}>UPTIME</span>
                    <strong style={{ fontSize: '1.4rem', color: '#16a34a', display: 'block', marginTop: '4px' }}>99.9%</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.8px', textTransform: 'uppercase', display: 'block' }}>NODES</span>
                    <strong style={{ fontSize: '1.4rem', color: '#0ea5e9', display: 'block', marginTop: '4px' }}>2,412</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.8px', textTransform: 'uppercase', display: 'block' }}>DELAY</span>
                    <strong style={{ fontSize: '1.4rem', color: '#ea580c', display: 'block', marginTop: '4px' }}>14ms</strong>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Trust Banner */}
          {/* Trust & Testimonials Section */}
          <section className="container" style={{ marginTop: '100px', marginBottom: '90px' }}>
            <div style={{ textAlign: 'center', marginBottom: '44px' }}>
              <span className="section-tag" style={{ color: '#00b2a9', fontWeight: 'bold' }}>TRUST & COMPLIANCE</span>
              <h2 className="section-title" style={{ fontSize: '2.5rem', fontWeight: 800, color: '#003b5c', marginTop: '10px' }}>
                Standards Built for Indian Healthcare
              </h2>
            </div>
            
            <div className="trust-banner" style={{ margin: '0 auto 0 auto' }}>
              <div>
                <h3>Trust, engineered.</h3>
                <p>Security, compliance and ethics are built into everything we do.</p>
              </div>
              <div className="trust-features">
                <div className="trust-feature">
                  <CheckIcon />
                  <p>NMC<br/>Verification</p>
                </div>
                <div className="trust-feature">
                  <UserIcon />
                  <p>ABHA<br/>Integration</p>
                </div>
                <div className="trust-feature">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path></svg>
                  <p>Prescription<br/>Validation</p>
                </div>
                <div className="trust-feature">
                  <LockIcon />
                  <p>Secure<br/>Records</p>
                </div>
                <div className="trust-feature">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  <p>Audit<br/>Logs</p>
                </div>
              </div>
              <LockIcon className="trust-icon-large" style={{width: '80px', height: '80px', color: '#E89E46'}} />
            </div>

            {/* Single Testimonial (Tightly stacked underneath with zero spacing gaps!) */}
            <div className="single-testimonial" style={{ marginTop: '20px', marginBottom: '0' }}>
              <div className="quote-icon" style={{ fontSize: '3rem', color: '#bceae8', marginBottom: '6px', lineHeight: '1' }}>“</div>
              <h3 style={{ fontSize: '1.65rem', fontWeight: 600, color: '#003b5c', lineHeight: '1.6', margin: '0 auto 20px auto', maxWidth: '800px' }}>
                HealthBridge has transformed the way I consult and manage my patients. It's seamless, secure and saves me hours every day.
              </h3>
              <h5 style={{ fontWeight: 800, fontSize: '1.15rem', color: '#003b5c', margin: '0 0 4px 0' }}>Dr. Neha Kapoor</h5>
              <p style={{ color: '#64748b', fontSize: 0.95, margin: 0 }}>Consultant Dermatologist</p>
            </div>
          </section>

          {/* Insights / Blog (Full-bleed light medical periwinkle/indigo backdrop!) */}
          <section className="insights-section-full" id="blog" style={{
            width: '100%',
            background: 'linear-gradient(180deg, #f5f7fc 0%, #ebeffa 100%)',
            padding: '70px 0 80px 0',
            margin: '40px 0'
          }}>
            <div className="container">
              <div className="insights-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                  <span className="section-tag" style={{ color: '#3b82f6', fontWeight: 'bold' }}>LATEST INSIGHTS</span>
                  <h2 className="section-title" style={{ marginBottom: 0, marginTop: '10px' }}>Insights from the edge.</h2>
                </div>
              </div>
              
              <div className="insights-grid">
                {[
                  { tag: "HEALTHCARE", title: "The future of digital prescriptions in India", date: "May 18, 2024 • 5 min read", img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&q=80" },
                  { tag: "DOCTORS", title: "5 ways doctors can build a sustainable digital practice", date: "May 10, 2024 • 4 min read", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80" },
                  { tag: "MEDTECH", title: "How interoperability is reshaping healthcare", date: "May 05, 2024 • 6 min read", img: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=800&q=80" }
                ].map((blog, idx) => (
                  <div className="blog-card animate-hover" key={idx} onClick={() => setCurrentPage('blog')} style={{ cursor: 'pointer', background: '#ffffff', border: '1px solid #e1e7f5' }}>
                    <div className="blog-content">
                      <div className="blog-tag" style={{ color: '#3b82f6' }}>{blog.tag}</div>
                      <div className="blog-title">{blog.title}</div>
                      <div className="blog-meta">{blog.date}</div>
                    </div>
                    <div className="blog-img-container">
                      <img src={blog.img} alt={blog.title} className="blog-img" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Home FAQ Accordion */}
          <section className="faq-section container">
            <div className="insights-header" style={{ justifyContent: 'center', marginBottom: '40px' }}>
              <h2 className="section-title" style={{ marginBottom: 0, textAlign: 'center' }}>Frequently asked questions</h2>
            </div>
            
            <div className="faq-accordion-list" style={{ maxWidth: '860px', margin: '0 auto' }}>
              {[
                { q: "Is HealthBridge available across India?", a: "Yes. HealthBridge digital healthcare consultations and clinical case ecosystems operate countrywide. Pharmacy and medicine deliveries are currently operational across tier-1, tier-2 cities, and certified local pharmaceutical hubs." },
                { q: "Is my data safe and private?", a: "Absolutely. All records are secured under strict DPDP compliance, utilizing AES-256 state-of-the-art encryption algorithms. Consent is granular and under complete patient control." },
                { q: "How are prescriptions secured?", a: "Every digital prescription is e-signed by NMC verified professionals and locked with cryptographic hashes, preventing tampering and securing dispensing compliance." },
                { q: "Who verifies the medical practitioners on HealthBridge?", a: "Every doctor, specialist, and medical mentor on our platform undergoes a multi-layer verification process, matching credentials directly with the National Medical Commission (NMC) registration database before they can consult." },
                { q: "Can pharmacies track prescriptions dispatched via HealthBridge?", a: "Yes. We provide pharmacies with direct digital command consoles featuring GPS-enabled proximity couriers and real-time Schedule H drug verification logs, ensuring automated and completely legal dispensing workflows." },
                { q: "How do PG medical students benefit from observerships?", a: "Postgraduate students gain access to actual case discussions, simulated clinical mock prep forums, and observership corridor telemetry, connecting them with NMC-certified senior specialists for real-time clinical mentorship." }
              ].map((faq, idx) => (
                <div className={`faq-acc-item ${faqExpanded[`h-${idx}`] ? 'active' : ''}`} key={idx}>
                  <button className="faq-acc-header" onClick={() => toggleFaq(`h-${idx}`)}>
                    <span>{faq.q}</span>
                    <span className="faq-acc-toggle">+</span>
                  </button>
                  <div className="faq-acc-content">
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* --------------------------------------------------------------------------
         B. Solutions Page View
         -------------------------------------------------------------------------- */}
      {currentPage === 'solutions' && (
        <div className="page-fade-in solutions-page-container">
          <div className="container">
            <div className="solutions-header-hero">
              <span className="section-tag">OUR PLATFORM VERTICALS</span>
              <h1>Clinical Solutions For Everyone</h1>
              <p>Explore custom built digital clinical portals designed specifically for patients, doctors, medical PG students, local pharmacies, and multi-tier hospital networks.</p>
            </div>
          </div>



          {/* Active Solutions Segment View */}
          <div className="container solutions-details-showcase">
            
            {/* 1. Patients App Simulator Panel */}
            {activeSolutionTab === 'patients' && (
              <div className="page-fade-in">
                <div className="sim-steps-header" style={{ marginBottom: '32px', paddingBottom: '16px' }}>
                  <span className="section-tag" style={{ color: '#0ea5e9' }}>PIN-TO-PIN FLOW SIMULATOR</span>
                  <h2 className="section-title">Explore the Patient App Journey</h2>
                  <p className="about-editorial-p" style={{ marginTop: '12px', fontSize: '1.12rem', color: '#475569', lineHeight: '1.8' }}>
                    Click the flow steps below to simulate exact screens on the interactive clinical console.
                  </p>
                </div>
                
                <div className="patients-simulator-split">
                  <div className="sim-steps-column">
                    <div className="sim-steps-grid">
                    <button className={`sim-step-card-btn ${simStep === 'onboarding' ? 'active' : ''}`} onClick={() => setSimStep('onboarding')}>
                      <div className="sim-step-num">1</div>
                      <div className="sim-step-info">
                        <h4>App Launch & Onboarding</h4>
                        <p>NMC registry trust badges & onboarding screens</p>
                      </div>
                    </button>
                    <button className={`sim-step-card-btn ${simStep === 'search' ? 'active' : ''}`} onClick={() => setSimStep('search')}>
                      <div className="sim-step-num">2</div>
                      <div className="sim-step-info">
                        <h4>Search & Book Doctor</h4>
                        <p>Search symptom, check clinical slot calendar & book video</p>
                      </div>
                    </button>
                    <button className={`sim-step-card-btn ${simStep === 'consult' ? 'active' : ''}`} onClick={() => setSimStep('consult')}>
                      <div className="sim-step-num">3</div>
                      <div className="sim-step-info">
                        <h4>Video Consultation & E-Prescription</h4>
                        <p>Waiting room preview, encrypted video & receipt of secure NMC validated E-prescription</p>
                      </div>
                    </button>
                    <button className={`sim-step-card-btn ${simStep === 'order' ? 'active' : ''}`} onClick={() => setSimStep('order')}>
                      <div className="sim-step-num">4</div>
                      <div className="sim-step-info">
                        <h4>Direct Medicine Dispatch & Tracking</h4>
                        <p>Auto-routed to nearest pharmacy based on patient GPS coordinates for 20-min dispatch</p>
                      </div>
                    </button>
                    <button className={`sim-step-card-btn ${simStep === 'family' ? 'active' : ''}`} onClick={() => setSimStep('family')}>
                      <div className="sim-step-num">5</div>
                      <div className="sim-step-info">
                        <h4>Family Profile Switcher</h4>
                        <p>Swap profiles to manage appointments for spouses or children</p>
                      </div>
                    </button>
                    <button className={`sim-step-card-btn ${simStep === 'dpdp' ? 'active' : ''}`} onClick={() => setSimStep('dpdp')}>
                      <div className="sim-step-num">6</div>
                      <div className="sim-step-info">
                        <h4>DPDP Consent ledger</h4>
                        <p>Manage data access and instantly revoke physician consent</p>
                      </div>
                    </button>
                    <button className={`sim-step-card-btn ${simStep === 'offline' ? 'active' : ''}`} onClick={() => setSimStep('offline')}>
                      <div className="sim-step-num">7</div>
                      <div className="sim-step-info">
                        <h4>Offline Banner Cache</h4>
                        <p>Simulate zero connectivity offline caching</p>
                      </div>
                    </button>
                  </div>
                  
                  {/* GPS visualizer removed from here to be placed at the bottom spanning the full container width */}
                </div>

                {/* Interactive Tablet Console */}
                <div className="sim-phone-wrapper">
                  <div className="sim-phone-device">
                    <div className="sim-phone-screen">
                      
                      {/* Onboarding Screen */}
                      {simStep === 'onboarding' && (
                        <div className="page-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                          <div className="sim-screen-header">
                            <span>HealthBridge</span>
                            <span style={{ color: '#0ea5e9', fontSize: '0.8rem' }}>🟢 Online</span>
                          </div>
                          <div className="sim-screen-body" style={{ justifyContent: 'center', textAlign: 'center', flexGrow: 1 }}>
                            <div style={{ background: '#f0fdf4', padding: '16px', borderRadius: '50%', width: '70px', height: '70px', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: '#16a34a' }}>
                              <CheckIcon />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '8px' }}>Find Trusted Doctors</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '24px' }}>Search and consult with NMC registered and verified medical specialists instantly.</p>
                            
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#0ea5e9' }}></span>
                              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cbd5e1' }}></span>
                              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cbd5e1' }}></span>
                            </div>
                          </div>
                          <div className="sim-screen-footer">
                            <span className="active">🏠</span>
                            <span>📅</span>
                            <span>📄</span>
                            <span>👤</span>
                          </div>
                        </div>
                      )}

                      {/* Doctor Search & Booking Screen */}
                      {simStep === 'search' && (
                        <div className="page-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                          <div className="sim-screen-header">
                            <span>Book Consultation</span>
                          </div>
                          <div className="sim-screen-body">
                            <div className="sim-search-bar">
                              <span>🔍 Search GP, symptoms, cough...</span>
                            </div>
                            <div className="sim-chip-row">
                              <span className="sim-chip">Fever</span>
                              <span className="sim-chip">Cough</span>
                              <span className="sim-chip">Cardiology</span>
                            </div>
                            
                            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, margin: '8px 0 0 0' }}>✨ Recommended for you</h4>
                            
                            <div className="sim-doctor-card">
                              <div className="sim-doc-header">
                                <div className="sim-doc-avatar" style={{ background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>👩‍⚕️</div>
                                <div className="sim-doc-text">
                                  <h5>Dr. Ananya Sharma</h5>
                                  <p>General Physician • NMC Verified</p>
                                  <span style={{ fontSize: '0.7rem', color: '#16a34a', fontWeight: 'bold' }}>🟢 Available for Video now</span>
                                </div>
                              </div>
                              <div className="sim-doc-meta">
                                <span>⭐ 4.8 (1200+ ratings)</span>
                                <span>Fee: ₹299</span>
                              </div>
                              <button style={{ background: '#0ea5e9', color: '#fff', fontSize: '0.8rem', padding: '10px', borderRadius: '8px', fontWeight: 'bold', marginTop: '4px' }}>
                                Book Video Consult
                              </button>
                            </div>
                          </div>
                          <div className="sim-screen-footer">
                            <span>🏠</span>
                            <span className="active">📅</span>
                            <span>📄</span>
                            <span>👤</span>
                          </div>
                        </div>
                      )}

                      {/* Video Consultation & E-Prescription */}
                      {simStep === 'consult' && (
                        <div className="page-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                          <div className="sim-screen-header">
                            <span>Video Consultation</span>
                            <span style={{ color: '#ef4444', fontSize: '0.75rem', fontWeight: 'bold' }}>🔴 Live (04:12)</span>
                          </div>
                          <div className="sim-screen-body" style={{ padding: 0 }}>
                            <div className="sim-call-screen">
                              {/* Remote doctor simulation avatar */}
                              <div style={{ fontSize: '4rem' }}>👩‍⚕️</div>
                              
                              <div className="sim-local-feed">
                                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', background: '#334155' }}>🤵</div>
                              </div>

                              <div className="sim-call-controls">
                                <button className="sim-control-btn">🎙️</button>
                                <button className="sim-control-btn">📹</button>
                                <button className="sim-control-btn end">📞</button>
                              </div>
                            </div>

                            <div style={{ padding: '16px' }}>
                              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '6px' }}>Active Prescription Received</h4>
                              <div style={{ background: '#fff', border: '1px solid var(--border)', padding: '12px', borderRadius: '8px', fontSize: '0.75rem' }}>
                                <p style={{ fontWeight: 'bold', color: 'var(--primary)' }}>Prescription #RX240401</p>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Issued by Dr. Ananya Sharma</p>
                                <ul>
                                  <li>• Paracetamol 500mg - 1 tab x 5 days</li>
                                  <li>• Vitamin C 500mg - 1 tab x 10 days</li>
                                </ul>
                                <button style={{ background: '#16a34a', color: '#fff', border: 'none', width: '100%', padding: '8px', borderRadius: '6px', fontWeight: 'bold', marginTop: '10px' }}>
                                  Order All Medicines
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Dispatch & Track Medicines */}
                      {simStep === 'order' && (
                        <div className="page-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                          <div className="sim-screen-header">
                            <span>Track Order #OD240401</span>
                          </div>
                          <div className="sim-screen-body">
                            <div className="sim-live-map" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', fontSize: '0.8rem', color: '#475569' }}>
                              <div className="pulse-map-indicator"></div>
                              <span style={{ fontWeight: 'bold', marginTop: '6px' }}>Rider Out for Delivery</span>
                              <span style={{ fontSize: '0.7rem', color: '#64748b' }}>ETA: 12 Mins (Apollo Gachibowli)</span>
                            </div>

                            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, margin: '8px 0 0 0' }}>Fulfillment Status</h4>
                            <div className="sim-rider-timeline">
                              <div className="sim-timeline-node active">
                                <div className="sim-node-dot">✓</div>
                                <div>
                                  <p style={{ fontWeight: 'bold', margin: 0 }}>Order Confirmed</p>
                                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.7rem' }}>Prescription Schedule H approved</p>
                                </div>
                              </div>
                              <div className="sim-timeline-node active">
                                <div className="sim-node-dot">✓</div>
                                <div>
                                  <p style={{ fontWeight: 'bold', margin: 0 }}>Packed & Dispatched</p>
                                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.7rem' }}>Out from Gachibowli hub</p>
                                </div>
                              </div>
                              <div className="sim-timeline-node last">
                                <div className="sim-node-dot" style={{ background: '#cbd5e1' }}>⏳</div>
                                <div>
                                  <p style={{ fontWeight: 'bold', margin: 0 }}>Delivered</p>
                                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.7rem' }}>Expected by 3:45 PM</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="sim-screen-footer">
                            <span>🏠</span>
                            <span>📅</span>
                            <span>📄</span>
                            <span className="active">🚚</span>
                          </div>
                        </div>
                      )}

                      {/* Family Switcher */}
                      {simStep === 'family' && (
                        <div className="page-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                          <div className="sim-screen-header">
                            <span>Manage Profiles</span>
                          </div>
                          <div className="sim-screen-body">
                            <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>Switch Active Profile</h4>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(14, 165, 233, 0.06)', border: '1px solid #0ea5e9', padding: '12px', borderRadius: '12px', fontSize: '0.8rem' }}>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#cbd5e1', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '1.1rem' }}>🤵</div>
                                  <div>
                                    <p style={{ fontWeight: 'bold', margin: 0 }}>Ramesh Kumar (You)</p>
                                    <p style={{ margin: 0, color: '#0ea5e9', fontSize: '0.7rem', fontWeight: 'bold' }}>Active Owner</p>
                                  </div>
                                </div>
                                <span>✔️</span>
                              </div>

                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', border: '1px solid var(--border)', padding: '12px', borderRadius: '12px', fontSize: '0.8rem' }}>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#cbd5e1', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '1.1rem' }}>👩</div>
                                  <div>
                                    <p style={{ fontWeight: 'bold', margin: 0 }}>Sita Kumar</p>
                                    <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.7rem' }}>Wife</p>
                                  </div>
                                </div>
                                <button style={{ background: '#f1f5f9', fontSize: '0.7rem', padding: '6px 12px', borderRadius: '6px', fontWeight: 'bold' }} onClick={() => alert("Global context switched to Sita's profile! Home screen will now display appointments, prescriptions and medicine dispatch records for Sita.")}>
                                  Switch
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* DPDP Consent Ledger */}
                      {simStep === 'dpdp' && (
                        <div className="page-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                          <div className="sim-screen-header">
                            <span>DPDP Consent Ledger</span>
                          </div>
                          <div className="sim-screen-body">
                            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '2px' }}>Data access granted</h4>
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '12px' }}>You have full control to instantly revoke doctor access to your medical history.</p>
                            
                            <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '12px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.75rem' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                                <span>Dr. Ananya Sharma</span>
                                <span style={{ color: '#16a34a' }}>Active</span>
                              </div>
                              <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)' }}>Purpose: General video consult and report follow up.</p>
                              <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                                <button style={{ background: '#fee2e2', color: '#ef4444', border: 'none', padding: '6px 12px', borderRadius: '6px', fontWeight: 'bold', fontSize: '0.7rem' }} onClick={() => alert("Consent successfully revoked! Dr. Ananya Sharma can no longer access your health records or diagnostic logs.")}>
                                  Revoke Access
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Offline banner caching */}
                      {simStep === 'offline' && (
                        <div className="page-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                          <div className="sim-screen-header">
                            <span>HealthBridge</span>
                            <span style={{ color: '#eab308', fontSize: '0.8rem' }}>⚠️ Offline</span>
                          </div>
                          <div className="offline-banner-yellow">
                            ⚠️ You are offline. Showing cached data.
                          </div>
                          <div className="sim-screen-body">
                            <div className="sim-doctor-card" style={{ opacity: 0.6 }}>
                              <div className="sim-doc-header">
                                <div className="sim-doc-avatar" style={{ background: '#cbd5e1' }}></div>
                                <div className="sim-doc-text">
                                  <h5>Dr. Ananya Sharma</h5>
                                  <p>General Physician (Cached)</p>
                                </div>
                              </div>
                              <button disabled style={{ background: '#cbd5e1', color: '#94a3b8', fontSize: '0.8rem', padding: '10px', borderRadius: '8px', fontWeight: 'bold', cursor: 'not-allowed' }}>
                                Booking Disabled (No Internet)
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              </div>

                {/* Location-Based Pharmacy Match Engine - Custom Full-Width Widescreen GPS Tracker Map (Completely Card-Free!) */}
                <div style={{ marginTop: '48px', paddingTop: '48px', width: '100%' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '48px', alignItems: 'center' }}>
                    
                    {/* Left: Beautiful Dynamic Geographic HUD map representing real-time coordinates (No cards!) */}
                    <div style={{ position: 'relative', overflow: 'hidden', height: '280px', background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '24px' }}>
                      
                      {/* Synchronized Zoom Container */}
                      <div style={{
                        width: '100%',
                        height: '100%',
                        transform: `scale(${mapZoom})`,
                        transition: 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
                        transformOrigin: 'center',
                        position: 'absolute',
                        top: 0,
                        left: 0
                      }}>
                        {/* Map Background with fully integrated routes, points, and labels */}
                        <img src="/map.png" alt="Clinical Pharmacy GPS Coverage Map" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.95, filter: 'brightness(0.98) contrast(1.02)' }} />
                      </div>

                      {/* Manual Zoom Controls (+ / -) */}
                      <div style={{ position: 'absolute', bottom: '20px', right: '20px', display: 'flex', gap: '6px', zIndex: 10 }}>
                        <button onClick={() => setMapZoom(z => Math.min(3.0, z + 0.2))} style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.95)', border: '1px solid #cbd5e1', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', color: 'var(--primary)' }} title="Zoom In">+</button>
                        <button onClick={() => setMapZoom(z => Math.max(1.0, z - 0.2))} style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.95)', border: '1px solid #cbd5e1', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', color: 'var(--primary)' }} title="Zoom Out">-</button>
                      </div>

                    </div>

                    {/* Right: Elegant Typographic content, absolutely no card shapes! */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                      <span style={{ color: '#0ea5e9', fontWeight: 'bold', fontSize: '0.85rem', letterSpacing: '1px', textTransform: 'uppercase' }}>REAL-TIME GPS DISPATCH</span>
                      <h3 style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '2.5rem', margin: 0, lineHeight: '1.2' }}>
                        📍 Location-Based Pharmacy Match Engine
                      </h3>
                      <p style={{ fontSize: '1.12rem', color: '#475569', margin: 0, lineHeight: '1.8' }}>
                        When a consultation concludes and an authorized digital e-prescription is issued, our backend instantly calculates the patient's precise GPS parameters to assign the order to the closest local pharmacy within Hyderabad's Gachibowli district.
                      </p>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '1rem', color: '#475569', paddingTop: '20px', marginTop: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span><strong>Target Storefront Node:</strong></span>
                          <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Apollo Pharmacy, Gachibowli Central</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span><strong>Logistics courier status:</strong></span>
                          <span style={{ color: '#16a34a', fontWeight: 'bold' }}>✓ Schedule H E-Signature Approved</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span><strong>Doorstep Delivery Window:</strong></span>
                          <span style={{ color: '#0ea5e9', fontWeight: 'bold' }}>Dispatched under 20 minutes</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}

            {/* 2. Doctors EHR Console View */}
            {activeSolutionTab === 'doctors' && (
              <div className="page-fade-in">
                <div className="sim-steps-header" style={{ marginBottom: '32px' }}>
                  <span className="section-tag" style={{ color: '#003B5C' }}>FOR REGISTERED PHYSICIANS</span>
                  <h2 className="section-title">Smart EMR & Consultations Console</h2>
                  <p className="about-editorial-p" style={{ marginTop: '12px', fontSize: '1.12rem', color: '#475569', lineHeight: '1.8' }}>
                    Physicians can securely issue NMC-compliant e-prescriptions, manage daily OPD schedules, and review real-time consultation analytics.
                  </p>
                </div>
                
                {/* 3-Column Premium Command Suite Layout */}
                <div className="doctor-portal-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr 1fr', gap: '24px', alignItems: 'start' }}>
                  
                  {/* Column 1: Live OPD Patient Queue */}
                  <div style={{ background: '#fff', border: '1px solid var(--border)', padding: '24px', borderRadius: '24px' }}>
                    <h4 style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.15rem', marginBottom: '16px' }}>
                      📅 Consultation OPD Queue
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                      Manage incoming video consultations and in-clinic waitlists in real time.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {[
                        { time: '10:30 AM', name: 'Sita Kumar (Video)', status: 'Active Consultation' },
                        { time: '11:00 AM', name: 'Amit Verma (Video)', status: 'Pending Waiting Room' },
                        { time: '11:30 AM', name: 'Kiran Reddy (In-Clinic)', status: 'Checked In' }
                      ].map((item, idx) => (
                        <div key={idx} style={{ border: '1px solid var(--border)', borderRadius: '12px', padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                          <div>
                            <span style={{ fontWeight: 'bold', color: 'var(--primary)', fontSize: '0.75rem' }}>{item.time}</span>
                            <h5 style={{ margin: '4px 0 0 0', fontSize: '0.85rem', fontWeight: 700 }}>{item.name}</h5>
                          </div>
                          <span style={{ background: idx === 0 ? '#e0f2fe' : '#f1f5f9', color: idx === 0 ? '#0284c7' : 'var(--text-muted)', fontSize: '0.7rem', fontWeight: 'bold', padding: '4px 8px', borderRadius: '5px' }}>
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: NMC E-Prescription Builder Pad */}
                  <div className="doctor-console-card" style={{ background: '#fff', border: '1px solid var(--border)', padding: '24px', borderRadius: '24px' }}>
                    <div className="console-header-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', marginBottom: '16px' }}>
                      <span style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)' }}>
                        👩‍⚕️ EMR Tele-Prescription Pad
                      </span>
                      <span style={{ background: 'var(--bg-light)', fontSize: '0.75rem', padding: '4px 10px', borderRadius: '5px', color: 'var(--text-muted)' }}>
                        Dr. Ananya Sharma (NMC #98241)
                      </span>
                    </div>
                    
                    <div className="console-body">
                      <div className="prescription-pad-builder">
                        <div className="builder-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                          <div className="form-group-custom">
                            <label style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>Patient ID / Name</label>
                            <input type="text" value="Sita Kumar (Wife profile switch)" readOnly style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.85rem', background: '#f8fafc' }} />
                          </div>
                          <div className="form-group-custom">
                            <label style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>Primary Diagnosis</label>
                            <input type="text" placeholder="e.g. Acute Pharyngitis" defaultValue="Acute Pharyngitis" style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.85rem' }} />
                          </div>
                        </div>

                        <div style={{ paddingTop: '16px' }}>
                          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px', color: 'var(--primary)' }}>Prescribed Medicines</h4>
                          <table className="builder-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                            <thead>
                              <tr style={{ background: 'var(--bg-light)', }}>
                                <th style={{ padding: '8px', textAlign: 'left' }}>Medicine Name</th>
                                <th style={{ padding: '8px', textAlign: 'left' }}>Dosage Frequency</th>
                                <th style={{ padding: '8px', textAlign: 'left' }}>Duration</th>
                                <th style={{ padding: '8px', textAlign: 'center' }}>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {rxMeds.map((med) => (
                                <tr key={med.id} style={{ }}>
                                  <td style={{ padding: '8px' }}>{med.name}</td>
                                  <td style={{ padding: '8px' }}>{med.dosage}</td>
                                  <td style={{ padding: '8px' }}>{med.duration}</td>
                                  <td style={{ padding: '8px', textAlign: 'center' }}>
                                    <button className="btn-remove-med" onClick={() => handleRemoveMed(med.id)} style={{ border: 'none', background: 'transparent', color: '#ef4444', fontSize: '1.2rem', cursor: 'pointer' }}>×</button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="builder-row" style={{ marginTop: '16px', background: 'var(--bg-light)', padding: '16px', borderRadius: '12px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '12px' }}>
                          <div className="form-group-custom">
                            <label style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>Add Medicine</label>
                            <input type="text" placeholder="Medicine Name" value={newMedName} onChange={(e) => setNewMedName(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.85rem' }} />
                          </div>
                          <div className="form-group-custom" style={{ display: 'flex', flexDirection: 'row', gap: '8px', alignItems: 'flex-end' }}>
                            <div style={{ flexGrow: 1 }}>
                              <label style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>Dosage</label>
                              <select value={newMedDosage} onChange={(e) => setNewMedDosage(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.85rem' }}>
                                <option value="1 tab daily">1 tab daily</option>
                                <option value="1 tab twice daily">1 tab twice daily</option>
                                <option value="1 tab every 6h">1 tab every 6h</option>
                              </select>
                            </div>
                            <button className="btn btn-primary" onClick={handleAddMed} style={{ padding: '8px 12px', borderRadius: '8px', height: '36px', border: 'none', background: 'var(--primary)', color: '#fff', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.8rem' }}>
                              + Add
                            </button>
                          </div>
                        </div>

                        <button className="btn btn-primary" style={{ marginTop: '16px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', background: '#00b2a9', border: 'none', padding: '12px', borderRadius: '8px', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => alert("E-Prescription successfully signed and securely synced! Push notification sent to Patient (Sita Kumar) and routed to Apollo pharmacy fulfillment queue based on GPS proximity.")}>
                          🔒 Authenticate & Sign prescription (NMC Verified)
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Column 3: Physician Analytics & Live Payouts */}
                  <div style={{ background: '#fff', border: '1px solid var(--border)', padding: '24px', borderRadius: '24px' }}>
                    <h4 style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.15rem', marginBottom: '16px' }}>
                      📈 Consult Stats & Payouts
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                      Track professional tele-consult earnings and real-time bank settlements instantly.
                    </p>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', borderLeft: '4px solid #16a34a' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Auto-Settled Today</span>
                        <h3 style={{ margin: '4px 0 0 0', fontSize: '1.4rem', fontWeight: 800, color: '#16a34a' }}>₹3,500</h3>
                        <p style={{ margin: '4px 0 0 0', fontSize: '0.7rem', color: 'var(--text-muted)' }}>Settled in Axis Bank A/C ending 9821</p>
                      </div>

                      <div className="earnings-bar-chart" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div className="chart-bar-row">
                          <span className="chart-bar-lbl" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Video Consults</span>
                          <div className="chart-bar-track" style={{ height: '6px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden', margin: '4px 0' }}><div className="chart-bar-fill" style={{ width: '85%', height: '100%', background: '#00b2a9' }}></div></div>
                          <span style={{ fontWeight: 'bold', fontSize: '0.8rem', display: 'block', textAlign: 'right' }}>₹84,000</span>
                        </div>
                        <div className="chart-bar-row">
                          <span className="chart-bar-lbl" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>In-Clinic Sync</span>
                          <div className="chart-bar-track" style={{ height: '6px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden', margin: '4px 0' }}><div className="chart-bar-fill" style={{ width: '45%', height: '100%', background: '#003B5C' }}></div></div>
                          <span style={{ fontWeight: 'bold', fontSize: '0.8rem', display: 'block', textAlign: 'right' }}>₹40,000</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* 3. PG Students Case Forum View */}
            {activeSolutionTab === 'students' && (
              <div className="page-fade-in">
                <div className="sim-steps-header" style={{ marginBottom: '32px' }}>
                  <span className="section-tag" style={{ color: '#00b2a9' }}>FOR GRADUATE STUDY MENTORSHIP</span>
                  <h2 className="section-title">Clinical Discussions & Mock Drills</h2>
                  <p className="about-editorial-p" style={{ marginTop: '12px', fontSize: '1.12rem', color: '#475569', lineHeight: '1.8' }}>
                    Participate in daily clinical prep, analyze rare pathology diagnostic records, and interact directly with verified medical council advisors.
                  </p>
                </div>
                
                {/* Asymmetric Clinical classroom layout (Left 40%, Right 60%) */}
                <div className="pg-students-grid" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1.7fr', gap: '24px', alignItems: 'start' }}>
                  
                  {/* Daily Clinical prepping mock drill poll */}
                  <div className="mock-drill-card" style={{ background: '#fff', border: '1px solid var(--border)', padding: '24px', borderRadius: '24px' }}>
                    <span className="section-tag" style={{ color: '#00b2a9' }}>DAILY CLINICAL MOCK DRILL Prep</span>
                    <h4 style={{ marginTop: '8px', fontSize: '1.15rem', color: 'var(--primary)', fontWeight: 700 }}>Doubt of the Day</h4>
                    <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: '#64748b', marginBottom: '24px' }}>
                      A 45-year-old patient presents with acute, sudden chest tightness radiating to the left shoulder. The ECG reveals ST-segment elevation in leads II, III, and aVF. What is the immediate target coronary artery for intervention?
                    </p>
                    
                    <div className="drill-poll-options" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <button className={`poll-option-btn ${drillAnswer === 'A' ? 'selected' : ''}`} onClick={() => handleVote('A')} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: '#fff', cursor: 'pointer', textAlign: 'left', fontSize: '0.85rem' }}>
                        <span>A) Right Coronary Artery (RCA)</span>
                        {drillAnswer && <span style={{ fontWeight: 'bold' }}>{Math.round(pollVotes.A / (pollVotes.A + pollVotes.B + pollVotes.C + pollVotes.D) * 100)}%</span>}
                      </button>
                      <button className={`poll-option-btn ${drillAnswer === 'B' ? 'selected' : ''}`} onClick={() => handleVote('B')} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: '#fff', cursor: 'pointer', textAlign: 'left', fontSize: '0.85rem' }}>
                        <span>B) Left Anterior Descending (LAD)</span>
                        {drillAnswer && <span style={{ fontWeight: 'bold' }}>{Math.round(pollVotes.B / (pollVotes.A + pollVotes.B + pollVotes.C + pollVotes.D) * 100)}%</span>}
                      </button>
                      <button className={`poll-option-btn ${drillAnswer === 'C' ? 'selected' : ''}`} onClick={() => handleVote('C')} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: '#fff', cursor: 'pointer', textAlign: 'left', fontSize: '0.85rem' }}>
                        <span>C) Left Circumflex (LCx)</span>
                        {drillAnswer && <span style={{ fontWeight: 'bold' }}>{Math.round(pollVotes.C / (pollVotes.A + pollVotes.B + pollVotes.C + pollVotes.D) * 100)}%</span>}
                      </button>
                      <button className={`poll-option-btn ${drillAnswer === 'D' ? 'selected' : ''}`} onClick={() => handleVote('D')} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: '#fff', cursor: 'pointer', textAlign: 'left', fontSize: '0.85rem' }}>
                        <span>D) Left Main Coronary Artery</span>
                        {drillAnswer && <span style={{ fontWeight: 'bold' }}>{Math.round(pollVotes.D / (pollVotes.A + pollVotes.B + pollVotes.C + pollVotes.D) * 100)}%</span>}
                      </button>
                    </div>
                    {drillAnswer && (
                      <div style={{ marginTop: '20px', background: '#f0fdf4', padding: '16px', borderRadius: '12px', fontSize: '0.85rem', border: '1px solid #bbf7d0' }}>
                        <p style={{ color: '#16a34a', fontWeight: 'bold', margin: '0 0 6px 0' }}>✨ Correct Answer: A) Right Coronary Artery (RCA)</p>
                        <p style={{ margin: 0, color: '#475569', lineHeight: '1.4' }}>ST elevation in leads II, III, and aVF is highly indicative of an inferior wall myocardial infarction (MI), which is most commonly supplied by the RCA.</p>
                      </div>
                    )}
                  </div>

                  {/* PG Student Mentorship Case Discussion Hub */}
                  <div className="forum-thread-card" style={{ background: '#fff', border: '1px solid var(--border)', padding: '24px', borderRadius: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <span className="mentor-badge" style={{ background: '#e0f2fe', color: '#0369a1', fontSize: '0.75rem', fontWeight: 'bold', padding: '4px 10px', borderRadius: '5px' }}>Clinical Discussion Thread</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active 15 min ago</span>
                    </div>
                    <h4 style={{ color: 'var(--primary)', fontSize: '1.25rem', fontWeight: 800, lineHeight: 1.3, marginBottom: '8px' }}>
                      Diagnostic Analysis of Rare Pediatric Derm Pathology
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, marginBottom: '16px' }}>
                      Case study posted by Dr. Neha Kapoor (Consulting Dermatologist) discussing atypical eruptions on a 6-year-old child:
                    </p>
                    
                    <div style={{ background: 'var(--bg-light)', border: '1px solid var(--border)', borderRadius: '12px', padding: '16px', marginBottom: '20px', fontSize: '0.85rem' }}>
                      <p style={{ fontStyle: 'italic', color: 'var(--text-dark)', margin: 0 }}>
                        "The lesions present as bilateral, symmetrically distributed papulovesicular plaques on the extensor surfaces of extremities, diagnostic of Gianotti-Crosti Syndrome secondary to acute viral trigger."
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <h5 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Case Replies</h5>
                      <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '0.8rem' }}>
                        <p style={{ fontWeight: 'bold', margin: '0 0 4px 0' }}>Rahul Sen (PG Student, Osmania)</p>
                        <p style={{ margin: 0, color: '#475569' }}>Are oral antihistamines sufficient or should we consider mild topical steroids if itching is acute?</p>
                      </div>
                      <div style={{ background: '#e6f7f6', padding: '12px', borderRadius: '8px', fontSize: '0.8rem', borderLeft: '3px solid #00b2a9' }}>
                        <p style={{ fontWeight: 'bold', margin: '0 0 4px 0', color: '#00b2a9' }}>Dr. Neha Kapoor (Mentor)</p>
                        <p style={{ margin: 0, color: '#475569' }}>Avoid aggressive topical steroids, Rahul. Gianotti-Crosti is self-limiting. Antihistamines and simple emollients are sufficient.</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* 4. Pharmacies Dispensing Logistics Panel */}
            {activeSolutionTab === 'pharmacies' && (
              <div className="page-fade-in">
                <div className="sim-steps-header" style={{ marginBottom: '32px' }}>
                  <span className="section-tag" style={{ color: '#8b5cf6' }}>FOR LICENSED PHARMACISTS</span>
                  <h2 className="section-title">Dynamic Prescription Dispensing Queue</h2>
                  <p className="about-editorial-p" style={{ marginTop: '12px', fontSize: '1.12rem', color: '#475569', lineHeight: '1.8' }}>
                    Process automated e-prescriptions, verify Schedule H drug rules, and dispatch orders to local Gachibowli delivery partners in minutes.
                  </p>
                </div>
                
                {/* Horizontal Stacked Panel Layout (No 2-column card layout split!) */}
                <div className="pharmacy-horizontal-stack" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  
                  {/* Top Panel: Verified Incoming Rx Orders Ledger */}
                  <div className="order-fulfillment-desk" style={{ background: '#fff', border: '1px solid var(--border)', padding: '24px', borderRadius: '24px' }}>
                    <h4 style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.15rem', marginBottom: '16px' }}>
                      📥 Incoming Verified Prescription Queue (Geo-Allocated)
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '16px' }}>
                      Digital orders are dynamically routed to your pharmacy because your storefront is the <strong>nearest matched pharmacy branch</strong> to the patient's real-time coordinates.
                    </p>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div style={{ border: '1px solid var(--border)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                          <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>Order #OD240401</span>
                          <span style={{ color: '#7c3aed', background: '#f3e8ff', fontWeight: 'bold', padding: '4px 10px', borderRadius: '5px', fontSize: '0.75rem' }}>
                            Schedule H Rx Attached (Amoxicillin)
                          </span>
                        </div>
                        
                        <div style={{ fontSize: '0.85rem', color: '#475569', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                          <div>
                            <p style={{ margin: '0 0 4px 0' }}><strong>Patient:</strong> Sita Kumar (Plot 124, Gachibowli - 1.2 km away)</p>
                            <p style={{ margin: '0 0 4px 0' }}><strong>Prescriber:</strong> Dr. Ananya Sharma (NMC #98241)</p>
                          </div>
                          <div>
                            <p style={{ margin: '0 0 4px 0', color: 'var(--text-dark)' }}><strong>Prescribed Items:</strong></p>
                            <p style={{ margin: '0', fontWeight: 'bold', color: 'var(--primary)' }}>Amoxicillin 500mg (10 tabs) • Paracetamol 650mg (10 tabs)</p>
                          </div>
                        </div>

                        <div className="compliance-lock-panel" style={{ marginTop: '8px', background: '#faf5ff', border: '1px solid #e9d5ff', padding: '14px', borderRadius: '12px' }}>
                          <div className="lock-alert-header" style={{ fontWeight: 'bold', color: '#7e22ce', fontSize: '0.8rem' }}>
                            🛡️ ABDM Interoperable Rx Validation Complete
                          </div>
                          <p style={{ fontSize: '0.75rem', color: '#6b21a8', marginTop: '6px', margin: 0, lineHeight: '1.4' }}>
                            NMC cryptographic signature validated against the National Health Registry database. State pharmacy council compliance verified.
                          </p>
                        </div>

                        <button className="btn btn-primary" style={{ background: '#7c3aed', border: 'none', color: '#fff', width: '100%', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem', marginTop: '8px' }} onClick={() => alert("Pharmacist verification e-signed and approved! Packaged medicines matched and handed over to Apollo Courier Rider (assigned delivery time: 14 mins).")}>
                          ✓ E-Sign and Dispatch medicine order
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Panel: Logistics Sync & Partner Onboarding Control */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
                    
                    {/* Card A: Dynamic Location Logistics Map */}
                    <div style={{ background: '#fff', border: '1px solid var(--border)', padding: '24px', borderRadius: '24px' }}>
                      <h4 style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.15rem', marginBottom: '16px' }}>
                        📍 Dynamic Geo-Location Matches
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '16px' }}>
                        Order routing matches the closest pharmacy storefront within Gachibowli Financial District to deliver under 20 minutes.
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {[
                          { name: 'Apollo Pharmacy, Gachibowli Hub (You)', distance: '1.2 km away', stock: '98% in-stock', status: 'Primary Match' },
                          { name: 'MedPlus Pharmacy, Hitech Central', distance: '2.5 km away', stock: '85% in-stock', status: 'Secondary Match' }
                        ].map((hub, idx) => (
                          <div key={idx} style={{ border: '1px solid var(--border)', borderRadius: '12px', padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                            <div>
                              <h5 style={{ margin: 0, fontWeight: 700 }}>{hub.name}</h5>
                              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{hub.distance} • {hub.stock}</span>
                            </div>
                            <span style={{ color: idx === 0 ? '#10b981' : 'var(--text-muted)', fontWeight: 'bold', fontSize: '0.75rem' }}>{hub.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Card B: Partner Onboarding Sync Control */}
                    <div style={{ background: '#fff', border: '1px solid var(--border)', padding: '24px', borderRadius: '24px' }}>
                      <h4 style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.15rem', marginBottom: '16px' }}>
                        ⚙️ Store License & API Inventory Sync
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '16px' }}>
                        To unlock digital e-prescription orders and dynamic location matches:
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem', color: '#475569' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <span>✓</span>
                          <span>Onboard your State Pharmacy Council verified registration drug license.</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <span>✓</span>
                          <span>Link your live billing software inventory API to push automatic stock updates.</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <span>✓</span>
                          <span>Configure direct settlement bank node details for immediate payouts.</span>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            )}

            {/* 5. Hospitals/Clinics Portal View */}
            {activeSolutionTab === 'hospitals' && (
              <div className="page-fade-in">
                <div className="sim-steps-header" style={{ marginBottom: '40px' }}>
                  <span className="section-tag" style={{ color: '#eab308' }}>FOR HOSPITALS & CLINICS</span>
                  <h2 className="section-title">Central Hospital Operations & Stakeholder Coordination Hub</h2>
                  <p className="about-editorial-p" style={{ marginTop: '12px', fontSize: '1.12rem', color: '#475569', lineHeight: '1.8' }}>
                    Hospitals act as the primary operational coordinator, unifying patients, doctors, graduate PG observers, and pharmacy supply chains under a secure ABDM-compliant clinical network.
                  </p>
                </div>
                
                {/* Advanced Multi-Dimensional Operations Flowchart & Telemetry Layout */}
                <div className="hospital-flowchart-container" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  
                  {/* Central Core Control Panel */}
                  <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#fff', border: '1px solid #334155', padding: '32px', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'rgba(234, 179, 8, 0.1)', borderRadius: '50%' }}></div>
                    <span className="section-tag" style={{ color: '#eab308' }}>SYSTEM INTEGRATOR CENTRAL COMMAND</span>
                    <h3 style={{ color: '#fff', fontSize: '1.6rem', fontWeight: 800, margin: '8px 0 12px 0' }}>🏥 Hospital Operational Core</h3>
                    <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '0.95rem', color: '#cbd5e1', lineHeight: '1.6' }}>
                      Our centralized dashboard coordinates and matches all stakeholder groups. When a patient registers, the core updates shift rosters, syncs pharmacist inventory, and unlocks training cases in real time.
                    </p>
                  </div>

                  {/* HIGH-FIDELITY TELEMETRY DASHBOARD PANEL (EXTRA RELATED CONTENT & UI STYLES) */}
                  <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '24px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px' }}>
                      <div>
                        <h4 style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.2rem', margin: 0 }}>📊 Hospital Live Administration Telemetry</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Real-time synchronization stats across emergency wards, clinical units, and diagnostic hardware.</p>
                      </div>
                      <span style={{ background: '#dcfce7', color: '#15803d', fontWeight: 'bold', padding: '6px 12px', borderRadius: '8px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span className="status-dot-pulse green"></span> Live Server Node Sync
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                      
                      {/* Sub-Panel 1: Critical Care Bed Availability Matrix */}
                      <div style={{ background: 'var(--bg-light)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px' }}>
                        <h5 style={{ margin: '0 0 12px 0', fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          🛏️ Bed Availability Matrix
                        </h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>ICU Critical Beds:</span>
                            <span style={{ fontWeight: 'bold', color: '#16a34a' }}>4 Available / 12 Total</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>Emergency Triage:</span>
                            <span style={{ fontWeight: 'bold', color: '#ea580c' }}>1 Available / 8 Total</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>Isolation Ward:</span>
                            <span style={{ fontWeight: 'bold', color: '#ef4444' }}>0 Available / 15 Total</span>
                          </div>
                        </div>
                      </div>

                      {/* Sub-Panel 2: Diagnostic Machine Status Sync */}
                      <div style={{ background: 'var(--bg-light)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px' }}>
                        <h5 style={{ margin: '0 0 12px 0', fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          ⚙️ Clinical Hardware Node Sync
                        </h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>MRI 1.5T Scanner Node:</span>
                            <span style={{ color: '#16a34a', fontWeight: 'bold' }}>🟢 Active & Synced</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>CT Multislice Node:</span>
                            <span style={{ color: '#16a34a', fontWeight: 'bold' }}>🟢 Ready (Triage)</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>Digital X-Ray Desk:</span>
                            <span style={{ color: '#16a34a', fontWeight: 'bold' }}>🟢 Online & Linked</span>
                          </div>
                        </div>
                      </div>

                      {/* Sub-Panel 3: Real-time ABDM Compliance Ratios */}
                      <div style={{ background: 'var(--bg-light)', border: '1px solid var(--border)', borderRadius: '16px', padding: '20px' }}>
                        <h5 style={{ margin: '0 0 12px 0', fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          📈 Live Intake Analytics
                        </h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.8rem' }}>
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                              <span>ABHA Digital Check-In Rate:</span>
                              <span style={{ fontWeight: 'bold' }}>94%</span>
                            </div>
                            <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                              <div style={{ width: '94%', height: '100%', background: '#eab308' }}></div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>Avg Wait Time reduction:</span>
                            <span style={{ fontWeight: 'bold', color: '#16a34a' }}>-88 minutes</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                  
                  {/* Widescreen Central Operations Split-Screen Photographic Showcase (Zero Cards & Zero Boxes!) */}
                  <div className="hospital-pathway-container" style={{ margin: '40px 0 56px 0' }}>
                    
                    {/* CSS styles to handle grid columns on mobile viewports */}
                    <style>{`
                      .hospital-split-grid {
                        display: grid;
                        grid-template-columns: 1.15fr 0.85fr;
                        gap: 40px;
                        align-items: center;
                      }
                      @media (max-width: 768px) {
                        .hospital-split-grid {
                          grid-template-columns: 1fr !important;
                          gap: 32px;
                        }
                      }
                    `}</style>

                    <div className="hospital-split-grid">
                      
                      {/* Left: Professional Photographic Showcase of the Clinical Facility command center */}
                      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '24px', height: '360px', boxShadow: '0 12px 30px rgba(0,0,0,0.06)' }}>
                        <img 
                          src={hospitalBuildingImg} 
                          alt="HealthBridge Clinical Central Facility" 
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
                        />
                        
                        {/* Central HUD Command Badges */}
                        <div style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(8px)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.75rem', color: '#fff', fontWeight: 'bold', border: '1px solid rgba(255,255,255,0.1)' }}>
                          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2dd4bf', boxShadow: '0 0 10px #2dd4bf', animation: 'pulse-core 2s infinite' }}></span>
                          📡 CENTRAL OPERATIONAL HQ - ONLINE
                        </div>

                        <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(12px)', padding: '16px 20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.5)' }}>
                          <h5 style={{ margin: '0 0 4px 0', fontSize: '0.95rem', fontWeight: 'bold', color: 'var(--primary)' }}>🏥 Central Hospital Operations Core</h5>
                          <p style={{ margin: 0, fontSize: '0.78rem', color: '#64748b', lineHeight: '1.4' }}>
                            Coordinates and matches patients, physicians, observer PG students, and local logistics pharmacy hubs in real time.
                          </p>
                        </div>
                      </div>

                      {/* Right: Premium Editorial Text Breakdown with Dynamic Linker Node (No boxes or card outlines!) */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <span style={{ color: '#00b2a9', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '0.8px', textTransform: 'uppercase' }}>COORDINATION HUBS</span>
                        <h3 style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.6rem', margin: 0 }}>
                          🔗 Stakeholder Coordination Hub
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0, lineHeight: '1.6' }}>
                          Arriving checkout parameters dynamically query specialized consulting waitlists, roster shift ledgers, and inventory vectors.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.85rem', color: '#475569' }}>
                          <div style={{ display: 'flex', gap: '10px' }}>
                            <span style={{ color: '#0ea5e9', fontWeight: 'bold' }}>1.</span>
                            <span><strong>Patient Intake Gateway:</strong> Link national 14-digit ABHA validation gates to bypass manual reception desks.</span>
                          </div>
                          <div style={{ display: 'flex', gap: '10px' }}>
                            <span style={{ color: '#00b2a9', fontWeight: 'bold' }}>2.</span>
                            <span><strong>Physician Shift Scheduler:</strong> Dynamic balance of waitlists straight to active consultation schedules.</span>
                          </div>
                          <div style={{ display: 'flex', gap: '10px' }}>
                            <span style={{ color: '#a855f7', fontWeight: 'bold' }}>3.</span>
                            <span><strong>Observership Hub:</strong> Anonymized clinical log feeds scrubbed securely under strict DPDP consent regulations.</span>
                          </div>
                          <div style={{ display: 'flex', gap: '10px' }}>
                            <span style={{ color: '#10b981', fontWeight: 'bold' }}>4.</span>
                            <span><strong>Pharmacy Desk Sync:</strong> Seamless dispatch of e-prescriptions directly to Gachibowli logistics riders.</span>
                          </div>
                        </div>

                        {/* Flat borderless ABHA Checker inline */}
                        <div style={{ paddingTop: '16px', marginTop: '4px' }}>
                          <p style={{ margin: '0 0 8px 0', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary)' }}>⚡ ABDM Gateway Portal Simulator:</p>
                          {abhaLinked ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem' }}>
                              <span style={{ color: '#16a34a', fontWeight: 'bold' }}>
                                ✓ Profile Linked Successfully ({abhaId})
                              </span>
                              <button style={{ background: 'none', border: 'none', color: '#ef4444', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontSize: '0.8rem' }} onClick={() => {setAbhaLinked(false); setAbhaId('');}}>Disconnect</button>
                            </div>
                          ) : (
                            <form onSubmit={handleAbhaSubmit} style={{ display: 'flex', gap: '10px' }}>
                              <input type="text" placeholder="Enter ABHA Address (e.g. 12345678901234)" value={abhaId} onChange={(e) => setAbhaId(e.target.value)} style={{ flex: 1, padding: '8px 0', fontSize: '0.85rem', background: 'none', border: 'none', outline: 'none', color: 'var(--text-dark)' }} />
                              <button type="submit" style={{ background: '#eab308', border: 'none', color: '#fff', padding: '6px 14px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer' }}>
                                {abhaChecking ? "Syncing..." : "Link Profile"}
                              </button>
                            </form>
                          )}
                          {abhaError && <p style={{ color: '#ef4444', fontSize: '0.75rem', margin: '6px 0 0 0' }}>{abhaError}</p>}
                        </div>

                      </div>

                    </div>
                  </div>

                  {/* CLINICAL CORE INTEGRATION LEDGER REGISTRY TABLE (COMPLETELY CARD-FREE & HIGH FIDELITY!) */}
                  <div style={{ marginTop: '24px' }}>
                    <h3 style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.5rem', marginBottom: '12px', textAlign: 'center' }}>
                      📑 Enterprise Integration Registry
                    </h3>
                    <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '24px', maxWidth: '600px', margin: '0 auto 24px auto' }}>
                      Review automated clinical systems, departmental nodes, and compliance audit log synchronizations.
                    </p>

                    <div style={{ overflowX: 'auto', background: '#fff', border: '1px solid var(--border)', borderRadius: '20px' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                        <thead>
                          <tr style={{ background: '#f8fafc', }}>
                            <th style={{ padding: '16px 20px', fontWeight: 'bold', color: 'var(--primary)', width: '22%' }}>SYSTEM MODULE</th>
                            <th style={{ padding: '16px 20px', fontWeight: 'bold', color: 'var(--primary)', width: '18%' }}>INTEGRATION NODE</th>
                            <th style={{ padding: '16px 20px', fontWeight: 'bold', color: 'var(--primary)', width: '45%' }}>OPERATIONAL WORKFLOW SUMMARY</th>
                            <th style={{ padding: '16px 20px', fontWeight: 'bold', color: 'var(--primary)', width: '15%', textAlign: 'right' }}>NODE STATUS</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ }}>
                            <td style={{ padding: '18px 20px', fontWeight: 'bold', color: 'var(--primary)' }}>🔄 Bed Allocation & Ward Sync</td>
                            <td style={{ padding: '18px 20px', color: '#0ea5e9', fontWeight: 'bold' }}>AUTOMATED INT-CORE</td>
                            <td style={{ padding: '18px 20px', color: '#64748b', lineHeight: '1.5' }}>
                              Integrates directly with emergency triage rooms. Once patient check-in is complete, the operational core auto-assigns vacant beds to ward registers.
                            </td>
                            <td style={{ padding: '18px 20px', textAlign: 'right', fontWeight: 'bold', color: '#16a34a' }}>🟢 100% Synced</td>
                          </tr>
                          <tr style={{ }}>
                            <td style={{ padding: '18px 20px', fontWeight: 'bold', color: 'var(--primary)' }}>🛡️ NMC Audit Trial & Ledger</td>
                            <td style={{ padding: '18px 20px', color: '#7c3aed', fontWeight: 'bold' }}>ABDM SECURE HASH</td>
                            <td style={{ padding: '18px 20px', color: '#64748b', lineHeight: '1.5' }}>
                              Archives all consult transcripts, clinical details, and e-prescriptions in a tamper-proof encrypted log, compliant with NMC directives and medical insurance audits.
                            </td>
                            <td style={{ padding: '18px 20px', textAlign: 'right', fontWeight: 'bold', color: '#7c3aed' }}>🟢 Active Audit</td>
                          </tr>
                          <tr>
                            <td style={{ padding: '18px 20px', fontWeight: 'bold', color: 'var(--primary)' }}>📊 Multi-Specialty Console</td>
                            <td style={{ padding: '18px 20px', color: '#00b2a9', fontWeight: 'bold' }}>CLINICAL DEPT SYNC</td>
                            <td style={{ padding: '18px 20px', color: '#64748b', lineHeight: '1.5' }}>
                              Supports unique operational console configurations across cardiology, dermatology, oncology, orthopedics, and pediatric units within a single license.
                            </td>
                            <td style={{ padding: '18px 20px', textAlign: 'right', fontWeight: 'bold', color: '#00b2a9' }}>🟢 5 Wards Live</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  
                </div>
              </div>
            )}

          </div>

          {/* Solutions Page FAQs */}
          <div className="container" style={{ marginTop: '40px' }}>
            <div className="faq-accordion-container">
              <h3 style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.5rem', marginBottom: '32px', textAlign: 'center' }}>
                Solutions Frequently asked questions
              </h3>
              
              <div className="faq-accordion-list">
                {[
                  { q: "How does NMC registration verification work for doctors?", a: "Every joining physician must supply their registered medical council license number, which we cross-reference against the National Medical Commission (NMC) public registry before onboarding." },
                  { q: "Is the patient's health data safe under the DPDP Act?", a: "Yes. HealthBridge is architected from the ground up to be DPDP Act compliant. Consent is granular, audit-logged, and patients can revoke sharing permissions anytime via their DPDP Consent Ledger." },
                  { q: "How are Schedule H prescriptions verified for pharmacy orders?", a: "Schedule H medicines require registered pharmacist verification. When ordered, our Gachibowli-certified pharmacy team reviews the e-signature before packaging and dispatch." },
                  { q: "Can PG Students access real case discussion directories?", a: "PG Students can browse and discuss anonymized, clinically validated case histories under the supervision of verified senior consulting mentors." },
                  { q: "How does the profile switching work for family members?", a: "Patients can manage multiple family members from their primary profile. Switching accounts swaps the global context to show the correct appointments, reports, and medication histories." },
                  { q: "What happens if the app goes offline mid-consultation?", a: "The app drops into Offline Mode, displaying a cached view of recent prescriptions. If an active video call is disconnected, scheduling status is preserved and resumes once the connection is restored." }
                ].map((faq, idx) => (
                  <div className={`faq-acc-item ${faqExpanded[idx] ? 'active' : ''} ${idx === 5 ? 'last' : ''}`} key={idx}>
                    <button className="faq-acc-header" onClick={() => toggleFaq(idx)}>
                      <span>{faq.q}</span>
                      <span className="faq-acc-toggle">+</span>
                    </button>
                    <div className="faq-acc-content">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------
         C. Platform Ecosystem View
         -------------------------------------------------------------------------- */}
      {currentPage === 'ecosystem' && (
        <div className="page-fade-in ecosystem-page-container">
          <div className="container">
            <div className="solutions-header-hero" style={{ marginBottom: '24px' }}>
              <span className="section-tag">CONNECTED INTERACTIVE NETWORKS</span>
              <h1>HealthBridge Connected Ecosystem</h1>
              <p>Explore how different entities in healthcare interact with each other and learn what specific clinical benefits they exchange through our unified medical core engine.</p>
            </div>

            <div className="ecosystem-visualizer-card">
              <div className="eco-visual-split">
                
                {/* SVG Relationship Node Map */}
                <div className="eco-map-wrapper">
                  <svg className="eco-svg-lines" viewBox="0 0 500 500">
                    {/* SVG Relationship Paths */}
                    <line x1="250" y1="250" x2="250" y2="70"  className={`relation-line ${ecoSelectedNode === 'patients' ? 'active' : ''}`} />
                    <line x1="250" y1="250" x2="80"  y2="200" className={`relation-line ${ecoSelectedNode === 'doctors' ? 'active' : ''}`} />
                    <line x1="250" y1="250" x2="150" y2="390" className={`relation-line ${ecoSelectedNode === 'students' ? 'active' : ''}`} />
                    <line x1="250" y1="250" x2="350" y2="390" className={`relation-line ${ecoSelectedNode === 'pharmacies' ? 'active' : ''}`} />
                    <line x1="250" y1="250" x2="420" y2="200" className={`relation-line ${ecoSelectedNode === 'hospitals' ? 'active' : ''}`} />
                  </svg>

                  <div className="eco-nodes-grid">
                    {/* Central Core */}
                    <div className="eco-node-item core-node">
                      <LogoIcon />
                      <span>Medical Core</span>
                    </div>

                    {/* Nodes */}
                    <div className={`eco-node-item node-patients ${ecoSelectedNode === 'patients' ? 'active' : ''}`} onClick={() => setEcoSelectedNode('patients')}>
                      <span>🤵 Patients</span>
                    </div>
                    <div className={`eco-node-item node-doctors ${ecoSelectedNode === 'doctors' ? 'active' : ''}`} onClick={() => setEcoSelectedNode('doctors')}>
                      <span>👩‍⚕️ Doctors</span>
                    </div>
                    <div className={`eco-node-item node-students ${ecoSelectedNode === 'students' ? 'active' : ''}`} onClick={() => setEcoSelectedNode('students')}>
                      <span>📖 Students</span>
                    </div>
                    <div className={`eco-node-item node-pharmacies ${ecoSelectedNode === 'pharmacies' ? 'active' : ''}`} onClick={() => setEcoSelectedNode('pharmacies')}>
                      <span>💊 Pharmacies</span>
                    </div>
                    <div className={`eco-node-item node-hospitals ${ecoSelectedNode === 'hospitals' ? 'active' : ''}`} onClick={() => setEcoSelectedNode('hospitals')}>
                      <span>🏥 Hospitals</span>
                    </div>
                  </div>
                </div>

                {/* Exchanged Value benefits card */}
                <div className="eco-details-card">
                  {ecoSelectedNode === 'patients' && (
                    <div className="page-fade-in">
                      <h3>🤵 Patients Interaction & Benefits</h3>
                      <p style={{ marginBottom: '20px' }}>
                        Patients sit at the center of the HealthBridge network. Through direct integrations, you interact dynamically with verified clinic physicians, coordinate doorstep medicine orders, and check in securely at local Hyderabad hospitals.
                      </p>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', margin: '20px 0', textAlign: 'center' }}>
                        <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                          <span style={{ fontSize: '1.4rem' }}>👨‍⚕️</span>
                          <h6 style={{ margin: '6px 0 2px 0', fontSize: '0.8rem', color: '#00b2a9' }}>Consults</h6>
                          <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>1 Active</span>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                          <span style={{ fontSize: '1.4rem' }}>💊</span>
                          <h6 style={{ margin: '6px 0 2px 0', fontSize: '0.8rem', color: '#eab308' }}>Prescriptions</h6>
                          <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>3 Synced</span>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                          <span style={{ fontSize: '1.4rem' }}>🏥</span>
                          <h6 style={{ margin: '6px 0 2px 0', fontSize: '0.8rem', color: '#ec4899' }}>Linked ABHA</h6>
                          <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Verified</span>
                        </div>
                      </div>

                      <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', margin: '16px 0 8px 0' }}>Core Benefits</h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div className="benefit-pill">✓ NMC verified clinic doctors & safe diagnostic records</div>
                        <div className="benefit-pill">✓ Automatic digital prescriptions fulfillment routing to local Gachibowli pharmacies</div>
                        <div className="benefit-pill">✓ Direct control over personal health data via the DPDP Consent Ledger</div>
                      </div>
                    </div>
                  )}

                  {ecoSelectedNode === 'doctors' && (
                    <div className="page-fade-in">
                      <h3>👩‍⚕️ Doctors Interaction & Benefits</h3>
                      <p style={{ marginBottom: '16px' }}>
                        Doctors collaborate directly with patients, check digital records in real-time, and mentor medical students on rare pathology cases.
                      </p>

                      <div className="eco-charts-grid">
                        <div className="eco-custom-pie-wrapper">
                          <svg width="140" height="140" viewBox="0 0 140 140" className="eco-pie-chart-circle">
                            {/* Circumference = 2 * Math.PI * 50 = 314.16 */}
                            {/* Slice 1: Teleconsultations (45%) -> length 141.37, offset 0 */}
                            <circle cx="70" cy="70" r="50" fill="transparent" stroke="#00b2a9" strokeWidth="24"
                              strokeDasharray="141.37 172.79" strokeDashoffset="0"
                              className={`eco-pie-slice ${ecoDocSlice === 0 ? 'active' : ''}`}
                              onClick={() => setEcoDocSlice(0)} />
                            
                            {/* Slice 2: Hospital OPD Shifts (35%) -> length 109.96, offset -141.37 */}
                            <circle cx="70" cy="70" r="50" fill="transparent" stroke="#eab308" strokeWidth="24"
                              strokeDasharray="109.96 204.2" strokeDashoffset="-141.37"
                              className={`eco-pie-slice ${ecoDocSlice === 1 ? 'active' : ''}`}
                              onClick={() => setEcoDocSlice(1)} />

                            {/* Slice 3: Mentorship (10%) -> length 31.42, offset -251.33 */}
                            <circle cx="70" cy="70" r="50" fill="transparent" stroke="#7c3aed" strokeWidth="24"
                              strokeDasharray="31.42 282.74" strokeDashoffset="-251.33"
                              className={`eco-pie-slice ${ecoDocSlice === 2 ? 'active' : ''}`}
                              onClick={() => setEcoDocSlice(2)} />

                            {/* Slice 4: Audits & Compliance (10%) -> length 31.42, offset -282.75 */}
                            <circle cx="70" cy="70" r="50" fill="transparent" stroke="#ec4899" strokeWidth="24"
                              strokeDasharray="31.42 282.74" strokeDashoffset="-282.75"
                              className={`eco-pie-slice ${ecoDocSlice === 3 ? 'active' : ''}`}
                              onClick={() => setEcoDocSlice(3)} />
                          </svg>
                          <div style={{ position: 'absolute', fontSize: '0.8rem', fontWeight: 'bold' }}>
                            {ecoDocSlice === 0 && '45% Tele'}
                            {ecoDocSlice === 1 && '35% OPD'}
                            {ecoDocSlice === 2 && '10% Mentor'}
                            {ecoDocSlice === 3 && '10% Audit'}
                          </div>
                        </div>

                        <div className="eco-chart-legends">
                          <div className={`chart-legend-row ${ecoDocSlice === 0 ? 'active' : ''}`} onClick={() => setEcoDocSlice(0)}>
                            <span className="legend-color-dot" style={{ background: '#00b2a9' }}></span>
                            <div style={{ fontSize: '0.78rem' }}>
                              <strong>Teleconsultations (45%)</strong>
                              <span style={{ display: 'block', color: 'rgba(255,255,255,0.6)' }}>Integrated NMC signature</span>
                            </div>
                          </div>
                          <div className={`chart-legend-row ${ecoDocSlice === 1 ? 'active' : ''}`} onClick={() => setEcoDocSlice(1)}>
                            <span className="legend-color-dot" style={{ background: '#eab308' }}></span>
                            <div style={{ fontSize: '0.78rem' }}>
                              <strong>OPD Shift Load (35%)</strong>
                              <span style={{ display: 'block', color: 'rgba(255,255,255,0.6)' }}>Direct ABHA records pull</span>
                            </div>
                          </div>
                          <div className={`chart-legend-row ${ecoDocSlice === 2 ? 'active' : ''}`} onClick={() => setEcoDocSlice(2)}>
                            <span className="legend-color-dot" style={{ background: '#7c3aed' }}></span>
                            <div style={{ fontSize: '0.78rem' }}>
                              <strong>PG Mentorship (10%)</strong>
                              <span style={{ display: 'block', color: 'rgba(255,255,255,0.6)' }}>Pathology case studies</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div style={{ marginTop: '16px', background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', fontSize: '0.8rem', borderLeft: '3px solid #00b2a9' }}>
                        {ecoDocSlice === 0 && <span>💻 <strong>Teleconsultations detail:</strong> Certified e-prescriptions dynamically validate Schedule H checks and instantly route dispatch logistics to pharmacy centers.</span>}
                        {ecoDocSlice === 1 && <span>🏥 <strong>OPD Shifts detail:</strong> Linked 14-digit ABHA registries authorize immediate clinical health history retrieval, reducing check-in latency by 90%.</span>}
                        {ecoDocSlice === 2 && <span>🎓 <strong>PG Mentorship detail:</strong> Consulting mentors review diagnostic doubt drills, supporting OS/MIMS students with real case protocol training.</span>}
                        {ecoDocSlice === 3 && <span>🛡️ <strong>Compliance details:</strong> Auditing of patient ledger revokes, NMC council license validation status, and secure clinic registry.</span>}
                      </div>
                    </div>
                  )}

                  {ecoSelectedNode === 'students' && (
                    <div className="page-fade-in">
                      <h3>📖 PG Students Interaction & Workload</h3>
                      <p style={{ marginBottom: '16px' }}>
                        Medical postgraduates connect directly with verified senior mentors, interact in discussion rooms, and review real case logs synced under ABDM registries.
                      </p>

                      <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '8px' }}>
                          <span>Mentorship Workload workload</span>
                          <strong style={{ color: '#00b2a9' }}>{ecoStudentHours} hours / week</strong>
                        </div>
                        <input type="range" min="5" max="40" step="5" value={ecoStudentHours} onChange={(e) => setEcoStudentHours(parseInt(e.target.value))} style={{ width: '100%', accentColor: '#00b2a9', cursor: 'pointer' }} />
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '14px', fontSize: '0.78rem', textAlign: 'center' }}>
                          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '8px', borderRadius: '8px' }}>
                            <span style={{ display: 'block', color: 'rgba(255,255,255,0.6)' }}>Case studies Unlocked</span>
                            <strong>{Math.floor(ecoStudentHours * 1.5)} active records</strong>
                          </div>
                          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '8px', borderRadius: '8px' }}>
                            <span style={{ display: 'block', color: 'rgba(255,255,255,0.6)' }}>Senior Mentors Available</span>
                            <strong>{Math.floor(ecoStudentHours / 3) + 1} specialists</strong>
                          </div>
                        </div>
                      </div>

                      <div className="eco-student-rel-grid">
                        <div className="student-rel-node">
                          <span className="student-rel-icon">👩‍🏫</span>
                          <div>
                            <h5 style={{ fontSize: '0.85rem', margin: 0, fontWeight: 700 }}>Senior Mentors</h5>
                            <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)' }}>12+ Osmania/NIMS experts</span>
                          </div>
                        </div>
                        <div className="student-rel-node">
                          <span className="student-rel-icon">👥</span>
                          <div>
                            <h5 style={{ fontSize: '0.85rem', margin: 0, fontWeight: 700 }}>Peer Groups</h5>
                            <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)' }}>500+ student discussions</span>
                          </div>
                        </div>
                        <div className="student-rel-node">
                          <span className="student-rel-icon">📂</span>
                          <div>
                            <h5 style={{ fontSize: '0.85rem', margin: 0, fontWeight: 700 }}>EHR Case Logs</h5>
                            <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)' }}>Anonymized ABDM records</span>
                          </div>
                        </div>
                        <div className="student-rel-node" onClick={() => alert("Connecting to HealthBridge medical libraries node...")} style={{ cursor: 'pointer' }}>
                          <span className="student-rel-icon">📖</span>
                          <div>
                            <h5 style={{ fontSize: '0.85rem', margin: 0, fontWeight: 700 }}>ABDM Libraries</h5>
                            <span style={{ fontSize: '0.72rem', color: '#00b2a9', fontWeight: 'bold' }}>50+ unlocked →</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {ecoSelectedNode === 'pharmacies' && (
                    <div className="page-fade-in">
                      <h3>💊 Pharmacies Benefits & Dispatch Latency</h3>
                      <p style={{ marginBottom: '16px' }}>
                        Pharmacies receive digitally verified, signed prescriptions directly from NMC physician EMR desks, mitigating manual errors and accelerating courier dispatches.
                      </p>

                      {/* Interactive CSS Latency Graph comparing Traditional Rx vs HealthBridge */}
                      <div className="eco-latency-chart">
                        <h5 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', margin: 0 }}>Fulfillment Latency Comparison</h5>
                        
                        <div className="latency-bar-item">
                          <span className="latency-bar-label">Traditional Paper Rx</span>
                          <div className="latency-bar-track">
                            <div className="latency-bar-fill" style={{ width: '100%', background: '#ef4444' }}></div>
                          </div>
                          <span className="latency-bar-value" style={{ color: '#ef4444' }}>45 Min</span>
                        </div>
                        
                        <div className="latency-bar-item">
                          <span className="latency-bar-label">HealthBridge E-Rx</span>
                          <div className="latency-bar-track">
                            <div className="latency-bar-fill" style={{ width: '8%', background: '#00b2a9' }}></div>
                          </div>
                          <span className="latency-bar-value" style={{ color: '#00b2a9' }}>3.5 Min</span>
                        </div>

                        <div className="latency-bar-item">
                          <span className="latency-bar-label">Doorstep Delivery</span>
                          <div className="latency-bar-track">
                            <div className="latency-bar-fill" style={{ width: '48%', background: '#eab308' }}></div>
                          </div>
                          <span className="latency-bar-value" style={{ color: '#eab308' }}>22 Min</span>
                        </div>
                      </div>

                      <button className="btn btn-primary" style={{ width: '100%', marginTop: '20px', background: '#00b2a9', justifyContent: 'center' }}
                        onClick={() => alert("Direct logistics query:\nApollo Pharmacy Hub Gachibowli -> 1.2 km away.\nActive courier: Ramesh Yadav.\nSchedule H audit: Approved.")}>
                        ⚡ Run simulated courier query
                      </button>
                    </div>
                  )}

                  {ecoSelectedNode === 'hospitals' && (
                    <div className="page-fade-in">
                      <h3>🏥 Hospitals Connectivity Lanes</h3>
                      <p style={{ marginBottom: '16px' }}>
                        Hospital networks link patient records directly, schedule clinic rosters, and authorize e-prescription sync lanes. Click on a data flow lane below to highlight the path!
                      </p>

                      <div className="eco-hospital-pipeline">
                        <div className={`pipeline-connection-lane ${ecoHospitalLane === 'abha' ? 'active' : ''}`} onClick={() => setEcoHospitalLane('abha')}>
                          <div className="pipeline-node-point">
                            <span>👤</span>
                            <div style={{ fontSize: '0.78rem', textLeft: 'left' }}>
                              <strong>Patient ABHA Auth Flow</strong>
                              <span style={{ display: 'block', color: 'rgba(255,255,255,0.6)' }}>Patient ⟶ ABDM Registry ⟶ OPD Counter</span>
                            </div>
                          </div>
                          <span className="pipeline-arrow-flow">➤➤</span>
                        </div>

                        <div className={`pipeline-connection-lane ${ecoHospitalLane === 'emr' ? 'active' : ''}`} onClick={() => setEcoHospitalLane('emr')}>
                          <div className="pipeline-node-point">
                            <span>📝</span>
                            <div style={{ fontSize: '0.78rem', textLeft: 'left' }}>
                              <strong>NMC EMR Prescription Sync Lane</strong>
                              <span style={{ display: 'block', color: 'rgba(255,255,255,0.6)' }}>Doctor EMR ⟶ Hospital Node ⟶ Pharmacy Network</span>
                            </div>
                          </div>
                          <span className="pipeline-arrow-flow">➤➤</span>
                        </div>

                        <div className={`pipeline-connection-lane ${ecoHospitalLane === 'roster' ? 'active' : ''}`} onClick={() => setEcoHospitalLane('roster')}>
                          <div className="pipeline-node-point">
                            <span>🏥</span>
                            <div style={{ fontSize: '0.78rem', textLeft: 'left' }}>
                              <strong>OPD Doctor Shift Scheduling</strong>
                              <span style={{ display: 'block', color: 'rgba(255,255,255,0.6)' }}>Clinical Coordinator ⟶ Live Roster Logs</span>
                            </div>
                          </div>
                          <span className="pipeline-arrow-flow">➤➤</span>
                        </div>
                      </div>

                      <div style={{ marginTop: '16px', background: 'rgba(234, 179, 8, 0.05)', padding: '12px', borderLeft: '3px solid #eab308', borderRadius: '8px', fontSize: '0.8rem' }}>
                        {ecoHospitalLane === 'abha' && <span>🔐 <strong>Auth Flow active:</strong> Highlighting patient record linkage lane. 14-digit ABHA validation queries NHA registry in 400ms.</span>}
                        {ecoHospitalLane === 'emr' && <span>🛡️ <strong>EMR Sync active:</strong> Highlighting NMC e-prescription pathway. Cryptographic hash is checked and securely pushed to Apollo hubs.</span>}
                        {ecoHospitalLane === 'roster' && <span>📅 <strong>OPD Roster active:</strong> Highlighting shifts logger. Syncs live consultation OPD counters and coordinates appointments.</span>}
                      </div>
                    </div>
                  )}

                </div>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------
         D. Blog Page View (Highly Rich Magazine-Style with Detail Overlay Modal)
         -------------------------------------------------------------------------- */}
      {currentPage === 'blog' && (
        <div className="page-fade-in blog-page-container">
          <div className="container">
            <div className="solutions-header-hero" style={{ marginBottom: '24px' }}>
              <span className="section-tag">HEALTHBRIDGE CLINICAL LOGS</span>
              <h1>HealthBridge Insights & Editorial</h1>
              <p>Explore rigorous medical-legal research, DPDP Act audits, Hyderabad pharmacy logistics metrics, and clinical interoperability standards across India.</p>
            </div>

            {/* Featured blog widescreen post */}
            <div className="featured-story-banner" style={{ cursor: 'pointer' }} onClick={() => setSelectedBlogPost({
              cat: 'compliance',
              tag: "FEATURED INSIGHT",
              title: "Interoperable EHR: Reshaping India's Healthcare Delivery Under NHA",
              date: "May 20, 2026 • 8 min read",
              author: "Dr. Ananya Sharma, Medical Director",
              img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80",
              body: "The Ayushman Bharat Digital Mission (ABDM) is re-engineering India's medical sector. By shifting from disjointed paper charts to a unified, cryptographically secure health information exchange, ABDM enables instant health records sharing across multi-tier clinics. At HealthBridge, we are operationalizing these National Health Authority guidelines. Every patient's 14-digit ABHA ID acts as a digital key, letting them securely share and retrieve lab records, vaccine logs, and doctor prescriptions. This interoperability eliminates redundant tests, saves valuable emergency minutes, and ensures high-quality medical delivery nationwide."
            })}>
              <div className="featured-story-content">
                <span className="featured-story-tag">FEATURED STORY</span>
                <h2>Interoperable EHR: Reshaping India's Healthcare Delivery Under NHA</h2>
                <p>An in-depth analysis of ABDM healthcare standards, ABHA patient registries, and how digital e-signatures protect clinical trust across local pharmacy integrations. Click to read full study →</p>
              </div>
            </div>

            {/* Blog category filter pills */}
            <div className="blog-filter-bar">
              <button className={`filter-pill-btn ${blogFilter === 'all' ? 'active' : ''}`} onClick={() => setBlogFilter('all')}>All Insights</button>
              <button className={`filter-pill-btn ${blogFilter === 'compliance' ? 'active' : ''}`} onClick={() => setBlogFilter('compliance')}>DPDP & Compliance</button>
              <button className={`filter-pill-btn ${blogFilter === 'logistics' ? 'active' : ''}`} onClick={() => setBlogFilter('logistics')}>Pharmacy & Logistics</button>
              <button className={`filter-pill-btn ${blogFilter === 'clinical' ? 'active' : ''}`} onClick={() => setBlogFilter('clinical')}>Clinical Care</button>
            </div>

            {/* Blogs Grid */}
            <div className="insights-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '32px' }}>
              {[
                {
                  cat: 'compliance',
                  tag: "COMPLIANCE REPORT",
                  title: "DPDP Act Compliance: Operationalizing granular consent in digital clinics",
                  date: "May 18, 2026 • 5 min read",
                  author: "Dr. Ananya Sharma, MD & Regulatory Advisor",
                  img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=900&q=80",
                  body: "The Digital Personal Data Protection (DPDP) Act has introduced rigorous standards for medical data processing. Unlike traditional frameworks where consent was buried in T&Cs, the DPDP Act mandates that patient consent must be free, specific, informed, unconditional, and unambiguous. Patients must choose exactly which institutions see their electronic health records (EHR). At HealthBridge, we operationalize this through our real-time DPDP Consent Ledger Sandbox. Patients can instantly grant or revoke permission for pharmacies, clinics, and doctors, cease processing access instantly, and check audit ledger histories."
                },
                {
                  cat: 'clinical',
                  tag: "LEGAL GUIDELINE",
                  title: "E-signature and E-Prescriptions: Legality under NMC guidelines",
                  date: "May 12, 2026 • 6 min read",
                  author: "Advocate Rohit Reddy, Health Tech Legal Specialist",
                  img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80",
                  body: "Are e-prescriptions legally binding in India? Under the National Medical Commission (NMC) Registered Medical Practitioners Regulations, electronic prescriptions are fully recognized when transmitted securely. The primary legal anchor is Section 5 of the Information Technology Act, 2000, which grants legal recognition to digital signatures. HealthBridge implements a cryptographic signature routine. When a verified NMC physician completes a teleconsultation, the prescription is compiled, hashed, and signed using their verified medical council register credentials, creating an absolute legal safeguard."
                },
                {
                  cat: 'logistics',
                  tag: "LOGISTICS CASE STUDY",
                  title: "Gachibowli Cold Chain Dispatch: Optimizing 20-min medicine logistics",
                  date: "May 05, 2026 • 4 min read",
                  author: "Srinivas Rao, Principal Logistics Architect",
                  img: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=900&q=80",
                  body: "Pharmacy delivery in Hyderabad's Gachibowli Financial District demands incredible precision, particularly for temperature-sensitive drugs like insulin. HealthBridge has re-engineered this pipeline. By creating a direct web socket bridge between the consulting physician's tele-prescription pad and certified local pharmacy centers (like Apollo and MedPlus), we eliminate manual uploads. The moment a doctor signs, our logistics API automatically calculates inventory levels, matches delivery routing vectors, and dispatches a local rider, reducing dispatch times from 45 min to under 20 min."
                },
                {
                  cat: 'clinical',
                  tag: "ABDM WHITE PAPER",
                  title: "Scaling ABDM Interoperability in Tier-2 and Tier-3 Indian Cities",
                  date: "Apr 28, 2026 • 8 min read",
                  author: "Kavitha Murthy, NHA Integration Officer",
                  img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=900&q=80",
                  body: "Interoperable healthcare records are the key to unlocking universal medical access in India. The Ayushman Bharat Digital Mission (ABDM) has established a unified digital network that links hospitals, labs, and pharmacies. While tier-1 metropolitan complexes have rapidly adopted these standards, scaling ABDM interoperability in tier-2 and tier-3 cities poses unique infrastructure challenges. HealthBridge addresses this through our self-checkout ABHA consent sandbox, making it simple to link 14-digit ABHA IDs in rural settings."
                }
              ].filter(post => blogFilter === 'all' || post.cat === blogFilter).map((blog, idx) => (
                <div className="blog-card" key={idx} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: '20px', overflow: 'hidden' }} onClick={() => setSelectedBlogPost(blog)}>
                  <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                    <img src={blog.img} alt={blog.title} className="blog-img-hover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="blog-content" style={{ padding: '24px' }}>
                    <div className="blog-tag" style={{ color: blog.cat === 'compliance' ? '#7c3aed' : blog.cat === 'logistics' ? '#eab308' : '#00b2a9', fontWeight: 'bold', fontSize: '0.75rem', marginBottom: '8px' }}>{blog.tag}</div>
                    <div className="blog-title" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary)', lineHeight: 1.3, marginBottom: '8px' }}>{blog.title}</div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: '0 0 16px 0' }}>{blog.body.slice(0, 110)}...</p>
                    <div className="blog-meta" style={{ fontSize: '0.8rem', color: '#64748b' }}>{blog.date}</div>
                    <span className="blog-read-indicator">Read full report →</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Immersive Article Reading Overlay Modal */}
            {selectedBlogPost && (
              <div className="blog-reading-overlay">
                <div className="blog-reading-modal">
                  <button className="blog-modal-close-btn" onClick={() => setSelectedBlogPost(null)}>✕</button>
                  
                  <div className="blog-modal-header">
                    <span className="blog-modal-tag" style={{
                      background: selectedBlogPost.cat === 'compliance' ? '#f5f3ff' : selectedBlogPost.cat === 'logistics' ? '#fef3c7' : '#e6f7f6',
                      color: selectedBlogPost.cat === 'compliance' ? '#7c3aed' : selectedBlogPost.cat === 'logistics' ? '#d97706' : '#00b2a9'
                    }}>
                      {selectedBlogPost.tag}
                    </span>
                    <h2>{selectedBlogPost.title}</h2>
                    <div className="blog-modal-meta">
                      <span>✍️ <strong>{selectedBlogPost.author}</strong></span>
                      <span>📅 {selectedBlogPost.date}</span>
                    </div>
                  </div>

                  <img src={selectedBlogPost.img} alt={selectedBlogPost.title} className="blog-modal-img" />

                  <div className="blog-modal-body">
                    <p>{selectedBlogPost.body}</p>
                    <p style={{ marginTop: '20px' }}>
                      As digital transformations gain acceleration across India, robust frameworks must support these shifts. HealthBridge remains at the forefront of implementing these high-end specifications. We invite clinicians, legal professionals, and technologists to review our interoperable code sandboxes and collaborate with us.
                    </p>
                    
                    <h4 style={{ color: 'var(--primary)' }}>Clinical Regulations Reference Table</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '12px', fontSize: '0.85rem' }}>
                      <thead>
                        <tr style={{ background: '#f8fafc', }}>
                          <th style={{ padding: '10px', textAlign: 'left', color: '#475569' }}>Regulatory Act</th>
                          <th style={{ padding: '10px', textAlign: 'left', color: '#475569' }}>Section / Mandate</th>
                          <th style={{ padding: '10px', textAlign: 'left', color: '#475569' }}>HealthBridge Compliance State</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ }}>
                          <td style={{ padding: '10px', fontWeight: 'bold' }}>DPDP Act, 2023</td>
                          <td style={{ padding: '10px' }}>Section 6(1) Granular Consent</td>
                          <td style={{ padding: '10px', color: '#16a34a', fontWeight: 'bold' }}>✓ Fully Implemented</td>
                        </tr>
                        <tr style={{ }}>
                          <td style={{ padding: '10px', fontWeight: 'bold' }}>IT Act, 2000</td>
                          <td style={{ padding: '10px' }}>Section 5 Legal Signature</td>
                          <td style={{ padding: '10px', color: '#16a34a', fontWeight: 'bold' }}>✓ Cryptographic Hash Sync</td>
                        </tr>
                        <tr style={{ }}>
                          <td style={{ padding: '10px', fontWeight: 'bold' }}>NMC Regulations</td>
                          <td style={{ padding: '10px' }}>Electronic Teleconsultation Code</td>
                          <td style={{ padding: '10px', color: '#16a34a', fontWeight: 'bold' }}>✓ Registry Verifiable</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------
         E. About Page View (With Granular DPDP Consent Sandbox and NMC Validator)
         -------------------------------------------------------------------------- */}
      {currentPage === 'about' && (
        <div className="page-fade-in about-page-container">
          <div className="container">
            <div className="solutions-header-hero" style={{ marginBottom: '40px' }}>
              <span className="section-tag">WHO WE ARE</span>
              <h1>Re-Engineering Digital Trust</h1>
              <p>HealthBridge is dedicated to building secure, interoperable digital frameworks that bridge technology gaps and foster clinical trust between patients, physicians, and medical ecosystems.</p>
            </div>

            {/* Story section */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '48px', margin: '40px 0 60px 0', alignItems: 'center' }}>
              <div>
                <h3 style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.8rem', marginBottom: '16px' }}>Our Medical Vision</h3>
                <p style={{ color: '#475569', lineHeight: 1.8, fontSize: '1.05rem', textAlign: 'justify', margin: '0 0 16px 0' }}>
                  At HealthBridge, we design advanced clinical solutions that help patients and clinical institutions connect seamlessly in real-time. Whether you are consulting a verified specialist or managing complex pharmacy deliveries, we make your journey secure and frictionless.
                </p>
                <p style={{ color: '#475569', lineHeight: 1.8, fontSize: '1.05rem', textAlign: 'justify', margin: '0 0 16px 0' }}>
                  Our architectural framework is deeply patient-centric, going far beyond basic calls—we deliver an integrated, secure, and fully compliant digital ecosystem that protects medical records under the highest standards of the National Health Authority.
                </p>
              </div>
              <div style={{ background: 'var(--bg-light)', border: '1px solid var(--border)', borderRadius: '24px', padding: '32px' }}>
                <h4 style={{ color: 'var(--primary)', fontWeight: 700, marginBottom: '12px' }}>Our Core Pillars</h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: '#475569' }}>
                  <li>• Complete NMC registration compliance checkups</li>
                  <li>• ABDM interoperable health record linkages</li>
                  <li>• Strict DPDP act consent revoking registers</li>
                  <li>• Gachibowli pharmacy stock fulfillment integrations</li>
                </ul>
              </div>
            </div>

            {/* Interactive Sandbox Header */}
            <div className="solutions-header-hero" style={{ marginTop: '80px', marginBottom: '10px', textAlign: 'left' }}>
              <span className="section-tag" style={{ background: '#00b2a9', color: '#fff' }}>INTERACTIVE COMPLIANCE LAB</span>
              <h2>DPDP Act Granular Consent Sandbox</h2>
              <p>Experience how HealthBridge puts absolute data sovereignty into the hands of the patient. Toggle the access permission states below to witness real-time secure revocation.</p>
            </div>

            {/* Asymmetrical Split DPDP Consent Simulator */}
            <div className="sandbox-card-split">
              <div className="about-sandbox-container">
                <h4 style={{ color: 'var(--primary)', fontWeight: 800, margin: 0 }}>Granular Data Access Ledger</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>Patients can audit exactly who holds access to their health lockers and instantly withdraw it.</p>
                
                <div className="sandbox-consent-ledger">
                  <div className={`ledger-item-row ${aboutRevokedLedger.sharma ? 'revoked' : ''}`}>
                    <div className="ledger-info">
                      <h5>Dr. Ananya Sharma</h5>
                      <p>Active Teleconsultation & Clinic prescription pad access</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span className={`ledger-status-indicator ${aboutRevokedLedger.sharma ? 'revoked' : 'active'}`}>
                        {aboutRevokedLedger.sharma ? '⛔ Revoked' : '🟢 Active'}
                      </span>
                      <button className="btn" style={{
                        padding: '6px 12px', fontSize: '0.78rem',
                        background: aboutRevokedLedger.sharma ? '#00b2a9' : '#fee2e2',
                        color: aboutRevokedLedger.sharma ? '#fff' : '#991b1b'
                      }} onClick={() => setAboutRevokedLedger(prev => ({ ...prev, sharma: !prev.sharma }))}>
                        {aboutRevokedLedger.sharma ? 'Re-Grant' : 'Revoke'}
                      </button>
                    </div>
                  </div>

                  <div className={`ledger-item-row ${aboutRevokedLedger.apollo ? 'revoked' : ''}`}>
                    <div className="ledger-info">
                      <h5>Gachibowli Apollo Pharmacy</h5>
                      <p>Schedule H auto-signature order routing access</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span className={`ledger-status-indicator ${aboutRevokedLedger.apollo ? 'revoked' : 'active'}`}>
                        {aboutRevokedLedger.apollo ? '⛔ Revoked' : '🟢 Active'}
                      </span>
                      <button className="btn" style={{
                        padding: '6px 12px', fontSize: '0.78rem',
                        background: aboutRevokedLedger.apollo ? '#00b2a9' : '#fee2e2',
                        color: aboutRevokedLedger.apollo ? '#fff' : '#991b1b'
                      }} onClick={() => setAboutRevokedLedger(prev => ({ ...prev, apollo: !prev.apollo }))}>
                        {aboutRevokedLedger.apollo ? 'Re-Grant' : 'Revoke'}
                      </button>
                    </div>
                  </div>

                  <div className={`ledger-item-row ${aboutRevokedLedger.continental ? 'revoked' : ''}`}>
                    <div className="ledger-info">
                      <h5>Continental Hospital Labs</h5>
                      <p>Linked diagnostic history & laboratory record sync</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span className={`ledger-status-indicator ${aboutRevokedLedger.continental ? 'revoked' : 'active'}`}>
                        {aboutRevokedLedger.continental ? '⛔ Revoked' : '🟢 Active'}
                      </span>
                      <button className="btn" style={{
                        padding: '6px 12px', fontSize: '0.78rem',
                        background: aboutRevokedLedger.continental ? '#00b2a9' : '#fee2e2',
                        color: aboutRevokedLedger.continental ? '#fff' : '#991b1b'
                      }} onClick={() => setAboutRevokedLedger(prev => ({ ...prev, continental: !prev.continental }))}>
                        {aboutRevokedLedger.continental ? 'Re-Grant' : 'Revoke'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="sandbox-audit-stats">
                <h3>DPDP Compliance Quotient</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>Active data ledger secure status score</p>
                <div className="audit-percentage-glow">
                  {100 - (aboutRevokedLedger.sharma ? 25 : 0) - (aboutRevokedLedger.apollo ? 25 : 0) - (aboutRevokedLedger.continental ? 25 : 0)}%
                </div>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>
                  {100 - (aboutRevokedLedger.sharma ? 25 : 0) - (aboutRevokedLedger.apollo ? 25 : 0) - (aboutRevokedLedger.continental ? 25 : 0) === 100 
                    ? "Optimal Sharing. All diagnostic linkages operating under patient approval."
                    : "Partial sovereignty. Revoked nodes have ceased access, fully compliant under Section 6(4)."}
                </p>
              </div>
            </div>

            {/* Interactive NMC license validator sandbox */}
            <div className="about-validator-container">
              <h4 style={{ color: 'var(--primary)', fontWeight: 800, margin: 0 }}>NMC Registries Licensure Validator</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>Enter a physician registration license number to simulate a real-time National Medical Commission cryptographic validation.</p>
              
              <form onSubmit={handleNmcLicenseVerifySubmit} className="validator-form-bar">
                <input type="text" className="validator-input" placeholder="Enter Registration No. (e.g. 98241 or NMC-98241)" value={aboutNmcInput} onChange={(e) => setAboutNmcInput(e.target.value)} required />
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px' }} disabled={aboutNmcChecking}>
                  {aboutNmcChecking ? 'Checking Registry...' : 'Verify License →'}
                </button>
              </form>

              {aboutNmcChecking && (
                <div style={{ textAlign: 'center', padding: '20px' }}>
                  <div className="chat-typing-dots" style={{ margin: '0 auto' }}>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px', display: 'block' }}>Querying NHA crypt registries database...</span>
                </div>
              )}

              {aboutNmcVerifiedResult && (
                <div className="page-fade-in">
                  {aboutNmcVerifiedResult.error ? (
                    <div style={{ background: '#fef2f2', border: '1px solid #fee2e2', color: '#991b1b', padding: '16px', borderRadius: '16px', fontSize: '0.88rem' }}>
                      ❌ <strong>Verification Failure:</strong> {aboutNmcVerifiedResult.error}
                    </div>
                  ) : (
                    <div className="about-validator-result">
                      <div className="validator-success-check">✓</div>
                      <div className="validator-info">
                        <h5>License Confirmed: Dr. Ananya Sharma</h5>
                        <p style={{ fontSize: '0.88rem', fontWeight: '600', color: '#065f46', margin: '4px 0' }}>
                          Registered No: {aboutNmcVerifiedResult.license} • {aboutNmcVerifiedResult.council}
                        </p>
                        <p style={{ fontSize: '0.82rem', margin: '2px 0' }}>
                          <strong>Credentials:</strong> {aboutNmcVerifiedResult.qualification}
                        </p>
                        <p style={{ fontSize: '0.82rem', margin: '2px 0' }}>
                          <strong>Verification Hash:</strong> <code>{aboutNmcVerifiedResult.hash}</code>
                        </p>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                          🟢 Verification matches active state registries. Physician authorized to sign Tele-EMR prescriptions under IT Act guidelines.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Compliance framework matrix */}
            <div className="compliance-matrix-section" style={{ background: 'transparent', padding: '60px 0 20px 0' }}>
              <div className="solutions-header-hero" style={{ marginBottom: '24px', maxWidth: '700px', textAlign: 'left' }}>
                <span className="section-tag" style={{ color: '#00b2a9' }}>SECURITY REGULATION REGISTER</span>
                <h2>Safety & Compliance Framework</h2>
                <p>We build robust clinical architectures that operate strictly under the highest medical regulations of the ABDM.</p>
              </div>

              <div className="compliance-grid-large">
                <div className="compliance-card-large">
                  <div className="compliance-badge-teal"><CheckIcon /></div>
                  <h4 style={{ color: 'var(--primary)', fontWeight: 800 }}>NMC Registries Verification</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                    Every consulting physician's medical license number is cryptographically verified against the National Medical Commission registry, blocking unauthorized consultation claims.
                  </p>
                </div>
                <div className="compliance-card-large">
                  <div className="compliance-badge-teal"><UserIcon /></div>
                  <h4 style={{ color: 'var(--primary)', fontWeight: 800 }}>ABDM Interoperability</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                    HealthBridge linked systems support direct linking of 14-digit ABHA IDs, allowing seamless, paperless clinical check-ins across participating multi-tier Indian hospitals.
                  </p>
                </div>
                <div className="compliance-card-large">
                  <div className="compliance-badge-teal"><LockIcon /></div>
                  <h4 style={{ color: 'var(--primary)', fontWeight: 800 }}>DPDP Act Compliance</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                    Our data access ledger empowers patients to review granted medical permissions and instantly revoke doctor data access, fully complying with India's DPDP rules.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------------
         F. Contact Page View (With 24/7 AI-powered Clinical Chatbot Simulator)
         -------------------------------------------------------------------------- */}
      {currentPage === 'contact' && (
        <div className="page-fade-in contact-page-container" style={{ padding: 0 }}>
          
          {/* SECTION 1: Connect Inquiry Desk & Form (Soft Sky Blue clinical background) */}
          <div style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)', padding: '64px 0' }}>
            <div className="container">
              {/* Beautiful Asymmetrical Have Questions & Inquiry Form grid layout stacked vertically with Chatbot */}
              <div className="contact-asymmetric-layout" style={{ marginTop: 0 }}>
              {/* Left Column: Have Questions? Let's Connect */}
              <div style={{ textAlign: 'left' }}>
                <h2 style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--primary)', lineHeight: '1.15', margin: 0 }}>
                  Have Questions?<br/>
                  <span style={{ color: '#00b2a9' }}>Let's Connect</span>
                </h2>
                
                <p style={{ margin: '20px 0 36px 0', fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '440px' }}>
                  Our clinical advisors and integration experts are here to help you onboard your clinic, link ABHA IDs, or setup your pharmacy network.
                </p>
                
                <div className="contact-info-list">
                  <div className="contact-info-item">
                    <div className="contact-info-icon-box">✉️</div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 'bold', color: 'var(--primary)' }}>Email Us</h4>
                      <p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>support@healthbridge.in</p>
                    </div>
                  </div>
                  
                  <div className="contact-info-item">
                    <div className="contact-info-icon-box">📍</div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 'bold', color: 'var(--primary)' }}>Visit Us</h4>
                      <p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Plot 124, Giga City Center, Gachibowli, Hyderabad</p>
                    </div>
                  </div>
                  
                  <div className="contact-info-item">
                    <div className="contact-info-icon-box">📞</div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 'bold', color: 'var(--primary)' }}>Call Us</h4>
                      <p style={{ margin: '2px 0 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>+91 40 4912 8300</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Inquiry Form Card */}
              <div className="contact-form-panel">
                {contactSubmitted ? (
                  <div className="contact-success-box page-fade-in">
                    <span style={{ fontSize: '2rem' }}>✉️</span>
                    <h4 style={{ margin: '8px 0 4px 0', color: '#065f46' }}>Inquiry Received Successfully!</h4>
                    <p style={{ fontSize: '0.85rem', margin: 0 }}>Thank you for reaching out. We have logged your request. Reference Ticket: HB-{Math.floor(1000 + Math.random() * 9000)}. Our clinical support desk will email you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="contact-form-elements" style={{ marginTop: '0' }}>
                    {/* First Row: Full Name next to Email Address */}
                    <div className="contact-form-row-two">
                      <div className="contact-form-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="Enter your name" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} required />
                      </div>
                      
                      <div className="contact-form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="name@company.com" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} required />
                      </div>
                    </div>
                    
                    {/* Second Row: Role Stakeholder Select */}
                    <div className="contact-form-group" style={{ marginTop: '4px' }}>
                      <label>Stakeholder / Role Type</label>
                      <select value={contactForm.role} onChange={(e) => setContactForm({ ...contactForm, role: e.target.value })} style={{ width: '100%' }}>
                        <option value="Patient">I am a Patient</option>
                        <option value="Doctor">I am a Doctor</option>
                        <option value="Student">I am a PG Medical Student</option>
                        <option value="Partner">I am a Pharmacy/Hospital Partner</option>
                      </select>
                    </div>
                    
                    {/* Third Row: Subject Topic */}
                    <div className="contact-form-group" style={{ marginTop: '4px' }}>
                      <label>Subject / Topic</label>
                      <input type="text" placeholder="e.g. ABHA Integration setup" value={contactForm.subject} onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })} required style={{ width: '100%' }} />
                    </div>
                    
                    {/* Fourth Row: How can we help you textarea */}
                    <div className="contact-form-group" style={{ marginTop: '4px' }}>
                      <label>How can we help you?</label>
                      <textarea placeholder="Describe your requirements or questions here..." value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} required style={{ width: '100%' }}></textarea>
                    </div>
                    
                    {/* Submit Button */}
                    <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', width: '100%', padding: '14px', borderRadius: '12px', fontSize: '1.02rem', marginTop: '8px' }}>
                      Send Message →
                    </button>
                    
                    {/* Response Time Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '0.8rem', color: '#16a34a', fontWeight: '600', marginTop: '12px' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#16a34a' }}></span>
                      Typical response time: 2 hours
                    </div>
                  </form>
                )}
              </div>
            </div> {/* Closing Connect Form Grid */}
          </div> {/* Closing Section 1 Container */}
        </div> {/* Closing SECTION 1 Wrapper */}

        {/* SECTION 2: Clinical Support AI Desk */}
        <div style={{ padding: '64px 0' }}>
          <div className="container">
            {/* AI Chatbot stacked vertically below, taking up the full width horizontally */}
            <div style={{ width: '100%' }}>
              
              {/* Header and Pill Badges */}
              <div style={{ marginBottom: '32px', textAlign: 'left' }}>
                <span className="section-tag">24/7 INTERACTIVE CLINICAL HUB</span>
                
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', margin: '12px 0 16px 0' }}>
                  <span style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '6px', 
                    background: '#e0f2fe', 
                    color: '#0284c7', 
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    padding: '6px 14px',
                    borderRadius: '50px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>
                    🛡️ TELEMETRY SECURE
                  </span>
                  
                  <span style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '6px', 
                    background: '#e6f7f6', 
                    color: '#00b2a9', 
                    border: '1px solid rgba(0, 178, 169, 0.25)',
                    padding: '6px 14px',
                    borderRadius: '50px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>
                    <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: '#00b2a9', animation: 'contactLivePulse 1.5s infinite' }}></span>
                    DIAGNOSTICS ONLINE
                  </span>
                </div>

                <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary)', margin: 0 }}>Clinical Support AI Desk</h2>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', margin: '8px 0 0 0', maxWidth: '700px' }}>
                  Prefer instant automated help? Converse with our Clinical Support AI chatbot below for real-time compliance, logistics, and deployment queries.
                </p>
              </div>

              {/* Asymmetrical 2-Column Cockpit Layout (Chatbot on Left, Telemetry on Right) */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '36px', alignItems: 'stretch', margin: '24px 0' }} className="clinical-hub-cockpit">
                
                {/* Left Column: Interactive Chatbot Card (styled like mockup) */}
                <div style={{ 
                  background: '#ffffff', 
                  border: '1px solid var(--border)', 
                  borderRadius: '28px', 
                  padding: '24px', 
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '560px',
                  justifyContent: 'space-between',
                  boxSizing: 'border-box'
                }}>
                  {/* Chatbot Header */}
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    paddingBottom: '16px',
                    marginBottom: '16px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{ position: 'relative' }}>
                        <div style={{ 
                          width: '46px', 
                          height: '46px', 
                          borderRadius: '12px', 
                          background: '#e0f2f1', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          fontSize: '1.5rem',
                          color: '#00b2a9'
                        }}>🤖</div>
                        <span style={{ 
                          position: 'absolute', 
                          bottom: '-2px', 
                          right: '-2px', 
                          width: '10px', 
                          height: '10px', 
                          borderRadius: '50%', 
                          background: '#10b981', 
                          border: '2px solid #fff' 
                        }}></span>
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 'bold', color: 'var(--primary)' }}>Clinical Assistant</h4>
                        <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#64748b', letterSpacing: '0.5px' }}>AI-V4 ENGINE ACTIVE</span>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '12px', color: '#64748b', fontSize: '1.1rem' }}>
                      <span style={{ cursor: 'pointer' }} onClick={() => alert("Settings panel open.")}>⚙️</span>
                      <span style={{ cursor: 'pointer' }} onClick={() => setChatMessages([{ sender: 'assistant', text: "Hello! Welcome to HealthBridge's 24/7 Live Support AI. I am trained in ABDM interoperability, DPDP compliance, physician onboarding, and local logistics pharmacy shipping. How can I help you today?" }])}>✕</span>
                    </div>
                  </div>

                  {/* Chat Message Conversation Area */}
                  <div className="chat-conversation-area" style={{ flex: 1, overflowY: 'auto', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '16px', padding: '4px' }}>
                    {chatMessages.map((msg, i) => (
                      <div key={i} className={`chat-msg-row ${msg.sender === 'user' ? 'user' : 'assistant'}`} style={{ display: 'flex', gap: '12px', maxWidth: '85%', alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}>
                        <div style={{ 
                          width: '36px', 
                          height: '36px', 
                          borderRadius: '50%', 
                          background: msg.sender === 'user' ? '#e0f2fe' : '#e0f2f1', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          fontSize: '1rem',
                          flexShrink: 0
                        }}>
                          {msg.sender === 'user' ? '👤' : '🏥'}
                        </div>
                        <div style={{ 
                          padding: '12px 18px', 
                          borderRadius: '20px', 
                          fontSize: '0.9rem', 
                          lineHeight: '1.55',
                          background: msg.sender === 'user' ? 'var(--primary)' : '#f8fafc',
                          color: msg.sender === 'user' ? '#ffffff' : 'var(--text-dark)',
                          border: msg.sender === 'user' ? 'none' : '1px solid var(--border)',
                          borderTopLeftRadius: msg.sender === 'user' ? '20px' : '4px',
                          borderTopRightRadius: msg.sender === 'user' ? '4px' : '20px',
                          textAlign: 'left'
                        }}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    
                    {chatIsTyping && (
                      <div className="chat-msg-row assistant" style={{ display: 'flex', gap: '12px', alignSelf: 'flex-start' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#e0f2f1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>🏥</div>
                        <div className="chat-typing-dots">
                          <div className="typing-dot"></div>
                          <div className="typing-dot"></div>
                          <div className="typing-dot"></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Chat Preset Chips (Mockup bar) */}
                  <div className="chat-presets-bar" style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '12px' }}>
                    <span className="chat-preset-pill" style={{ background: '#f1f5f9', border: '1px solid var(--border)', color: 'var(--text-muted)' }} onClick={() => handleSendChatMessage("How do I link my 14-digit ABHA ID?")}>🔗 Link ABHA ID</span>
                    <span className="chat-preset-pill" style={{ background: '#f1f5f9', border: '1px solid var(--border)', color: 'var(--text-muted)' }} onClick={() => handleSendChatMessage("How do I verify doctor NMC license?")}>🛡️ Doctor NMC verification</span>
                    <span className="chat-preset-pill" style={{ background: '#f1f5f9', border: '1px solid var(--border)', color: 'var(--text-muted)' }} onClick={() => handleSendChatMessage("Tell me about DPDP Act consent revoker.")}>📋 DPDP Consent Ledger</span>
                    <span className="chat-preset-pill" style={{ background: '#f1f5f9', border: '1px solid var(--border)', color: 'var(--text-muted)' }} onClick={() => handleSendChatMessage("Pharmacy delivery and Apollo logistic rider tracking.")}>💊 Apollo Delivery shipping</span>
                  </div>

                  {/* Chat Input Bar (Styled exactly like mockup footer) */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '16px' }}>
                    {/* Paperclip Icon */}
                    <button style={{ 
                      width: '42px', 
                      height: '42px', 
                      borderRadius: '50%', 
                      background: '#f1f5f9', 
                      border: '1px solid var(--border)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      fontSize: '1.1rem',
                      cursor: 'pointer',
                      color: 'var(--text-muted)'
                    }} onClick={() => alert("Upload clinical prescription bridge active.")}>
                      📎
                    </button>
                    
                    {/* Type Area Input */}
                    <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center' }}>
                      <input 
                        type="text" 
                        placeholder="Type your clinical doubt..." 
                        value={chatInputText} 
                        onChange={(e) => setChatInputText(e.target.value)} 
                        onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()} 
                        style={{ 
                          width: '100%', 
                          padding: '12px 40px 12px 16px', 
                          borderRadius: '50px', 
                          border: '1px solid var(--border)', 
                          background: '#f8fafc',
                          fontSize: '0.92rem',
                          fontFamily: 'inherit'
                        }} 
                      />
                      <span style={{ position: 'absolute', right: '14px', color: '#64748b', fontSize: '1rem', cursor: 'pointer' }} onClick={() => alert("Voice input active...")}>🎙️</span>
                    </div>

                    {/* Send Button */}
                    <button 
                      className="btn btn-primary" 
                      onClick={() => handleSendChatMessage()}
                      style={{ 
                        padding: '12px 24px', 
                        borderRadius: '50px', 
                        fontSize: '0.88rem', 
                        fontWeight: 'bold', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '6px',
                        boxShadow: '0 4px 12px rgba(0, 178, 169, 0.2)'
                      }}
                    >
                      SEND ➣
                    </button>
                  </div>
                </div>

                {/* Right Column: Dynamic Telemetry Metrics Panel (styled like mockup) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'space-between' }}>
                  
                  {/* Card 1: Network Load */}
                  <div style={{ 
                    background: '#ffffff', 
                    border: '1px solid var(--border)', 
                    borderRadius: '24px', 
                    padding: '24px', 
                    boxShadow: 'var(--shadow-sm)',
                    textAlign: 'left'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#64748b', letterSpacing: '0.5px' }}>NETWORK LOAD</span>
                      <span style={{ color: '#00b2a9', fontSize: '1.2rem' }}>📈</span>
                    </div>

                    {/* SVG Heartbeat Monitor lines displaying telemetries */}
                    <div style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '20px 0', background: 'rgba(0, 178, 169, 0.02)', borderRadius: '12px', padding: '0 16px', border: '1px dashed rgba(0, 178, 169, 0.15)' }}>
                      <div style={{ width: '48%', height: '100%', display: 'flex', alignItems: 'center' }}>
                        <svg viewBox="0 0 100 40" style={{ width: '100%', height: '36px' }}>
                          <path d="M0,20 L30,20 L35,2 L40,38 L45,20 L55,20 L60,20 L65,10 L70,30 L75,20 L100,20" fill="none" stroke="#00b2a9" strokeWidth="2" strokeDasharray="100" strokeDashoffset="100" style={{ animation: 'ekgDraw 2.5s infinite linear' }} />
                        </svg>
                      </div>
                      
                      <div style={{ width: '48%', height: '100%', display: 'flex', alignItems: 'center' }}>
                        <svg viewBox="0 0 100 40" style={{ width: '100%', height: '36px' }}>
                          <path d="M0,20 L25,20 L30,5 L35,35 L40,20 L60,20 L65,15 L70,25 L75,20 L100,20" fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="100" strokeDashoffset="100" style={{ animation: 'ekgDraw 2.5s infinite linear', animationDelay: '1.2s' }} />
                        </svg>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', paddingTop: '16px' }}>
                      <div>
                        <h4 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>12ms</h4>
                        <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 'bold' }}>NODE LATENCY</span>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <h4 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#10b981' }}>99.9%</h4>
                        <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 'bold' }}>UPTIME</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Core Interoperability */}
                  <div style={{ 
                    background: '#ffffff', 
                    border: '1px solid var(--border)', 
                    borderRadius: '24px', 
                    padding: '24px', 
                    boxShadow: 'var(--shadow-sm)',
                    textAlign: 'left'
                  }}>
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--primary)' }}>Core Interoperability</h4>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '12px' }}>
                        <span style={{ color: '#00b2a9', fontSize: '1.1rem' }}>🔗</span>
                        <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--primary)' }}>ABHA ID Integration</span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '12px' }}>
                        <span style={{ color: '#0284c7', fontSize: '1.1rem' }}>🛡️</span>
                        <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--primary)' }}>NMC Registry Verification</span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '12px' }}>
                        <span style={{ color: '#6366f1', fontSize: '1.1rem' }}>📋</span>
                        <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--primary)' }}>DPDP Consent Protocols</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: HIPAA COMPLIANT (Green outline glowing box!) */}
                  <div style={{ 
                    background: '#f0fdf4', 
                    border: '2px solid #22c55e', 
                    borderRadius: '20px', 
                    padding: '20px 24px', 
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    textAlign: 'left',
                    boxShadow: '0 4px 15px rgba(34, 197, 94, 0.08)'
                  }}>
                    <div style={{ 
                      width: '44px', 
                      height: '44px', 
                      borderRadius: '50%', 
                      background: '#d1fae5', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      fontSize: '1.3rem',
                      color: '#22c55e',
                      flexShrink: 0
                    }}>
                      🛡️
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 'bold', color: '#166534' }}>HIPAA COMPLIANT</h4>
                      <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: '#1b6b3e', fontWeight: '500' }}>End-to-End Encryption & GDPR Active</p>
                    </div>
                  </div>

                </div>
              </div>
            </div> {/* Closing Main Telemetry wrapper */}
          </div> {/* Closing Section 2 Container */}
        </div> {/* Closing SECTION 2 Wrapper */}

        {/* SECTION 3: HQ office blueprint locator map (Soft Warm Cream / Slate background) */}
        <div style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)', padding: '64px 0' }}>
          <div className="container">
            {/* Added Clear Main Heading for the Map Section */}
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <span className="section-tag" style={{ justifyContent: 'center' }}>VISIT US IN PERSON</span>
              <h2 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--primary)', margin: '12px 0 0 0' }}>Our Headquarters</h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', marginTop: '12px', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>Connect with our administrative and clinical partnership teams in person at our central hub.</p>
            </div>

            <div className="office-blueprint-map" style={{ marginTop: 0 }}>
              <h3 style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.4rem' }}>📍 HealthBridge Corporate Headquarter Hub</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>Plot 124, Giga City Center, Gachibowli Financial District, Hyderabad, Telangana – 500081</p>
              
              <div className="map-placeholder-box" style={{ position: 'relative', overflow: 'hidden', height: '240px', marginTop: '16px', background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '16px' }}>
                {/* Map background image with no routing paths or delivery lines */}
                <img src="/map1.png" alt="HealthBridge HQ Hyderabad Map" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0, opacity: 0.95 }} />
                
                {/* Red pulsing locator dot overlay showing the precise headquarters */}
                <div className="pulse-map-indicator" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 3 }}></div>
                
                {/* Translucent glassmorphic information footer overlay */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'rgba(255, 255, 255, 0.94)',
                  backdropFilter: 'blur(8px)',
                  padding: '12px 20px',
                  zIndex: 4,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '2px'
                }}>
                  <span style={{ fontWeight: 'bold', fontSize: '0.9rem', color: 'var(--primary)' }}>Hyderabad Hitech Hub Location Mapping</span>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>GPS Coordinates: 17.4483° N, 78.3741° E (Financial District Apollo complex)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Shared Bottom CTA (Full-bleed edge-to-edge clinical backdrop!) */}
      <section className="cta-section-full relative" style={{
        width: '100%',
        background: 'linear-gradient(135deg, #F0F7FA 0%, #E6F3F9 100%)',
        padding: '60px 0',
        margin: '40px 0 0 0'
      }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '20px' }}>
          <div className="cta-content">
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#003b5c', marginBottom: '8px', lineHeight: '1.3' }}>
              Ready to experience<br/>connected healthcare?
            </h2>
            <p style={{ color: '#4a5568', fontSize: '1.1rem', margin: 0 }}>Join thousands of doctors and patients on HealthBridge.</p>
          </div>
          <div className="cta-actions" style={{ marginTop: '8px' }}>
            <button className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1.05rem', fontWeight: 'bold' }} onClick={() => handleSolutionsTabSwitch('doctors')}>
              Join as Doctor →
            </button>
          </div>
        </div>
      </section>

      {/* Shared Footer */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="logo" style={{marginBottom: '16px', cursor: 'pointer'}} onClick={() => setCurrentPage('home')}>
                <LogoIcon />
              </div>
              <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px'}}>India's connected healthcare ecosystem for everyone.</p>
              <div className="social-links">
                <a onClick={() => alert("Redirecting to X...")} style={{ cursor: 'pointer' }} className="social-icon">X</a>
                <a onClick={() => alert("Redirecting to LinkedIn...")} style={{ cursor: 'pointer' }} className="social-icon">in</a>
                <a onClick={() => alert("Redirecting to Instagram...")} style={{ cursor: 'pointer' }} className="social-icon">ig</a>
                <a onClick={() => alert("Redirecting to YouTube...")} style={{ cursor: 'pointer' }} className="social-icon">yt</a>
              </div>
            </div>
            <div className="footer-col">
              <h5>Solutions</h5>
              <div className="footer-links">
                <a onClick={() => handleSolutionsTabSwitch('patients')} style={{ cursor: 'pointer' }}>For Patients</a>
                <a onClick={() => handleSolutionsTabSwitch('doctors')} style={{ cursor: 'pointer' }}>For Doctors</a>
                <a onClick={() => handleSolutionsTabSwitch('students')} style={{ cursor: 'pointer' }}>For PG Students</a>
                <a onClick={() => handleSolutionsTabSwitch('pharmacies')} style={{ cursor: 'pointer' }}>For Pharmacies</a>
                <a onClick={() => handleSolutionsTabSwitch('hospitals')} style={{ cursor: 'pointer' }}>For Hospitals</a>
              </div>
            </div>
            <div className="footer-col">
              <h5>Platform</h5>
              <div className="footer-links">
                <a onClick={() => handleSolutionsTabSwitch('patients')} style={{ cursor: 'pointer' }}>Consultations</a>
                <a onClick={() => handleSolutionsTabSwitch('doctors')} style={{ cursor: 'pointer' }}>e-Prescriptions</a>
                <a onClick={() => handleSolutionsTabSwitch('pharmacies')} style={{ cursor: 'pointer' }}>Medicine Delivery</a>
                <a onClick={() => handleSolutionsTabSwitch('hospitals')} style={{ cursor: 'pointer' }}>Health Records</a>
                <a onClick={() => handleSolutionsTabSwitch('students')} style={{ cursor: 'pointer' }}>Community</a>
              </div>
            </div>
            <div className="footer-col">
              <h5>Company</h5>
              <div className="footer-links">
                <a onClick={() => setCurrentPage('about')} style={{ cursor: 'pointer' }}>About Us</a>
                <a onClick={() => alert("HealthBridge Careers: Plot 124, Gachibowli, Hyderabad.")} style={{ cursor: 'pointer' }}>Careers</a>
                <a onClick={() => setCurrentPage('ecosystem')} style={{ cursor: 'pointer' }}>Ecosystem Partners</a>
                <a onClick={() => setCurrentPage('blog')} style={{ cursor: 'pointer' }}>Press / Blog</a>
                <a onClick={() => setCurrentPage('contact')} style={{ cursor: 'pointer' }}>Contact Us</a>
              </div>
            </div>
            <div className="footer-col">
              <h5>Legal</h5>
              <div className="footer-links">
                <a onClick={() => alert("HealthBridge Privacy Policy: We secure records using industry-standard AES-256 encryption. Linked records can be revoked by patients in their DPDP consent ledgers at any time.")} style={{ cursor: 'pointer' }}>Privacy Policy</a>
                <a onClick={() => alert("Terms of Use: Registered and e-signed under verified ABDM regulations.")} style={{ cursor: 'pointer' }}>Terms of Use</a>
                <a onClick={() => alert("DPDP Act Policy: Granting patients full granular controls and revoke registers.")} style={{ cursor: 'pointer' }}>DPDP Policy</a>
                <a onClick={() => alert("ABDM Compliance Registry: Audited and certified interoperability compliant.")} style={{ cursor: 'pointer' }}>Compliance</a>
                <a onClick={() => alert("Sitemap: Home, Solutions, Ecosystem, Blog, About, Contact.")} style={{ cursor: 'pointer' }}>Sitemap</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 HealthBridge. All rights reserved.</p>
            <p className="flex items-center gap-2" style={{ color: '#00b2a9', fontWeight: 'bold' }}><CheckIcon /> DPDP Act Compliant</p>
          </div>
        </div>
      </footer>

      {/* 🧭 Control Console Drawer Overlay - 100% Real Interactive Code! */}
      {isConsoleDrawerOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '380px',
          background: 'radial-gradient(circle at 100% 0%, #0d253f 0%, #04101d 100%)',
          borderLeft: '1px solid #1c3d5a',
          boxShadow: '-10px 0 40px rgba(0,0,0,0.6)',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          color: '#fff',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          animation: 'slide-in 0.3s ease-out'
        }}>
          {/* Drawer Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '24px',
            }}>
            <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, letterSpacing: '0.5px' }}>Control Console</h3>
            <button 
              onClick={() => setIsConsoleDrawerOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                fontSize: '1.4rem',
                cursor: 'pointer',
                transition: 'color 0.2s'
              }}
              onMouseOver={(e) => e.target.style.color = '#fff'}
              onMouseOut={(e) => e.target.style.color = '#94a3b8'}
            >
              ✕
            </button>
          </div>

          {/* Patient Mode Active Session Card */}
          <div style={{ padding: '24px' }}>
            <div style={{
              background: 'rgba(9, 25, 41, 0.65)',
              border: '1px solid #1c3d5a',
              borderRadius: '16px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: 'rgba(14, 165, 233, 0.1)',
                border: '1px solid #0ea5e9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                boxShadow: '0 0 10px rgba(14,165,233,0.2)'
              }}>
                👤
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 'bold', color: '#fff' }}>Patient Mode</span>
                <span style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
                  Active Session
                </span>
              </div>
            </div>
          </div>

          {/* Module Links */}
          <div style={{ flex: 1, padding: '0 24px 24px 24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { label: 'Consultation', icon: '💬', desc: 'Join active tele-consult rooms', action: () => { setIsConsoleDrawerOpen(false); handleSolutionsTabSwitch('patients'); } },
              { label: 'Prescriptions', icon: '📝', desc: 'View secure prescription receipts', action: () => { setIsConsoleDrawerOpen(false); handleSolutionsTabSwitch('patients'); } },
              { label: 'Pharmacy Delivery', icon: '🚚', desc: 'Track local GPS courier routing', action: () => { setIsConsoleDrawerOpen(false); handleSolutionsTabSwitch('patients'); } },
              { label: 'Reports', icon: '📊', desc: 'Audit compliance & ABHA records', action: () => { setIsConsoleDrawerOpen(false); handleSolutionsTabSwitch('hospitals'); } }
            ].map((module, idx) => (
              <div 
                key={idx}
                onClick={module.action}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '16px 20px',
                  borderRadius: '16px',
                  border: '1px solid transparent',
                  background: 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                className="console-drawer-link"
              >
                <div style={{ fontSize: '1.3rem' }}>{module.icon}</div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '1.05rem', fontWeight: 'bold', color: '#fff' }}>{module.label}</span>
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{module.desc}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Diagnostic Data */}
          <div style={{
            padding: '24px',
            fontSize: '0.78rem',
            color: '#94a3b8',
            fontFamily: 'monospace'
          }}>
            <span>VERSION v8.0.13 // PRODUCTION</span>
          </div>
        </div>
      )}

      {/* Backdrop for Drawer */}
      {isConsoleDrawerOpen && (
        <div 
          onClick={() => setIsConsoleDrawerOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(3px)',
            zIndex: 9998
          }}
        />
      )}
    </div>
  );
}

export default App;
