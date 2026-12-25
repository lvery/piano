(() => {
"use strict";
const KEY="piano-letter-studio-draft-v1";
const $=s=>document.querySelector(s);
const makeId=()=>"c"+Math.random().toString(36).slice(2,10);
const defaults=()=>({schemaVersion:1,id:makeId(),title:"写给特别的你",theme:"starlight",components:[
{id:makeId(),type:"heading",name:"开场标题",content:"把心意，弹给你听。",color:"#fff4fa",accent:"#e4b4ca",align:"center",size:34},
{id:makeId(),type:"text",name:"开场文字",content:"有些话，打字太轻，开口太难。\n让每一个琴键，替你说一句喜欢。",color:"#f8edf4",accent:"#d9a8bd",align:"center",size:17},
{id:makeId(),type:"piano",name:"钢琴体验",content:"亲手弹奏这段旋律，看看藏在音符里的心意。",color:"#f8edf4",accent:"#d9a8bd",align:"center",size:20},
{id:makeId(),type:"button",name:"继续按钮",content:"开启这封情书",color:"#fff4fa",accent:"#d9a8bd",align:"center",size:16}],
events:[{id:makeId(),trigger:"scene.enter",action:"text.show",target:"开场文字"},{id:makeId(),trigger:"piano.sequence.complete",action:"scene.reveal",target:"ILOVEYOU"}]});
let project=load(),selectedId=project.components[0]?.id||null;
function safeColor(v,f){return /^#[0-9a-f]{6}$/i.test(v||"")?v:f}
function safeImage(v){try{const u=new URL(v);return u.protocol==="https:"?u.href:""}catch{return ""}}
function validate(v){
 if(!v||v.schemaVersion!==1||!Array.isArray(v.components)||!Array.isArray(v.events))throw Error("作品格式不受支持。");
 const types=["heading","text","image","piano","button","divider","svg","background"];
 return {schemaVersion:1,id:String(v.id||makeId()).slice(0,80),title:String(v.title||"未命名作品").slice(0,100),theme:["starlight","paper","minimal"].includes(v.theme)?v.theme:"starlight",
 components:v.components.slice(0,100).filter(x=>x&&types.includes(x.type)).map(x=>({id:String(x.id||makeId()).slice(0,80),type:x.type,name:String(x.name||x.type).slice(0,60),content:String(x.content||"").slice(0,3000),image:safeImage(x.image),svgPreset:["heart","star","flower","music","starburst","double","compass","crown","cross","comet"].includes(x.svgPreset)?x.svgPreset:"heart",backgroundPreset:["aurora","stars","sunset","blush","paper"].includes(x.backgroundPreset)?x.backgroundPreset:"aurora",animation:["none","fade","float","pulse","sparkle"].includes(x.animation)?x.animation:"none",color:safeColor(x.color,"#f8edf4"),accent:safeColor(x.accent,"#d9a8bd"),align:["left","center","right"].includes(x.align)?x.align:"left",size:Math.min(64,Math.max(12,Number(x.size)||20)),hidden:x.hidden===true,locked:x.locked===true})),
 events:v.events.slice(0,100).map(x=>({id:String(x.id||makeId()).slice(0,80),trigger:String(x.trigger||"scene.enter"),action:String(x.action||"text.show"),target:String(x.target||"").slice(0,120)}))};
}
function load(){try{const raw=localStorage.getItem(KEY);if(raw)return validate(JSON.parse(raw))}catch(e){console.warn("草稿读取失败",e)}return defaults()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function notify(s){const el=$("#status");el.textContent=s;el.classList.add("visible");clearTimeout(notify.t);notify.t=setTimeout(()=>el.classList.remove("visible"),2200)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(project));notify("草稿已保存在这台设备。")}catch(e){notify("本地存储失败，建议立即导出 JSON。")}}
function saveQuiet(){try{localStorage.setItem(KEY,JSON.stringify(project))}catch(e){console.warn(e)}}
function selected(){return project.components.find(x=>x.id===selectedId)||null}
function block(item,preview){
 const style="color:"+item.color+";text-align:"+item.align+";font-size:"+item.size+"px";
 const body=esc(item.content).replace(/\n/g,"<br>");
 let inner="";
 if(item.type==="heading")inner='<h3 style="font-size:'+item.size+'px">'+body+"</h3>";
 if(item.type==="text")inner="<p>"+body+"</p>";
 if(item.type==="image")inner=item.image?'<img src="'+esc(item.image)+'" alt="'+esc(item.name)+'" loading="lazy">':"<p>请在右侧属性中填写 HTTPS 图片地址。</p>";
 if(item.type==="piano")inner='<div class="piano-placeholder"><b>♫ 钢琴体验</b><span>'+body+'</span><br><small>桌面端使用实体键盘 · 移动端使用触屏琴键</small></div>';
 if(item.type==="button")inner='<span class="preview-cta" style="border-color:'+item.accent+'">'+body+"</span>";
 if(item.type==="divider")inner="<hr>";
 if(item.type==="svg"){const shapes={heart:'<path d="M50 86 14 51C-5 31 12 4 34 17l16 15 16-15c22-13 39 14 20 34Z"/>',star:'<path d="m50 5 12 29 31 2-24 20 8 30-27-17-27 17 8-30L7 36l31-2Z"/>',flower:'<path d="M50 50C20 45 25 10 50 22 75 10 80 45 50 50 80 55 75 90 50 78 25 90 20 55 50 50Z"/><circle cx="50" cy="50" r="8"/>',music:'<path d="M62 14v53a16 16 0 1 1-8-14V26l32-8v39a16 16 0 1 1-8-14V10Z"/>',starburst:'<path d="M50 14 58.7 38 84.2 38.9 63.5 54.6 71.2 79.1 50 64.8 28.8 79.1 36.5 54.6 15.8 38.9 41.3 38Z"/>',double:'<circle cx="43" cy="50" r="37" fill="none"/><circle cx="57" cy="50" r="37" fill="none"/><path d="M50 20 56.7 39.9 77.7 40.6 60.7 53.3 67 73.4 50 61.8 33 73.4 39.3 53.3 22.3 40.6 43.3 39.9Z"/>',compass:'<circle cx="50" cy="50" r="44" fill="none"/><path d="M50 14 65.3 70.9 25.3 41.9 74.7 41.9 34.7 70.9Z"/>',crown:'<circle cx="50" cy="50" r="46" fill="none" stroke-dasharray="2 4"/><path d="M50 16 58.1 37.7 81.3 38.6 62.3 53.1 69.5 75.1 50 62 30.5 75.1 37.7 53.1 18.7 38.6 41.9 37.7Z"/><circle cx="50" cy="50" r="18" fill="none"/>',cross:'<path d="M50 12 70.8 76.3 16.2 36 83.8 36 29.2 76.3Z" fill="none"/><path d="M50 27 55.4 42.5 71.8 43 58.6 53.1 63.3 68.9 50 59.7 36.7 68.9 41.4 53.1 28.2 43 44.6 42.5Z"/>',comet:'<circle cx="50" cy="50" r="44" fill="none" stroke-dasharray="2 4"/><path d="M8 25C19 10 31 8 42 17M50 15 58.4 38.2 83.2 39 62.8 54.4 70.4 78 50 64.2 29.6 78 37.2 54.4 16.8 39 41.6 38.2Z"/><path d="M50 31 61.9 68.2 31 44.9 69 44.9 38.1 68.2Z"/>'};inner='<svg viewBox="0 0 100 100" width="90" height="90" aria-hidden="true" fill="'+item.accent+'" stroke="'+item.accent+'" stroke-width="2">'+(shapes[item.svgPreset]||shapes.starburst)+'</svg>'}
 if(item.type==="background")inner='<div class="background-swatch bg-'+item.backgroundPreset+'"><span>'+esc(item.name)+'</span></div>';
 if(preview)return '<div style="'+style+'" data-animation="'+item.animation+'">'+inner+"</div>";
 return '<div class="canvas-block '+(item.id===selectedId?"selected":"")+'" data-id="'+esc(item.id)+'" style="'+style+'" data-animation="'+item.animation+'" tabindex="0" role="button" aria-label="选择组件：'+esc(item.name)+'">'+inner+"</div>";
}
function render(){ $("#theme-select").value=project.theme;$("#canvas").className="canvas theme-"+project.theme;$("#canvas-inner").innerHTML=project.components.filter(x=>!x.hidden).map(x=>block(x,false)).join("");renderLayers();renderInspector();renderEvents()}
function renderLayers(){
 const host=$("#layers");if(!host)return;
 host.innerHTML=project.components.map((x,i)=>'<div class="layer-row '+(x.id===selectedId?"active ":"")+(x.hidden?"is-hidden ":"")+(x.locked?"is-locked":"")+'" data-layer-id="'+esc(x.id)+'"><button class="layer-select" type="button" data-layer-select="'+esc(x.id)+'"><span class="layer-index">'+(i+1)+'</span><span class="layer-name">'+esc(x.name)+'<small>'+esc(x.type)+'</small></span></button><button type="button" data-layer-action="up" aria-label="上移图层" '+(i===0?"disabled":"")+ '>↑</button><button type="button" data-layer-action="down" aria-label="下移图层" '+(i===project.components.length-1?"disabled":"")+ '>↓</button><button type="button" data-layer-action="visibility" aria-label="'+(x.hidden?"显示":"隐藏")+'图层">'+(x.hidden?"◉":"◎")+'</button><button type="button" data-layer-action="lock" aria-label="'+(x.locked?"解锁":"锁定")+'">'+(x.locked?"🔒":"◇")+'</button><button type="button" data-layer-action="delete" aria-label="删除图层">×</button></div>').join("")||'<p class="helper">画布还没有图层，先从左侧添加组件或素材。</p>';
}
function renderInspector(){
 const x=selected();$("#selection-hint").textContent=x?(x.locked?"已锁定："+x.name:"正在编辑："+x.name):"选择画布中的组件以编辑。";$("#inspector-form").hidden=!x;if(!x)return;$("#inspector-form").querySelectorAll("input,textarea,select,button").forEach(el=>{el.disabled=!!x.locked;});
 $("#prop-name").value=x.name;$("#prop-content").value=x.content;$("#prop-image").value=x.image||"";$("#prop-color").value=x.color;$("#prop-accent").value=x.accent;$("#prop-align").value=x.align;$("#prop-size").value=x.size;$("#size-output").value=x.size+"px";$("#image-field").hidden=x.type!=="image";$("#svg-field").hidden=x.type!=="svg";$("#background-field").hidden=x.type!=="background";$("#prop-svg").value=x.svgPreset;$("#prop-background").value=x.backgroundPreset;$("#prop-animation").value=x.animation;$("#prop-content").parentElement.hidden=x.type==="divider";
}
function opt(v,label,current){return '<option value="'+v+'" '+(v===current?"selected":"")+'>'+label+"</option>"}
function renderEvents(){
 $("#events").innerHTML=project.events.map(x=>'<div class="event-row" data-event-id="'+esc(x.id)+'"><select class="event-trigger" aria-label="触发条件">'+opt("scene.enter","进入场景",x.trigger)+opt("piano.key","弹奏琴键",x.trigger)+opt("piano.sequence.complete","完成指定旋律",x.trigger)+opt("button.click","点击按钮",x.trigger)+opt("timer.elapsed","等待时间结束",x.trigger)+'</select><select class="event-action" aria-label="执行动作">'+opt("text.show","显示文字",x.action)+opt("audio.play","播放音乐",x.action)+opt("scene.reveal","揭晓下一场景",x.action)+opt("effect.play","播放动画效果",x.action)+'</select><input class="event-target" aria-label="目标组件或内容" placeholder="目标组件/内容" value="'+esc(x.target)+'"><button type="button" class="remove-event" aria-label="删除事件">删除</button></div>').join("")||'<p class="helper">还没有事件。添加事件来规划互动流程。</p>';
}
function add(type){
 const names={heading:"新标题",text:"新文字",image:"新图片",piano:"钢琴体验",button:"互动按钮",divider:"分隔线",svg:"SVG 装饰",background:"背景效果"};
 const x={id:makeId(),type,name:names[type],content:type==="piano"?"亲手弹奏，解锁下一段心意。":names[type],image:"",svgPreset:"heart",backgroundPreset:"aurora",animation:"none",color:"#f8edf4",accent:"#d9a8bd",align:"center",size:type==="heading"?30:18};
 project.components.push(x);selectedId=x.id;render();save();
}
function update(field,value){
 const x=selected();if(!x||x.locked)return;
 if(field==="image")x.image=safeImage(value);else if(field==="svgPreset")x.svgPreset=value;else if(field==="backgroundPreset")x.backgroundPreset=value;else if(field==="animation")x.animation=value;
 else if(field==="color"||field==="accent")x[field]=safeColor(value,x[field]);
 else if(field==="size")x.size=Math.min(64,Math.max(12,Number(value)||20));
 else if(field==="align"){if(["left","center","right"].includes(value))x.align=value}
 else if(field==="content")x.content=String(value).slice(0,3000);
 else if(field==="name")x.name=String(value).slice(0,60);
 render();saveQuiet();
}
function move(dir){const current=selected();if(current?.locked)return;const i=project.components.findIndex(x=>x.id===selectedId),j=i+dir;if(i<0||j<0||j>=project.components.length)return;[project.components[i],project.components[j]]=[project.components[j],project.components[i]];render();save()}
function exportJSON(){const url=URL.createObjectURL(new Blob([JSON.stringify(project,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download=(project.title||"piano-letter")+".json";a.click();URL.revokeObjectURL(url);notify("作品配置已导出。")}
function importJSON(file){const r=new FileReader();r.onload=()=>{try{project=validate(JSON.parse(String(r.result)));selectedId=project.components[0]?.id||null;saveQuiet();render();notify("作品导入成功。")}catch(e){notify(e.message||"导入失败，请检查 JSON。")}};r.readAsText(file)}
document.addEventListener("click",e=>{
 const asset=e.target.closest("[data-asset-preset]");if(asset){add("svg");const x=selected();x.svgPreset=asset.dataset.assetPreset;render();save();return}
 const bg=e.target.closest("[data-background-preset]");if(bg){add("background");const x=selected();x.backgroundPreset=bg.dataset.backgroundPreset;render();save();return}
 const addBtn=e.target.closest("[data-add]");if(addBtn)return add(addBtn.dataset.add);
 const layer=e.target.closest("[data-layer-id]");if(layer){const x=project.components.find(v=>v.id===layer.dataset.layerId);if(!x)return;const action=e.target.closest("[data-layer-action]")?.dataset.layerAction;if(action==="visibility"){x.hidden=!x.hidden;render();save();return}if(action==="lock"){x.locked=!x.locked;render();save();return}if(action==="delete"){if(x.locked){notify("请先解锁该图层，再删除。");return}project.components=project.components.filter(v=>v.id!==x.id);if(selectedId===x.id)selectedId=project.components[0]?.id||null;render();save();return}if(action==="up"||action==="down"){selectedId=x.id;move(action==="up"?-1:1);return}selectedId=x.id;render();return}\n const item=e.target.closest(".canvas-block");if(item){const x=project.components.find(v=>v.id===item.dataset.id);if(x&&!x.locked){selectedId=item.dataset.id;render()}}
 const remove=e.target.closest(".remove-event");if(remove){const row=remove.closest("[data-event-id]");project.events=project.events.filter(x=>x.id!==row.dataset.eventId);renderEvents();saveQuiet()}
});
$("#inspector-form").addEventListener("input",e=>{const fields={"prop-name":"name","prop-content":"content","prop-image":"image","prop-color":"color","prop-accent":"accent","prop-align":"align","prop-size":"size","prop-svg":"svgPreset","prop-background":"backgroundPreset","prop-animation":"animation"};const f=fields[e.target.id];if(f)update(f,e.target.value)});
$("#events").addEventListener("change",e=>{const row=e.target.closest("[data-event-id]");if(!row)return;const x=project.events.find(v=>v.id===row.dataset.eventId);if(x&&e.target.classList.contains("event-trigger"))x.trigger=e.target.value;if(x&&e.target.classList.contains("event-action"))x.action=e.target.value;if(x&&e.target.classList.contains("event-target"))x.target=e.target.value.slice(0,120);saveQuiet()});
$("#events").addEventListener("click",e=>{const b=e.target.closest(".remove-event");if(!b)return;const row=b.closest("[data-event-id]");project.events=project.events.filter(x=>x.id!==row.dataset.eventId);renderEvents();saveQuiet()});
$("#theme-select").addEventListener("change",e=>{project.theme=e.target.value;render();save()});
$("#move-up").addEventListener("click",()=>move(-1));$("#move-down").addEventListener("click",()=>move(1));
$("#delete-component").addEventListener("click",()=>{if(selected()?.locked)return;project.components=project.components.filter(x=>x.id!==selectedId);selectedId=project.components[0]?.id||null;render();save()});
$("#add-event").addEventListener("click",()=>{project.events.push({id:makeId(),trigger:"scene.enter",action:"text.show",target:""});renderEvents();saveQuiet()});
$("#export-button").addEventListener("click",exportJSON);$("#import-button").addEventListener("click",()=>$("#import-file").click());
$("#import-file").addEventListener("change",e=>{const f=e.target.files?.[0];if(f)importJSON(f);e.target.value=""});
const previewKeys="ASDFGHJKLQWERTYUIOPZXCVBNM";
let previewSequence="";
let previewAudioContext=null;
function previewEventParts(event){const parts=event.trigger==="piano.sequence.complete"?event.target.split("->").map(v=>v.trim()):["",event.target];return {sequence:parts[0],target:parts[1]||""}}
function previewTarget(target){return project.components.find(x=>x.id===target||x.name===target||x.name.toLowerCase()===target.toLowerCase())}
function previewTone(letter){try{const AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext)return;previewAudioContext ||= new AudioContext();if(previewAudioContext.state==="suspended")previewAudioContext.resume();const osc=previewAudioContext.createOscillator(),gain=previewAudioContext.createGain();const index=previewKeys.indexOf(letter);osc.frequency.value=220*Math.pow(2,Math.max(0,index)/12);gain.gain.setValueAtTime(.0001,previewAudioContext.currentTime);gain.gain.exponentialRampToValueAtTime(.12,previewAudioContext.currentTime+.015);gain.gain.exponentialRampToValueAtTime(.0001,previewAudioContext.currentTime+.45);osc.connect(gain);gain.connect(previewAudioContext.destination);osc.start();osc.stop(previewAudioContext.currentTime+.46)}catch(e){console.warn("预览音频不可用",e)}}
function runPreviewAction(event){const parts=previewEventParts(event);const target=previewTarget(parts.target);if(event.action==="text.show"&&target){const el=$("#preview-content").querySelector('[data-preview-id="'+target.id+'"]');if(el){el.hidden=false;el.classList.remove("event-replay");void el.offsetWidth;el.classList.add("event-replay")}}
if(event.action==="scene.reveal"){if(target){const el=$("#preview-content").querySelector('[data-preview-id="'+target.id+'"]');if(el)el.hidden=false}else $("#preview-content").querySelectorAll("[data-preview-hidden]").forEach(el=>el.hidden=false)}
if(event.action==="effect.play"&&target){const el=$("#preview-content").querySelector('[data-preview-id="'+target.id+'"]');if(el){el.classList.remove("event-burst");void el.offsetWidth;el.classList.add("event-burst")}}
if(event.action==="audio.play")previewTone("A")}
function dispatchPreviewKey(letter){if(!/^[A-Z]$/.test(letter))return;$("#preview-content").querySelectorAll("[data-piano-key]").forEach(k=>k.classList.toggle("is-pressed",k.dataset.pianoKey===letter));project.events.filter(x=>x.trigger==="piano.key").forEach(runPreviewAction);previewTone(letter);previewSequence=(previewSequence+letter).slice(-40);project.events.filter(x=>x.trigger==="piano.sequence.complete"&&previewEventParts(x).sequence&&previewSequence.endsWith(previewEventParts(x).sequence.toUpperCase())).forEach(runPreviewAction)}
$("#preview-button").addEventListener("click",()=>{$("#preview-content").innerHTML=project.components.filter(x=>!x.hidden).map(x=>'<div data-preview-id="'+esc(x.id)+'" '+(x.type==="text"?'data-preview-hidden':'')+'>'+block(x,true)+'</div>').join("")+'<section class="runtime-piano"><p>弹奏区 · 点击琴键，或使用电脑实体键盘</p><div class="runtime-keys">'+[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(k=>'<button type="button" data-piano-key="'+k+'">'+k+'</button>').join("")+'</div><small>完成旋律事件时，目标填写字母序列；也可写作 ILOVEYOU -> 最终告白，将右侧组件设为揭晓目标。</small></section>';$("#preview-content").querySelectorAll("[data-preview-hidden]").forEach(el=>el.hidden=true);$("#preview-content").querySelectorAll(".preview-cta").forEach(el=>el.addEventListener("click",()=>project.events.filter(x=>x.trigger==="button.click").forEach(runPreviewAction)));$("#preview-content").querySelectorAll("[data-piano-key]").forEach(el=>el.addEventListener("click",()=>dispatchPreviewKey(el.dataset.pianoKey)));project.events.filter(x=>x.trigger==="scene.enter").forEach(runPreviewAction);previewSequence="";$("#preview-dialog").showModal()});
document.addEventListener("keydown",e=>{if(!$("#preview-dialog").open||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key.toUpperCase();if(previewKeys.includes(k)){e.preventDefault();dispatchPreviewKey(k)}});

$("#close-preview").addEventListener("click",()=>$("#preview-dialog").close());
render();
})();