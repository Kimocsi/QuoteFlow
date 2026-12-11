import assert from 'node:assert/strict';
import { createAppServer } from './serve.mjs';
import { calculateQuote } from '../dist/calculator.js';
const server = createAppServer();
await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
try {
  const url=`http://127.0.0.1:${server.address().port}/`;
  for (const [file,marker] of [['','QuoteFlow'],['app.js','calculateQuote'],['style.css','.layout'],['calculator.js','calculateQuote']]) {
    const response=await fetch(url+file);assert.equal(response.status,200);assert.ok((await response.text()).includes(marker));
  }
  const v=await fetch(url+'version.json');assert.equal(v.status,200);const version=await v.json();assert.ok(version.commit);
  if(process.env.GITHUB_SHA) assert.equal(version.commit,process.env.GITHUB_SHA);
  assert.equal(calculateQuote({quantity:5,unitPrice:12000,discount:10,shipping:1990}).total,55990);
  assert.equal((await fetch(url+'missing')).status,404);
  console.log('Smoke OK: HTML, CSS, JS, version, built business logic, 404');
} finally { await new Promise(resolve=>server.close(resolve)); }
