import { cp, mkdir, rm, writeFile, readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const {version} = JSON.parse(await readFile('package.json','utf8'));
let commit = process.env.GITHUB_SHA;
if (!commit) { try { commit = execFileSync('git',['rev-parse','HEAD'],{stdio:['ignore','pipe','ignore']}).toString().trim(); } catch { commit = 'local-build'; } }
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
await cp('src','dist',{recursive:true});
await writeFile('dist/version.json',JSON.stringify({version,commit},null,2)+'\n');
console.log(`Build OK: dist/ (v${version}, ${commit})`);
