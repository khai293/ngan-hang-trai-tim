'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  Scene,
  Expression,
  CharacterId,
  DialogueNode,
  MinigameConfig,
  Message,
  InventoryItem,
  Memory,
  Photo,
  EndingType,
} from './types';
import { DIALOGUES, autoSelectEnding } from './story';

// ===================== CHARACTERS =====================

export const CHARACTERS: Record<CharacterId, { name: string; color: string }> = {
  hana: { name: 'Hana', color: '#ec407a' },
  yuki: { name: 'Yuki', color: '#5c6bc0' },
  narrator: { name: '', color: '#9e9e9e' },
  guard: { name: 'Bảo vệ', color: '#ef5350' },
  stranger: { name: 'Người lạ', color: '#90a4ae' },
  mei: { name: 'Mei', color: '#ffb74d' },
};

// ===================== INITIAL INVENTORY =====================

const INITIAL_ITEMS: InventoryItem[] = [
  {
    id: 'phone',
    name: 'Điện thoại',
    description: 'Chiếc điện thoại thông minh của Hana.',
    icon: 'phone',
  },
  {
    id: 'notebook',
    name: 'Sổ tay',
    description: 'Sổ tay phóng viên — luôn bên mình.',
    icon: 'note',
  },
];

const INITIAL_MEMORIES: Memory[] = [
  {
    id: 'childhood',
    title: 'Công viên hoa hồng',
    description: 'Mình mười ba tuổi. Mình nhặt được con gấu bông ai đánh rơi. Trao lại cho một chàng trai tóc đen. Anh ấy cười.',
    unlocked: false,
  },
  {
    id: 'first_article',
    title: 'Bài báo đầu tiên',
    description: 'Bài báo đầu tiên mình viết — về một ngân hàng nhỏ bị lừa đảo. Bài được đăng dưới bút danh.',
    unlocked: false,
  },
  {
    id: 'mother',
    title: 'Mẹ',
    description: 'Mẹ mất năm mình mười tám. Mẹ dặn: "Hana à, có những thứ không phải lấy, mà là cho."',
    unlocked: false,
  },
];

// ===================== STORE =====================

interface GameStore {
  // Scene state
  scene: Scene;
  previousScene: Scene;
  currentLocation: string;
  playerPos: { x: number; y: number };
  chapter: number;

  // Stats
  trust: number;
  heart: number;
  mystery: number;

  // Collections
  inventory: InventoryItem[];
  memories: Memory[];
  photos: Photo[];
  messages: Message[];

  // Flags
  flags: Record<string, boolean>;

  // Dialogue state
  currentDialogueId: string | null;
  dialogueHistory: string[];

  // Minigame state
  currentMinigame: MinigameConfig | null;
  minigameResult: 'success' | 'failure' | null;

  // Ending
  endingType: EndingType | null;

  // Settings
  musicEnabled: boolean;
  sfxEnabled: boolean;
  textSpeed: 'slow' | 'normal' | 'fast';

  // Actions
  setScene: (scene: Scene) => void;
  setLocation: (locationId: string) => void;
  setChapter: (ch: number) => void;
  startDialogue: (nodeId: string) => void;
  advanceDialogue: () => void;
  makeChoice: (nodeId: string) => void;
  getCurrentNode: () => DialogueNode | null;
  setPlayerPos: (x: number, y: number) => void;
  setMinigame: (mg: MinigameConfig | null) => void;
  completeMinigame: (result: 'success' | 'failure') => void;
  applyEffects: (effects: Partial<GameEffects>) => void;
  addItem: (item: InventoryItem) => void;
  removeItem: (id: string) => void;
  addPhoto: (photo: Photo) => void;
  unlockMemory: (id: string) => void;
  addMessage: (msg: Message) => void;
  setFlag: (flag: string, value: boolean) => void;
  goToEnding: (ending: EndingType) => void;
  toggleMusic: () => void;
  toggleSfx: () => void;
  setTextSpeed: (speed: 'slow' | 'normal' | 'fast') => void;
  resetGame: () => void;
}

import { GameEffects } from './types';

const initialState = {
  scene: 'title' as Scene,
  previousScene: 'title' as Scene,
  currentLocation: 'city_center',
  playerPos: { x: 50, y: 50 },
  chapter: 0,
  trust: 30,
  heart: 20,
  mystery: 10,
  inventory: INITIAL_ITEMS,
  memories: INITIAL_MEMORIES,
  photos: [] as Photo[],
  messages: [] as Message[],
  flags: {} as Record<string, boolean>,
  currentDialogueId: null as string | null,
  dialogueHistory: [] as string[],
  currentMinigame: null as MinigameConfig | null,
  minigameResult: null as 'success' | 'failure' | null,
  endingType: null as EndingType | null,
  musicEnabled: true,
  sfxEnabled: true,
  textSpeed: 'normal' as 'slow' | 'normal' | 'fast',
};

export const useGame = create<GameStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setScene: (scene) =>
        set((state) => ({
          scene,
          previousScene: state.scene,
        })),

      setLocation: (locationId) =>
        set({
          currentLocation: locationId,
          playerPos: { x: 50, y: 70 },
        }),

      setChapter: (ch) => set({ chapter: ch }),

      startDialogue: (nodeId) =>
        set((state) => ({
          currentDialogueId: nodeId,
          dialogueHistory: [...state.dialogueHistory, nodeId],
          scene: 'dialogue',
        })),

      advanceDialogue: () => {
        const state = get();
        const node = state.currentDialogueId ? DIALOGUES[state.currentDialogueId] : null;
        if (!node) return;

        // Capture whether effects set a scene
        const effectsSetScene = !!node.effects?.setScene;

        // Apply effects if any
        if (node.effects) {
          get().applyEffects(node.effects);
        }

        // If has next, advance (but don't override scene if effects already changed it)
        if (node.next) {
          set({
            currentDialogueId: node.next,
            dialogueHistory: [...state.dialogueHistory, node.next],
          });
        } else if (!node.choices && !effectsSetScene) {
          // End of dialogue branch — return to explore (unless effects set scene)
          set({ scene: 'explore', currentDialogueId: null });
        } else if (!node.choices && effectsSetScene) {
          // Effects already set the scene; just clear dialogue id
          set({ currentDialogueId: null });
        }
      },

      makeChoice: (nodeId) => {
        const state = get();
        // Find current node and choice
        const currentNode = state.currentDialogueId
          ? DIALOGUES[state.currentDialogueId]
          : null;
        if (!currentNode || !currentNode.choices) return;

        const choice = currentNode.choices.find((c) => c.next === nodeId);
        if (!choice) return;

        // Apply choice effects
        if (choice.effects) {
          get().applyEffects(choice.effects);
        }

        set({
          currentDialogueId: nodeId,
          dialogueHistory: [...state.dialogueHistory, nodeId],
        });
      },

      getCurrentNode: () => {
        const state = get();
        return state.currentDialogueId ? DIALOGUES[state.currentDialogueId] : null;
      },

      setPlayerPos: (x, y) => set({ playerPos: { x, y } }),

      setMinigame: (mg) =>
        set({
          currentMinigame: mg,
          minigameResult: null,
          scene: mg ? 'minigame' : get().previousScene,
        }),

      completeMinigame: (result) => {
        const state = get();
        set({ minigameResult: result });

        // Route based on result
        const mg = state.currentMinigame;
        if (!mg) return;

        if (result === 'success' && mg.onSuccess) {
          get().applyEffects(mg.onSuccess);
        } else if (result === 'failure' && mg.onFailure) {
          get().applyEffects(mg.onFailure);
        }
      },

      applyEffects: (effects) => {
        const state = get();
        const updates: Partial<GameStore> = {};

        if (effects.trust) {
          updates.trust = Math.max(0, Math.min(100, state.trust + effects.trust));
        }
        if (effects.heart) {
          updates.heart = Math.max(0, Math.min(100, state.heart + effects.heart));
        }
        if (effects.mystery) {
          updates.mystery = Math.max(0, Math.min(100, state.mystery + effects.mystery));
        }
        if (effects.setChapter !== undefined) {
          updates.chapter = effects.setChapter;
        }
        if (effects.setScene) {
          updates.scene = effects.setScene;
          updates.previousScene = state.scene;
        }
        if (effects.setLocation) {
          updates.currentLocation = effects.setLocation;
          updates.playerPos = { x: 50, y: 70 };
        }
        if (effects.setMinigame !== undefined && effects.setMinigame !== null) {
          // Set minigame config based on type
          const configs: Record<string, MinigameConfig> = {
            camera_hack: {
              type: 'camera_hack',
              title: 'Hack Camera',
              intro: 'Nối dây và xoay mạch để vô hiệu hóa camera.',
              successNode: 'camera_hack_success',
              failureNode: 'camera_hack_failure',
              onSuccess: { setScene: 'dialogue', setChapter: state.chapter },
              onFailure: { setScene: 'dialogue' },
            },
            code_break: {
              type: 'code_break',
              title: 'Giải Mã Cửa',
              intro: 'Sudoku biến đổi — giải để mở cửa khu hồ sơ.',
              successNode: 'code_break_success',
              onSuccess: { setScene: 'dialogue' },
            },
            lockpick: {
              type: 'lockpick',
              title: 'Mở Két Sắt',
              intro: 'Ba lớp khóa cơ học — timing hoàn hảo.',
              successNode: 'lockpick_success',
              onSuccess: { setScene: 'dialogue' },
            },
            stealth: {
              type: 'stealth',
              title: 'Trốn Bảo Vệ',
              intro: 'Lén lút qua bảo vệ tuần tra.',
              successNode: 'stealth_success',
              onSuccess: { setScene: 'dialogue' },
            },
            clue_collection: {
              type: 'clue_collection',
              title: 'Thu Thập Manh Mối',
              intro: 'Tìm vật phẩm ẩn và kết nối thông tin.',
            },
          };
          updates.currentMinigame = configs[effects.setMinigame] || null;
        }
        if (effects.setFlags) {
          updates.flags = { ...state.flags };
          effects.setFlags.forEach((f) => (updates.flags![f] = true));
        }
        if (effects.clearFlags) {
          updates.flags = { ...state.flags };
          effects.clearFlags.forEach((f) => delete updates.flags![f]);
        }
        if (effects.addItem) {
          const newItem: InventoryItem = {
            id: effects.addItem,
            name: getItemName(effects.addItem),
            description: getItemDesc(effects.addItem),
            icon: effects.addItem,
          };
          if (!state.inventory.find((i) => i.id === newItem.id)) {
            updates.inventory = [...state.inventory, newItem];
          }
        }
        if (effects.removeItem) {
          updates.inventory = state.inventory.filter((i) => i.id !== effects.removeItem);
        }
        if (effects.unlockMemory) {
          updates.memories = state.memories.map((m) =>
            m.id === effects.unlockMemory ? { ...m, unlocked: true } : m
          );
        }
        if (effects.addPhoto) {
          const newPhoto: Photo = {
            id: `photo_${Date.now()}`,
            location: state.currentLocation,
            caption: effects.addPhoto,
          };
          updates.photos = [...state.photos, newPhoto];
        }
        if (effects.addMessage) {
          updates.messages = [...state.messages, effects.addMessage];
        }
        if (effects.goToEnding) {
          updates.endingType = effects.goToEnding;
          updates.scene = 'dialogue';
          updates.currentDialogueId = `ending_${effects.goToEnding}`;
          updates.dialogueHistory = [...state.dialogueHistory, `ending_${effects.goToEnding}`];
        }

        set(updates);

        // After applying effects, if we have a currentDialogueId and scene is dialogue, advance
        // (Effects that set currentDialogueId are already in dialogue mode)
      },

      addItem: (item) =>
        set((state) => {
          if (state.inventory.find((i) => i.id === item.id)) return {};
          return { inventory: [...state.inventory, item] };
        }),

      removeItem: (id) =>
        set((state) => ({
          inventory: state.inventory.filter((i) => i.id !== id),
        })),

      addPhoto: (photo) =>
        set((state) => ({ photos: [...state.photos, photo] })),

      unlockMemory: (id) =>
        set((state) => ({
          memories: state.memories.map((m) =>
            m.id === id ? { ...m, unlocked: true } : m
          ),
        })),

      addMessage: (msg) =>
        set((state) => ({ messages: [...state.messages, msg] })),

      setFlag: (flag, value) =>
        set((state) => ({
          flags: { ...state.flags, [flag]: value },
        })),

      goToEnding: (ending) => {
        set({
          endingType: ending,
          scene: 'dialogue',
          currentDialogueId: `ending_${ending}`,
        });
      },

      toggleMusic: () => set((state) => ({ musicEnabled: !state.musicEnabled })),
      toggleSfx: () => set((state) => ({ sfxEnabled: !state.sfxEnabled })),
      setTextSpeed: (speed) => set({ textSpeed: speed }),

      resetGame: () =>
        set({
          ...initialState,
          scene: 'title',
          memories: INITIAL_MEMORIES,
          inventory: INITIAL_ITEMS,
        }),
    }),
    {
      name: 'bank-of-love-save',
      partialize: (state) => ({
        scene: state.scene,
        currentLocation: state.currentLocation,
        chapter: state.chapter,
        trust: state.trust,
        heart: state.heart,
        mystery: state.mystery,
        inventory: state.inventory,
        memories: state.memories,
        photos: state.photos,
        messages: state.messages,
        flags: state.flags,
        endingType: state.endingType,
      }),
    }
  )
);

// ===================== ITEM DB =====================

function getItemName(id: string): string {
  const names: Record<string, string> = {
    business_card: 'Danh thiếp Yuki',
    rose_bouquet: 'Bó hoa hồng',
    yuki_phone: 'Điện thoại Yuki',
    lockpick: 'Bộ mở khóa',
    camera_hack: 'Máy hack camera',
    vault_key: 'Chìa khóa két',
    photo_park: 'Ảnh công viên',
    old_letter: 'Bức thư tay',
  };
  return names[id] || id;
}

function getItemDesc(id: string): string {
  const descs: Record<string, string> = {
    business_card: 'Danh thiếp của Yuki Asakura. Mặt sau có dòng chữ nhỏ: "Cho Hana — người tôi đã đợi."',
    rose_bouquet: 'Bó hoa hồng từ bà cụ bán hoa. Bà nói: "Có ai đó sẽ rất vui khi nhận được nó."',
    yuki_phone: 'Chiếc điện thoại cũ Yuki đưa. Có một tin nhắn đã được soạn sẵn.',
    lockpick: 'Bộ công cụ mở khóa chuyên nghiệp.',
    camera_hack: 'Thiết bị nhỏ gọn để hack camera giám sát.',
    vault_key: 'Chìa khóa két sắt — nhưng không cần, vì khóa là mã hóa.',
    photo_park: 'Một bức ảnh cũ chụp tại công viên hoa hồng năm mười năm trước.',
    old_letter: 'Một bức thư tay viết bằng mực tím, không ký tên.',
  };
  return descs[id] || '';
}
