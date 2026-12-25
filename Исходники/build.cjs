const fs=require('fs');process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8')
let html=read('index.html').replace(/<script src="(.*?)"><\/script>/g,(_,f)=>'<script>'+read(f)+'</script>').replace(/[\w-]+\.(png|webp|ttf)/g,(f,e)=>'data:'+(e==='ttf'?'font':'image')+'/'+e+';base64,'+fs.readFileSync(f).toString('base64'))
fs.writeFileSync('../М-Лидер — Подключаем 2027.html',html)
