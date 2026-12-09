const { WebSocket, WebSocketServer } = require('ws');

function readCookie(request, name) {
  const cookieHeader = request.headers.cookie ?? '';
  for (const part of cookieHeader.split(';')) {
    const separator = part.indexOf('=');
    if (separator < 0) continue;
    if (part.slice(0, separator).trim() !== name) continue;
    try {
      return decodeURIComponent(part.slice(separator + 1).trim());
    } catch {
      return null;
    }
  }
  return null;
}

function peerProxy(httpServer, { authCookieName, findUser, getGroupsForUser }) {
  const webSocketServer = new WebSocketServer({ noServer: true });
  const clients = new Map();

  httpServer.on('upgrade', async (request, socket, head) => {
    let pathname;
    try {
      pathname = new URL(request.url, 'http://localhost').pathname;
    } catch {
      socket.destroy();
      return;
    }

    if (pathname !== '/ws') {
      socket.end('HTTP/1.1 404 Not Found\r\n\r\n');
      return;
    }

    try {
      const token = readCookie(request, authCookieName);
      const user = await findUser('token', token);
      if (!user || socket.destroyed) {
        socket.end('HTTP/1.1 401 Unauthorized\r\n\r\n');
        return;
      }

      webSocketServer.handleUpgrade(request, socket, head, (webSocket) => {
        clients.set(webSocket, user.id);
        webSocketServer.emit('connection', webSocket, request);
      });
    } catch (error) {
      console.error(`WebSocket connection failed: ${error.name}: ${error.message}`);
      if (!socket.destroyed) socket.end('HTTP/1.1 500 Internal Server Error\r\n\r\n');
    }
  });

  webSocketServer.on('connection', (webSocket) => {
    webSocket.isAlive = true;
    webSocket.on('pong', () => {
      webSocket.isAlive = true;
    });
    webSocket.on('close', () => clients.delete(webSocket));
    webSocket.on('error', () => clients.delete(webSocket));
  });

  const heartbeat = setInterval(() => {
    for (const webSocket of webSocketServer.clients) {
      if (!webSocket.isAlive) {
        clients.delete(webSocket);
        webSocket.terminate();
        continue;
      }
      webSocket.isAlive = false;
      webSocket.ping();
    }
  }, 30000);
  heartbeat.unref();

  async function broadcastRating(userId, rating) {
    try {
      const senderGroups = await getGroupsForUser(userId);
      const groupNames = senderGroups.map((group) => group.name);
      if (groupNames.length === 0) return;

      const recipients = await Promise.all(
        [...clients.entries()].map(async ([webSocket, recipientId]) => {
          if (recipientId === userId || webSocket.readyState !== WebSocket.OPEN) return null;
          const recipientGroups = await getGroupsForUser(recipientId);
          const sharedGroups = recipientGroups
            .map((group) => group.name)
            .filter((name) => groupNames.includes(name));
          return sharedGroups.length ? { webSocket, sharedGroups } : null;
        })
      );

      for (const recipient of recipients) {
        if (!recipient) continue;
        recipient.webSocket.send(JSON.stringify({
          type: 'ratingAdded',
          member: rating.member,
          name: rating.name,
          rating: rating.rating,
          date: rating.date,
          groups: recipient.sharedGroups,
        }));
      }
    } catch (error) {
      console.error(`WebSocket notification failed: ${error.name}: ${error.message}`);
    }
  }

  async function broadcastGroupUpdate(groupName) {
    try {
      const recipients = await Promise.all(
        [...clients.entries()].map(async ([webSocket, userId]) => {
          if (webSocket.readyState !== WebSocket.OPEN) return null;
          const groups = await getGroupsForUser(userId);
          return groups.some((group) => group.name === groupName) ? webSocket : null;
        })
      );

      for (const webSocket of recipients) {
        if (webSocket) webSocket.send(JSON.stringify({ type: 'groupUpdated', groupName }));
      }
    } catch (error) {
      console.error(`WebSocket group update failed: ${error.name}: ${error.message}`);
    }
  }

  function close() {
    clearInterval(heartbeat);
    for (const webSocket of webSocketServer.clients) webSocket.close(1001, 'Server shutting down');
    webSocketServer.close();
  }

  return { broadcastGroupUpdate, broadcastRating, close };
}

module.exports = peerProxy;
