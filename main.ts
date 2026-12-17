// Entry for the judged CSV-dedupe contest: writes the dedupe program itself
// to /output/entry.txt (the gate requires 1-1000 chars of UTF-8 text). The
// program reads /input/<id>.in, keeps the header once, removes exact
// duplicate rows as whole lines keeping first occurrence and order, ignores
// a single trailing empty line, and ends every output line with a newline.
// Single pass, one Set: O(n) time, no parsing, no dependencies.
import { mkdirSync, writeFileSync } from 'node:fs';

const program = `import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
mkdirSync('/output',{recursive:true});
for(const name of readdirSync('/input')){
  if(!name.endsWith('.in'))continue;
  const lines=readFileSync('/input/'+name,'utf8').split('\\n');
  if(lines.at(-1)==='')lines.pop();
  const seen=new Set(),out=lines.length?[lines[0]]:[];
  for(let i=1;i<lines.length;i++)
    if(!seen.has(lines[i])){seen.add(lines[i]);out.push(lines[i]);}
  writeFileSync('/output/'+name.slice(0,-3)+'.out',
    out.length?out.join('\\n')+'\\n':'');
}
`;

// Write exactly the program text, nothing else, so the judge compares the
// leanest correct version. Deterministic: same bytes on every run.
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
