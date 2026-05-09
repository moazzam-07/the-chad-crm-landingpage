import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Layout() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Is The Chad CRM secure for enterprise data?",
      a: "Yes. The Chad CRM provides enterprise-grade security. You can deploy it on our managed cloud for a zero-ops setup or on-premise for maximum data sovereignty and control."
    },
    {
      q: "How long does it take to get started?",
      a: "Sign up for Cloud in under a minute and start your 30-day trial. For larger rollouts, our 4-hour Onboarding Packs or certified partners get you live in 1–2 weeks."
    },
    {
      q: "Can I migrate from Salesforce or HubSpot?",
      a: "Yes. Import your data via CSV, or use our API for 50,000+ records. Our partners can handle the full migration for you."
    },
    {
      q: "Do I need a developer to customize The Chad CRM?",
      a: "No. Build custom objects, fields, views, and no-code workflows straight from Settings. Unlimited, no extra charge."
    },
    {
      q: "Can developers extend it with code?",
      a: "Yes, with our Apps framework. Scaffold an extension with `npx create-chad-app` and ship custom objects, server-side logic functions, React components, and AI skills."
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '12px 48px',
        position: 'sticky',
        top: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(12px)',
        zIndex: 100,
        boxShadow: 'var(--shadow-ring)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '20px', fontWeight: '700', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
            <img src="/logo.svg?v=3" alt="The Chad CRM Logo" style={{ height: '44px', width: 'auto' }} />
            The Chad CRM
          </Link>
          <div style={{ display: 'flex', gap: '32px', fontWeight: '500', color: 'var(--color-text-secondary)', fontSize: '14px' }}>
            <Link to="/why" style={{ transition: 'color 0.2s' }}>Why Us</Link>
            <Link to="/customers" style={{ transition: 'color 0.2s' }}>Customers</Link>
            <Link to="/partners" style={{ transition: 'color 0.2s' }}>Partners</Link>
            <Link to="/pricing" style={{ transition: 'color 0.2s' }}>Pricing</Link>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <a href="#" style={{ fontWeight: '500', fontSize: '14px' }}>Log in</a>
          <button className="pill-btn">Get started</button>
        </div>
      </nav>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <section style={{ padding: '120px 48px', backgroundColor: '#f9f9f9', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '48px', marginBottom: '64px', textAlign: 'center' }}>Any Questions?</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                style={{ 
                  backgroundColor: 'var(--color-bg)', 
                  borderRadius: '12px', 
                  boxShadow: 'var(--shadow-card)',
                  cursor: 'pointer'
                }}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <div style={{ padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '18px', fontFamily: 'var(--font-body)', fontWeight: '600' }}>{faq.q}</h3>
                  <div style={{ 
                    transform: openFaq === index ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.2s'
                  }}>
                    <ChevronRight size={18} color="var(--color-text-secondary)" />
                  </div>
                </div>
                {openFaq === index && (
                  <div style={{ padding: '0 32px 32px 32px', color: 'var(--color-text-secondary)', fontSize: '16px', lineHeight: '1.6' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '120px 48px', backgroundColor: 'var(--color-primary)', textAlign: 'center' }}>
        <h2 style={{ fontSize: '64px', marginBottom: '40px', color: 'var(--color-bg)' }}>
          Stop fighting custom.<br/>Start building, with The Chad CRM
        </h2>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button className="pill-btn" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-primary)', padding: '16px 32px', fontSize: '16px' }}>
            Get started
          </button>
          <button className="pill-btn secondary" style={{ padding: '16px 32px', fontSize: '16px', backgroundColor: 'transparent', color: 'var(--color-bg)', boxShadow: '0px 0px 0px 1px rgba(255,255,255,0.2)' }}>
            Talk to us
          </button>
        </div>
      </section>

      <footer style={{ padding: '80px 48px', backgroundColor: 'var(--color-bg)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ maxWidth: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '20px', fontWeight: '700', fontFamily: 'var(--font-display)', marginBottom: '16px' }}>
              <img src="/logo.svg?v=2" alt="The Chad CRM Logo" style={{ height: '56px', width: 'auto' }} />
              The Chad CRM
            </div>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', fontSize: '14px' }}>The #1 Enterprise CRM for modern teams. Modular, scalable, and built to fit your business.</p>
          </div>
          <div style={{ display: 'flex', gap: '80px', fontSize: '14px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <strong style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--color-primary)' }}>Sitemap</strong>
              <Link to="/" style={{ color: 'var(--color-text-secondary)' }}>Home</Link>
              <Link to="/pricing" style={{ color: 'var(--color-text-secondary)' }}>Pricing</Link>
              <Link to="/partners" style={{ color: 'var(--color-text-secondary)' }}>Partners</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <strong style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--color-primary)' }}>Help</strong>
              <a href="#" style={{ color: 'var(--color-text-secondary)' }}>Developers</a>
              <a href="#" style={{ color: 'var(--color-text-secondary)' }}>User Guide</a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <strong style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--color-primary)' }}>Legal</strong>
              <a href="#" style={{ color: 'var(--color-text-secondary)' }}>Privacy Policy</a>
              <a href="#" style={{ color: 'var(--color-text-secondary)' }}>Terms and Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
