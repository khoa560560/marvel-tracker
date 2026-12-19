import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {desktop} from './server.mjs';

const self=fileURLToPath(import.meta.url),source=path.dirname(self);
const names=['server.mjs','start-marvel-tracker.vbs'];
export function install(root){
  const dir=path.join(root,'launcher'),dist=path.join(root,'dist');
  if(!fs.lstatSync(dir).isDirectory()||!fs.lstatSync(dist).isDirectory()||fs.existsSync(path.join(dist,'local-build.json')))
    throw Error('Khong phai ban Marvel Tracker production.');
  const existing=names.map(n=>path.join(dir,n));
  if(!existing.every(p=>fs.lstatSync(p).isFile()))throw Error('Khong tim thay launcher.');
  const [server,start]=existing.map(p=>fs.readFileSync(p,'utf8'));
  if(!server.includes('https://khoa560560.github.io/marvel-tracker/')||!start.includes('localhost:5173')||!start.includes('server.mjs'))
    throw Error('Launcher khong khop. Dung de bao ve ban cai dat hien tai.');
  const updated=names.map(n=>fs.readFileSync(path.join(source,n),'utf8'));
  if(start.includes('--start-fullscreen'))updated[1]=updated[1].replace(' --app=http',' --start-fullscreen --app=http');
  if(updated[0]===server&&updated[1]===start)return;
  const backup=fs.mkdtempSync(path.join(dir,'backup-sync-'));
  console.log('Backup: '+backup);
  const staged=names.map(n=>path.join(backup,n+'.new'));
  names.forEach((n,i)=>{
    fs.copyFileSync(existing[i],path.join(backup,n));
    fs.writeFileSync(staged[i],updated[i],{flag:'wx'});
  });
  try{
    existing.forEach((dest,i)=>fs.renameSync(staged[i],dest));
  }catch(e){
    names.forEach((name,i)=>fs.copyFileSync(path.join(backup,name),existing[i]));
    throw e;
  }
}
if(process.argv[1]&&self===path.resolve(process.argv[1])){
  const root='D:\\MarvelTracker';
  try{
    if(Number(process.versions.node.split('.')[0])<20)throw Error('Can Node.js 20 tro len.');
    install(root);
    const app=desktop(root);
    const result=await app.sync();
    console.log(result);
    console.log('Marvel Tracker: '+app.version());
    if(result.startsWith('Offline'))console.log('Da cai. Chua tai duoc ban moi. Ung dung se tu thu lai khi mo.');
    else console.log('Da bat tu dong dong bo voi ban web.');
  }catch(e){console.error(e.message);process.exitCode=1}
}
