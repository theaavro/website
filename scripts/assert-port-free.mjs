import net from 'node:net';

const port = Number(process.argv[2] ?? 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error(`Invalid port: ${process.argv[2]}`);
  process.exit(1);
}

const server = net.createServer();

server.once('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\nPort ${port} is already in use.`);
    console.error('Stop the process on that port, then run the command again.\n');
    process.exit(1);
  }

  console.error(err);
  process.exit(1);
});

server.once('listening', () => {
  server.close(() => process.exit(0));
});

server.listen(port, '127.0.0.1');
