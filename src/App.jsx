import { useState, useEffect } from 'react'
import './App.css'

// --- COMBINED PRODUCT DATA (Instant Mobile Money Terms) ---
const ALL_PRODUCTS = {
  // --- BOSA LOANS ---
  development: {
    name: 'Development Loan',
    category: 'BOSA',
    desc: 'Fuel your personal or business growth with flexible development loans disbursed instantly to your M-PESA.',
    icon: '💼',
    terms: ['Instant M-PESA disbursement 24/7.', 'No paperwork or collateral required.', 'Flexible repayment up to 60 months.', 'Quick approval based on your M-PESA history.'],
    maxLimit: 150000,
    interestRate: 0.12
  },
  emergency: {
    name: 'Emergency Loan',
    category: 'BOSA',
    desc: 'Quick financial support for unforeseen circumstances. Get funded in minutes directly to your phone.',
    icon: '⚡',
    terms: ['Processed and disbursed within 5 minutes.', 'No collateral required.', 'Repayable up to 12 months.', 'Instant approval 24/7.'],
    maxLimit: 100000,
    interestRate: 0.10
  },
  school: {
    name: 'School Fees Loan',
    category: 'BOSA',
    desc: 'Ensure uninterrupted education for your children with instant mobile funds sent straight to your phone.',
    icon: '🏫',
    terms: ['Funds sent directly to your M-PESA.', 'Pay the school instantly via Paybill.', 'Repayable in 12 months.', 'Zero paperwork. 100% online.'],
    maxLimit: 70000,
    interestRate: 0.08
  },

  // --- FOSA LOANS ---
  shortTerm: {
    name: 'Short Term Advance',
    category: 'FOSA',
    desc: 'Instant mobile advances to solve immediate small money needs like rent or daily expenses.',
    icon: '📱',
    terms: ['Instant M-PESA disbursement.', 'Repayment: 1 Month.', 'No payslips required for mobile advances.', 'Approved in under 2 minutes.'],
    maxLimit: 100000,
    interestRate: 0.10
  },
  longTerm: {
    name: 'Long Term Advance',
    category: 'FOSA',
    desc: 'Mobile credit that enables you to meet larger financial obligations, sent straight to your phone.',
    icon: '📅',
    terms: ['Instant mobile application.', 'Repayment: 6 Months.', 'Flexible limits based on your history.', 'Quick disbursement.'],
    maxLimit: 500000,
    interestRate: 0.14
  },
  inua: {
    name: 'Inua Loan',
    category: 'FOSA',
    desc: 'A mobile-targeted loan to elevate your financial status, available 24/7.',
    icon: '📈',
    terms: ['Instant approval on your phone.', 'Repayment Period: 24 Months.', 'No physical branch visits required.', 'Funds sent to M-PESA.'],
    maxLimit: 1000000,
    interestRate: 0.14
  },
  daraja: {
    name: 'Daraja Loan',
    category: 'FOSA',
    desc: 'Bridging the gap between your needs and your cash flow, with instant mobile money.',
    icon: '🌉',
    terms: ['Instant M-PESA payout.', 'Repayment Period: 36 Months.', 'Flexible requirements.', 'Apply entirely online.'],
    maxLimit: 1500000,
    interestRate: 0.14
  },

  // --- MSME LOANS ---
  binafsi: {
    name: 'Individual (Binafsi)',
    category: 'MSME',
    desc: 'This product is available for individual business people looking for instant mobile capital.',
    icon: '🧑🏽‍💼',
    terms: ['Instant mobile business funding.', 'Fast approval for small business needs.', 'Repayment period is 12 – 48 Months.', 'Accessible 24/7 via mobile.'],
    maxLimit: 2000000,
    interestRate: 0.14
  },
  kilimoAdvance: {
    name: 'Kilimo Advance',
    category: 'MSME',
    desc: 'Short-term agricultural advance for members with an active mobile account.',
    icon: '🌱',
    terms: ['Instant M-PESA funds for farm inputs.', 'Maximum repayment period 10 months.', 'Quick mobile application.', 'No physical paperwork.'],
    maxLimit: 200000,
    interestRate: 0.10
  },
  kilimoLoan: {
    name: 'Kilimo Loan',
    category: 'MSME',
    desc: 'Agricultural loan for members looking to expand farming operations via mobile funds.',
    icon: '🚜',
    terms: ['Instant disbursement to M-PESA.', 'Repayment period 12 – 24 Months.', 'Fast approval process.', 'Apply from the farm via your phone.'],
    maxLimit: 1000000,
    interestRate: 0.12
  },
  assetFinancing: {
    name: 'Asset Financing',
    category: 'MSME',
    desc: 'Available to members who want to own assets such as tractors, pick-ups, etc., with fast mobile approval.',
    icon: '🚗',
    terms: ['Quick mobile application for financing.', 'Maximum repayment period: 48 months.', 'Fast approval for asset acquisition.', 'Flexible mobile terms.'],
    maxLimit: 5000000,
    interestRate: 0.14
  },
  waterTanks: {
    name: 'Purchase of Water Tanks',
    category: 'MSME',
    desc: 'Fast mobile funding available to members who want to own water tanks.',
    icon: '💧',
    terms: ['Instant mobile money for tank purchase.', 'Maximum repayment period: 12 months.', 'Fast, paperless approval.', 'Easy mobile application.'],
    maxLimit: 100000,
    interestRate: 0.12
  },
  homePurchase: {
    name: 'Home Purchase Loan',
    category: 'MSME',
    desc: 'Mobile funding available to members who wish to purchase single-dwelling units.',
    icon: '🏠',
    terms: ['Fast mobile application.', 'Repayment period of 25 years.', 'Quick approval for home purchase.', 'Manage via your phone.'],
    maxLimit: 10000000,
    interestRate: 0.10
  },
  mortgage: {
    name: 'Mortgage Loan',
    category: 'MSME',
    desc: 'Mobile funding available to members who wish to build single dwelling units.',
    icon: '🏗️',
    terms: ['Quick mobile application.', 'Repayment period of 25 years.', 'Interest charged on disbursed amount.', 'Paperless, fast processing.'],
    maxLimit: 20000000,
    interestRate: 0.10
  }
}

function formatKsh(amount) {
  return `Ksh. ${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

async function pollStatus(checkoutRequestId) {
  for (let attempt = 0; attempt < 20; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 3000));
    const response = await fetch(`/api/status/${checkoutRequestId}`);
    if (!response.ok) throw new Error('Unable to reach the payment server.');
    const result = await response.json();
    if (result.status === 'completed' || result.status === 'SUCCESS') return true;
    if (result.status === 'failed') throw new Error('Payment was cancelled or failed.');
  }
  throw new Error('Payment confirmation timed out. Please try again.');
}

// --- LIVE ACTIVITY TICKER ---
function LiveTicker() {
  const activities = [
    "Kevin M. (0722***194) received Ksh 15,000 loan",
    "Mary W. (0712***837) received Ksh 2,500 loan",
    "Brian K. (0729***561) received Ksh 20,000 loan",
    "Grace A. (0710***302) received Ksh 8,000 loan",
    "Faith C. (0115***784) received Ksh 10,000 loan",
    "Samuel K. (0740***126) received Ksh 35,000 loan",
    "Amina H. (0718***953) received Ksh 6,000 loan",
    "Joyce N. (0725***472) received Ksh 12,000 loan",
    "Dennis O. (0711***618) received Ksh 50,000 loan",
    "Esther W. (0700***385) received Ksh 3,000 loan",
  ];

  return (
    <div className="live-ticker-container">
      <div className="live-ticker-dot"></div>
      <div className="live-ticker-track">
        {activities.map((activity, index) => (
          <div key={`set1-${index}`} className="live-ticker-item">{activity}</div>
        ))}
        {activities.map((activity, index) => (
          <div key={`set2-${index}`} className="live-ticker-item">{activity}</div>
        ))}
      </div>
    </div>
  )
}

// --- TOP BAR ---
function TopBar() {
  return (
    <div className="top-bar">
      <div className="top-bar-left">
        <span>✉️ imarisha@imarishasacco.co.ke</span>
      </div>
    </div>
  )
}

// --- MAIN HEADER ---
function Header({ onHome, onMembership, onProducts, onAbout }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleNav = (action) => {
    action();
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="main-header">
      <div className="logo-area" onClick={onHome} style={{ cursor: 'pointer' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: '#353885', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>IS</div>
          <h1>Imarisha Sacco</h1>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="nav-links desktop-nav">
        <span onClick={onHome}>Home</span>
        <span onClick={onAbout}>About Us</span>
        <span onClick={onProducts}>Products & Services</span>
        <span onClick={onMembership}>Membership</span>
      </div>

      {/* Mobile Hamburger Button */}
      <button className="hamburger-btn mobile-only" onClick={toggleMenu}>
        {isMobileMenuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <span onClick={() => handleNav(onHome)}>Home</span>
          <span onClick={() => handleNav(onAbout)}>About Us</span>
          <span onClick={() => handleNav(onProducts)}>Products & Services</span>
          <span onClick={() => handleNav(onMembership)}>Membership</span>
          <button className="btn-mobile-apply" onClick={() => handleNav(onHome)}>Apply for a Loan</button>
        </div>
      )}
    </div>
  )
}

// --- HOMEPAGE ---
function Homepage({ onSelectProduct, onMembership, onApply }) {
  return (
    <div>
      <div className="hero-section-full">
        <div className="hero-overlay">
          <h1>Imarisha Sacco Society</h1>
          <p>We pride ourselves in loyal members, effective leadership, professionalism and a branch network of 14 units spread across the country offering a wide array of financial solutions.</p>
          <button
            className="btn-hero-primary"
            onClick={onApply}
            style={{
              marginTop: '30px',
              padding: '16px 40px',
              fontSize: '18px',
              backgroundColor: '#22c55e',
              color: 'white',
              borderRadius: '30px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 'bold',
              boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
            }}
          >
            Apply for Mobile Loan
          </button>

        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <LiveTicker />
      </div>

      <div className="about-section">
        <div className="about-images" style={{ position: 'relative', height: 'auto' }}>
          <img
            src="/about.jpeg"
            alt="Imarisha Sacco Members"
            style={{ width: '100%', height: 'auto', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', display: 'block' }}
          />
        </div>
        <div className="about-text">
          <h2>Imarisha Sacco Society Ltd</h2>
          <p>We are one of the leading Saccos in Kenya that has over the past 44 years established itself as one of the top tier institutions Co-operative sector. Our staff and management team is very professional and friendly and ensures all our members have been served well.</p>
          <button className="btn-join" onClick={onMembership}>Join Us today →</button>
        </div>
      </div>

      <div className="pride-section">
        <h2 className="section-title">We Pride Ourselves In</h2>
        <div className="pride-grid">
          <div className="pride-card">
            <div className="icon-circle blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3>Exceptional Customer Service</h3>
            <p>We help our customers evaluate their needs and offer personalized services.</p>
          </div>
          <div className="pride-card">
            <div className="icon-circle blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3>Technology</h3>
            <p>All transactions are possible with the touch of a button! With our Mobile banking, members can access our services from the comfort of their homes.</p>
          </div>
          <div className="pride-card active-card">
            <div className="icon-circle green">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3>Innovation</h3>
            <p>We have embraced a culture of continuous innovation in terms of products, services and technology.</p>
          </div>
          <div className="pride-card">
            <div className="icon-circle blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h3>Wide Branch Network</h3>
            <p>Access our products and services at any of our branches spread across the country!</p>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="stats-content">
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-icon">📍</div>
              <h3>15</h3>
              <p>Branches & one marketing outlet countrywide</p>
            </div>
            <div className="stat-box">
              <div className="stat-icon">👥</div>
              <h3>250,000+</h3>
              <p>Happy members</p>
            </div>
          </div>
          <div className="testimonials-header">
            <h3>Testimonials ⭐⭐⭐⭐⭐</h3>
          </div>
          <div className="testimonial-card">
            <div className="test-text">
              <h4>Alice Koming'oi</h4>
              <p className="role">Parrot Account Beneficiary</p>
              <p className="quote">"Imarisha Sacco has been a pillar of support for my family. Their loans have helped me grow my business and educate my children."</p>
            </div>
            <div className="test-avatar">👤</div>
          </div>
        </div>
      </div>

      <div className="products-section">
        <h2 className="section-title">Our Products & Services</h2>
        <div className="services-grid">
          {Object.entries(ALL_PRODUCTS).slice(0, 3).map(([key, product]) => (
            <div key={key} className="service-card" onClick={() => onSelectProduct(key)}>
              <div className="service-icon">{product.icon}</div>
              <h3>{product.name}</h3>
              <p>{product.desc}</p>
              <a>Explore →</a>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <button className="btn-join" onClick={onMembership}>View All Products →</button>
        </div>
      </div>
    </div>
  )
}

// --- PRODUCTS PAGE (Combined + Filtered) ---
function ProductsPage({ onSelectProduct, onBack }) {
  const [filter, setFilter] = useState('ALL')

  const filteredProducts = filter === 'ALL'
    ? Object.entries(ALL_PRODUCTS)
    : Object.entries(ALL_PRODUCTS).filter(([_, p]) => p.category === filter)

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '20px' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '14px', fontWeight: '600', cursor: 'pointer', marginBottom: '20px' }}>← Back to Home</button>

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: 'var(--imarisha-blue)', fontSize: '36px', marginBottom: '12px' }}>Our Products & Services</h1>
        <p style={{ color: '#64748b', fontSize: '16px' }}>Explore our range of instant mobile financial solutions designed for your success.</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
        {['ALL', 'BOSA', 'FOSA', 'MSME'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '10px 20px',
              borderRadius: '20px',
              border: '1px solid #353885',
              backgroundColor: filter === cat ? '#353885' : 'white',
              color: filter === cat ? 'white' : '#353885',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="services-grid">
        {filteredProducts.map(([key, product]) => (
          <div key={key} className="service-card" onClick={() => onSelectProduct(key)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div className="service-icon">{product.icon}</div>
              <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#22c55e', backgroundColor: '#f0fdf4', padding: '4px 8px', borderRadius: '4px' }}>{product.category}</span>
            </div>
            <h3>{product.name}</h3>
            <p>{product.desc}</p>
            <a style={{ color: '#353885' }}>Explore →</a>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- ABOUT US PAGE ---
function AboutPage({ onBack }) {
  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '14px', fontWeight: '600', cursor: 'pointer', marginBottom: '20px' }}>← Back to Home</button>
      <div className="membership-hero" style={{ background: '#353885' }}>
        <h1>About Imarisha Sacco</h1>
        <p>Unity is Strength.</p>
      </div>
      <div className="membership-content">
        <h2>Our Story</h2>
        <p>Imarisha Sacco Society Ltd was founded with a vision to provide financial solutions to members. Over the years, we have grown to become one of the leading Saccos in Kenya, serving over 250,000 members.</p>
        <h2>Our Mission</h2>
        <p>To empower our members economically by providing innovative, accessible, and sustainable financial solutions.</p>
        <h2>Our Vision</h2>
        <p>To be the preferred financial partner for our members, fostering prosperity and financial independence.</p>
      </div>
    </div>
  )
}

// --- MEMBERSHIP PAGE ---
function MembershipPage({ onBack, onSubmit }) {
  return (
    <div className="membership-page">
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '14px', fontWeight: '600', cursor: 'pointer', marginBottom: '20px' }}>← Back to Home</button>

      <div className="membership-hero">
        <h1>Join Imarisha Sacco</h1>
        <p>Be part of a community that shapes tomorrow, together.</p>
      </div>

      <div className="membership-content">
        <h2>Why Become a Member?</h2>
        <p>Imarisha Sacco is more than just a financial institution; it is a cooperative dedicated to the economic empowerment of our members. By becoming a member, you gain access to affordable credit, high-yield savings accounts, and a network of like-minded individuals.</p>

        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">💰</div>
            <h3>Access to Cheap Credit</h3>
            <p>Enjoy some of the lowest interest rates in the market, starting from as low as 8% p.a.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">📈</div>
            <h3>High Returns on Savings</h3>
            <p>Your savings work for you. Earn competitive dividends on your deposits annually.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🛡️</div>
            <h3>Financial Security</h3>
            <p>Regulated by SASRA, ensuring your funds are safe and your investments are protected.</p>
          </div>
        </div>

        <h2>Membership Requirements</h2>
        <div className="requirements-box">
          <p>To get started, you will need:</p>
          <ul>
            <li>A copy of your National ID.</li>
            <li>Your payslip (for check-off loans).</li>
            <li><strong>Ksh. 1,000 Registration Fee</strong> (paid via M-PESA).</li>
          </ul>
        </div>

        <div className="membership-cta">
          <h3>Ready to take control of your financial future?</h3>
          <p>Complete the form below to register. A Ksh 1,000 fee applies to activate your membership.</p>
          <button className="btn-hero-primary" onClick={onSubmit}>Proceed to Membership Form</button>
        </div>
      </div>
    </div>
  )
}

function MembershipForm({ applicant, setApplicant, onNext, onBack }) {
  const [formData, setFormData] = useState({ name: applicant?.name || '', phone: applicant?.phone || '' })

  return (
    <div className="app-funnel-container">
      <div className="card-box">
        <BackButton onClick={onBack} />
        <h2 style={{ color: 'var(--imarisha-blue)', textAlign: 'center', marginBottom: '20px' }}>Membership Registration</h2>
        <form onSubmit={(e) => { e.preventDefault(); setApplicant(formData); onNext(formData); }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Your Full Name *</label>
          <input type="text" placeholder="Enter Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required style={{ width: '100%', padding: '12px', marginBottom: '16px', border: '1px solid #ccc', borderRadius: '8px' }} />

          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Phone Number *</label>
          <input type="tel" placeholder="M-PESA Number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required style={{ width: '100%', padding: '12px', marginBottom: '16px', border: '1px solid #ccc', borderRadius: '8px' }} />

          <div style={{ backgroundColor: '#f0fdf4', padding: '16px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #bbf7d0' }}>
            <p style={{ margin: 0, fontSize: '14px', color: '#166534', fontWeight: 'bold' }}>Registration Fee: Ksh. 1,000.00</p>
            <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#166534' }}>You will be prompted to enter your M-PESA PIN to complete registration.</p>
          </div>

          <button type="submit" className="btn-primary" style={{ backgroundColor: 'var(--imarisha-blue)' }}>PROCEED TO PAYMENT</button>
        </form>
      </div>
    </div>
  )
}

// --- PRODUCT TERMS ---
function ProductTerms({ productKey, onApply, onBack }) {
  const product = ALL_PRODUCTS[productKey]

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '14px', fontWeight: '600', cursor: 'pointer', marginBottom: '20px' }}>← Back to Products</button>
      <h1 style={{ color: 'var(--imarisha-blue)', fontSize: '28px', marginBottom: '10px' }}>{product.name}</h1>
      <p style={{ color: '#888', fontSize: '13px', marginBottom: '30px' }}>🏠 / Products & Services / {product.category}</p>
      <h3 style={{ color: 'var(--imarisha-green)', fontSize: '20px', marginBottom: '15px' }}>Terms for the product</h3>
      <ul style={{ listStyleType: 'square', paddingLeft: '20px', color: '#333', lineHeight: '2', fontSize: '15px' }}>
        {product.terms.map((term, index) => <li key={index}>{term}</li>)}
      </ul>
      <div style={{ marginTop: '40px', display: 'flex', gap: '10px' }}>
        <button onClick={onApply} className="btn-hero-primary" style={{ width: 'auto', padding: '12px 30px' }}>Apply for this Loan →</button>
      </div>
    </div>
  )
}

// --- BACK BUTTON ---
function BackButton({ onClick }) {
  return (
    <button type="button" onClick={onClick} style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>← Back</button>
  )
}

// --- ELIGIBILITY FORM ---
function EligibilityForm({ onNext, onBack }) {
  const [formData, setFormData] = useState({ name: '', phone: '', idNumber: '', income: '' })
  return (
    <div className="app-funnel-container">
      <div className="card-box">
        <BackButton onClick={onBack} />
        <h2 style={{ color: 'var(--imarisha-blue)', textAlign: 'center', marginBottom: '20px' }}>Check Your Eligibility</h2>
        <form onSubmit={(e) => { e.preventDefault(); onNext(formData); }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Your Full Name</label>
          <input type="text" placeholder="Enter Your Name" onChange={(e) => setFormData({ ...formData, name: e.target.value })} required style={{ width: '100%', padding: '12px', marginBottom: '16px', border: '1px solid #ccc', borderRadius: '8px' }} />
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Phone Number *</label>
          <input type="tel" placeholder="Mobile Number" onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required style={{ width: '100%', padding: '12px', marginBottom: '16px', border: '1px solid #ccc', borderRadius: '8px' }} />
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Enter your ID number *</label>
          <input type="text" onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })} required style={{ width: '100%', padding: '12px', marginBottom: '16px', border: '1px solid #ccc', borderRadius: '8px' }} />
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Enter your Monthly Income *</label>
          <input type="number" onChange={(e) => setFormData({ ...formData, income: e.target.value })} required style={{ width: '100%', padding: '12px', marginBottom: '20px', border: '1px solid #ccc', borderRadius: '8px' }} />
          <button type="submit" className="btn-primary">CHECK ELIGIBILITY NOW</button>
        </form>
        <div style={{ marginTop: '24px' }}>
          <p style={{ textAlign: 'center', fontSize: '12px', fontWeight: 'bold', color: 'var(--imarisha-blue)', marginBottom: '8px' }}>Recent Successful Applications:</p>
          <LiveTicker />
        </div>
      </div>
    </div>
  )
}

// --- LOAN RESULTS ---
function LoanResults({ applicant, productKey, onNext, onBack }) {
  const product = ALL_PRODUCTS[productKey] || ALL_PRODUCTS.development;

  const [loanAmount, setLoanAmount] = useState(product.maxLimit / 2)
  const interest = loanAmount * product.interestRate
  const totalRepayment = loanAmount + interest

  const processingFee = 240
  const serviceFee = 350
  const commitmentFee = 450

  function handleAmountChange(e) {
    const val = Number(e.target.value)
    if (val > product.maxLimit) setLoanAmount(product.maxLimit)
    else if (val < 0) setLoanAmount(0)
    else setLoanAmount(val)
  }

  return (
    <div className="app-funnel-container">
      <div className="card-box">
        <BackButton onClick={onBack} />
        <div style={{ backgroundColor: '#f0fdf4', borderLeft: '6px solid var(--imarisha-green)', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
          <h3 style={{ margin: 0 }}>Congratulations, {applicant?.name || 'Applicant'}!</h3>
          <p style={{ margin: '4px 0' }}>Your Loan limit is:</p>
          <h2 style={{ margin: 0, fontSize: '32px', color: 'var(--imarisha-green)' }}>{formatKsh(product.maxLimit)}</h2>
        </div>
        <h3 style={{ margin: '0 0 20px 0', fontSize: '18px' }}>💰 Choose Your Loan Amount</h3>
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '8px', padding: '10px', marginBottom: '24px' }}>
          <span style={{ fontSize: '18px', fontWeight: 'bold', marginRight: '8px' }}>Ksh.</span>
          <input type="number" value={loanAmount} onChange={handleAmountChange} style={{ fontSize: '22px', fontWeight: 'bold', border: 'none', outline: 'none', width: '100%' }} />
        </div>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '18px' }}>📊 Repayment Summary</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
          <tbody>
            <tr style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '12px 0' }}>Loan Amount</td><td style={{ textAlign: 'right', fontWeight: 'bold' }}>{formatKsh(loanAmount)}</td></tr>
            <tr style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '12px 0' }}>Interest ({product.interestRate * 100}%)</td><td style={{ textAlign: 'right', fontWeight: 'bold' }}>{formatKsh(interest)}</td></tr>
          </tbody>
        </table>
        <div style={{ backgroundColor: '#f0fdf4', padding: '16px', borderRadius: '8px', marginTop: '16px', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', color: '#166534' }}>
          <span>Total Repayment</span><span>{formatKsh(totalRepayment)}</span>
        </div>
        <div style={{ marginTop: '24px' }}>
          <button type="button" className="btn-primary" onClick={() => onNext({ loanAmount, processingFee, serviceFee, commitmentFee })}>Confirm & Proceed to Step 1</button>
        </div>
      </div>
    </div>
  )
}

// --- PAYMENT COMPONENT (With KWFT Loader) ---
function PaymentStep({ step, applicant, loanData, onNext, onBack }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [loaderStage, setLoaderStage] = useState(0)
  const [error, setError] = useState('')
  const [phone, setPhone] = useState(applicant?.phone || '')

  const isMembership = loanData?.isMembership
  const amount = isMembership ? 1000 : (step === 1 ? loanData.processingFee : step === 2 ? loanData.serviceFee : loanData.commitmentFee)

  const loanTitles = ['Step 1: Account Verification', 'Step 2: Profile Activation', 'Step 3: Commitment Deposit']
  const membershipTitles = ['Membership Registration']
  const titles = isMembership ? membershipTitles : loanTitles

  async function handlePayNow(e) {
    e.preventDefault(); setIsProcessing(true); setError('');
    if (phone.replace(/\D/g, '').length < 9) { setError('Please enter a valid M-PESA phone number.'); setIsProcessing(false); return }
    setIsProcessing(true);
    setLoaderStage(1);
    const pinTimer = setTimeout(() => { setLoaderStage(2); }, 3000);
    try {
      const res = await fetch('/api/stkpush', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: phone, amount: amount }) });
      const data = await res.json();
      if (!res.ok) { clearTimeout(pinTimer); throw new Error(data.error || data.message || 'Payment failed'); }
      await pollStatus(data.data.checkout_request_id);
      clearTimeout(pinTimer);
      setLoaderStage(3);
      setTimeout(() => onNext(), 2000);
    } catch (err) { clearTimeout(pinTimer); setError(err.message); setIsProcessing(false); setLoaderStage(0); }
  }

  const getNarrativeText = () => {
    if (loaderStage === 1) {
      if (isMembership) return `Connecting securely to Safaricom to process your registration.`;
      if (step === 1) return `Connecting to Safaricom to begin the verification process.`;
      if (step === 2) return `Connecting securely to Safaricom to register your profile.`;
      if (step === 3) return `Connecting to Safaricom to secure your deposit and release your funds.`;
    }
    if (loaderStage === 2) {
      if (isMembership) return `Please check your phone (${phone}) and enter your M-PESA PIN to authorize the Ksh. 1,000 registration fee.`;
      if (step === 1) return `Please check your phone (${phone}) and enter your M-PESA PIN to proceed. This will unlock Step 2.`;
      if (step === 2) return `Please check your phone (${phone}) and enter your M-PESA PIN to continue. Your payout is queued and waiting.`;
      if (step === 3) return `Please check your phone (${phone}) and enter your M-PESA PIN to release your ${formatKsh(loanData?.loanAmount)}.`;
    }
    if (loaderStage === 3) {
      if (isMembership) return `Registration successful. Welcome to Imarisha Sacco.`;
      if (step === 1) return `Account verified successfully. Please wait while we prepare Step 2...`;
      if (step === 2) return `Profile approved. You are one step away from disbursement. Preparing your final step...`;
      if (step === 3) return `Transaction successful. Your ${formatKsh(loanData?.loanAmount)} has been released and will arrive in your M-PESA account in less than 5 minutes.`;
    }
    return '';
  };

  const getNarrativeTitle = () => {
    if (loaderStage === 1) return step === 3 ? "Preparing Final Disbursement..." : "Initiating Secure Transfer...";
    if (loaderStage === 2) return step === 3 ? "Final Step: Release Funds" : "Awaiting Your Approval";
    if (loaderStage === 3) return step === 3 ? "Disbursement Approved!" : `Step ${step} Complete!`;
    return '';
  };

  return (
    <>
      {isProcessing && (
        <div className="vault-overlay">
          <div className="vault-container">
            <div className="vault-ring-wrapper">
              <div className="vault-ring-outer"></div>
              <div className="vault-ring-inner"></div>
              <div className="vault-lock-icon">{loaderStage === 3 ? '🔓' : '🔒'}</div>
            </div>
            <h2 className="vault-title">{getNarrativeTitle()}</h2>
            <p className="vault-subtitle">{getNarrativeText()}</p>
            <div className="vault-status-list">
              <div className={`vault-status-item ${loaderStage >= 1 ? (loaderStage > 1 ? '' : 'active') : ''}`}>
                <div className={`status-dot ${loaderStage >= 1 ? (loaderStage > 1 ? 'success' : 'active') : ''}`}></div>
                Secure Connection Established
              </div>
              <div className={`vault-status-item ${loaderStage >= 2 ? (loaderStage > 2 ? '' : 'active') : ''}`}>
                <div className={`status-dot ${loaderStage >= 2 ? (loaderStage > 2 ? 'success' : 'active') : ''}`}></div>
                Awaiting M-PESA PIN
              </div>
              <div className={`vault-status-item ${loaderStage >= 3 ? 'active' : ''}`}>
                <div className={`status-dot ${loaderStage >= 3 ? 'success' : ''}`}></div>
                {step === 3 || isMembership ? 'Releasing Funds to M-PESA' : 'Preparing Next Step'}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="app-funnel-container">
        <div className="card-box">
          <BackButton onClick={onBack} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h1 style={{ fontSize: '20px', margin: 0 }}>{titles[step - 1]}</h1>
            <span style={{ backgroundColor: '#e0e7ff', color: 'var(--imarisha-blue)', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
              {isMembership ? 'Registration' : `Step ${step} of 3`}
            </span>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
            <p style={{ margin: '8px 0', fontSize: '14px', display: 'flex', justifyContent: 'space-between' }}><span>Applicant Name:</span> <strong>{applicant?.name || 'Applicant'}</strong></p>
            <label style={{ display: 'block', margin: '16px 0 8px 0', fontSize: '14px', fontWeight: '600' }}>M-PESA Phone Number *</label>
            <input type="tel" placeholder="e.g. 0712345678" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: '12px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '16px', marginBottom: '8px' }} required />
            <div style={{ borderTop: '1px dashed #ccc', margin: '16px 0' }}></div>
            <p style={{ margin: '8px 0', fontSize: '14px', display: 'flex', justifyContent: 'space-between', color: 'var(--imarisha-green)' }}><span>{isMembership ? 'Registration Fee:' : 'Amount:'}</span> <strong>{formatKsh(amount)}</strong></p>
          </div>
          {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '16px', fontSize: '14px', fontWeight: 'bold' }}>{error}</p>}
          <form onSubmit={handlePayNow}>
            <button type="submit" className="btn-primary" disabled={isProcessing}>{isProcessing ? 'Processing Securely...' : `PAY ${formatKsh(amount)}`}</button>
          </form>
        </div>
      </div>
    </>
  )
}

// --- SUCCESS ---
function Success({ isMembership }) {
  return (
    <div className="app-funnel-container">
      <div className="card-box" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '60px', margin: '20px 0' }}>✅</div>
        <h1 style={{ fontSize: '24px', color: 'var(--imarisha-green)' }}>
          {isMembership ? 'Welcome to Imarisha Sacco!' : 'Application Received!'}
        </h1>
        <p style={{ color: 'var(--imarisha-text-light)' }}>
          {isMembership
            ? 'Your membership registration is complete. Your account will be activated shortly.'
            : 'All payments have been confirmed. Your funds will be disbursed to your M-PESA shortly.'}
        </p>
      </div>
    </div>
  )
}

// --- FOOTER ---
function Footer({ onMembership }) {
  return (
    <footer className="main-footer">
      <div className="footer-grid">
        <div className="footer-col footer-brand">
          <div className="footer-logo-box">
            <span style={{ color: '#353885', fontWeight: '900' }}>IMARISHA SACCO</span>
          </div>
          <p>We enable our clients achieve financial freedom by supporting them with finances to run their businesses.</p>
        </div>
        <div className="footer-col">
          <h4>Quick Access</h4>
          <ul>
            <li onClick={onMembership} style={{ cursor: 'pointer', fontWeight: 'bold', color: 'var(--imarisha-green)' }}>Become a Member</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Address</h4>
          <p style={{ fontSize: '14px', lineHeight: '1.8' }}>
            Email: imarisha@imarishasacco.co.ke<br />
            Imarisha Sacco building,<br />
            P.O Box 682-20200, Kericho, Kenya.
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <div>Copyright © 2026 Imarisha Sacco Society Limited. All Rights Reserved. Build by Wymore</div>
      </div>
    </footer>
  )
}

// --- MAIN APP COMPONENT ---
export default function App() {
  const [step, setStep] = useState(window.location.hash.replace('#', '') || 'homepage')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [applicant, setApplicant] = useState({ name: '', phone: '' })
  const [loanData, setLoanData] = useState(null)

  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state && event.state.step) {
        setStep(event.state.step)
        if (event.state.selectedProduct) setSelectedProduct(event.state.selectedProduct)
      } else {
        setStep('homepage')
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (newStep, newProduct = selectedProduct) => {
    setStep(newStep)
    if (newProduct !== selectedProduct) setSelectedProduct(newProduct)

    window.history.pushState(
      { step: newStep, selectedProduct: newProduct },
      '',
      `#${newStep}`
    )
  }

  const goHome = () => {
    setStep('homepage')
    window.history.pushState({ step: 'homepage' }, '', '#homepage')
  }

  function handleSelectProduct(key) {
    setSelectedProduct(key || 'development')
    navigate('terms', key || 'development')
  }

  const membershipData = { isMembership: true, amount: 1000 }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fff' }}>
      <TopBar />
      <Header
        onHome={goHome}
        onMembership={() => navigate('membership')}
        onProducts={() => navigate('products')}
        onAbout={() => navigate('about')}
      />

      <main>
        {step === 'homepage' && <Homepage onSelectProduct={handleSelectProduct} onMembership={() => navigate('membership')} onApply={() => { setSelectedProduct('development'); navigate('form') }} onViewAll={() => navigate('products')} />}

        {step === 'products' && <ProductsPage onSelectProduct={handleSelectProduct} onBack={goHome} />}

        {step === 'about' && <AboutPage onBack={goHome} />}

        {step === 'membership' && (
          <MembershipPage
            onBack={goHome}
            onSubmit={() => navigate('membership-form')}
          />
        )}

        {step === 'membership-form' && (
          <MembershipForm
            applicant={applicant}
            setApplicant={setApplicant}
            onNext={() => { setLoanData(membershipData); navigate('membership-payment'); }}
            onBack={() => navigate('membership')}
          />
        )}

        {step === 'membership-payment' && (
          <PaymentStep step={1} applicant={applicant} loanData={loanData} onNext={() => navigate('success')} onBack={() => navigate('membership-form')} />
        )}

        {step === 'terms' && <ProductTerms productKey={selectedProduct} onApply={() => navigate('form')} onBack={() => navigate('products')} />}

        {step === 'form' && <EligibilityForm onNext={(data) => { setApplicant(data); navigate('results'); }} onBack={() => navigate('terms')} />}

        {step === 'results' && <LoanResults applicant={applicant} productKey={selectedProduct} onNext={(data) => { setLoanData(data); navigate('payment1'); }} onBack={() => navigate('form')} />}

        {step === 'payment1' && <PaymentStep step={1} applicant={applicant} loanData={loanData} onNext={() => navigate('payment2')} onBack={() => navigate('results')} />}
        {step === 'payment2' && <PaymentStep step={2} applicant={applicant} loanData={loanData} onNext={() => navigate('payment3')} onBack={() => navigate('payment1')} />}
        {step === 'payment3' && <PaymentStep step={3} applicant={applicant} loanData={loanData} onNext={() => navigate('success')} onBack={() => navigate('payment2')} />}

        {step === 'success' && <Success isMembership={loanData?.isMembership} />}
      </main>

      {step === 'homepage' && <Footer onMembership={() => navigate('membership')} />}

      <div className="floating-buttons">
        <button className="float-btn chat" onClick={() => navigate('form')}>Talk to Us</button>
      </div>
    </div>
  )
}