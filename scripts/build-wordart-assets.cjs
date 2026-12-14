const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),assets=path.join(root,'assets'),thumbDir=path.join(assets,'wordart-thumbs');
const image=/\.(png|jpe?g|webp|gif|avif)$/i,font=/\.(woff2?|ttf|otf)$/i;
const groups=['logos','subjects','backgrounds','textures','overlays','fonts','bg-obj'];
function scan(dir,kind){
 let entries=[];
 for(const ent of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}))){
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
async function build(){
 const data={version:2};for(const kind of groups)data[kind]=scan(path.join(assets,kind),kind);
 const subjects=data.subjects.filter(x=>x.folder.split('/')[0].toLowerCase()==='somchai'),thumbItems=[...subjects,...data['bg-obj']];
 fs.mkdirSync(thumbDir,{recursive:true});
 const keep=new Set();let total=0;
 if(thumbItems.length){const sharp=require('sharp');sharp.concurrency(2);
  for(const item of thumbItems){
   const src=path.join(root,decodeURIComponent(item.src)),hash=crypto.createHash('sha256').update(fs.readFileSync(src)).digest('hex').slice(0,24),file=hash+'.webp',dest=path.join(thumbDir,file);
   if(!fs.existsSync(dest))await sharp(src,{limitInputPixels:100_000_000}).rotate().resize(320,320,{fit:'inside',withoutEnlargement:true}).webp({quality:82,alphaQuality:100}).toFile(dest);
   item.thumb='./assets/wordart-thumbs/'+file;keep.add(file);total+=fs.statSync(dest).size;
  }
 }
 for(const f of fs.readdirSync(thumbDir))if(/^[a-f0-9]{24}\.webp$/.test(f)&&!keep.has(f))fs.unlinkSync(path.join(thumbDir,f));
 fs.writeFileSync(path.join(assets,'manifest.json'),JSON.stringify(data,null,2)+'\n');
 console.log('WordArt assets:',Object.fromEntries(groups.map(x=>[x,data[x].length])),'Thumbnail count:',thumbItems.length,Math.round(total/1024)+' KiB');
}
build().catch(e=>{console.error(e);process.exitCode=1});
