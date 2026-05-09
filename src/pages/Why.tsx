

export default function Why() {
  return (
    <div style={{ padding: '120px 48px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '120px' }}>
        <h1 style={{ fontSize: '72px', marginBottom: '32px' }}>The future of CRM is built, not bought.</h1>
        <p style={{ fontSize: '22px', color: 'var(--color-text-secondary)', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto' }}>
          CRM was a database you filled on Fridays. AI turned it into the system that runs your go-to-market. To differentiate, you have to build what your competitors can't buy.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '120px' }}>
        <section>
          <p style={{ color: 'var(--color-text-secondary)', fontWeight: '600', fontSize: '14px', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>The shift</p>
          <h2 style={{ fontSize: '48px', marginBottom: '32px' }}>CRM was a ledger. AI turned it into an operating system.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontSize: '18px', color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
            <p>For twenty years, CRM meant the same thing: a place to log calls, track deals, and pull reports on Friday. The real work happened in people's heads, in Slack threads, in hallway conversations. The CRM kept score. Nobody expected more from it.</p>
            <p>AI agents are starting to draft outreach, score leads, research accounts, write follow-ups, update deal stages. Every one of these actions reads from and writes to the CRM. The scoreboard became the playbook. The database became the brain.</p>
          </div>
        </section>

        <section>
          <p style={{ color: 'var(--color-text-secondary)', fontWeight: '600', fontSize: '14px', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>What this means</p>
          <h2 style={{ fontSize: '48px', marginBottom: '32px' }}>Differentiation now lives in the code you own.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontSize: '18px', color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
            <p>You don't buy your deployment pipeline off the shelf. You don't rent your data warehouse from a vendor who decides the schema. You build it, you own it, you iterate on it every week. CRM is going the same way. The teams that treat it as infrastructure they own will compound an advantage every quarter.</p>
            <p>Tuesday your team learns that deals with a technical champion close 3x faster. Wednesday you add the field, wire up the scoring, adjust the workflow. By Thursday your agents are acting on it. That feedback loop is the edge. And it only works if the CRM is yours.</p>
          </div>
        </section>

        <section>
          <p style={{ color: 'var(--color-text-secondary)', fontWeight: '600', fontSize: '14px', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>The opportunity</p>
          <h2 style={{ fontSize: '48px', marginBottom: '32px' }}>Build it in an afternoon. AI made the gap that small.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', fontSize: '18px', color: 'var(--color-text-secondary)', lineHeight: '1.7' }}>
            <p>A year ago, customizing your CRM meant hiring a Salesforce consultant, learning Apex, waiting months. The gap between "I want this" and "it's live" was measured in quarters and invoices. So people settled. They bent their process to fit the tool and called it adoption.</p>
            <p>Now a developer can describe what they want to an AI assistant and have a working app in an afternoon. A custom object, a scoring workflow, a new view, an integration. The bottleneck isn't building anymore. It's whether your platform lets you.</p>
          </div>
        </section>
      </div>

      <div className="card" style={{ marginTop: '120px', textAlign: 'center', padding: '64px', backgroundColor: 'var(--color-primary)', color: 'var(--color-bg)' }}>
        <h2 style={{ fontSize: '48px', marginBottom: '24px', color: 'var(--color-bg)' }}>Build a CRM your competitors can't buy.</h2>
        <p style={{ fontSize: '20px', marginBottom: '40px', color: '#ccc' }}>Enterprise-grade, AI-ready, and yours to shape.</p>
        <button className="pill-btn" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-primary)', padding: '16px 32px', fontSize: '16px' }}>Get started</button>
      </div>
    </div>
  );
}
