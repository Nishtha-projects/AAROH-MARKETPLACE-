import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, 
  Sparkles, 
  Globe, 
  ShoppingBag, 
  HeartHandshake, 
  Palette, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  X, 
  ShieldCheck, 
  ExternalLink,
  Volume2,
  VolumeX,
  BookOpen
} from 'lucide-react';
import { getTranslation, getLanguageInfo } from '../data/translations';

export const InteractiveTourGuide = ({
  isOpen,
  onClose,
  lang = 'en',
  onOpenLanguageModal,
  onScrollToVision,
  onScrollToExplore,
  onOpenAuth,
  onOpenArtisanDash,
  reducedMotion = false
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const t = (k) => getTranslation(lang, k);
  const langInfo = getLanguageInfo(lang);
  const cardRef = useRef(null);

  const steps = [
    {
      id: 'welcome',
      number: 1,
      tag: 'आरम्भ • The Sanctuary',
      badgeColor: 'var(--accent-rose)',
      icon: '🪷',
      title: 'Welcome to Aaroh',
      subtitle: 'Living Cultural Craft Marketplace & Fair-Trade Sanctuary',
      narrative: 'Aaroh is born out of reverence for India’s living craft heritage. Across 32 States & Union Territories, millions of rural master artisans preserve four millennia of unbroken creative lineages—from Mithila paintings to Bastar Dokra and Kutch Rogan art.',
      pillars: [
        { icon: '🛡️', title: '0% Middleman Deductions', desc: '100% of listed artisan prices reach creators directly into verified bank accounts.' },
        { icon: '📜', title: 'Authentic Lineage & GI Tags', desc: 'Only authentic master artisans with verified Geographical Indication provenance.' },
        { icon: '🤝', title: 'Fair-Trade Escrow', desc: 'Secure payments released directly upon verified customer receipt.' }
      ],
      actionLabel: 'Discover Our Philosophy',
      actionIcon: <BookOpen size={16} />,
      onAction: () => {
        if (onScrollToVision) onScrollToVision();
        onClose();
      }
    },
    {
      id: 'languages',
      number: 2,
      tag: 'मातृभाषा • Native Inclusion',
      badgeColor: 'var(--accent-indigo)',
      icon: '🌐',
      title: 'Commerce in Native Mother Tongues',
      subtitle: '22 Scheduled Indian Languages + English in Real Native Scripts',
      narrative: 'Rural master craftspeople speak in their mother tongues. To bridge the digital divide, Aaroh supports real regional translations across Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Odia, Punjabi, and more, paired with native voice-to-text drafting.',
      pillars: [
        { icon: '🗣️', title: 'Real Native Scripts', desc: 'Devanagari, Bengali-Assamese, Gurmukhi, Tamil, Telugu, Gujarati & more.' },
        { icon: '🎙️', title: 'Voice-to-Text Studio', desc: 'Artisans record their craft narrative in regional dialects for instant listing drafts.' },
        { icon: '⚡', title: 'Instant Preference Persistence', desc: 'Your preferred language syncs smoothly across desktop and mobile.' }
      ],
      actionLabel: 'Open 23-Language Selector',
      actionIcon: <Globe size={16} />,
      onAction: () => {
        if (onOpenLanguageModal) onOpenLanguageModal();
        onClose();
      }
    },
    {
      id: 'catalog',
      number: 3,
      tag: 'शिल्प संपदा • Masterpiece Catalog',
      badgeColor: 'var(--accent-ochre)',
      icon: '🏺',
      title: '1,600+ Verified Masterpieces',
      subtitle: 'Explore Rare & Endangered Living Crafts Across 32 States',
      narrative: 'Every artwork on Aaroh is a one-of-a-kind heritage piece. Explore traditional paintings on handmade Lokta paper, lost-wax bell metal sculptures, Jaipur cobalt blue pottery, and freehand castor-oil Rogan silk textiles.',
      pillars: [
        { icon: '🏷️', title: 'Pan-India Craft Search', desc: 'Filter by State, region, craft tradition, and availability.' },
        { icon: '🔍', title: 'Verified Cultural Motifs', desc: 'Read the sacred symbolism, natural pigments, and artisan lineage behind every piece.' },
        { icon: '📦', title: 'Safe Multi-Layer Packaging', desc: 'Custom cushioning, rigid tubes, and transit insurance for zero breakage.' }
      ],
      actionLabel: 'Browse Marketplace Masterpieces',
      actionIcon: <ShoppingBag size={16} />,
      onAction: () => {
        if (onScrollToExplore) onScrollToExplore();
        onClose();
      }
    },
    {
      id: 'pricing',
      number: 4,
      tag: 'न्यायपूर्ण मूल्य • Fair Artisan Wages',
      badgeColor: 'var(--accent-olive)',
      icon: '⚖️',
      title: 'Radical Pricing Transparency',
      subtitle: 'No Mystery Markups • Mathematical Breakdown of Fair Labor',
      narrative: 'We reject arbitrary luxury retailer markups. Every creation on Aaroh features an honest, transparent cost breakdown: raw materials, actual hours of skilled handcraft, fair hourly wages, and packaging.',
      pillars: [
        { icon: '💵', title: 'Direct Production Costs', desc: 'Base materials + hours worked × minimum fair hourly wage floor.' },
        { icon: '✨', title: 'Ethical Lineage Premium', desc: 'Master artisans with GI credentials rightfully receive recognized heritage value.' },
        { icon: '💳', title: 'Artisan Retains 100%', desc: 'No distributor cuts or hidden platform listing commissions.' }
      ],
      actionLabel: 'Explore Fair Commissioning',
      actionIcon: <HeartHandshake size={16} />,
      onAction: () => {
        const el = document.getElementById('commissions-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'studio',
      number: 5,
      tag: 'शिल्पकार स्टूडियो • Creator Empowerment',
      badgeColor: 'var(--accent-terracotta)',
      icon: '🧭',
      title: 'Artisan Studio & Aaroh Saathi',
      subtitle: 'Intelligent AI Guidance, Studio Calculator & 1-Click Demo Login',
      narrative: 'Aaroh empowers artisans with modern digital tools built for simplicity: smartphone photo cleanup, voice-guided listing generation, and Aaroh Saathi—our intelligent advisor for exact pricing math, GI user certifications, and international export rules.',
      pillars: [
        { icon: '🤖', title: 'Aaroh Saathi (AI Guide)', desc: 'Tailored advice on price calculations, safe ceramic packaging, and natural dyes.' },
        { icon: '🔑', title: '1-Click Demo Sign In', desc: 'Instantly test both Artisan Studio and Customer Collector experiences.' },
        { icon: '📱', title: 'Mobile-First Studio', desc: 'Easy listing management, order tracking, and custom commission requests.' }
      ],
      actionLabel: 'Try 1-Click Demo Sign In',
      actionIcon: <Sparkles size={16} />,
      onAction: () => {
        if (onOpenAuth) onOpenAuth();
        onClose();
      }
    }
  ];

  const current = steps[currentStep];

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowLeft') {
        setCurrentStep((prev) => (prev > 0 ? prev - 1 : prev));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, steps.length, onClose]);

  // Trap focus or focus card on step change
  useEffect(() => {
    if (isOpen && cardRef.current) {
      cardRef.current.focus();
    }
  }, [isOpen, currentStep]);

  if (!isOpen) return null;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Completed tour
      try {
        localStorage.setItem('aaroh_tour_seen', 'true');
      } catch {}
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progressPercentage = Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <div 
      className="modal-overlay" 
      onClick={onClose} 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="tour-modal-title"
      style={{
        zIndex: 10050,
        backgroundColor: 'rgba(15, 22, 34, 0.72)',
        backdropFilter: 'blur(10px)',
        padding: 'clamp(12px, 3vw, 24px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div 
        ref={cardRef}
        tabIndex={-1}
        className="modal-card" 
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '740px',
          padding: 0,
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          boxShadow: '0 24px 80px rgba(15, 22, 34, 0.45), 0 0 0 1px rgba(213, 197, 178, 0.4)',
          backgroundColor: 'var(--bg-surface)',
          outline: 'none',
          animation: reducedMotion ? 'none' : 'modalPop 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Top Heritage Accent Bar & Step Progress */}
        <div style={{ position: 'relative', height: '6px', backgroundColor: 'var(--border-subtle)' }}>
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              width: `${progressPercentage}%`,
              background: 'linear-gradient(90deg, var(--accent-rose), var(--accent-ochre), var(--accent-indigo))',
              transition: 'width 0.35s ease'
            }}
          />
        </div>

        {/* Header with Title, Step Tag & Close */}
        <div 
          style={{
            padding: '24px clamp(20px, 4vw, 32px) 16px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            backgroundColor: 'var(--bg-surface-subtle)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div 
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-surface)',
                border: '1.5px solid var(--border-strong)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                boxShadow: 'var(--shadow-sm)',
                flexShrink: 0
              }}
            >
              <span>{current.icon}</span>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span 
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    color: current.badgeColor
                  }}
                >
                  {current.tag}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Step {current.number} of {steps.length}
                </span>
              </div>
              <h3 
                id="tour-modal-title"
                style={{
                  fontSize: 'clamp(1.2rem, 3vw, 1.45rem)',
                  margin: 0,
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 700,
                  letterSpacing: '-0.01em'
                }}
              >
                {current.title}
              </h3>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="modal-close-btn"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              transition: 'all 0.2s ease',
              flexShrink: 0
            }}
            title="Close Tour (Esc)"
            aria-label="Close Tour"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body: Narrative & Three Interactive Pillars */}
        <div style={{ padding: 'clamp(20px, 4vw, 32px)', maxHeight: '65vh', overflowY: 'auto' }}>
          <p 
            style={{
              fontSize: '0.98rem',
              fontWeight: 600,
              color: 'var(--accent-indigo)',
              margin: '0 0 8px 0',
              fontFamily: 'var(--font-serif)'
            }}
          >
            {current.subtitle}
          </p>

          <p 
            style={{
              fontSize: '0.95rem',
              lineHeight: 1.68,
              color: 'var(--text-secondary)',
              margin: '0 0 24px 0'
            }}
          >
            {current.narrative}
          </p>

          {/* Three Feature Pillars Cards */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '12px',
              marginBottom: '24px'
            }}
          >
            {current.pillars.map((pillar, idx) => (
              <div 
                key={idx}
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  transition: 'transform 0.2s ease, border-color 0.2s ease'
                }}
              >
                <div style={{ fontSize: '20px', marginBottom: '2px' }}>{pillar.icon}</div>
                <h4 style={{ margin: 0, fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {pillar.title}
                </h4>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Direct Interactive Action Button for this step */}
          <div 
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px dashed var(--border-strong)',
              borderRadius: 'var(--radius-lg)',
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <Sparkles size={16} color="var(--accent-ochre)" />
              <span>Experience this feature in live action:</span>
            </div>
            <button
              onClick={current.onAction}
              className="btn-sheen"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                backgroundColor: 'var(--accent-indigo)',
                color: '#FFF',
                border: 'none',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.88rem',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              {current.actionIcon}
              <span>{current.actionLabel}</span>
            </button>
          </div>
        </div>

        {/* Footer Navigation Bar */}
        <div 
          style={{
            padding: '16px clamp(20px, 4vw, 32px)',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
            backgroundColor: 'var(--bg-surface-subtle)'
          }}
        >
          {/* Step Dots Indicators */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {steps.map((st, i) => (
              <button
                key={st.id}
                onClick={() => setCurrentStep(i)}
                style={{
                  width: i === currentStep ? '28px' : '10px',
                  height: '10px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: i === currentStep ? 'var(--accent-indigo)' : 'var(--border-strong)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.25s ease'
                }}
                title={`Go to Step ${i + 1}: ${st.title}`}
                aria-label={`Go to Step ${i + 1}`}
              />
            ))}
          </div>

          {/* Previous / Next Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="btn-secondary"
              style={{
                padding: '8px 18px',
                fontSize: '0.88rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                opacity: currentStep === 0 ? 0.4 : 1,
                cursor: currentStep === 0 ? 'not-allowed' : 'pointer'
              }}
            >
              <ArrowLeft size={15} />
              <span>Previous</span>
            </button>

            <button
              onClick={handleNext}
              className="btn-primary"
              style={{
                padding: '8px 22px',
                fontSize: '0.88rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span>{currentStep === steps.length - 1 ? 'Finish Tour 🪷' : 'Next Step'}</span>
              {currentStep < steps.length - 1 && <ArrowRight size={15} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Floating Welcome Invitation Prompt
 * Appears gently at the bottom right on the homepage if user hasn't seen the tour yet.
 */
export const TourWelcomeInvitation = ({
  isOpen,
  onStartTour,
  onDismiss,
  reducedMotion = false
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="tour-welcome-prompt"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        maxWidth: '360px',
        width: 'calc(100vw - 48px)',
        zIndex: 9990,
        backgroundColor: 'var(--bg-surface)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: '0 16px 48px rgba(26, 52, 89, 0.22), 0 0 0 1px rgba(213, 197, 178, 0.65)',
        border: '1.5px solid var(--accent-ochre)',
        padding: '18px 20px',
        animation: reducedMotion ? 'none' : 'fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '20px' }}>🪷</span>
          <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', fontFamily: 'var(--font-serif)' }}>
            Welcome to Aaroh
          </span>
        </div>
        <button
          onClick={onDismiss}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            padding: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          title="Dismiss"
          aria-label="Dismiss tour invitation"
        >
          <X size={16} />
        </button>
      </div>

      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 14px 0' }}>
        Take a quick 1-minute interactive tour to discover our 1,600+ handcrafted treasures, fair artisan wages, and 23 regional languages.
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          onClick={onStartTour}
          className="btn-primary"
          style={{
            padding: '7px 16px',
            fontSize: '0.84rem',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          <Compass size={14} />
          <span>Start Interactive Tour</span>
        </button>
        <button
          onClick={onDismiss}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            fontSize: '0.82rem',
            cursor: 'pointer',
            padding: '7px 10px',
            textDecoration: 'underline'
          }}
        >
          Explore alone
        </button>
      </div>
    </div>
  );
};
