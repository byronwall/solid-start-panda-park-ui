import { defineWebSocketHandler } from "nitro";
import type { WebSocketPeer as Peer } from "nitro/h3";

type JobSocketServerMessage =
  | {
      type: "jobs:init";
      connectedPeers: number;
      serverTime: string;
    }
  | {
      type: "jobs:pong";
      connectedPeers: number;
      serverTime: string;
    };

type JobSocketClientMessage = {
  type: "jobs:ping";
};

const peers = new Set<Peer>();

const sendMessage = (peer: Peer, message: JobSocketServerMessage) => {
  peer.send(JSON.stringify(message));
};

const parseMessage = (payload: unknown): JobSocketClientMessage | null => {
  if (typeof payload !== "string") return null;

  try {
    const parsed = JSON.parse(payload) as Partial<JobSocketClientMessage>;
    return parsed.type === "jobs:ping" ? { type: "jobs:ping" } : null;
  } catch {
    return null;
  }
};

const createStatusMessage = (
  type: JobSocketServerMessage["type"],
): JobSocketServerMessage => ({
  type,
  connectedPeers: peers.size,
  serverTime: new Date().toISOString(),
});

// Nitro serves this route, so src/middleware.ts does not run for it. Check the
// session in `upgrade` before you send anything private.
export default defineWebSocketHandler({
  open(peer) {
    peers.add(peer);
    sendMessage(peer, createStatusMessage("jobs:init"));
  },
  message(peer, payload) {
    if (parseMessage(payload.text())) {
      sendMessage(peer, createStatusMessage("jobs:pong"));
    }
  },
  close(peer) {
    peers.delete(peer);
  },
  error(peer, error) {
    console.error("jobs-socket:error", { id: peer.id, error });
  },
});
