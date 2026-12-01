// Optional local preview only. main.ts never imports this server.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('./game/', import.meta.url));
const types = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript' };
createServer((req,res)=>{
  const path=resolve(root, '.' + decodeURIComponent((req.url ?? '/').split('?')[0] === '/' ? '/index.html' : (req.url ?? '/').split('?')[0]));
  if (!path.startsWith(root)) { res.writeHead(403); res.end(); return; }
  try {res.setHeader('Content-Type',types[extname(path)] ?? 'application/octet-stream');res.end(readFileSync(path));}
  catch {res.writeHead(404);res.end('Not found');}
}).listen(8080,'127.0.0.1',()=>console.log('Sunpatch Farm: http://127.0.0.1:8080'));
