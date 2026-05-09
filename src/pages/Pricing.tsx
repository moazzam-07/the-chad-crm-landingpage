

export default function Pricing() {
  return (
    <div style={{ padding: '120px 48px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontSize: '64px', marginBottom: '24px' }}>Custom Enterprise Pricing</h1>
        <p style={{ fontSize: '20px', color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
          We provide tailored solutions for enterprise teams. Contact sales to explore the right plan for your business needs.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '120px' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '64px', maxWidth: '600px', width: '100%' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Enterprise Custom</h2>
          <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', marginBottom: '32px', lineHeight: '1.6' }}>
            Get full access to all features, custom deployment options, unlimited API access, and dedicated priority support.
          </p>
          <button className="pill-btn" style={{ padding: '16px 32px', fontSize: '16px' }}>Contact Sales</button>
        </div>
      </div>

      {/* 
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px', maxWidth: '900px', margin: '0 auto 120px auto' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Pro</h2>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '32px' }}>
            <span style={{ fontSize: '48px', fontWeight: '700', fontFamily: 'var(--font-display)' }}>$9</span>
            <span style={{ color: 'var(--color-text-secondary)' }}>/user/month</span>
          </div>
          
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '48px', display: 'flex', flexDirection: 'column', gap: '16px', color: 'var(--color-text-secondary)' }}>
            <li>Full customization</li>
            <li>Create custom apps</li>
            <li>AI Agents with custom skills</li>
            <li>Up to 50M automation credits/year</li>
            <li>Standard support</li>
          </ul>

          <button className="pill-btn" style={{ width: '100%', marginTop: 'auto' }}>Start for free</button>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Organization</h2>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '32px' }}>
            <span style={{ fontSize: '48px', fontWeight: '700', fontFamily: 'var(--font-display)' }}>$19</span>
            <span style={{ color: 'var(--color-text-secondary)' }}>/user/month</span>
          </div>
          
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: '48px', display: 'flex', flexDirection: 'column', gap: '16px', color: 'var(--color-text-secondary)' }}>
            <li>Everything in Pro</li>
            <li>Roles & Permissions</li>
            <li>SAML/OIDC SSO</li>
            <li>Priority support</li>
          </ul>

          <button className="pill-btn secondary" style={{ width: '100%', marginTop: 'auto' }}>Start for free</button>
        </div>
      </div>
      */}

      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '48px', marginBottom: '24px' }}>Trust the n°1 CRM, or not !</h2>
        <p style={{ fontSize: '18px', color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto 48px auto', lineHeight: '1.6' }}>
          Some call this enterprise pricing. We prefer a CRM where API access, webhooks, and workflows don't show up as surprise add-ons.
        </p>
      </div>
    </div>
  );
}
