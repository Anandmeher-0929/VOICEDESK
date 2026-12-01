const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const D=[
{id:'CMP-1048',t:'Street light not working',c:'Infrastructure',d:'2026-11-28',p:'High',s:3,l:'MG Road, Ward 12',u:'Ravi Kumar',r:'Electrician assigned. Repair scheduled within 48 hours.'},
{id:'CMP-1047',t:'Water supply interruption',c:'Utilities',d:'2026-11-26',p:'High',s:2,l:'Gandhi Nagar, Block C',u:'Anita Rao',r:'Engineer team assigned to inspect the pipeline.'},
{id:'CMP-1043',t:'Garbage not collected',c:'Sanitation',d:'2026-11-22',p:'Medium',s:4,l:'Lake View Colony',u:'Ravi Kumar',r:'Collection completed and schedule corrected.'},
{id:'CMP-1039',t:'Pothole near bus stand',c:'Infrastructure',d:'2026-11-18',p:'High',s:1,l:'Central Bus Stand',u:'Suresh P',r:'Complaint reviewed. Awaiting crew allocation.'},
{id:'CMP-1035',t:'Noise from construction at night',c:'Public Safety',d:'2026-11-15',p:'Low',s:0,l:'Park Avenue',u:'Meena Iyer',r:'Awaiting review by administrator.'},
{id:'CMP-1031',t:'Broken classroom benches',c:'Education',d:'2026-11-10',p:'Medium',s:4,l:'Govt. High School',u:'Ravi Kumar',r:'12 new benches installed.'},
{id:'CMP-1027',t:'Billing error on electricity bill',c:'Utilities',d:'2026-11-05',p:'Medium',s:3,l:'Online',u:'Kiran Das',r:'Billing department is recalculating the charges.'},
{id:'CMP-1022',t:'Stray dog menace',c:'Public Safety',d:'2026-10-29',p:'Low',s:4,l:'Sunrise Apartments',u:'Anita Rao',r:'Animal control visited and resolved.'}];
const STORE='voicedesk-complaints';
try{const saved=JSON.parse(localStorage.getItem(STORE)||'[]');if(Array.isArray(saved))D.push(...saved.filter(x=>x&&x.id&&!D.some(d=>d.id===x.id)))}catch{}
const ST=['Submitted','Reviewed','Assigned','In Progress','Resolved'],PR={Low:1,Medium:2,High:3};
const stat=s=>s<3?'Pending':s==3?'In Progress':'Resolved';
const bc={Pending:'warn','In Progress':'info',Resolved:'ok',High:'bad',Medium:'warn',Low:'ok'};
const badge=x=>`<span class="badge ${bc[x]}">${x}</span>`;
const cnt=s=>D.filter(x=>stat(x.s)==s).length;
function toast(m,t='ok'){const c=$('#toasts')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'toasts'}));const e=document.createElement('div');e.className='toast '+t;e.setAttribute('role','status');e.textContent=m;c.append(e);setTimeout(()=>e.remove(),3200)}
function modal(h){$('.ov')?.remove();const m=document.createElement('div');m.className='ov';m.innerHTML=`<div class="mod card" role="dialog" aria-modal="true">${h}</div>`;m.onclick=e=>{if(e.target==m||e.target.closest('[data-x]'))m.remove()};document.body.append(m);return m}
document.addEventListener('keydown',e=>e.key=='Escape'&&$('.ov')?.remove());
const B=document.body.dataset,role=B.app;
/* shell */
if(role){
const nav=role=='admin'?[['admin.html','Dashboard','▦','admin'],['manage.html','Manage Complaints','☰','manage'],['profile.html','Profile','☺','profile']]:[['dashboard.html','Dashboard','▦','dashboard'],['submit.html','Submit Complaint','＋','submit'],['complaints.html','My Complaints','☰','complaints'],['track.html','Track Complaint','◎','track'],['profile.html','Profile','☺','profile']];
$('#side').innerHTML=`<a class="logo" href="index.html"><span class="lg">V</span>VOICEDESK <small>${role=='admin'?'ADMIN':'USER'}</small></a><nav aria-label="Main">${nav.map(n=>`<a href="${n[0]}" class="${B.page==n[3]?'on':''}"><i>${n[2]}</i>${n[1]}</a>`).join('')}</nav><a href="login.html"><i>⎋</i>Logout</a>`;
const N=['Complaint CMP-1048 moved to In Progress','New remark added on CMP-1047','CMP-1043 has been resolved'];
$('#top').innerHTML=`<button class="burger" id="bg" aria-label="Toggle menu">☰</button><div class="sr"><input id="gs" placeholder="Search complaints and press Enter…" aria-label="Search"></div><div class="tr"><div class="dd"><button class="ic" id="bell" aria-label="Notifications">🔔<b>3</b></button><div class="ddm" id="bm" hidden>${N.map(n=>`<div>${n}</div>`).join('')}</div></div><a class="av" href="profile.html" aria-label="Profile">${role=='admin'?'AD':'RK'}</a></div>`;
$('#bg').onclick=()=>$('#side').classList.toggle('open');
$('#bell').onclick=e=>{e.stopPropagation();$('#bm').hidden=!$('#bm').hidden};document.addEventListener('click',()=>$('#bm')&&($('#bm').hidden=true));
$('#gs').onkeydown=e=>e.key=='Enter'&&(location.href=(role=='admin'?'manage':'complaints')+'.html#'+encodeURIComponent(e.target.value));
}
/* helpers */
function stats(items){$('#stats').innerHTML=items.map(i=>`<a href="${role=='admin'?'manage':'complaints'}.html" class="card stat hov"><i style="background:${i[3]}">${i[2]}</i><div><small>${i[0]}</small><h2 data-n="${i[1]}">0</h2></div></a>`).join('');
$$('[data-n]').forEach(e=>{const n=+e.dataset.n;let v=0;const t=setInterval(()=>{v+=Math.max(1,Math.ceil(n/40));if(v>=n){v=n;clearInterval(t)}e.textContent=v.toLocaleString()},25)})}
function bars(el,l,v){const m=Math.max(...v);$(el).innerHTML=l.map((x,i)=>`<div><b data-h="${v[i]/m*100}">${v[i]}</b>${x}</div>`).join('');setTimeout(()=>$$(el+' b').forEach(b=>b.style.height=b.dataset.h+'%'),100)}
function donut(el){const a=[cnt('Pending'),cnt('In Progress'),cnt('Resolved')],t=D.length,c=['#d98a06','#2554e8','#14b8a6'];let p=0;
const g=a.map((x,i)=>{const s=p;p+=x/t*100;return `${c[i]} ${s}% ${p}%`}).join(',');
$(el).innerHTML=`<div class="donut" style="background:conic-gradient(${g})"><span>${t}</span></div><div class="lg2">${['Pending','In Progress','Resolved'].map((n,i)=>`<span><i style="background:${c[i]}"></i>${n} (${a[i]})</span>`).join('')}</div>`}
const rows=a=>a.map(x=>`<tr><td><b>${x.id}</b></td><td>${x.t}</td><td>${x.c}</td><td>${x.d}</td><td>${badge(x.p)}</td><td>${badge(stat(x.s))}</td>`).join('</tr>')+'</tr>';
function view(id){const x=D.find(d=>d.id==id),adm=role=='admin';
const m=modal(`<div class="row"><h2>${x.id}</h2><button class="btn b3 sm" data-x aria-label="Close">✕</button></div><h3 style="margin-top:8px">${x.t}</h3><div class="kv"><div><small>Category</small>${x.c}</div><div><small>Location</small>${x.l}</div><div><small>Submitted</small>${x.d}</div><div><small>By</small>${x.u}</div></div>
${adm?`<div class="field"><label for="ms">Status</label><select id="ms"><option>Pending</option><option>In Progress</option><option>Resolved</option></select></div><div class="field"><label for="mp">Priority</label><select id="mp"><option>Low</option><option>Medium</option><option>High</option></select></div><div class="field"><label for="mr">Administrator remarks</label><textarea id="mr" rows="3">${x.r}</textarea></div><button class="btn b1 full" id="sv">Save changes</button>`:`<p>${badge(x.p)} ${badge(stat(x.s))}</p><div class="rm" style="margin:14px 0"><b>Admin remarks:</b> ${x.r}</div><a class="btn b1 full" href="track.html#${x.id}">Track progress</a>`}`);
if(adm){$('#ms',m).value=stat(x.s);$('#mp',m).value=x.p;$('#sv',m).onclick=()=>{x.s={Pending:Math.min(x.s,2)||1,'In Progress':3,Resolved:4}[$('#ms',m).value];x.p=$('#mp',m).value;x.r=$('#mr',m).value;m.remove();table();toast('Complaint '+x.id+' updated successfully')}}}
function table(){const q=$('#q').value.toLowerCase(),f=$('#fs').value,o=$('#so').value;
const r=D.filter(x=>(x.id+x.t+x.c+x.u).toLowerCase().includes(q)&&(!f||stat(x.s)==f)).sort((a,b)=>o=='old'?a.d.localeCompare(b.d):o=='pri'?PR[b.p]-PR[a.p]:b.d.localeCompare(a.d));
$('#tb').innerHTML=r.map(x=>`<tr><td><b>${x.id}</b></td><td>${x.t}</td><td>${x.c}</td><td>${x.d}</td><td>${badge(x.p)}</td><td>${badge(stat(x.s))}</td><td><button class="btn b3 sm" data-v="${x.id}">View</button></td></tr>`).join('')||'<tr><td colspan="7" class="empty">No complaints match your search.</td></tr>'}
/* validation */
const R={req:v=>v.trim()?'':'This field is required.',email:v=>/^\S+@\S+\.\S+$/.test(v)?'':'Enter a valid email address.',phone:v=>/^\d{10}$/.test(v)?'':'Enter a 10-digit phone number.',pass:v=>v.length>=8?'':'Password must be at least 8 characters.',min:v=>v.trim().length>=20?'':'Please describe in at least 20 characters.'};
function valid(f){let ok=true;$$('[data-r]',f).forEach(i=>{let m=R[i.dataset.r](i.value);if(i.dataset.r=='match'||i.dataset.m)m=i.value==$('#'+i.dataset.m).value?'':'Passwords do not match.';
let e=i.parentElement.querySelector('.err');if(!e){e=document.createElement('div');e.className='err';i.parentElement.append(e)}e.textContent=m;i.classList.toggle('bad-i',!!m);i.setAttribute('aria-invalid',!!m);if(m)ok=false});return ok}
$$('form[data-ok]').forEach(f=>{f.noValidate=true;f.onsubmit=e=>{e.preventDefault();if(!valid(f))return toast('Please fix the highlighted fields.','bad');
if(f.id==='complaint-form'){const next=Math.max(1048,...D.map(x=>Number((x.id||'').replace('CMP-',''))||0))+1,id='CMP-'+next;const p=$$('input[name="p"]',f).findIndex(i=>i.checked);const x={id,t:$('#t',f).value.trim(),c:$('#c',f).value,d:new Date().toISOString().slice(0,10),p:['Low','Medium','High'][Math.max(0,p)],s:0,l:$('#l',f).value.trim(),u:'You',r:'Your complaint has been submitted and is awaiting review.',description:$('#d',f).value.trim()};D.push(x);try{localStorage.setItem(STORE,JSON.stringify(D.filter(v=>!D.some(seed=>seed.id===v.id&&seed!==v))))}catch{}location.href='track.html#'+id;return}
toast(f.dataset.ok);const go=f.dataset.go;if(go)setTimeout(()=>location.href=go=='auto'?($('#em').value.startsWith('admin')?'admin.html':'dashboard.html'):go,1000);else f.reset()};
f.addEventListener('input',e=>e.target.dataset.r&&valid(f))});
$$('.pw').forEach(b=>b.onclick=()=>{const i=$('#'+b.dataset.t);i.type=i.type=='password'?'text':'password'});
/* pages */
const P={
dashboard(){stats([['Total Complaints',D.length,'📋','#e1eaff'],['Pending',cnt('Pending'),'⏳','#fdf0d5'],['In Progress',cnt('In Progress'),'🔧','#e1eaff'],['Resolved',cnt('Resolved'),'✅','#dcf7ee']]);bars('#bars',['Jun','Jul','Aug','Sep','Oct','Nov'],[12,18,9,22,16,28]);donut('#donut');$('#tb').innerHTML=rows(D.slice(0,5))},
admin(){stats([['Total Users',248,'👥','#e1eaff'],['Total Complaints',D.length+156,'📋','#e1eaff'],['Pending',cnt('Pending')+41,'⏳','#fdf0d5'],['In Progress',cnt('In Progress')+38,'🔧','#e1eaff'],['Resolved',cnt('Resolved')+84,'✅','#dcf7ee']]);bars('#bars',['Infra','Utility','Sanit.','Safety','Edu'],[58,47,39,26,18]);donut('#donut');$('#tb').innerHTML=rows(D.slice(0,6))},
complaints(){q.value=decodeURIComponent(location.hash.slice(1));['q','fs','so'].forEach(i=>$('#'+i).oninput=table);table();$('#tb').onclick=e=>e.target.dataset.v&&view(e.target.dataset.v)},
manage(){P.complaints()},
track(){const go=()=>{const x=D.find(d=>d.id==$('#tid').value.trim().toUpperCase());$('#res').innerHTML=x?`<div class="card"><div class="row"><h2>${x.id} · ${x.t}</h2>${badge(stat(x.s))}</div><div class="kv"><div><small>Category</small>${x.c}</div><div><small>Location</small>${x.l}</div><div><small>Submitted</small>${x.d}</div><div><small>Priority</small>${badge(x.p)}</div></div><div class="tl">${ST.map((s,i)=>`<div class="${i<x.s?'d':i==x.s?'c':''}">${s}</div>`).join('')}</div><div class="rm"><b>Administrator remarks</b><br>${x.r}</div></div>`:`<div class="card empty">No complaint found for that ID. Try CMP-1048.</div>`};
$('#ts').onclick=go;$('#tid').onkeydown=e=>e.key=='Enter'&&go();$('#tid').value=decodeURIComponent(location.hash.slice(1))||'CMP-1048';go()},
submit(){const d=$('#drop'),f=$('#file');d.onclick=()=>f.click();f.onchange=()=>d.textContent=f.files.length?'📎 '+[...f.files].map(x=>x.name).join(', '):'Click to upload images or documents'},
index(){$$('[data-n]').forEach(e=>{const n=+e.dataset.n;let v=0;const t=setInterval(()=>{v+=Math.ceil(n/50);if(v>=n){v=n;clearInterval(t)}e.textContent=v.toLocaleString()+(e.dataset.s||'')},30)});$('#bm').onclick=()=>$('#nl').classList.toggle('open')}};
P[B.page]?.();
