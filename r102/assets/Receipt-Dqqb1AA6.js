function c(s,n,t,l){s.innerHTML=`
  <style>.nh-slip.is-3d-ready span{display:none}.nh-slip.nh-failed .load{display:none}.nh-slip:not(.nh-failed) .retry{display:none}.nh-slip span{color:#f6edd5}</style>
  <div class="inspect-topbar"><span>${t?"ANFU HOME · NIGHT SHIFT":"安福家 · 夜班鹭"}</span><button class="modal-x" aria-label="${t?"Close":"关闭"}">×</button></div>
  <div class="inspect-stage-wrap">
    <div class="finds-card-box nh-slip"><span class="load">${t?"Unfolding…":"展开中…"}</span><span class="retry">${t?"Reopen to retry":"请重新打开重试"}</span><canvas class="find-3d-canvas"></canvas></div>
    <button class="inspect-flip-btn"></button>
  </div>
  <section class="inspect-paper"><h3>${t?"Receipt Heron":"小票鹭"}</h3>
    <div class="modal-body"><p></p><div class="inspect-hint">${t?"Drag to rotate · Tap to turn over":"拖动旋转 · 点按翻面"}</div></div>
  </section>`;const a=s.querySelector(".inspect-flip-btn"),p=s.querySelector("p");let e=!1;function o(){a.textContent=e?t?"Return to front":"翻回正面":t?"Read the back":"读背面的字",p.textContent=e?t?"In Lin’s pencil: “You took the last shift. I’ll take the first pot of coffee. Leave me a cup.”":"背面是林栖的铅笔字。「最后一班你值了，明早第一壶咖啡我来冲。给我留只杯子。」":t?"Five sheets through the press. Lin folded the last receipt twice. A pair of wings stood up along the perforation.":"五张样印走完，林栖把最后一张小票对折了两次。沿着撕纸的齿孔，一对翅膀立了起来。"}const i=()=>{e=!e,n.setFlipped(e),o()};o(),a.onclick=i,s.querySelector(".modal-x").onclick=l,n.mount("NH_ShiftSlip_01",s.querySelector(".nh-slip"),s.querySelector("canvas"),!1,i)}export{c as inspect};
