const S={user:null,
events:[{id:1,title:"Durga Puja Celebration",type:"Festival",date:"2026-10-18",venue:"Community Hall, Kolkata",cap:150,budget:200000,reg:["Riya","Arjun","Meera"]},
{id:2,title:"Annual College Fest",type:"College fest",date:"2026-12-05",venue:"Brainware University Ground",cap:3,budget:120000,reg:["Sana","Dev"]},
{id:3,title:"Sharma Wedding Reception",type:"Wedding",date:"2027-01-22",venue:"Lake View Banquet",cap:200,budget:450000,reg:[]}],
vendors:[{id:1,name:"Annapurna Caterers",cat:"Catering",phone:"98300 11122"},{id:2,name:"Rang Decorators",cat:"Decoration",phone:"98310 22233"},{id:3,name:"SoundWave Systems",cat:"Sound",phone:"98320 33344"}],
expenses:[{ev:1,cat:"Decoration",amt:60000},{ev:1,cat:"Catering",amt:90000},{ev:2,cat:"Sound",amt:35000},{ev:3,cat:"Venue",amt:150000}],
tasks:[{ev:1,t:"Book idol and pandal",d:true},{ev:1,t:"Confirm cultural programme",d:false},{ev:2,t:"Finalise artist lineup",d:false},{ev:2,t:"Print passes",d:false},{ev:3,t:"Send invitations",d:true}]};
const $=s=>document.querySelector(s),inr=n=>"₹"+n.toLocaleString("en-IN");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const evName=id=>(S.events.find(e=>e.id==id)||{}).title||"";
const evOpts=()=>S.events.map(e=>`<option value="${e.id}">${esc(e.title)}</option>`).join("");
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";setTimeout(()=>t.style.display="none",2200)}
const TABS={Admin:["Dashboard","Events","Registration","Vendors","Budget","Tasks"],Organiser:["Dashboard","Events","Registration","Vendors","Budget","Tasks"],Attendee:["Events","Registration"]};
let tab="";
$("#go").onclick=()=>{S.user={name:$("#name").value.trim()||"Guest",role:$("#role").value};$("#login").style.display="none";$("#app").style.display="block";$("#who").textContent=S.user.name+" ("+S.user.role+")";tab=TABS[S.user.role][0];draw()};
$("#out").onclick=()=>{$("#app").style.display="none";$("#login").style.display="block"};
function draw(){$("#nav").innerHTML=TABS[S.user.role].map(t=>`<button class="${t==tab?"on":""}" data-t="${t}">${t}</button>`).join("");
document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>{tab=b.dataset.t;draw()});
$("#view").innerHTML=V[tab]();if(B[tab])B[tab]()}
const canEdit=()=>S.user.role!="Attendee";
const V={
Dashboard(){const reg=S.events.reduce((a,e)=>a+e.reg.length,0),sp=S.expenses.reduce((a,e)=>a+e.amt,0),pend=S.tasks.filter(t=>!t.d).length;
const up=[...S.events].sort((a,b)=>a.date>b.date?1:-1).map(e=>`<tr><td>${esc(e.title)}</td><td>${e.date}</td><td>${e.reg.length}/${e.cap}</td></tr>`).join("");
return `<h1>Dashboard</h1><div class="grid"><div class="stat"><b>${S.events.length}</b><span>Events</span></div><div class="stat"><b>${reg}</b><span>Registrations</span></div><div class="stat"><b>${inr(sp)}</b><span>Spent so far</span></div><div class="stat"><b>${pend}</b><span>Pending tasks</span></div></div><h3>Events by date</h3><div class="wrap"><table><tr><th>Event</th><th>Date</th><th>Seats filled</th></tr>${up}</table></div>`},
Events(){const rows=S.events.map(e=>`<tr><td>${esc(e.title)}</td><td>${esc(e.type)}</td><td>${e.date}</td><td>${esc(e.venue)}</td><td>${e.reg.length}/${e.cap}</td>${canEdit()?`<td><button class="btn alt" data-del="${e.id}">Delete</button></td>`:""}</tr>`).join("");
const f=canEdit()?`<form class="card" id="evf"><h3>Add event</h3><div class="row"><div><label for="t">Title</label><input id="t" required></div><div><label for="ty">Type</label><select id="ty"><option>Festival</option><option>Wedding</option><option>College fest</option><option>Cultural programme</option></select></div><div><label for="d">Date</label><input id="d" type="date" required></div><div><label for="v">Venue</label><input id="v" required></div><div><label for="c">Capacity</label><input id="c" type="number" min="1" required></div><div><label for="b">Budget (₹)</label><input id="b" type="number" min="0" required></div></div><p><button class="btn">Save event</button></p></form>`:"";
return `<h1>Events</h1><div class="wrap"><table><tr><th>Title</th><th>Type</th><th>Date</th><th>Venue</th><th>Seats</th>${canEdit()?"<th></th>":""}</tr>${rows}</table></div>${f}`},
Registration(){return `<h1>Registration</h1><form class="card" id="rgf"><div class="row"><div><label for="re">Event</label><select id="re">${evOpts()}</select></div><div><label for="rn">Attendee name</label><input id="rn" value="${S.user.role=="Attendee"?esc(S.user.name):""}" required></div></div><p><button class="btn">Register</button></p></form><div id="rl"></div>`},
Vendors(){const rows=S.vendors.map(v=>`<tr><td>${esc(v.name)}</td><td>${esc(v.cat)}</td><td>${esc(v.phone)}</td></tr>`).join("");
return `<h1>Vendors</h1><div class="wrap"><table><tr><th>Name</th><th>Category</th><th>Phone</th></tr>${rows}</table></div><form class="card" id="vf"><h3>Add vendor</h3><div class="row"><div><label for="vn">Name</label><input id="vn" required></div><div><label for="vc">Category</label><select id="vc"><option>Catering</option><option>Decoration</option><option>Sound</option><option>Photography</option></select></div><div><label for="vp">Phone</label><input id="vp" required></div></div><p><button class="btn">Save vendor</button></p></form>`},
Budget(){const cards=S.events.map(e=>{const sp=S.expenses.filter(x=>x.ev==e.id).reduce((a,x)=>a+x.amt,0),left=e.budget-sp,p=Math.min(100,Math.round(sp/e.budget*100));
return `<div class="stat" style="margin-bottom:.8rem"><h3>${esc(e.title)}</h3><div class="bar"><i style="width:${p}%"></i></div><p>${inr(sp)} spent of ${inr(e.budget)} · <b class="${left<0?"over":"good"}">${left<0?inr(-left)+" over budget":inr(left)+" left"}</b></p></div>`}).join("");
return `<h1>Budget and expenses</h1>${cards}<form class="card" id="xf"><h3>Add expense</h3><div class="row"><div><label for="xe">Event</label><select id="xe">${evOpts()}</select></div><div><label for="xc">Category</label><input id="xc" required></div><div><label for="xa">Amount (₹)</label><input id="xa" type="number" min="1" required></div></div><p><button class="btn">Save expense</button></p></form>`},
Tasks(){const rows=S.tasks.map((t,i)=>`<label class="task ${t.d?"done":""}" style="margin:0;color:var(--ink)"><input type="checkbox" data-i="${i}" ${t.d?"checked":""}><span>${esc(t.t)} <small style="color:var(--muted)">(${esc(evName(t.ev))})</small></span></label>`).join("");
const dn=S.tasks.filter(t=>t.d).length;
return `<h1>Tasks</h1><p>${dn} of ${S.tasks.length} completed</p><div class="bar"><i style="width:${S.tasks.length?dn/S.tasks.length*100:0}%"></i></div>${rows}<form class="card" id="tf"><h3>Add task</h3><div class="row"><div><label for="te">Event</label><select id="te">${evOpts()}</select></div><div><label for="tt">Task</label><input id="tt" required></div></div><p><button class="btn">Save task</button></p></form>`}};
const B={
Events(){document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{S.events=S.events.filter(e=>e.id!=b.dataset.del);toast("Event deleted");draw()});
const f=$("#evf");if(f)f.onsubmit=e=>{e.preventDefault();S.events.push({id:Date.now(),title:$("#t").value,type:$("#ty").value,date:$("#d").value,venue:$("#v").value,cap:+$("#c").value,budget:+$("#b").value,reg:[]});toast("Event saved");draw()}},
Registration(){const list=()=>{$("#rl").innerHTML=S.events.map(e=>`<p><b>${esc(e.title)}</b> – ${e.reg.length}/${e.cap} seats${e.reg.length?": "+e.reg.map(esc).join(", "):""}</p>`).join("")};list();
$("#rgf").onsubmit=e=>{e.preventDefault();const ev=S.events.find(x=>x.id==$("#re").value),n=$("#rn").value.trim();
if(ev.reg.length>=ev.cap)return toast("This event is full. Pick another event.");
if(ev.reg.includes(n))return toast(n+" is already registered.");ev.reg.push(n);toast("Registered for "+ev.title);list()}},
Vendors(){$("#vf").onsubmit=e=>{e.preventDefault();S.vendors.push({id:Date.now(),name:$("#vn").value,cat:$("#vc").value,phone:$("#vp").value});toast("Vendor saved");draw()}},
Budget(){$("#xf").onsubmit=e=>{e.preventDefault();S.expenses.push({ev:+$("#xe").value,cat:$("#xc").value,amt:+$("#xa").value});toast("Expense saved");draw()}},
Tasks(){document.querySelectorAll(".task input").forEach(c=>c.onchange=()=>{S.tasks[c.dataset.i].d=c.checked;draw()});
$("#tf").onsubmit=e=>{e.preventDefault();S.tasks.push({ev:+$("#te").value,t:$("#tt").value,d:false});toast("Task saved");draw()}}};
