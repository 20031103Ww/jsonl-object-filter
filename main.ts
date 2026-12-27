import{readFileSync}from"fs";
const buf=readFileSync(process.argv[2]);
const out=[];
let start=0;
for(let i=0;i<=buf.length;i++){
  if(i<buf.length&&buf[i]!==10)continue;
  const line=buf.subarray(start,i);start=i+1;
  const t=line.toString("utf8").trim();
  if(!t.startsWith("{"))continue;
  try{const v=JSON.parse(t);if(v&&typeof v==="object"&&!Array.isArray(v))out.push(line)}catch{}
}
if(out.length)process.stdout.write(Buffer.concat(out.flatMap(l=>[l,Buffer.from("\n")])));
