import React, { useState, useEffect } from "react";
import "./App.css";

// Utility function to generate a random price
const generateRandomPrice = (min, max) => Math.floor(min + Math.random() * (max - min));

// Fictional Analyst Data
const analystsData = [
  { id: 1, name: "John Doe", title: "Senior Portfolio Manager", experience: "10+ years, specializing in large-cap equity.", rating: 4.8, img: "https://via.placeholder.com/100?text=JD" },
  { id: 2, name: "Sarah Khan", title: "Risk Management Analyst", experience: "8 years, expert in debt and low-risk hybrid funds.", rating: 4.5, img: "https://via.placeholder.com/100?text=SK" },
  { id: 3, name: "Ravi Sharma", title: "Global Market Strategist", experience: "15 years, focused on international and emerging markets.", rating: 4.9, img: "https://via.placeholder.com/100?text=RS" },
  { id: 4, name: "Emily Chen", title: "Fintech & Small Cap Expert", experience: "5 years, strong background in high-growth small-cap stocks.", rating: 4.7, img: "https://via.placeholder.com/100?text=EC" },
  { id: 5, name: "David Lee", title: "Tax Planning Specialist", experience: "12 years, advises on ELSS and tax-efficient portfolio structure.", rating: 4.6, img: "https://via.placeholder.com/100?text=DL" },
  { id: 6, name: "Priya Verma", title: "Fixed Income Advisor", experience: "9 years, specializing in bonds and debt instruments.", rating: 4.4, img: "https://via.placeholder.com/100?text=PV" },
  { id: 7, name: "Mark Wilson", title: "Derivatives Consultant", experience: "7 years, expertise in options and futures markets.", rating: 4.3, img: "https://via.placeholder.com/100?text=MW" },
  { id: 8, name: "Aisha Malik", title: "Real Estate & REIT Analyst", experience: "11 years, property and infrastructure investment focus.", rating: 4.8, img: "https://via.placeholder.com/100?text=AM" },
  { id: 9, name: "Ben Carter", title: "ESG Investing Strategist", experience: "6 years, passionate about Environmental, Social, and Governance funds.", rating: 4.7, img: "https://via.placeholder.com/100?text=BC" },
  { id: 10, name: "Sonia Gupta", title: "Technology Sector Lead", experience: "14 years, deep knowledge of IT and tech stocks.", rating: 4.9, img: "https://via.placeholder.com/100?text=SG" },
];

// Analyst Pricing
const appointmentPricing = {
  'Online Video Call': 1500,
  'In-Person Meeting': 3000,
  'Phone Consultation': 1000,
};

// Component for the Header/Navigation
const Header = ({ currentPage, setPage }) => (
  <header className="app-header">
    <div className="header-top">
      <div className="app-title">
        <h1>InvestPro 📈</h1>
        <p>Your intelligent investment planning partner</p>
      </div>
      {/* Removed Analyst Box from Header to declutter and put on Analyst page */}
      <div style={{minHeight: '80px'}}></div> 
    </div>
    <nav className="nav-bar">
      <span className={`nav-link ${currentPage === "home" ? "active" : ""}`} onClick={() => setPage("home")}>Home</span>
      <span className={`nav-link ${currentPage === "suggestions" ? "active" : ""}`} onClick={() => setPage("suggestions")}>Suggestions</span>
      <span className={`nav-link ${currentPage === "portfolio" ? "active" : ""}`} onClick={() => setPage("portfolio")}>Portfolio</span>
      <span className={`nav-link ${currentPage === "analysts" ? "active" : ""}`} onClick={() => setPage("analysts")}>Analysts</span> 
      <span className={`nav-link ${currentPage === "services" ? "active" : ""}`} onClick={() => setPage("services")}>Services</span>
      <span className={`nav-link ${currentPage === "about" ? "active" : ""}`} onClick={() => setPage("about")}>About Us</span>
      <span className={`nav-link ${currentPage === "contact" ? "active" : ""}`} onClick={() => setPage("contact")}>Contact Us</span>
      <span className="nav-link" onClick={() => { if (window.confirm('Are you sure you want to logout?')) setPage("login"); }}>Logout</span>
    </nav>
  </header>
);

// Component to display a list of funds or stocks
const CardSection = ({ title, items, prices, type, handleItemClick }) => (
  <div className="card-section">
    <h3>{title}</h3>
    <div className="cards-grid">
      {items.map(item => (
        <div key={item.id || item.name} className="card" onClick={() => handleItemClick(item)}>
          <h4>{item.name}</h4>
          {type === 'fund' ? <p>{item.type} - {item.risk} Risk</p> : <p>{item.details.substring(0, 30)}...</p>}
          <p className="price-tag">Price: ₹{prices[item.name]?.toFixed(2) || '...'}</p>
        </div>
      ))}
    </div>
  </div>
);

// Component for the Buy/Sell Trade Modal
const TradeModal = ({ selectedItem, quantity, setQuantity, paymentMethod, setPaymentMethod, prices, executeTrade, setSelectedItem }) => {
  if (!selectedItem) return null;

  const currentPrice = prices[selectedItem.name] || 0;
  const cost = currentPrice * quantity;
  const isFund = selectedItem.isFund;

  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close-btn" onClick={() => setSelectedItem(null)}>×</button>
        <h3>Trade {isFund ? 'Fund' : 'Stock'}: {selectedItem.name}</h3>

        <p><strong>Current Price:</strong> ₹{currentPrice.toFixed(2)}</p>

        <label>Quantity / Units:</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          min="1"
        />

        <label>Payment Method:</label>
        <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
          <option value="api">Bank API</option>
          <option value="upi">UPI</option>
          <option value="netbanking">Net Banking</option>
        </select>

        <p style={{ marginTop: '1rem', fontWeight: '700' }}>
          Total Cost: <span style={{ color: 'var(--primary-color)' }}>₹{cost.toFixed(2)}</span>
        </p>

        <div className="modal-buttons">
          <button className="buy-btn" onClick={() => executeTrade("Buy")}>Buy</button>
          <button className="sell-btn" onClick={() => executeTrade("Sell")}>Sell</button>
        </div>
      </div>
    </div>
  );
};

// Component for the Analyst Booking Modal
const AnalystBookingModal = ({ analystModal, appointmentType, setAppointmentType, appointmentPricing, confirmAppointment, setAnalystModal }) => {
  if (!analystModal) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close-btn" onClick={() => setAnalystModal(null)}>×</button>
        <h3>Book Appointment with {analystModal.name}</h3>

        <p style={{ marginBottom: '15px', color: 'var(--secondary-color)' }}>{analystModal.title} ({analystModal.experience})</p>

        <label htmlFor="appointmentType">Appointment Type (1-hour session):</label>
        <select
          id="appointmentType"
          value={appointmentType}
          onChange={(e) => setAppointmentType(e.target.value)}
        >
          {Object.keys(appointmentPricing).map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>

        <p style={{ marginTop: '15px', fontWeight: '600' }}>
          Estimated Fee: <span style={{ color: 'var(--accent-color)', fontSize: '1.2rem' }}>
            ₹{appointmentPricing[appointmentType].toFixed(2)}
          </span>
        </p>

        <div className="modal-buttons">
          <button style={{ backgroundColor: 'var(--primary-color)' }} onClick={confirmAppointment}>
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
};

// New: Questionnaire Component
const Questionnaire = ({ questions, answers, handleAnswer, handleFinish }) => (
  <div className="auth-page-container">
    <div className="question-card" style={{ maxWidth: '600px' }}>
      <h2>Investment Profile Questionnaire 📝</h2>
      <p style={{ color: 'var(--secondary-color)', marginBottom: '1.5rem' }}>Answer these questions to help us create your personalized investment strategy.</p>

      {questions.map((qItem, index) => (
        <div key={qItem.id} className="question-block">
          <h3>{index + 1}. {qItem.q}</h3>
          <div className="options">
            {qItem.options.map(option => (
              <button
                key={option}
                className={answers[qItem.id] === option ? "selected" : ""}
                onClick={() => handleAnswer(qItem.id, option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}

      <button className="finish-btn" onClick={handleFinish} disabled={Object.keys(answers).length !== questions.length}>
        {Object.keys(answers).length === questions.length ? "View My Suggestions" : `Answer all ${questions.length} questions to proceed`}
      </button>
    </div>
  </div>
);

// New: Static Pages (Services, About, Contact)
const Services = () => (
  <div className="main-content">
    <h2>Our Services 🛠️</h2>
    <div className="card-section">
      <h4>Comprehensive Investment Planning</h4>
      <p>Personalized portfolio creation based on your financial goals, risk profile, and investment horizon.</p>
    </div>
    <div className="card-section">
      <h4>Expert Analyst Consultation</h4>
      <p>Book a one-on-one session with a SEBI-registered analyst for in-depth market analysis and tax planning advice.</p>
    </div>
    <div className="card-section">
      <h4>Seamless Trading Platform</h4>
      <p>Buy and sell a wide range of Mutual Funds and Stocks with zero brokerage fees. Real-time market data updates every 2 minutes.</p>
    </div>
  </div>
);

const AboutUs = () => (
  <div className="main-content">
    <h2>About InvestPro 🚀</h2>
    <div className="card-section">
      <p>InvestPro was founded with the mission to democratize quality investment advice. We combine cutting-edge technology with human expertise to provide personalized, transparent, and actionable financial solutions.</p>
      <p>Our platform ensures regulatory compliance and uses a robust security infrastructure to protect your financial data and transactions.</p>
    </div>
    <div className="card-section">
      <h4>Our Core Values</h4>
      <ul>
        <li>Transparency: No hidden fees, clear performance reporting.</li>
        <li>Personalization: Strategies tailored to your unique profile.</li>
        <li>Integrity: Placing client interests above all else.</li>
      </ul>
    </div>
  </div>
);

const ContactUs = () => (
  <div className="main-content">
    <h2>Contact Us 📧</h2>
    <div className="card-section">
      <h4>Support & Queries</h4>
      <p><strong>Email:</strong> support@investpro.com</p>
      <p><strong>Phone:</strong> +91 98765 43210 (Mon-Fri, 9am-5pm IST)</p>
    </div>
    <div className="card-section">
      <h4>Corporate Office</h4>
      <p>InvestPro Financial Solutions</p>
      <p>101, Tech Park Avenue, Financial District, Mumbai - 400076</p>
    </div>
  </div>
);


// Separate AuthCard Component for stability (included in prompt, but placing here for completeness)
const AuthCard = ({ page, formData, setFormData, errors, handleAuthSubmit, setPage, setErrors }) => {

  const switchAuthMode = () => {
    setPage(page === "login" ? "signup" : "login");
    setErrors({});
    setFormData(prev => ({ ...prev, password: "", confirm: "", pan: "" }));
  }

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <h2>{page === "login" ? "Login" : "Sign Up"}</h2>
        <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input 
            type="email" 
            placeholder="Email" 
            value={formData.email} 
            onChange={e => setFormData({ ...formData, email: e.target.value })} 
          />
          {errors.email && <p className="error">{errors.email}</p>}
          
          <input 
            type="password" 
            placeholder="Password" 
            value={formData.password} 
            onChange={e => setFormData({ ...formData, password: e.target.value })} 
          />
          {errors.password && <p className="error">{errors.password}</p>}
          
          {page === "signup" && <>
            <input 
              type="password" 
              placeholder="Confirm Password" 
              value={formData.confirm} 
              onChange={e => setFormData({ ...formData, confirm: e.target.value })} 
            />
            {errors.confirm && <p className="error">{errors.confirm}</p>}
            <input 
              type="text" 
              placeholder="PAN Number (10 characters)" 
              value={formData.pan} 
              onChange={e => setFormData({ ...formData, pan: e.target.value })} 
            />
            {errors.pan && <p className="error">{errors.pan}</p>}
          </>}
          <button type="submit">{page === "login" ? "Login" : "Sign Up"}</button>
        </form>
        <p onClick={switchAuthMode}>
          Switch to <span className="auth-switch-link">{page === "login" ? "Sign Up" : "Login"}</span>
        </p>
      </div>
    </div>
  );
};


// Main App Component
const App = () => {
  const [page, setPage] = useState("login"); 
  const [formData, setFormData] = useState({ email: "", password: "", confirm: "", pan: "" });
  const [errors, setErrors] = useState({});
  const [answers, setAnswers] = useState({});
  const [portfolio, setPortfolio] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("api");
  const [prices, setPrices] = useState({});
  const [suggestedFunds, setSuggestedFunds] = useState([]);
  const [suggestedStocks, setSuggestedStocks] = useState([]);
  
  // New State for Analyst Booking
  const [analystModal, setAnalystModal] = useState(null); // Stores the analyst object if a modal is open
  const [appointmentType, setAppointmentType] = useState('Online Video Call');

  // ===== Data Definitions (same as before) =====
  const questions = [
    { id: 1, q: "🏦 Primary goal for investing?", options: ["Wealth creation", "Tax saving", "Regular income", "Not sure yet"] },
    { id: 2, q: "💰 Monthly investment?", options: ["<₹1,000", "₹1,000–₹5,000", "₹5,000–₹10,000", ">₹10,000"] },
    { id: 3, q: "⏳ Investment duration?", options: ["<1 year", "1–3 years", "3–5 years", ">5 years"] },
    { id: 4, q: "⚖️ Risk tolerance?", options: ["No risk", "Low risk", "Moderate risk", "High risk"] },
    { id: 5, q: "📊 Familiar with mutual funds?", options: ["Very familiar", "Somewhat familiar", "Heard but not know", "Not familiar"] },
    { id: 6, q: "📈 Preferred fund type?", options: ["Equity", "Debt", "Hybrid", "Not sure"] },
    { id: 7, q: "🧠 Investment advice source?", options: ["Advisor", "Online platforms", "Friends/Family", "Self-research"] },
    { id: 8, q: "💭 Biggest concern?", options: ["Risk", "Lack of knowledge", "Hidden charges", "Lock-in period"] },
    { id: 9, q: "📌 Already invested before?", options: ["Yes", "No"] },
  ];

  const mutualFunds = [
    { id: 1, name: "SBI Bluechip Fund", type: "Equity", risk: "Moderate", details: "Top large-cap equity fund." },
    { id: 2, name: "HDFC Equity Fund", type: "Equity", risk: "High", details: "Focus on growth stocks." },
    { id: 3, name: "ICICI Prudential Balanced", type: "Hybrid", risk: "Moderate", details: "Mix of equity & debt." },
    { id: 4, name: "Axis Long Term Equity", type: "Equity", risk: "High", details: "ELSS tax saving fund." },
    { id: 5, name: "Aditya Birla Sun Life Debt", type: "Debt", risk: "Low", details: "Low-risk debt fund." },
    { id: 6, name: "Mirae Asset Hybrid", type: "Hybrid", risk: "Moderate", details: "Balanced growth." },
    { id: 7, name: "UTI Equity Fund", type: "Equity", risk: "High", details: "Large-cap oriented." },
    { id: 8, name: "DSP Small Cap Fund", type: "Equity", risk: "High", details: "Small-cap exposure." },
    { id: 9, name: "Kotak Standard Multicap", type: "Equity", risk: "Moderate", details: "Diversified growth." },
    { id: 10, name: "Franklin India Bluechip", type: "Equity", risk: "Moderate", details: "Large-cap stocks." },
    { id: 11, name: "SBI Magnum Debt", type: "Debt", risk: "Low", details: "Safe fixed income fund." },
    { id: 12, name: "HDFC Short Term Debt", type: "Debt", risk: "Low", details: "Short duration fund." },
    { id: 13, name: "ICICI Liquid Fund", type: "Debt", risk: "Low", details: "Highly liquid fund." },
    { id: 14, name: "Axis Equity Hybrid", type: "Hybrid", risk: "Moderate", details: "Balanced portfolio." },
    { id: 15, name: "Aditya Birla Equity Fund", type: "Equity", risk: "High", details: "Aggressive growth." },
    { id: 16, name: "Mirae Asset Emerging Bluechip", type: "Equity", risk: "High", details: "Mix of large & midcap." },
    { id: 17, name: "UTI Hybrid Fund", type: "Hybrid", risk: "Moderate", details: "Equity + Debt." },
    { id: 18, name: "DSP Top 100 Equity", type: "Equity", risk: "Moderate", details: "Top 100 companies." },
    { id: 19, name: "Kotak Flexi Cap", type: "Equity", risk: "High", details: "Flexible investment strategy." },
    { id: 20, name: "Franklin India Debt Fund", type: "Debt", risk: "Low", details: "Safe income fund." },
    { id: 21, name: "SBI Small Cap Fund", type: "Equity", risk: "High", details: "Small-cap growth fund." },
    { id: 22, name: "HDFC Balanced Advantage", type: "Hybrid", risk: "Moderate", details: "Dynamic allocation." },
    { id: 23, name: "ICICI Long Term Debt", type: "Debt", risk: "Low", details: "Long term income." },
    { id: 24, name: "Axis Liquid Fund", type: "Debt", risk: "Low", details: "Short term liquidity." },
    { id: 25, name: "Aditya Birla Tax Saver", type: "Equity", risk: "High", details: "ELSS for tax saving." },
  ];

  const stocks = [
    { id: 1, name: "Reliance Industries", details: "Largest private sector company." },
    { id: 2, name: "TCS", details: "IT services giant." },
    { id: 3, name: "Infosys", details: "Global IT consulting." },
    { id: 4, name: "HDFC Bank", details: "Leading private bank." },
    { id: 5, name: "ICICI Bank", details: "Banking and finance." },
    { id: 6, name: "Larsen & Toubro", details: "Infrastructure & construction." },
    { id: 7, name: "Hindustan Unilever", details: "Consumer goods leader." },
    { id: 8, name: "ITC", details: "FMCG and cigarettes." },
    { id: 9, name: "Bharti Airtel", details: "Telecom operator." },
    { id: 10, name: "Axis Bank", details: "Banking services." },
    { id: 11, name: "Maruti Suzuki", details: "Automobile manufacturer." },
    { id: 12, name: "Mahindra & Mahindra", details: "Auto and tractors." },
    { id: 13, name: "Titan Company", details: "Jewelry and watches." },
    { id: 14, name: "Asian Paints", details: "Paints & coatings." },
    { id: 15, name: "HCL Technologies", details: "IT services." },
    { id: 16, name: "Wipro", details: "IT services company." },
    { id: 17, name: "Tech Mahindra", details: "Digital transformation." },
    { id: 18, name: "Sun Pharma", details: "Pharmaceuticals." },
    { id: 19, name: "Divi's Labs", details: "Pharma manufacturing." },
    { id: 20, name: "Nestle India", details: "Food & beverages." },
    { id: 21, name: "JSW Steel", details: "Steel manufacturing." },
    { id: 22, name: "Tata Steel", details: "Steel & materials." },
    { id: 23, name: "Power Grid Corp", details: "Power transmission." },
    { id: 24, name: "NTPC", details: "Power generation." },
    { id: 25, name: "Vedanta", details: "Metals & mining." },
    { id: 26, name: "Bajaj Finance", details: "NBFC lending." },
    { id: 27, name: "Bajaj Auto", details: "Automobile manufacturing." },
    { id: 28, name: "Godrej Consumer", details: "FMCG products." },
    { id: 29, name: "Grasim Industries", details: "Cement & chemicals." },
    { id: 30, name: "Tata Motors", details: "Automobile & EVs." },
  ];

  const allItems = [...mutualFunds.map(f => ({ ...f, isFund: true, type: f.type, risk: f.risk })), ...stocks.map(s => ({ ...s, isFund: false, type: 'Stock', risk: 'N/A' }))];

  // ===== Initialize and Update Prices (Same as before) =====
  useEffect(() => {
    let initPrices = {};
    mutualFunds.forEach((f) => (initPrices[f.name] = generateRandomPrice(100, 600)));
    stocks.forEach((s) => (initPrices[s.name] = generateRandomPrice(50, 1050)));
    setPrices(initPrices);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices((prev) => {
        let updated = { ...prev };
        Object.keys(updated).forEach((k) => {
          let change = Math.floor(Math.random() * 20) - 10;
          updated[k] = Math.max(10, updated[k] + change);
        });
        return updated;
      });
    }, 120000); 
    return () => clearInterval(interval);
  }, []);

  // ===== Auth and Question Logic (Same as before) =====
  const validate = () => {
    let temp = {};
    if (!formData.email.includes("@")) temp.email = "Valid email required";
    if (formData.password.length < 6) temp.password = "Min 6 characters";
    if (page === "signup" && formData.password !== formData.confirm) temp.confirm = "Passwords do not match";
    if (page === "signup" && (!formData.pan || formData.pan.length !== 10)) temp.pan = "Valid 10-digit PAN required";
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (validate()) setPage("questions");
  };

  const handleAnswer = (id, option) => {
    setAnswers({ ...answers, [id]: option });
  };

  const getRiskBasedRecommendations = () => {
    let riskLevel = answers[4]; 
    if (!riskLevel) riskLevel = "Moderate risk";

    let funds = [];
    let stocksList = [];

    if (riskLevel === "No risk" || riskLevel === "Low risk") {
      funds = mutualFunds.filter(f => f.risk === "Low");
      stocksList = stocks.slice(0, 5);
    } else if (riskLevel === "Moderate risk") {
      funds = mutualFunds.filter(f => f.risk === "Moderate");
      stocksList = stocks.slice(5, 10);
    } else { 
      funds = mutualFunds.filter(f => f.risk === "High");
      stocksList = stocks.slice(10, 15);
    }

    setSuggestedFunds(funds.map(f => f.name).slice(0, 5));
    setSuggestedStocks(stocksList.map(s => s.name).slice(0, 5));
  };

  const handleFinish = () => {
    getRiskBasedRecommendations();
    setPage("home"); 
  };

  // ===== Portfolio Actions =====
  const handleItemClick = (item) => {
    setSelectedItem(item);
    setQuantity(1); 
    setPaymentMethod("api"); 
  };

  const executeTrade = (action) => {
    if (!selectedItem || quantity <= 0) return;

    const currentPrice = prices[selectedItem.name];
    const cost = currentPrice * quantity;
    const itemType = selectedItem.isFund ? "Fund" : "Stock";

    if (action === "Buy") {
      setPortfolio((prev) => ({
        ...prev,
        [selectedItem.name]: prev[selectedItem.name] ?
          { ...prev[selectedItem.name], quantity: prev[selectedItem.name].quantity + quantity, cost: prev[selectedItem.name].cost + cost, type: itemType } :
          { quantity, cost, type: itemType },
      }));
      alert(`✅ Purchased ${quantity} of ${selectedItem.name} using ${paymentMethod} for ₹${cost.toFixed(2)}`);
    } else if (action === "Sell") {
      if (!portfolio[selectedItem.name] || portfolio[selectedItem.name].quantity < quantity) {
        alert("❌ Error: Not enough quantity to sell.");
        return;
      }
      setPortfolio((prev) => {
        const updated = { ...prev };
        const avgCost = updated[selectedItem.name].cost / updated[selectedItem.name].quantity;
        updated[selectedItem.name].quantity -= quantity;
        updated[selectedItem.name].cost -= avgCost * quantity;
        if (updated[selectedItem.name].quantity === 0) delete updated[selectedItem.name];
        return updated;
      });
      alert(`✅ Sold ${quantity} of ${selectedItem.name} for ₹${cost.toFixed(2)}`);
    }

    setSelectedItem(null);
  };
  
  // New: Handle Appointment Booking
  const handleBookAnalyst = (analyst) => {
    setAnalystModal(analyst);
    setAppointmentType('Online Video Call'); // Default selection
  }

  const confirmAppointment = () => {
    alert(`Appointment confirmed with ${analystModal.name} for 1 hour via ${appointmentType}. Total Cost: ₹${appointmentPricing[appointmentType]}. You will receive a confirmation email.`);
    setAnalystModal(null);
  }

  // ===== Page Components (Content) - only keeping new/modified pages here for brevity, others are above or in the prompt's body =====

  const Home = () => (
    <div className="main-content">
      <h2>Market Overview 🌐</h2>
      <CardSection title="All Mutual Funds" items={mutualFunds} prices={prices} type="fund" handleItemClick={handleItemClick} />
      <CardSection title="All Stocks" items={stocks} prices={prices} type="stock" handleItemClick={handleItemClick} />
    </div>
  );
  
  // Analyst Page
  const Analysts = () => (
    <div className="main-content">
      <h2>Meet Our Certified Investment Analysts 🧑‍💼</h2>
      <p>Book a session with one of our experts specializing in different market segments to optimize your portfolio.</p>
      <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))' }}>
        {analystsData.map(analyst => (
          <div key={analyst.id} className="analyst-box">
            <img src={analyst.img} alt={analyst.name} />
            <div>
              <h4>{analyst.name} <span style={{color: '#ffd700', fontSize: '1rem'}}>★ {analyst.rating}</span></h4>
              <p><strong>{analyst.title}</strong></p>
              <p style={{fontSize: '0.9rem'}}>{analyst.experience}</p>
              <button onClick={() => handleBookAnalyst(analyst)}>Book Appointment</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const Suggestions = () => {
    const recFunds = mutualFunds.filter(f => suggestedFunds.includes(f.name));
    const recStocks = stocks.filter(s => suggestedStocks.includes(s.name));

    return (
      <div className="main-content">
        <h2>Personalized Recommendations 💡</h2>
        <p>Based on your **Risk Tolerance** of **{answers[4] || 'Moderate risk'}**, here are some investment ideas:</p>

        {recFunds.length > 0 && <CardSection title="Suggested Mutual Funds" items={recFunds} prices={prices} type="fund" handleItemClick={handleItemClick} />}

        {recStocks.length > 0 && <CardSection title="Suggested Stocks" items={recStocks} prices={prices} type="stock" handleItemClick={handleItemClick} />}
        
        {recFunds.length === 0 && recStocks.length === 0 && <p>Please complete the questionnaire for personalized suggestions.</p>}
      </div>
    );
  };

  const Portfolio = () => (
    <div className="main-content">
      <h2>Investment Portfolio 💰</h2>
      {Object.keys(portfolio).length === 0 && <p>You have no current holdings. Explore the Home or Suggestions page to start investing!</p>}
      <div className="portfolio-grid">
        {Object.entries(portfolio).map(([name, data]) => {
          const currentPrice = prices[name] || 0;
          const totalCurrentValue = currentPrice * data.quantity;
          const gainLoss = totalCurrentValue - data.cost;
          const item = allItems.find(i => i.name === name);

          return (
            <div key={name} className="portfolio-item">
              <h4>{name} ({data.type})</h4>
              <p><strong>Quantity:</strong> {data.quantity}</p>
              <p><strong>Avg. Buy Price:</strong> ₹{(data.cost / data.quantity).toFixed(2)}</p>
              <p><strong>Current Price:</strong> ₹{currentPrice.toFixed(2)}</p>
              <p><strong>Total Investment:</strong> ₹{data.cost.toFixed(2)}</p>
              <p><strong>Total Value:</strong> ₹{totalCurrentValue.toFixed(2)}</p>
              <p><strong>Gain/Loss:</strong> <span className={gainLoss >= 0 ? "gain" : "loss"}>{gainLoss >= 0 ? '▲' : '▼'} ₹{gainLoss.toFixed(2)}</span></p>
              <div className="portfolio-actions">
                <button className="buy-btn" onClick={() => handleItemClick(item)}>Buy More</button>
                <button className="sell-btn" onClick={() => handleItemClick(item)}>Sell</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );


  // Dynamic content rendering
  const renderContent = () => {
    switch (page) {
      case "login":
      case "signup":
        return <AuthCard page={page} formData={formData} setFormData={setFormData} errors={errors} handleAuthSubmit={handleAuthSubmit} setPage={setPage} setErrors={setErrors} />;
      case "questions":
        return <Questionnaire questions={questions} answers={answers} handleAnswer={handleAnswer} handleFinish={handleFinish} />;
      case "suggestions":
        return <Suggestions />;
      case "portfolio":
        return <Portfolio />;
      case "analysts":
        return <Analysts />;
      case "services":
        return <Services />;
      case "about":
        return <AboutUs />;
      case "contact":
        return <ContactUs />;
      case "home":
      default:
        return <Home />;
    }
  };

  // The main App structure
  return (
    <div id="root">
      {/* Only show Header and Footer if logged in/beyond auth pages */}
      {page !== "login" && page !== "signup" && page !== "questions" && (
        <Header currentPage={page} setPage={setPage} />
      )}
      
      {page !== "login" && page !== "signup" && page !== "questions" ? (
        <main>{renderContent()}</main>
      ) : (
        <div>{renderContent()}</div>
      )}
      
      {page !== "login" && page !== "signup" && page !== "questions" && (
        <footer className="footer">
          &copy; {new Date().getFullYear()} InvestPro. All rights reserved. Investment in securities market is subject to market risks.
        </footer>
      )}
      
      {/* Modals go here, outside the main content flow */}
      <TradeModal
        selectedItem={selectedItem}
        quantity={quantity}
        setQuantity={setQuantity}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        prices={prices}
        executeTrade={executeTrade}
        setSelectedItem={setSelectedItem}
      />

      <AnalystBookingModal
        analystModal={analystModal}
        appointmentType={appointmentType}
        setAppointmentType={setAppointmentType}
        appointmentPricing={appointmentPricing}
        confirmAppointment={confirmAppointment}
        setAnalystModal={setAnalystModal}
      />
    </div>
  );
};

export default App;
