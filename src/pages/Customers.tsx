

export default function Customers() {
  const testimonials = [
    {
      company: "Nine Dots Ventures",
      industry: "Real Estate",
      title: "A real estate agency on WhatsApp built a CRM around it",
      quote: "The Chad CRM lets us build a CRM around the business and not the business around the CRM.",
      author: "Mike Babiy, Founder",
      stats: ["150 hrs Saved / month", "2,000+ Daily messages", "Record quarter"]
    },
    {
      company: "Alternative Partners",
      industry: "Consulting",
      title: "From Salesforce to Dedicated Infrastructure",
      quote: "Alternative Partners replaced Salesforce with The Chad CRM's Dedicated Cloud, using agentic AI to completely automate and compress the migration work.",
      author: "Benjamin Reynolds, Principal and Founder",
      stats: ["AI-assisted migration", "Dedicated Cloud", "Total Security"]
    },
    {
      company: "NetZero",
      industry: "Agribusiness",
      title: "A CRM that grows with you",
      quote: "NetZero uses Chad CRM as a modular CRM across product lines and countries, with a roadmap into AI-assisted workflows.",
      author: "Olivier Reinaud, Co-founder",
      stats: ["3 product lines", "Single CRM", "No-code Customizations"]
    },
    {
      company: "AC&T Education",
      industry: "Education",
      title: "Taking back control",
      quote: "AC&T and Flycoder moved from a legacy vendor export to The Chad CRM Enterprise Cloud, with over 90% lower CRM cost and full architectural control.",
      author: "Joseph Chiang, CRM Engineer",
      stats: ["90%+ Lower CRM cost", "Full control", "Enterprise Cloud"]
    }
  ];

  return (
    <div style={{ padding: '120px 48px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 80px auto' }}>
        <h1 style={{ fontSize: '64px', marginBottom: '24px' }}>See how teams build on The Chad CRM</h1>
        <p style={{ fontSize: '20px', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
          Real stories from real teams about how they shaped the CRM to fit their workflow and accelerated their growth.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px' }}>
        {testimonials.map((t, index) => (
          <div key={index} className="card" style={{ display: 'flex', gap: '48px', padding: '48px' }}>
            <div style={{ flex: '2' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '24px' }}>
                <span style={{ fontWeight: '600' }}>{t.company}</span>
                <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--color-text-secondary)' }}></span>
                <span style={{ color: 'var(--color-text-secondary)' }}>{t.industry}</span>
              </div>
              <h2 style={{ fontSize: '36px', marginBottom: '24px' }}>{t.title}</h2>
              <blockquote style={{ fontSize: '20px', color: 'var(--color-text-secondary)', fontStyle: 'italic', marginBottom: '32px', lineHeight: '1.6' }}>
                "{t.quote}"
              </blockquote>
              <div style={{ fontWeight: '500' }}>{t.author}</div>
            </div>
            
            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '24px', justifyContent: 'center', paddingLeft: '48px', borderLeft: '1px solid var(--color-border)' }}>
              {t.stats.map((stat, i) => (
                <div key={i} style={{ fontSize: '18px', fontWeight: '500' }}>{stat}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
