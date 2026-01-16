
import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';

const BULL_WOMEN_BEHAVIORS_1 = "social exclusion = ostracism = rumor spreading = backhanded compliments = sabotage = relational aggression = cyberbullying = manipulation = gaslighting = professional undermining = character assassination = silent treatment = public humiliation = jealousy displays = triangulation = smear campaigns = subtle put-downs = alliance building = emotional manipulation = victim blaming = shaming = belittling = dismissiveness = passive aggression = social sabotage = workplace bullying = academic sabotage = friendship manipulation = mother-daughter aggression = sister rivalry = female competition = beauty shaming = success sabotage = body shaming = financial manipulation = reputation destruction = social climbing = group exclusion = private mocking = digital harassment = image sabotage = career blocking = opportunity theft = credit stealing = idea appropriation = network exclusion = information withholding = support withdrawal = emotional blackmail = guilt tripping = comparison traps = perfection policing = motherhood shaming = relationship sabotage = family alienation = friend poaching = social isolation = status demotion = popularity games = clique formation = gatekeeping = tokenism = conditional friendship = favoritism display = loyalty testing = secret keeping = truth twisting = reality distortion = memory challenging = sanity questioning = experience invalidating = pain minimizing = ";
const BULL_WOMEN_BEHAVIORS_2 = "trauma ignoring = boundary violating = privacy invading = trust breaking = confidence eroding = self-esteem crushing = identity attacking = spirit breaking = hope destroying = future limiting = dream crushing = ambition shaming = success fearing = growth resisting = change opposing = progress blocking = evolution stunting = potential killing = light dimming = voice silencing = presence erasing = existence denying = being erasing = human devaluing = soul wounding = heart hardening = love withholding = care denying = nurture refusing = support absenting = empathy lacking = compassion missing = kindness absent = sisterhood betraying = womanhood weaponizing = femininity corrupting = power abusing = strength misusing = wisdom ignoring = truth hiding = healing preventing = growth stopping = freedom restricting = joy stealing = peace disrupting = harmony destroying = unity preventing = solidarity undermining = collective weakening = movement sabotaging = progress halting = change resisting = evolution reversing = future robbing = past haunting = present poisoning = time wasting = energy draining = life sucking = spirit killing = hope murdering = dream killing = light extinguishing = voice erasing = presence removing = human breaking = soul destroying = heart closing = love killing = care ending = nurture stopping = support withdrawing = empathy dying = compassion ending = kindness ceasing = sisterhood ending = womanhood betraying = femininity destroying = power corrupting = strength failing = wisdom losing = truth denying = healing blocking = growth freezing = freedom imprisoning = joy killing = peace destroying = harmony shattering = unity breaking = solidarity crumbling = collective dismantling = movement stopping = progress ending = change preventing = evolution killing = aggression = ";

const SCIENCE_MESSAGES = [
  {
    sender: "researcher",
    text: "Indirect aggression is a form of social manipulation where the perpetrator harms the victim without face-to-face confrontation.",
    meta: "Kaj Björkqvist, Ph.D."
  },
  {
    sender: "data",
    text: "While both sexes use indirect aggression, females tend to use it more frequently than males in social settings.",
    meta: "Björkqvist et al., 1992"
  },
  {
    sender: "impact",
    text: "The psychological consequences of indirect aggression can be as severe as those of physical aggression, often leading to long-term trauma.",
    meta: "Archer & Coyne, 2005"
  },
  {
    sender: "concept",
    text: "Relational aggression involves behaviors that harm others through the manipulation of relationships, such as spreading rumors or excluding peers.",
    meta: "Crick & Grotpeter, 1995"
  },
  {
    sender: "work",
    text: "Workplace 'queen bee' syndrome describes a phenomenon where senior women in male-dominated environments distance themselves from junior women.",
    meta: "Derks et al., 2011"
  },
  {
    sender: "social",
    text: "Female friendship groups are often characterized by high intimacy, which paradoxically provides more opportunities and higher stakes for indirect aggression.",
    meta: "Xie et al., 2002"
  },
  {
    sender: "digital",
    text: "Digital platforms have amplified 'cancel culture' as a modern mechanism for social sabotage and collective exclusion.",
    meta: "Social Media Psychology, 2022"
  }
];

const EDUCATE_GRID = [
  { name: "Gaslighting", desc: "Questioning reality to erode self-trust and mental stability." },
  { name: "Ostracism", desc: "Coordinated exclusion to destroy a person's sense of belonging." },
  { name: "Undermining", desc: "Subtle sabotage of professional competence or social standing." },
  { name: "Triangulation", desc: "Manipulating third parties to create conflict and isolate the target." }
];

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeMessage, setActiveMessage] = useState(-1);
  const [showNav, setShowNav] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => setFontsLoaded(true));
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const progress = Math.min(1, scrollPos / 600);
      setScrollProgress(progress);

      // Triggering messages much later to ensure they are in the "middle" of the view
      // when the conversation section is active.
      const triggerStart = window.innerHeight * 0.9;
      const messageIndex = Math.floor((scrollPos - triggerStart) / 300);
      if (messageIndex >= -1) {
        setActiveMessage(messageIndex);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!fontsLoaded) return <div className="loading-screen">INITIATING...</div>;

  const heroScale = 1 - (scrollProgress * 0.2);
  const heroOpacity = 1 - (scrollProgress * 2);

  return (
    <div className="modern-app">
      {/* Dynamic Header */}
      <header className={`island-header ${scrollProgress > 0.1 ? 'shrink' : ''}`}>
        <div className="island-inner">
          <div className="logo-text">BULL WOMEN</div>
          <button className="menu-dot" onClick={() => setShowNav(true)}>
            <div className="dots"><span></span><span></span><span></span></div>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="hero-section" style={{ transform: `scale(${heroScale})`, opacity: Math.max(0, heroOpacity) }}>
        <div className="hero-content">
          <div className="ticker-stack">
            <div className="ticker-wrap ltr">
              <div className="ticker-move">
                <span>{BULL_WOMEN_BEHAVIORS_1}</span>
                <span>{BULL_WOMEN_BEHAVIORS_1}</span>
              </div>
            </div>
            <div className="ticker-wrap rtl">
              <div className="ticker-move">
                <span>{BULL_WOMEN_BEHAVIORS_2}</span>
                <span>{BULL_WOMEN_BEHAVIORS_2}</span>
              </div>
            </div>
          </div>
          <h1 className="glitch-title">= aggression</h1>
          <p className="hero-sub">The hidden landscape of female-on-female conflict.</p>
        </div>
        <div className="scroll-hint">
          <div className="mouse-icon"><div className="wheel"></div></div>
          <span>Expose Reality</span>
        </div>
      </main>

      {/* Conversation Section */}
      <section id="science" className="conversation-section">
        <div className="section-meta">The Science</div>
        <div className="chat-container">
          {SCIENCE_MESSAGES.map((msg, i) => (
            <div key={i} className={`chat-row ${activeMessage >= i ? 'revealed' : ''}`}>
              <div className="bubble">
                <p className="msg-body">{msg.text}</p>
                <span className="msg-meta">{msg.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modern Grid */}
      <section id="educate" className="grid-section">
        <div className="section-meta">Patterns</div>
        <div className="pattern-grid">
          {EDUCATE_GRID.map((item, i) => (
            <div key={i} className="pattern-card">
              <div className="card-top">0{i+1}</div>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
              <div className="glow-edge"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Mobile Input Section */}
      <section id="share" className="confession-section">
        <div className="iphone-frame">
          <div className="iphone-screen">
            <div className="chat-header">
              <span className="dot status"></span>
              Anonymous Confession
            </div>
            <div className="chat-body">
              <div className="bubble received">Break the silence. Speak your truth.</div>
            </div>
            <div className="chat-input-area">
              <textarea placeholder="Type your story..."></textarea>
              <button className="send-btn">
                <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Helpline Footer */}
      <footer id="help" className="modern-footer">
        <div className="footer-top">
          <div className="help-capsule">
            <span className="tag">Need Help?</span>
            <span className="text">US: 1-800-273-8255</span>
          </div>
          <div className="help-capsule">
            <span className="tag">Crisis</span>
            <span className="text">Text HOME to 741741</span>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="legal">&copy; 2025 BULL WOMEN. ETHICAL RADICALISM.</div>
          <div className="f-links">
            <a href="#">MANIFESTO</a>
            <a href="#">RESEARCH</a>
          </div>
        </div>
      </footer>

      {/* Navigation Overlay */}
      <nav className={`modern-nav ${showNav ? 'active' : ''}`}>
        <button className="nav-close" onClick={() => setShowNav(false)}>&times;</button>
        <div className="nav-list">
          <a href="#science" onClick={() => setShowNav(false)}>THE SCIENCE</a>
          <a href="#educate" onClick={() => setShowNav(false)}>THE PATTERNS</a>
          <a href="#share" onClick={() => setShowNav(false)}>SHARE TRUTH</a>
          <a href="#help" onClick={() => setShowNav(false)}>RESOURCES</a>
        </div>
      </nav>
    </div>
  );
}

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
