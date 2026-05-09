

export default function Partners() {
  return (
    <div style={{ padding: '120px 48px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 80px auto' }}>
        <h1 style={{ fontSize: '64px', marginBottom: '24px' }}>Become our partner</h1>
        <p style={{ fontSize: '20px', color: 'var(--color-text-secondary)', lineHeight: '1.5', marginBottom: '32px' }}>
          We're building the #1 Enterprise CRM, but we can't do it alone. Join our partner ecosystem and grow with us.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button className="pill-btn" style={{ padding: '16px 32px' }}>Become a partner</button>
          <button className="pill-btn secondary" style={{ padding: '16px 32px' }}>Find a partner</button>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h2 style={{ fontSize: '48px', marginBottom: '64px' }}>Find the program that fits your business</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', textAlign: 'left' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Technology Partners</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px', lineHeight: '1.6' }}>
              Build integrations that connect The Chad CRM with the tools your customers already use. Help us expand the ecosystem.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '48px', display: 'flex', flexDirection: 'column', gap: '16px', color: 'var(--color-text-secondary)' }}>
              <li>Co-marketing opportunities</li>
              <li>Listing on integrations page</li>
              <li>Soon: earn revenue</li>
            </ul>
            <button className="pill-btn secondary" style={{ marginTop: 'auto', width: '100%' }}>Become a Technology Partner</button>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Content & Community</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px', lineHeight: '1.6' }}>
              Share The Chad CRM with your audience. We're looking for creators, educators, and community builders.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '48px', display: 'flex', flexDirection: 'column', gap: '16px', color: 'var(--color-text-secondary)' }}>
              <li>Revenue share for referred customers</li>
              <li>Exclusive content collaboration</li>
              <li>Marketing assets & brand resources</li>
            </ul>
            <button className="pill-btn secondary" style={{ marginTop: 'auto', width: '100%' }}>Become a Content Partner</button>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Solutions Partners</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px', lineHeight: '1.6' }}>
              Help customers implement, customize, and succeed. Combine sales and services to grow your business.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '48px', display: 'flex', flexDirection: 'column', gap: '16px', color: 'var(--color-text-secondary)' }}>
              <li>Resale discounts & revenue share</li>
              <li>Marketplace listing</li>
              <li>Dedicated partner support</li>
            </ul>
            <button className="pill-btn secondary" style={{ marginTop: 'auto', width: '100%' }}>Become a Solution Partner</button>
          </div>
        </div>
      </div>
    </div>
  );
}
