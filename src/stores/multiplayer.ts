import { create } from "zustand";
import type { NetworkPlayer } from "@/game_server/types";

type MultiplayerStore = {
  connected: boolean;
  playerId: string | null;
  players: NetworkPlayer[];
  setConnected: (connected: boolean) => void;
  setPlayerId: (id: string) => void;
  setPlayers: (players: NetworkPlayer[]) => void;
  reset: () => void;
};

export const useMultiplayerStore = create<MultiplayerStore>((set) => ({
  connected: false,
  playerId: null,
  players: [],
  setConnected: (connected) => set({ connected }),
  setPlayerId: (id) => set({ playerId: id }),
  setPlayers: (players) => set({ players }),
  reset: () => set({ connected: false, playerId: null, players: [] }),
}));
