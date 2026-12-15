// 試練：フェーズごとに自由記載。回答はGAS（google.script.run）経由でメール送信（宛先はGAS側のスクリプトプロパティ）
(function(){
var $=function(id){return document.getElementById(id)};
function mk(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e}
var BG_A='<svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="220" fill="#cfdde6"/><rect width="360" height="26" fill="#eef5f9"/><rect y="150" width="360" height="70" fill="#5b6b76"/><rect x="20" y="40" width="96" height="100" rx="6" fill="#fff" stroke="#9fb0ba" stroke-width="3"/><path d="M68 62v36M50 80h36" stroke="#d9381e" stroke-width="10"/><rect x="236" y="44" width="106" height="72" rx="8" fill="#26384a" stroke="#9fb0ba" stroke-width="4"/><circle cx="268" cy="80" r="14" fill="#ff5a3c" class="rl"/><circle cx="312" cy="80" r="14" fill="#3c8cff" class="rl" style="animation-delay:-.6s"/><rect x="128" y="122" width="116" height="30" rx="8" fill="#8fa3b0"/><rect x="118" y="150" width="136" height="12" fill="#3b4a56"/></svg>';
var BG_F='<svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1233"/><stop offset="1" stop-color="#4a1d2a"/></linearGradient><linearGradient id="fg2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd84d"/><stop offset=".5" stop-color="#ff8a1a"/><stop offset="1" stop-color="#ff3d00" stop-opacity=".3"/></linearGradient></defs><rect width="360" height="220" fill="url(#sk2)"/><g fill="#9aa0ad" opacity=".45"><circle cx="190" cy="40" r="26"/><circle cx="225" cy="26" r="30"/><circle cx="262" cy="44" r="24"/></g><rect x="130" y="66" width="190" height="112" fill="#2a2f3f"/><g fill="#ff9a2a"><rect x="148" y="82" width="22" height="22"/><rect x="192" y="82" width="22" height="22"/><rect x="236" y="82" width="22" height="22"/><rect x="280" y="82" width="22" height="22"/><rect x="148" y="122" width="22" height="22"/><rect x="236" y="122" width="22" height="22"/></g><path class="fl2" d="M140 180C130 150 160 140 156 108C180 130 190 150 180 180Z" fill="url(#fg2)"/><path class="fl2" d="M230 180C222 152 246 142 242 112C266 132 274 154 264 180Z" fill="url(#fg2)" style="animation-delay:-.2s"/><path class="fl2" d="M290 180C284 158 304 150 300 124C318 140 324 158 316 180Z" fill="url(#fg2)" style="animation-delay:-.35s"/><rect y="176" width="360" height="44" fill="#2b2b34"/></svg>';
function pat(obs){return '<svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg"><path d="M10 130Q10 90 50 86Q90 90 90 130Z" fill="#8a8f99"/><ellipse cx="34" cy="116" rx="9" ry="6" fill="#3b3b40" opacity=".55"/><ellipse cx="68" cy="102" rx="10" ry="6" fill="#3b3b40" opacity=".5"/><circle cx="50" cy="50" r="27" fill="#e0b08c"/><path d="M23 44Q22 20 50 20Q78 20 77 44Q70 30 50 30Q30 30 23 44Z" fill="#2a2420"/><circle cx="28" cy="26" r="6" fill="#2a2420"/><circle cx="72" cy="26" r="6" fill="#2a2420"/><ellipse cx="38" cy="58" rx="9" ry="6" fill="#2a2420" opacity=".45"/><ellipse cx="64" cy="46" rx="8" ry="5" fill="#2a2420" opacity=".4"/><path d="M32 42l12 4M68 42l-12 4" stroke="#3a2a22" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="52" r="3.4" fill="#2a2420"/><circle cx="60" cy="52" r="3.4" fill="#2a2420"/><ellipse cx="50" cy="68" rx="6" ry="5" fill="#8c2a1c"/><text x="68" y="14" font-size="12" font-weight="900" fill="#fff" font-family="sans-serif">ゴホッ</text>'+(obs?'<rect x="2" y="92" width="16" height="36" rx="7" fill="#f4f1e6" stroke="#cfc8b3"/><g fill="#fff" stroke="#e9a7a0" stroke-width="1.5"><circle cx="40" cy="104" r="5"/><circle cx="56" cy="100" r="6"/><circle cx="48" cy="116" r="5"/><circle cx="66" cy="114" r="4"/></g>':'')+'</svg>'}
function ayumi(f){return AYUMI.replace('<g class="fc"></g>','<g class="fc">'+(FA[f]||FA.n)+'</g>')}
var PH=[
{name:1,bg:"a",face:"happy",tag:"試練",sit:"試練を始める前に、お名前（所属）を教えてください！",q:"氏名（所属）"},
{title:"通報内容：想起疾患",bg:"a",face:"puzzled",tag:"通報内容",sit:"住宅火災発生、逃げ遅れの40代男性を救出中",q:"想起する疾患を記載してください"},
{title:"出場途上：ブリーフィング・役割分担・指示内容",bg:"a",face:"fired",tag:"出場途上",q:"途上での隊員間ブリーフィング・役割分担と指示内容を考察してください"},
{title:"現場到着01：アセスメント",bg:"f",pat:1,face:"shock",tag:"現場到着01",sit:"現場到着。傷病者は救急隊に付き添われている。座位。何度も咳き込んでおり、苦しそう。",q:"あなたなら、どのようにアセスメントしますか？"},
{title:"現場到着02：ここから考えること",bg:"f",pat:2,face:"puzzled",tag:"現場到着02",sit:"傷病者を観察すると、鼻毛が焦げており、顔は煤が付着。声はがらがら。右腕の腹側全体が白い。胸部、腹部（腹側）全体的に水疱を認める。意識清明、呼吸数24回、脈拍数80回、SpO2：98％、血圧110/95",img:"IMG_9514.jpeg",q:"あなたはここから何を考えますか？"},
{title:"病院連絡：病院選定とプレゼン",bg:"a",face:"n",tag:"病院連絡",review:1,q:"あなたは自分の地域の中で、どの病院を選定し、どのようにプレゼンしますか？"},
{fin:1,bg:"a",face:"happy",tag:"おつかれさまでした！"}
];
var ph=0,name="",ans=[];
function text(){return "【試練 回答】\n氏名（所属）："+name+"\n\n"+ans.map(function(a){return "■ "+a.title+"\n"+a.text}).join("\n\n")}
function ro(h,t){var d=mk("div","ro");d.appendChild(mk("h3","",h));d.appendChild(document.createTextNode(t));return d}
function copy(t,st){var ok=function(){st.className="ok";st.textContent="コピーしました！"};var fb=function(){var a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove();ok()};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()}
function send(btn,st){
  if(!(window.google&&google.script&&google.script.run)){st.className="err";st.textContent="この画面からは送信できません。GASで公開したページから開いてください。";return}
  btn.disabled=true;st.className="";st.textContent="送信中…";
  google.script.run.withSuccessHandler(function(j){if(j&&j.ok){st.className="ok";st.textContent="送信しました！おつかれさまでした！";btn.textContent="送信済み"}else fail()}).withFailureHandler(fail).submit({name:name,answers:ans});
  function fail(){st.className="err";st.textContent="送信できませんでした。もう一度押すか、下のコピーで持ち帰ってください。";btn.disabled=false}
}
function render(){
  var p=PH[ph],panel=$("panel");panel.replaceChildren();
  $("bg").innerHTML=p.bg==="f"?BG_F:BG_A;
  $("cA").innerHTML=ayumi(p.face);
  $("cP").innerHTML=p.pat?pat(p.pat===2):"";
  panel.appendChild(mk("div","tag",p.tag));
  if(p.sit)panel.appendChild(mk("div","sit",p.sit));
  if(p.img){var slot=mk("div");panel.appendChild(slot);var im=new Image();im.className="img";im.alt="観察所見の画像";im.onload=function(){slot.appendChild(im)};im.src=IMG_BASE+p.img}
  if(p.fin){
    panel.appendChild(ro("氏名（所属）",name));
    ans.forEach(function(a){panel.appendChild(ro(a.title,a.text))});
    panel.appendChild(mk("div","sit","この内容でよければ、以下の「回答する！」ボタンを押してください！"));
    var b=mk("button","pri","回答する！"),st=mk("div","err");b.type="button";b.onclick=function(){send(b,st)};panel.appendChild(b);panel.appendChild(st);
    var s=mk("div","sec"),b2=mk("button","pri","一括コピーする！"),st2=mk("div","err");b2.type="button";b2.onclick=function(){copy(text(),st2)};
    s.appendChild(mk("div","sit","あなたの回答を一括コピーできます。以下のボタンからコピーして、持ち帰ってください！"));s.appendChild(b2);s.appendChild(st2);panel.appendChild(s);
    return;
  }
  if(p.review){ans.forEach(function(a){panel.appendChild(ro(a.title,a.text))})}
  panel.appendChild(mk("div","q",p.q));
  var f=p.name?mk("input"):mk("textarea"),er=mk("div","err"),nb=mk("button","pri","次へ");
  if(p.name){f.type="text";f.maxLength=80}else f.maxLength=3000;
  nb.type="button";
  nb.onclick=function(){
    var v=f.value.trim(),n=v.replace(/\s/g,"").length;
    if(p.name){if(n<2){er.textContent="氏名（所属）を入力してください！";return}name=v}
    else{if(n<5){er.textContent="文字が少なすぎます！";return}ans.push({title:p.title,text:v})}
    ph++;render();window.scrollTo(0,0);
  };
  panel.appendChild(f);panel.appendChild(er);panel.appendChild(nb);
}
window.addEventListener("beforeunload",function(e){if(ph>0&&ph<PH.length-1){e.preventDefault();e.returnValue=""}});
render();
})();
