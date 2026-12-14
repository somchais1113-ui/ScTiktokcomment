const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),assets=path.join(root,'assets');
const image=/\.(png|jpe?g|webp|gif|avif)$/i,font=/\.(woff2?|ttf|otf)$/i;
const groups=['logos','subjects','backgrounds','textures','overlays','fonts'];
function scan(dir,kind){
 let entries=[];
 for(const ent of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
  if(ent.name.startsWith('.')||ent.isSymbolicLink())continue;
  const p=path.join(dir,ent.name);
  if(ent.isDirectory())entries.push(...scan(p,kind));
  else if(ent.isFile()&&(kind==='fonts'?font:image).test(ent.name)){
   const rel=path.relative(root,p).split(path.sep),folder=rel.slice(2,-1).join('/')||'ทั่วไป';
   entries.push({name:path.parse(ent.name).name,folder,src:'./'+rel.map(encodeURIComponent).join('/')});
  }
 }
 return entries;
}
const data={version:1}; for(const kind of groups)data[kind]=scan(path.join(assets,kind),kind);
fs.writeFileSync(path.join(assets,'manifest.json'),JSON.stringify(data,null,2)+'\n');
console.log('WordArt assets:',Object.fromEntries(groups.map(x=>[x,data[x].length])));
