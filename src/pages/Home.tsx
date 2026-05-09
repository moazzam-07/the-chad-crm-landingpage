import { ArrowRight, Boxes, Cpu, ShieldCheck } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { HeroSection } from '../components/blocks/hero-section';
import { Marquee } from '../components/ui/marquee';

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <>
      <HeroSection
        badge={{
          text: "Introducing The Chad CRM",
          action: {
            text: "Read the announcement",
            href: "#",
          },
        }}
        title={<>Build your Enterprise CRM<br/>at AI Speed</>}
        description="The Chad CRM gives technical teams the building blocks for a custom CRM that meets complex business needs and quickly adapts as the business evolves."
        actions={[
          {
            text: "Get Started",
            href: "#",
            variant: "glow",
          },
          {
            text: "Book a demo",
            href: "#",
            variant: "outline",
          },
        ]}
        image={{
          light: "/screenshot.png",
          dark: "/screenshot.png",
          alt: "The Chad CRM Dashboard",
        }}
      />

      {/* Social Proof */}
      <section style={{ padding: '64px 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', backgroundColor: '#fafafa', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px' }}>
        <p style={{ color: 'var(--color-text-secondary)', fontWeight: '500', fontSize: '12px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Trusted By</p>
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="w-full relative overflow-hidden"
          style={{ display: 'flex', gap: '64px', opacity: 0.5 }}
        >
          {/* Gradient Edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#fafafa] z-10"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#fafafa] z-10"></div>

          <Marquee className="[--duration:30s] py-4">
            {['Anthropic', 'Github', 'Airbnb', 'Sequoia', 'Notion', 'Google', 'Stripe', 'Segment'].map((brand, i) => (
              <span key={i} style={{ fontSize: '24px', fontWeight: '700', fontFamily: 'var(--font-display)', margin: '0 32px' }}>{brand}</span>
            ))}
          </Marquee>
        </motion.div>
      </section>

      {/* Problem Agitation */}
      <section style={{ padding: '120px 48px', backgroundColor: 'var(--color-bg)' }}>
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={containerVariants}
          style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}
        >
          <motion.p variants={itemVariants} style={{ color: 'var(--color-text-secondary)', fontWeight: '500', fontSize: '14px', marginBottom: '24px' }}>THE PROBLEM</motion.p>
          <motion.h2 variants={itemVariants} style={{ fontSize: '48px', marginBottom: '64px' }}>
            A custom CRM gives your org an edge, but building one comes with tradeoffs
          </motion.h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', textAlign: 'left' }}>
            <motion.div variants={itemVariants} className="card">
              <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>The Giant Monolith</h3>
              <p style={{ fontSize: '16px', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
                Proprietary languages, slow deployment cycles, and "black box" logic.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="card">
              <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>The In-house Burden</h3>
              <p style={{ fontSize: '16px', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
                It's fragile. V1 ships quickly, but maintaining and making changes is a long term burden.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Core Features */}
      <section style={{ padding: '120px 48px', backgroundColor: '#fafafa' }}>
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={containerVariants}
          style={{ maxWidth: '1200px', margin: '0 auto' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 80px auto' }}>
            <motion.p variants={itemVariants} style={{ color: 'var(--color-text-secondary)', fontWeight: '500', fontSize: '14px', marginBottom: '24px' }}>STOP SETTLING FOR TRADE-OFFS</motion.p>
            <motion.h2 variants={itemVariants} style={{ fontSize: '56px', marginBottom: '24px' }}>Assemble, iterate and adapt a robust CRM, that's quick to flex</motion.h2>
            <motion.p variants={itemVariants} style={{ fontSize: '20px', color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.5' }}>
              Compose your CRM and internal apps with a single extensibility toolkit. Data model, layout, and automation.
            </motion.p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
            <motion.div variants={itemVariants} className="card">
              <div style={{ width: '48px', height: '48px', borderRadius: '8px', backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <Boxes size={24} color="var(--color-primary)" />
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Production-grade blocks</h3>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', fontSize: '16px' }}>
                Begin with production-grade building blocks. Compose your CRM with a single toolkit. Data model, layout, and automation.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="card">
              <div style={{ width: '48px', height: '48px', borderRadius: '8px', backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <Cpu size={24} color="var(--color-primary)" />
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>AI for rapid iterations</h3>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', fontSize: '16px' }}>
                Enjoy unlimited customization using the AI coding tools you already love. Adapt your CRM to fit the way your business grows.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="card">
              <div style={{ width: '48px', height: '48px', borderRadius: '8px', backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <ShieldCheck size={24} color="var(--color-primary)" />
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Stay in control</h3>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', fontSize: '16px' }}>
                Don't get locked into someone else's ecosystem. Our developer experience looks like normal software with local setup.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Code Preview Section */}
      <section style={{ padding: '120px 48px' }}>
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={containerVariants}
          style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}
        >
          <motion.div variants={itemVariants}>
            <h2 style={{ fontSize: '48px', marginBottom: '24px' }}>Control without drag</h2>
            <p style={{ fontSize: '18px', color: 'var(--color-text-secondary)', lineHeight: '1.6', marginBottom: '40px' }}>
              Deploy on our dedicated Enterprise Cloud with no vendor risk, uncompromising data sovereignty, and complete architectural control. Scaffold a launch-ops CRM in your workspace with rockets, launches, payloads, customers, and launch sites.
            </p>
            <button className="pill-btn secondary" style={{ padding: '12px 24px' }}>
              Read the docs <ArrowRight size={16} style={{ marginLeft: '8px' }} />
            </button>
          </motion.div>
          
          <motion.div variants={itemVariants} className="card" style={{ padding: '0', overflow: 'hidden', backgroundColor: '#f9f9f9' }}>
            <div style={{ display: 'flex', gap: '8px', padding: '16px 24px', borderBottom: '1px solid var(--color-border)' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#e0e0e0' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#e0e0e0' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#e0e0e0' }}></div>
            </div>
            <div style={{ padding: '32px', color: 'var(--color-primary)', fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>import</span> {'{'} defineApplication {'}'} <span style={{ color: 'var(--color-text-secondary)' }}>from</span> 'chad-sdk/define';<br/><br/>
              <span style={{ color: 'var(--color-text-secondary)' }}>export default</span> defineApplication({'{'}<br/>
              &nbsp;&nbsp;universalIdentifier: APPLICATION_ID,<br/>
              &nbsp;&nbsp;displayName: 'Chad CRM Launch Ops',<br/>
              &nbsp;&nbsp;description: 'Manage rockets & payloads',<br/>
              &nbsp;&nbsp;defaultRoleUniversalIdentifier: DEFAULT_ROLE_ID<br/>
              {'}'});
            </div>
          </motion.div>
        </motion.div>
      </section>

    </>
  );
}
