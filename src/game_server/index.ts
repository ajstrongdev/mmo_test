import type { ClientMessage, ServerMessage, NetworkPlayer } from "./types";

const players = new Map<string, NetworkPlayer>();

const gameServer = Bun.serve({
  port: 3001,
  hostname: "0.0.0.0",

  fetch(request, server) {
    if (
      server.upgrade(request, {
        data: {
          id: crypto.randomUUID(),
        },
      })
    ) {
      return;
    }

    return new Response("MMORPG Game Server");
  },

  websocket: {
    data: {} as { id: string },
    maxPayloadLength: 4096,

    open(ws) {
      const id = ws.data.id;

      players.set(id, {
        id,
        x: 0,
        y: 0.05,
        z: 0,
        rotation: 0,
      });

      ws.subscribe("world");

      const message: ServerMessage = {
        type: "welcome",
        id,
      };

      ws.send(JSON.stringify(message));

      console.log(`Player connected: ${id}`);
      console.log(`Online: ${players.size}`);
    },

    message(ws, raw) {
      if (typeof raw !== "string") return;

      let message: ClientMessage;

      try {
        message = JSON.parse(raw);
      } catch {
        return;
      }

      if (message?.type !== "move") return;

      const player = players.get(ws.data.id);

      if (!player) return;

      const transform = message.transform;

      if (
        !transform ||
        !Number.isFinite(transform.x) ||
        !Number.isFinite(transform.y) ||
        !Number.isFinite(transform.z) ||
        !Number.isFinite(transform.rotation)
      ) {
        return;
      }

      player.x = transform.x;
      player.y = transform.y;
      player.z = transform.z;
      player.rotation = transform.rotation;
    },

    close(ws) {
      players.delete(ws.data.id);

      console.log(`Player disconnected: ${ws.data.id}`);
      console.log(`Online: ${players.size}`);
    },
  },
});

setInterval(() => {
  if (players.size === 0) return;

  const message: ServerMessage = {
    type: "snapshot",
    players: Array.from(players.values()),
  };

  gameServer.publish("world", JSON.stringify(message));
}, 1000 / 20); // 20x per sec.

console.log(`Game server running on ${gameServer.port}`);
