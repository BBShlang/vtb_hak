export function connectInterviewWS(sessionId: string): WebSocket {
  const url = `${import.meta.env.VITE_WS_URL}?session=${encodeURIComponent(sessionId)}`
  const ws = new WebSocket(url)
  return ws
}
