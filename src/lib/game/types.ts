// ===================== TYPES =====================

export type Scene =
  | 'title'
  | 'intro'
  | 'map'
  | 'explore'
  | 'dialogue'
  | 'minigame'
  | 'ending'
  | 'transition';

export type Expression =
  | 'normal'
  | 'happy'
  | 'shy'
  | 'confused'
  | 'worried'
  | 'sad'
  | 'surprised';

export type CharacterId = 'hana' | 'yuki' | 'narrator' | 'guard' | 'stranger' | 'mei';

export interface Character {
  id: CharacterId;
  name: string;
  color: string;
}

export interface DialogueChoice {
  text: string;
  next: string;
  effects?: Partial<GameEffects>;
  requires?: string; // flag required to show
  hideIf?: string; // hide if flag set
}

export interface GameEffects {
  trust: number;
  heart: number;
  mystery: number;
  setFlags: string[];
  clearFlags: string[];
  addItem: string | null;
  removeItem: string | null;
  setLocation: string | null;
  setScene: Scene | null;
  setMinigame: string | null;
  setChapter: number;
  unlockMemory: string | null;
  addPhoto: string | null;
  addMessage: Message | null;
  goToEnding: EndingType | null;
}

export interface DialogueNode {
  id: string;
  speaker: CharacterId;
  expression?: Expression;
  text: string;
  background?: string; // optional bg override
  choices?: DialogueChoice[];
  next?: string; // auto-next node id
  effects?: Partial<GameEffects>;
  cg?: string; // CG image key for special scenes
}

export type MinigameType =
  | 'camera_hack'
  | 'code_break'
  | 'lockpick'
  | 'stealth'
  | 'clue_collection';

export interface MinigameConfig {
  type: MinigameType;
  title: string;
  intro: string;
  onSuccess?: Partial<GameEffects>;
  onFailure?: Partial<GameEffects>;
  successNode?: string; // dialogue node to go to on success
  failureNode?: string;
}

export interface Message {
  from: string;
  text: string;
  time: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Memory {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface Photo {
  id: string;
  location: string;
  caption: string;
}

export type EndingType = 'true' | 'friend' | 'secret' | 'comedy' | 'bad';

export interface LocationData {
  id: string;
  name: string;
  description: string;
  bg: string; // gradient or color
  accent: string;
  x: number; // position on map %
  y: number;
  icon: string;
  available: (flags: Record<string, boolean>, chapter: number) => boolean;
}

export interface NpcData {
  id: string;
  name: string;
  x: number; // position in explore view (%)
  y: number;
  color: string;
  dialogueId: string;
  emoji: string;
}
