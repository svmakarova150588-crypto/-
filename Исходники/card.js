const $=s=>document.querySelector(s),scene=$('#scene'),sound=$('#sound'),back=$('#back')
let step=0,id=0,done=new Set(),ac,mute=false,beat=0
function tone(hz,time=.7,vol=.06,delay=0){
 if(!ac||mute||document.hidden)return
 const t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain()
 o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+time)
 o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+time)
}
function music(){
 if(!ac||mute||document.hidden)return
 const i=beat++%48,n=[76,79,83,86,83,79,74,78,81,85,81,78,72,76,79,83,84,79,71,74,79,83,81,79,69,72,76,79,83,84,71,74,78,81,83,78,72,76,79,84,83,79,74,78,81,86,0,0][i],hz=a=>440*2**((a-69)/12)
 if(n){tone(hz(n),2,.037);tone(hz(n)*2.003,.65,.009)}
 if(i%6===0)tone(hz([52,50,48,47,45,47,48,50][i/6]),3.2,.048)
}
setInterval(music,440)
function audio(){
 try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();music()}if(ac.state==='suspended'&&!mute)ac.resume()}catch{}
}
function icon(){
 sound.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 9H7L12 5V19L7 15H3Z"/><path d="'+(mute?'M16 10L21 15M21 10L16 15':'M16 8Q20 12 16 16M19 5Q26 12 19 19')+'"/></svg>'
 sound.setAttribute('aria-label',mute?'Включить музыку':'Выключить музыку')
}
sound.onclick=()=>{mute=!mute;if(mute)ac?.suspend();else audio();icon()};icon()
const wishes=['Здоровье','Семья','Достаток','Отдых','Удача','Заказчики'],notes=['Крепкого здоровья с запасом на весь год!','Пусть дома всегда ждут и понимают.','Пусть хватает и на планы, и на сюрпризы.','Побольше дней без будильника!','Пусть везёт даже по понедельникам!','Дед Мороз снова поменял ТЗ. Теперь нужна ещё и подсветка Луны!']
const next=(s,to=step+1,cls='cta')=>'<button class="'+cls+'" data-go="'+to+'">'+s+'</button>',star='<div class="star">✦</div>',k=s=>'<div class="k">'+s+'</div>',h=s=>'<h2>'+s+'</h2>'
function panel(){
 return '<div class="board">'+wishes.map((w,i)=>'<button class="sw '+(done.has(i)?'on':'')+'" data-sw="'+i+'" aria-pressed="'+done.has(i)+'"><i></i>'+w+'</button>').join('')+'</div>'
}
function tree(){
 const order=[id,...team.map((_,i)=>i).filter(i=>i!==id).sort((a,b)=>team[b][0].length-team[a][0].length)]
 let a=0
 return '<div class="tree">'+star+[1,2,3,4,5,1].map(n=>'<div class="row">'+order.slice(a,a+=n).map((i,j)=>'<span class="'+(i===id?'me':'')+'" style="--t:'+((a-n+j)*.13)+'s">'+team[i][0]+'</span>').join('')+'</div>').join('')+'</div>'
}
function show(s){
 step=s;const [name,,wish,pred]=team[id]
 if(s<=1)done.clear()
 document.body.className=s===0?'home':s===8?'lit':''
 back.style.visibility=s?'visible':'hidden'
 const pages=[
 ()=>'<div class="orn">✦</div><h1>Подключаем</h1><div class="year">2027</div>'+k('С Новым годом, команда!')+next('Открыть открытку'),
 ()=>h('Найди свой шар')+'<p>Нажми на своё имя</p><div class="grid">'+team.map(([n,r],i)=>'<button class="ball" data-id="'+i+'">'+n+(r?'<small>'+r+'</small>':'')+'</button>').join('')+'</div>',
 ()=>k('31 декабря • 23:48')+h('Последний заказ<br>в этом году')+'<div class="chat"><b class="gold">Дед Мороз · заказчик</b><br>Добрый вечер, '+name+'! Тут небольшая работа. Нужно подключить одну гирлянду. До полуночи успеете?</div>'+next('Уточнить объём работ'),
 ()=>k('31 декабря • 23:49')+h('Одна гирлянда')+'<div class="reply">А какой длины?</div><div class="chat"><b class="gold">Дед Мороз</b><br>Забыл уточнить. На весь Красноярск.<br><br>И в Зеленогорск веточку протяните. Раз уж вы там работали…</div>'+next('Вспомнить наши объекты'),
 ()=>h('Здесь работали мы')+k('Красноярск')+'<div class="photos">'+['ЖК «Биография»','ЖК «Айвазовский-Енисей»','ЖК «Перемены»','«Сибирские термы»'].map((n,i)=>'<div><img alt="" src="'+['06b.png','06c.png','07a.png','07b.png'][i]+'">'+n+'</div>').join('')+'</div>'+k('Зеленогорск')+'<p>Термальный комплекс</p>'+next('К щиту желаний'),
 ()=>h('Щит желаний')+'<p>Включи все шесть автоматов</p>'+panel()+'<div id="note" aria-live="polite">'+(done.size===6?'Всё подключено!':'Включено '+done.size+' из 6')+'</div><div id="ready">'+(done.size===6?next('Зажечь огни команды'):'')+'</div>',
 ()=>h('Нас 16. И каждый важен')+tree()+'<p>Год был непростым. Спасибо каждому, кто помогал напарнику, делился опытом и доводил работу до конца. Вместе мы справились.</p>'+next('К главному рубильнику'),
 ()=>k('31 декабря • 23:59')+h('Всё готово, '+name+'!')+'<div class="chat"><b class="gold">Дед Мороз · заказчик</b><br>Всё принимаю с первого раза. Замечаний нет. Оплата сегодня!<br><br>Луну можно не подключать.</div><button data-go="8"><i class="lever"></i><b class="gold">Нажми, чтобы включить 2027</b></button>',
 ()=>star+h('С Новым годом,<br>'+name+'!')+next('Моё поздравление'),
 ()=>star+h(name+',<br>с Новым годом!')+'<p class="letter">'+wish+'</p><b class="gold">С благодарностью, «М-Лидер»</b>'+next('Предсказание от Деда Мороза'),
 ()=>star+k('Прогноз на 2027 год')+h(name+', вот что<br>тебя ждёт…')+'<p class="letter">'+pred+'</p><div class="orn">✦</div>'+next('Выбрать другое имя',1)+next('В начало',0,'link')
 ]
 scene.innerHTML='<section>'+pages[s]()+'</section>';window.scrollTo(0,0)
 if(s===8){[523,659,784,1046,1318].forEach((n,i)=>tone(n,1.8,.09,i*.14));burst()}
}
scene.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 audio();const d=b.dataset
 if(d.sw!=null){
 const i=+d.sw;done.add(i);b.classList.add('on');b.setAttribute('aria-pressed','true')
 tone(110,.09,.16);tone(523*2**(i/12),.75,.07,.06)
 $('#note').textContent=notes[i];if(done.size===6)$('#ready').innerHTML=next('Зажечь огни команды')
 }else if(d.id!=null){id=+d.id;tone(880);show(2)}
 else if(d.go!=null){tone(660,.45,.04);show(+d.go)}
}
back.onclick=()=>show(Math.max(0,step-1));show(0)
const c=$('canvas'),ctx=c.getContext('2d'),rnd=Math.random,quiet=matchMedia('(prefers-reduced-motion:reduce)').matches
let W,H,sparks=[],last=0,then=0
function size(){W=innerWidth;H=innerHeight;let r=Math.min(2,devicePixelRatio);c.width=W*r;c.height=H*r;ctx.scale(r,r)}
size();addEventListener('resize',size)
let flakes=Array.from({length:115},()=>[rnd(),rnd(),rnd()*1.65+.35])
function burst(){
 if(quiet)return
 const x=W/2+(rnd()-.5)*Math.min(W*.73,490),y=H*(.33+rnd()*.28),color=['#ffbe54','#fff6d4','#86dafa'][Math.floor(rnd()*3)]
 for(let i=0;i<78;i++){let a=rnd()*6.28,v=rnd()*2.7+.7;sparks.push([x,y,v*Math.sin(a),v*Math.cos(a),1,color])}
}
function frame(t){
 requestAnimationFrame(frame);if(t-then<23||quiet)return;then=t;ctx.clearRect(0,0,W,H)
 ctx.fillStyle='white'
 for(let f of flakes){f[1]=(f[1]+f[2]*.49/H)%1;ctx.globalAlpha=f[2]*(step===0||step===8?.35:.13);ctx.beginPath();ctx.arc(f[0]*W+9*Math.sin(t/1700+f[1]*7),f[1]*H,f[2],0,7);ctx.fill()}
 if(step!==8){sparks=[];return}
 if(t-last>660){last=t;burst()}
 for(let p of sparks){ctx.strokeStyle=p[5];ctx.globalAlpha=p[4];ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p[0],p[1]);p[0]+=p[2];p[1]+=p[3];p[3]+=.047;p[4]-=.019;ctx.lineTo(p[0]+p[2],p[1]+p[3]);ctx.stroke()}
 sparks=sparks.filter(p=>p[4]>0)
}
requestAnimationFrame(frame)

