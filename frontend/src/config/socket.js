import { io } from "socket.io-client";

const url = import.meta.env.DEV ? "http://localhost:8080" : "https://api.pideturno.ceet.org.es";

export const socket = io(url, {
  transports: ['websocket']
});