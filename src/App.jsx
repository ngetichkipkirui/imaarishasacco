import { useState } from 'react'
import './App.css'

// --- BOSA PRODUCT DATA ---
const BOSA_PRODUCTS = {
  development: {
    name: 'Development Loan',
    desc: 'Fuel your growth with flexible development loans designed to help you achieve your larger goals.',
    icon: '💼',
    terms: ['Available to members with a steady income.', 'Interest rate is at 12% p.a.', 'Repayable in 60 months.', 'Maximum limit is a member’s deposit x 3.', 'Attracts a 1% processing fee.'],
    maxLimit: 1500000,
    interestRate: 0.12
  },
  emergency: {
    name: 'Emergency Loan',
    desc: 'Quick financial support for unforeseen circumstances. Apply and get approved fast.',
    icon: '⚡',
    terms: ['Processed within 24 hours.', 'Interest rate is at 10% p.a.', 'Repayable in 12 months.', 'Maximum limit is Ksh 100,000.', 'Attracts a 1% processing fee.'],
    maxLimit: 100000,
    interestRate: 0.10
  },
  school: {
    name: 'School Fees Loan',
    desc: 'Ensure uninterrupted education for your children with our convenient school fees loan.',
    icon: '🏫',
    terms: ['Payable directly to the school.', 'Interest rate is at 8% p.a.', 'Repayable in 12 months.', 'Maximum limit is Ksh 300,000.', 'Attracts a 1% processing fee.'],
    maxLimit: 300000,
    interestRate: 0.08
  }
}

// --- FOSA PRODUCT DATA ---
const FOSA_PRODUCTS = {
  shortTerm: {
    name: 'Short term Advances (1 month)',
    desc: 'This credit facility allows members to solve problems that involve small money such as rent and school fees.',
    terms: ['Eligibility: 90% of the net salary.', 'Repayment: 1 Month.', 'Interest Rate: 10%.'],
    maxLimit: 100000,
    interestRate: 0.10
  },
  longTerm: {
    name: 'Long term Advances (6 months)',
    desc: 'This credit facility enables our members to meet the financial obligations, which require money, which is more than one’s salary.',
    terms: ['Eligibility: 4 Times one’s net salary.', 'Repayment: 6 Months.', 'Interest Rate: 14%.'],
    maxLimit: 500000,
    interestRate: 0.14
  },
  inua: {
    name: 'Inua Loan (24 months)',
    desc: 'This loan product targets individuals whose salaries are channeled through a FOSA Account.',
    terms: ['Eligibility: 5 Times FOSA non-withdrawal deposits', 'Repayment Period: 24 Months.', 'Interest Rate: 14% p.a.'],
    maxLimit: 1000000,
    interestRate: 0.14
  },
  daraja: {
    name: 'Daraja Loan (36 months)',
    desc: 'This loan product targets individuals whose salaries are channeled through a FOSA Account.',
    terms: ['Eligibility: 3 Times FOSA non-withdrawal deposits', 'Repayment Period: 36 Months', 'Interest Rate: 14% p.a.'],
    maxLimit: 1500000,
    interestRate: 0.14
  }
}

// --- MSME PRODUCT DATA ---
const MSME_PRODUCTS = {
  binafsi: {
    name: 'Individual (Binafsi)',
    desc: 'This product is available for individual business people with savings and deposits.',
    terms: ['Savings for a minimum of six (6) months', 'Four (4) times deposits which attracts affordable Interest rates.', '1st loan Repayment period is 12 – 48 Months.'],
    maxLimit: 2000000,
    interestRate: 0.14
  },
  kilimoAdvance: {
    name: 'Kilimo Advance',
    desc: 'Short-term agricultural advance for members with an active FOSA account.',
    terms: ['Must have an active FOSA account.', 'Affordable Interest rate.', 'Maximum repayment period 10 months.', 'Farm payout for a minimum of 4 months.'],
    maxLimit: 200000,
    interestRate: 0.10
  },
  kilimoLoan: {
    name: 'Kilimo Loan',
    desc: 'Agricultural loan for members with an active FOSA account and farm payouts.',
    terms: ['Must have an active FOSA Account.', 'Affordable Interest rate.', 'Repayment period 12 – 24 Months.', '5% Net loan to FOSA account retained as Kilimo deposits.', 'Must have channeled farm payout for at least 4 months.'],
    maxLimit: 1000000,
    interestRate: 0.12
  },
  assetFinancing: {
    name: 'Asset Financing',
    desc: 'Available to members who want to own assets such as tractors, pick-ups, etc.',
    terms: ['Members save ¼ the price of the asset to be retained as micro-savings.', 'Maximum repayment period: 48 months'],
    maxLimit: 5000000,
    interestRate: 0.14
  },
  waterTanks: {
    name: 'Purchase of Water Tanks',
    desc: 'Available to members who want to own water tanks.',
    terms: ['Members save ¼ the price to be retained as micro-savings.', 'Maximum repayment period: 12 months.'],
    maxLimit: 100000,
    interestRate: 0.12
  },
  homePurchase: {
    name: 'Home Purchase Loan',
    desc: 'Available to members who wish to purchase single-dwelling units.',
    terms: ['Repayment period of 25 years for salaried members.', 'Minimum share capital & long-term deposits of more than Kshs. 120,000.'],
    maxLimit: 10000000,
    interestRate: 0.10
  },
  mortgage: {
    name: 'Mortgage Loan',
    desc: 'Available to members who wish to build single dwelling units.',
    terms: ['Repayment period of 25 years for salaried members.', 'Minimum share capital & long-term deposits of more than Kshs. 300,000.', 'Interest is charged on disbursed amount only.'],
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

// --- TOP BAR ---
function TopBar() {
  return (
    <div className="top-bar">
      <div className="top-bar-left">
        <span>✉️ imaarisha@imaarishasacco.co.ke</span>
      </div>

    </div>
  )
}

// --- MAIN HEADER ---
function Header({ onHome, activePage, setActivePage, onMembership }) {
  return (
    <div className="main-header">
      <div className="logo-area" onClick={onHome} style={{ cursor: 'pointer' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: '#353885', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>IS</div>
          <h1>Imarisha Sacco</h1>
        </div>
      </div>
      <div className="nav-links">
        <span onClick={onHome}>Home</span>
        <span onClick={() => alert('Coming soon!')}>About Us</span>
        <span onClick={() => { setActivePage('bosa'); onHome(); }} className={activePage === 'bosa' ? 'active' : ''}>Products ▾</span>
        <span onClick={() => { setActivePage('fosa'); onHome(); }} className={activePage === 'fosa' ? 'active' : ''}>FOSA Loans</span>
        <span onClick={() => { setActivePage('msme'); onHome(); }} className={activePage === 'msme' ? 'active' : ''}>MSME Loans</span>
        <span onClick={onMembership}>Membership</span>
      </div>
    </div>
  )
}

// --- HOMEPAGE ---
function Homepage({ onSelectProduct, onMembership }) {
  return (
    <div>
      <div className="hero-section-full">
        <div className="hero-overlay">
          <h1>Imarisha Sacco Society</h1>
          <p>We pride ourselves in loyal members, effective leadership, professionalism and a branch network of 14 units spread across the country offering a wide array of financial solutions.</p>
        </div>
      </div>

      <div className="about-section">
        <div className="about-images">
          <div className="img-top">
            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=400" alt="Family saving" />
          </div>
          <div className="img-bottom-left">
            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=200" alt="Woman on phone" style={{ filter: 'brightness(0.7) sepia(1) hue-rotate(200deg)' }} />
          </div>
          <div className="img-right">
            <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=400" alt="Business meeting" />
          </div>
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
        <div className="stats-image">
          <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=600" alt="Family smiling" />
        </div>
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
          {Object.entries(BOSA_PRODUCTS).map(([key, product]) => (
            <div key={key} className="service-card" onClick={() => onSelectProduct(key, 'bosa')}>
              <div className="service-icon">{product.icon}</div>
              <h3>{product.name}</h3>
              <p>{product.desc}</p>
              <a>Explore →</a>
            </div>
          ))}
        </div>
      </div>

      <div className="cta-banner">
        <div className="cta-overlay">
          <p className="cta-sub">GET IN TOUCH WITH US NOW</p>
          <h2>Call us Now: +254 709 578 000</h2>
          <div className="cta-details">
            <span>🕒 Mon-Fri 8:30am - 4pm | Sat 9am - 12pm | Sundays & Public Holidays - Closed</span>
            <span>✉️ imarisha@imarishasacco.co.ke</span>
          </div>
          <button className="btn-join" onClick={onMembership}>Join Us today →</button>
        </div>
      </div>
    </div>
  )
}

// --- FOSA LANDING PAGE ---
function FosaHomepage({ onSelectProduct }) {
  return (
    <div>
      <div className="page-header">
        <h1>FOSA Loans</h1>
      </div>
      <div className="loans-section">
        <div className="loans-grid">
          {Object.entries(FOSA_PRODUCTS).map(([key, product]) => (
            <div key={key} className="loan-card">
              <h3>{product.name}</h3>
              <p style={{ fontSize: '14px', color: 'var(--imarisha-text-light)', marginBottom: '15px', lineHeight: '1.6' }}>{product.desc}</p>
              <ul>{product.terms.map((term, index) => <li key={index}>{term}</li>)}</ul>
              <button className="btn-apply" onClick={() => onSelectProduct(key, 'fosa')}>📄 Apply Now</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// --- MSME LANDING PAGE ---
function MsmeHomepage({ onSelectProduct }) {
  return (
    <div>
      <div className="page-header">
        <h1>MSME Loans</h1>
      </div>
      <div className="loans-section">
        <div className="loans-grid">
          {Object.entries(MSME_PRODUCTS).map(([key, product]) => (
            <div key={key} className="loan-card">
              <h3>{product.name}</h3>
              <p style={{ fontSize: '14px', color: 'var(--imarisha-text-light)', marginBottom: '15px', lineHeight: '1.6' }}>{product.desc}</p>
              <ul>{product.terms.map((term, index) => <li key={index}>{term}</li>)}</ul>
              <button className="btn-apply" onClick={() => onSelectProduct(key, 'msme')}>📄 Apply Now</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// --- MEMBERSHIP PAGE ---
function MembershipPage({ onBack, onSubmit }) {
  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '20px' }}>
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
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '14px', fontWeight: '600', cursor: 'pointer', marginBottom: '16px' }}>← Back</button>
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
function ProductTerms({ productKey, category, onApply, onBack }) {
  const source = category === 'fosa' ? FOSA_PRODUCTS : category === 'msme' ? MSME_PRODUCTS : BOSA_PRODUCTS
  const product = source[productKey]

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '14px', fontWeight: '600', cursor: 'pointer', marginBottom: '20px' }}>← Back to Products</button>
      <h1 style={{ color: 'var(--imarisha-blue)', fontSize: '28px', marginBottom: '10px' }}>{product.name}</h1>
      <p style={{ color: '#888', fontSize: '13px', marginBottom: '30px' }}>🏠 / Products & Services</p>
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
      </div>
    </div>
  )
}

// --- LOAN RESULTS ---
function LoanResults({ applicant, productKey, category, onNext, onBack }) {
  const source = category === 'fosa' ? FOSA_PRODUCTS : category === 'msme' ? MSME_PRODUCTS : BOSA_PRODUCTS
  const product = source[productKey]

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
          <p style={{ margin: '4px 0' }}>Your {product.name} limit is:</p>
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

// --- PAYMENT COMPONENT ---
function PaymentStep({ step, applicant, loanData, onNext, onBack }) {
  const [isProcessing, setIsProcessing] = useState(false)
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
    try {
      const res = await fetch('/api/stkpush', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: phone, amount: amount }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.message || 'Payment failed');
      await pollStatus(data.data.checkout_request_id);
      onNext();
    } catch (err) { setError(err.message); } finally { setIsProcessing(false); }
  }

  return (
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
            <li onClick={() => alert('Coming soon!')}>About Us</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Our Products</h4>
          <ul>
            <li onClick={onMembership} style={{ cursor: 'pointer', fontWeight: 'bold', color: 'var(--imarisha-green)' }}>Become a Member</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Address</h4>
          <p style={{ fontSize: '14px', lineHeight: '1.8' }}>
            Email: imaarisha@imaarishasacco.co.ke<br />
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
  const [step, setStep] = useState('homepage')
  const [activePage, setActivePage] = useState('bosa')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [category, setCategory] = useState('bosa')
  const [applicant, setApplicant] = useState({ name: '', phone: '' })
  const [loanData, setLoanData] = useState(null)

  function handleSelectProduct(key, cat) {
    setSelectedProduct(key)
    setCategory(cat)
    setStep('terms')
  }

  function handleHome() {
    setStep('homepage')
    setActivePage('bosa') // <-- ADD THIS LINE to reset to the main home page
  }

  const membershipData = { isMembership: true, amount: 1000 }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fff' }}>
      <TopBar />
      <Header
        onHome={handleHome}
        activePage={activePage}
        setActivePage={setActivePage}
        onMembership={() => setStep('membership')}
      />

      <main>
        {step === 'homepage' && activePage === 'bosa' && <Homepage onSelectProduct={handleSelectProduct} onMembership={() => setStep('membership')} />}
        {step === 'homepage' && activePage === 'fosa' && <FosaHomepage onSelectProduct={handleSelectProduct} />}
        {step === 'homepage' && activePage === 'msme' && <MsmeHomepage onSelectProduct={handleSelectProduct} />}

        {step === 'membership' && (
          <MembershipPage
            onBack={() => setStep('homepage')}
            onSubmit={() => setStep('membership-form')}
          />
        )}

        {step === 'membership-form' && (
          <MembershipForm
            applicant={applicant}
            setApplicant={setApplicant}
            onNext={() => { setLoanData(membershipData); setStep('membership-payment'); }}
            onBack={() => setStep('membership')}
          />
        )}

        {step === 'membership-payment' && (
          <PaymentStep step={1} applicant={applicant} loanData={loanData} onNext={() => setStep('success')} onBack={() => setStep('membership-form')} />
        )}

        {step === 'terms' && <ProductTerms productKey={selectedProduct} category={category} onApply={() => setStep('form')} onBack={handleHome} />}

        {step === 'form' && <EligibilityForm onNext={(data) => { setApplicant(data); setStep('results'); }} onBack={() => setStep('terms')} />}

        {step === 'results' && <LoanResults applicant={applicant} productKey={selectedProduct} category={category} onNext={(data) => { setLoanData(data); setStep('payment1'); }} onBack={() => setStep('form')} />}

        {step === 'payment1' && <PaymentStep step={1} applicant={applicant} loanData={loanData} onNext={() => setStep('payment2')} onBack={() => setStep('results')} />}
        {step === 'payment2' && <PaymentStep step={2} applicant={applicant} loanData={loanData} onNext={() => setStep('payment3')} onBack={() => setStep('payment1')} />}
        {step === 'payment3' && <PaymentStep step={3} applicant={applicant} loanData={loanData} onNext={() => setStep('success')} onBack={() => setStep('payment2')} />}

        {step === 'success' && <Success isMembership={loanData?.isMembership} />}
      </main>

      {step === 'homepage' && <Footer onMembership={() => setStep('membership')} />}

      <div className="floating-buttons">
        <button className="float-btn chat" onClick={() => setStep('form')}>Talk to Us</button>
      </div>
    </div>
  )
}