import { useMultiplayerStore } from "@/stores/multiplayer";
import { RemotePlayer } from "./RemotePlayer";

export function OtherPlayers() {
  const players = useMultiplayerStore((s) => s.players);
  const playerId = useMultiplayerStore((s) => s.playerId);

  if (!playerId) return null;

  return (
    <>
      {players
        .filter((player) => player.id !== playerId)
        .map((player) => (
          <RemotePlayer key={player.id} player={player} />
        ))}
    </>
  );
}
