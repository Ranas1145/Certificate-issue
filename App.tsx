
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Shield, 
  Download, 
  Zap, 
  RefreshCw,
  Monitor,
  Target,
  Crosshair,
  Flame,
  Terminal,
  Activity
} from 'lucide-react';
import { CertificateData, Tiers } from './types';
import { generateEnhancedCitation } from './services/geminiService';
import CertificatePreview from './components/CertificatePreview';
import EditorPanel from './components/EditorPanel';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const App: React.FC = () => {
  const [data, setData] = useState<CertificateData>({
    studentName: 'DEXTER MORGAN',
    candidateId: 'DRG-RT-9921',
    courseName: 'ADVANCED RED TEAM EXPLOITATION',
    companyName: 'OFFSECBD',
    issueDate: new Date().toISOString().split('T')[0],
    instructorName: 'CHIEF COMMANDER',
    instructorTitle: 'HEAD OF OFFENSIVE OPERATIONS',
    achievementLevel: 'Commander',
    citation: 'Has demonstrated unparalleled tactical mastery in orchestrating high-stakes red team engagements, penetrating hardened defenses with the precision of a dragon.',
    certificateId: 'DRG-2025-XPRT',
    verificationHash: 'd41d8cd98f00b204e9800998ecf8427e0a1b2c3d4e5f60718293041526374859',
    logoUrl: 'https://i.ibb.co/C3bJp1T/dragon-logo.png', 
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const certRef = useRef<HTMLDivElement>(null);

  const handleDataChange = async (newData: Partial<CertificateData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  const enhanceCitation = async () => {
    setIsAiLoading(true);
    try {
      const citation = await generateEnhancedCitation(data.courseName, data.studentName);
      setData(prev => ({ ...prev, citation }));
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!certRef.current) return;
    setIsGenerating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      const canvas = await html2canvas(certRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#050505',
        logging: false,
      });
      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [1123, 794]
      });
      pdf.addImage(imgData, 'PNG', 0, 0, 1123, 794);
      pdf.save(`DRAGON_COMMAND_${data.studentName.replace(/\s+/g, '_')}.pdf`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#020202] text-rose-100 selection:bg-rose-500/30">
      <aside className="w-full lg:w-[400px] border-r border-rose-950/30 bg-[#080808] z-20 overflow-y-auto">
        <div className="p-6 sticky top-0 bg-[#080808]/90 backdrop-blur-md border-b border-rose-900/20 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-red-600 to-amber-600 rounded flex items-center justify-center shadow-lg shadow-red-900/20">
              <Flame className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="font-orbitron font-black text-xl tracking-tighter text-white uppercase">DRAGON<span className="text-red-600">SEC</span></h1>
              <p className="text-[9px] uppercase tracking-[0.4em] text-amber-500 font-bold">{data.companyName} Elite Unit</p>
            </div>
          </div>
          <Activity className="w-4 h-4 text-red-600 animate-pulse" />
        </div>

        <div className="px-6 pb-20 space-y-8">
          <section>
            <h2 className="text-[10px] font-orbitron font-bold tracking-widest text-zinc-600 uppercase mb-4 flex items-center gap-2">
              <Terminal className="w-4 h-4" /> NODE_PARAMETERS
            </h2>
            <EditorPanel data={data} onChange={handleDataChange} />
          </section>

          <section className="p-5 rounded border border-red-900/20 bg-red-950/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent pointer-events-none" />
            <h3 className="text-[10px] font-orbitron font-bold text-red-500 uppercase flex items-center gap-2 mb-3">
              <Zap className="w-3.5 h-3.5" /> AI_CITATION_LINK
            </h3>
            <button
              onClick={enhanceCitation}
              disabled={isAiLoading}
              className="w-full py-2.5 bg-red-700 hover:bg-red-600 disabled:bg-zinc-900 text-white rounded font-bold font-orbitron text-[10px] transition-all tracking-widest active:scale-95 shadow-lg shadow-red-900/20"
            >
              {isAiLoading ? 'GENERATING...' : 'ENHANCE CITATION'}
            </button>
          </section>

          <section className="space-y-3">
            <button
              onClick={handleDownload}
              disabled={isGenerating}
              className="w-full py-4 px-6 bg-white hover:bg-zinc-100 text-black rounded font-orbitron font-black text-xs flex items-center justify-center gap-3 transition-all active:translate-y-1"
            >
              {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
              EXPORT_MASTER_PDF
            </button>
          </section>
        </div>
      </aside>

      <main className="flex-1 bg-[#020202] p-4 lg:p-12 overflow-y-auto flex items-center justify-center">
        <div className="w-full max-w-[1123px] relative group">
          <div className="absolute -top-10 left-0 flex items-center gap-4 text-[11px] font-mono text-zinc-700 uppercase">
            <div className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
            SECURE_RENDER_UPLINK
          </div>
          <div className="rounded-sm shadow-[0_0_120px_rgba(220,38,38,0.15)] overflow-hidden border border-red-900/10">
            <CertificatePreview ref={certRef} data={data} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
