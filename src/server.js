import http from 'node:http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end("Websocket Paint coordinator server active.");
});
server.listen(6001, () => console.log("Paint sync server active on port 6001..."));
