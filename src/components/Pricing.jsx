const silverFeatures = [
  '1 platform strategy + monthly content calendar',
  '8 posts/month (static + short-form video)',
  '1 content shoot/month (mobile production)',
  'Copywriting & captions included',
  'Basic community management (comments & DMs)',
  'Monthly performance report',
  'Paid ads management included',
]

const goldFeatures = [
  '2 platform strategy + audience insights & optimisation',
  '16 posts/month (video-first content)',
  '2 content shoots/month',
  'Full creative assets + campaign visuals',
  'Meta Ads setup & optimisation',
  'Active community management',
  'Bi-weekly reports with performance insights',
]

const platinumFeatures = [
  'Multi-platform strategy (Meta, TikTok, WhatsApp)',
  'Advanced audience segmentation & quarterly strategy review',
  '24 posts/month (cinematic video production)',
  '4 content shoots/month',
  'Full-funnel ads (Meta + TikTok)',
  'WhatsApp funnel + broadcast system',
  'Weekly reports + dedicated strategy calls',
]

const addOns = [
  'TikTok Ads Management',
  'YouTube Ads (Google Ads)',
  'LinkedIn Ads (B2B lead generation)',
  'WhatsApp Funnel Setup (automation + broadcast)',
]

function PricingCard({ name, price, desc, features, popular, btnText }) {
  return (
    <div className="reveal" style={{
      flex:'1 1 280px',
      maxWidth: popular ? 360 : 340,
      minWidth: 260,
      background:'var(--blue)',
      border:`${popular ? '2px solid #F5A623' : '1px solid var(--border)'}`,
      borderRadius:16,
      padding: popular ? '40px 28px 36px' : '36px 28px',
      display:'flex',
      flexDirection:'column',
      justifyContent:'space-between',
      position: popular ? 'relative' : 'static',
      boxShadow: popular ? '0 8px 40px rgba(245,166,35,0.15)' : 'none',
    }}>
      {popular && (
        <div style={{
          position:'absolute',top:-15,left:'50%',transform:'translateX(-50%)',
          background:'#F5A623',color:'#1E3F7A',fontSize:11,fontWeight:700,
          padding:'5px 20px',borderRadius:20,whiteSpace:'nowrap',letterSpacing:'1.5px',
        }}>MOST POPULAR</div>
      )}
      <div>
        <p style={{
          fontSize:11,fontWeight:700,letterSpacing:'2.5px',
          color: popular ? '#F5A623' : 'var(--gray)',textTransform:'uppercase',marginBottom:14,
        }}>{name}</p>
        <h3 style={{
          fontFamily:"'Playfair Display',serif",fontSize:34,fontWeight:900,
          color:'var(--white)',marginBottom:6,
        }}>
          {price}<span style={{fontSize:14,fontWeight:400,color:'var(--gray)'}}>/month</span>
        </h3>
        <p style={{fontSize:13,color:'var(--gray)',marginBottom:28,lineHeight:1.5}}>{desc}</p>
        <ul style={{listStyle:'none',padding:0,margin:'0 0 32px'}}>
          {features.map((f, i) => (
            <li key={i} style={{
              fontSize:14,color:'var(--gray)',padding:'9px 0',
              borderBottom: i < features.length - 1 ? '1px solid var(--border)' : 'none',
              display:'flex',alignItems:'flex-start',gap:10,
            }}>
              <span style={{color:'#F5A623',fontWeight:700,flexShrink:0}}>✓</span>{f}
            </li>
          ))}
        </ul>
      </div>
      <a href="#contact" style={{
        display:'block',width:'100%',padding:'14px 0',textAlign:'center',borderRadius:8,
        border: popular ? 'none' : '1.5px solid var(--white)',
        background: popular ? '#F5A623' : 'transparent',
        color: popular ? '#1E3F7A' : 'var(--white)',
        fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:700,
        textDecoration:'none',letterSpacing:'0.3px',transition:'all 0.2s',
      }}>{btnText}</a>
    </div>
  )
}

export default function Pricing() {
  return (
    <section style={{padding:'100px 5%',background:'var(--dark)'}} id="pricing">
      <div className="section-tag reveal">Investment</div>
      <h2 className="section-title reveal">Social Media Marketing Plans</h2>
      <div className="title-line reveal"></div>
      <p className="section-sub reveal">
        Transparent pricing built for Lagos brands ready to grow, lead, and dominate.
      </p>

      <div style={{
        display:'flex',flexWrap:'wrap',justifyContent:'center',alignItems:'stretch',
        gap:28,maxWidth:1140,margin:'0 auto 80px',
      }}>
        <PricingCard
          name="Silver Plan"
          price="₦275,000"
          desc="Best for getting started with a consistent online presence"
          features={silverFeatures}
          btnText="Get Started →"
        />
        <PricingCard
          name="Gold Plan"
          price="₦400,000"
          desc="For growing brands focused on leads and engagement"
          features={goldFeatures}
          popular
          btnText="Start Growing →"
        />
        <PricingCard
          name="platinum"
          price="₦600,000"
          desc="For brands ready to dominate and scale aggressively"
          features={platinumFeatures}
          btnText="Go All In →"
        />
      </div>

      <div className="reveal" style={{
        maxWidth:860,margin:'0 auto',background:'var(--blue)',
        border:'1px solid var(--border)',borderRadius:16,padding:'40px 40px 36px',
      }}>
        <p style={{
          fontSize:11,fontWeight:700,letterSpacing:'2.5px',color:'#F5A623',
          textTransform:'uppercase',marginBottom:8,textAlign:'center',
        }}>Add-On Services</p>
        <h3 style={{
          fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,
          color:'var(--white)',textAlign:'center',marginBottom:6,
        }}>Paid Media — Available Across All Plans</h3>
        <p style={{fontSize:13,color:'var(--gray)',textAlign:'center',marginBottom:32}}>
          Boost your reach with targeted paid media on any platform
        </p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:16}}>
          {addOns.map((a, i) => (
            <div key={i} style={{
              background:'rgba(255,255,255,0.05)',border:'1px solid var(--border)',
              borderRadius:10,padding:'18px 20px',display:'flex',alignItems:'center',gap:12,
            }}>
              <span style={{color:'#F5A623',fontSize:18}}>▶</span>
              <span style={{fontSize:14,color:'var(--gray)'}}>{a}</span>
            </div>
          ))}
        </div>
        <div style={{textAlign:'center',marginTop:28}}>
          <a href="#contact" style={{
            display:'inline-block',padding:'13px 36px',borderRadius:8,
            border:'1.5px solid var(--white)',background:'transparent',
            color:'var(--white)',fontFamily:"'DM Sans',sans-serif",
            fontSize:15,fontWeight:700,textDecoration:'none',transition:'all 0.2s',
          }}>Enquire About Add-Ons →</a>
        </div>
      </div>
    </section>
  )
}

