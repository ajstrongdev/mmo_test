import { useMultiplayerStore } from "../stores/multiplayer";

import type { ClientMessage, ServerMessage, PlayerTransform } from "./types";

let socket: WebSocket | null = null;

export function connectToGameServer() {
  if (socket) return;

  const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";

  const url =
    import.meta.env.VITE_GAME_SERVER_URL || `${protocol}//${window.location.hostname}:3001`;

  const con = new WebSocket(url);

  socket = con;

  con.onopen = () => {
    if (socket !== con) return;

    useMultiplayerStore.getState().setConnected(true);
  };

  con.onmessage = (event) => {
    if (socket !== con) return;

    let message: ServerMessage;

    try {
      message = JSON.parse(event.data);
    } catch {
      return;
    }

    const store = useMultiplayerStore.getState();

    switch (message.type) {
      case "welcome":
        store.setPlayerId(message.id);
        break;

      case "snapshot":
        store.setPlayers(message.players);
        break;
    }
  };

  con.onclose = () => {
    if (socket !== con) return;

    socket = null;
    useMultiplayerStore.getState().reset();
  };
}

export function disconnect() {
  const con = socket;
  socket = null;

  con?.close();

  useMultiplayerStore.getState().reset();
}

export function sendMovement(transform: PlayerTransform) {
  if (socket?.readyState !== WebSocket.OPEN) return;

  if (socket.bufferedAmount > 65536) return;

  const message: ClientMessage = {
    type: "move",
    transform,
  };

  socket.send(JSON.stringify(message));
}
