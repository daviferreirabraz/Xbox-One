
export enum RoadmapPhase {
  RESEARCH = 'RESEARCH',
  CORE_INIT = 'CORE_INIT',
  GPU_PIPELINE = 'GPU_PIPELINE',
  SYSTEM_STUBBING = 'SYSTEM_STUBBING',
  OPTIMIZATION = 'OPTIMIZATION'
}

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  phase: RoadmapPhase;
  details: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
