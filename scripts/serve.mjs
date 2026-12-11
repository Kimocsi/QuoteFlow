import { pathToFileURL } from 'node:url';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const types = {'index.html':'text/html; charset=utf-8','style.css':'text/css; charset=utf-8','app.js':'text/javascript; charset=utf-8','calculator.js':'text/javascript; charset=utf-8','version.json':'application/json'};
export function createAppServer() {
  return createServer(async (req,res) => {
    const file = new URL(req.url,'http://localhost').pathname.slice(1) || 'index.html';
    if (!Object.hasOwn(types,file)) {res.writeHead(404);res.end('Not found');return;}
    try {const data=await readFile(new URL('../dist/'+file,import.meta.url));res.writeHead(200,{'Content-Type':types[file]});res.end(data);}
    catch {res.writeHead(404);res.end('Build first: npm run build');}
  });
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const port=Number(process.env.PORT || 8080);
  createAppServer().listen(port,'127.0.0.1',()=>console.log(`QuoteFlow: http://127.0.0.1:${port}`));
}
