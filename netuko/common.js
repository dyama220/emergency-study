// 熱傷ミニ講座：共通部分（演出・キャラクター・図解）
var CH,L,E;
var i=0,$=function(id){return document.getElementById(id)};
$("avS").innerHTML=SENNIN;$("avA").innerHTML=AYUMI;
function render(nt){
  var d=L[i],box=$("box");
  box.className="box "+d.w+" fade";
  $("who").textContent=d.w==="s"?"仙人":"熱子";
  
  $("card").replaceChildren();
  $("avS").className="av "+(d.w==="s"?"on":"off");
  var ex=d.e||E[i];
  $("avS").querySelector(".fc").innerHTML=FS[d.w==="s"&&FS[ex]?ex:"n"];
  $("avA").querySelector(".fc").innerHTML=FA[d.w==="a"&&FA[ex]?ex:"n"];
  var aA=$("avA");$("txt").classList.toggle("big",(d.w==="s"&&ex==="angry")||(d.w==="a"&&ex==="fired"));aA.className="av "+(d.w==="a"?"on":"off");var pe=i>0?(L[i-1].e||E[i-1]):"";aA.classList.toggle("burnt",i>0&&L[i-1].w==="s"&&pe==="angry"&&!nt);$("stage").classList.toggle("burn",d.w==="a"&&ex==="fired"&&!nt);$("zapbg").classList.remove("on");if(!nt&&d.w==="s"&&ex==="angry"){aA.classList.add("zap");$("zapbg").classList.add("on");$("app").classList.add("shake");zapFx();setTimeout(function(){aA.classList.remove("zap");$("zapbg").classList.remove("on");$("app").classList.remove("shake")},1500)}
  $("bar").style.width=((i+1)/L.length*100)+"%";
  $("back").disabled=i===0;
  var h=$("hint");
  if(i===L.length-1)h.textContent="タップで終了へ";
  else h.textContent="タップで次へ";
  st=0;void box.offsetWidth;if(nt)$("txt").replaceChildren();else if(d.pre){stopType();$("txt").replaceChildren();showPre(d.pre)}else startType(d);
}
var cut=false,cu=$("cut");
function mk(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e}
function setRich(n,s){n.replaceChildren();s.split(/(\[\[.+?\]\])/).forEach(function(p){if(/^\[\[.+\]\]$/.test(p))n.appendChild(mk("em","",p.slice(2,-2)));else if(p)n.appendChild(document.createTextNode(p))})}
var cc=0;
function showCut(k){var off=cc++%2;cu.replaceChildren(mk("div","ch",k.h));k.l.forEach(function(x,j){var d=mk("div","ci");d.style.animationDelay=(.2+j*.28)+"s";setRich(d,x);if(k.n)d.insertBefore(mk("b","","0"+(j+1)),d.firstChild);cu.appendChild(d)});cu.appendChild(mk("div","ch2","タップで続ける"));cu.hidden=false;cut=true}
function hideCut(){cu.hidden=true;cut=false;endMode=false;cu.classList.remove("dim")}
var opening=false,preMode=false;
function showPre(t){var a=mk("div","ci pk",t);a.style.animationDelay=".15s";cu.replaceChildren(a,mk("div","ch2","タップで続ける"));cu.classList.add("dim");cu.hidden=false;cut=true;preMode=true}
function showOpen(){var a=mk("div","ci pk","第"+CH.no+"話"),b=mk("div","ci en pk","〜"+CH.title+"〜");a.style.animationDelay=".15s";b.style.animationDelay=".6s";cu.replaceChildren(a,b,mk("div","ch2","タップではじめる"));cu.classList.add("dim");cu.hidden=false;cut=true;opening=true}
var typing=null,spans=[],st=0,loading=false,TICK=26,RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function buildSpans(el,s){el.replaceChildren();var out=[];s.split(/(\[\[.+?\]\])/).forEach(function(p){if(!p)return;var em=/^\[\[.+\]\]$/.test(p),w=em?mk("em"):el,t=em?p.slice(2,-2):p;Array.from(t).forEach(function(ch){var c=mk("span","c",ch);w.appendChild(c);out.push(c)});if(em)el.appendChild(w)});return out}
function stopType(){if(typing){clearInterval(typing);typing=null}document.querySelectorAll(".tm.o").forEach(function(e){e.classList.remove("o")});document.querySelectorAll(".av.talk").forEach(function(e){e.classList.remove("talk")})}
function finishType(){spans.forEach(function(c){c.className="c v"});stopType()}
function startType(d){stopType();spans=buildSpans($("txt"),d.t);if(RM){finishType();return}var av=$(d.w==="s"?"avS":"avA"),tm=av.querySelector(".tm"),n=0;av.classList.add("talk");typing=setInterval(function(){if(n<spans.length)spans[n].className="c v";n++;tm.classList.toggle("o",n%4<2);if(n>=spans.length)stopType()},TICK)}
function zapFx(){var o=document.getElementById("bolt2");if(o)o.remove();if(RM)return;var r=$("avA").getBoundingClientRect(),W=innerWidth,H=innerHeight,tx=r.left+r.width/2,ty=r.top+r.height*.35,ns="http://www.w3.org/2000/svg",s=document.createElementNS(ns,"svg"),k,a,l,sx,sy,ex,ey,top=tx+(Math.random()-.5)*120,m;s.id="bolt2";s.setAttribute("viewBox","0 0 "+W+" "+H);s.setAttribute("width",W);s.setAttribute("height",H);
function zz(x0,y0,x1,y1,n,j){var p=[],t,q;for(q=0;q<=n;q++){t=q/n;p.push((x0+(x1-x0)*t+(q&&q<n?(Math.random()-.5)*j:0)).toFixed(1)+","+(y0+(y1-y0)*t).toFixed(1))}return p.join(" ")}
function pl(pts,c,w,cl){var e=document.createElementNS(ns,"polyline");e.setAttribute("points",pts);e.setAttribute("fill","none");e.setAttribute("stroke",c);e.setAttribute("stroke-width",w);e.setAttribute("stroke-linecap","round");e.setAttribute("stroke-linejoin","round");e.setAttribute("class",cl);s.appendChild(e);return e}
m=zz(top,0,tx,ty,12,70);pl(m,"#4aa8ff",16,"bz");pl(m,"#bfe9ff",8,"bz");pl(m,"#fff",3.5,"bz");
for(k=0;k<3;k++){sx=top+(tx-top)*(.25+.2*k);sy=ty*(.25+.2*k);ex=sx+(k%2?1:-1)*(60+Math.random()*80);ey=sy+60+Math.random()*80;m=zz(sx,sy,ex,ey,5,40);pl(m,"#bfe9ff",4,"bz");pl(m,"#fff",1.8,"bz")}
for(k=0;k<12;k++){a=Math.random()*6.28;l=40+Math.random()*60;pl(zz(tx,ty+30,tx+Math.cos(a)*l,ty+30+Math.sin(a)*l,4,18),"#d9f3ff",2.5,"arc").style.animationDelay="-"+(Math.random()*.33).toFixed(2)+"s"}
document.body.appendChild(s);setTimeout(function(){s.remove()},1500)}
function adv(){if(i<L.length-1){i++;render()}}
var endMode=false;
function showEnd(){var b=mk("div","eb"),c2=mk("button","eb2","最初に戻る"),a=(CH.next?[["次回予告！","ci pk",.2],[CH.teaser,"ci en",.9],["次回、","ci en",1.6],["第"+CH.next.no+"話　〜"+CH.next.title+"〜","ci",2.2],["画面を閉じてください","ci en wh",2.8]]:[[CH.fin[0],"ci pk",.2],[CH.fin[1],"ci pk",1],["画面を閉じてください","ci en wh",1.8]]).map(function(x){var e=mk("div",x[1],x[0]);e.style.animationDelay=x[2]+"s";return e});c2.type="button";c2.id="eAgain";b.style.animationDelay="3.4s";b.append(c2);cu.replaceChildren.apply(cu,a.concat([b]));cu.hidden=false;cut=true;endMode=true;
  $("eAgain").onclick=function(e){e.stopPropagation();hideCut();i=0;render(true);showOpen()};
  }
function showFig(n,src){var f=FIGS[n],w=mk("div","fg"+(src?" sm":""));w.innerHTML=f.svg;var go=function(im){var a=[mk("div","ch",f.h)];if(im){a.push(im);cu.classList.add("dim")}a.push(w,mk("div","ch2","タップで続ける"));cu.replaceChildren.apply(cu,a);cu.hidden=false;cut=true;loading=false};if(!src){go();return}var im=new Image();loading=true;im.className="si sm";im.onload=function(){go(im)};im.onerror=function(){w.className="fg";go()};im.src=IMG_BASE+src}
function showImg(d){var im=new Image();loading=true;im.className="si";im.alt=d.alt||"";im.onload=function(){loading=false;var a=[];(d.cap||[]).forEach(function(x){var e=mk("div","ci cp");setRich(e,x);a.push(e)});a.push(im,mk("div","ch2","タップで続ける"));cu.replaceChildren.apply(cu,a);cu.classList.add("dim");cu.hidden=false;cut=true};im.onerror=function(){loading=false;next()};im.src=IMG_BASE+d.img}
function next(){if(opening){opening=false;hideCut();startType(L[0]);return}if(preMode){preMode=false;hideCut();startType(L[i]);return}if(endMode||loading)return;if(typing){finishType();return}if(cut)hideCut();var d=L[i],s=[];if(d.k)s.push(0);if(d.img&&!d.stack)s.push(1);if(d.fig)s.push(2);if(st<s.length){var t=s[st++];if(t===0)showCut(d.k);else if(t===1)showImg(d);else showFig(d.fig,d.stack?d.img:null);return}if(i===L.length-1){showEnd();return}adv()}
function back(){if(opening||preMode)return;if(cut){hideCut();return}if(i>0){i--;render()}}
$("box").addEventListener("click",next);
$("stage").addEventListener("click",next);
cu.addEventListener("click",next);
document.addEventListener("keydown",function(e){if(e.target.tagName==="BUTTON")return;if(e.key==="Enter"||e.key===" "||e.key==="ArrowRight"){e.preventDefault();next()}else if(e.key==="ArrowLeft"){back()}});
$("back").addEventListener("click",function(e){e.stopPropagation();back()});



function loadCh(){CH=window.CH;L=CH.L;E=CH.E||[];stopType();hideCut();i=0;$("chp").textContent="Chapter "+CH.no+"："+CH.title;render(true);showOpen()}
(function(){var p="",k,x;for(k=0;k<9;k++){x=k*80+10;p+='<path class="fl2" style="animation-delay:-'+(k%4*.12)+'s" d="M'+x+' 120C'+(x-14)+' 84 '+(x+8)+' 64 '+(x+4)+' 12C'+(x+30)+' 56 '+(x+52)+' 84 '+(x+40)+' 120Z" fill="url(#fg)"/>'}$("fire").innerHTML='<svg viewBox="0 0 720 120" preserveAspectRatio="none"><defs><linearGradient id="fg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd84d"/><stop offset=".5" stop-color="#ff8a1a"/><stop offset="1" stop-color="#ff3d00" stop-opacity=".25"/></linearGradient></defs>'+p+'</svg>';var b=document.createElement("div");b.className="bolt";b.innerHTML='<svg viewBox="0 0 100 130"><path d="M62 0L34 58h18L30 130 78 52H58L72 0z" fill="#fff7a8" stroke="#fff" stroke-width="2"/></svg>';$("avA").appendChild(b);var z=document.createElement("div"),q="",m,sx,sy;z.id="zapbg";for(m=0;m<16;m++){sx=(m*53)%380+10;sy=(m*97)%760+20;q+='<polyline class="sp" style="animation-delay:-'+(m%5*.07)+'s" points="'+sx+','+sy+' '+(sx+10)+','+(sy+14)+' '+(sx+2)+','+(sy+18)+' '+(sx+14)+','+(sy+34)+'" fill="none" stroke="#9fe9ff" stroke-width="2" stroke-linecap="round"/>'}z.innerHTML='<svg viewBox="0 0 400 800" preserveAspectRatio="none" width="100%" height="100%">'+q+'</svg>';document.body.insertBefore(z,document.body.firstChild)})();
loadCh();
