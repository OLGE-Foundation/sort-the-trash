(function(){"use strict";const P=[{id:"compost",label:"Compost",color:"#8B5E3C",emoji:"🌱"},{id:"recyclable",label:"Recyclable",color:"#206135",emoji:"♻️"},{id:"hazardous",label:"Hazardous",color:"#D97706",emoji:"⚠️"},{id:"nonRecyclable",label:"Non-Recyclable",color:"#4B5563",emoji:"🗑️"}],se=Object.fromEntries(P.map(e=>[e.id,e])),oe=[{name:"Banana Peel",emoji:"🍌",bin:"compost",fact:"Banana peels break down in weeks and enrich soil with potassium."},{name:"Apple Core",emoji:"🍎",bin:"compost",fact:"Apple cores compost quickly — seeds and all."},{name:"Vegetable Scraps",emoji:"🥦",bin:"compost",fact:"Veggie scraps turn into nutrient-rich compost, not landfill methane."},{name:"Coffee Grounds",emoji:"☕",bin:"compost",fact:"Used coffee grounds add nitrogen that composting microbes love."},{name:"Tea Bags",emoji:"🫖",bin:"compost",fact:"Most tea leaves compost well — just check the bag isn't plastic."},{name:"Eggshells",emoji:"🥚",bin:"compost",fact:"Crushed eggshells add calcium to compost."},{name:"Dry Leaves",emoji:"🍂",bin:"compost",fact:"Dry leaves are 'browns' — the carbon that balances a compost pile."},{name:"Grass Clippings",emoji:"🌿",bin:"compost",fact:"Fresh grass clippings are 'greens', rich in nitrogen."},{name:"Fruit Peels",emoji:"🍊",bin:"compost",fact:"Fruit peels compost down and keep food waste out of landfill."},{name:"Wilted Flowers",emoji:"🥀",bin:"compost",fact:"Old flowers and plant trimmings belong in the compost."},{name:"PET Bottle",emoji:"🧴",bin:"recyclable",fact:"Empty, rinsed plastic bottles can become new bottles or clothing fibre."},{name:"Glass Jar",emoji:"🫙",bin:"recyclable",fact:"Glass is endlessly recyclable without losing quality."},{name:"Aluminium Can",emoji:"🥫",bin:"recyclable",fact:"Recycling a can saves ~95% of the energy of making a new one."},{name:"Cardboard",emoji:"📦",bin:"recyclable",fact:"Flatten clean, dry cardboard so it recycles efficiently."},{name:"Newspaper",emoji:"📰",bin:"recyclable",fact:"Paper can be recycled 5–7 times before fibres get too short."},{name:"Battery",emoji:"🔋",bin:"hazardous",fact:"Batteries leak toxic metals — take them to a hazardous drop-off."},{name:"Smartphone",emoji:"📱",bin:"hazardous",fact:"Old phones are e-waste; recycle them to recover precious metals."},{name:"Paint Can",emoji:"🎨",bin:"hazardous",fact:"Leftover paint is hazardous — never pour it down the drain."},{name:"Medicine",emoji:"💊",bin:"hazardous",fact:"Return unused medicine to a pharmacy take-back, not the bin."},{name:"Light Bulb",emoji:"💡",bin:"hazardous",fact:"Some bulbs contain mercury and need special disposal."},{name:"Pizza Box",emoji:"🍕",bin:"nonRecyclable",fact:"Greasy pizza boxes contaminate recycling — they go to general waste."},{name:"Face Mask",emoji:"😷",bin:"nonRecyclable",fact:"Disposable masks mix materials and can't be recycled."},{name:"Ceramic",emoji:"🏺",bin:"nonRecyclable",fact:"Ceramics melt at a different temperature than glass — not recyclable."},{name:"Plastic Film",emoji:"🎞️",bin:"nonRecyclable",fact:"Thin plastic film jams recycling machines; keep it out."},{name:"Styrofoam",emoji:"🧊",bin:"nonRecyclable",fact:"Styrofoam is rarely recyclable and breaks into harmful bits."}],Re=P.reduce((e,t)=>(e[t.id]=oe.filter(n=>n.bin===t.id),e),{}),k=["compost","recyclable","hazardous","nonRecyclable"],M=["compost","recyclable","nonRecyclable"],B=[{level:1,speed:70,itemsToSort:8,concurrent:1,allowedBins:["recyclable","nonRecyclable"],focus:"Recyclable vs Non-Recyclable"},{level:2,speed:85,itemsToSort:10,concurrent:1,allowedBins:["recyclable","nonRecyclable"],focus:"More common household waste"},{level:3,speed:100,itemsToSort:12,concurrent:1,allowedBins:M,focus:"Introducing Compost"},{level:4,speed:115,itemsToSort:15,concurrent:1,allowedBins:M,focus:"Mixed sorting across 3 bins"},{level:5,speed:130,itemsToSort:18,concurrent:1,allowedBins:M,focus:"All basic waste types"},{level:6,speed:140,itemsToSort:20,concurrent:1,allowedBins:M,focus:"Clean vs contaminated recyclables"},{level:7,speed:150,itemsToSort:25,concurrent:1,allowedBins:M,focus:"More compostable materials"},{level:8,speed:160,itemsToSort:30,concurrent:1,allowedBins:k,focus:"⚠️ Introducing Hazardous Waste"},{level:9,speed:175,itemsToSort:35,concurrent:1,allowedBins:k,focus:"Batteries, electronics & medicines"},{level:10,speed:190,itemsToSort:40,concurrent:1,allowedBins:k,focus:"Tricky look-alike items"},{level:11,speed:200,itemsToSort:45,concurrent:2,allowedBins:k,focus:"Multiple items at once!"},{level:12,speed:215,itemsToSort:50,concurrent:2,allowedBins:k,focus:"Contamination awareness challenge"},{level:13,speed:230,itemsToSort:60,concurrent:2,allowedBins:k,focus:"Advanced mixed waste"},{level:14,speed:245,itemsToSort:70,concurrent:3,allowedBins:k,focus:"Minimal reaction time!"},{level:15,speed:260,itemsToSort:80,concurrent:3,allowedBins:k,focus:"🌍 Final Sustainability Challenge"}],h={correct:100,fastBonus:50,fastThresholdMs:2e3,compostCorrect:125,hazardousCorrect:150,wrongBin:-50,streak5Bonus:250,streak10Bonus:500,perfectLevelBonus:1e3},ae=["We do not inherit the Earth from our ancestors; we borrow it from our children.","The greatest threat to our planet is the belief that someone else will save it.","Every piece of trash sorted right is a small win for the planet.","Reduce, reuse, recycle — in that order."],W=new Map;function O(e){try{return localStorage.getItem(e)??W.get(e)??null}catch{return W.get(e)??null}}function _(e,t){W.set(e,t);try{localStorage.setItem(e,t)}catch{}}const Oe="sortTheTrash.sound";let y=null;function ie(){return O(Oe)!=="off"}function le(){try{y||(y=new AudioContext),y.state==="suspended"&&y.resume()}catch{}}function w(e,t,n,o="sine",l=.12){if(!ie()||(le(),!y))return;const a=y.currentTime+t,d=y.createOscillator(),i=y.createGain();d.type=o,d.frequency.setValueAtTime(e,a),i.gain.setValueAtTime(1e-4,a),i.gain.exponentialRampToValueAtTime(l,a+.02),i.gain.exponentialRampToValueAtTime(1e-4,a+n),d.connect(i).connect(y.destination),d.start(a),d.stop(a+n+.05)}const S={ensure:le,enabled:ie,correct(e){w(660,0,.12,"triangle"),w(880,.09,.16,"triangle"),e&&w(1320,.18,.12,"triangle",.08)},wrong(){w(220,0,.25,"sawtooth",.1),w(160,.12,.3,"sawtooth",.1)},streak(){[523,659,784,1047].forEach((e,t)=>w(e,t*.07,.12,"square",.07))},win(){[523,659,784,1047,1319].forEach((e,t)=>w(e,t*.12,.25,"triangle"))},lose(){[392,330,262,196].forEach((e,t)=>w(e,t*.15,.3,"sine"))}};let u,j,L,I,x={onHud:()=>{},onLevelEnd:()=>{},onWrong:()=>{},onLevelIntro:(e,t)=>t()},c=null,s=null,A=[],D=[],p=[],b=null,z=-1,R=null,G=0,N=0;const re=28,F=84,Ne=1.1,He=548,$e=.74;function Pe(e,t){u=e.playfield,j=e.bins,L=e.toast,I=e.streak,x={...x,...t},document.addEventListener("keydown",Ve),u.addEventListener("pointerdown",Je),document.addEventListener("pointermove",Xe),document.addEventListener("pointerup",n=>fe(n,!0)),document.addEventListener("pointercancel",n=>fe(n,!1))}function q(e=0){c={score:0,correct:0,mistakes:0,bestStreak:0},U(e)}function We(){if(!s||!c)return q(0);U(s.levelIndex+1)}function _e(){if(!s||!c)return q(0);c.score=s.levelStartScore,U(s.levelIndex)}function U(e){V(),L.hidden=!0,I.hidden=!0,Y();const t=B[e];if(!t||!c)return;s={levelIndex:e,level:t,lives:3,correct:0,mistakes:0,streak:0,bestStreak:0,holds:new Set(["intro"]),finished:!1,levelStartScore:c.score},A=t.allowedBins.map(o=>se[o]),D=oe.filter(o=>t.allowedBins.includes(o.bin)),Ue(),X(),N=0;const n=s;x.onLevelIntro(t,()=>n.holds.delete("intro")),G=performance.now(),R=requestAnimationFrame(de)}function De(){s?.holds.add("pause")}function ze(){s?.holds.delete("pause")}function Ge(){V(),Y(),s=null,c=null}function Fe(){return!!(s&&!s.finished&&!s.holds.has("pause")&&!s.holds.has("wrong"))}function T(){return!!(s&&!s.finished&&s.holds.size===0)}function qe(){return c?c.score:0}function Ue(){j.innerHTML="",A.forEach(e=>{const t=document.createElement("button");t.className="bin",t.style.background=e.color,t.dataset.bin=e.id,t.innerHTML=`<span class="bin-emoji">${e.emoji}</span><span class="bin-label">${e.label}</span>`,t.addEventListener("click",()=>{t.blur();const n=K();n&&T()&&$(n,e.id)}),j.appendChild(t)})}function Ye(){if(!s)return;const e=D[Math.floor(Math.random()*D.length)];if(!e)return;const t=u.clientWidth,n=Math.random()*Math.max(1,t-F),o=document.createElement("div");o.className="item",o.innerHTML=`<span class="item-emoji">${e.emoji}</span><span class="item-name">${e.name}</span>`,u.appendChild(o);const l={el:o,data:e,x:n,y:0,w:F,h:o.offsetHeight||64,speed:s.level.speed*(.9+Math.random()*.2),age:0,resolved:!1};p.push(l),C(l)}function ce(e){e.el.remove(),p=p.filter(t=>t!==e),b===e&&(b=null)}function Y(){p.forEach(e=>e.el.remove()),p=[],b=null}function C(e){e.el.style.transform=`translate(${e.x}px, ${e.y}px)`}function K(){let e=null;for(const t of p)t.resolved||(!e||t.y>e.y)&&(e=t);return e}function de(e){R=requestAnimationFrame(de);const t=Math.min((e-G)/1e3,.05);if(G=e,!s||!T())return;const n=s.level.itemsToSort-s.correct;p.length<Math.min(s.level.concurrent,n)&&(N-=t,N<=0&&(Ye(),N=Ne));const o=u.clientHeight/He,l=u.clientWidth-F,a=i=>u.clientHeight-i.h;for(const i of[...p]){if(!T())break;i.age+=t,!(i===b||i.resolved)&&(i.x=Math.min(i.x,l),i.y+=i.speed*o*t,i.y>=a(i)?(i.y=a(i),C(i),$(i,H(i.x+i.w/2))):C(i))}const d=K();p.forEach(i=>i.el.classList.toggle("active",p.length>1&&i===d))}function V(){R&&cancelAnimationFrame(R),R=null}function H(e){const t=u.clientWidth/A.length;let n=Math.floor(e/t);return n=Math.max(0,Math.min(A.length-1,n)),A[n].id}function J(e){const t=H(e);j.querySelectorAll(".bin").forEach(n=>{n.classList.toggle("highlight",n.dataset.bin===t)})}function ue(){j.querySelectorAll(".bin").forEach(e=>e.classList.remove("highlight"))}function $(e,t){if(!s||!c||s.finished||e.resolved)return;if(e.resolved=!0,ue(),e.data.bin===t){const o=e.age*1e3<h.fastThresholdMs;let l=h.correct;e.data.bin==="compost"?l=h.compostCorrect:e.data.bin==="hazardous"&&(l=h.hazardousCorrect),o&&(l+=h.fastBonus),c.score+=l,s.correct+=1,s.streak+=1,s.bestStreak=Math.max(s.bestStreak,s.streak);let a="";s.streak===5?(c.score+=h.streak5Bonus,a=`🔥 5 Streak! +${h.streak5Bonus}`,S.streak()):s.streak===10?(c.score+=h.streak10Bonus,a=`🔥 10 Streak! +${h.streak10Bonus}`,S.streak()):s.streak>=2&&(a=`🔥 ${s.streak} in a row`),S.correct(o),Qe(`+${l}${o?" ⚡":""}`,e.data.fact),a&&Ze(a),ce(e),X(),s.correct>=s.level.itemsToSort&&me(!0)}else{c.score=Math.max(0,c.score+h.wrongBin),s.mistakes+=1,s.streak=0,s.lives-=1,X(),S.wrong(),Ke();const o=e.data,l=se[o.bin];s.holds.add("wrong"),x.onWrong({item:o,correctBin:l},()=>{ce(e),s&&s.lives<=0?me(!1):s&&s.holds.delete("wrong")})}}function Ke(){u.classList.remove("hurt"),u.offsetWidth,u.classList.add("hurt"),setTimeout(()=>u.classList.remove("hurt"),500)}function me(e){if(!s||!c)return;s.finished=!0,V(),Y(),e&&s.mistakes===0&&(c.score+=h.perfectLevelBonus),c.correct+=s.correct,c.mistakes+=s.mistakes,c.bestStreak=Math.max(c.bestStreak,s.bestStreak);const t=s.levelIndex>=B.length-1;e?S.win():S.lose(),x.onLevelEnd({won:e,isLastLevel:t,stats:{score:c.score,correct:s.correct,mistakes:s.mistakes,bestStreak:s.bestStreak,perfect:e&&s.mistakes===0,level:s.level.level,levelIndex:s.levelIndex,runCorrect:c.correct,runMistakes:c.mistakes,runBestStreak:c.bestStreak}})}function Ve(e){if(!T()||!u.parentElement.contains(document.activeElement))return;const t=K();t&&(e.key==="ArrowLeft"?(e.preventDefault(),t.x=Math.max(0,t.x-re),C(t),J(t.x+t.w/2)):e.key==="ArrowRight"?(e.preventDefault(),t.x=Math.min(u.clientWidth-t.w,t.x+re),C(t),J(t.x+t.w/2)):(e.key==="ArrowDown"||e.key===" "&&document.activeElement===u)&&(e.preventDefault(),$(t,H(t.x+t.w/2))))}function Je(e){if(!T()||b)return;const t=e.target.closest(".item");if(!t)return;const n=p.find(o=>o.el===t);if(!(!n||n.resolved)&&(b=n,z=e.pointerId,n.el.classList.add("dragging"),t.setPointerCapture))try{t.setPointerCapture(e.pointerId)}catch{}}function Xe(e){if(!b||e.pointerId!==z||!T())return;const t=u.getBoundingClientRect(),n=b;n.x=Math.max(0,Math.min(u.clientWidth-n.w,e.clientX-t.left-n.w/2)),n.y=Math.max(0,Math.min(u.clientHeight-n.h,e.clientY-t.top-n.h/2)),C(n),J(n.x+n.w/2)}function fe(e,t){if(!b||e.pointerId!==z)return;const n=b;b=null,n.el.classList.remove("dragging"),ue(),t&&T()&&n.y+n.h>=u.clientHeight*$e&&$(n,H(n.x+n.w/2))}let he;function Qe(e,t){L.innerHTML=`${e}<span class="toast-fact">${t}</span>`,L.hidden=!1,L.style.animation="none",L.offsetWidth,L.style.animation="",clearTimeout(he),he=setTimeout(()=>{L.hidden=!0},2200)}let pe;function Ze(e){I.textContent=e,I.hidden=!1,clearTimeout(pe),pe=setTimeout(()=>{I.hidden=!0},1400)}function X(){!s||!c||x.onHud({score:c.score,lives:s.lives,level:s.level.level,progress:Math.min(1,s.correct/s.level.itemsToSort)})}const r=e=>{const t=document.getElementById("stt-"+e);if(!t)throw new Error(`Missing element #${e}`);return t},be="sortTheTrash.leaderboard",ve="sortTheTrash.sound",ge="sortTheTrash.unlocked";function E(e){document.querySelectorAll("#stt .screen").forEach(o=>o.classList.remove("active"));const t=r(e);t.classList.add("active");const n=t.getBoundingClientRect().top;n<0&&window.scrollBy({top:n-100})}function ye(e){r("splash-quote").textContent="“"+ae[Math.floor(Math.random()*ae.length)]+"”";const t=r("loading-fill");let n=0;const o=setInterval(()=>{n+=8+Math.random()*12,n>=100&&(n=100,clearInterval(o),r("loading-text").textContent="Ready!",setTimeout(e,350)),t.style.width=n+"%"},120)}function ke({score:e,lives:t,level:n,progress:o}){r("hud-score").textContent=e.toLocaleString(),r("hud-lives").textContent="❤️".repeat(Math.max(0,t))||"💔",r("hud-level").textContent="Level "+n,r("hud-progress").style.width=Math.round(o*100)+"%"}let Q;function we(e,t){r("level-intro-num").textContent="Level "+e.level,r("level-intro-focus").textContent=e.focus;const n=r("level-intro");n.hidden=!1,clearTimeout(Q),Q=setTimeout(()=>{n.hidden=!0,t()},1600)}function Se(){clearTimeout(Q),r("level-intro").hidden=!0}function Le({item:e,correctBin:t},n){r("wrong-emoji").textContent=e.emoji,r("wrong-item").textContent=e.name,r("wrong-fact").textContent=e.fact,r("wrong-correct").textContent=`It belongs in: ${t.emoji} ${t.label}`;const o=r("modal-wrong");o.hidden=!1;const l=r("btn-wrong-continue");l.focus({preventScroll:!0});const a=()=>{l.removeEventListener("click",a),o.hidden=!0,r("playfield").focus({preventScroll:!0}),n()};l.addEventListener("click",a)}function Ee(){const e=Number(O(ge));return Number.isInteger(e)&&e>=1?Math.min(e,B.length):1}function et(e){const t=Math.min(e,B.length);t>Ee()&&_(ge,String(t))}function Te(e){const t=Ee(),n=r("level-grid");n.innerHTML="",B.forEach((o,l)=>{const a=o.level>t,d=document.createElement("button");d.className="level-btn"+(a?" locked":""),d.disabled=a,d.innerHTML=a?`<span class="level-num">🔒</span><span class="level-focus">Level ${o.level}</span>`:`<span class="level-num">${o.level}</span><span class="level-focus">${o.focus}</span>`,a||d.addEventListener("click",()=>e(l)),n.appendChild(d)})}let Z=0;function ee(){te(Z),Z=0}function xe({won:e,isLastLevel:t,stats:n}){e&&et(n.level+1);const o=e&&t||!e;Z=n.score,o&&ee();const l=e&&t;let a;l?a="🎉 You Win!":e?a="✅ Level "+n.level+" Complete!":a="💔 Out of Lives";const d=l?n.runCorrect:n.correct,i=l?n.runMistakes:n.mistakes,f=d+i,g=f?d/f:0;let v;e?n.perfect?v="🌍 Sustainability Hero":g>=.8?v="♻️ Eco Champion":v="🌱 Eco Learner":v="🌱 Keep Trying!",r("stats-title").textContent=a,r("stats-rating").textContent=v,r("stat-score").textContent=n.score.toLocaleString(),r("stat-correct").textContent=String(d),r("stat-mistakes").textContent=String(i),r("stat-best-streak").textContent=String(l?n.runBestStreak:n.bestStreak),r("btn-next").hidden=!(e&&!t),E("screen-stats"),e&&tt(r("screen-stats"))}function tt(e){const t=["🎉","♻️","🌱","⭐","🍃"];for(let n=0;n<36;n++){const o=document.createElement("span");o.className="confetti-piece",o.textContent=t[n%t.length],o.style.left=Math.random()*100+"%",o.style.animationDuration=1.8+Math.random()*1.6+"s",o.style.animationDelay=Math.random()*.5+"s",o.style.fontSize=.8+Math.random()*1.2+"rem",e.appendChild(o),setTimeout(()=>o.remove(),4e3)}}function Ce(){try{return JSON.parse(O(be)??"null")||[]}catch{return[]}}function te(e){if(!e||e<=0)return;const t=Ce();t.push({score:e,date:new Date().toLocaleDateString()}),t.sort((n,o)=>o.score-n.score),_(be,JSON.stringify(t.slice(0,10)))}function Me(){const e=Ce(),t=r("leaderboard-list");t.innerHTML="",r("leaderboard-empty").hidden=e.length>0,e.forEach(n=>{const o=document.createElement("li");o.innerHTML=`<span>${n.date}</span><span class="lb-score">${n.score.toLocaleString()}</span>`,t.appendChild(o)})}function Be(){const e=r("learn-content");e.innerHTML="",P.forEach(t=>{const n=document.createElement("div");n.className="learn-group",n.style.background=t.color;const o=document.createElement("h3");o.textContent=`${t.emoji} ${t.label}`,n.appendChild(o);const l=document.createElement("div");l.className="learn-items";const a=document.createElement("p");a.className="learn-fact",a.textContent="Tap an item to learn why it goes here.",Re[t.id].forEach(d=>{const i=document.createElement("button");i.className="learn-chip",i.textContent=`${d.emoji} ${d.name}`,i.addEventListener("click",()=>{a.textContent=`${d.emoji} ${d.fact}`}),l.appendChild(i)}),n.appendChild(l),n.appendChild(a),e.appendChild(n)})}function je(){return O(ve)!=="off"}function Ie(){const e=!je();return _(ve,e?"on":"off"),ne(),e}function ne(){r("sound-label").textContent=je()?"🔊 Sound: On":"🔇 Sound: Off"}const nt=Object.freeze(Object.defineProperty({__proto__:null,$:r,cancelLevelIntro:Se,refreshSoundLabel:ne,renderLeaderboard:Me,renderLearn:Be,renderLevels:Te,runSplash:ye,saveRunScore:ee,saveScore:te,showLevelEnd:xe,showLevelIntro:we,showScreen:E,showWrong:Le,toggleSound:Ie,updateHud:ke},Symbol.toStringTag,{value:"Module"})),st=`
<div class="stage">
<!-- 1. SPLASH / LOADING ------------------------------------ -->
<section id="stt-screen-splash" class="screen active">
  <div class="splash-inner">
    <div class="logo">OLGE</div>
    <h2 class="splash-title">Sort the Trash</h2>
    <p class="quote" id="stt-splash-quote">
      “We do not inherit the Earth from our ancestors; we borrow it from our children.”
    </p>
    <div class="loading-bar"><div class="loading-fill" id="stt-loading-fill"></div></div>
    <p class="loading-text" id="stt-loading-text">Loading…</p>
  </div>
</section>

<!-- 2. HOME ------------------------------------------------- -->
<section id="stt-screen-home" class="screen">
  <div class="home-inner">
    <div class="logo small">OLGE</div>
    <h2 class="home-title">Sort the Trash</h2>
    <p class="home-sub">Sort falling waste into the right bin. Learn as you play!</p>
    <div class="menu">
      <button type="button" class="btn btn-primary" data-action="play">▶ Play Game</button>
      <button type="button" class="btn" data-action="learn">📚 Learn About Waste</button>
      <button type="button" class="btn" data-action="leaderboard">🏆 Leaderboard</button>
      <button type="button" class="btn btn-toggle" data-action="toggle-sound">
        <span id="stt-sound-label">🔊 Sound: On</span>
      </button>
    </div>
    <p class="footer-note">An OLGE sustainability game</p>
  </div>
</section>

<!-- 3. GAMEPLAY -------------------------------------------- -->
<section id="stt-screen-game" class="screen">
  <!-- Heads-up display -->
  <header class="hud">
    <div class="hud-left">
      <span class="lives" id="stt-hud-lives">❤️❤️❤️</span>
    </div>
    <div class="hud-center">
      <span class="hud-level" id="stt-hud-level">Level 1</span>
      <div class="progress"><div class="progress-fill" id="stt-hud-progress"></div></div>
    </div>
    <div class="hud-right">
      <span class="score" id="stt-hud-score">0</span>
      <button type="button" class="icon-btn" id="stt-btn-pause" aria-label="Pause" title="Pause">⏸</button>
    </div>
  </header>

  <!-- Where items fall -->
  <div class="playfield" id="stt-playfield" tabindex="0" role="application" aria-label="Game. Left and right arrows move the item, down arrow or space drops it.">
    <!-- Falling item elements get injected here by game.js -->

    <!-- Floating "+points" / streak tooltip -->
    <div class="toast" id="stt-toast" hidden></div>
  </div>

  <!-- The four bins -->
  <div class="bins" id="stt-bins">
    <!-- Bin elements get injected here by game.js based on the level -->
  </div>

  <!-- Streak indicator -->
  <div class="streak-badge" id="stt-streak-badge" hidden></div>

  <!-- "Level N — focus" banner shown at the start of each level -->
  <div class="level-intro" id="stt-level-intro" hidden>
    <div class="level-intro-num" id="stt-level-intro-num">Level 1</div>
    <div class="level-intro-focus" id="stt-level-intro-focus"></div>
  </div>
</section>

<!-- 3b. LEVEL SELECT ---------------------------------------- -->
<section id="stt-screen-levels" class="screen">
  <div class="learn-inner">
    <button type="button" class="back-btn" data-action="home">← Back</button>
    <h2 class="learn-title">Choose a Level</h2>
    <p class="learn-sub">Finish a level to unlock the next one.</p>
    <div class="level-grid" id="stt-level-grid"><!-- filled by ui.js --></div>
  </div>
</section>

<!-- 4. WRONG-BIN MODAL ------------------------------------- -->
<div id="stt-modal-wrong" class="modal" role="dialog" aria-modal="true" hidden>
  <div class="modal-card">
    <div class="modal-emoji" id="stt-wrong-emoji">🚫</div>
    <h2 class="modal-title">Not quite!</h2>
    <p class="modal-item" id="stt-wrong-item"></p>
    <p class="modal-fact" id="stt-wrong-fact"></p>
    <p class="modal-correct" id="stt-wrong-correct"></p>
    <button type="button" class="btn btn-primary" id="stt-btn-wrong-continue">Got it →</button>
  </div>
</div>

<!-- 5. PAUSE MODAL ----------------------------------------- -->
<div id="stt-modal-pause" class="modal" role="dialog" aria-modal="true" hidden>
  <div class="modal-card">
    <h2 class="modal-title">Paused</h2>
    <button type="button" class="btn btn-primary" id="stt-btn-resume">▶ Resume</button>
    <button type="button" class="btn" id="stt-btn-pause-home">🏠 Quit to Home</button>
  </div>
</div>

<!-- 6. POST-GAME STATS ------------------------------------- -->
<section id="stt-screen-stats" class="screen">
  <div class="stats-inner">
    <h2 class="stats-title" id="stt-stats-title">Level Complete!</h2>
    <div class="rating" id="stt-stats-rating">🌍 Sustainability Hero</div>
    <div class="stats-grid">
      <div class="stat">
        <span class="stat-num" id="stt-stat-score">0</span
        ><span class="stat-label">Final Score</span>
      </div>
      <div class="stat">
        <span class="stat-num" id="stt-stat-correct">0</span
        ><span class="stat-label">Correct Sorts</span>
      </div>
      <div class="stat">
        <span class="stat-num" id="stt-stat-mistakes">0</span
        ><span class="stat-label">Mistakes</span>
      </div>
      <div class="stat">
        <span class="stat-num" id="stt-stat-best-streak">0</span
        ><span class="stat-label">Best Streak</span>
      </div>
    </div>
    <div class="stats-buttons">
      <button type="button" class="btn btn-primary" id="stt-btn-retry">🔁 Retry</button>
      <button type="button" class="btn" id="stt-btn-next" hidden>➡ Next Level</button>
      <button type="button" class="btn" id="stt-btn-stats-home">🏠 Home</button>
    </div>
  </div>
</section>

<!-- 7. LEARN ABOUT WASTE ----------------------------------- -->
<section id="stt-screen-learn" class="screen">
  <div class="learn-inner">
    <button type="button" class="back-btn" data-action="home">← Back</button>
    <h2 class="learn-title">Learn About Waste</h2>
    <p class="learn-sub">Tap a bin color to see what belongs in it.</p>
    <div id="stt-learn-content"><!-- filled by ui.js --></div>
  </div>
</section>

<!-- 8. LEADERBOARD ----------------------------------------- -->
<section id="stt-screen-leaderboard" class="screen">
  <div class="learn-inner">
    <button type="button" class="back-btn" data-action="home">← Back</button>
    <h2 class="learn-title">🏆 Leaderboard</h2>
    <ol id="stt-leaderboard-list" class="leaderboard-list">
      <!-- filled by ui.js -->
    </ol>
    <p class="learn-sub" id="stt-leaderboard-empty" hidden>No scores yet — be the first!</p>
  </div>
</section>
</div>

<div class="foot">
  <button type="button" class="mute-link" id="stt-btn-contributors">Contributors</button>
</div>
<dialog id="stt-contributors" class="contributors" aria-labelledby="stt-contributors-title">
  <button type="button" class="dialog-close" aria-label="Close">&times;</button>
  <h2 id="stt-contributors-title">Contributors</h2>
  <p class="contributors-role">Developed by</p>
  <ul>
    <li><a href="https://www.linkedin.com/in/malik-turk/" target="_blank" rel="noopener">Malik Turk</a></li>
    <li><a href="https://www.linkedin.com/in/kevinsequeira/" target="_blank" rel="noopener">Kevin Sequeira</a></li>
  </ul>
  <p class="contributors-built">Built by OLGE</p>
</dialog>
`,{$:m}=nt;function ot(e){e.innerHTML=st,Pe({playfield:m("playfield"),bins:m("bins"),toast:m("toast"),streak:m("streak-badge")},{onHud:ke,onWrong:Le,onLevelEnd:xe,onLevelIntro:we}),ne();function t(){E("screen-game");const f=m("screen-game"),g=f.getBoundingClientRect();(g.top<0||g.bottom>window.innerHeight)&&f.scrollIntoView({block:"center",behavior:"instant"}),m("playfield").focus({preventScroll:!0})}function n(){Se(),Ge(),E("screen-home")}function o(f){S.ensure(),t(),q(f)}e.addEventListener("click",f=>{const g=f.target.closest("[data-action]");if(!g)return;const v=g.dataset.action;v==="play"?(S.ensure(),Te(o),E("screen-levels")):v==="learn"?(Be(),E("screen-learn")):v==="leaderboard"?(Me(),E("screen-leaderboard")):v==="toggle-sound"?Ie():v==="home"&&n()});const l=m("modal-pause");function a(){Fe()&&(De(),l.hidden=!1,m("btn-resume").focus({preventScroll:!0}))}function d(){l.hidden=!0,ze(),m("playfield").focus({preventScroll:!0})}m("btn-pause").addEventListener("click",a),m("btn-resume").addEventListener("click",d),m("btn-pause-home").addEventListener("click",()=>{l.hidden=!0,te(qe()),n()}),e.addEventListener("keydown",f=>{f.key!=="Escape"||m("contributors").hasAttribute("open")||(l.hidden?a():d())}),document.addEventListener("visibilitychange",()=>{document.hidden&&a()}),new IntersectionObserver(([f])=>{f&&f.intersectionRatio<.5&&a()},{threshold:[.5]}).observe(m("screen-game")),m("btn-retry").addEventListener("click",()=>{t(),_e()}),m("btn-next").addEventListener("click",()=>{t(),We()}),m("btn-stats-home").addEventListener("click",()=>{ee(),n()});const i=m("contributors");m("btn-contributors").addEventListener("click",()=>{a(),i.showModal()}),i.addEventListener("click",f=>{const g=f.target;(g===i||g.closest(".dialog-close"))&&i.close()}),ye(()=>E("screen-home"))}const Ae=document.getElementById("stt");Ae&&ot(Ae)})();
