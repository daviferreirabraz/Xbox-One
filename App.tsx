
import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, 
  Cpu, 
  Layers, 
  ShieldAlert, 
  Code2, 
  Play, 
  ChevronRight, 
  MessageSquare,
  Zap,
  Box,
  MonitorCheck
} from 'lucide-react';
import { RoadmapPhase, RoadmapItem, ChatMessage } from './types';
import { askAdvisor } from './geminiService';

const roadmapData: RoadmapItem[] = [
  {
    id: '1',
    phase: RoadmapPhase.RESEARCH,
    title: "Análise da Arquitetura Hyper-V",
    description: "Mapeamento das 3 VMs (Host, System, Game) e suas interações via Hypercalls.",
    details: [
      "Inspecionar a VMBus (Virtual Machine Bus) do Xbox One.",
      "Identificar o formato dos arquivos XVD/XVC e particionamento.",
      "Documentar o protocolo de comunicação entre Guest OS e Host OS."
    ]
  },
  {
    id: '2',
    phase: RoadmapPhase.CORE_INIT,
    title: "Virtualização de Baixo Nível",
    description: "Implementação do núcleo de CPU usando hardware-assisted virtualization.",
    details: [
      "Integração com Windows Hypervisor Platform (WHPX) ou KVM.",
      "Tradução de Syscalls do Xbox para chamadas nativas do host.",
      "Mapeamento de memória física (MMU) e tratamento de EPT (Extended Page Tables)."
    ]
  },
  {
    id: '3',
    phase: RoadmapPhase.GPU_PIPELINE,
    title: "Emulação de GPU AMD GCN",
    description: "Tradução dos command buffers e shaders GCN para Vulkan ou DX12.",
    details: [
      "Interpretação do MicroEngine (ME) e Prefetcher (PFP).",
      "Tradução de Shaders (SPIR-V) respeitando a ISA da arquitetura Jaguar.",
      "Mapeamento de Texture Descriptors e Render Targets customizados."
    ]
  },
  {
    id: '4',
    phase: RoadmapPhase.SYSTEM_STUBBING,
    title: "Kernel e HLE (High-Level Emulation)",
    description: "Recriação das APIs do sistema e bibliotecas dinâmicas (DLLs).",
    details: [
      "Stubbing das funções do XDK (Xbox Development Kit).",
      "Implementação de serviços de rede (Live) simulados.",
      "Gerenciamento de recursos de áudio e entrada (XInput Evolution)."
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'roadmap' | 'architecture' | 'techstack'>('roadmap');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Olá, sou o seu Advisor Técnico de Emulação. Como posso ajudar no roadmap do X-Horizon hoje?", timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const response = await askAdvisor(input);
    const assistantMsg: ChatMessage = { role: 'assistant', content: response, timestamp: new Date() };
    setMessages(prev => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-hidden bg-[#0a0a0a]">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 border-r border-white/10 p-6 flex flex-col gap-8 bg-[#0f0f0f]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Cpu className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">X-Horizon</h1>
        </div>

        <nav className="flex flex-col gap-2">
          <NavButton 
            active={activeTab === 'roadmap'} 
            onClick={() => setActiveTab('roadmap')}
            icon={<Layers size={18} />}
            label="Roadmap Técnico"
          />
          <NavButton 
            active={activeTab === 'architecture'} 
            onClick={() => setActiveTab('architecture')}
            icon={<MonitorCheck size={18} />}
            label="Arquitetura"
          />
          <NavButton 
            active={activeTab === 'techstack'} 
            onClick={() => setActiveTab('techstack')}
            icon={<Code2 size={18} />}
            label="Tech Stack"
          />
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10">
          <div className="bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="text-emerald-500" size={16} />
              <span className="text-xs font-semibold uppercase text-emerald-500">Status do Core</span>
            </div>
            <p className="text-[10px] text-zinc-400">VM Virtualization Engine: <span className="text-emerald-400">Ready</span></p>
            <p className="text-[10px] text-zinc-400">GPU Translator: <span className="text-amber-400">In Design</span></p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <header className="mb-10">
          <h2 className="text-3xl font-bold mb-2">
            {activeTab === 'roadmap' && "Roadmap de Desenvolvimento"}
            {activeTab === 'architecture' && "Análise de Arquitetura Sistêmica"}
            {activeTab === 'techstack' && "Pilha Tecnológica Recomendada"}
          </h2>
          <p className="text-zinc-400 max-w-2xl">
            {activeTab === 'roadmap' && "Fases sequenciais para a construção de um emulador de Xbox One com foco em performance bruta e precisão de baixo nível."}
            {activeTab === 'architecture' && "Compreender o ecossistema de 3 sistemas operacionais rodando simultaneamente sob o controle de um Hyper-V customizado."}
            {activeTab === 'techstack' && "Ferramentas e linguagens fundamentais para lidar com baixa latência e orquestração de hardware."}
          </p>
        </header>

        {activeTab === 'roadmap' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roadmapData.map((item, idx) => (
              <div key={item.id} className="card-bg p-6 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="text-6xl font-bold italic">0{idx + 1}</span>
                </div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-emerald-500/50 transition-colors">
                    <Box className="text-emerald-500" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-zinc-400">{item.description}</p>
                  </div>
                </div>
                <ul className="space-y-3 mt-6">
                  {item.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-3 text-xs text-zinc-300">
                      <ChevronRight size={14} className="text-emerald-500" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="space-y-10">
            <section className="card-bg p-8 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <Layers className="text-blue-400" size={24} />
                <h3 className="text-xl font-bold">O Paradigma das 3 VMs</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ArchitectureNode 
                  title="Host OS" 
                  color="bg-slate-700" 
                  desc="Kernel base que gerencia o Hyper-V e os drivers de hardware."
                />
                <ArchitectureNode 
                  title="System OS" 
                  color="bg-emerald-700" 
                  desc="O 'SRA' (Shared Resource Area) que roda a Dashboard e Apps."
                />
                <ArchitectureNode 
                  title="Game OS" 
                  color="bg-blue-700" 
                  desc="O 'ERA' (Exclusive Resource Area) otimizado para jogos."
                />
              </div>
              <div className="mt-8 p-6 bg-white/5 rounded-xl text-sm leading-relaxed text-zinc-300">
                <p className="mb-4">O maior desafio técnico é o <strong>Hypercall Translation</strong>. O emulador não deve tentar rodar o Hyper-V do Xbox; ele deve <em>atuar</em> como o Hyper-V para os dois Guest OSs. Isso requer interceptar as chamadas feitas através da instrução <code className="bg-black/50 px-2 py-0.5 rounded text-emerald-400">VMCALL</code> no x86.</p>
                <p>O uso de tecnologias de virtualização nativas (VT-x/AMD-V) é obrigatório. Sem elas, a tradução binária de instruções x86-64 em Ring 0 seria proibitivamente lenta.</p>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-bg p-6 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <MonitorCheck className="text-amber-400" size={20} />
                  <h4 className="font-bold">Gráficos e GPU</h4>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  O Xbox One utiliza DirectX 11.x e 12 altamente customizados. Diferente do PC, o console expõe acesso direto à hardware via <code className="text-amber-400/80">Command Buffers</code> crus. A tradução ideal é via <strong>Vulkan</strong> ou <strong>DX12 nativo</strong>, mapeando os descriptors e root signatures de forma 1:1 onde possível.
                </p>
              </div>
              <div className="card-bg p-6 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <ShieldAlert className="text-red-400" size={20} />
                  <h4 className="font-bold">Segurança e DRM</h4>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Arquivos XVD são criptografados e o console usa um Southbridge customizado para gerenciamento de chaves. O foco inicial deve ser em <strong>Homebrew</strong> e <strong>Dev Mode</strong> apps, onde o DRM é menos agressivo, antes de tentar decriptar o secure boot comercial.
                </p>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'techstack' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StackCard 
              title="Linguagem Core" 
              items={["C++ 20/23 (Performance)", "Rust (Segurança de Memória)", "Assembly x64 (HLE Shims)"]}
              icon={<Terminal size={20} />}
            />
            <StackCard 
              title="Virtualização" 
              items={["WHPX (Windows)", "KVM API (Linux)", "Zydis (Instruction Decoder)"]}
              icon={<Cpu size={20} />}
            />
            <StackCard 
              title="Gráficos/Áudio" 
              items={["Vulkan SDK", "SPIR-V Tools", "SDL3 (Platform Abstraction)"]}
              icon={<Play size={20} />}
            />
          </div>
        )}
      </main>

      {/* Right Sidebar: AI Advisor Chat */}
      <aside className="w-full lg:w-96 border-l border-white/10 flex flex-col bg-[#0f0f0f]">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MessageSquare size={20} className="text-emerald-500" />
            <h3 className="font-bold">Technical Advisor</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isTyping ? 'bg-emerald-500 animate-pulse' : 'bg-emerald-900'}`} />
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Live AI</span>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6"
        >
          {messages.map((msg, i) => (
            <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-emerald-600 text-white rounded-tr-none' 
                  : 'bg-white/5 text-zinc-300 border border-white/10 rounded-tl-none'
              }`}>
                {msg.content.split('\n').map((line, lidx) => (
                  <p key={lidx} className={lidx > 0 ? 'mt-2' : ''}>{line}</p>
                ))}
              </div>
              <span className="text-[10px] text-zinc-600 mt-2 mono">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start">
              <div className="bg-white/5 p-4 rounded-2xl text-sm text-zinc-400 italic">
                Analisando arquitetura x64...
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10">
          <div className="relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte sobre MMIO, Shaders, etc..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors pr-12"
            />
            <button 
              type="submit"
              disabled={isTyping || !input.trim()}
              className="absolute right-2 top-2 p-1.5 bg-emerald-500 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-emerald-600 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <p className="text-[10px] text-zinc-600 mt-3 text-center">
            IA Advisor focada em arquitetura de emulação de consoles.
          </p>
        </form>
      </aside>
    </div>
  );
}

// Helper Components
const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
      active 
        ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
        : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
    }`}
  >
    {icon}
    {label}
  </button>
);

const StackCard = ({ title, items, icon }: { title: string, items: string[], icon: React.ReactNode }) => (
  <div className="card-bg p-6 rounded-2xl border border-white/10">
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
        {icon}
      </div>
      <h3 className="font-bold">{title}</h3>
    </div>
    <ul className="space-y-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-3 text-sm text-zinc-400">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const ArchitectureNode = ({ title, color, desc }: { title: string, color: string, desc: string }) => (
  <div className={`p-5 rounded-xl border border-white/10 ${color}/20 flex flex-col gap-2`}>
    <span className={`text-xs font-bold uppercase tracking-wider ${color.replace('bg-', 'text-')}`}>{title}</span>
    <p className="text-xs text-zinc-400 leading-relaxed">{desc}</p>
  </div>
);
