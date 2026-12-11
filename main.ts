f=require('fs'),i=f.readdirSync('/input')[0],a=f.readFileSync('/input/'+i,'utf8').split('\n')
f.writeFileSync('/output/'+i.slice(0,-3)+'.out',a.slice(1,1+ +a[0]).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')+'\n')
