import React, { useState, useEffect } from 'react';

// Smooth animated numerical counter
const Counter = ({ end, duration = 1400 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
};

// 4 Rich Dark-Blue Layout Modes
const DARK_BLUE_MODES = {
  splitShowcase: {
    id: 'splitShowcase',
    name: '1. Split Showcase',
    tag: 'Midnight Navy & Royal Cobalt',
    colors: {
      bg: '#050B18',
      surface: '#0B172E',
      surfaceAlt: '#0F2042',
      text: '#F8FAFC',
      muted: '#94A3B8',
      primary: '#2563EB',
      accent: '#38BDF8',
      primaryGrad: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 55%, #0284C7 100%)',
      border: 'rgba(56, 189, 248, 0.22)',
      pillBg: 'rgba(37, 99, 235, 0.22)',
      heroBg: 'radial-gradient(circle at 18% 15%, rgba(37, 99, 235, 0.28) 0%, rgba(14, 165, 233, 0.1) 42%, #050B18 82%)',
      shadow: '0 20px 44px -12px rgba(2, 6, 23, 0.75)',
      radius: '22px'
    }
  },
  cardStudio: {
    id: 'cardStudio',
    name: '2. Card Grid Studio',
    tag: 'Deep Ocean Slate & Cyan Glow',
    colors: {
      bg: '#061024',
      surface: '#0D1D3B',
      surfaceAlt: '#13284F',
      text: '#F8FAFC',
      muted: '#94A3B8',
      primary: '#0284C7',
      accent: '#38BDF8',
      primaryGrad: 'linear-gradient(135deg, #0369A1 0%, #0284C7 55%, #38BDF8 100%)',
      border: 'rgba(56, 189, 248, 0.26)',
      pillBg: 'rgba(56, 189, 248, 0.16)',
      heroBg: 'linear-gradient(180deg, #0B1D3A 0%, #061024 100%)',
      shadow: '0 18px 38px -10px rgba(2, 6, 23, 0.7)',
      radius: '24px'
    }
  },
  tabbedWorkspace: {
    id: 'tabbedWorkspace',
    name: '3. Tabbed Workspace',
    tag: 'App-Style Dark Blue Console',
    colors: {
      bg: '#050B18',
      surface: '#0B172E',
      surfaceAlt: '#102347',
      text: '#F8FAFC',
      muted: '#94A3B8',
      primary: '#2563EB',
      accent: '#60A5FA',
      primaryGrad: 'linear-gradient(135deg, #1E40AF 0%, #2563EB 60%, #3B82F6 100%)',
      border: 'rgba(96, 165, 250, 0.24)',
      pillBg: 'rgba(37, 99, 235, 0.2)',
      heroBg: 'radial-gradient(circle at 82% 20%, rgba(56, 189, 248, 0.2) 0%, #050B18 70%)',
      shadow: '0 18px 40px -12px rgba(2, 6, 23, 0.75)',
      radius: '20px'
    }
  },
  royalCobalt: {
    id: 'royalCobalt',
    name: '4. Royal Cobalt Contrast',
    tag: 'High-Contrast Indigo-Blue',
    colors: {
      bg: '#040914',
      surface: '#0A1630',
      surfaceAlt: '#112247',
      text: '#F8FAFC',
      muted: '#94A3B8',
      primary: '#3B82F6',
      accent: '#38BDF8',
      primaryGrad: 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 50%, #38BDF8 100%)',
      border: 'rgba(59, 130, 246, 0.32)',
      pillBg: 'rgba(59, 130, 246, 0.2)',
      heroBg: 'radial-gradient(circle at 50% 0%, rgba(37, 99, 235, 0.32) 0%, #040914 68%)',
      shadow: '0 0 36px rgba(37, 99, 235, 0.22)',
      radius: '20px'
    }
  }
};

export default function App() {
  const [layoutMode, setLayoutMode] = useState('splitShowcase');
  const [workspaceTab, setWorkspaceTab] = useState('services');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Project Scope Estimator state
  const [estimatorType, setEstimatorType] = useState('Web App');
  const scopePresets = {
    'Web App': {
      timeline: '4 – 6 Weeks',
      budget: '₹1.2L – ₹2.8L',
      team: '4 Specialists (UI/UX, React, Node, QA)',
      stack: ['React 19', 'Next.js', 'PostgreSQL', 'AWS Cloud']
    },
    'Mobile App': {
      timeline: '6 – 9 Weeks',
      budget: '₹1.8L – ₹3.5L',
      team: '5 Specialists (Mobile UI, Flutter, API, QA)',
      stack: ['Flutter', 'React Native', 'Firebase', 'REST API']
    },
    'IoT System': {
      timeline: '8 – 12 Weeks',
      budget: '₹2.5L – ₹5.0L',
      team: '5 Specialists (Embedded, MQTT, Cloud, Dashboard)',
      stack: ['ESP32 / STM32', 'MQTT Broker', 'AWS IoT', 'Live Telemetry']
    },
    'AI Bot': {
      timeline: '2 – 4 Weeks',
      budget: '₹85K – ₹2.0L',
      team: '3 Specialists (AI Engineer, RAG, Integration)',
      stack: ['LLM Agents', 'Vector RAG', 'Python FastAPI', 'WhatsApp / Web']
    }
  };

  // Services Master-Detail state
  const [selectedService, setSelectedService] = useState(0);
  const services = [
    {
      icon: '🌐',
      title: 'Web Development',
      badge: 'Full-Stack Web',
      summary: 'High-performance SaaS dashboards, corporate portals, and scalable e-commerce architectures.',
      deliverables: ['Responsive React / Next.js UI', 'Role-Based Auth & Admin Portal', 'SEO & Core Web Vitals Optimization', 'Automated Cloud CI/CD'],
      stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL']
    },
    {
      icon: '📱',
      title: 'Mobile Apps',
      badge: 'Android & iOS',
      summary: 'Smooth, native-feel cross-platform mobile applications with offline sync and push alerts.',
      deliverables: ['iOS & Android Store Builds', 'Real-Time Push Notifications', 'Payment Gateway & UPI Integration', 'Biometric Security'],
      stack: ['Flutter', 'React Native', 'Firebase', 'GraphQL']
    },
    {
      icon: '📡',
      title: 'IoT Solutions',
      badge: 'Smart Hardware + Cloud',
      summary: 'End-to-end GPS fleet telemetry, smart energy metering, and industrial sensor automation.',
      deliverables: ['Firmware & Edge Gateway Setup', 'Sub-Second Live Map Tracking', 'Threshold Alerts & Webhooks', 'Historical Analytics Reports'],
      stack: ['MQTT', 'ESP32', 'AWS IoT Core', 'TimescaleDB']
    },
    {
      icon: '⚙️',
      title: 'Backend & DevOps',
      badge: 'Cloud Infrastructure',
      summary: 'Fault-tolerant microservices, Docker containerization, and zero-downtime cloud deployments.',
      deliverables: ['High-Throughput REST / GraphQL APIs', 'Docker & Kubernetes Orchestration', 'Automated Daily Backups', '24/7 Uptime Monitoring'],
      stack: ['Docker', 'Kubernetes', 'AWS', 'Redis', 'Nginx']
    },
    {
      icon: '📊',
      title: 'Digital Marketing',
      badge: 'Growth & Performance',
      summary: 'Data-backed search rankings, high-converting ad funnels, and B2B brand positioning.',
      deliverables: ['Technical & On-Page SEO Audit', 'Google & Meta Performance Ads', 'Conversion Rate Optimization', 'Monthly ROI Attribution'],
      stack: ['Google Analytics 4', 'Search Console', 'Meta Ads', 'HubSpot']
    },
    {
      icon: '🤖',
      title: 'AI Automation',
      badge: 'Enterprise Intelligence',
      summary: 'Custom conversational AI agents, document OCR pipelines, and predictive workflow automation.',
      deliverables: ['Custom Knowledge-Base Chatbot', 'Multilingual Tamil + English Support', 'CRM & WhatsApp API Sync', 'Automated Ticket Triage'],
      stack: ['Python', 'LangChain', 'Vector DB', 'OpenAI / Gemini APIs']
    }
  ];

  // Products filterable showcase state
  const [productFilter, setProductFilter] = useState('All');
  const products = [
    {
      category: 'AI Suite',
      title: 'ThiranBot Enterprise',
      tagline: '24/7 Multilingual AI Customer & Internal Ops Assistant',
      desc: 'Trained on your PDFs, product catalogs, and CRM data to resolve 80% of customer queries across Web and WhatsApp.',
      price: 'Custom Plan',
      highlights: ['Tamil & English NLP', 'CRM Lead Capture', 'Instant Escalation']
    },
    {
      category: 'SaaS ERP',
      title: 'Thiran360 ERP',
      tagline: 'Unified Billing, Inventory, HR & Multi-Branch Analytics',
      desc: 'Cloud-native ERP built for manufacturers, retail chains, and service enterprises with GST-ready invoicing.',
      price: '₹4,999 / mo',
      highlights: ['GST E-Invoicing', 'Live Stock Alerts', 'Multi-Branch Roles']
    },
    {
      category: 'IoT Cloud',
      title: 'SmartTrack Fleet',
      tagline: 'Real-Time GPS Telemetry & Fuel Intelligence Platform',
      desc: 'Track vehicles live, detect route deviations, monitor fuel efficiency, and automate driver trip logs.',
      price: '₹2,499 / mo',
      highlights: ['Live GPS Playback', 'Geofence Alerts', 'Fuel Theft Detection']
    },
    {
      category: 'EdTech',
      title: 'SkillPulse LMS',
      tagline: 'AI-Proctored Coding Labs & Campus Placement Suite',
      desc: 'Empower institutions and academies with auto-graded coding tests, live batches, and student readiness scores.',
      price: '₹7,999 / mo',
      highlights: ['In-Browser IDE', 'AI Proctoring', 'Placement Analytics']
    }
  ];

  // Branches state
  const [selectedBranch, setSelectedBranch] = useState(0);
  const branches = [
    {
      name: 'Gobichettipalayam',
      role: 'Global Headquarters',
      address: 'Gobichettipalayam, Erode District, Tamil Nadu 638452',
      url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.825206771124!2d77.45208197505197!3d11.4474958931111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba93d0024c1379d%3A0xa2fdf9df2e3aa229!2sTHIRAN360AI!5e0!3m2!1sen!2sin!4v1715678901234!5m2!1sen!2sin'
    },
    {
      name: 'Chennai',
      role: 'Engineering & Client Hub',
      address: 'T. Nagar, Chennai, Tamil Nadu 600017',
      url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.974415516999!2d80.23608797507641!3d13.030720893115456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267aca5c479bf%3A0x80438f7a91125c80!2sThiran%20Technologies%20Private%20Limited!5e0!3m2!1sen!2sin!4v1715678910111!5m2!1sen!2sin'
    },
    {
      name: 'Bengaluru',
      role: 'AI & Innovation Lab',
      address: 'HSR Layout, Bengaluru, Karnataka 560102',
      url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.384666571434!2d77.62865417507498!3d12.916045793105747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae149214dcc221%3A0xbc38b6634d3a25b7!2sReckonsys%20Tech%20Labs%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1715678915555!5m2!1sen!2sin'
    }
  ];

  const clients = [
    'MSR Enterprises',
    'Kovais Beauty',
    'Shine Solutions',
    'Kaykar Logistics',
    'Spoken Hindi Academy',
    'Coding Boss',
    'Ruby Wellness',
    'Texi Mobility'
  ];

  // FAQ state
  const [openFAQ, setOpenFAQ] = useState(0);
  const faqs = [
    {
      q: 'What core technology services does Thiran360AI provide?',
      a: 'We deliver full-stack web applications, Flutter & React Native mobile apps, IoT telemetry systems, cloud DevOps, digital marketing, and custom AI automation.'
    },
    {
      q: 'How fast can we launch an MVP or SaaS product?',
      a: 'Most MVPs and AI assistants launch in 3 to 6 weeks with weekly sprint demos, while full enterprise ERPs take 8 to 14 weeks.'
    },
    {
      q: 'Do you offer post-launch maintenance and SLA support?',
      a: 'Yes. Every deployment includes cloud monitoring, security updates, bug fixes, and dedicated engineering support.'
    },
    {
      q: 'Can we schedule an in-person consultation at your branches?',
      a: 'Absolutely! You can meet our teams in Gobichettipalayam, Chennai, or Bengaluru, or book a live virtual architecture session.'
    }
  ];

  // Contact form & Quote modal states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Web Development',
    message: ''
  });
  const [formNotice, setFormNotice] = useState('');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteForm, setQuoteForm] = useState({ name: '', email: '', scope: 'Web App', notes: '' });
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  // Floating AI Helper state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Vanakkam! Ask me about Thiran360AI services, timelines, or SaaS product demos.' }
  ]);

  const activeTheme = DARK_BLUE_MODES[layoutMode];
  const c = activeTheme.colors;

  const cardStyle = {
    background: c.surface,
    border: `1.5px solid ${c.border}`,
    borderRadius: c.radius,
    boxShadow: c.shadow,
    color: c.text
  };

  const navigateTo = (sectionId, tabName) => {
    setMobileMenuOpen(false);
    if (layoutMode === 'tabbedWorkspace' && tabName) {
      setWorkspaceTab(tabName);
      const ws = document.getElementById('workspace-anchor');
      if (ws) ws.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRequestDemo = (productTitle) => {
    setFormData((prev) => ({
      ...prev,
      interest: productTitle,
      message: `Hi Thiran360AI team, I would like to book a live demo of ${productTitle}.`
    }));
    navigateTo('contact', 'contact');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setFormNotice('Please enter your Name and Email address.');
      return;
    }
    setFormNotice(`Thank you ${formData.name}! Our team will contact you shortly regarding ${formData.interest}.`);
    setFormData({ name: '', email: '', phone: '', interest: 'Web Development', message: '' });
    setTimeout(() => setFormNotice(''), 4500);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    if (!quoteForm.name.trim() || !quoteForm.email.trim()) return;
    setQuoteSubmitted(true);
    setTimeout(() => {
      setQuoteSubmitted(false);
      setQuoteModalOpen(false);
      setQuoteForm({ name: '', email: '', scope: 'Web App', notes: '' });
    }, 1800);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput.trim();
    setChatMessages((prev) => [...prev, { sender: 'user', text }]);
    setChatInput('');
    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply = 'We build custom Web, Mobile, IoT, and AI solutions. Click "Get Quote" anytime for a tailored estimate!';
      if (lower.includes('price') || lower.includes('cost') || lower.includes('budget')) {
        reply = 'SaaS plans start at ₹2,499/mo, and custom projects range from ₹85K to ₹5L+ depending on scope.';
      } else if (lower.includes('branch') || lower.includes('location') || lower.includes('where')) {
        reply = 'We operate out of Gobichettipalayam (HQ), Chennai, and Bengaluru.';
      } else if (lower.includes('demo') || lower.includes('product')) {
        reply = 'Our flagship products include ThiranBot Enterprise, Thiran360 ERP, SmartTrack Fleet, and SkillPulse LMS.';
      }
      setChatMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 350);
  };

  const filteredProducts =
    productFilter === 'All'
      ? products
      : products.filter((p) => p.category === productFilter);

  const currentScope = scopePresets[estimatorType];

  // Reusable Sections
  const renderServicesSection = () => (
    <section id="services" style={{ padding: '76px 24px', borderBottom: `1px solid ${c.border}` }}>
      <div style={{ maxWidth: '1220px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '42px' }}>
          <span
            style={{
              background: c.pillBg,
              color: c.accent,
              border: `1px solid ${c.border}`,
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.8px',
              textTransform: 'uppercase'
            }}
          >
            Capabilities & Stack
          </span>
          <h2 style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.6rem)', fontWeight: 800, marginTop: '12px' }}>
            Comprehensive <span style={{ color: c.accent }}>Technology Solutions</span>
          </h2>
        </div>

        {layoutMode === 'cardStudio' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '22px' }}>
            {services.map((srv, idx) => (
              <div key={idx} className="db-card-hover" style={{ ...cardStyle, padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <span style={{ fontSize: '2rem' }}>{srv.icon}</span>
                    <span style={{ background: c.pillBg, color: c.accent, padding: '4px 12px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700 }}>
                      {srv.badge}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '10px' }}>{srv.title}</h3>
                  <p style={{ color: c.muted, fontSize: '0.93rem', lineHeight: 1.65, marginBottom: '16px' }}>{srv.summary}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
                    {srv.stack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          background: c.surfaceAlt,
                          border: `1px solid ${c.border}`,
                          color: c.accent,
                          padding: '4px 10px',
                          borderRadius: '8px',
                          fontSize: '0.76rem',
                          fontWeight: 700
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, interest: srv.title }));
                    navigateTo('contact', 'contact');
                  }}
                  style={{
                    width: '100%',
                    background: c.primaryGrad,
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '11px 16px',
                    borderRadius: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Discuss {srv.title} →
                </button>
              </div>
            ))}
          </div>
        ) : (
          /* Master-Detail 2-Pane Inspector */
          <div className="resp-2col" style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.2fr', gap: '26px', alignItems: 'stretch' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {services.map((srv, idx) => {
                const active = selectedService === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedService(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '16px 20px',
                      borderRadius: '16px',
                      border: `1.5px solid ${active ? c.accent : c.border}`,
                      background: active ? c.surfaceAlt : c.surface,
                      color: c.text,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '1.45rem' }}>{srv.icon}</span>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '1rem' }}>{srv.title}</div>
                        <div style={{ fontSize: '0.78rem', color: active ? c.accent : c.muted, fontWeight: 600 }}>
                          {srv.badge}
                        </div>
                      </div>
                    </div>
                    <span style={{ color: active ? c.accent : c.muted, fontWeight: 800 }}>→</span>
                  </button>
                );
              })}
            </div>

            <div style={{ ...cardStyle, padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                  <span style={{ fontSize: '2.3rem' }}>{services[selectedService].icon}</span>
                  <div>
                    <span style={{ background: c.pillBg, color: c.accent, padding: '4px 12px', borderRadius: '999px', fontSize: '0.76rem', fontWeight: 700 }}>
                      {services[selectedService].badge}
                    </span>
                    <h3 style={{ fontSize: '1.55rem', fontWeight: 800, marginTop: '6px' }}>
                      {services[selectedService].title}
                    </h3>
                  </div>
                </div>

                <p style={{ color: c.muted, fontSize: '1rem', lineHeight: 1.7, marginBottom: '22px' }}>
                  {services[selectedService].summary}
                </p>

                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: '12px' }}>
                  Key Deliverables
                </div>
                <div className="deliverable-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '24px' }}>
                  {services[selectedService].deliverables.map((del, dIdx) => (
                    <div
                      key={dIdx}
                      style={{
                        background: c.surfaceAlt,
                        border: `1px solid ${c.border}`,
                        padding: '11px 14px',
                        borderRadius: '12px',
                        fontSize: '0.88rem',
                        fontWeight: 600
                      }}
                    >
                      ✓ {del}
                    </div>
                  ))}
                </div>

                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: '10px' }}>
                  Technology Stack
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {services[selectedService].stack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        background: c.pillBg,
                        border: `1px solid ${c.border}`,
                        color: '#E0F2FE',
                        padding: '6px 12px',
                        borderRadius: '10px',
                        fontSize: '0.82rem',
                        fontWeight: 700
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: `1px solid ${c.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <span style={{ color: c.muted, fontSize: '0.88rem' }}>
                  Need a custom architecture plan?
                </span>
                <button
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, interest: services[selectedService].title }));
                    navigateTo('contact', 'contact');
                  }}
                  style={{
                    background: c.primaryGrad,
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '12px 22px',
                    borderRadius: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Start {services[selectedService].title} Project →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );

  const renderProductsSection = () => (
    <section id="products" style={{ padding: '76px 24px', borderBottom: `1px solid ${c.border}` }}>
      <div style={{ maxWidth: '1220px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '34px' }}>
          <span
            style={{
              background: c.pillBg,
              color: c.accent,
              border: `1px solid ${c.border}`,
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.8px',
              textTransform: 'uppercase'
            }}
          >
            SaaS & AI Products
          </span>
          <h2 style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.6rem)', fontWeight: 800, marginTop: '12px' }}>
            Ready-to-Deploy <span style={{ color: c.accent }}>Enterprise Platforms</span>
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '34px' }}>
          {['All', 'AI Suite', 'SaaS ERP', 'IoT Cloud', 'EdTech'].map((cat) => {
            const active = productFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setProductFilter(cat)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '999px',
                  border: `1.5px solid ${active ? c.accent : c.border}`,
                  background: active ? c.primaryGrad : c.surface,
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  cursor: 'pointer'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(275px, 1fr))', gap: '22px' }}>
          {filteredProducts.map((prod, idx) => (
            <div key={idx} className="db-card-hover" style={{ ...cardStyle, padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span style={{ background: c.pillBg, color: c.accent, padding: '5px 12px', borderRadius: '999px', fontSize: '0.76rem', fontWeight: 700 }}>
                  {prod.category}
                </span>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginTop: '14px', marginBottom: '6px' }}>
                  {prod.title}
                </h3>
                <div style={{ color: c.accent, fontSize: '0.84rem', fontWeight: 700, marginBottom: '12px' }}>
                  {prod.tagline}
                </div>
                <p style={{ color: c.muted, fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '16px' }}>
                  {prod.desc}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
                  {prod.highlights.map((h, hIdx) => (
                    <div key={hIdx} style={{ fontSize: '0.84rem', color: '#CBD5E1', fontWeight: 600 }}>
                      ✦ {h}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ paddingTop: '16px', borderTop: `1px solid ${c.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                <span style={{ fontWeight: 800, color: c.accent, fontSize: '1.02rem' }}>{prod.price}</span>
                <button
                  onClick={() => handleRequestDemo(prod.title)}
                  style={{
                    background: c.primaryGrad,
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '9px 16px',
                    borderRadius: '12px',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer'
                  }}
                >
                  Request Demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const renderAboutAndClientsSection = () => (
    <section id="about" style={{ padding: '76px 24px', borderBottom: `1px solid ${c.border}` }}>
      <div style={{ maxWidth: '1220px', margin: '0 auto' }}>
        <div className="resp-2col" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '32px', alignItems: 'center', marginBottom: '56px' }}>
          <div>
            <span style={{ color: c.accent, fontWeight: 800, fontSize: '0.82rem', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
              About Thiran360AI
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)', fontWeight: 800, marginTop: '10px', marginBottom: '16px', lineHeight: 1.2 }}>
              Where Talent (Thiran) Meets <span style={{ color: c.accent }}>360° AI Engineering</span>
            </h2>
            <p style={{ color: c.muted, lineHeight: 1.75, marginBottom: '14px' }}>
              <strong style={{ color: c.text }}>Thiran</strong> stands for innate skill and engineering craftsmanship. Our <strong style={{ color: c.text }}>360° approach</strong> unites product design, full-stack web & mobile apps, IoT hardware integration, and enterprise AI under one roof.
            </p>
            <p style={{ color: c.muted, lineHeight: 1.75 }}>
              Backed by 48+ engineers and 60+ successful deliveries across Gobichettipalayam, Chennai, and Bengaluru, we help businesses scale with confidence.
            </p>
          </div>

          <div style={{ ...cardStyle, padding: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div
                className="layout-mode-switcher"
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: c.primaryGrad,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '1.05rem'
                }}
              >
                MG
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.15rem' }}>Maanickavasagar G</div>
                <div style={{ color: c.accent, fontWeight: 700, fontSize: '0.88rem' }}>
                  Chief Executive Officer & Founder
                </div>
              </div>
            </div>
            <p style={{ color: '#CBD5E1', fontStyle: 'italic', lineHeight: 1.75, fontSize: '0.98rem' }}>
              "At Thiran, our vision is to empower innovation through intelligence — creating tech that doesn't just work, but inspires."
            </p>
          </div>
        </div>

        {/* Clients Grid */}
        <div style={{ marginBottom: '56px' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.8px', textAlign: 'center', marginBottom: '20px' }}>
            Trusted By Industry Partners & Clients
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
            {clients.map((cl, idx) => (
              <div
                key={idx}
                className="db-card-hover"
                style={{
                  ...cardStyle,
                  padding: '18px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <div
                  className="mobile-nav-inner"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: c.primaryGrad,
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    flexShrink: 0
                  }}
                >
                  {cl.charAt(0)}
                </div>
                <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>{cl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div style={{ maxWidth: '840px', margin: '0 auto' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, textAlign: 'center', marginBottom: '22px' }}>
            Frequently Asked <span style={{ color: c.accent }}>Questions</span>
          </h3>
          {faqs.map((item, idx) => (
            <div
              key={idx}
              style={{
                ...cardStyle,
                marginBottom: '12px',
                overflow: 'hidden'
              }}
            >
              <div
                onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                style={{
                  padding: '18px 22px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span>{item.q}</span>
                <span style={{ color: c.accent, fontSize: '1.35rem', fontWeight: 800 }}>
                  {openFAQ === idx ? '−' : '+'}
                </span>
              </div>
              {openFAQ === idx && (
                <div style={{ padding: '0 22px 18px', color: c.muted, lineHeight: 1.7, fontSize: '0.95rem' }}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const renderContactAndBranchesSection = () => (
    <section id="contact" style={{ padding: '76px 24px' }}>
      <div style={{ maxWidth: '1220px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span
            style={{
              background: c.pillBg,
              color: c.accent,
              border: `1px solid ${c.border}`,
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.8px',
              textTransform: 'uppercase'
            }}
          >
            Branches & Contact
          </span>
          <h2 style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.6rem)', fontWeight: 800, marginTop: '12px' }}>
            Let's Build Something <span style={{ color: c.accent }}>Amazing Together</span>
          </h2>
        </div>

        <div className="resp-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}>
          {/* Contact Form */}
          <form onSubmit={handleFormSubmit} style={{ ...cardStyle, padding: '30px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '6px' }}>Send an Inquiry</h3>
            <p style={{ color: c.muted, fontSize: '0.9rem', marginBottom: '18px' }}>
              Tell us about your project or product demo requirement.
            </p>

            {formNotice && (
              <div
                style={{
                  background: 'rgba(56, 189, 248, 0.14)',
                  border: `1px solid ${c.accent}`,
                  color: '#E0F2FE',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  marginBottom: '16px',
                  fontSize: '0.88rem',
                  fontWeight: 700
                }}
              >
                {formNotice}
              </div>
            )}

            <input
              placeholder="Full Name *"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{
                width: '100%',
                padding: '13px 15px',
                borderRadius: '12px',
                border: `1px solid ${c.border}`,
                background: c.surfaceAlt,
                color: c.text,
                marginBottom: '14px',
                outline: 'none'
              }}
            />

            <input
              placeholder="Email Address *"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={{
                width: '100%',
                padding: '13px 15px',
                borderRadius: '12px',
                border: `1px solid ${c.border}`,
                background: c.surfaceAlt,
                color: c.text,
                marginBottom: '14px',
                outline: 'none'
              }}
            />

            <select
              value={formData.interest}
              onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
              style={{
                width: '100%',
                padding: '13px 15px',
                borderRadius: '12px',
                border: `1px solid ${c.border}`,
                background: c.surfaceAlt,
                color: c.text,
                marginBottom: '14px',
                outline: 'none'
              }}
            >
              <option value="Web Development">Service: Web Development</option>
              <option value="Mobile Apps">Service: Mobile Apps</option>
              <option value="IoT Solutions">Service: IoT Solutions</option>
              <option value="Backend & DevOps">Service: Backend & DevOps</option>
              <option value="Digital Marketing">Service: Digital Marketing</option>
              <option value="AI Automation">Service: AI Automation</option>
              <option value="ThiranBot Enterprise">Demo: ThiranBot Enterprise</option>
              <option value="Thiran360 ERP">Demo: Thiran360 ERP</option>
              <option value="SmartTrack Fleet">Demo: SmartTrack Fleet</option>
              <option value="SkillPulse LMS">Demo: SkillPulse LMS</option>
            </select>

            <textarea
              placeholder="Project details, timeline, or questions..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              style={{
                width: '100%',
                height: '110px',
                padding: '13px 15px',
                borderRadius: '12px',
                border: `1px solid ${c.border}`,
                background: c.surfaceAlt,
                color: c.text,
                marginBottom: '16px',
                resize: 'vertical',
                outline: 'none'
              }}
            />

            <button
              type="submit"
              style={{
                width: '100%',
                background: c.primaryGrad,
                color: '#FFFFFF',
                border: 'none',
                padding: '14px',
                borderRadius: '14px',
                fontWeight: 700,
                fontSize: '0.96rem',
                cursor: 'pointer'
              }}
            >
              Submit Inquiry →
            </button>
          </form>

          {/* Branch Switcher + Map */}
          <div style={{ ...cardStyle, padding: '30px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '6px' }}>Our Branches</h3>
            <p style={{ color: c.muted, fontSize: '0.9rem', marginBottom: '16px' }}>
              Select a branch to view our office location:
            </p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
              {branches.map((br, idx) => {
                const active = selectedBranch === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedBranch(idx)}
                    style={{
                      padding: '9px 15px',
                      borderRadius: '12px',
                      border: `1.5px solid ${active ? c.accent : c.border}`,
                      background: active ? c.primaryGrad : c.surfaceAlt,
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      cursor: 'pointer'
                    }}
                  >
                    📍 {br.name}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                background: c.surfaceAlt,
                border: `1px solid ${c.border}`,
                borderRadius: '14px',
                padding: '14px 16px',
                marginBottom: '16px'
              }}
            >
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: c.accent, textTransform: 'uppercase' }}>
                {branches[selectedBranch].role}
              </div>
              <div style={{ fontWeight: 700, marginTop: '4px', fontSize: '0.94rem' }}>
                {branches[selectedBranch].address}
              </div>
            </div>

            <div style={{ height: '245px', borderRadius: '16px', overflow: 'hidden', border: `1px solid ${c.border}` }}>
              <iframe
                src={branches[selectedBranch].url}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Thiran360AI Branch Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div style={{ minHeight: '100vh', background: c.bg, color: c.text, transition: 'background 0.3s ease' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Plus Jakarta Sans', sans-serif; background: #050B18; color: #F8FAFC; overflow-x: hidden; }
        .db-card-hover { transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease; }
        .db-card-hover:hover { transform: translateY(-4px); border-color: rgba(56, 189, 248, 0.55) !important; box-shadow: 0 22px 46px -12px rgba(37, 99, 235, 0.28) !important; }
        @media (max-width: 960px) {
          .resp-2col { grid-template-columns: 1fr !important; }
          .desktop-nav { display: none !important; }
          .mobile-nav-btn { display: inline-flex !important; }
          section { padding-left: 16px !important; padding-right: 16px !important; }
          .layout-mode-switcher { padding: 8px 12px !important; }
          .layout-mode-options {
            width: 100%;
            overflow-x: auto;
            flex-wrap: nowrap !important;
            padding-bottom: 4px;
            scrollbar-width: thin;
          }
          .layout-mode-options button {
            flex: 0 0 auto;
          }
          .hero-impact-metrics {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .scope-estimator-options,
          .scope-estimator-results,
          .deliverable-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .chat-widget {
            right: 12px !important;
            bottom: 12px !important;
          }
        }
        @media (max-width: 600px) {
          body { font-size: 14px; }
          section { padding-top: 56px !important; padding-bottom: 56px !important; }
          .hero-mobile { padding: 48px 16px 56px !important; }
          .hero-mobile h1 { font-size: clamp(2rem, 10.5vw, 3rem) !important; line-height: 1.08 !important; }
          .hero-mobile p { font-size: 0.96rem !important; }
          .hero-impact-metrics,
          .scope-estimator-options {
            grid-template-columns: 1fr 1fr !important;
          }
          .scope-estimator-results,
          .deliverable-grid {
            grid-template-columns: 1fr !important;
          }
          .mobile-nav-inner { padding: 12px 16px !important; }
          .mobile-nav-inner > div:nth-child(1) div:nth-child(2) div:nth-child(2) {
            display: none;
          }
          .layout-mode-label { display: none; }
          .layout-mode-options button {
            max-width: 180px;
            font-size: 0.72rem !important;
          }
          .chat-widget .chat-window {
            width: calc(100vw - 24px) !important;
            max-width: none !important;
          }
          .quote-modal-card {
            max-height: calc(100vh - 24px);
            overflow-y: auto;
          }
        }
      `}</style>

      {/* TOP DARK-BLUE LAYOUT MODE SWITCHER */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1200,
          background: '#030712',
          borderBottom: `1px solid ${c.border}`,
          padding: '10px 20px'
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                background: c.primaryGrad,
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.72rem',
                padding: '4px 10px',
                borderRadius: '999px',
                letterSpacing: '0.6px',
                textTransform: 'uppercase'
              }}
            >
              Dark Blue Edition
            </span>
            <span style={{ fontSize: '0.84rem', color: '#CBD5E1', fontWeight: 600 }}>
              Layout Mode:
            </span>
          </div>

          <div className="layout-mode-options" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {Object.values(DARK_BLUE_MODES).map((m) => {
              const active = layoutMode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setLayoutMode(m.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '10px',
                    border: active ? `1.5px solid ${c.accent}` : `1px solid ${c.border}`,
                    background: active ? 'rgba(37, 99, 235, 0.28)' : '#0B172E',
                    color: active ? '#7DD3FC' : '#CBD5E1',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    cursor: 'pointer'
                  }}
                >
                  {m.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <nav
        style={{
          background: 'rgba(5, 11, 24, 0.9)',
          backdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${c.border}`,
          padding: '15px 24px'
        }}
      >
        <div
          style={{
            maxWidth: '1220px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div
            onClick={() => navigateTo('home', 'services')}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: c.primaryGrad,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.88rem',
                boxShadow: '0 6px 18px rgba(37, 99, 235, 0.4)'
              }}
            >
              T360
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.4px' }}>
                Thiran<span style={{ color: c.accent }}>360AI</span>
              </div>
              <div style={{ fontSize: '0.72rem', color: c.muted, fontWeight: 600 }}>
                {activeTheme.tag}
              </div>
            </div>
          </div>

          <div className="desktop-nav" style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <span onClick={() => navigateTo('home', 'services')} style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.92rem' }}>
              Home
            </span>
            <span onClick={() => navigateTo('services', 'services')} style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.92rem' }}>
              Services
            </span>
            <span onClick={() => navigateTo('products', 'products')} style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.92rem' }}>
              Products
            </span>
            <span onClick={() => navigateTo('about', 'about')} style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.92rem' }}>
              About
            </span>
            <span onClick={() => navigateTo('contact', 'contact')} style={{ cursor: 'pointer', fontWeight: 700, fontSize: '0.92rem' }}>
              Contact
            </span>
            <button
              onClick={() => setQuoteModalOpen(true)}
              style={{
                background: c.primaryGrad,
                color: '#FFFFFF',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(37, 99, 235, 0.35)'
              }}
            >
              Get Quote →
            </button>
          </div>

          <button
            className="mobile-nav-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: c.surfaceAlt,
              border: `1px solid ${c.border}`,
              color: c.accent,
              padding: '8px 12px',
              borderRadius: '10px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {mobileMenuOpen && (
          <div style={{ paddingTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { label: 'Home', id: 'home', tab: 'services' },
              { label: 'Services', id: 'services', tab: 'services' },
              { label: 'Products', id: 'products', tab: 'products' },
              { label: 'About', id: 'about', tab: 'about' },
              { label: 'Contact', id: 'contact', tab: 'contact' }
            ].map((item) => (
              <div
                key={item.label}
                onClick={() => navigateTo(item.id, item.tab)}
                style={{ padding: '8px 4px', fontWeight: 700, borderBottom: `1px solid ${c.border}`, cursor: 'pointer' }}
              >
                {item.label}
              </div>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setQuoteModalOpen(true);
              }}
              style={{
                background: c.primaryGrad,
                color: '#FFFFFF',
                border: 'none',
                padding: '11px',
                borderRadius: '10px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Get Quote →
            </button>
          </div>
        )}
      </nav>

      {/* =====================================================================
          HERO SECTION + INTERACTIVE PROJECT SCOPE ESTIMATOR
         ===================================================================== */}
      <header id="home" className="hero-mobile" style={{ background: c.heroBg, padding: '68px 24px 72px', borderBottom: `1px solid ${c.border}` }}>
        <div style={{ maxWidth: '1220px', margin: '0 auto' }}>
          <div className="resp-2col" style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.95fr', gap: '38px', alignItems: 'center' }}>
            <div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: c.pillBg,
                  color: c.accent,
                  border: `1px solid ${c.border}`,
                  padding: '7px 16px',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: 700
                }}
              >
                ✦ AI-Powered Software Powerhouse
              </span>

              <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.65rem)', fontWeight: 800, lineHeight: 1.12, margin: '20px 0', letterSpacing: '-1px' }}>
                Transform Ideas Into{' '}
                <span style={{ background: 'linear-gradient(135deg, #38BDF8, #60A5FA, #2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Digital Reality
                </span>
              </h1>

              <p style={{ color: c.muted, fontSize: '1.08rem', lineHeight: 1.72, marginBottom: '28px', maxWidth: '560px' }}>
                Enterprise web applications, cross-platform mobile apps, IoT ecosystems, and custom AI automation engineered for modern businesses.
              </p>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '34px' }}>
                <button
                  onClick={() => navigateTo('products', 'products')}
                  style={{
                    background: c.primaryGrad,
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '14px 28px',
                    borderRadius: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 10px 26px rgba(37, 99, 235, 0.38)'
                  }}
                >
                  Explore Products →
                </button>
                <button
                  onClick={() => setQuoteModalOpen(true)}
                  style={{
                    background: c.surface,
                    color: c.text,
                    border: `1.5px solid ${c.border}`,
                    padding: '14px 28px',
                    borderRadius: '14px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Estimate Your Project
                </button>
              </div>

              {/* Compact Impact Metrics */}
              <div className="hero-impact-metrics" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                {[
                  { num: 60, suffix: '+', label: 'Projects' },
                  { num: 40, suffix: '+', label: 'Partners' },
                  { num: 48, suffix: '+', label: 'Engineers' },
                  { num: 5, suffix: '+ Yrs', label: 'Experience' }
                ].map((st, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: c.surface,
                      border: `1px solid ${c.border}`,
                      borderRadius: '14px',
                      padding: '12px 10px',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{ fontSize: '1.35rem', fontWeight: 800, color: c.accent }}>
                      <Counter end={st.num} />{st.suffix}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: c.muted, fontWeight: 600, marginTop: '2px' }}>
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Project Scope Estimator Card */}
            <div style={{ ...cardStyle, padding: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span style={{ fontWeight: 800, fontSize: '1.08rem' }}>Interactive Scope Estimator</span>
                <span style={{ background: c.pillBg, color: c.accent, padding: '4px 10px', borderRadius: '999px', fontSize: '0.74rem', fontWeight: 700 }}>
                  Live Calculator
                </span>
              </div>

              <p style={{ color: c.muted, fontSize: '0.88rem', marginBottom: '14px' }}>
                Choose your solution type to preview estimated timeline, budget, and stack:
              </p>

              <div className="scope-estimator-options" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '18px' }}>
                {Object.keys(scopePresets).map((type) => {
                  const active = estimatorType === type;
                  return (
                    <button
                      key={type}
                      onClick={() => setEstimatorType(type)}
                      style={{
                        padding: '10px 12px',
                        borderRadius: '12px',
                        border: `1.5px solid ${active ? c.accent : c.border}`,
                        background: active ? c.primaryGrad : c.surfaceAlt,
                        color: '#FFFFFF',
                        fontWeight: 700,
                        fontSize: '0.86rem',
                        cursor: 'pointer'
                      }}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>

              <div className="scope-estimator-results" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <div style={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: '14px', padding: '14px' }}>
                  <div style={{ fontSize: '0.74rem', color: c.muted, fontWeight: 700, textTransform: 'uppercase' }}>
                    Est. Timeline
                  </div>
                  <div style={{ fontSize: '1.12rem', fontWeight: 800, color: c.accent, marginTop: '4px' }}>
                    {currentScope.timeline}
                  </div>
                </div>
                <div style={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: '14px', padding: '14px' }}>
                  <div style={{ fontSize: '0.74rem', color: c.muted, fontWeight: 700, textTransform: 'uppercase' }}>
                    Est. Investment
                  </div>
                  <div style={{ fontSize: '1.12rem', fontWeight: 800, color: '#F8FAFC', marginTop: '4px' }}>
                    {currentScope.budget}
                  </div>
                </div>
              </div>

              <div style={{ background: c.surfaceAlt, border: `1px solid ${c.border}`, borderRadius: '14px', padding: '14px', marginBottom: '16px' }}>
                <div style={{ fontSize: '0.74rem', color: c.muted, fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
                  Dedicated Squad
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '10px' }}>
                  {currentScope.team}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {currentScope.stack.map((stItem, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: c.pillBg,
                        color: c.accent,
                        padding: '4px 10px',
                        borderRadius: '8px',
                        fontSize: '0.76rem',
                        fontWeight: 700
                      }}
                    >
                      {stItem}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setQuoteForm((prev) => ({ ...prev, scope: estimatorType }));
                  setQuoteModalOpen(true);
                }}
                style={{
                  width: '100%',
                  background: c.primaryGrad,
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '12px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Lock This {estimatorType} Estimate →
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* =====================================================================
          BODY CONTENT — TABBED WORKSPACE OR FULL DARK-BLUE SCROLL
         ===================================================================== */}
      {layoutMode === 'tabbedWorkspace' ? (
        <div id="workspace-anchor">
          <div style={{ background: c.surface, borderBottom: `1px solid ${c.border}`, padding: '14px 24px' }}>
            <div style={{ maxWidth: '1220px', margin: '0 auto', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {[
                { id: 'services', label: '⚙️ Services & Stack' },
                { id: 'products', label: '🚀 SaaS Products' },
                { id: 'about', label: '🏢 About, CEO & Clients' },
                { id: 'contact', label: '📍 Branches & Contact' }
              ].map((tab) => {
                const active = workspaceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setWorkspaceTab(tab.id)}
                    style={{
                      padding: '10px 20px',
                      borderRadius: '12px',
                      border: `1.5px solid ${active ? c.accent : c.border}`,
                      background: active ? c.primaryGrad : c.surfaceAlt,
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      cursor: 'pointer'
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {workspaceTab === 'services' && renderServicesSection()}
          {workspaceTab === 'products' && renderProductsSection()}
          {workspaceTab === 'about' && renderAboutAndClientsSection()}
          {workspaceTab === 'contact' && renderContactAndBranchesSection()}
        </div>
      ) : (
        <>
          {renderServicesSection()}
          {renderProductsSection()}
          {renderAboutAndClientsSection()}
          {renderContactAndBranchesSection()}
        </>
      )}

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${c.border}`, padding: '30px 24px', background: '#030712' }}>
        <div style={{ maxWidth: '1220px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <div style={{ fontWeight: 800 }}>
            Thiran<span style={{ color: c.accent }}>360AI</span>{' '}
            <span style={{ fontWeight: 500, color: c.muted, fontSize: '0.88rem' }}>
              • Dark Blue Edition ({activeTheme.name})
            </span>
          </div>
          <div style={{ color: c.muted, fontSize: '0.86rem', fontWeight: 600 }}>
            © 2026 Thiran360AI • Gobichettipalayam • Chennai • Bengaluru
          </div>
        </div>
      </footer>

      {/* GET QUOTE MODAL */}
      {quoteModalOpen && (
        <div
          onClick={() => setQuoteModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(2, 6, 23, 0.78)',
            backdropFilter: 'blur(6px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              ...cardStyle,
              width: '100%',
              maxWidth: '480px',
              padding: '28px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Request Custom Quote</h3>
              <button
                onClick={() => setQuoteModalOpen(false)}
                style={{ background: c.surfaceAlt, color: c.text, border: `1px solid ${c.border}`, width: '34px', height: '34px', borderRadius: '10px', cursor: 'pointer', fontWeight: 800 }}
              >
                ✕
              </button>
            </div>

            {quoteSubmitted ? (
              <div style={{ padding: '24px', textAlign: 'center', background: c.surfaceAlt, borderRadius: '14px', border: `1px solid ${c.accent}` }}>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>✅</div>
                <div style={{ fontWeight: 800, color: c.accent }}>Quote Request Sent!</div>
                <p style={{ color: c.muted, fontSize: '0.9rem', marginTop: '6px' }}>
                  Our solution architect will send your detailed proposal within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit}>
                <input
                  required
                  placeholder="Your Name *"
                  value={quoteForm.name}
                  onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: `1px solid ${c.border}`,
                    background: c.surfaceAlt,
                    color: c.text,
                    marginBottom: '12px',
                    outline: 'none'
                  }}
                />
                <input
                  required
                  type="email"
                  placeholder="Work Email *"
                  value={quoteForm.email}
                  onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: `1px solid ${c.border}`,
                    background: c.surfaceAlt,
                    color: c.text,
                    marginBottom: '12px',
                    outline: 'none'
                  }}
                />
                <select
                  value={quoteForm.scope}
                  onChange={(e) => setQuoteForm({ ...quoteForm, scope: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: `1px solid ${c.border}`,
                    background: c.surfaceAlt,
                    color: c.text,
                    marginBottom: '12px',
                    outline: 'none'
                  }}
                >
                  <option value="Web App">Scope: Web App ({scopePresets['Web App'].budget})</option>
                  <option value="Mobile App">Scope: Mobile App ({scopePresets['Mobile App'].budget})</option>
                  <option value="IoT System">Scope: IoT System ({scopePresets['IoT System'].budget})</option>
                  <option value="AI Bot">Scope: AI Bot ({scopePresets['AI Bot'].budget})</option>
                </select>
                <textarea
                  placeholder="Brief notes on features or target launch date..."
                  value={quoteForm.notes}
                  onChange={(e) => setQuoteForm({ ...quoteForm, notes: e.target.value })}
                  style={{
                    width: '100%',
                    height: '90px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: `1px solid ${c.border}`,
                    background: c.surfaceAlt,
                    color: c.text,
                    marginBottom: '14px',
                    resize: 'vertical',
                    outline: 'none'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    background: c.primaryGrad,
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '13px',
                    borderRadius: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Send Proposal Request →
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* FLOATING DARK-BLUE AI HELPER WIDGET */}
      <div className="chat-widget" style={{ position: 'fixed', bottom: '22px', right: '22px', zIndex: 1300 }}>
        {chatOpen && (
          <div
            style={{
              ...cardStyle,
              width: '330px',
              maxWidth: 'calc(100vw - 32px)',
              height: '400px',
              marginBottom: '12px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                padding: '13px 16px',
                background: c.primaryGrad,
                color: '#FFFFFF',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontWeight: 800,
                fontSize: '0.92rem'
              }}
            >
              <span>🤖 Thiran360AI Assistant</span>
              <button
                onClick={() => setChatOpen(false)}
                style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', fontWeight: 800 }}
              >
                ✕
              </button>
            </div>

            <div style={{ flex: 1, padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    background: msg.sender === 'user' ? c.primary : c.surfaceAlt,
                    border: msg.sender === 'user' ? 'none' : `1px solid ${c.border}`,
                    color: '#F8FAFC',
                    padding: '10px 13px',
                    borderRadius: '14px',
                    maxWidth: '84%',
                    fontSize: '0.88rem',
                    lineHeight: 1.5
                  }}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleSendChat} style={{ display: 'flex', gap: '8px', padding: '10px', borderTop: `1px solid ${c.border}` }}>
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about pricing, demos..."
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: `1px solid ${c.border}`,
                  background: c.surfaceAlt,
                  color: c.text,
                  fontSize: '0.86rem',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  background: c.primaryGrad,
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '0 14px',
                  borderRadius: '10px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Send
              </button>
            </form>
          </div>
        )}

        <button
          onClick={() => setChatOpen(!chatOpen)}
          style={{
            background: c.primaryGrad,
            color: '#FFFFFF',
            border: `1px solid ${c.accent}`,
            padding: '13px 20px',
            borderRadius: '999px',
            fontWeight: 800,
            fontSize: '0.9rem',
            cursor: 'pointer',
            boxShadow: '0 12px 28px rgba(37, 99, 235, 0.45)'
          }}
        >
          {chatOpen ? '✕ Close' : '💬 AI Helper'}
        </button>
      </div>
    </div>
  );
}