import React, {useEffect, useState, useRef} from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ZoelAgro Demo App (single-file React component)
// - Uses Tailwind CSS for styling (assumes Tailwind is available)
// - Uses framer-motion for smooth transitions/animations
// - Portrait phone mockup centered on the page
// - Timed sequence (auto-play) simulates the 3-5 minute demo flow
// - Place an optional audio file at /public/voiceover.mp3 to play along
// - To export a video: open in browser and record the viewport, or use headless Chrome + ffmpeg

export default function ZoelAgroDemo() {
  // sequence stages roughly matching storyboard
  const stages = [
    {id: 'splash', duration: 12},       // 0:00 - 0:12 (shortened for demo; adjust durations)
    {id: 'dashboard', duration: 30},    // Farmer Dashboard
    {id: 'fertcalc', duration: 30},     // Fertilizer calculator
    {id: 'marketplace', duration: 40},  // Marketplace
    {id: 'chat', duration: 30},         // Consultation chat box
    {id: 'trader', duration: 30},       // Trader dashboard
    {id: 'ecosystem', duration: 30},    // Ecosystem infographic
    {id: 'closing', duration: 10},      // Closing
  ];

  const [index, setIndex] = useState(0);
  const stageTimer = useRef(null);
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // autoplay audio if present
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.12; // soft background
      // try auto-play; may require user gesture in some browsers
      const playAttempt = audio.play();
      if (playAttempt !== undefined) {
        playAttempt.then(()=> setIsPlaying(true)).catch(()=> setIsPlaying(false));
      }
    }

    // sequence timer
    startStageTimer();
    return () => {
      if (stageTimer.current) clearTimeout(stageTimer.current);
      if (audio) audio.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function startStageTimer(){
    const dur = stages[index].duration * 1000;
    stageTimer.current = setTimeout(()=>{
      const next = index + 1;
      if (next < stages.length) {
        setIndex(next);
        startStageTimer();
      } else {
        // stop at final stage
      }
    }, dur);
  }

  // helper to jump to a specific stage (for manual preview)
  function goToStage(i){
    if (stageTimer.current) clearTimeout(stageTimer.current);
    setIndex(i);
    startStageTimer();
  }

  // Simple recreated ZoelAgro logo as inline SVG
  const LogoSVG = () => (
    <svg width="120" height="80" viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="14" fill="#fff" />
      <g transform="translate(18,18)">
        <circle cx="40" cy="40" r="36" fill="#2E7D32" />
        <path d="M30 48 C38 36, 60 36, 68 48 C60 44, 38 44, 30 48 Z" fill="#F9A825" opacity="0.95" />
        <text x="92" y="54" fontFamily="Inter, Arial" fontWeight="700" fontSize="28" fill="#2E7D32">ZoelAgro</text>
        <text x="92" y="78" fontFamily="Inter, Arial" fontWeight="500" fontSize="12" fill="#6D4C41">Advancing Sustainable Agriculture</text>
      </g>
    </svg>
  );

  // phone mockup container
  const PhoneFrame = ({children}) => (
    <div className="w-[360px] h-[780px] bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
      {/* notch area */}
      <div className="w-full h-full bg-white relative">
        {children}
      </div>
    </div>
  );

  // Individual screen components
  const Splash = ()=> (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] p-6">
      <div className="flex flex-col items-center text-center text-white">
        <div className="mb-6">
          <LogoSVG />
        </div>
        <h1 className="text-2xl font-semibold">Welcome to ZoelAgro App</h1>
        <p className="mt-2 text-sm opacity-90">Advancing Sustainable Agriculture</p>
      </div>
    </div>
  );

  const FarmerDashboard = ()=> (
    <div className="w-full h-full bg-white p-5 flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#2E7D32] flex items-center justify-center text-white font-bold">Z</div>
          <div>
            <div className="text-sm font-semibold">Farm: "Olumide's Maize"</div>
            <div className="text-xs text-gray-500">Kaduna • 2.4 ha</div>
          </div>
        </div>
        <div className="text-xs text-gray-500">28°C • Partly Cloudy</div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4">
        <div className="rounded-lg p-4 shadow-sm bg-gradient-to-r from-white to-[#f6fff6] border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-500">Soil Erodibility Index</div>
              <div className="text-2xl font-bold text-[#2E7D32]">4.2 <span className="text-sm text-gray-500">(Moderate)</span></div>
            </div>
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-md">
              <svg width="56" height="56" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" stroke="#E0E7EE" strokeWidth="12" fill="none" /><circle cx="50" cy="50" r="44" stroke="#2E7D32" strokeWidth="12" strokeDasharray="260" strokeDashoffset="155" fill="none" transform="rotate(-90 50 50)" /></svg>
            </div>
          </div>
        </div>

        <div className="rounded-lg p-4 shadow-sm bg-white border border-gray-100">
          <div className="text-xs text-gray-500">Recommended Crops</div>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-md bg-[#FFF8E1] flex items-center justify-center">🌽</div>
              <div className="text-xs mt-1">Maize</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-md bg-[#E8F5E9] flex items-center justify-center">🌾</div>
              <div className="text-xs mt-1">Rice</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-md bg-[#FFF3E0] flex items-center justify-center">🌱</div>
              <div className="text-xs mt-1">Soybean</div>
            </div>
          </div>
        </div>

        <div className="rounded-lg p-4 shadow-sm bg-white border border-gray-100">
          <div className="text-xs text-gray-500">Fertilizer Recommendation</div>
          <div className="mt-2 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">NPK 15-15-15</div>
              <div className="text-xs text-gray-500">200 kg / ha • Split application</div>
            </div>
            <button className="bg-[#F9A825] text-white px-3 py-2 rounded-md text-sm">Apply</button>
          </div>
        </div>
      </div>
    </div>
  );

  const Marketplace = ()=> (
    <div className="w-full h-full bg-white p-4 flex flex-col">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">Marketplace</div>
        <div className="text-sm text-gray-500">Nearby: 12 sellers</div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="col-span-2 rounded-md p-3 bg-[#F1F8F3] border border-green-50">
          <div className="text-xs text-gray-600">Categories</div>
          <div className="mt-2 flex gap-2">
            <div className="px-3 py-2 rounded-md bg-white shadow-sm text-sm">Seeds</div>
            <div className="px-3 py-2 rounded-md bg-white shadow-sm text-sm">Fertilizers</div>
            <div className="px-3 py-2 rounded-md bg-white shadow-sm text-sm">Agrochemicals</div>
            <div className="px-3 py-2 rounded-md bg-white shadow-sm text-sm">Tools</div>
          </div>
        </div>

        <div className="rounded-lg p-3 bg-white shadow-sm border border-gray-100">
          <div className="text-sm font-semibold">Maize Seeds — 50kg</div>
          <div className="text-xs text-gray-500">Seller: Trader A</div>
          <div className="mt-2 flex items-center justify-between">
            <div className="text-lg font-bold">₦20,000</div>
            <button className="bg-[#2E7D32] text-white px-3 py-2 rounded-md text-sm">Buy Now</button>
          </div>
        </div>

        <div className="rounded-lg p-3 bg-white shadow-sm border border-gray-100">
          <div className="text-sm font-semibold">NPK 15-15-15 — 50kg</div>
          <div className="text-xs text-gray-500">Seller: Trader B</div>
          <div className="mt-2 flex items-center justify-between">
            <div className="text-lg font-bold">₦18,500</div>
            <button className="bg-[#2E7D32] text-white px-3 py-2 rounded-md text-sm">Buy Now</button>
          </div>
        </div>

      </div>
    </div>
  );

  const ConsultationChat = ()=> (
    <div className="w-full h-full bg-white p-4 flex flex-col">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">Consultation Chat</div>
        <div className="text-sm text-gray-500">Online</div>
      </div>

      <div className="mt-4 flex-1 overflow-auto">
        <div className="mb-3">
          <div className="text-xs text-gray-500">You: My maize leaves are yellowing. What do I do?</div>
        </div>
        <div className="mb-3">
          <div className="inline-block bg-[#F1F8F3] p-3 rounded-md">Agronomist: Check soil nitrogen, test pH, and consider top-dressing with NPK 15-15-15 at 50% of recommended dose.</div>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <input className="flex-1 border border-gray-200 p-2 rounded-md" placeholder="Type your question..." />
        <button className="bg-[#2E7D32] text-white px-4 py-2 rounded-md">Send</button>
      </div>
    </div>
  );

  const TraderDashboard = ()=> (
    <div className="w-full h-full bg-white p-4 flex flex-col">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">Trader Dashboard</div>
        <div className="text-sm text-gray-500">Balance: ₦120,000</div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3">
        <div className="rounded-lg p-3 bg-white shadow-sm border">
          <div className="text-xs text-gray-500">Active Listings</div>
          <div className="mt-2 flex items-center justify-between">
            <div className="text-sm">NPK 15-15-15 — 50kg</div>
            <div className="text-sm font-semibold">₦18,500</div>
          </div>
        </div>

        <div className="rounded-lg p-3 bg-white shadow-sm border">
          <div className="text-xs text-gray-500">Orders Pending</div>
          <div className="mt-2 text-sm">Order #1132 — Maize Seeds — Buyer: Olumide</div>
        </div>
      </div>
    </div>
  );

  const Ecosystem = ()=> (
    <div className="w-full h-full bg-white p-6 flex flex-col items-center justify-center">
      <div className="text-center">
        <div className="text-2xl font-semibold text-[#2E7D32]">ZoelAgro Ecosystem</div>
        <p className="mt-2 text-sm text-gray-600">Connecting Farmers, Traders & Experts</p>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 items-center">
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-[#FFF8E1] flex items-center justify-center">👨‍🌾</div>
          <div className="mt-2 text-sm">Farmers</div>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-[#E8F5E9] flex items-center justify-center">🛒</div>
          <div className="mt-2 text-sm">Traders</div>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-[#FFF3E0] flex items-center justify-center">🧑‍🔬</div>
          <div className="mt-2 text-sm">Experts</div>
        </div>
      </div>
    </div>
  );

  const Closing = ()=> (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] p-6">
      <div className="flex flex-col items-center text-center text-white">
        <div className="mb-4"><LogoSVG /></div>
        <h2 className="text-2xl font-semibold">ZoelAgro App</h2>
        <p className="mt-2">Empowering Farmers, Connecting Traders</p>
      </div>
    </div>
  );

  // map stage id to component
  const stageToComponent = {
    splash: <Splash />,
    dashboard: <FarmerDashboard />,
    fertcalc: <div className="w-full h-full flex items-center justify-center bg-white p-6"><div className="w-full rounded-lg p-4 shadow-sm border border-gray-100"><div className="text-lg font-semibold">Fertilizer Calculator</div><div className="mt-3 text-sm text-gray-600">Input: Maize • Area: 1.2 ha</div><div className="mt-4 text-2xl font-bold">Recommendation: NPK 15-15-15 — 240 kg total (200 kg/ha)</div></div></div>,
    marketplace: <Marketplace />,
    chat: <ConsultationChat />,
    trader: <TraderDashboard />,
    ecosystem: <Ecosystem />,
    closing: <Closing />,
  };

  const currentStage = stages[index].id;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="mb-4 text-sm text-gray-600">ZoelAgro — Demo Prototype (auto-play). Controls below.</div>

      <div className="relative">
        <PhoneFrame>
          <AnimatePresence exitBeforeEnter>
            <motion.div key={currentStage} initial={{opacity:0, y:20}} animate={{opacity:1,y:0}} exit={{opacity:0, y:-20}} transition={{duration:0.6}} className="w-full h-full">
              {stageToComponent[currentStage]}
            </motion.div>
          </AnimatePresence>
        </PhoneFrame>

        {/* small corner caption showing stage name */}
        <div className="absolute right-0 -bottom-10 flex gap-2">
          {stages.map((s, i)=> (
            <button key={s.id} onClick={()=>goToStage(i)} className={`px-2 py-1 text-xs rounded ${i===index? 'bg-[#2E7D32] text-white': 'bg-white border border-gray-200 text-gray-600'}`}>
              {s.id}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-3 items-center">
        <button onClick={()=>{ if(audioRef.current){ audioRef.current.play(); setIsPlaying(true); } }} className="px-4 py-2 rounded bg-[#2E7D32] text-white">Play Audio</button>
        <button onClick={()=>{ if(audioRef.current){ audioRef.current.pause(); setIsPlaying(false); } }} className="px-4 py-2 rounded bg-white border">Pause Audio</button>
        <div className="text-sm text-gray-600">Tip: Record this viewport with your screen recorder to export MP4.</div>
      </div>

      {/* optional background voiceover - user can place voiceover.mp3 in public folder */}
      <audio ref={audioRef} src="/voiceover.mp3" loop={false} />

      <div className="mt-8 text-xs text-gray-500 max-w-xl text-center">Notes: This prototype is built with React + Framer Motion and Tailwind CSS. To export a final MP4 with audio, open this page in Chrome and use a high-quality screen recorder (or use headless rendering tools). The durations of sections can be adjusted in the stages array at the top of the component.</div>
    </div>
  );
}
