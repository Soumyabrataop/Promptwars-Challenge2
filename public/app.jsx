const { useEffect, useMemo, useState, useRef } = React;

const indianStates = [
  { name: "Andaman and Nicobar Islands", active: false },
  { name: "Andhra Pradesh", active: false },
  { name: "Arunachal Pradesh", active: false },
  { name: "Assam", active: false },
  { name: "Bihar", active: true },
  { name: "Chandigarh", active: false },
  { name: "Chhattisgarh", active: false },
  { name: "Dadra and Nagar Haveli", active: false },
  { name: "Daman and Diu", active: false },
  { name: "Delhi", active: true },
  { name: "Goa", active: false },
  { name: "Gujarat", active: false },
  { name: "Haryana", active: false },
  { name: "Himachal Pradesh", active: false },
  { name: "Jammu and Kashmir", active: false },
  { name: "Jharkhand", active: true },
  { name: "Karnataka", active: false },
  { name: "Kerala", active: false },
  { name: "Lakshadweep", active: false },
  { name: "Madhya Pradesh", active: false },
  { name: "Maharashtra", active: true },
  { name: "Manipur", active: false },
  { name: "Meghalaya", active: false },
  { name: "Mizoram", active: false },
  { name: "Nagaland", active: false },
  { name: "Odisha", active: false },
  { name: "Puducherry", active: false },
  { name: "Punjab", active: false },
  { name: "Rajasthan", active: false },
  { name: "Sikkim", active: false },
  { name: "Tamil Nadu", active: true },
  { name: "Telangana", active: false },
  { name: "Tripura", active: false },
  { name: "Uttar Pradesh", active: false },
  { name: "Uttarakhand", active: false },
  { name: "West Bengal", active: true }
];

const fallbackOptions = [
  { id: 'location', label: 'Find my voting location', shortLabel: 'Location', description: 'Polling place, early voting site, and drop-off routes.' },
  { id: 'registration', label: 'Register or check my status', shortLabel: 'Registration', description: 'Status checks, address updates, and deadline planning.' },
  { id: 'firstTime', label: 'I am voting for the first time', shortLabel: 'First vote', description: 'Documents, sample ballots, and what the day feels like.' },
  { id: 'method', label: 'Compare voting methods', shortLabel: 'Method', description: 'Mail, absentee, early in-person, or election day.' },
];

const starterResponse = {
  branch: 'fallback',
  confidence: 'high',
  title: 'System Ready',
  kicker: 'Start here',
  summary: 'Choose a protocol and receive exact logistical parameters for your upcoming election.',
  explanation: 'This instrument is engineered to eliminate noise. Input your state and query to receive pure, actionable timelines and checklists without the usual visual clutter.',
  urgency: 'Awaiting input',
  heroStat: '04',
  heroLabel: 'Active Protocols',
  timeline: [
    { phase: 'Phase 01', title: 'Define the parameter', detail: 'Select an active protocol below or input a custom query.' },
  ],
  checklist: [
    { title: 'Establish location', detail: 'Enter your state or county for localized parameters.' },
    { title: 'Execute query', detail: 'Initialize the request to receive your guidance output.' },
  ],
  warnings: ['System parameters may deviate based on final local jurisdiction rulings.'],
  nextSteps: ['Initialize a protocol.'],
  resources: [{ title: 'Official Source', description: 'Local election authority.' }],
  suggestedPrompts: ['Where do I vote?', 'How do I register to vote?'],
  followUp: 'Ready for next input.',
  options: fallbackOptions,
};

function App() {
  const [options, setOptions] = useState(fallbackOptions);
  const [activeResponse, setActiveResponse] = useState(starterResponse);
  const [question, setQuestion] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [chatMessages, setChatMessages] = useState([{role: 'model', text: 'Hey I am Gemma, designed to simplify the election process for u.'}]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  const heroRef = useRef(null);

  useEffect(() => {
    fetch('/api/branches')
      .then(res => res.json())
      .then(data => {
        if (data.options?.length) {
          setOptions(data.options);
          setActiveResponse(c => ({ ...c, options: data.options }));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!window.gsap) return;
    const ctx = window.gsap.context(() => {
      window.gsap.to('.hero-anim', {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2
      });
      
      window.gsap.to('.nav-pill', {
        scrollTrigger: {
          trigger: '#workspace',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        backgroundColor: 'rgba(232, 228, 221, 0.85)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(17, 17, 17, 0.1)',
        color: '#111'
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  async function executeProtocol({ message, topic }) {
    const userText = message || topic;
    if (!userText && !location.trim()) return;

    setIsModalOpen(true);
    setLoading(true);

    try {
      const response = await fetch('/api/guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topic || '', message: message || '', location: location.trim() }),
      });
      const data = await response.json();
      setActiveResponse(data);
    } catch (e) {
      setActiveResponse({
        ...starterResponse,
        title: 'Connection Error',
        explanation: 'Failed to retrieve telemetry. Verify system connection.',
        confidence: 'low'
      });
    } finally {
      setLoading(false);
      setQuestion('');
    }
  }

  function handleExecute(e) {
    e.preventDefault();
    executeProtocol({ message: question.trim(), topic: '' });
  }

  function scrollToWorkspace() {
    document.getElementById('workspace').scrollIntoView({ behavior: 'smooth' });
  }

  async function handleChatSubmit(e) {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const userMessage = chatInput.trim();
    setChatInput('');
    
    // Prepare history for API (skipping the first hardcoded model greeting to maintain user-first sequence)
    const apiMessages = chatMessages.slice(1).map(msg => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.text
    }));
    apiMessages.push({ role: 'user', content: userMessage });

    setChatMessages(prev => [...prev, {role: 'user', text: userMessage}]);
    setChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages
        })
      });
      const data = await response.json();
      const textResponse = data.response || "No response received from telemetry.";
      
      // Parse out thinking block if present
      let thought = null;
      let finalResponse = textResponse;
      
      const thinkStart = textResponse.indexOf('<think>');
      const thinkEnd = textResponse.indexOf('</think>');
      
      if (thinkStart !== -1 && thinkEnd !== -1) {
        thought = textResponse.substring(thinkStart + 7, thinkEnd).trim();
        finalResponse = textResponse.substring(0, thinkStart) + textResponse.substring(thinkEnd + 8);
        finalResponse = finalResponse.trim();
      } else if (textResponse.includes('*   User said:')) {
        // Fallback for when the model outputs thinking without tags
        const lastParaIndex = textResponse.lastIndexOf('*   "');
        if (lastParaIndex !== -1) {
            thought = textResponse.substring(0, lastParaIndex).trim();
            finalResponse = textResponse.substring(lastParaIndex).trim();
            // Clean up the quotation marks if it starts with one
            if (finalResponse.startsWith('*   "')) {
                finalResponse = finalResponse.substring(5);
            }
            if (finalResponse.endsWith('"')) {
                finalResponse = finalResponse.substring(0, finalResponse.length - 1);
            }
        }
      }
      
      setChatMessages(prev => [...prev, {role: 'assistant', text: finalResponse, thought: thought}]);
    } catch (err) {
      setChatMessages(prev => [...prev, {role: 'assistant', text: 'Error connecting to Intelligence Core.'}]);
    } finally {
      setChatLoading(false);
    }
  }

  function handleFileUpload(e) {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setChatMessages(prev => [...prev, {role: 'user', text: `[Uploaded File: ${file.name}]`}]);
      setTimeout(() => {
        setChatMessages(prev => [...prev, {role: 'model', text: `I have received the document "${file.name}". How would you like me to analyze it?`}]);
      }, 600);
    }
  }

  return (
    <div ref={heroRef} className="relative w-full">
      {/* Floating Island Nav */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 nav-pill text-white border border-transparent rounded-full px-8 py-4 flex items-center gap-8 transition-colors duration-500">
        <span className="font-sans font-bold tracking-tight text-lg">BallotLane</span>
        <div className="hidden md:flex gap-6 font-mono text-xs uppercase tracking-widest">
          <a href="#workspace" className="hover:text-signal transition-colors">Protocols</a>
          <a href="#philosophy" className="hover:text-signal transition-colors">Philosophy</a>
        </div>
        <button onClick={scrollToWorkspace} className="magnetic-btn bg-signal text-white px-5 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest">Access</button>
      </nav>

      {/* Cinematic Hero */}
      <section className="relative h-[100dvh] flex items-end p-6 md:p-16 overflow-hidden bg-ink">
        <div className="absolute inset-0 z-0">
          <img src="/election.webp" alt="Election Background" className="w-full h-full object-cover opacity-30 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-6 pb-8">
          <h1 className="text-paper flex flex-col uppercase tracking-tighter">
             <span className="hero-anim opacity-0 translate-y-10 font-sans font-bold text-4xl md:text-6xl tracking-tight">Navigate the</span>
             <span className="hero-anim opacity-0 translate-y-10 font-serif italic text-7xl md:text-[9rem] text-signal normal-case tracking-normal leading-none mt-2">Election.</span>
          </h1>
          <div className="hero-anim opacity-0 translate-y-10 mt-6 flex gap-4">
             <button onClick={scrollToWorkspace} className="magnetic-btn bg-signal text-white px-8 py-5 rounded-full font-mono uppercase tracking-widest text-xs">Initiate Protocol</button>
          </div>
        </div>
      </section>

      {/* The Manifesto / Philosophy */}
      <section id="philosophy" className="w-full bg-ink text-paper py-32 px-6 md:px-16 relative overflow-hidden">
         <div className="max-w-6xl mx-auto relative z-10">
            <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mb-12">01 // The Manifesto</p>
            <h2 className="font-sans text-2xl md:text-4xl text-paper/70 tracking-tight mb-8">Most election tools focus on: <span className="text-paper">endless reading and dead links.</span></h2>
            <h2 className="font-serif italic text-4xl md:text-7xl leading-tight">We focus on: <span className="text-signal">pure logistical execution.</span></h2>
         </div>
      </section>

      {/* Core Workspace / Control Interface */}
      <section id="workspace" className="min-h-screen py-24 px-6 md:px-16 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Column: Inputs & Protocols */}
        <div className="lg:col-span-5 flex flex-col gap-16">
          
          <div className="space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink/40 border-b border-ink/10 pb-4">02 // Input Parameters</h2>
            <form onSubmit={handleExecute} className="space-y-4 pt-2">
               <select 
                 className="w-full bg-paper border border-ink/10 rounded-[1.5rem] px-6 py-5 font-mono text-sm focus:border-signal focus:ring-1 focus:ring-signal outline-none transition-all appearance-none cursor-pointer" 
                 value={location}
                 onChange={e => setLocation(e.target.value)}
               >
                 <option value="" disabled>Select State (India)</option>
                 {indianStates.map(state => (
                   <option key={state.name} value={state.name} disabled={!state.active}>
                     {state.name} {!state.active ? '(Inactive)' : '(Active)'}
                   </option>
                 ))}
               </select>
               <input 
                 className="w-full bg-paper border border-ink/10 rounded-[1.5rem] px-6 py-5 font-mono text-sm focus:border-signal focus:ring-1 focus:ring-signal outline-none transition-all" 
                 placeholder="Enter direct query..." 
                 value={question}
                 onChange={e => setQuestion(e.target.value)}
               />
               <button type="submit" disabled={loading} className="magnetic-btn w-full bg-ink text-paper px-6 py-5 rounded-[1.5rem] font-mono uppercase text-xs tracking-widest">
                 {loading ? 'Processing...' : 'Execute Query'}
               </button>
            </form>
          </div>

          <div className="space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink/40 border-b border-ink/10 pb-4">03 // Preset Protocols</h2>
            <div className="grid grid-cols-1 gap-4 pt-2">
              {options.map(o => (
                 <button 
                   key={o.id}
                   onClick={() => executeProtocol({ topic: o.id, message: o.label })}
                   className="magnetic-btn text-left group relative overflow-hidden bg-white border border-ink/5 rounded-[2rem] p-8 shadow-sm hover:shadow-xl hover:border-signal/30"
                 >
                   <span className="font-mono text-xs text-signal mb-3 block uppercase tracking-widest">[{o.shortLabel}]</span>
                   <strong className="font-sans text-xl block tracking-tight">{o.label}</strong>
                   <p className="font-sans text-ink/60 mt-2 text-sm">{o.description}</p>
                 </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: AI Assistant */}
        <div className="lg:col-span-7 flex flex-col h-[750px]">
           <h2 className="font-mono text-xs uppercase tracking-widest text-ink/40 border-b border-ink/10 pb-4 mb-6">04 // Intelligent Assistant</h2>
           
           <div className="output-panel bg-white border border-ink/5 rounded-[2.5rem] shadow-[0_30px_60px_-20px_rgba(17,17,17,0.1)] relative overflow-hidden flex flex-col flex-1">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-signal to-transparent"></div>
              
              {/* Chat History */}
              <div className="p-8 md:p-10 flex-1 overflow-y-auto space-y-6 flex flex-col">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    {msg.thought && (
                      <div className="mb-2 w-full max-w-[85%] bg-ink/5 border border-ink/10 rounded-2xl p-4 text-xs font-mono text-ink/60 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-signal/50"></div>
                        <div className="flex items-center gap-2 mb-2 font-bold uppercase tracking-widest text-[10px]">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
                            Internal Process
                        </div>
                        <div className="whitespace-pre-wrap max-h-32 overflow-y-auto" dangerouslySetInnerHTML={{ __html: window.marked ? window.marked.parse(msg.thought) : msg.thought }}></div>
                      </div>
                    )}
                    <div className={`px-6 py-4 rounded-3xl max-w-[85%] ${msg.role === 'user' ? 'bg-ink text-paper rounded-br-sm' : 'bg-paper/30 text-ink border border-ink/5 rounded-bl-sm'}`}>
                      {msg.role === 'user' ? (
                        <p className="font-sans text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      ) : (
                        <div className="prose prose-sm md:prose-base prose-ink max-w-none prose-p:leading-relaxed prose-a:text-signal prose-strong:font-bold" dangerouslySetInnerHTML={{ __html: window.marked ? window.marked.parse(msg.text) : msg.text }}></div>
                      )}
                    </div>
                    <span className="font-mono text-[10px] text-ink/30 uppercase mt-2">{msg.role === 'user' ? 'User' : 'Assistant'}</span>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex items-center gap-2 text-ink/40 p-4">
                    <span className="w-2 h-2 rounded-full bg-signal animate-pulse"></span>
                    <span className="font-mono text-xs uppercase tracking-widest">Processing...</span>
                  </div>
                )}
              </div>
              
              {/* Chat Input Area */}
              <div className="p-4 md:p-6 bg-paper/20 border-t border-ink/5">
                <form onSubmit={handleChatSubmit} className="flex gap-4 items-center relative">
                   <input 
                     className="w-full bg-paper border border-ink/10 rounded-[1.5rem] px-6 py-5 font-mono text-sm focus:border-signal focus:ring-1 focus:ring-signal outline-none transition-all" 
                     placeholder="Enter direct query..." 
                     value={chatInput}
                     onChange={e => setChatInput(e.target.value)}
                   />
                   <button type="submit" disabled={chatLoading} className="magnetic-btn bg-signal text-white px-8 py-5 rounded-[1.5rem] font-mono uppercase text-xs tracking-widest">
                     Send
                   </button>
                </form>
              </div>
           </div>
        </div>
      </section>

      {/* Output Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-bgbase w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] border border-ink/10 shadow-2xl flex flex-col animate-[fadeIn_0.3s_ease-out]">
            <div className="p-8 md:p-14 flex-1">
               {loading ? (
                  <div className="flex flex-col items-center justify-center h-64 space-y-6 opacity-80 animate-pulse">
                     <span className="w-4 h-4 rounded-full bg-signal animate-ping"></span>
                     <p className="font-mono text-xs uppercase tracking-widest text-ink/60">Retrieving Telemetry...</p>
                  </div>
               ) : (
                  <div>
                    <div className="flex justify-between items-center mb-8">
                       <p className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-signal">Query Results</p>
                       <div className="bg-signal/10 text-signal px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-widest flex items-center gap-2">
                          Confidence: {activeResponse.confidence}
                       </div>
                    </div>

                    <h3 className="font-serif italic text-4xl md:text-5xl mb-6 text-ink leading-tight">{activeResponse.title}</h3>
                    <p className="font-sans text-lg md:text-xl text-ink/80 leading-relaxed mb-10 border-l-4 border-signal pl-6">{activeResponse.explanation}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-widest text-ink/40 mb-6">Execution Timeline</h4>
                        <div className="space-y-6 border-l border-ink/10 ml-2 pl-6">
                          {activeResponse.timeline.map((t, i) => (
                            <div key={i} className="relative">
                              <span className="absolute -left-[31px] top-1 w-2 h-2 rounded-full bg-signal ring-4 ring-bgbase"></span>
                              <strong className="font-sans block text-lg tracking-tight">{t.title || t}</strong>
                              {t.detail && <p className="font-sans text-ink/60 mt-1">{t.detail}</p>}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-10">
                        <div>
                          <h4 className="font-mono text-xs uppercase tracking-widest text-ink/40 mb-6">Verification Checklist</h4>
                          <ul className="space-y-4">
                            {activeResponse.checklist.map((c, i) => (
                              <li key={i} className="flex gap-4 items-start">
                                <span className="font-mono text-signal mt-1">✓</span>
                                <div>
                                  <strong className="font-sans block text-sm">{c.title || c}</strong>
                                  {c.detail && <p className="font-sans text-ink/50 text-sm mt-1">{c.detail}</p>}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {activeResponse.warnings?.length > 0 && (
                          <div>
                            <h4 className="font-mono text-xs uppercase tracking-widest text-ink/40 mb-6">System Warnings</h4>
                            <ul className="space-y-3">
                              {activeResponse.warnings.map((w, i) => (
                                <li key={i} className="bg-signal/5 border border-signal/10 rounded-xl p-4 flex gap-3 items-start">
                                  <span className="font-mono text-signal mt-0.5">!</span>
                                  <span className="font-sans text-sm text-ink/80">{w}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
               )}
            </div>
            
            {!loading && (
              <div className="bg-white/60 backdrop-blur-md border-t border-ink/5 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between sticky bottom-0 gap-4">
                 <button onClick={() => setIsModalOpen(false)} className="magnetic-btn w-full md:w-auto px-8 py-4 rounded-full font-mono text-xs uppercase tracking-widest border border-ink/20 hover:bg-ink/5 text-ink">Back</button>
                 <button onClick={() => setIsModalOpen(false)} className="magnetic-btn w-full md:w-auto bg-signal text-white px-10 py-4 rounded-full font-mono text-xs uppercase tracking-widest shadow-lg shadow-signal/20">Next! I Understand</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-ink text-paper rounded-t-[4rem] pt-24 pb-12 px-6 md:px-16 mt-20">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-paper/10 pb-16">
            <div>
               <span className="font-sans font-bold tracking-tight text-2xl block mb-2">BallotLane</span>
               <p className="font-mono text-xs text-paper/50 uppercase tracking-widest">Precision Election Logistics.</p>
            </div>
            <div className="flex items-end md:justify-end">
               <div className="flex items-center gap-3 bg-paper/5 rounded-full px-4 py-2 border border-paper/10">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-paper/70">System Operational</span>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
