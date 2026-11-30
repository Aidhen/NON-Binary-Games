import { Server } from "socket.io";
import { warmUpWordSearch } from "@nbg/shared";
import { setupSocketHandlers } from "./src/sockets/event";
import { addressResolverFromEnv, CONNECT_TIMEOUT_MS, createConnectionGuard, MAX_MESSAGE_BYTES } from "./src/sockets/connectionLimits";
import { createHttpServer, installCrashLogging, parsePort, resolveAllowedOrigin, shutdown } from "./src/server";
import { logger } from "./src/logger";
import { createFeedbackHandler } from "./src/feedback/feedbackEndpoint";
import { createGithubTracker, githubConfigFromEnv } from "./src/feedback/githubTracker";
import { FORBIDDEN } from "./src/rooms/wordSearchBlocklist";

const allowedOrigin = resolveAllowedOrigin();
if (!allowedOrigin) {
  logger.error("FRONTEND_URL is missing or is not an http(s) URL: it is the only origin allowed to connect in production, so the server does not start.");
  process.exit(1);
}
const port = parsePort(process.env.PORT);

installCrashLogging();

// The first puzzle would otherwise wait for the tables (about 60 ms on the thread of every room).
warmUpWordSearch(FORBIDDEN);

const addressOf = addressResolverFromEnv();
if (!addressOf) logger.warn("Limits on connections are off, they need to know the address of each player: set CLIENT_IP_HEADER (or LIMIT_BY_PEER_ADDRESS=true when there is no proxy).");

const github = githubConfigFromEnv();
const httpServer = createHttpServer(createFeedbackHandler(allowedOrigin, addressOf, github && createGithubTracker(github)));
const guard = createConnectionGuard(allowedOrigin, addressOf);

const io = new Server(httpServer, {
  cors: {
    origin: allowedOrigin,
    methods: ["GET", "POST"]
  },
  maxHttpBufferSize: MAX_MESSAGE_BYTES,
  connectTimeout: CONNECT_TIMEOUT_MS,
  allowRequest: guard.allowRequest
});

guard.track(io);
setupSocketHandlers(io);

io.on("connection", (socket) => {
  logger.debug(`User connected: ${socket.id}`);

  socket.on("disconnect", () => {
    logger.debug(`User disconnected: ${socket.id}`);
  });
});

httpServer.listen(port, () => {
  logger.info(`Socket.io server listening on port ${port}`);
});

process.once("SIGTERM", () => shutdown(io, "SIGTERM"));
process.once("SIGINT", () => shutdown(io, "SIGINT"));
