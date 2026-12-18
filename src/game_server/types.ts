export type PlayerTransform = {
  x: number;
  y: number;
  z: number;
  rotation: number;
};

export type NetworkPlayer = PlayerTransform & {
  id: string;
};

export type ClientMessage = {
  type: "move";
  transform: PlayerTransform;
};

export type ServerMessage =
  | {
      type: "welcome";
      id: string;
    }
  | {
      type: "snapshot";
      players: NetworkPlayer[];
    };
