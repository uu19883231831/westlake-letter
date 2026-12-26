// Same canvas and state machine in the browser and the vertical trailer.
function lake(c){
const ink='#14364b',cream='#fff5d9',orange='#ed5936',gold='#ffcd54',white='#fffef1',water='#46babe',green='#39885e'
const points=[[66,194],[285,216],[178,321],[60,426],[297,445]],names=['码头','石桥','湖心亭','大柳树','信箱']
let pos,turn,stamp,end,from,to,start,duration,now,finish,msg,mode=0
function reset(){pos=turn=from=to=0;stamp=false;end='';start=-10;duration=0;msg='三次内送到信箱，记得停在湖心亭盖章'}
reset()
function act(cmd,t){
 if(cmd==='reset'||cmd==='again'){reset();return}
 if(end||t<start+duration)return
 let d=cmd==='two'?2:1
 if(pos+d>4){msg='离信箱只差一格啦，不能划过头哦！';return}
 from=pos;to=pos+d;start=t;duration=d*.74;turn++;msg='小船正在前往'+names[to]+'…'
}
function arrive(){
 pos=to
 if(pos===2)stamp=true
 msg=pos===2?'盖好邮戳啦！离信箱还差两格':pos===1?'下一站是湖心亭，要停下来盖章哦':stamp?'还差一格，信箱就在前面！':'错过湖心亭了，信上还没有邮戳…'
 if(pos===4)end=stamp?'送达':'漏章'
 else if(turn===3)end='停船'
 if(end){
  finish=start+duration
  msg=end==='送达'?'新年信送到啦！':end==='漏章'?'还缺一枚湖心亭的邮戳。':'三次划船的机会用完啦。'
 }
}
function r(x,y,w,h,f){c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)}
function label(s,x,y,size,color=ink,weight=700,align='center'){
 c.font=weight+' '+size+'px "Microsoft YaHei","PingFang SC",sans-serif';c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)
}
function box(x,y,w,h,f,b=ink){r(x+4,y,w-8,h+3,b);r(x,y+4,w,h-5,b);r(x+4,y+2,w-8,h-4,f);r(x+2,y+4,w-4,h-8,f)}
function poly(a,f){c.fillStyle=f;c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fill()}
function disc(x,y,radius,f){for(let j=-radius;j<=radius;j+=2){let u=Math.round(Math.sqrt(radius*radius-j*j));r(x-u,y+j,2*u,2,f)}}
function letter(x,y,k=1){c.save();c.translate(x,y);c.scale(k,k);r(-13,-9,26,18,ink);r(-11,-7,22,14,white);poly([-11,-7,0,3,11,-7], '#d5ab86');poly([-11,-7,0,0,11,-7],cream);r(-3,-1,6,5,orange);c.restore()}
function boat(x,y){c.save();c.translate(Math.round(x),Math.round(y+2*Math.sin(now*3)));r(-25,8,50,3,'#22889d');r(-17,12,31,2,'#c7fff2');letter(0,-7,.78);poly([-26,-9,-11,10,12,10,26,-9,0,-1],ink);poly([-21,-6,-10,7,10,7,21,-6,0,1],white);poly([-10,7,0,1,21,-6,10,7],'#4d91ec');poly([-10,7,0,-3,10,7],'#92d6ff');c.restore()}
function shore(){
 let grad=c.createLinearGradient(0,0,0,505);[['#8bd8f1',0],['#ffebbf',.23],['#9ee1cf',.28],[water,.6],['#158699',1]].forEach(([v,k])=>grad.addColorStop(k,v));r(0,0,360,630,grad)
 disc(247,90,24,'#ffe088');disc(247,90,18,'#fff5b5')
 for(let j=0;j<6;j++){let x=(j*123+now*(j%2+1)*2)%440-65,y=61+j%3*13;r(x,y,45,3,'#fff8db');r(x+12,y-4,15,4,'#fff8db')}
 for(let j=0;j<3;j++)for(let x=0;x<360;x+=3){let h=Math.min(153,Math.floor((121+11*j+Math.sin(x/25+j*8)*11+Math.sin(x/13+j*2)*4-13*Math.cos(x/64+j))/3)*3);r(x,h,3,155-h,['#85baba','#599894','#367c76'][j])}
 for(let j=0;j<5;j++){let y=122-j*8,w=14-1.6*j;r(107-w*.63,y,w*1.26,8,'#936555');r(104,y,3,6,cream);poly([107-w,y-2,107-w/2,y-2,107,y-7,107+w/2,y-2,107+w,y-2,107+w-3,y+1,110-w,y+1],ink)}
 r(106,75,2,11,ink);r(0,153,360,3,'#b4ecce')
 for(let i=1;i<235;i++){let x=(i*197+Math.sin(now+i)*4)%360,y=158+(i*53)%344;r(x,y,3+i%15,1+i%2,i%4?'#ffffff45':'#12556a33')}
 for(let i=0;i<12;i++)r(230+12*Math.sin(i*31+now),158+i*5,15-i,2,'#fff6b689')
 for(let j=0;j<3;j++){let x=145+j*14+now*2%55,y=87-7*(j%2);r(x,y,3,2,ink);r(x+3,y+2,3,2,ink);r(x+6,y,3,2,ink)}
}
function place(i){
 let [x,y]=points[i];c.save();c.translate(x,y)
 r(-38,7,76,5,'#196f8277');r(-29,13,58,2,'#adf4dc')
 if(i===0){for(let j=-90;j<18;j+=9){r(j,-9,8,19,'#aa5c39');r(j,-9,8,14,'#efad65');r(j,-7,8,2,cream)}for(let j of [-30,10])for(let v of [-12,4]){r(j,v-6,6,16,'#653b31');r(j,v-6,6,3,'#ffdf9e')}}
 if(i===1){for(let j=-41;j<41;j+=4){let h=Math.floor(21*Math.sqrt(1-j*j/1764));r(j,-h,4,10,'#526373');r(j,-h-2,4,8,'#e7e0c4');r(j,-h-3,4,2,white);if((j+41)%12===0)r(j,-h-10,4,9,cream)}}
 if(i>=2){r(-32,-1,64,11,'#916546');r(-38,-5,76,10,green);r(-29,-8,58,9,'#badd66');for(let j=0;j<6;j++){disc(24+j%3*5,-5-j%2*4,5,green);disc(-29+j*2,-5-j%3*3,4,'#75af58')}}
 if(i===2){r(-22,-8,44,6,cream);for(let j of [-18,-7,5,15])r(j,-30,4,23,'#b6342c');r(-21,-31,42,5,orange);for(let j of [-14,10])r(j,-25,5,8,gold)
 poly([-30,-37,-15,-36,0,-50,15,-36,30,-37,24,-30,-24,-30],ink);poly([-18,-35,0,-48,18,-35],'#446882');r(-2,-53,4,6,orange);r(-25,-32,50,2,cream)}
 if(i===3){r(-4,-40,9,39,'#795329');for(let j=-3;j<4;j++){disc(j*8,-45+Math.abs(j)*4,13,green);disc(j*8,-51+Math.abs(j)*4,11,'#a5d758');for(let k=0;k<10;k++)r(j*9+Math.sin(now+k*.4)*2,-42+k*4,3,4,j%2?'#93c43b':'#49954b')}}
 if(i===4){r(-3,-26,7,25,ink);box(-16,-42,32,30,orange);r(-10,-34,20,4,ink);letter(0,-22,.46);r(15,-49,3,22,ink);r(18,-49,12,8,gold)}
 box(-27,17,54,21,i===pos?gold:cream);label(names[i],0,27,12);c.restore()
}
function route(p){let i=Math.min(3,Math.floor(p)),f=p-i;return [0,1].map(j=>points[i][j]*(1-f)+points[i+1][j]*f+(j?9+Math.sin(Math.PI*f)*15:0))}
function draw(t){
 now=t;c.save();c.scale(c.canvas.width/360,c.canvas.width/360)
 let progress=Math.min(1,Math.max(0,(t-start)/(duration||1)))
 if(progress===1&&pos!==to)arrive()
 shore()
 for(let j=0;j<4;j++)for(let k=1;k<14;k++){let [x,y]=route(j+k/14);r(x-2,y-2,4,4,j<pos?gold:white)}
 for(let i=0;i<5;i++)place(i)
 let d=from+(to-from)*(.5-.5*Math.cos(progress*Math.PI)),[x,y]=route(d)
 if(progress<1)for(let j=1;j<6;j++){let [a,b]=route(Math.max(from,d-j*.041));r(a,b+j%3,5,2,'#dbffff')}
 boat(x,y-8)
 label('西湖送年信',16,30,25,ink,900,'left');box(282,14,62,28,cream);label('重 来',313,28,13)
 label('还可划 '+(3-turn)+' 次',17,60,13,ink,700,'left');box(118,45,94,26,stamp?orange:cream);label(stamp?'✓  已盖章':'邮戳  ·  未盖',165,58,12,stamp?white:ink)
 r(0,502,360,128,cream);r(0,502,360,3,ink);label(msg,180,524,14)
 for(let i=0;i<2;i++){let x=15+i*169;box(x,545,161,50,i?orange:gold);label('划 '+(i+1)+' 格',x+80,570,21,i?white:ink)}
 label('小蕾陪孩子做游戏    /    杭州 · 2027',180,613,11,'#5b736f')
 if(end){
 r(0,0,360,630,'#0b334878')
 let ok=end==='送达',age=t-finish
 box(26,144,308,330,cream);label(ok?'新年信送到啦！':end==='漏章'?'咦，少了一枚邮戳！':'小船没力气啦！',180,186,23)
 letter(180,247+Math.sin(t*3)*3,3)
 label(ok?'给未来的你':end==='漏章'?'路过湖心亭，也算停过吗？':'只有三次划船的机会',180,311,17,orange)
 label(ok?'愿你想到好点子时，总有勇气':end==='漏章'?'试试第一步划两格，停在亭子边。':'试试哪一步可以多划一格。',180,347,15)
 label(ok?'说一句「我想试试！」':'换条路线，再送一次吧。',180,372,15)
 box(99,404,162,43,orange);label('再玩一局',180,425,17,white)
 if(ok)for(let i=0;i<90;i++){let x=(i*239+Math.sin(age*3+i)*12)%360,y=(i*73+age*(60+i%70))%720-90;if(y<147||y>470||x<28||x>332)r(x,y,4,6,[gold,orange,white,'#64dacd'][i%4])}
 }
 c.restore()
}
return {act,draw,get end(){return end},status(){return [names[pos],msg,end,3-turn].join(' ')}}
}
if(typeof module!=='undefined')module.exports=lake
