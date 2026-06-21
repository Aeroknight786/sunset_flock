(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function a(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=a(n);fetch(n.href,r)}})();(function(){const e="/api/v1",t="sunset_flock_state_v1",i="venue_barrel_room",n="the-barrel-room-koramangala",r="123456",o=u=>JSON.parse(JSON.stringify(u)),m=()=>new Date().toISOString(),v=(u,l)=>new Date(new Date(u).getTime()+l*6e4).toISOString(),p={id:i,name:"The Barrel Room",slug:n,address:"12, 80 Feet Road, Koramangala 4th Block",city:"Bengaluru",state:"Karnataka",pincode:"560034",phone:"9876543210",email:"ops@barrelroom.co",gstin:"29AABCU9603R1ZX",licenceType:"LICENSED_BAR",depositPercent:75,isQueueOpen:!0,tableReadyWindowMin:10,maxQueueSize:200,brandConfig:{displayName:"The Barrel Room",shortName:"Barrel Room",tagline:"Queue - Pre-order - Pay",themeKey:"default"},featureConfig:{guestQueue:!0,preOrder:!0,partyShare:!0,seatedOrdering:!0,finalPayment:!0,staffConsole:!0,adminConsole:!0,flowLog:!0,historyTab:!0,refunds:!0,offlineSettle:!0,bulkClear:!0,guestAccess:!0},uiConfig:{landingMode:"venue",defaultGuestTray:"menu",showContinueEntry:!0,showQueuePosition:!0,supportCopy:"Join the queue, pre-order before seating, and settle the balance once the table is live."},opsConfig:{queueDispatchMode:"AUTO_TABLE",tableSourceMode:"MANUAL",joinConfirmationMode:"WEB_ONLY",readyNotificationChannels:["WEB"],readyReminderEnabled:!1,readyReminderOffsetMin:1,expiryNotificationEnabled:!1,guestWaitFormula:"LEGACY_TURN_HEURISTIC",waitEstimateDecayEnabled:!0,waitEstimateBaseMin:3,waitEstimateStepMin:5,waitEstimateMaxMin:30,contentMode:"DEFAULT"}},g=[{id:"cat_drinks",name:"Drinks",sortOrder:1,items:[P("item_kingfisher","Kingfisher Premium 650ml","",27500,18,!0,!0,1),P("item_old_monk_cola","Old Monk + Cola","",32e3,18,!0,!0,2),P("item_craft_ipa","Craft IPA (500ml)","",42500,18,!0,!0,3),P("item_fresh_lime_soda","Fresh Lime Soda","",9e3,5,!0,!1,4)]},{id:"cat_starters",name:"Starters",sortOrder:2,items:[P("item_chicken_65","Chicken 65","",28e3,5,!1,!1,1),P("item_paneer_tikka","Paneer Tikka","",24e3,5,!0,!1,2),P("item_nachos_salsa","Nachos with Salsa","",18e3,5,!0,!1,3)]}],T=[{id:"staff_owner",name:"Arjun Sharma",phone:"9000000001",role:"OWNER",venueId:i},{id:"staff_manager",name:"Priya Nair",phone:"9000000002",role:"MANAGER",venueId:i},{id:"staff_floor",name:"Rahul D",phone:"9000000003",role:"STAFF",venueId:i}],A=[d("table_t1","T1",2,"Bar"),d("table_t2","T2",2,"Bar"),d("table_t3","T3",4,"Indoor"),d("table_t4","T4",4,"Indoor"),d("table_t5","T5",4,"Indoor"),d("table_t6","T6",6,"Indoor"),d("table_r1","R1",4,"Rooftop"),d("table_r2","R2",4,"Rooftop"),d("table_r3","R3",6,"Rooftop"),d("table_r4","R4",8,"Rooftop")];function P(u,l,b,f,h,D,y,w){return{id:u,categoryId:"",name:l,description:b,priceExGst:f,gstPercent:h,isVeg:D,isAlcohol:y,isAvailable:!0,sortOrder:w}}function d(u,l,b,f){return{id:u,venueId:i,label:l,capacity:b,section:f,status:"FREE"}}function k(){const u=new Date(Date.now()-72e4).toISOString(),l={id:"entry_seed_maya",venueId:i,venueSlug:n,guestName:"Maya Rao",guestPhone:"9876500001",partySize:2,seatingPreference:"FIRST_AVAILABLE",guestNotes:"Prefers bar seating if available.",status:"WAITING",position:1,estimatedWaitMin:3,waitEstimateFloorMin:3,waitEstimateStartedAt:u,otp:"184921",displayRef:"BR-001",guestToken:"guest_entry_seed_maya",joinedAt:u,createdAt:u,updatedAt:u,notifiedAt:null,tableReadyDeadlineAt:null,tableReadyExpiredAt:null,tableId:null,depositPaid:0,preOrderTotal:0,finalPaid:0,completedAt:null},b=N(l);return{version:1,venueOverrides:{},entries:[l],tables:o(A),orders:[],partySessions:{[b.id]:b},activity:{[l.id]:[_("QUEUE_JOINED","Guest joined queue.",u)]},tableEvents:[],counters:{entry:2,order:1,session:2,participant:2,table:11,category:3,item:8}}}function B(){try{const l=JSON.parse(localStorage.getItem(t)||"null");if(l&&l.version===1)return L(l),l}catch{localStorage.removeItem(t)}const u=k();return V(u),u}function V(u){localStorage.setItem(t,JSON.stringify(u))}function G(u){const l={...o(p),...o(u.venueOverrides||{})};return l.brandConfig={...p.brandConfig,...u.venueOverrides?.brandConfig||{}},l.featureConfig={...p.featureConfig,...u.venueOverrides?.featureConfig||{}},l.uiConfig={...p.uiConfig,...u.venueOverrides?.uiConfig||{}},l.opsConfig={...p.opsConfig,...u.venueOverrides?.opsConfig||{}},l.config={brandConfig:l.brandConfig,featureConfig:l.featureConfig,uiConfig:l.uiConfig,opsConfig:l.opsConfig},l.menuCategories=o(g).map(b=>({...b,items:b.items.map(f=>({...f,categoryId:b.id}))})),l.contentBlocks=[],l}function Y(u){const l=G(u);return{id:l.id,name:l.name,slug:l.slug,city:l.city,address:l.address,depositPercent:l.depositPercent,isQueueOpen:l.isQueueOpen,brandConfig:l.brandConfig,featureConfig:l.featureConfig,uiConfig:l.uiConfig,opsConfig:l.opsConfig,config:l.config}}function N(u){return{id:`party_${u.id}`,venueId:i,queueEntryId:u.id,joinToken:`join_${u.id}`,status:"ACTIVE",queueStatus:u.status,createdAt:u.createdAt,updatedAt:u.updatedAt,participants:[{id:`participant_${u.id}_host`,displayName:u.guestName,isHost:!0,joinedAt:u.createdAt}],bucket:[]}}function M(u,l){let b=Object.values(u.partySessions).find(f=>f.queueEntryId===l.id);return b||(b=N(l),u.partySessions[b.id]=b),b.queueStatus=l.status,b.updatedAt=m(),b}function _(u,l,b=m()){return{id:`act_${Math.random().toString(36).slice(2)}`,type:u,message:l,createdAt:b}}function q(u,l,b,f){u.activity[l]=u.activity[l]||[],u.activity[l].unshift(_(b,f))}function L(u){u.entries.filter(b=>b.status==="WAITING"||b.status==="NOTIFIED").sort((b,f)=>new Date(b.joinedAt).getTime()-new Date(f.joinedAt).getTime()).forEach((b,f)=>{b.position=f+1,b.status==="WAITING"&&(b.estimatedWaitMin=Math.max(3,3+f*5))})}function C(u,l){const b=u.entries.find(f=>f.id===l);if(!b)throw be("Queue entry not found");return b}function I(u,l){const b=u.tables.find(f=>f.id===l);if(!b)throw be("Table not found");return b}function O(u,l){const b=l.tableId&&u.tables.find(D=>D.id===l.tableId)||null,f=u.orders.filter(D=>D.queueEntryId===l.id),h=M(u,l);return{...o(l),table:b?o(b):null,orders:o(f),partySession:{id:h.id,joinToken:h.joinToken}}}function z(u){return L(u),u.entries.filter(l=>["WAITING","NOTIFIED","SEATED"].includes(l.status)).sort((l,b)=>{const f={NOTIFIED:0,WAITING:1,SEATED:2};return(f[l.status]??9)-(f[b.status]??9)||(l.position||99)-(b.position||99)||new Date(l.joinedAt).getTime()-new Date(b.joinedAt).getTime()}).map(l=>O(u,l))}function se(u){return u.entries.filter(l=>["COMPLETED","CANCELLED","NO_SHOW"].includes(l.status)).sort((l,b)=>new Date(b.completedAt||b.updatedAt).getTime()-new Date(l.completedAt||l.updatedAt).getTime()).map(l=>O(u,l))}function ea(u){for(const l of g){const b=l.items.find(f=>f.id===u);if(b)return b}throw be("Menu item not found")}function bs(u){const l=ea(u.menuItemId),b=Math.max(1,Number(u.quantity||1)),f=l.priceExGst+Math.round(l.priceExGst*((l.gstPercent||0)/100));return{menuItemId:l.id,name:l.name,quantity:b,unitPriceIncGst:f,totalIncGst:f*b}}function ps(u){return u.reduce((l,b)=>l+b.totalIncGst,0)}function ta(u,l,b,f){const h=f.map(bs),D=ps(h),y={id:`order_${u.counters.order++}`,venueId:i,queueEntryId:l.id,type:b,status:b==="PRE_ORDER"?"PENDING_PAYMENT":"SUBMITTED",items:h,subtotalExGst:Math.round(D/1.08),totalIncGst:D,total:D,createdAt:m(),updatedAt:m()};return u.orders.push(y),q(u,l.id,b==="PRE_ORDER"?"PREORDER_CREATED":"TABLE_ORDER_CREATED","Order created."),y}function Fe(u,l){const b=u.orders.filter(w=>w.queueEntryId===l.id),f=b.reduce((w,$)=>w+($.totalIncGst||0),0),h=b.reduce((w,$)=>w+($.subtotalExGst||Math.round(($.totalIncGst||0)/1.08)),0),D=Math.max(0,f-h),y=(l.depositPaid||0)+(l.finalPaid||0);return{queueEntryId:l.id,orders:o(b),summary:{subtotalExGst:h,cgst:Math.round(D/2),sgst:D-Math.round(D/2),totalIncGst:f,depositPaid:l.depositPaid||0,balanceDue:Math.max(0,f-y)}}}function aa(u,l,b){if(b)return I(u,b);const f=u.tables.filter(h=>(h.status==="FREE"||h.status==="RESERVED")&&h.capacity>=l.partySize).sort((h,D)=>h.capacity-D.capacity);if(!f.length)throw Pe("No compatible free table is available.");return f[0]}function gs(u,l,b){const f=m(),h=aa(u,l,l.tableId||null);l.status="NOTIFIED",l.notifiedAt=f,l.tableReadyDeadlineAt=v(f,Number(b)||10),l.tableReadyExpiredAt=null,l.tableId=h.id,l.updatedAt=f,h.status="RESERVED",q(u,l.id,"QUEUE_NOTIFIED","Guest called to host desk.")}function ys(u,l,b){const f=aa(u,l,b||l.tableId);l.status="SEATED",l.position=null,l.tableId=f.id,l.updatedAt=m(),f.status="OCCUPIED",q(u,l.id,"QUEUE_SEATED",`Guest seated at ${f.label}.`);const h=M(u,l);h.queueStatus="SEATED"}function ve(u,l,b){if(l.status=b,l.position=null,l.completedAt=m(),l.updatedAt=l.completedAt,l.tableId){const f=u.tables.find(h=>h.id===l.tableId);f&&(f.status=b==="COMPLETED"?"CLEARING":"FREE")}q(u,l.id,b,`Entry moved to ${b}.`)}function hs(u){const l=u.orders,b=l.reduce((f,h)=>f+(h.totalIncGst||0),0);return{today:{totalQueueJoins:u.entries.length,avgWaitMin:9,totalPayments:l.filter(f=>f.status!=="PENDING_PAYMENT").length,totalRevenuePaise:b,platformFeePaise:Math.round(b*.015)},tables:u.tables.reduce((f,h)=>(f[h.status]=(f[h.status]||0)+1,f),{})}}function Es(u){if(!u?.body)return{};try{return JSON.parse(u.body)}catch{return{}}}function sa(u,l=200){return new Response(JSON.stringify({success:l<400,data:u,error:l>=400?u?.message||u:void 0}),{status:l,headers:{"Content-Type":"application/json"}})}function Pe(u){const l=new Error(u);return l.status=400,l}function be(u){const l=new Error(u);return l.status=404,l}async function ws(u,l,b){const f=B();let h,D=!1;if(l==="GET"&&u==="/venues/public")return[Y(f)];if(l==="GET"&&(u===`/venues/${n}`||u===`/venues/${n}/lite`))return G(f);if(l==="GET"&&u==="/venues/stats/today")return hs(f);if(l==="PATCH"&&u==="/venues/config"){f.venueOverrides=f.venueOverrides||{};for(const[y,w]of Object.entries(b||{}))["brandConfig","featureConfig","uiConfig","opsConfig"].includes(y)?f.venueOverrides[y]={...f.venueOverrides[y]||{},...w||{}}:f.venueOverrides[y]=w;D=!0,h=G(f)}else if(l==="POST"&&u==="/auth/staff/otp/send")h={otp:r};else if(l==="POST"&&u==="/auth/staff/otp/verify"){if(String(b.code||"")!==r)throw Pe("Invalid code.");const y=String(b.phone||""),w=T.find($=>$.phone===y)||T[1];h={token:`staff_${w.id}_${Date.now()}`,staff:w}}else if(l==="POST"&&u==="/queue"){const y=m(),w=`entry_${f.counters.entry++}`,$={id:w,venueId:i,venueSlug:n,guestName:String(b.guestName||"Guest").trim()||"Guest",guestPhone:String(b.guestPhone||"").trim()||"9999999999",partySize:Math.max(1,Number(b.partySize||2)),seatingPreference:b.seatingPreference||"FIRST_AVAILABLE",guestNotes:b.guestNotes||"",status:"WAITING",position:1,estimatedWaitMin:3,waitEstimateFloorMin:3,waitEstimateStartedAt:y,otp:String(Math.floor(1e5+Math.random()*9e5)),displayRef:`BR-${String(f.counters.entry-1).padStart(3,"0")}`,guestToken:`guest_${w}_${Date.now()}`,joinedAt:y,createdAt:y,updatedAt:y,notifiedAt:null,tableReadyDeadlineAt:null,tableReadyExpiredAt:null,tableId:null,depositPaid:0,preOrderTotal:0,finalPaid:0,completedAt:null};f.entries.push($),f.partySessions[N($).id]=N($),q(f,$.id,"QUEUE_JOINED","Guest joined queue."),L(f),D=!0,h=O(f,$)}else if(l==="GET"&&(u==="/queue/live"||u==="/queue/live-snapshot"))h=z(f);else if(l==="GET"&&u==="/queue/history/recent")h=se(f).slice(0,20);else if(l==="POST"&&u==="/queue/clear-active"){let y=0;f.entries.forEach(w=>{(w.status==="WAITING"||w.status==="NOTIFIED")&&(ve(f,w,"CANCELLED"),y+=1)}),L(f),D=!0,h={cleared:y}}else if(l==="POST"&&u==="/queue/clear-all"){let y=0;f.entries.forEach(w=>{["WAITING","NOTIFIED","SEATED"].includes(w.status)&&(ve(f,w,w.status==="SEATED"?"COMPLETED":"CANCELLED"),y+=1)}),D=!0,h={cleared:y}}else if(l==="POST"&&u==="/queue/seat"){const y=b.entryId?C(f,b.entryId):f.entries.find(w=>w.otp===String(b.otp||"")&&["WAITING","NOTIFIED"].includes(w.status));if(!y||y.otp!==String(b.otp||y.otp))throw Pe("Guest OTP did not match an active queue entry.");ys(f,y,b.tableId||y.tableId),L(f),D=!0,h={entry:O(f,y),preOrderSync:{status:"READY"}}}else if(u.startsWith("/queue/")){const[,,y,w]=u.split("/"),$=C(f,y);if(l==="GET"&&!w)h=O(f,$);else if(l==="GET"&&w==="status")h=O(f,$);else if(l==="POST"&&w==="session"){if(String(b.otp||"")!==$.otp)throw Pe("Guest OTP did not match this entry.");h={guestToken:$.guestToken}}else if(l==="DELETE"&&w==="leave")ve(f,$,"CANCELLED"),L(f),D=!0,h=O(f,$);else if(l==="DELETE"&&!w)ve(f,$,"CANCELLED"),L(f),D=!0,h=O(f,$);else if(l==="POST"&&w==="notify")gs(f,$,b.windowMin||10),L(f),D=!0,h=O(f,$);else if(l==="POST"&&w==="nudge")q(f,$.id,"QUEUE_NUDGED","Guest reminder sent."),D=!0,h=O(f,$);else if(l==="POST"&&w==="no-show")ve(f,$,"NO_SHOW"),L(f),D=!0,h=O(f,$);else if(l==="POST"&&w==="reorder"){const ie=f.entries.filter(we=>we.status==="WAITING").sort((we,Ts)=>we.position-Ts.position),Ee=ie.findIndex(we=>we.id===$.id),At=b.direction==="UP"?Ee-1:Ee+1;if(Ee>=0&&ie[At]){const we=ie[Ee].joinedAt;ie[Ee].joinedAt=ie[At].joinedAt,ie[At].joinedAt=we}L(f),D=!0,h=O(f,$)}else if(l==="POST"&&w==="checkout")ve(f,$,"COMPLETED"),D=!0,h=O(f,$);else if(l==="GET"&&w==="activity")h=f.activity[$.id]||[];else if(l==="GET"&&w==="flow")h=f.activity[$.id]||[];else if(l==="POST"&&w==="access-link"&&u.endsWith("/redeem"))h={guestToken:$.guestToken,queueEntryId:$.id};else throw be("Unsupported queue route.")}else if(l==="GET"&&u==="/tables")h=o(f.tables);else if(l==="POST"&&u==="/tables"){const y=d(`table_${f.counters.table++}`,b.label||`T${f.counters.table}`,Number(b.capacity||2),b.section||"Indoor");f.tables.push(y),D=!0,h=y}else if(l==="POST"&&u==="/tables/reset-all")f.tables.forEach(y=>{y.status="FREE"}),D=!0,h={reset:f.tables.length};else if(l==="GET"&&u==="/tables/events/recent")h=o(f.tableEvents||[]);else if(u.startsWith("/tables/")&&u.endsWith("/status")&&l==="PATCH"){const y=u.split("/")[2],w=I(f,y);w.status=b.status||w.status,f.tableEvents.unshift({id:`table_event_${Date.now()}`,tableId:y,status:w.status,createdAt:m()}),D=!0,h=w}else if(l==="POST"&&u==="/orders/preorder"){const y=C(f,b.queueEntryId);h=ta(f,y,"PRE_ORDER",b.items||[]),D=!0}else if(l==="POST"&&u==="/orders/table/guest"){const y=C(f,b.queueEntryId);h=ta(f,y,"TABLE_ORDER",b.items||[]),D=!0}else if(l==="GET"&&u.startsWith("/orders/bill/")){const y=C(f,u.split("/")[3]);h=Fe(f,y)}else if(l==="POST"&&u.endsWith("/initiate")&&u.startsWith("/payments/")){const y=C(f,b.queueEntryId),w=Fe(f,y),$=b.orderId?f.orders.find(Ee=>Ee.id===b.orderId):null,ie=$?.type==="PRE_ORDER"?Math.round(($.totalIncGst||0)*(G(f).depositPercent/100)):w.summary.balanceDue;h={keyId:"local_static",orderId:`payment_${Date.now()}`,amount:ie,currency:"INR"}}else if(l==="POST"&&u==="/payments/deposit/capture"){const y=f.orders.find($=>$.id===b.orderId)||f.orders.find($=>$.status==="PENDING_PAYMENT"),w=y?C(f,y.queueEntryId):f.entries.find($=>$.status==="WAITING");if(!y||!w)throw Pe("No pending pre-order payment found.");y.status="PAID",y.updatedAt=m(),w.preOrderTotal=y.totalIncGst||0,w.depositPaid=Math.round((y.totalIncGst||0)*(G(f).depositPercent/100)),w.updatedAt=m(),q(f,w.id,"DEPOSIT_CAPTURED","Deposit captured and pre-order locked."),D=!0,h={captured:!0}}else if(l==="POST"&&u==="/payments/final/capture"){const y=f.entries.find(w=>w.status==="SEATED");if(!y)throw Pe("No seated entry needs final settlement.");y.finalPaid=Fe(f,y).summary.balanceDue,ve(f,y,"COMPLETED"),D=!0,h={captured:!0}}else if(l==="POST"&&u==="/payments/final/settle-offline"){const y=C(f,b.queueEntryId);y.finalPaid=Fe(f,y).summary.balanceDue,ve(f,y,"COMPLETED"),D=!0,h={settled:!0}}else if(l==="POST"&&u==="/payments/refund")h={queued:!0};else if(l==="GET"&&u==="/menu/admin/current")h={categories:G(f).menuCategories};else if(l==="POST"&&u==="/menu/categories"){const y={id:`cat_${f.counters.category++}`,name:b.name||"New category",sortOrder:99,items:[]};g.push(y),h=y}else if(l==="POST"&&u==="/menu/items"){const y=g.find($=>$.id===b.categoryId)||g[0],w=P(`item_${f.counters.item++}`,b.name||"New item",b.description||"",Number(b.priceExGst||1e4),Number(b.gstPercent||5),b.isVeg!==!1,!!b.isAlcohol,99);w.categoryId=y.id,y.items.push(w),h=w}else if(u.startsWith("/menu/items/")&&l==="PATCH"&&u.endsWith("/toggle")){const y=ea(u.split("/")[3]);y.isAvailable=!y.isAvailable,h=y}else if(u.startsWith("/menu/items/")&&l==="DELETE"){const y=u.split("/")[3];g.forEach(w=>{w.items=w.items.filter($=>$.id!==y)}),h={removed:!0}}else if(l==="GET"&&u==="/content/admin/current")h=[];else if(l==="PUT"&&u.startsWith("/content/"))h={saved:!0};else if(l==="POST"&&u.startsWith("/party-sessions/join/")){const y=decodeURIComponent(u.split("/")[3]),w=Object.values(f.partySessions).find(ie=>ie.joinToken===y);if(!w)throw be("Shared session not found.");const $={id:`participant_${f.counters.participant++}`,displayName:b.displayName||"Guest",isHost:!1,joinedAt:m()};w.participants.push($),w.updatedAt=m(),D=!0,h={queueEntryId:w.queueEntryId,venueId:i,sessionId:w.id,guestToken:`guest_${w.queueEntryId}_${$.id}`,participant:$}}else if(u.startsWith("/party-sessions/")){const[,,y,w]=u.split("/"),$=f.partySessions[y];if(!$)throw be("Shared session not found.");const ie=C(f,$.queueEntryId);if(l==="GET"&&w==="realtime")h={session:{id:$.id,queueEntryId:$.queueEntryId,queueStatus:ie.status,status:$.status},participants:o($.participants),bucket:o($.bucket),billSummary:Fe(f,ie).summary};else if(l==="GET"&&w==="bucket")h=o($.bucket);else if(l==="PUT"&&w==="bucket")$.bucket=o(b.items||[]),$.updatedAt=m(),D=!0,h=o($.bucket);else throw be("Unsupported shared session route.")}else throw be("Unsupported route.");return D&&(L(f),V(f)),h}const Ss=window.fetch.bind(window);window.fetch=async function(l,b={}){const f=typeof l=="string"?l:l.url,h=new URL(f,window.location.origin);if(!h.pathname.startsWith(e))return Ss(l,b);const D=h.pathname.slice(e.length)||"/",y=(b.method||"GET").toUpperCase(),w=Es(b);try{const $=await ws(D,y,w);return sa($)}catch($){return sa({message:$.message||"Request failed"},$.status||500)}}})();const va="/api/v1",Ke="flock_staff_auth",st="flock_staff_pending_phone",Ge="flock_admin_pending_phone",Mt="flock_active_venue",_t="flock_guest_session:",Ft="flock_guest_entry:",ba="flock_cart:",pa="flock_table_cart:",Ct="flock_flash",Ot={today:{totalQueueJoins:0,avgWaitMin:0,totalPayments:0,totalRevenuePaise:0,platformFeePaise:0},tables:{}};function $s(){return{baseDelayMs:3e3,maxDelayMs:3e4,nextDelayMs:3e3,failureCount:0,lastError:""}}function Ne(e){const t=e.priceExGst||0;return t+Math.round(t*((e.gstPercent||0)/100))}function Et(e,t){const a=new Map;e.forEach(n=>{n.items.forEach(r=>a.set(r.id,r))});const i=Object.entries(t).filter(([n,r])=>r>0&&a.has(n)).map(([n,r])=>{const o=a.get(n);return{id:n,name:o.name,quantity:r,unitTotal:Ne(o),total:Ne(o)*r}});return{lines:i,total:i.reduce((n,r)=>n+r.total,0)}}function mt(e){return Object.fromEntries(Object.entries(e||{}).filter(([,t])=>Number(t)>0).sort(([t],[a])=>t.localeCompare(a)).map(([t,a])=>[t,Math.min(99,Math.max(0,Math.floor(Number(a)||0)))]))}function ia(e){return JSON.stringify(mt(e))}function As(e){return(e||[]).reduce((t,a)=>(a.quantity>0&&(t[a.menuItemId]=a.quantity),t),{})}function Is(e){return Object.entries(mt(e)).map(([t,a])=>({menuItemId:t,quantity:a}))}function c(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function x(e){return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format((e||0)/100)}function He(e,t=Date.now()){if(!e)return"just now";const a=Math.max(0,t-Number(e)),i=Math.round(a/1e3);if(i<5)return"just now";if(i<60)return`${i}s ago`;const n=Math.round(i/60);return n<60?`${n}m ago`:`${Math.round(n/60)}h ago`}function ks(e){return e==="WAITING"?'<span class="badge badge-waiting">Waiting</span>':e==="NOTIFIED"?'<span class="badge badge-ready">Notified</span>':e==="SEATED"?'<span class="badge badge-seated">Seated</span>':`<span class="badge badge-neutral">${c(e)}</span>`}function dt(e,t=0){if(!e||t>3)return"";if(typeof e=="string")return e.trim();if(e instanceof Error)return e.message.trim();if(Array.isArray(e)){for(const a of e){const i=dt(a,t+1);if(i)return i}return""}if(typeof e=="object"){if(Array.isArray(e.details)){const a=dt(e.details,t+1);if(a)return a}for(const a of["message","error","detail"])if(a in e){const i=dt(e[a],t+1);if(i)return i}}return""}function Qe(e,t){const a=t>=500?"The service is temporarily unavailable. Please retry in a few seconds.":`Request failed (${t})`;if(!e)return a;const i=typeof e=="string"?e.trim():String(e).trim();if(i.startsWith("<!DOCTYPE")||i.startsWith("<html"))return t===502||t===503||t===504?"The hosted app is waking up or temporarily unavailable. Please retry in a few seconds.":a;const r=dt(e);return r||(t===502||t===503||t===504?"The hosted app is temporarily unavailable. Please retry in a few seconds.":i)}function ga(e){return e instanceof Error?Qe(e.message,500):typeof e=="string"||e&&typeof e=="object"?Qe(e,500):"Something broke"}function ne(e){return/Unauthorized|expired|invalid token|session invalid/i.test(String(e||""))}function ya(e){return/too many|temporarily unavailable|waking up|retry|429|502|503|504/i.test(String(e||""))}function Gt(e){return e.length?`
    <div class="alert alert-amber" data-transient-error="true">
      <div>Some live data is temporarily unavailable:</div>
      <div>${c(e.join(" • "))}</div>
    </div>
  `:""}function Ps(e,t,a){return Math.min(t,e*2**Math.min(a,4))}function Cs(e,t,a=0){return(t?Math.max(e,12e3):e)+Math.max(0,a)}async function vt({initiatePath:e,initiateBody:t,capturePath:a,auth:i,guestToken:n,apiRequest:r}){const o=await r(e,{method:"POST",body:t,auth:i,guestToken:n});return await r(a,{method:"POST",body:{queueEntryId:t?.queueEntryId,orderId:t?.orderId,paymentOrderId:o.orderId,paymentId:`pay_${Date.now()}`,paymentSignature:"local_static_capture"},auth:i,guestToken:n}),o}const Os=new Set(["tables","seat"]),Ds=12e3,Rs=12e3;function ha({currentTab:e,now:t=Date.now(),tablesFetchedAt:a=0,recentTableEventsFetchedAt:i=0}){const n=Os.has(e),r=e==="tables";return{needsTables:n,needsRecentTableEvents:r,shouldFetchTables:n&&t-a>=Ds,shouldFetchRecentTableEvents:r&&t-i>=Rs}}function Ns({currentTab:e,dependencyWarnings:t}){return t.length?8e3:e==="seated"?1e4:e==="tables"?12e3:e==="history"?8e3:3e3}function Je(e){return String(e||"").replace(/\D/g,"").slice(-10)}function Bs(e,t=localStorage){return t.getItem(`${Ft}${e}`)}function Vt(e,t,a=localStorage){a.setItem(`${Ft}${e}`,t)}function Oe(e,t=localStorage){t.removeItem(`${Ft}${e}`)}function ye(e,t=localStorage){try{return JSON.parse(t.getItem(`${_t}${e}`)||"null")}catch{return null}}function Ye(e,t=localStorage){t.setItem(`${_t}${e.entryId}`,JSON.stringify(e))}function Te(e,t=localStorage){t.removeItem(`${_t}${e}`)}function he(e=localStorage){try{return JSON.parse(e.getItem(Ke)||"null")}catch{return null}}function j(e=localStorage){e.removeItem(Ke)}function S(e,t,a=sessionStorage){a.setItem(Ct,JSON.stringify({kind:e,message:t}))}function de(e=sessionStorage){const t=e.getItem(Ct);if(!t)return null;e.removeItem(Ct);try{return JSON.parse(t)}catch{return null}}function Ea(e,t=localStorage){try{return JSON.parse(t.getItem(`${ba}${e}`)||"{}")}catch{return{}}}function wa(e,t,a=localStorage){a.setItem(`${ba}${e}`,JSON.stringify(t))}function qs(e,t,a,i=localStorage){const n=Ea(e,i),r=n[t]||0,o=Math.max(0,r+a);o===0?delete n[t]:n[t]=o,wa(e,n,i)}function ze(e,t=localStorage){try{return JSON.parse(t.getItem(`${pa}${e}`)||"{}")}catch{return{}}}function $e(e,t,a=localStorage){a.setItem(`${pa}${e}`,JSON.stringify(t))}function Ls(e,t,a,i=localStorage){const n=ze(e,i),r=n[t]||0,o=Math.max(0,r+a);o===0?delete n[t]:n[t]=o,$e(e,n,i)}const Sa="default",De=window.location.pathname.startsWith("/sunset_flock")?"/sunset_flock":"";function ke(e){return!De||!e.startsWith("/")||e.startsWith(De)?e:`${De}${e}`}function xs(e=window.location.pathname){return De&&e.startsWith(De)?e.slice(De.length)||"/":e}const na={default:{stylesheet:"",fonts:"",themeColor:"#141210",title:"Flock"}};function Xe(e,t){return e?.config?.[t]||e?.[t]||null}function bt(e){switch(e){case"INDOOR":return"Indoor";case"OUTDOOR":return"Outdoor";default:return"First available"}}const ra={queueDispatchMode:"AUTO_TABLE",tableSourceMode:"MANUAL",joinConfirmationMode:"WHATSAPP",readyNotificationChannels:["WHATSAPP"],readyReminderEnabled:!1,readyReminderOffsetMin:1,expiryNotificationEnabled:!1,guestWaitFormula:"LEGACY_TURN_HEURISTIC",waitEstimateDecayEnabled:!0,waitEstimateBaseMin:3,waitEstimateStepMin:5,waitEstimateMaxMin:30,contentMode:"DEFAULT",arrivalCompletionMode:"TABLE_ASSIGN",postWindowHandlingMode:"AUTO_NO_SHOW"};function Ze(e){const t=Xe(e,"opsConfig")||{},a={...ra,...t,readyNotificationChannels:Array.isArray(t.readyNotificationChannels)&&t.readyNotificationChannels.length?t.readyNotificationChannels:ra.readyNotificationChannels};return{...a,waitEstimateMaxMin:Math.max(a.waitEstimateBaseMin,a.waitEstimateMaxMin)}}function Ta(e=Sa){return na[e]||na.default}function Ut(e=window.location.pathname){e=xs(e);const t=e.replace(/^\/+|\/+$/g,"").split("/").filter(Boolean);return t[0]==="v"&&t[1]?t[1]:null}function $a(e,t=sessionStorage){e&&t.setItem(Mt,e)}function Aa(e=sessionStorage){return e.getItem(Mt)}function Ce(e=sessionStorage){e.removeItem(Mt)}function Ia(e=localStorage){try{return JSON.parse(e.getItem(Ke)||"null")?.venueSlug||null}catch{return null}}function Ms(e=window.location.pathname){return Ut(e)||Ia()||Aa()||null}function _s(e){return Xe(e,"brandConfig")?.themeKey||Sa}function te(e){return Xe(e,"brandConfig")?.displayName||e?.name||"Venue"}function R(e,t){return!!Xe(e,"featureConfig")?.[t]}function wt(e){return(Xe(e,"featureConfig")||{}).guestAccess!==!1}function re(e){return R(e,"guestQueue")&&!R(e,"preOrder")&&!R(e,"partyShare")&&!R(e,"seatedOrdering")&&!R(e,"finalPayment")}function ka(e){return R(e,"preOrder")||R(e,"finalPayment")}function et(e){return R(e,"preOrder")||R(e,"seatedOrdering")||R(e,"finalPayment")}function Ie(e){return Ze(e).queueDispatchMode==="MANUAL_NOTIFY"}function H(e){const t=Ze(e);return t.tableSourceMode==="DISABLED"||t.arrivalCompletionMode==="QUEUE_COMPLETE"}function Pa(e){return re(e)||H(e)?["Join","Wait","Called"]:["Queue","Pre-order","Seated","Pay"]}function Wt(e){const t=H(e);return{queueOnlyGuestExperience:re(e),waitlistOnlyVenue:t,manualDispatchMode:Ie(e),showNotifyAction:Ie(e),showFlowLog:R(e,"flowLog"),showRefundTool:R(e,"refunds"),showOfflineSettleTool:R(e,"offlineSettle"),showBulkClearTool:R(e,"bulkClear"),showDepositControls:ka(e),showBillingSignals:et(e),showTablesSurface:!t,showSeatSurface:!t,showSeatedSurface:!t}}function le(e){return ke(`/v/${e}`)}function ge(e,t){return ke(`/v/${e}/e/${t}`)}function Fs(e,t){return`${ge(e,t)}/preorder`}function Gs(e,t){return ke(`/v/${e}/session/${encodeURIComponent(t)}`)}function tt(e){return ke(`/v/${e}/staff/login`)}function Be(e){return ke(`/v/${e}/staff/dashboard`)}function Le(e){return ke(`/v/${e}/admin/login`)}function Dt(e){return ke(`/v/${e}/admin/dashboard`)}const Re=window.location.pathname.startsWith("/sunset_flock")?"/sunset_flock":"";function St(e=window.location.pathname){return Re&&e.startsWith(Re)?e.slice(Re.length)||"/":e}function xe(e){return!Re||!e.startsWith("/")||e.startsWith(Re)?e:`${Re}${e}`}const Ca=new Set;function Oa(e){const t="flock-theme-fonts",a="flock-theme-stylesheet",i=document.getElementById(t),n=document.getElementById(a);if(e.fonts)if(i)i.href=e.fonts;else{const o=document.createElement("link");o.id=t,o.rel="stylesheet",o.href=e.fonts,document.head.prepend(o)}else i?.remove();if(e.stylesheet)if(n)n.href=e.stylesheet;else{const o=document.createElement("link");o.id=a,o.rel="stylesheet",o.href=e.stylesheet,document.head.appendChild(o)}else n?.remove();const r=document.querySelector('meta[name="theme-color"]');r&&(r.content=e.themeColor)}function Qt(){Oa(Ta())}function ce(e){Oa(Ta(_s(e))),e?.slug&&$a(e.slug)}function me(){return Ut()||Ia()||Aa()||null}Qt();const Da=document.getElementById("app"),s={timerId:null,partyPollerId:null,nextRenderResetScroll:!1,guestJoinSubmitting:!1,guestLeaveSubmitting:!1,preorderSubmitting:!1,tableOrderSubmitting:!1,paymentSubmitting:!1,guestSessionRestoring:!1,guestTray:"menu",guestTrayUserChosen:!1,guestMenuActiveCategory:null,activeGuestView:null,guestVenueCacheBySlug:{},guestRealtimeSource:null,guestRealtimeKey:"",guestRealtimeRefreshPending:!1,activePartySessionId:null,partySessionMeta:null,partyParticipants:[],shareContext:null,shareSheetOpen:!1,shareQrLoading:!1,shareQrKey:"",shareQrSrc:"",shareLink:"",sessionJoinSubmitting:!1,sessionJoinError:"",partyPoll:$s(),partyBucket:{cart:{},serverItems:[],lastSyncedAt:0,lastSyncError:"",isLoading:!1,isSyncing:!1,pendingSyncTimer:null,dirty:!1},staffTab:"queue",staffSeat:{otpDigits:["","","","","",""],tableId:"",prefilledFromQueueId:null,suggestedTableId:null,entrySummary:null,error:"",success:"",isSubmitting:!1},staffSeatedBills:{},staffLastUpdatedAt:0,staffStats:null,staffStatsFetchedAt:0,staffTables:[],staffTablesFetchedAt:0,staffVenueCacheBySlug:{},staffRealtimeSource:null,staffRealtimeKey:"",staffRealtimeRefreshPending:!1,staffRecentTableEvents:[],staffRecentTableEventsFetchedAt:0,staffHistory:[],staffHistoryLoadedAt:0,staffDashboardRefreshToken:0,staffActivityExpandedByEntry:{},staffActivityEventsByEntry:{},staffActivityLoadingByEntry:{},staffActivityErrorByEntry:{},adminTab:"menu",adminMenu:{categories:[],isLoading:!1,error:""},adminContentBlocks:[],adminTables:[]};document.addEventListener("click",e=>{const t=e.target.closest("[data-nav]");if(t){e.preventDefault(),U(St(t.getAttribute("href")||"/"));return}const a=e.target.closest("[data-prefill-seat]");if(a){e.preventDefault(),Ys(a);return}const i=e.target.closest("[data-mark-arrived]");if(i){e.preventDefault(),Xs({entryId:i.getAttribute("data-mark-arrived"),guestName:i.closest(".q-row")?.querySelector(".q-row-name")?.childNodes?.[0]?.textContent?.trim()||"Guest",initialOtp:i.getAttribute("data-entry-otp")||"",entrySummary:{guestName:i.getAttribute("data-guest-name")||"Guest",partySize:Number(i.getAttribute("data-party-size")||0),preferenceLabel:i.getAttribute("data-preference-label")||"First available",guestNotes:i.getAttribute("data-guest-notes")||"",stateLabel:i.getAttribute("data-entry-state-label")||"Called"}});return}const n=e.target.closest("[data-cancel-entry]");if(n){e.preventDefault(),pe({key:`cancel-${n.getAttribute("data-cancel-entry")}`,request:()=>E(`/queue/${n.getAttribute("data-cancel-entry")}`,{method:"DELETE",auth:!0}),successMessage:"Queue entry cancelled."});return}const r=e.target.closest("[data-open-clear-queue]");if(r){e.preventDefault(),zs({count:Number(r.getAttribute("data-clear-queue-count")||0)});return}const o=e.target.closest("[data-open-notify-sheet]");if(o){e.preventDefault(),Ks({entryId:o.getAttribute("data-open-notify-sheet"),guestName:o.closest(".q-row")?.querySelector(".q-row-name")?.childNodes?.[0]?.textContent?.trim()||"Guest",defaultWindowMin:Number(o.getAttribute("data-notify-default-window")||0)||3});return}const m=e.target.closest("[data-nudge-entry]");if(m){e.preventDefault(),pe({key:`nudge-${m.getAttribute("data-nudge-entry")}`,request:()=>E(`/queue/${m.getAttribute("data-nudge-entry")}/nudge`,{method:"POST",auth:!0}),successMessage:"Reminder sent."});return}const v=e.target.closest("[data-no-show-entry]");if(v){e.preventDefault(),pe({key:`no-show-${v.getAttribute("data-no-show-entry")}`,request:()=>E(`/queue/${v.getAttribute("data-no-show-entry")}/no-show`,{method:"POST",auth:!0}),successMessage:"Guest removed from the queue."});return}const p=e.target.closest("[data-reorder-entry]");if(p){e.preventDefault(),pe({key:`reorder-${p.getAttribute("data-reorder-entry")}-${p.getAttribute("data-reorder-direction")}`,request:()=>E(`/queue/${p.getAttribute("data-reorder-entry")}/reorder`,{method:"POST",auth:!0,body:{direction:p.getAttribute("data-reorder-direction")}}),successMessage:`Guest moved ${String(p.getAttribute("data-reorder-direction")||"").toLowerCase()}.`});return}const g=e.target.closest("[data-checkout-entry]");if(g){e.preventDefault(),pe({key:`checkout-${g.getAttribute("data-checkout-entry")}`,request:()=>E(`/queue/${g.getAttribute("data-checkout-entry")}/checkout`,{method:"POST",auth:!0}),successMessage:"Guest checked out."});return}const T=e.target.closest("[data-view-flow]");if(T){e.preventDefault();const d=T.getAttribute("data-view-flow");X(`flow-${d}`,async()=>{try{const k=await E(`/queue/${d}/flow`,{auth:!0});Ti(d,k)}catch(k){S("red",`Could not load flow log: ${k.message}`),await F()}})();return}const A=e.target.closest("[data-toggle-entry-activity]");if(A){e.preventDefault(),Vs(A.getAttribute("data-toggle-entry-activity")).catch(ae);return}const P=e.target.closest("[data-table-status]");if(P){e.preventDefault();const d=P.getAttribute("data-table-id"),k=P.getAttribute("data-table-status");pe({key:`table-${d}-${k}`,request:()=>E(`/tables/${d}/status`,{method:"PATCH",auth:!0,body:{status:k}}),successMessage:"Table status updated."})}});window.addEventListener("popstate",()=>{s.nextRenderResetScroll=!0,qe().catch(ae)});document.addEventListener("visibilitychange",()=>{if(!document.hidden&&s.activePartySessionId&&!s.partyPollerId){const e=s.partyPoll.nextDelayMs;fs(),s.partyPoll.nextDelayMs=e}});async function Vs(e){if(!e)return;const t=!!s.staffActivityExpandedByEntry[e];if(s.staffActivityExpandedByEntry={...s.staffActivityExpandedByEntry,[e]:!t},t){await F(me());return}if(!s.staffActivityEventsByEntry[e]&&!s.staffActivityLoadingByEntry[e]){s.staffActivityLoadingByEntry={...s.staffActivityLoadingByEntry,[e]:!0},s.staffActivityErrorByEntry={...s.staffActivityErrorByEntry,[e]:""},await F(me());try{const a=await E(`/queue/${e}/activity`,{auth:!0});s.staffActivityEventsByEntry={...s.staffActivityEventsByEntry,[e]:Array.isArray(a)?a:[]}}catch(a){s.staffActivityErrorByEntry={...s.staffActivityErrorByEntry,[e]:a.message||"Could not load activity."}}finally{s.staffActivityLoadingByEntry={...s.staffActivityLoadingByEntry,[e]:!1}}}await F(me())}qe().catch(ae);function Me(){s.timerId&&(window.clearTimeout(s.timerId),s.timerId=null)}function jt(){s.partyPollerId&&(window.clearTimeout(s.partyPollerId),s.partyPollerId=null)}function Ra(){s.partyBucket.pendingSyncTimer&&(window.clearTimeout(s.partyBucket.pendingSyncTimer),s.partyBucket.pendingSyncTimer=null)}function pt(){Ra(),s.partyBucket={cart:{},serverItems:[],lastSyncedAt:0,lastSyncError:"",isLoading:!1,isSyncing:!1,pendingSyncTimer:null,dirty:!1}}function Us(){jt(),Ae(),s.activeGuestView=null,s.activePartySessionId=null,s.partySessionMeta=null,s.partyParticipants=[],pt()}function at(e,t){Me(),s.timerId=window.setTimeout(()=>{e().catch(Jt)},t)}function U(e,t={}){Me();const a=St(e),i=a.match(/^\/v\/([^/]+)\/e\/([^/?#]+)/),n=a.match(/^\/v\/([^/]+)\/staff\/dashboard/),r=xe(a);if(i||Ae(),n||ct(),window.location.pathname===r){qe().catch(ae);return}s.nextRenderResetScroll=!0,t.replace?history.replaceState({},"",r):history.pushState({},"",r),qe().catch(ae)}function Tt(e={}){U("/",e)}function oe(e,t={}){if(!e){Tt(t);return}U(tt(e),t)}function ue(e,t={}){if(!e){Tt(t);return}U(Le(e),t)}function Na(){const e=St().replace(/^\/+|\/+$/g,"").split("/").filter(Boolean);return e[0]==="v"&&e[2]==="e"&&e[1]&&e[3]?{slug:e[1],entryId:e[3]}:null}function Ws(){return new URL(window.location.href).searchParams.get("access")}function Ba(){const e=new URL(window.location.href);if(!e.searchParams.has("access"))return;e.searchParams.delete("access");const t=`${e.pathname}${e.search}${e.hash}`;history.replaceState({},"",t)}function Ht(e){return e?.config?.uiConfig?.guestShellMode==="LIGHT_WAITLIST"}function _e(e){return e?.config?.opsConfig?.realtimeMode==="SSE_V1"}function qa(e){return Ca.has(e)}async function La(e){if(!qa(e)){const i=await E(`/venues/${e}`);return s.guestVenueCacheBySlug[e]=i,i}const t=await E(`/venues/${e}/lite`);if(Ht(t))return s.guestVenueCacheBySlug[e]=t,t;const a=await E(`/venues/${e}`);return s.guestVenueCacheBySlug[e]=a,a}async function xa(e){const t=await E(qa(e)?`/venues/${e}/lite`:`/venues/${e}`);return s.staffVenueCacheBySlug[e]=t,t}function Rt(e,t){return Ht(e)?`/queue/${t}/status`:`/queue/${t}`}function Ma(e){return Ht(e)||_e(e)?"/queue/live-snapshot":"/queue/live"}function _a(e){return _e(e)?3e4:5e3}function Fa({venue:e,currentTab:t,dependencyWarnings:a}){return _e(e)&&!a.length&&t==="queue"?3e4:Ns({currentTab:t,dependencyWarnings:a})}function Qs(e,t){if(!e)return;let a="message";const i=[];if(e.split(/\r?\n/).forEach(n=>{if(!n||n.startsWith(":"))return;const r=n.indexOf(":"),o=r>=0?n.slice(0,r):n,m=r>=0?n.slice(r+1).trimStart():"";o==="event"?a=m:o==="data"&&i.push(m)}),a==="queue-update"){if(i.length)try{JSON.parse(i.join(`
`))}catch(n){console.warn("Realtime queue update parse failed:",n)}t()}}function Ga({path:e,token:t,onQueueUpdate:a}){if(!(typeof fetch=="function"&&typeof AbortController<"u"&&typeof TextDecoder<"u"))return null;const n=new AbortController;let r=!1,o=null;const m=async()=>{try{const v=await fetch(`${va}${e}`,{headers:{Authorization:`Bearer ${t}`,Accept:"text/event-stream"},cache:"no-store",signal:n.signal});if(!v.ok||!v.body)throw new Error(`Realtime stream failed with ${v.status}`);const p=v.body.getReader(),g=new TextDecoder;let T="";for(;!r;){const{done:A,value:P}=await p.read();if(A)break;T+=g.decode(P,{stream:!0});let d=T.indexOf(`

`);for(;d>=0;){const k=T.slice(0,d).trimEnd();T=T.slice(d+2),Qs(k,a),d=T.indexOf(`

`)}}}catch(v){r||console.warn("Realtime stream interrupted:",v)}r||(o=window.setTimeout(m,3e3))};return m(),{close(){r=!0,o&&window.clearTimeout(o),n.abort()}}}function Ae(){s.guestRealtimeSource&&(s.guestRealtimeSource.close(),s.guestRealtimeSource=null),s.guestRealtimeKey="",s.guestRealtimeRefreshPending=!1}function ct(){s.staffRealtimeSource&&(s.staffRealtimeSource.close(),s.staffRealtimeSource=null),s.staffRealtimeKey="",s.staffRealtimeRefreshPending=!1}function Va({slug:e,entryId:t,venue:a,guestToken:i}){if(!_e(a)||!i){Ae();return}const n=`${e}:${t}:${i.slice(-12)}`;if(s.guestRealtimeKey===n&&s.guestRealtimeSource)return;Ae();const r=Ga({path:`/realtime/guest/${encodeURIComponent(t)}`,token:i,onQueueUpdate:()=>{const o=Na();!o||o.slug!==e||o.entryId!==t||s.guestRealtimeRefreshPending||(s.guestRealtimeRefreshPending=!0,window.setTimeout(()=>{s.guestRealtimeRefreshPending=!1,zt(e,t).catch(Jt)},60))}});if(!r){Ae();return}s.guestRealtimeSource=r,s.guestRealtimeKey=n}function Ua({activeSlug:e,venue:t,refreshToken:a}){const i=he();if(!_e(t)||!i?.token){ct();return}const n=`${e}:${i.token.slice(-12)}`;if(s.staffRealtimeKey===n&&s.staffRealtimeSource)return;ct();const r=Ga({path:"/realtime/staff/queue",token:i.token,onQueueUpdate:()=>{!Wa(e)||s.staffRealtimeRefreshPending||(s.staffRealtimeRefreshPending=!0,window.setTimeout(()=>{s.staffRealtimeRefreshPending=!1,Kt({activeSlug:e,scheduledTab:s.staffTab,refreshToken:s.staffDashboardRefreshToken}).catch(Jt)},60))}});if(!r){ct();return}s.staffRealtimeSource=r,s.staffRealtimeKey=n}async function oa({slug:e,entryId:t,venue:a,accessToken:i}){if(!i)return null;try{const n=await E(`/queue/${t}/access-link/redeem`,{method:"POST",body:{token:i}}),r={entryId:t,venueSlug:e,venueId:n.venueId||a.id,guestToken:n.guestToken,otp:n.otp||""};return Ye(r),Ba(),S("green","Guest session restored."),r}catch(n){return console.warn("Guest access redemption failed:",n),null}}function Wa(e){return!!e&&window.location.pathname===Be(e)}function It({activeSlug:e,scheduledTab:t,refreshToken:a}){return!!he()&&Wa(e)&&s.staffTab===t&&s.staffDashboardRefreshToken===a}function js(){const e=Array.from(document.querySelectorAll("#staff-live-panel [data-staff-live-anchor]")),t=e.find(a=>{const i=a.getBoundingClientRect();return i.bottom>0&&i.top<window.innerHeight})||e.find(a=>a.getBoundingClientRect().top>=0)||null;return{windowScrollY:window.scrollY,anchorId:t?.getAttribute("data-staff-live-anchor")||null,anchorTop:t?.getBoundingClientRect().top||0}}function Hs(e){return e&&Array.from(document.querySelectorAll("#staff-live-panel [data-staff-live-anchor]")).find(t=>t.getAttribute("data-staff-live-anchor")===e)||null}function Js(e){const t=js(),a=()=>{const i=Hs(t.anchorId);if(i){const n=i.getBoundingClientRect().top-t.anchorTop;Math.abs(n)>1&&window.scrollTo({top:window.scrollY+n,behavior:"auto"});return}window.scrollTo({top:t.windowScrollY,behavior:"auto"})};e(),a(),window.requestAnimationFrame(()=>{a(),window.requestAnimationFrame(a)}),window.setTimeout(a,32),window.setTimeout(a,96)}function Q(e,t="Flock"){Me(),jt(),document.title=t;const a=window.scrollY,i=s.nextRenderResetScroll;s.nextRenderResetScroll=!1,Da.innerHTML=e,window.scrollTo({top:i?0:a,behavior:"auto"})}const kt=new Set;function X(e,t){return async function(...a){if(!kt.has(e)){kt.add(e);try{await t.apply(this,a)}finally{kt.delete(e)}}}}function Ys(e){const t=e.getAttribute("data-prefill-seat")||"",a=e.getAttribute("data-entry-id")||null,i=e.getAttribute("data-suggested-table")||"";ms(t),s.staffSeat.prefilledFromQueueId=a,s.staffSeat.suggestedTableId=i||null,s.staffSeat.tableId=i||s.staffSeat.tableId,s.staffSeat.entrySummary={entryId:a,guestName:e.getAttribute("data-guest-name")||"Guest",partySize:Number(e.getAttribute("data-party-size")||0),preferenceLabel:e.getAttribute("data-preference-label")||"First available",guestNotes:e.getAttribute("data-guest-notes")||"",stateLabel:e.getAttribute("data-entry-state-label")||"Waiting"},s.staffSeat.error="",s.staffSeat.success=a?"Guest OTP prefilled from the queue. Confirm the table and seat them.":"",s.staffTab="seat",F().catch(ae)}function pe({key:e,request:t,successMessage:a,nextTab:i=null}){X(e,async()=>{try{Me(),s.staffDashboardRefreshToken+=1,await t(),s.staffHistory=[],s.staffHistoryLoadedAt=0,i&&(s.staffTab=i),S("green",a),await F()}catch(n){S("red",n.message),await F()}})()}function it(){document.getElementById("notify-sheet-backdrop")?.remove()}function nt(){document.getElementById("clear-queue-backdrop")?.remove()}function zs({count:e=0}={}){nt();const t=document.createElement("div");t.id="clear-queue-backdrop",t.className="share-sheet-backdrop queue-clear-backdrop",t.innerHTML=`
    <div class="share-sheet-panel queue-clear-dialog" role="dialog" aria-modal="true" aria-labelledby="clear-queue-title">
      <div class="share-sheet-handle"></div>
      <div class="queue-clear-title" id="clear-queue-title">Clear full queue?</div>
      <div class="queue-clear-copy">This will cancel all users currently in queue. Are you sure?</div>
      <div class="queue-clear-actions">
        <button class="btn btn-secondary btn-full" type="button" data-close-clear-queue>Keep queue</button>
        <button class="btn btn-danger btn-full" type="button" data-confirm-clear-queue>Clear queue</button>
      </div>
    </div>
  `,document.body.appendChild(t),t.querySelector("[data-close-clear-queue]")?.addEventListener("click",()=>nt()),t.addEventListener("click",a=>{a.target===t&&nt()}),t.querySelector("[data-confirm-clear-queue]")?.addEventListener("click",X("clear-active-queue",async()=>{nt();try{Me(),s.staffDashboardRefreshToken+=1;const a=await E("/queue/clear-active",{method:"POST",auth:!0});s.staffHistory=[],s.staffHistoryLoadedAt=0,S("green",a.cleared?`Cancelled ${a.cleared} queue guests.`:"Queue was already clear."),await F()}catch(a){S("red",a.message),await F()}}))}function Ks({entryId:e,guestName:t,defaultWindowMin:a=5}){it();const i=document.createElement("div");i.id="notify-sheet-backdrop",i.className="share-sheet-backdrop",i.innerHTML=`
    <div class="share-sheet-panel notify-sheet-panel">
      <div class="share-sheet-handle"></div>
      <div class="section-head share-sheet-head">
        <div class="section-title">Notify ${c(t)}</div>
        <div class="section-sub">Choose the response window for this host-desk call.</div>
      </div>
      <form id="notify-sheet-form">
        <div class="notify-sheet-grid">
          <button class="btn btn-secondary notify-window-btn" type="button" data-notify-window-option="3">3 min</button>
          <button class="btn btn-secondary notify-window-btn" type="button" data-notify-window-option="5">5 min</button>
          <button class="btn btn-secondary notify-window-btn" type="button" data-notify-window-option="10">10 min</button>
        </div>
        <div class="form-group" style="margin-top:14px;">
          <label class="form-label" for="notify-window-custom">Custom minutes</label>
          <input class="form-input" id="notify-window-custom" type="number" min="1" max="60" placeholder="Optional">
        </div>
        <div class="row" style="margin-top:16px;">
          <button class="btn btn-primary btn-full" type="submit">Send notify</button>
          <button class="btn btn-secondary btn-full" id="notify-sheet-close" type="button">Cancel</button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(i);const n=new Set([3,5,10]);let r=Math.max(1,Number(a)||5);const o=i.querySelector("#notify-window-custom");i.querySelectorAll("[data-notify-window-option]").forEach(m=>{const v=Number(m.getAttribute("data-notify-window-option")||0);m.classList.toggle("active",v===r),m.addEventListener("click",()=>{r=v||5,i.querySelectorAll("[data-notify-window-option]").forEach(p=>{p.classList.toggle("active",p===m)}),o&&(o.value="")})}),o&&!n.has(r)&&(o.value=String(r),i.querySelectorAll("[data-notify-window-option]").forEach(m=>{m.classList.remove("active")})),i.querySelector("#notify-sheet-close")?.addEventListener("click",()=>it()),i.addEventListener("click",m=>{m.target===i&&it()}),i.querySelector("#notify-sheet-form")?.addEventListener("submit",m=>{m.preventDefault();const v=Number(i.querySelector("#notify-window-custom")?.value||0),p=Number.isFinite(v)&&v>0?v:r;it(),pe({key:`notify-${e}-${p}`,request:()=>E(`/queue/${e}/notify`,{method:"POST",auth:!0,body:{windowMin:p}}),successMessage:`Guest notified with a ${p} minute window.`})})}function rt(){document.getElementById("arrival-sheet-backdrop")?.remove()}function Xs({entryId:e,guestName:t,initialOtp:a="",entrySummary:i=null}){rt();const n=document.createElement("div");n.id="arrival-sheet-backdrop",n.className="share-sheet-backdrop",n.innerHTML=`
    <div class="share-sheet-panel notify-sheet-panel arrival-sheet-panel">
      <div class="share-sheet-handle"></div>
      <div class="section-head share-sheet-head">
        <div class="section-title">Mark ${c(t)} seated</div>
        <div class="section-sub">Enter the guest OTP to complete the queue journey. No table selection is needed for this venue.</div>
      </div>
      ${i?`
        <div class="seat-context-card" style="margin-bottom:16px;">
          <div class="seat-context-top">
            <div class="seat-context-title">${c(i.guestName||t)}</div>
            <div class="seat-context-state">${c(i.stateLabel||"Called")}</div>
          </div>
          <div class="seat-context-meta">${i.partySize||0} pax · ${c(i.preferenceLabel||"First available")}</div>
          ${i.guestNotes?`<div class="seat-context-notes">Notes: ${c(i.guestNotes)}</div>`:""}
        </div>
      `:""}
      <form id="arrival-sheet-form">
        <div class="form-group">
          <label class="form-label" for="arrival-sheet-otp">Guest OTP</label>
          <input class="form-input mono" id="arrival-sheet-otp" maxlength="6" inputmode="numeric" autocomplete="one-time-code" value="${c(a)}" placeholder="123456">
        </div>
        <div class="row" style="margin-top:16px;">
          <button class="btn btn-primary btn-full" type="submit">Mark seated</button>
          <button class="btn btn-secondary btn-full" id="arrival-sheet-close" type="button">Cancel</button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(n),n.addEventListener("click",r=>{r.target===n&&rt()}),n.querySelector("#arrival-sheet-close")?.addEventListener("click",()=>rt()),n.querySelector("#arrival-sheet-form")?.addEventListener("submit",r=>{r.preventDefault();const o=String(n.querySelector("#arrival-sheet-otp")?.value||"").trim();o&&(rt(),pe({key:`arrival-${e}-${o}`,request:()=>E("/queue/seat",{method:"POST",auth:!0,body:{entryId:e,otp:o}}),successMessage:"Guest marked seated.",nextTab:"history"}))})}function ae(e){const t=ga(e);Q(J({pill:"System",body:`
      <div class="section-head">
        <div class="section-title">Something went wrong</div>
        <div class="section-sub">${c(t)}</div>
      </div>
      <div class="card">
        <div class="card-sub">The frontend hit an unrecoverable error while loading this route.</div>
        <div class="row">
          <a class="btn btn-primary" data-nav href="/">Return home</a>
          <button class="btn btn-secondary" id="retry-page">Retry</button>
        </div>
      </div>
    `})),document.getElementById("retry-page")?.addEventListener("click",()=>{qe().catch(ae)})}function Jt(e){const t=ga(e);console.warn("Background refresh failed:",t),document.querySelectorAll('[data-transient-error="true"]').forEach(n=>n.remove());const i=Da.querySelector(".app-shell");if(i){const n=document.createElement("div");n.className="alert alert-red",n.dataset.transientError="true",n.style.marginBottom="18px",n.innerHTML=`<div>${c(t)} Retrying automatically.</div>`,i.prepend(n)}at(()=>qe(),5e3)}async function qe(){Nt({keepState:!1}),Us();const e=new URLSearchParams(window.location.search).get("route");if(e){const n=e.startsWith("/")?e:`/${e}`;history.replaceState({},"",xe(n))}const t=St(),a=t.replace(/^\/+|\/+$/g,"").split("/").filter(Boolean),i=Ut(t);if(i&&$a(i),a.length===0){await ei();return}if(a[0]==="v"&&a[1]&&a.length===2){await Qa(a[1]);return}if(a[0]==="v"&&a[1]&&a[2]==="session"&&a[3]&&a.length===4){await ti(a[1],decodeURIComponent(a[3]));return}if(a[0]==="v"&&a[1]&&a[2]==="e"&&a[3]&&a[4]==="preorder"&&a.length===5){await Bt(a[1],a[3]);return}if(a[0]==="v"&&a[1]&&a[2]==="e"&&a[3]&&a.length===4){await W(a[1],a[3]);return}if(a[0]==="v"&&a[1]&&a[2]==="staff"&&a[3]==="login"&&a.length===4){await ut(a[1]);return}if(a[0]==="v"&&a[1]&&a[2]==="staff"&&a[3]==="dashboard"&&a.length===4){await F(a[1]);return}if(a[0]==="v"&&a[1]&&a[2]==="admin"&&a[3]==="login"&&a.length===4){await Ve(a[1]);return}if(a[0]==="v"&&a[1]&&a[2]==="admin"&&a[3]==="dashboard"&&a.length===4){await K(a[1]);return}if(a[0]==="staff"&&a[1]==="login"){ot("staff","login");return}if(a[0]==="staff"&&a[1]==="dashboard"){ot("staff","dashboard");return}if(a[0]==="admin"&&a[1]==="login"){ot("admin","login");return}if(a[0]==="admin"&&a[1]==="dashboard"){ot("admin","dashboard");return}Qt(),Q(J({pill:"Flock",body:`
      <div class="section-head">
        <div class="section-title">Route not found</div>
        <div class="section-sub">This path is not part of the closed pilot build.</div>
      </div>
      <a class="btn btn-primary" data-nav href="/">Go to landing</a>
    `}),"Flock | Missing")}function ot(e,t){const a=Ms();if(!a){U("/",{replace:!0});return}if(e==="staff"){U(t==="dashboard"?Be(a):tt(a),{replace:!0});return}U(t==="dashboard"?Dt(a):Le(a),{replace:!0})}function Yt(e,t){const a=te(e),i="The guest waitlist flow is temporarily disabled. Staff and admin tools remain available.",n=R(e,"staffConsole")?`<a class="btn btn-secondary" data-nav href="${tt(t)}">Staff</a>`:"",r=R(e,"adminConsole")?`<a class="btn btn-secondary" data-nav href="${Le(t)}">Admin</a>`:"";Q(`
    <main id="landing">
      <div class="brand">
        <div class="brand-name">fl<em>o</em>ck</div>
        <div class="brand-tag">${c(e.config?.brandConfig?.tagline||"Waitlist · live updates · host desk")}</div>
        <div class="brand-actions">
          <a class="landing-about-link" href="${xe("/about")}" target="_blank" rel="noopener noreferrer">About</a>
        </div>
      </div>
      <div class="role-cards">
        <div class="role-card" style="cursor:default">
          <span class="role-card-icon">Venue</span>
          <div class="role-card-title">${c(a)}</div>
          <div class="role-card-desc">${c(is(e))}</div>
        </div>
        <div class="role-card role-card-guest-paused" style="cursor:default; max-width:360px; min-width:300px;">
          <span class="role-card-icon">Guest flow</span>
          <div class="role-card-title">Guest flow paused</div>
          <div class="role-card-desc" style="margin-bottom:16px;">${c(i)}</div>
          <div class="alert alert-blue">
            <div>Guest joining and guest status links are temporarily unavailable.</div>
          </div>
          <div class="row" style="margin-top:14px; flex-wrap:wrap;">
            <a class="btn btn-secondary" data-nav href="/">Back</a>
            ${n}
            ${r}
          </div>
        </div>
      </div>
    </main>
  `,`Flock | ${a}`)}function Zs(e){const t=[],a=R(e,"guestQueue"),i=wt(e);return a&&i?t.push(`<a class="btn btn-primary btn-sm" data-nav href="${le(e.slug)}">Guest flow</a>`):a&&t.push('<button class="btn btn-secondary btn-sm btn-disabled" type="button" disabled>Guest flow paused</button>'),R(e,"staffConsole")&&t.push(`<a class="btn btn-secondary btn-sm" data-nav href="${tt(e.slug)}">Staff</a>`),R(e,"adminConsole")&&t.push(`<a class="btn btn-secondary btn-sm" data-nav href="${Le(e.slug)}">Admin</a>`),`
    <div class="role-card ${a&&!i?"role-card-guest-paused":""}" style="cursor:default">
      <span class="role-card-icon">${c(e.city||"Venue")}</span>
      <div class="role-card-title">${c(e.brandConfig.displayName||e.name)}</div>
      <div class="role-card-desc">${c(e.brandConfig.tagline||"Venue experience")}</div>
      <div class="muted" style="margin-bottom:14px;">${c(e.name)}${a&&!i?" · Guest flow paused":e.isQueueOpen?" · Queue open":" · Queue closed"}</div>
      <div class="row" style="margin-top:auto; flex-wrap:wrap;">${t.length?t.join(""):'<span class="muted">No public modules enabled.</span>'}</div>
    </div>
  `}async function ei(){Qt();const e=await E("/venues/public");Q(`
    <main id="landing">
      <div class="brand">
        <div class="brand-name">fl<em>o</em>ck</div>
        <div class="brand-tag">Select a venue and open only the modules that venue actually uses.</div>
        <div class="brand-actions">
          <a class="landing-about-link" href="${xe("/about")}" target="_blank" rel="noopener noreferrer">About</a>
        </div>
      </div>
      <div class="role-cards">
        ${e.length?e.map(t=>Zs(t)).join(""):`
          <div class="role-card" style="cursor:default">
            <span class="role-card-icon">Setup</span>
            <div class="role-card-title">No venues available</div>
            <div class="role-card-desc">Create or seed a venue first, then the selector will expose the enabled modules here.</div>
            <div class="role-card-cta">•</div>
          </div>
        `}
      </div>
    </main>
  `,"Flock")}async function Qa(e){const t=await E(`/venues/${e}`);ce(t);const a=Bs(e),i=a?ye(a):null,n=de(),r=R(t,"guestQueue"),o=wt(t),m=re(t),v=H(t),p=Ie(t);let g=r&&t.config?.uiConfig?.showContinueEntry&&a;const T=te(t),A=ka(t)?`${t.address}, ${t.city}. Deposit default: ${t.depositPercent}%.`:is(t),P=m||v?"Join the waitlist":"Join the queue",d=m||v?"Join waitlist":"Join queue",k=Fi(t),B="barrel_room_waitlist_whatsapp_v1";if(r&&!o){Yt(t,e);return}if(g&&i?.guestToken)try{const V=await E(`/queue/${a}`,{auth:"guest",guestToken:i.guestToken});(v?["WAITING","NOTIFIED"]:["WAITING","NOTIFIED","SEATED"]).includes(V?.status)||(Oe(e),g=!1)}catch(V){ne(V.message)&&(Te(a),Oe(e),g=!1)}Q(`
    <main id="landing">
      <div class="brand">
        <div class="brand-name">fl<em>o</em>ck</div>
        <div class="brand-tag">${c(t.config?.brandConfig?.tagline||(v?"Waitlist · host call · live updates":p?"Waitlist · host nudge · live updates":"Queue · Pre-order · Pay"))}</div>
        <div class="brand-actions">
          <a class="landing-about-link" href="${xe("/about")}" target="_blank" rel="noopener noreferrer">About</a>
        </div>
      </div>
      <div class="role-cards">
        <div class="role-card" style="cursor:default">
          <span class="role-card-icon">Venue</span>
          <div class="role-card-title">${c(T)}</div>
          <div class="role-card-desc">${c(A)}</div>
        </div>
        <div class="role-card" style="cursor:default; max-width:360px; min-width:300px;">
          <div class="role-card-title">${r?P:"Guest queue unavailable"}</div>
          <div class="role-card-desc" style="margin-bottom:16px;">${c(_i(t))}</div>
          ${n?Z(n):""}
          ${g?`
            <div class="alert alert-blue">
              <div>Active queue entry found for this device.</div>
            </div>
            <a class="btn btn-secondary btn-full" data-nav href="${ge(e,a)}" style="margin-bottom:14px;">Continue existing entry</a>
          `:""}
          ${r?`
            <form id="join-form" autocomplete="on">
              <div class="form-group">
                <label class="form-label" for="guest-name">Guest name</label>
                <input class="form-input" id="guest-name" name="name" required maxlength="80" placeholder="Asha" autocomplete="name" autocapitalize="words">
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="guest-phone">Phone</label>
                  <input class="form-input" id="guest-phone" name="tel" required type="tel" placeholder="9876543210" inputmode="tel" autocomplete="tel" enterkeyhint="next">
                </div>
                <div class="form-group">
                  <label class="form-label" for="party-size">Party size</label>
                  <input class="form-input" id="party-size" required type="number" min="1" max="20" value="2">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="guest-seating-preference">Seating preference</label>
                  <select class="form-select" id="guest-seating-preference">
                    <option value="FIRST_AVAILABLE">First available</option>
                    <option value="INDOOR">Indoor</option>
                    <option value="OUTDOOR">Outdoor</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="guest-notes">Guest notes</label>
                  <textarea class="form-input guest-notes-input" id="guest-notes" maxlength="240" rows="3" placeholder="Optional notes for the host desk."></textarea>
                </div>
              </div>
              ${k?`
                <label class="checkbox-row" style="margin: 0 0 14px;">
                  <input type="checkbox" id="guest-whatsapp-consent" required>
                  <span>I agree to receive WhatsApp updates about my waitlist status from ${c(T)} on this number.</span>
                </label>
              `:""}
              <button class="btn btn-primary btn-full" type="submit" ${t.isQueueOpen?"":"disabled"}>
                ${t.isQueueOpen?d:"Queue closed"}
              </button>
            </form>
          `:`
            <div class="alert alert-blue">
              <div>This venue is configured without the guest queue module. Use the venue selector to enter any enabled staff or admin tools instead.</div>
            </div>
            <div class="row" style="flex-wrap:wrap;">
              ${R(t,"staffConsole")?`<a class="btn btn-secondary" data-nav href="${tt(e)}">Open staff console</a>`:""}
              ${R(t,"adminConsole")?`<a class="btn btn-secondary" data-nav href="${Le(e)}">Open admin console</a>`:""}
            </div>
          `}
        </div>
      </div>
    </main>
  `,`Flock | ${T}`),document.getElementById("join-form")?.addEventListener("submit",async V=>{if(V.preventDefault(),s.guestJoinSubmitting)return;const G=V.currentTarget.querySelector('button[type="submit"]');s.guestJoinSubmitting=!0,G&&(G.disabled=!0,G.textContent="Joining...");const Y=document.getElementById("guest-name").value.trim(),N=Je(document.getElementById("guest-phone").value),M=Number(document.getElementById("party-size").value),_=document.getElementById("guest-seating-preference")?.value||"FIRST_AVAILABLE",q=document.getElementById("guest-notes")?.value.trim()||"",L=!!document.getElementById("guest-whatsapp-consent")?.checked;try{const C=await E("/queue",{method:"POST",body:{venueId:t.id,guestName:Y,guestPhone:N,partySize:M,seatingPreference:_,guestNotes:q||void 0,whatsappConsentGiven:L,whatsappConsentTextVersion:L?B:void 0}});Vt(e,C.id),Ye({entryId:C.id,venueSlug:e,venueId:t.id,guestToken:C.guestToken,otp:C.otp}),S("green",`Joined queue. OTP ${C.otp} issued.`),U(ge(e,C.id))}catch(C){S("red",C.message),await Qa(e)}finally{s.guestJoinSubmitting=!1}})}async function W(e,t){let a=ye(t);const i=await La(e);if(ce(i),!wt(i)){Yt(i,e);return}const n=te(i),r=Ws();let o=!1;if(!a?.guestToken&&r){const q=await oa({slug:e,entryId:t,venue:i,accessToken:r});q?.guestToken&&(a=q,o=!0)}const m=R(i,"partyShare"),v=R(i,"finalPayment"),p=re(i),g=H(i),T=async(q={})=>{const{serverSide:L=!0,successMessage:C="You left the waitlist."}=q;if(!s.guestLeaveSubmitting){s.guestLeaveSubmitting=!0;try{const I=ye(t);L&&I?.guestToken&&await E(`/queue/${t}/leave`,{method:"DELETE",auth:"guest",guestToken:I.guestToken}),Te(t),Oe(e),$e(t,{}),S("green",C),U(le(e))}catch(I){S("red",I.message||"Unable to leave the waitlist right now."),await W(e,t)}finally{s.guestLeaveSubmitting=!1}}};if(!a?.guestToken){const q=de();Q(J({pill:"Guest",body:`
        ${q?Z(q):""}
        <div class="card">
          <div class="card-title">Restore your guest session</div>
          <div class="card-sub">This device no longer has the active guest session token. Enter the seating OTP once to recover the queue entry securely.</div>
          <form id="recover-guest-session-form">
            <div class="form-group">
                <label class="form-label" for="guest-session-otp">Seating OTP</label>
                <input class="form-input" id="guest-session-otp" required maxlength="6" placeholder="123456">
              </div>
              <button class="btn btn-secondary btn-full" type="submit">Restore session</button>
          </form>
          <div style="margin-top:14px; border-top:1px solid var(--border); padding-top:14px;">
            <div class="card-sub" style="margin-bottom:10px;">Wrong device or stale state? Clear the saved session on this device and start again.</div>
            <button class="btn btn-ghost btn-full" id="clear-guest-session-btn" type="button">Clear saved session</button>
          </div>
        </div>
      `,right:`<a class="btn btn-secondary btn-sm" data-nav href="${le(e)}">Venue</a>`}),`Flock | ${n}`),document.getElementById("recover-guest-session-form")?.addEventListener("submit",async L=>{if(L.preventDefault(),s.guestSessionRestoring)return;const C=L.currentTarget.querySelector('button[type="submit"]');s.guestSessionRestoring=!0,C&&(C.disabled=!0,C.textContent="Restoring...");const I=document.getElementById("guest-session-otp").value.trim();try{const O=await E(`/queue/${t}/session`,{method:"POST",body:{otp:I}});Ye({entryId:t,venueSlug:e,venueId:i.id,guestToken:O.guestToken,otp:I}),S("green","Guest session restored."),await W(e,t)}catch(O){S("red",O.message),await W(e,t)}finally{s.guestSessionRestoring=!1}}),document.getElementById("clear-guest-session-btn")?.addEventListener("click",()=>{T({serverSide:!1,successMessage:"Saved session cleared from this device."}).catch(ae)});return}let A;try{A=await E(Rt(i,t),{auth:"guest",guestToken:a.guestToken})}catch(q){if(ne(q.message)&&r&&!o){Te(t);const L=await oa({slug:e,entryId:t,venue:i,accessToken:r});if(L?.guestToken){a=L,o=!0;try{A=await E(Rt(i,t),{auth:"guest",guestToken:a.guestToken})}catch(C){if(/Unauthorized|expired|invalid/i.test(C.message)){Te(t),S("amber","Your guest session expired on this device. Restore it with the seating OTP."),await W(e,t);return}Q(J({pill:"Guest",body:`
              <div class="section-head">
                <div class="section-title">Guest session unavailable</div>
                <div class="section-sub">${c(C.message||"We could not refresh this table session right now.")}</div>
              </div>
              <div class="card">
                <div class="card-sub">Your guest token is still kept on this device. This looks like a temporary server issue, not a lost session.</div>
                <div class="row">
                  <button class="btn btn-primary" id="retry-guest-route" type="button">Retry</button>
                  <a class="btn btn-secondary" data-nav href="${le(e)}">Venue</a>
                </div>
              </div>
            `,right:'<a class="btn btn-secondary btn-sm" data-nav href="/">Exit</a>'}),`Flock | ${n}`),document.getElementById("retry-guest-route")?.addEventListener("click",()=>{W(e,t).catch(ae)});return}}}if(/Unauthorized|expired|invalid/i.test(q.message)){Te(t),S("amber","Your guest session expired on this device. Restore it with the seating OTP."),await W(e,t);return}Q(J({pill:"Guest",body:`
        <div class="section-head">
          <div class="section-title">Guest session unavailable</div>
          <div class="section-sub">${c(q.message||"We could not refresh this table session right now.")}</div>
        </div>
        <div class="card">
          <div class="card-sub">Your guest token is still kept on this device. This looks like a temporary server issue, not a lost session.</div>
          <div class="row">
            <button class="btn btn-primary" id="retry-guest-route" type="button">Retry</button>
            <a class="btn btn-secondary" data-nav href="${le(e)}">Venue</a>
          </div>
        </div>
      `,right:'<a class="btn btn-secondary btn-sm" data-nav href="/">Exit</a>'}),`Flock | ${n}`),document.getElementById("retry-guest-route")?.addEventListener("click",()=>{W(e,t).catch(ae)});return}H(i)&&["COMPLETED","CANCELLED","NO_SHOW"].includes(A.status)&&Oe(e),Vt(e,t),r&&Ba(),A.status==="SEATED"&&m?await Yi(A,a):(s.activePartySessionId=null,s.partySessionMeta=null,s.partyParticipants=[],pt());const P=de(),d=ze(t),k=Et(i.menuCategories||[],d),B=et(i)&&(A.status==="SEATED"||A.status==="COMPLETED")?await E(`/orders/bill/${t}`,{auth:"guest",guestToken:a.guestToken}).catch(()=>null):null;s.activeGuestView={slug:e,entryId:t,entry:A,venue:i,bill:B,guestSession:a,refreshSeatedShell:null};const V=A.depositPaid>0,G=p?A.status==="WAITING"?2:3:A.status==="COMPLETED"?5:A.status==="SEATED"?4:V?2:1,Y=Pa(i),N=ns(i,A),M=A.status==="SEATED"&&!p&&!g?`
      ${qt(G,Y)}
      ${P?Z(P):""}
      ${Pi({entry:A,venue:i,bill:B,guestSession:a})}
    `:`
      <div id="guest-live-banner"></div>
      <div id="guest-live-stepbar">${qt(G,Y)}</div>
      ${P?Z(P):""}
      <div id="guest-live-primary">
        <div id="guest-live-hero">${rs(A,a,i)}</div>
        <div id="guest-live-cards">${os({slug:e,entry:A,venue:i,bill:B,guestSession:a,tableCartSummary:k})}</div>
        ${N?`<div id="guest-live-content">${N}</div>`:""}
      </div>
    `,_=["WAITING","NOTIFIED","SEATED"].includes(A.status)&&m&&!!A.partySession?.joinToken;if(Q(J({pill:"Guest",body:M,right:`
      ${_?'<button class="btn btn-secondary btn-sm" id="guest-invite-cta" type="button">Invite others</button>':""}
      <a class="btn btn-secondary btn-sm" data-nav href="/">Exit</a>
    `}),`Flock | ${n}`),_&&(Ha(e,A.partySession.joinToken,240),document.getElementById("guest-invite-cta")?.addEventListener("click",()=>{li({slug:e,joinToken:A.partySession.joinToken})})),A.status==="SEATED"&&!p){["menu","bucket","ordered"].includes(s.guestTray)||(s.guestTray=i.config?.uiConfig?.defaultGuestTray||"menu"),s.guestTrayUserChosen||(s.guestTray=i.config?.uiConfig?.defaultGuestTray||"menu"),Ci({slug:e,entry:A,venue:i,bill:B,guestSession:a});return}document.getElementById("preorder-cta")?.addEventListener("click",()=>{U(Fs(e,t))}),document.getElementById("leave-waitlist-cta")?.addEventListener("click",()=>{T().catch(ae)}),document.getElementById("final-pay-cta")?.addEventListener("click",async()=>{if(!v||s.paymentSubmitting)return;const q=document.getElementById("final-pay-cta");s.paymentSubmitting=!0,q&&(q.disabled=!0,q.textContent="Preparing payment...");try{await vt({title:"Flock final bill",initiatePath:"/payments/final/initiate",initiateBody:{venueId:i.id,queueEntryId:t},capturePath:"/payments/final/capture",prefill:{name:A.guestName,contact:A.guestPhone},auth:"guest",guestToken:a.guestToken,apiRequest:E}),S("green","Final payment captured."),await W(e,t)}catch(L){S("red",L.message),await W(e,t)}finally{s.paymentSubmitting=!1}}),document.getElementById("guest-done-cta")?.addEventListener("click",()=>{Te(t),Oe(e),$e(t,{}),U(le(e))}),document.getElementById("recover-guest-session-form")?.addEventListener("submit",async q=>{if(q.preventDefault(),s.guestSessionRestoring)return;const L=q.currentTarget.querySelector('button[type="submit"]');s.guestSessionRestoring=!0,L&&(L.disabled=!0,L.textContent="Restoring...");const C=document.getElementById("guest-session-otp").value.trim();try{const I=await E(`/queue/${t}/session`,{method:"POST",body:{otp:C}});Ye({entryId:t,venueSlug:e,venueId:i.id,guestToken:I.guestToken,otp:a?.otp||C}),S("green","Guest ordering session restored."),await W(e,t)}catch(I){S("red",I.message),await W(e,t)}finally{s.guestSessionRestoring=!1}}),["WAITING","NOTIFIED"].includes(A.status)?(Va({slug:e,entryId:t,venue:i,guestToken:a.guestToken}),s.shareSheetOpen||at(()=>zt(e,t),_a(i))):Ae()}async function zt(e,t){const a=Na();if(!a||a.slug!==e||a.entryId!==t)return;const i=ye(t);if(!i?.guestToken){await W(e,t);return}let n=s.activeGuestView?.slug===e?s.activeGuestView.venue:s.guestVenueCacheBySlug[e];n||(n=await La(e));const r=await E(Rt(n,t),{auth:"guest",guestToken:i.guestToken});if(!re(n)||!["WAITING","NOTIFIED"].includes(r.status)){Ae(),await W(e,t);return}const o=document.getElementById("guest-live-hero"),m=document.getElementById("guest-live-cards"),v=document.getElementById("guest-live-content"),p=document.getElementById("guest-live-stepbar"),g=document.getElementById("guest-live-banner");if(!o||!m||!p||!g){await W(e,t);return}ce(n);const T=r.status==="WAITING"?2:3,A=Pa(n);if(g.innerHTML="",p.innerHTML=qt(T,A),o.innerHTML=rs(r,i,n),m.innerHTML=os({slug:e,entry:r,venue:n,bill:null,guestSession:i,tableCartSummary:null}),v){const P=ns(n,r);v.innerHTML=P}s.activeGuestView={...s.activeGuestView||{},slug:e,entryId:t,entry:r,venue:n,bill:null,guestSession:i},Va({slug:e,entryId:t,venue:n,guestToken:i.guestToken}),document.getElementById("leave-waitlist-cta")?.addEventListener("click",()=>{const P=ye(t);!P?.guestToken||s.guestLeaveSubmitting||(s.guestLeaveSubmitting=!0,E(`/queue/${t}/leave`,{method:"DELETE",auth:"guest",guestToken:P.guestToken}).then(()=>{Te(t),Oe(e),$e(t,{}),S("green","You left the waitlist."),U(le(e))}).catch(async d=>{s.guestLeaveSubmitting=!1,S("red",d.message||"Unable to leave the waitlist right now."),await W(e,t)}))}),at(()=>zt(e,t),_a(n))}async function ti(e,t){const a=await E(`/venues/${e}`);if(ce(a),!wt(a)){Yt(a,e);return}const i=te(a),n=de();if(!R(a,"partyShare")){Q(J({pill:"Join",body:`
        <div class="card join-session-card">
          <div class="card-title">Shared table sessions unavailable</div>
          <div class="card-sub">${c(i)} is currently configured without the shared party module.</div>
          <a class="btn btn-primary btn-full" data-nav href="${le(e)}">Back to venue</a>
        </div>
      `,right:`<a class="btn btn-secondary btn-sm" data-nav href="${le(e)}">Venue</a>`}),`Flock | ${i}`);return}Q(J({pill:"Join",body:`
      ${n?Z(n):""}
      <div class="card join-session-card">
        <div class="card-title">Join this table session</div>
        <div class="card-sub">Enter your name to join the active table and order with the group.</div>
        <form id="join-party-session-form">
          <div class="form-group">
            <label class="form-label" for="join-display-name">Your name</label>
            <input class="form-input" id="join-display-name" required maxlength="48" placeholder="Aditi">
          </div>
          <div id="join-party-session-error"></div>
          <div class="row">
            <a class="btn btn-secondary" data-nav href="${le(e)}">Back to venue</a>
            <button class="btn btn-primary" id="join-party-session-submit" type="submit">
              ${s.sessionJoinSubmitting?"Joining...":"Join table"}
            </button>
          </div>
        </form>
      </div>
    `,right:`<a class="btn btn-secondary btn-sm" data-nav href="${le(e)}">Venue</a>`}),`Flock | Join ${i}`),document.getElementById("join-party-session-form")?.addEventListener("submit",async r=>{if(r.preventDefault(),s.sessionJoinSubmitting)return;const o=document.getElementById("join-display-name"),m=document.getElementById("join-party-session-error"),v=document.getElementById("join-party-session-submit"),p=o?.value.trim();if(!p){m&&(m.innerHTML=Z({kind:"red",message:"Enter your name to continue."}));return}s.sessionJoinSubmitting=!0,s.sessionJoinError="",v&&(v.disabled=!0,v.textContent="Joining..."),m&&(m.innerHTML="");try{const g=await E(`/party-sessions/join/${encodeURIComponent(t)}`,{method:"POST",body:{displayName:p}}),T=ye(g.queueEntryId);Vt(e,g.queueEntryId),Ye({entryId:g.queueEntryId,venueSlug:e,venueId:g.venueId,guestToken:g.guestToken,otp:T?.otp||"",isPartyJoiner:!0,partySessionId:g.sessionId,participantId:g.participant?.id||null}),S("green",`Joined ${i}.`),U(ge(e,g.queueEntryId))}catch(g){const T=/invalid|expired/i.test(g.message)?"This invite is invalid or expired.":g.message;s.sessionJoinError=T,m&&(m.innerHTML=Z({kind:"red",message:T})),v&&(v.disabled=!1,v.textContent="Join table")}finally{s.sessionJoinSubmitting=!1}})}function $t(e,t){return`${window.location.origin}${Gs(e,t)}`}function ai(e){return navigator.clipboard?.writeText?navigator.clipboard.writeText(e):new Promise((t,a)=>{const i=document.createElement("textarea");i.value=e,i.setAttribute("readonly","readonly"),i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select();try{const n=document.execCommand("copy");if(document.body.removeChild(i),!n){a(new Error("Clipboard unavailable"));return}t()}catch(n){document.body.removeChild(i),a(n)}})}async function si(e,t){const a=$t(e,t);await ai(a),S("green","Invite link copied"),s.shareLink=a}function ja(e,t=240){const a=Math.max(180,Math.min(320,Number(t)||240)),i=c(e),n=Array.from({length:49},(o,m)=>{const v=m%7,p=Math.floor(m/7);return(m+e.length+v*p)%3!==0?`<rect x="${36+v*18}" y="${36+p*18}" width="12" height="12" rx="2" fill="#211712"/>`:""}).join(""),r=`
    <svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${a}" viewBox="0 0 240 240" role="img" aria-label="Invite link panel">
      <rect width="240" height="240" rx="28" fill="#fff8ed"/>
      <rect x="20" y="20" width="200" height="200" rx="22" fill="none" stroke="#d7b26a" stroke-width="6"/>
      <rect x="36" y="36" width="44" height="44" rx="8" fill="#211712"/>
      <rect x="160" y="36" width="44" height="44" rx="8" fill="#211712"/>
      <rect x="36" y="160" width="44" height="44" rx="8" fill="#211712"/>
      ${n}
      <text x="120" y="226" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="10" fill="#6f5a3e">${i.slice(0,34)}</text>
    </svg>
  `;return`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(r)}`}function Ha(e,t,a=240){const i=$t(e,t),n=ja(i,a);if(s.shareQrKey===i&&s.shareQrSrc===n)return n;s.shareQrKey=i,s.shareQrSrc=n;const r=new Image;return r.decoding="async",r.loading="eager",r.src=n,n}async function ii(e,t,a=240){if(e){s.shareQrLoading=!0,e.innerHTML='<div class="share-qr-loading">Loading QR…</div>';try{const i=new Image;i.className="share-qr-image",i.alt="Invite QR code",i.decoding="async",i.loading="lazy",i.addEventListener("load",()=>{s.shareQrLoading=!1,e.innerHTML="",e.appendChild(i)},{once:!0}),i.addEventListener("error",()=>{s.shareQrLoading=!1,e.innerHTML='<div class="alert alert-amber"><div>QR is unavailable right now, but the invite link still works.</div></div>'},{once:!0}),i.src=s.shareQrSrc||ja(t,a)}catch{s.shareQrLoading=!1,e.innerHTML='<div class="alert alert-amber"><div>QR is unavailable right now, but the invite link still works.</div></div>'}}}async function ni(e,t){const a=$t(e,t);if(typeof navigator.share!="function")throw new Error("Native sharing is unavailable on this browser");await navigator.share({title:"Join this Flock table session",text:"Join this table session and order with the group.",url:a})}function ri(){const e=s.shareLink,t=typeof navigator.share=="function";return`
    <div class="share-sheet-panel">
      <div class="share-sheet-handle"></div>
      <div class="section-head share-sheet-head">
        <div class="section-title">Invite others</div>
        <div class="section-sub">Invite others to join this table session.</div>
      </div>
      <div class="share-link-row">
        <div class="share-link-preview">${c(e)}</div>
        <button class="btn btn-secondary" id="share-copy-link" type="button">Copy</button>
      </div>
      <div class="share-qr-panel">
        <div class="share-qr-frame" id="share-qr-inline-host"></div>
      </div>
      ${t?`
        <button class="btn btn-secondary btn-full" id="share-native-share" type="button">Share</button>
      `:""}
      <button class="btn btn-secondary btn-full" id="share-close-sheet" type="button">Close</button>
    </div>
  `}function oi(){if(document.getElementById("share-sheet-backdrop")?.remove(),!s.shareSheetOpen||!s.shareContext)return;const t=document.createElement("div");t.id="share-sheet-backdrop",t.className="share-sheet-backdrop",t.innerHTML=ri(),document.body.appendChild(t),t.addEventListener("click",a=>{a.target===t&&Nt()}),t.querySelector("#share-close-sheet")?.addEventListener("click",()=>Nt()),t.querySelector("#share-copy-link")?.addEventListener("click",async()=>{try{await si(s.shareContext.slug,s.shareContext.joinToken)}catch{t.querySelector(".share-sheet-head")?.insertAdjacentHTML("afterend",Z({kind:"amber",message:"Copy failed. Select the invite link manually."}))}}),t.querySelector("#share-native-share")?.addEventListener("click",async()=>{try{await ni(s.shareContext.slug,s.shareContext.joinToken)}catch(a){if(a?.name==="AbortError")return;t.querySelector(".share-sheet-head")?.insertAdjacentHTML("afterend",Z({kind:"amber",message:"Sharing is unavailable right now. Copy the invite link instead."}))}}),ii(t.querySelector("#share-qr-inline-host"),s.shareLink,240)}function li({slug:e,joinToken:t}){Me(),s.shareContext={slug:e,joinToken:t},s.shareLink=$t(e,t),Ha(e,t,240),s.shareSheetOpen=!0,oi()}function Nt(e={}){const t=e.keepState===!0;s.shareSheetOpen=!1,t||(s.shareLink="",s.shareQrKey="",s.shareQrSrc="",s.shareContext=null),document.getElementById("share-sheet-backdrop")?.remove()}async function Bt(e,t){const a=ye(t);if(!a?.guestToken){S("amber","Restore the guest session before placing a pre-order."),U(ge(e,t));return}const[i,n]=await Promise.all([E(`/venues/${e}`),E(`/queue/${t}`,{auth:"guest",guestToken:a.guestToken})]);if(ce(i),!R(i,"preOrder")){S("amber","Pre-order is disabled for this venue."),U(ge(e,t));return}if(!["WAITING","NOTIFIED"].includes(n.status)){S("amber","Pre-order is only available while the guest is still in queue."),U(ge(e,t));return}if(n.depositPaid>0){S("amber","A deposit-backed pre-order already exists for this entry."),U(ge(e,t));return}const r=de(),o=Ea(t),m=Et(i.menuCategories||[],o);Q(J({pill:"Pre-order",body:`
      ${r?Z(r):""}
      <div class="preorder-page-shell">
        <div class="section-head">
          <div class="section-title">Pre-order while waiting</div>
          <div class="section-sub">Build the deposit-backed round here. The summary stays reachable on mobile while you browse.</div>
        </div>
        <div class="grid grid-2 preorder-grid">
          <div class="preorder-menu-shell">
            ${(i.menuCategories||[]).length?ts(i.menuCategories||[],s.guestMenuActiveCategory||i.menuCategories?.[0]?.id||null):""}
            ${Hi(i.menuCategories||[],o)}
          </div>
          <div class="card preorder-summary-card">
            <div class="card-title">Order summary</div>
            <div class="card-sub">Deposit required: ${i.depositPercent}% of the GST-inclusive order value.</div>
            ${m.lines.length?m.lines.map(v=>`
              <div class="order-line">
                <div>
                  <div class="order-line-name">${c(v.name)}</div>
                  <div class="order-line-qty">${v.quantity} x ${x(v.unitTotal)}</div>
                </div>
                <div class="order-line-price">${x(v.total)}</div>
              </div>
            `).join(""):'<div class="empty-state">Add items to build the pre-order.</div>'}
            <div class="order-total">
              <div class="order-total-label">Total incl GST</div>
              <div class="order-total-val">${x(m.total)}</div>
            </div>
            <div class="row" style="margin-top:16px;">
              <a class="btn btn-secondary" data-nav href="/v/${e}/e/${t}">Back</a>
              <button class="btn btn-primary" data-submit-preorder ${m.lines.length?"":"disabled"}>${s.preorderSubmitting?"Preparing payment...":"Pay deposit"}</button>
            </div>
          </div>
        </div>
        <div class="mobile-order-dock">
          <div class="mobile-order-dock-main">
            <div class="mobile-order-dock-meta">${m.lines.reduce((v,p)=>v+p.quantity,0)} items · Deposit ${i.depositPercent}%</div>
            <div class="mobile-order-dock-total">${x(m.total)}</div>
          </div>
          <button class="btn btn-primary" data-submit-preorder ${m.lines.length?"":"disabled"}>${s.preorderSubmitting?"Preparing payment...":"Pay deposit"}</button>
        </div>
      </div>
    `,right:`<a class="btn btn-secondary btn-sm" data-nav href="/v/${e}/e/${t}">Back</a>`}),"Flock | Pre-order"),document.querySelectorAll("[data-category-jump]").forEach(v=>{v.addEventListener("click",()=>{const p=v.getAttribute("data-category-jump");s.guestMenuActiveCategory=p,document.getElementById(`guest-category-${p}`)?.scrollIntoView({behavior:"smooth",block:"start"})})}),as(),document.querySelectorAll("[data-cart-item]").forEach(v=>{v.addEventListener("click",()=>{const p=v.getAttribute("data-item-id"),g=Number(v.getAttribute("data-delta"));qs(t,p,g),Bt(e,t).catch(ae)})}),document.querySelectorAll("[data-submit-preorder]").forEach(v=>v.addEventListener("click",async()=>{if(!s.preorderSubmitting){s.preorderSubmitting=!0,document.querySelectorAll("[data-submit-preorder]").forEach(p=>{p.disabled=!0,p.textContent="Preparing payment..."});try{const p=await E("/orders/preorder",{method:"POST",auth:"guest",guestToken:a.guestToken,body:{queueEntryId:t,items:m.lines.map(g=>({menuItemId:g.id,quantity:g.quantity}))}});await vt({title:"Flock deposit",initiatePath:"/payments/deposit/initiate",initiateBody:{venueId:i.id,queueEntryId:t,orderId:p.id},capturePath:"/payments/deposit/capture",prefill:{name:n.guestName,contact:n.guestPhone},auth:"guest",guestToken:a.guestToken,apiRequest:E}),wa(t,{}),S("green","Deposit captured. Your pre-order is now locked in."),U(`/v/${e}/e/${t}`)}catch(p){S("red",p.message),await Bt(e,t)}finally{s.preorderSubmitting=!1}}}))}async function ut(e=me()){if(!e){U("/",{replace:!0});return}const t=await E(`/venues/${e}`);ce(t);const a=te(t),i=sessionStorage.getItem(st)||"",n=de(),r=he();if(r?.venueSlug===e){U(Be(e),{replace:!0});return}if(r?.venueSlug&&r.venueSlug!==e&&j(),!R(t,"staffConsole")){Q(J({pill:"Staff",body:`
        <div class="card">
          <div class="card-title">Staff console unavailable</div>
          <div class="card-sub">${c(a)} is currently configured without the staff console module.</div>
          <a class="btn btn-primary btn-full" data-nav href="/">Return to venue selector</a>
        </div>
      `,right:'<a class="btn btn-secondary btn-sm" data-nav href="/">Exit</a>'}),`Flock | ${a}`);return}Q(J({pill:"Staff",body:`
      ${n?Z(n):""}
      <div class="section-head">
        <div class="section-title">Staff sign in</div>
        <div class="section-sub">${c(a)} host console.</div>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Send code</div>
          <div class="card-sub">Enter your staff phone number to continue.</div>
          <form id="staff-send-form" autocomplete="on">
            <div class="form-group">
              <label class="form-label" for="staff-phone">Phone</label>
              <input class="form-input" id="staff-phone" name="tel" required type="tel" placeholder="9876543210" inputmode="tel" autocomplete="tel" enterkeyhint="next" value="${c(i)}">
            </div>
            <button class="btn btn-primary btn-full" type="submit">Send code</button>
          </form>
        </div>
        <div class="card">
          <div class="card-title">Enter code</div>
          <div class="card-sub">If one-time code autofill is enabled for this venue, it will appear here automatically.</div>
          <form id="staff-verify-form" autocomplete="on">
            <div class="form-group">
              <label class="form-label" for="staff-code">OTP code</label>
              <input class="form-input" id="staff-code" required maxlength="6" placeholder="123456" inputmode="numeric" autocomplete="one-time-code">
            </div>
            <button class="btn btn-secondary btn-full" type="submit">Verify &amp; enter</button>
          </form>
        </div>
      </div>
    `,right:'<a class="btn btn-secondary btn-sm" data-nav href="/">Exit</a>'}),`Flock | ${a} staff`),document.getElementById("staff-send-form")?.addEventListener("submit",async o=>{o.preventDefault();const m=Je(document.getElementById("staff-phone").value);try{const v=await E("/auth/staff/otp/send",{method:"POST",body:{phone:m,venueId:t.id}});if(sessionStorage.setItem(st,m),v?.otp?(sessionStorage.setItem("flock_staff_auto_otp",v.otp),S("green","Code auto-filled for this session.")):S("green","Code sent. Enter it to access the console."),await ut(e),v?.otp){const p=document.getElementById("staff-code");p&&(p.value=v.otp)}}catch(v){S("red",v.message),await ut(e)}}),document.getElementById("staff-verify-form")?.addEventListener("submit",async o=>{o.preventDefault();const m=Je(sessionStorage.getItem(st)||document.getElementById("staff-phone").value),v=document.getElementById("staff-code").value.trim();try{const p=await E("/auth/staff/otp/verify",{method:"POST",body:{phone:m,code:v,venueId:t.id}});localStorage.setItem(Ke,JSON.stringify({...p,venueSlug:t.slug,venueId:t.id})),sessionStorage.removeItem(st),U(Be(t.slug))}catch(p){S("red",p.message),await ut(e)}})}async function Ve(e=me()){if(!e){U("/",{replace:!0});return}const t=await E(`/venues/${e}`);ce(t);const a=te(t),i=sessionStorage.getItem(Ge)||"",n=de(),r=he();if(r?.venueSlug===e&&xt(r.staff?.role)){U(Dt(e),{replace:!0});return}if(r?.venueSlug&&r.venueSlug!==e&&j(),!R(t,"adminConsole")){Q(J({pill:"Admin",body:`
        <div class="card">
          <div class="card-title">Admin console unavailable</div>
          <div class="card-sub">${c(a)} is currently configured without the admin console module.</div>
          <a class="btn btn-primary btn-full" data-nav href="/">Return to venue selector</a>
        </div>
      `,right:'<a class="btn btn-secondary btn-sm" data-nav href="/">Exit</a>'}),`Flock | ${a}`);return}Q(J({pill:"Admin",body:`
      ${n?Z(n):""}
      <div class="section-head">
        <div class="section-title">Admin sign in</div>
        <div class="section-sub">${c(a)} admin tools.</div>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Send code</div>
          <div class="card-sub">Enter a manager or owner phone number to continue.</div>
          <form id="admin-send-form" autocomplete="on">
            <div class="form-group">
              <label class="form-label" for="admin-phone">Phone</label>
              <input class="form-input" id="admin-phone" name="tel" required type="tel" placeholder="9876543210" inputmode="tel" autocomplete="tel" enterkeyhint="next" value="${c(i)}">
            </div>
            <button class="btn btn-primary btn-full" type="submit">Send code</button>
          </form>
        </div>
        <div class="card">
          <div class="card-title">Enter code</div>
          <div class="card-sub">If one-time code autofill is enabled for this venue, it will appear here automatically. Only manager and owner roles can continue.</div>
          <form id="admin-verify-form" autocomplete="on">
            <div class="form-group">
              <label class="form-label" for="admin-code">OTP code</label>
              <input class="form-input" id="admin-code" required maxlength="6" placeholder="123456" inputmode="numeric" autocomplete="one-time-code">
            </div>
            <button class="btn btn-secondary btn-full" type="submit">Verify &amp; enter</button>
          </form>
        </div>
      </div>
    `,right:'<a class="btn btn-secondary btn-sm" data-nav href="/">Exit</a>'}),`Flock | ${a} admin`),document.getElementById("admin-send-form")?.addEventListener("submit",async o=>{o.preventDefault();const m=Je(document.getElementById("admin-phone").value);try{const v=await E("/auth/staff/otp/send",{method:"POST",body:{phone:m,venueId:t.id}});if(sessionStorage.setItem(Ge,m),v?.otp?S("green","Code auto-filled for this session."):S("green","Code sent. Only manager and owner roles can continue."),await Ve(e),v?.otp){const p=document.getElementById("admin-code");p&&(p.value=v.otp)}}catch(v){S("red",v.message),await Ve(e)}}),document.getElementById("admin-verify-form")?.addEventListener("submit",async o=>{o.preventDefault();const m=Je(sessionStorage.getItem(Ge)||document.getElementById("admin-phone").value),v=document.getElementById("admin-code").value.trim();try{const p=await E("/auth/staff/otp/verify",{method:"POST",body:{phone:m,code:v,venueId:t.id}});if(!xt(p.staff?.role)){sessionStorage.removeItem(Ge),S("red","This staff role cannot open the admin console."),await Ve(e);return}localStorage.setItem(Ke,JSON.stringify({...p,venueSlug:t.slug,venueId:t.id})),sessionStorage.removeItem(Ge),U(Dt(t.slug))}catch(p){S("red",p.message),await Ve(e)}})}async function F(e=me()){const t=he(),a=e||t?.venueSlug||me();if(!t){oe(a,{replace:!0});return}if(e&&t.venueSlug&&e!==t.venueSlug){j(),oe(e,{replace:!0});return}const i=++s.staffDashboardRefreshToken;let n={name:"Venue unavailable",isQueueOpen:!0,depositPercent:75,tableReadyWindowMin:10,config:{featureConfig:{}}},r=[],o=s.staffTab,m=s.staffTables||[],v=s.staffStats||Ot,p=s.staffRecentTableEvents||[];const g=[];try{n=await xa(a),ce(n)}catch(I){if(ne(I.message)){j(),oe(a,{replace:!0});return}g.push("Venue details")}const T=Ie(n),A=H(n),P=!!n.config?.featureConfig?.guestQueue,d=!!n.config?.featureConfig?.historyTab,k=[...P?["queue",...d?["history"]:[],...A?[]:["seated","seat"]]:[],...A?[]:["tables"]];if(k.includes(o)||(o=k[0]||"queue",s.staffTab=o),!R(n,"staffConsole")){Q(J({pill:"Staff",body:`
        <div class="card">
          <div class="card-title">Staff console unavailable</div>
          <div class="card-sub">${c(te(n))} is configured without the staff console module.</div>
          <a class="btn btn-primary btn-full" data-nav href="/">Return to venue selector</a>
        </div>
      `,right:'<button class="btn btn-secondary btn-sm" id="staff-logout">Logout</button>'}),`Flock | ${te(n)}`),document.getElementById("staff-logout")?.addEventListener("click",()=>{j(),Ce(),Tt()});return}const B=ha({currentTab:o,tablesFetchedAt:s.staffTablesFetchedAt,recentTableEventsFetchedAt:s.staffRecentTableEventsFetchedAt}),[V,G,Y]=await Promise.allSettled([P?E(Ma(n),{auth:!0}):Promise.resolve([]),B.shouldFetchTables?E("/tables",{auth:!0}):Promise.resolve(m),B.shouldFetchRecentTableEvents?E("/tables/events/recent",{auth:!0}):Promise.resolve(p)]);if(V.status==="fulfilled")r=V.value;else if(ne(V.reason?.message)){j(),oe(a,{replace:!0});return}else g.push("Live queue");if(G.status==="fulfilled")m=G.value,B.shouldFetchTables&&(s.staffTables=m,s.staffTablesFetchedAt=Date.now());else if(ne(G.reason?.message)){j(),oe(a,{replace:!0});return}else B.needsTables&&g.push("Tables");if(Y.status==="fulfilled")p=Y.value,B.shouldFetchRecentTableEvents&&(s.staffRecentTableEvents=p,s.staffRecentTableEventsFetchedAt=Date.now());else if(ne(Y.reason?.message)){j(),oe(a,{replace:!0});return}else B.needsRecentTableEvents&&g.push("Table events");if(!s.staffStatsFetchedAt||Date.now()-s.staffStatsFetchedAt>=6e4){s.staffStatsFetchedAt=Date.now();try{v=await E("/venues/stats/today",{auth:!0}),s.staffStats=v}catch(I){if(ne(I.message)){j(),oe(a,{replace:!0});return}ya(I.message)&&g.push("Venue stats"),v=s.staffStats||Ot}}const N=de(),M=r.filter(I=>I.status==="WAITING"||I.status==="NOTIFIED"),_=r.filter(I=>I.status==="SEATED"),q=et(n);let L=s.staffSeatedBills;if(q&&o==="seated"&&(!s.staffLastUpdatedAt||Date.now()-s.staffLastUpdatedAt>=1e4||_.some(I=>!(I.id in s.staffSeatedBills)))&&(L=await vs(_),s.staffSeatedBills=L,s.staffLastUpdatedAt=Date.now()),P&&d&&o==="history"&&Date.now()-s.staffHistoryLoadedAt>=15e3)try{const I=await E("/queue/history/recent",{auth:!0});s.staffHistory=I,s.staffHistoryLoadedAt=Date.now()}catch(I){if(ne(I.message)){j(),oe(a,{replace:!0});return}g.push("History")}if(i===s.staffDashboardRefreshToken&&(Q(J({pill:"Staff",body:`
      ${N?Z(N):""}
      <div id="staff-dependency-warnings">${Gt(g)}</div>
      <div id="staff-live-banner">${T?`
        <div class="alert alert-blue" style="margin-bottom:18px;">
          <div>${A?"Waitlist-only mode is active. Notify the next party, then verify their OTP to complete the visit. If someone does not return in time, they stay in Queue until staff removes them.":"Manual dispatch mode is active. Use the queue row to notify the next party, then seat by OTP when they arrive."}</div>
        </div>
      `:""}</div>
      <div class="section-head">
        <div class="section-title">Floor command</div>
        <div class="section-sub">${c(t.staff.name)} · ${c(t.staff.role)} · ${c(n.name)}</div>
      </div>
      <div class="stats-grid" id="staff-stats-grid" style="margin-bottom:20px;">${Ya(v,n)}</div>
      <div class="tabs ${k.length<=2?"tabs-compact":""}">
        ${P?fe("queue","Queue",o):""}
        ${P&&!A?fe("seated","Seated",o):""}
        ${P&&d?fe("history","History",o):""}
        ${A?"":fe("tables","Tables",o)}
        ${P&&!A?fe("seat","Seat OTP",o):""}
      </div>
      <div id="staff-live-panel">${za({currentTab:o,queueModuleEnabled:P,historyTabEnabled:d,waiting:M,seated:_,seatedBills:L,tables:m,recentTableEvents:p,venue:n})}</div>
    `,right:`
      <button class="btn btn-secondary btn-sm" id="staff-logout">Logout</button>
    `}),"Flock | Staff dashboard"),document.querySelectorAll("[data-tab]").forEach(I=>{I.addEventListener("click",()=>{s.staffTab=I.getAttribute("data-tab"),F(a).catch(ae)})}),ls(),Ua({activeSlug:a,venue:n,refreshToken:i}),document.getElementById("staff-logout")?.addEventListener("click",()=>{j(),Ce(),oe(a,{replace:!0})}),document.getElementById("seat-form")?.addEventListener("submit",async I=>{I.preventDefault();const O=zi(),z=document.getElementById("seat-table").value;if(O.length!==6||!z){s.staffSeat.error="Enter the full 6-digit guest OTP and select a table.",s.staffSeat.success="",await F();return}s.staffSeat.tableId=z,s.staffSeat.error="",s.staffSeat.success="",s.staffSeat.isSubmitting=!0,await F();try{const se=await E("/queue/seat",{method:"POST",auth:!0,body:{entryId:s.staffSeat.prefilledFromQueueId||void 0,otp:O,tableId:z}});Xi(),s.staffSeat.success=R(n,"preOrder")?`Guest seated. Pre-order sync: ${se.preOrderSync.status}.`:"Guest seated.",s.staffTab="seat",await F()}catch(se){s.staffSeat.error=se.message,s.staffSeat.isSubmitting=!1,await F()}}),document.querySelectorAll("[data-seat-digit]").forEach(I=>{I.addEventListener("input",O=>{const z=Number(O.target.getAttribute("data-index")),se=String(O.target.value||"").replace(/\D/g,"").slice(-1);s.staffSeat.otpDigits[z]=se,O.target.value=se,s.staffSeat.error="",s.staffSeat.success="",se&&z<5&&document.querySelector(`[data-seat-digit][data-index="${z+1}"]`)?.focus()}),I.addEventListener("keydown",O=>{const z=Number(O.target.getAttribute("data-index"));O.key==="Backspace"&&(O.target.value?(s.staffSeat.otpDigits[z]="",O.target.value=""):z>0&&document.querySelector(`[data-seat-digit][data-index="${z-1}"]`)?.focus(),s.staffSeat.error="",s.staffSeat.success="")}),I.addEventListener("paste",O=>{O.preventDefault();const z=(O.clipboardData?.getData("text")||"").replace(/\D/g,"").slice(0,6);z&&(ms(z),s.staffSeat.error="",s.staffSeat.success="",F().catch(ae))})}),document.getElementById("seat-table")?.addEventListener("change",I=>{s.staffSeat.tableId=I.target.value,s.staffSeat.error="",s.staffSeat.success=""}),document.getElementById("toggle-queue")?.addEventListener("click",X("toggle-queue",async()=>{try{await E("/venues/config",{method:"PATCH",auth:!0,body:{isQueueOpen:!n.isQueueOpen}}),S("green",`Queue ${n.isQueueOpen?"closed":"opened"}.`),await F()}catch(I){S("red",I.message),await F()}})),document.getElementById("manager-config-form")?.addEventListener("submit",X("config-form",async I=>{I.preventDefault();try{const O=document.getElementById("manager-deposit");await E("/venues/config",{method:"PATCH",auth:!0,body:{...O?{depositPercent:Number(O.value)}:{},tableReadyWindowMin:Number(document.getElementById("manager-window").value)}}),S("green","Venue settings updated."),await F()}catch(O){S("red",O.message),await F()}})),document.getElementById("waitlist-settings-form")?.addEventListener("submit",X("waitlist-config-form",async I=>{I.preventDefault();try{const O=Number(document.getElementById("waitlist-eta-base").value),z=Number(document.getElementById("waitlist-eta-step").value),se=Number(document.getElementById("waitlist-eta-max").value);if(se<O)throw new Error("Max wait must be greater than or equal to base wait.");await E("/venues/config",{method:"PATCH",auth:!0,body:{maxQueueSize:Number(document.getElementById("waitlist-max-queue-size").value),tableReadyWindowMin:Number(document.getElementById("waitlist-response-window").value),opsConfig:{queueDispatchMode:"MANUAL_NOTIFY",tableSourceMode:"DISABLED",contentMode:"DISABLED",arrivalCompletionMode:"QUEUE_COMPLETE",readyReminderEnabled:document.getElementById("waitlist-ready-reminder-enabled").checked,readyReminderOffsetMin:Number(document.getElementById("waitlist-ready-reminder-offset").value),expiryNotificationEnabled:document.getElementById("waitlist-expiry-notification-enabled").checked,waitEstimateDecayEnabled:document.getElementById("waitlist-eta-decay-enabled").checked,waitEstimateBaseMin:O,waitEstimateStepMin:z,waitEstimateMaxMin:se}}}),S("green","Queue settings updated."),await F()}catch(O){S("red",O.message),await F()}})),document.getElementById("offline-settle-form")?.addEventListener("submit",X("offline-settle",async I=>{I.preventDefault();try{await E("/payments/final/settle-offline",{method:"POST",auth:!0,body:{queueEntryId:document.getElementById("offline-queue-entry").value.trim()}}),S("green","Final bill marked as settled offline."),await F()}catch(O){S("red",O.message),await F()}})),document.getElementById("refund-form")?.addEventListener("submit",X("refund-form",async I=>{I.preventDefault();try{await E("/payments/refund",{method:"POST",auth:!0,body:{paymentId:document.getElementById("refund-payment-id").value.trim()}}),S("green","Refund request recorded."),await F()}catch(O){S("red",O.message),await F()}})),document.getElementById("clear-queue-btn")?.addEventListener("click",X("clear-queue",async()=>{if(confirm(`Cancel all waiting entries and check out all seated guests?

⚠️ WARNING: This does NOT automatically refund deposits. Refund any captured deposits manually before clearing.`))try{const I=await E("/queue/clear-all",{method:"POST",auth:!0});S("green",`Cleared ${I.cleared} queue entries.`),await F()}catch(I){S("red",I.message),await F()}})),document.getElementById("reset-tables-btn")?.addEventListener("click",X("reset-tables",async()=>{if(confirm("Reset all tables to FREE?"))try{const I=await E("/tables/reset-all",{method:"POST",auth:!0});S("green",`Reset ${I.reset} tables to FREE.`),await F()}catch(I){S("red",I.message),await F()}})),o!=="seat"&&!s.staffSeat.isSubmitting)){const I=Fa({venue:n,currentTab:o,dependencyWarnings:g});at(()=>Kt({activeSlug:a,scheduledTab:o,refreshToken:i}),I)}}async function K(e=me()){const t=he(),a=e||t?.venueSlug||me();if(!t){ue(a,{replace:!0});return}if(e&&t.venueSlug&&e!==t.venueSlug){j(),ue(e,{replace:!0});return}if(!xt(t.staff?.role)){Q(J({pill:"Admin",body:`
        <div class="section-head">
          <div class="section-title">Admin access blocked</div>
          <div class="section-sub">This authenticated role can use the floor console, but not the admin menu tooling.</div>
        </div>
        <div class="card">
          <div class="card-sub">Use a manager or owner account to continue, or return to the staff dashboard.</div>
          <div class="row">
            <a class="btn btn-secondary" data-nav href="${Be(a)}">Return to staff</a>
            <a class="btn btn-primary" data-nav href="${Le(a)}">Use manager login</a>
          </div>
        </div>
      `,right:'<button class="btn btn-secondary btn-sm" id="admin-logout">Logout</button>'}),"Flock | Admin blocked"),document.getElementById("admin-logout")?.addEventListener("click",()=>{j(),Ce(),ue(a,{replace:!0})});return}const i=[];let n={name:"Venue unavailable",config:{featureConfig:{}}},r={categories:s.adminMenu.categories||[]},o=s.adminContentBlocks||[],m=s.adminTables||[],v=null;try{n=await E(`/venues/${a}`),ce(n)}catch(d){v=d}if(v)if(ne(v?.message)){j(),ue(a,{replace:!0});return}else i.push("Venue details");else{if(!R(n,"adminConsole")){Q(J({pill:"Admin",body:`
          <div class="card">
            <div class="card-title">Admin console unavailable</div>
            <div class="card-sub">${c(te(n))} is configured without the admin console module.</div>
            <a class="btn btn-primary btn-full" data-nav href="/">Return to venue selector</a>
          </div>
        `,right:'<button class="btn btn-secondary btn-sm" id="admin-logout">Logout</button>'}),`Flock | ${te(n)}`),document.getElementById("admin-logout")?.addEventListener("click",()=>{j(),Ce(),Tt()});return}if(H(n)){const d=de();Q(J({pill:"Admin",body:`
          ${d?Z(d):""}
          <div class="section-head">
            <div class="section-title">Queue settings</div>
            <div class="section-sub">${c(te(n))} waitlist controls.</div>
          </div>
          <div class="grid grid-2">
            <div class="card">
              <div class="card-title">Minimal settings</div>
              <div class="card-sub">This venue is running as waitlist-only. Menu, content, and table admin stay hidden.</div>
              ${yi(n)}
            </div>
            <div class="card">
              <div class="card-title">Operator note</div>
              <div class="card-sub">Use this venue like a queue desk: call the next party, verify OTP, and move straight to history. If someone does not return in time, keep them in Queue until staff removes them. No tables are assigned here.</div>
            </div>
          </div>
        `,right:'<button class="btn btn-secondary btn-sm" id="admin-logout">Logout</button>'}),`Flock | ${te(n)} admin`),document.getElementById("admin-logout")?.addEventListener("click",()=>{j(),Ce(),ue(a,{replace:!0})}),document.getElementById("waitlist-settings-form")?.addEventListener("submit",X("waitlist-admin-config-form",async k=>{k.preventDefault();try{const B=Number(document.getElementById("waitlist-eta-base").value),V=Number(document.getElementById("waitlist-eta-step").value),G=Number(document.getElementById("waitlist-eta-max").value);if(G<B)throw new Error("Max wait must be greater than or equal to base wait.");await E("/venues/config",{method:"PATCH",auth:!0,body:{maxQueueSize:Number(document.getElementById("waitlist-max-queue-size").value),tableReadyWindowMin:Number(document.getElementById("waitlist-response-window").value),opsConfig:{queueDispatchMode:"MANUAL_NOTIFY",tableSourceMode:"DISABLED",contentMode:"DISABLED",arrivalCompletionMode:"QUEUE_COMPLETE",readyReminderEnabled:document.getElementById("waitlist-ready-reminder-enabled").checked,readyReminderOffsetMin:Number(document.getElementById("waitlist-ready-reminder-offset").value),expiryNotificationEnabled:document.getElementById("waitlist-expiry-notification-enabled").checked,waitEstimateDecayEnabled:document.getElementById("waitlist-eta-decay-enabled").checked,waitEstimateBaseMin:B,waitEstimateStepMin:V,waitEstimateMaxMin:G}}}),S("green","Queue settings updated."),await K(a)}catch(B){S("red",B.message),await K(a)}})),document.getElementById("toggle-queue")?.addEventListener("click",X("toggle-admin-queue",async()=>{try{await E("/venues/config",{method:"PATCH",auth:!0,body:{isQueueOpen:!n.isQueueOpen}}),S("green",`Queue ${n.isQueueOpen?"closed":"opened"}.`),await K(a)}catch(k){S("red",k.message),await K(a)}}));return}}const[p,g]=await Promise.allSettled([E("/menu/admin/current",{auth:!0}),E("/content/admin/current",{auth:!0})]);if(p.status==="fulfilled")r=p.value;else if(ne(p.reason?.message)){j(),ue(a,{replace:!0});return}else i.push("Admin menu");if(g.status==="fulfilled")o=g.value.blocks||[];else if(ne(g.reason?.message)){j(),ue(a,{replace:!0});return}else i.push("Content blocks");if(R(n,"staffConsole"))try{m=await E("/tables",{auth:!0})}catch(d){if(ne(d.message)){j(),ue(a,{replace:!0});return}i.push("Tables")}const T=de();s.adminMenu.categories=r.categories||[],s.adminContentBlocks=o,s.adminTables=m;const A=R(n,"staffConsole");["menu","add","content",...A?["tables"]:[]].includes(s.adminTab)||(s.adminTab="menu"),Q(J({pill:"Admin",body:`
      ${T?Z(T):""}
      ${Gt(i)}
      <div class="section-head">
        <div class="section-title">Admin command</div>
        <div class="section-sub">${c(t.staff.name)} · ${c(t.staff.role)} · ${c(te(n))}</div>
      </div>
      <div class="tabs">
        ${fe("menu","Menu",s.adminTab)}
        ${fe("add","Add item",s.adminTab)}
        ${fe("content","Content",s.adminTab)}
        ${A?fe("tables","Tables",s.adminTab):""}
      </div>
      ${s.adminTab==="menu"?hi(r.categories||[],n):""}
      ${s.adminTab==="add"?Ei(r.categories||[],n):""}
      ${s.adminTab==="content"?wi(o,n):""}
      ${s.adminTab==="tables"&&A?Si(m,n):""}
    `,right:`
      <a class="btn btn-secondary btn-sm" data-nav href="${Be(a)}">Floor</a>
      <button class="btn btn-secondary btn-sm" id="admin-logout">Logout</button>
    `}),"Flock | Admin dashboard"),document.querySelectorAll("[data-tab]").forEach(d=>{d.addEventListener("click",()=>{s.adminTab=d.getAttribute("data-tab"),K(a).catch(ae)})}),ls(),document.getElementById("admin-logout")?.addEventListener("click",()=>{j(),Ce(),ue(a,{replace:!0})}),document.querySelectorAll("[data-admin-toggle]").forEach(d=>{const k=d.getAttribute("data-admin-toggle");d.addEventListener("click",X(`toggle-${k}`,async()=>{try{await E(`/menu/items/${k}/toggle`,{method:"PATCH",auth:!0}),S("green","Menu item availability updated."),await K()}catch(B){S("red",B.message),await K()}}))}),document.querySelectorAll("[data-admin-remove]").forEach(d=>{const k=d.getAttribute("data-admin-remove");d.addEventListener("click",X(`remove-${k}`,async()=>{try{await E(`/menu/items/${k}`,{method:"DELETE",auth:!0}),S("green","Menu item removed."),await K()}catch(B){S("red",B.message),await K()}}))}),document.getElementById("admin-category-form")?.addEventListener("submit",X("create-category",async d=>{d.preventDefault();try{await E("/menu/categories",{method:"POST",auth:!0,body:{name:document.getElementById("admin-category-name").value.trim(),sortOrder:Number(document.getElementById("admin-category-sort").value||0)}}),S("green","Category created."),await K()}catch(k){S("red",k.message),await K()}})),document.getElementById("admin-item-form")?.addEventListener("submit",X("create-item",async d=>{d.preventDefault();try{await E("/menu/items",{method:"POST",auth:!0,body:{categoryId:document.getElementById("admin-item-category").value,name:document.getElementById("admin-item-name").value.trim(),description:document.getElementById("admin-item-description").value.trim(),priceExGst:Math.round(Number(document.getElementById("admin-item-price").value)*100),gstPercent:Number(document.getElementById("admin-item-gst").value),isVeg:document.getElementById("admin-item-veg").checked,isAlcohol:document.getElementById("admin-item-alcohol").checked,sortOrder:Number(document.getElementById("admin-item-sort").value||0)}}),S("green","Menu item created."),await K()}catch(k){S("red",k.message),await K()}})),document.querySelectorAll("[data-content-form]").forEach(d=>{const k=d.getAttribute("data-content-form");d.addEventListener("submit",X(`content-${k}`,async B=>{B.preventDefault();const V=d.querySelector('[name="title"]')?.value?.trim()||"",G=d.querySelector('[name="body"]')?.value?.trim()||"",Y=d.querySelector('[name="imageUrl"]')?.value?.trim()||"",N=Number(d.querySelector('[name="sortOrder"]')?.value||0),M=!!d.querySelector('[name="isEnabled"]')?.checked;try{await E(`/content/${k}`,{method:"PATCH",auth:!0,body:{title:V,body:G||null,imageUrl:Y||null,isEnabled:M,sortOrder:N}}),S("green",`${k} content updated.`),await K(a)}catch(_){S("red",_.message),await K(a)}}))}),document.getElementById("admin-table-form")?.addEventListener("submit",X("create-table",async d=>{d.preventDefault();try{await E("/tables",{method:"POST",auth:!0,body:{label:document.getElementById("admin-table-label").value.trim(),capacity:Number(document.getElementById("admin-table-capacity").value),section:document.getElementById("admin-table-section").value.trim()||void 0,tmsTableId:document.getElementById("admin-table-tms-id").value.trim()||void 0}}),S("green","Table created."),await K(a)}catch(k){S("red",k.message),await K(a)}}))}function Ue(e){const t=!!s.staffActivityExpandedByEntry[e.id];return`<button class="btn btn-secondary btn-sm" type="button" data-toggle-entry-activity="${e.id}">${t?"Hide audit":"Audit"}</button>`}function di(e){const t=String(e||"").replace(/\D/g,"");return t?`tel:${t.length===10?`+91${t}`:`+${t}`}`:"tel:"}function lt(e){const t=di(e.guestPhone);return`<a class="btn btn-secondary btn-sm" href="${c(t)}">Call</a>`}function ci(e){return e?e.staffName?String(e.staffName):e.staffId?"staff":e.cancelledByType==="GUEST"?"guest":e.cancelledByType==="SYSTEM"?"system":"":""}function ui(e){const t=e.snapshot||{};return e.type==="TABLE_NOTIFIED"&&(t.reminder||t.action==="RE_NUDGE")?"Re-nudged":{QUEUE_JOINED:"Joined waitlist",QUEUE_PRIORITIZED:"Moved in queue",TABLE_NOTIFIED:"Called",GUEST_SEATED:"Seated",ENTRY_COMPLETED:"Seated",ENTRY_CANCELLED:"Cancelled",ENTRY_NO_SHOW:"No-show",PREORDER_CREATED:"Pre-order created",PREORDER_REPLACED:"Pre-order updated",DEPOSIT_INITIATED:"Deposit started",DEPOSIT_CAPTURED:"Deposit paid",TABLE_ORDER_CREATED:"Table order placed",FINAL_PAYMENT_INITIATED:"Payment started",FINAL_PAYMENT_CAPTURED:"Payment paid",OFFLINE_SETTLED:"Settled offline",DEPOSIT_REFUNDED:"Deposit refunded"}[e.type]||String(e.type||"Activity")}function fi(e){const t=e.snapshot||{},a=ci(t);return e.type==="QUEUE_JOINED"?[t.position?`Position ${t.position}`:"",t.partySize?`${t.partySize} pax`:"",t.seatingPreference?bt(t.seatingPreference):""].filter(Boolean).join(" · "):e.type==="TABLE_NOTIFIED"?[t.action==="RE_NUDGE"||t.reminder?"Reminder notification":"Host-desk call",t.windowMin?`${t.windowMin} min return window`:"",a?`by ${a}`:"",t.notificationSent===!1?"WhatsApp skipped":""].filter(Boolean).join(" · "):e.type==="QUEUE_PRIORITIZED"?[t.previousPosition&&t.newPosition?`Moved from #${t.previousPosition} to #${t.newPosition}`:"",a?`by ${a}`:""].filter(Boolean).join(" · "):e.type==="ENTRY_COMPLETED"||e.type==="GUEST_SEATED"?[a?`Marked seated by ${a}`:"Marked seated",t.tableLabel?`at ${t.tableLabel}`:""].filter(Boolean).join(" · "):e.type==="ENTRY_CANCELLED"?[{STAFF_CANCELLED:a?`Cancelled by ${a}`:"Cancelled by staff",GUEST_LEFT:"Guest left waitlist",SYSTEM_CANCELLED:"Cancelled by system",QUEUE_CANCELLED:"Cancelled"}[t.cancelReason]||"Cancelled",t.refundStatus?`refund ${String(t.refundStatus).replace("_"," ")}`:""].filter(Boolean).join(" · "):e.type==="ENTRY_NO_SHOW"?a?`Removed by ${a}`:"Removed by staff":t.note?String(t.note):Object.entries(t).filter(([i,n])=>n!=null&&i!=="note").slice(0,3).map(([i,n])=>`${i}: ${typeof n=="object"?JSON.stringify(n):String(n)}`).join(" · ")}function Ja(e){if(!s.staffActivityExpandedByEntry[e.id])return"";const t=s.staffActivityLoadingByEntry[e.id],a=s.staffActivityErrorByEntry[e.id],i=s.staffActivityEventsByEntry[e.id]||[],n=i.some(o=>o.reconstructed);if(t)return`
      <div class="entry-activity-panel">
        <div class="entry-activity-head">Loading audit...</div>
      </div>
    `;if(a)return`
      <div class="entry-activity-panel">
        <div class="entry-activity-head">Audit unavailable</div>
        <div class="entry-activity-detail">${c(a)}</div>
      </div>
    `;if(!i.length)return`
      <div class="entry-activity-panel">
        <div class="entry-activity-head">No audit events yet</div>
      </div>
    `;const r=i.map(o=>{const m=fi(o);return`
      <div class="entry-activity-row">
        <span class="entry-activity-dot" aria-hidden="true"></span>
        <div>
          <div class="entry-activity-title">${c(ui(o))}</div>
          <div class="entry-activity-time">${c(He(new Date(o.createdAt).getTime()))}</div>
          ${m?`<div class="entry-activity-detail">${c(m)}</div>`:""}
        </div>
      </div>
    `}).join("");return`
    <div class="entry-activity-panel">
      <div class="entry-activity-head">
        <span>Guest audit</span>
        ${n?'<span class="entry-activity-note">older data reconstructed</span>':""}
      </div>
      <div class="entry-activity-list">${r}</div>
    </div>
  `}function mi(e,t,a){const{showFlowLog:i,showBillingSignals:n,showNotifyAction:r,manualDispatchMode:o,waitlistOnlyVenue:m}=Wt(a),v=3,p=e.filter(d=>d.status==="WAITING"),g=new Map(p.map((d,k)=>[d.id,k])),T=d=>{if(d.status==="WAITING"){const k=g.get(d.id)??0;return`
        ${lt(d)}
        ${r&&k===0?`<button class="btn btn-primary btn-sm" data-open-notify-sheet="${d.id}" data-notify-default-window="${v}">Notify</button>`:""}
        ${o&&k>0?`<button class="btn btn-secondary btn-sm" data-reorder-entry="${d.id}" data-reorder-direction="UP">Move up</button>`:""}
        ${o&&k<p.length-1?`<button class="btn btn-secondary btn-sm" data-reorder-entry="${d.id}" data-reorder-direction="DOWN">Move down</button>`:""}
        <button class="btn btn-danger btn-sm" data-cancel-entry="${d.id}">Cancel</button>
        ${Ue(d)}
      `}return d.status==="NOTIFIED"?gt(d)?`
          ${lt(d)}
          ${m?`
            <button
              class="btn btn-primary btn-sm"
              data-mark-arrived="${d.id}"
              data-entry-otp="${c(d.otp)}"
              data-guest-name="${c(d.guestName)}"
              data-party-size="${d.partySize}"
              data-preference-label="${c(We(d))}"
              data-guest-notes="${c(Se(d))}"
              data-entry-state-label="Called, no response"
            >Mark seated</button>
          `:""}
          <button class="btn btn-danger btn-sm" data-no-show-entry="${d.id}">Remove</button>
          ${Ue(d)}
        `:`
        ${lt(d)}
        ${r?`<button class="btn btn-secondary btn-sm" data-nudge-entry="${d.id}">Re-nudge</button>`:""}
        ${m?`
          <button
            class="btn btn-primary btn-sm"
            data-mark-arrived="${d.id}"
            data-entry-otp="${c(d.otp)}"
            data-guest-name="${c(d.guestName)}"
            data-party-size="${d.partySize}"
            data-preference-label="${c(We(d))}"
            data-guest-notes="${c(Se(d))}"
            data-entry-state-label="Called"
          >Mark seated</button>
        `:`
          <button
            class="btn btn-secondary btn-sm"
            data-prefill-seat="${c(d.otp)}"
            data-entry-id="${d.id}"
            data-suggested-table="${fa(d,t)}"
            data-guest-name="${c(d.guestName)}"
            data-party-size="${d.partySize}"
            data-preference-label="${c(We(d))}"
            data-guest-notes="${c(Se(d))}"
            data-entry-state-label="${c(ma(d))}"
          >Seat</button>
        `}
        <button class="btn btn-danger btn-sm" data-cancel-entry="${d.id}">Cancel</button>
        ${Ue(d)}
      `:`
      ${lt(d)}
      <button class="btn btn-danger btn-sm" data-cancel-entry="${d.id}">Cancel</button>
      ${Ue(d)}
    `};if(!e.length)return'<div class="empty-state">No waiting or notified guests right now.</div>';const A=m?`
    <div class="queue-clear-actionbar">
      <button class="btn btn-danger btn-sm" type="button" data-open-clear-queue data-clear-queue-count="${e.length}">
        Clear full queue
      </button>
    </div>
  `:"",P=e.map(d=>{const k=gt(d);return`
    <div class="q-row ${d.status==="NOTIFIED"&&!k?"highlight":""} ${d.status==="NOTIFIED"&&!k?"ready":""} ${k?"q-row-late":""}" data-staff-live-anchor="${d.id}">
      <div class="q-row-num">${d.position||"-"}</div>
      <div class="q-row-info">
        <div class="q-row-name">
          ${c(d.guestName)}
          ${k?'<span class="badge badge-neutral">Called, no response</span>':ks(d.status)}
          ${n&&d.depositPaid>0?'<span class="badge badge-neutral">Deposit</span>':""}
          ${n&&d.preOrderTotal>0?'<span class="badge badge-neutral">Pre-order</span>':""}
          ${d.status==="NOTIFIED"&&!m&&!k?'<span class="badge badge-ready">Ready</span>':""}
          ${d.status==="NOTIFIED"&&!k&&Lt(d).urgent?'<span class="badge badge-danger">Expiring</span>':""}
        </div>
        <div class="q-row-meta">${c(d.guestPhone)} · ${d.partySize} pax · OTP <span class="mono">${c(d.otp)}</span>${d.displayRef?` · <span class="mono">${c(d.displayRef)}</span>`:""}</div>
        <div class="q-row-meta">${o?`Preference: ${c(bt(d.seatingPreference))}`:`Seating preference: ${c(bt(d.seatingPreference))}`}</div>
        ${Se(d)?`<div class="q-row-note">Notes: ${c(Se(d))}</div>`:""}
        <div class="q-row-countdown ${k?"q-row-countdown-late":""} ${d.status==="NOTIFIED"&&!k&&Lt(d).urgent?"urgent":""}">
          ${k?"Awaiting staff action":d.status==="NOTIFIED"?`${Ri(d)||"Host desk call active"}`:Di(d,a)}
          ${!m&&d.table?.label?` · Reserved ${c(d.table.label)}`:""}
        </div>
        ${n&&d.orders?.length?`<div class="q-row-orders">Pre-order: ${c(Zt(d.orders.flatMap(B=>B.items||[]))||"Locked items on file")}</div>`:""}
      </div>
      <div class="q-row-actions">
        ${m?T(d):`
          ${o&&d.status==="WAITING"&&(g.get(d.id)||0)>0?`<button class="btn btn-secondary btn-sm" data-reorder-entry="${d.id}" data-reorder-direction="UP">Move up</button>`:""}
          ${o&&d.status==="WAITING"&&(g.get(d.id)||0)<p.length-1?`<button class="btn btn-secondary btn-sm" data-reorder-entry="${d.id}" data-reorder-direction="DOWN">Move down</button>`:""}
          <button
            class="btn btn-secondary btn-sm"
            data-prefill-seat="${c(d.otp)}"
            data-entry-id="${d.id}"
            data-suggested-table="${fa(d,t)}"
            data-guest-name="${c(d.guestName)}"
            data-party-size="${d.partySize}"
            data-preference-label="${c(We(d))}"
            data-guest-notes="${c(Se(d))}"
            data-entry-state-label="${c(ma(d))}"
          >Seat</button>
          ${r&&d.status==="WAITING"?`<button class="btn btn-primary btn-sm" data-open-notify-sheet="${d.id}" data-notify-default-window="${v}">Notify</button>`:""}
          ${r&&d.status==="NOTIFIED"?`<button class="btn btn-primary btn-sm" data-nudge-entry="${d.id}">Re-nudge</button>`:""}
          ${i?`<button class="btn btn-secondary btn-sm" data-view-flow="${d.id}">Flow log</button>`:""}
          <button class="btn btn-danger btn-sm" data-cancel-entry="${d.id}">Cancel</button>
        `}
      </div>
    </div>
    ${m?Ja(d):""}
  `}).join("");return`${A}${P}`}function vi(e,t,a){if(H(a))return"";const{showFlowLog:i,showBillingSignals:n}=Wt(a);return e.length?e.map(r=>{const o=t[r.id];return`
      <div class="q-row" data-staff-live-anchor="${r.id}">
        <div class="q-row-num">${c(r.table?.label||"-")}</div>
        <div class="q-row-info">
          <div class="q-row-name">
            ${c(r.guestName)}
            <span class="badge badge-seated">Seated</span>
            ${n&&r.depositPaid>0?'<span class="badge badge-neutral">Deposit</span>':""}
          </div>
          <div class="q-row-meta">${c(r.guestPhone)} · ${r.partySize} pax${r.table?.section?` · ${c(r.table.section)}`:""}${r.displayRef?` · <span class="mono">${c(r.displayRef)}</span>`:""}</div>
          <div class="q-row-orders">${n?r.orders?.length?Zt(r.orders.flatMap(m=>m.items||[])):"No orders posted yet.":"Mark the table clearing when the party leaves."}</div>
        </div>
        <div class="q-row-actions" style="align-items:flex-end;">
          ${n?`<div class="muted">${o?`Total ${x(o.summary.totalIncGst)}`:"Loading bill"}</div>`:'<div class="muted">Queue-only venue</div>'}
          ${n&&o?`<div class="muted">Balance ${x(o.summary.balanceDue)}</div>`:""}
          ${i?`<button class="btn btn-secondary btn-sm" data-view-flow="${r.id}" style="margin-top:4px;">Flow log</button>`:""}
          ${re(a)?'<div class="muted">Close from table state</div>':'<button class="btn btn-secondary btn-sm" data-checkout-entry="'+r.id+'" style="margin-top:4px;">Check out</button>'}
        </div>
      </div>
    `}).join(""):'<div class="empty-state">No seated parties are active right now.</div>'}function bi(e){const t=s.staffHistory||[],{showFlowLog:a,showBillingSignals:i}=Wt(e),n=H(e);if(!t.length)return'<div class="empty-state">No completed sessions found yet.</div>';const r={COMPLETED:"Completed",CANCELLED:"Cancelled",NO_SHOW:"No-show"};return t.map(o=>{const m=(o.orders||[]).reduce((p,g)=>p+(g.totalIncGst||0),0),v=o.status==="COMPLETED"?'<span class="badge badge-seated">Completed</span>':o.status==="CANCELLED"?'<span class="badge badge-danger">Cancelled</span>':`<span class="badge badge-neutral">${c(r[o.status]||o.status)}</span>`;return n?`
        <div class="q-row q-row-history-minimal" data-staff-live-anchor="${o.id}">
          <div class="q-row-info">
            <div class="q-row-history-top">
              <div class="q-row-name">
                ${c(o.guestName)}
              </div>
              ${v}
              <div class="muted">${He(new Date(o.completedAt||o.updatedAt).getTime())}</div>
            </div>
            <div class="q-row-history-meta">
              <span>Phone: ${c(o.guestPhone)}</span>
              <span>Pax - ${o.partySize}</span>
              ${o.displayRef?`<span>Session - <span class="mono">${c(o.displayRef)}</span></span>`:""}
            </div>
            <div class="q-row-history-actions">
              ${Ue(o)}
            </div>
            ${a?`
              <div class="q-row-history-actions">
                <button class="btn btn-secondary btn-sm" data-view-flow="${o.id}">Flow log</button>
              </div>
            `:""}
          </div>
        </div>
        ${Ja(o)}
      `:`
      <div class="q-row" data-staff-live-anchor="${o.id}">
        <div class="q-row-num">${o.table?.label?c(o.table.label):n?o.status==="NO_SHOW"?"!":"Done":"-"}</div>
        <div class="q-row-info">
          <div class="q-row-name">
            ${c(o.guestName)}
            ${v}
            ${i&&o.depositPaid>0?'<span class="badge badge-neutral">Deposit</span>':""}
          </div>
          <div class="q-row-meta">${c(o.guestPhone)} · ${o.partySize} pax${o.displayRef?` · <span class="mono">${c(o.displayRef)}</span>`:""}</div>
          <div class="q-row-meta muted">${He(new Date(o.completedAt||o.updatedAt).getTime())}</div>
        </div>
        <div class="q-row-actions" style="align-items:flex-end;">
          <div class="muted">${i?m?`Total ${x(m)}`:"No orders":o.status==="NO_SHOW"?"No-show":"Visit closed"}</div>
          ${a?`<button class="btn btn-secondary btn-sm" data-view-flow="${o.id}" style="margin-top:4px;">Flow log</button>`:""}
        </div>
      </div>
    `}).join("")}function pi(e,t,a){if(H(a))return"";const i=Ie(a);return`
    <div class="floor-plan-header">
      <div>
        <div class="section-title">Table floor</div>
        <div class="section-sub">${i?"Table floor is reference-only for this venue. Hosts call the next party from the queue.":"Manual table state drives queue auto-advance."} Last updated ${He(s.staffLastUpdatedAt)}.</div>
      </div>
      <div class="floor-legend">
        <div class="legend-item"><span class="legend-dot free"></span>Free</div>
        <div class="legend-item"><span class="legend-dot occupied"></span>Occupied</div>
        <div class="legend-item"><span class="legend-dot clearing"></span>Clearing</div>
        <div class="legend-item"><span class="legend-dot reserved"></span>Reserved</div>
      </div>
    </div>
    <div class="tables-grid">
      ${e.map(n=>`
        <div class="table-card ${n.status.toLowerCase()}" data-staff-live-anchor="${n.id}">
          <div class="table-num">${c(n.label)}</div>
          <div class="table-cap">${n.capacity} seats${n.section?` · ${c(n.section)}`:""}</div>
          <div class="table-status-label">${c(n.status)}</div>
          <div class="table-actions">
            ${Ji(n)}
          </div>
        </div>
      `).join("")}
    </div>
    ${i?"":`
      <div class="card" style="margin-top:16px;">
        <div class="card-title">Recent floor events</div>
        <div class="card-sub">Live operator feed powered by venue-scoped table events.</div>
        ${t.length?t.map(n=>`
          <div class="order-line">
            <div>
              <div class="order-line-name">${c(n.tableLabel)} · ${c(n.fromStatus)} → ${c(n.toStatus)}</div>
              <div class="order-line-qty">${He(new Date(n.createdAt).getTime())}${n.note?` · ${c(n.note)}`:""}</div>
            </div>
            <div class="order-line-price">${c(n.triggeredBy||"system")}</div>
          </div>
        `).join(""):'<div class="empty-state">No table events captured yet.</div>'}
      </div>
    `}
  `}function gi(e,t){if(H(t))return"";const a=e.filter(r=>r.status==="FREE"||r.status==="RESERVED"),i=re(t),n=s.staffSeat.entrySummary;return`
    <div class="grid grid-2">
      <div class="card">
        <div class="card-title">Seat by OTP</div>
        <div class="card-sub">${i?"Use the 6-digit guest OTP, then bind the guest to a compatible free or reserved table.":"Use the 6-digit guest OTP, then explicitly bind the guest to a compatible free or reserved table."}</div>
        ${s.staffSeat.error?Z({kind:"red",message:s.staffSeat.error}):""}
        ${s.staffSeat.success?Z({kind:"green",message:s.staffSeat.success}):""}
        ${s.staffSeat.prefilledFromQueueId?`<div class="alert alert-blue"><div>Quick seat loaded from queue row. OTP is prefilled for queue entry <span class="mono">${c(s.staffSeat.prefilledFromQueueId)}</span>.</div></div>`:""}
        ${n?`
          <div class="seat-context-card">
            <div class="seat-context-top">
              <div class="seat-context-title">${c(n.guestName)}</div>
              <div class="seat-context-state">${c(n.stateLabel)}</div>
            </div>
            <div class="seat-context-meta">${n.partySize} pax · ${c(n.preferenceLabel)}</div>
            ${n.guestNotes?`<div class="seat-context-notes">Notes: ${c(n.guestNotes)}</div>`:""}
            <div class="seat-context-meta">Requested: ${n.partySize} pax · ${c(n.preferenceLabel)}</div>
          </div>
        `:""}
        <form id="seat-form">
          <div class="form-group">
            <label class="form-label">Guest OTP</label>
            <div class="otp-grid">
              ${s.staffSeat.otpDigits.map((r,o)=>`
                <input
                  class="form-input otp-digit"
                  data-seat-digit
                  data-index="${o}"
                  inputmode="numeric"
                  maxlength="1"
                  value="${c(r)}"
                  ${s.staffSeat.isSubmitting?"disabled":""}
                >
              `).join("")}
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="seat-table">Table</label>
            <select class="form-select" id="seat-table" required>
              <option value="">Select a free/reserved table</option>
              ${a.map(r=>`<option value="${r.id}" ${s.staffSeat.tableId===r.id?"selected":""}>${c(Ki(r))}</option>`).join("")}
            </select>
          </div>
          <button class="btn btn-primary btn-full" type="submit" ${s.staffSeat.isSubmitting?"disabled":""}>
            ${s.staffSeat.isSubmitting?"Seating...":"Seat guest"}
          </button>
        </form>
      </div>
      <div class="card">
        <div class="card-title">Operator note</div>
        <div class="card-sub">${i?"This venue is running waitlist-first. Seat the arriving party and keep the queue moving from the host desk.":"Deposit-first stays intact. If a guest already prepaid, seating locks the table and triggers the pre-order handoff path."}</div>
        <div class="alert alert-blue">
          <div>${i?"Queue-row quick seat never bypasses verification. It only preloads the guest OTP and best-fit table so the host can move faster.":"Queue-row quick seat never bypasses verification. It only preloads the guest OTP and best-fit table to speed up the same PM-faithful step."}</div>
        </div>
      </div>
    </div>
  `}function yi(e){const t=Ze(e);return`
    <div class="row" style="margin-bottom:16px;">
      <span class="badge ${e.isQueueOpen?"badge-ready":"badge-neutral"}">${e.isQueueOpen?"Queue open":"Queue closed"}</span>
      <button class="btn btn-secondary btn-sm" id="toggle-queue">${e.isQueueOpen?"Close queue":"Open queue"}</button>
    </div>
    <form id="waitlist-settings-form">
      <div class="form-row form-row-single">
        <div class="form-group">
          <label class="form-label" for="waitlist-max-queue-size">Max queue size</label>
          <input class="form-input" id="waitlist-max-queue-size" type="number" min="10" max="500" value="${e.maxQueueSize}">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label" for="waitlist-eta-base">Base wait</label>
          <input class="form-input" id="waitlist-eta-base" type="number" min="0" max="240" value="${t.waitEstimateBaseMin}">
        </div>
        <div class="form-group">
          <label class="form-label" for="waitlist-eta-step">Extra per party</label>
          <input class="form-input" id="waitlist-eta-step" type="number" min="0" max="240" value="${t.waitEstimateStepMin}">
        </div>
        <div class="form-group">
          <label class="form-label" for="waitlist-eta-max">Max wait</label>
          <input class="form-input" id="waitlist-eta-max" type="number" min="1" max="240" value="${t.waitEstimateMaxMin}">
        </div>
      </div>
      <div class="card-sub" style="margin-bottom:16px;">Estimated wait = base + ((queue position - 1) × extra), capped at max.</div>
      <details class="settings-advanced">
        <summary class="settings-advanced-summary">
          <span>Advanced timing</span>
          <span>Response fallback, reminders, countdown</span>
        </summary>
        <div class="settings-advanced-body">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="waitlist-response-window">Default response window (min)</label>
              <input class="form-input" id="waitlist-response-window" type="number" min="3" max="60" value="${e.tableReadyWindowMin}">
            </div>
            <div class="form-group">
              <label class="form-label" for="waitlist-ready-reminder-offset">Reminder offset (min)</label>
              <input class="form-input" id="waitlist-ready-reminder-offset" type="number" min="1" max="15" value="${t.readyReminderOffsetMin}">
            </div>
          </div>
          <div class="settings-toggle-stack">
            <label class="checkbox-row">
              <input type="checkbox" id="waitlist-ready-reminder-enabled" ${t.readyReminderEnabled?"checked":""}>
              Ready reminder
            </label>
            <label class="checkbox-row">
              <input type="checkbox" id="waitlist-expiry-notification-enabled" ${t.expiryNotificationEnabled?"checked":""}>
              Send expiry notifications
            </label>
            <label class="checkbox-row">
              <input type="checkbox" id="waitlist-eta-decay-enabled" ${t.waitEstimateDecayEnabled?"checked":""}>
              Live wait countdown
            </label>
          </div>
          <div class="card-sub settings-advanced-note">The response window is only the default fallback. Staff can still choose 3, 5, or 10 minutes when sending a table-ready notification.</div>
        </div>
      </details>
      <button class="btn btn-primary btn-full" type="submit">Save settings</button>
    </form>
  `}function Ya(e,t){const a=et(t);return`
    <div class="staff-stats-card">
      <div class="staff-stat-cell">
        <div class="stat-label">Guests today</div>
        <div class="stat-value">${e.today.totalQueueJoins}</div>
      </div>
      <div class="staff-stat-cell">
        <div class="stat-label">Avg wait</div>
        <div class="stat-value">${e.today.avgWaitMin}m</div>
      </div>
      <div class="staff-stat-cell">
        <div class="stat-label">${a?"Revenue today":"Ready window"}</div>
        <div class="stat-value">${a?x(e.today.totalRevenuePaise):`${t.tableReadyWindowMin}m`}</div>
      </div>
    </div>
  `}function za({currentTab:e,queueModuleEnabled:t,historyTabEnabled:a,waiting:i,seated:n,seatedBills:r,tables:o,recentTableEvents:m,venue:v}){return e==="queue"&&t?mi(i,o,v):e==="seated"&&t&&!H(v)?vi(n,r,v):e==="history"&&t&&a?bi(v):e==="tables"&&!H(v)?pi(o,m,v):e==="seat"&&t&&!H(v)?gi(o,v):""}async function Kt({activeSlug:e,scheduledTab:t,refreshToken:a}){if(!he()){oe(e,{replace:!0});return}if(!It({activeSlug:e,scheduledTab:t,refreshToken:a}))return;const n=s.staffTab;if(n==="seat")return;let r=s.staffVenueCacheBySlug[e]||null;if((!r||!_e(r))&&(r=await xa(e).catch(async C=>{if(ne(C.message))return j(),oe(e,{replace:!0}),null;throw C})),!r||!It({activeSlug:e,scheduledTab:t,refreshToken:a}))return;const o=!!r.config?.featureConfig?.guestQueue,m=!!r.config?.featureConfig?.historyTab,v=[],p=ha({currentTab:n,tablesFetchedAt:s.staffTablesFetchedAt,recentTableEventsFetchedAt:s.staffRecentTableEventsFetchedAt});let g=[],T=s.staffTables||[],A=s.staffRecentTableEvents||[];const[P,d,k]=await Promise.allSettled([o?E(Ma(r),{auth:!0}):Promise.resolve([]),p.shouldFetchTables?E("/tables",{auth:!0}):Promise.resolve(T),p.shouldFetchRecentTableEvents?E("/tables/events/recent",{auth:!0}):Promise.resolve(A)]);P.status==="fulfilled"?g=P.value:v.push("Live queue"),d.status==="fulfilled"?(T=d.value,p.shouldFetchTables&&(s.staffTables=T,s.staffTablesFetchedAt=Date.now())):p.needsTables&&v.push("Tables"),k.status==="fulfilled"?(A=k.value,p.shouldFetchRecentTableEvents&&(s.staffRecentTableEvents=A,s.staffRecentTableEventsFetchedAt=Date.now())):p.needsRecentTableEvents&&v.push("Table events");let B=s.staffStats||Ot;if(!s.staffStatsFetchedAt||Date.now()-s.staffStatsFetchedAt>=6e4)try{B=await E("/venues/stats/today",{auth:!0}),s.staffStats=B,s.staffStatsFetchedAt=Date.now()}catch(C){ya(C.message)&&v.push("Venue stats")}if(o&&m&&n==="history"&&Date.now()-s.staffHistoryLoadedAt>=15e3)try{const C=await E("/queue/history/recent",{auth:!0});s.staffHistory=C,s.staffHistoryLoadedAt=Date.now()}catch{v.push("History")}const V=g.filter(C=>C.status==="WAITING"||C.status==="NOTIFIED"),G=g.filter(C=>C.status==="SEATED");let Y=s.staffSeatedBills;if(et(r)&&n==="seated"&&(!s.staffLastUpdatedAt||Date.now()-s.staffLastUpdatedAt>=1e4||G.some(C=>!(C.id in s.staffSeatedBills)))&&(Y=await vs(G),s.staffSeatedBills=Y),!It({activeSlug:e,scheduledTab:t,refreshToken:a}))return;s.staffLastUpdatedAt=Date.now(),ce(r);const M=document.getElementById("staff-dependency-warnings"),_=document.getElementById("staff-live-banner"),q=document.getElementById("staff-stats-grid"),L=document.getElementById("staff-live-panel");!M||!_||!q||!L||(Js(()=>{M.innerHTML=Gt(v),_.innerHTML=Ie(r)?`
        <div class="alert alert-blue" style="margin-bottom:18px;">
          <div>${H(r)?"Waitlist-only mode is active. Notify the next party, then verify their OTP to complete the visit.":"Manual dispatch mode is active. Use the queue row to notify the next party, then seat by OTP when they arrive."}</div>
        </div>
      `:"",q.innerHTML=Ya(B,r),L.innerHTML=za({currentTab:n,queueModuleEnabled:o,historyTabEnabled:m,waiting:V,seated:G,seatedBills:Y,tables:T,recentTableEvents:A,venue:r})}),Ua({activeSlug:e,venue:r,refreshToken:a}),at(()=>Kt({activeSlug:e,scheduledTab:n,refreshToken:a}),Fa({venue:r,currentTab:n,dependencyWarnings:v})))}function hi(e,t){return H(t)?"":`
    <div class="card">
      <div class="card-title">Live menu</div>
      <div class="card-sub">Every item is grouped by category. Toggle availability without leaving the service shell.</div>
      ${e.length?e.map(a=>`
        <div style="margin-bottom:18px;">
          <div class="cat-header">
            <div class="cat-header-name">${c(a.name)}</div>
            <div class="cat-header-line"></div>
          </div>
          ${(a.items||[]).length?a.items.map(i=>`
            <div class="q-row">
              <div class="q-row-num">${i.isAvailable?"On":"Off"}</div>
              <div class="q-row-info">
                <div class="q-row-name">
                  ${c(i.name)}
                  ${i.isAvailable?'<span class="badge badge-ready">Live</span>':'<span class="badge badge-neutral">Disabled</span>'}
                </div>
                <div class="q-row-meta">${c(i.description||"No description")}</div>
                <div class="q-row-orders">${x(Ne(i))} · GST ${i.gstPercent}% ${i.isAlcohol?"· Alcohol":i.isVeg?"· Veg":""}</div>
              </div>
              <div class="q-row-actions">
                <button class="btn btn-secondary btn-sm" data-admin-toggle="${i.id}">${i.isAvailable?"Disable":"Enable"}</button>
                <button class="btn btn-danger btn-sm" data-admin-remove="${i.id}">Remove</button>
              </div>
            </div>
          `).join(""):'<div class="empty-state">No items in this category yet.</div>'}
        </div>
      `).join(""):'<div class="empty-state">No categories configured yet.</div>'}
    </div>
  `}function Ei(e,t){return H(t)?"":`
    <div class="grid grid-2">
      <div class="card">
        <div class="card-title">Add category</div>
        <div class="card-sub">Keep menu growth category-first so the guest ordering surface stays grouped and readable.</div>
        <form id="admin-category-form">
          <div class="form-group">
            <label class="form-label" for="admin-category-name">Category name</label>
            <input class="form-input" id="admin-category-name" required placeholder="Chef specials">
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-category-sort">Sort order</label>
            <input class="form-input" id="admin-category-sort" type="number" min="0" value="0">
          </div>
          <button class="btn btn-secondary btn-full" type="submit">Create category</button>
        </form>
      </div>
      <div class="card">
        <div class="card-title">Add item</div>
        <div class="card-sub">This uses the live menu API. Category IDs can now use the existing seeded string IDs instead of UUIDs only.</div>
        <form id="admin-item-form">
          <div class="form-group">
            <label class="form-label" for="admin-item-category">Category</label>
            <select class="form-select" id="admin-item-category" required>
              <option value="">Select category</option>
              ${e.map(a=>`<option value="${a.id}">${c(a.name)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-item-name">Item name</label>
            <input class="form-input" id="admin-item-name" required placeholder="Masala peanuts">
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-item-description">Description</label>
            <input class="form-input" id="admin-item-description" placeholder="Fast bar snack">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="admin-item-price">Price (INR)</label>
              <input class="form-input" id="admin-item-price" type="number" min="1" step="0.01" required value="250">
            </div>
            <div class="form-group">
              <label class="form-label" for="admin-item-gst">GST %</label>
              <input class="form-input" id="admin-item-gst" type="number" min="0" max="40" required value="5">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="admin-item-sort">Sort order</label>
              <input class="form-input" id="admin-item-sort" type="number" min="0" value="0">
            </div>
            <div class="form-group" style="display:flex; gap:12px; align-items:center; padding-top:24px;">
              <label class="checkbox-row"><input type="checkbox" id="admin-item-veg"> Veg</label>
              <label class="checkbox-row"><input type="checkbox" id="admin-item-alcohol"> Alcohol</label>
            </div>
          </div>
          <button class="btn btn-primary btn-full" type="submit">Create item</button>
        </form>
      </div>
    </div>
  `}function wi(e,t){return H(t)?"":`
    <div class="grid grid-2">
      ${[...e||[]].sort((i,n)=>(i.sortOrder||0)-(n.sortOrder||0)).map(i=>`
        <div class="card">
          <div class="card-title">${c(je(i.slot))}</div>
          <div class="card-sub">Control how this card appears on the guest wait page. Image input is URL-based for now.</div>
          <form data-content-form="${i.slot}">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Title</label>
                <input class="form-input" name="title" maxlength="120" value="${c(i.title||"")}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Sort order</label>
                <input class="form-input" name="sortOrder" type="number" min="0" max="999" value="${Number(i.sortOrder||0)}">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Body</label>
              <textarea class="form-input" name="body" rows="4" maxlength="2000" placeholder="Short guest-facing description">${c(i.body||"")}</textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Image URL</label>
              <input class="form-input" name="imageUrl" type="url" placeholder="https://..." value="${c(i.imageUrl||"")}">
            </div>
            <label class="checkbox-row" style="margin-bottom:16px;">
              <input type="checkbox" name="isEnabled" ${i.isEnabled?"checked":""}>
              Show this card on the guest wait page
            </label>
            <button class="btn btn-primary btn-full" type="submit">Save ${c(je(i.slot))}</button>
          </form>
        </div>
      `).join("")}
    </div>
  `}function Si(e,t){return H(t)?"":`
    <div class="grid grid-2">
      <div class="card">
        <div class="card-title">Current tables</div>
        <div class="card-sub">Venue table inventory available to staff seating and manual dispatch.</div>
        ${e.length?e.map(a=>`
          <div class="q-row">
            <div class="q-row-num">${c(a.label)}</div>
            <div class="q-row-info">
              <div class="q-row-name">${a.capacity} seats${a.section?` · ${c(a.section)}`:""}</div>
              <div class="q-row-meta">${c(a.status||"FREE")}${a.tmsTableId?` · TMS ${c(a.tmsTableId)}`:""}</div>
            </div>
          </div>
        `).join(""):'<div class="empty-state">No tables configured yet.</div>'}
      </div>
      <div class="card">
        <div class="card-title">Add table</div>
        <div class="card-sub">Create a new table definition for staff seating. Editing and deletion can follow later.</div>
        <form id="admin-table-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="admin-table-label">Label</label>
              <input class="form-input" id="admin-table-label" required placeholder="P5">
            </div>
            <div class="form-group">
              <label class="form-label" for="admin-table-capacity">Capacity</label>
              <input class="form-input" id="admin-table-capacity" type="number" min="1" max="30" required value="2">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-table-section">Section</label>
            <input class="form-input" id="admin-table-section" placeholder="Indoor">
          </div>
          <div class="form-group">
            <label class="form-label" for="admin-table-tms-id">TMS table ID</label>
            <input class="form-input" id="admin-table-tms-id" placeholder="Optional">
          </div>
          <button class="btn btn-primary btn-full" type="submit">Create table</button>
        </form>
      </div>
    </div>
  `}function Ti(e,t){const a=document.getElementById("flow-log-modal");a&&a.remove();const i={QUEUE_JOINED:"Joined queue",PREORDER_CREATED:"Pre-order created",PREORDER_REPLACED:"Pre-order replaced",DEPOSIT_INITIATED:"Deposit initiated",DEPOSIT_CAPTURED:"Deposit captured",TABLE_NOTIFIED:"Table ready notified",GUEST_SEATED:"Guest seated",TABLE_ORDER_CREATED:"Table order placed",FINAL_PAYMENT_INITIATED:"Final payment initiated",FINAL_PAYMENT_CAPTURED:"Final payment captured",OFFLINE_SETTLED:"Settled offline",ENTRY_COMPLETED:"Session completed",ENTRY_CANCELLED:"Session cancelled",ENTRY_NO_SHOW:"No-show",DEPOSIT_REFUNDED:"Deposit refunded"},n=t.length>0&&t[0].reconstructed,r=t.length?t.map(m=>{const v=m.snapshot||{},p=Object.entries(v).filter(([g,T])=>T!=null&&g!=="note").map(([g,T])=>`<span class="mono">${c(g)}</span>: ${c(typeof T=="object"?JSON.stringify(T):String(T))}`).join(" · ");return`
          <div class="flow-event-row">
            <div class="flow-event-type">${c(i[m.type]||m.type)}</div>
            <div class="flow-event-time">${new Date(m.createdAt).toLocaleString()}</div>
            ${p?`<div class="flow-event-snap">${p}</div>`:""}
          </div>
        `}).join(""):'<div class="empty-state">No flow events recorded for this session yet.</div>',o=document.createElement("div");o.id="flow-log-modal",o.className="flow-log-overlay",o.innerHTML=`
    <div class="flow-log-panel">
      <div class="flow-log-header">
        <div class="card-title">Order flow log</div>
        <div class="card-sub">Entry <span class="mono">${c(e.slice(0,8))}</span> · ${t.length} event${t.length===1?"":"s"}${n?" · <em>Reconstructed from records</em>":""}</div>
        <button class="btn btn-secondary btn-sm flow-log-close" type="button">&times; Close</button>
      </div>
      <div class="flow-log-body">${r}</div>
    </div>
  `,document.body.appendChild(o),o.querySelector(".flow-log-close")?.addEventListener("click",()=>o.remove()),o.addEventListener("click",m=>{m.target===o&&o.remove()})}function J({pill:e,body:t,right:a=""}){return`
    <main class="app-shell">
      <header class="app-header">
        <div class="header-left">
          <div class="header-logo">fl<em>o</em>ck</div>
          <div class="header-pill">${c(e)}</div>
        </div>
        <div class="header-right">
          <a class="header-link" href="${xe("/about")}" target="_blank" rel="noopener noreferrer">About</a>
          ${a}
        </div>
      </header>
      <section class="app-body">${t}</section>
    </main>
  `}function qt(e,t=["Queue","Pre-order","Seated","Pay"]){return`
    <div class="steps">
      ${t.map((a,i)=>{const n=i+1;return`
          <div class="step ${e>n?"done":e===n?"active":""}">
            <div class="step-dot">${n}</div>
            <div class="step-label">${a}</div>
          </div>
        `}).join("")}
    </div>
  `}function Ka(e){return(e?.lines||[]).reduce((t,a)=>t+(a.quantity||0),0)}function Xt(e){return R(e,"seatedOrdering")?["menu","bucket","ordered"]:["ordered"]}function Xa(e,t){const a=Xt(e);return a.includes(t)?t:a[0]}function Za(e,t,a=["menu","bucket","ordered"]){return`
    <nav class="guest-bottom-nav" aria-label="Guest ordering trays">
      ${[["menu","Menu"],["bucket","Your Bucket"],["ordered","Ordered"]].filter(([i])=>a.includes(i)).map(([i,n])=>`
        <button class="guest-bottom-nav-btn ${e===i?"active":""}" type="button" data-guest-tray="${i}">
          <span>${n}</span>
          ${i==="bucket"&&t>0?`<span class="guest-bottom-badge">${t}</span>`:""}
        </button>
      `).join("")}
    </nav>
  `}function es(e,t=!0){return!t||!e||e<=0?"":`
    <div class="floating-pay-wrap">
      <button class="btn btn-primary btn-full floating-pay-btn" id="floating-final-pay-cta" type="button">
        Pay ${x(e)}
      </button>
    </div>
  `}function ts(e,t){return`
    <div class="category-pills" data-category-tabs="guest">
      ${e.map(a=>`
        <button
          class="category-pill ${t===a.id?"active":""}"
          type="button"
          data-category-jump="${a.id}">
          ${c(a.name)}
        </button>
      `).join("")}
    </div>
  `}function $i(e,t){return e.map(a=>`
    <section id="guest-category-${a.id}" data-guest-category-section="${a.id}">
      <div class="cat-header">
        <div class="cat-header-name">${c(a.name)}</div>
        <div class="cat-header-line"></div>
      </div>
      <div class="menu-grid">
        ${a.items.map(i=>{const n=t[i.id]||0;return`
            <div class="menu-item ${n>0?"selected":""}">
              <div class="menu-item-body">
                <div class="menu-item-name">${c(i.name)}</div>
                <div class="menu-item-desc">${c(i.description||"No description")}</div>
                <div class="menu-item-price">${x(Ne(i))}</div>
              </div>
              <div class="menu-item-foot">
                <div class="qty-ctrl">
                  <button class="qty-btn" type="button" data-bucket-item data-item-id="${i.id}" data-delta="-1">−</button>
                  <span class="qty-num ${n>0?"active":""}">${n}</span>
                  <button class="qty-btn" type="button" data-bucket-item data-item-id="${i.id}" data-delta="1">+</button>
                </div>
              </div>
            </div>
          `}).join("")}
      </div>
    </section>
  `).join("")}function Ai({venue:e,draftCart:t}){const a=e.menuCategories||[],i=s.guestMenuActiveCategory||a[0]?.id||null;return`
    <section class="guest-tray-panel" data-guest-tray-panel="menu">
      <div class="section-head">
        <div class="section-title">Menu</div>
        <div class="section-sub">Browse by category and build your next round. Nothing is sent until you confirm from Your Bucket.</div>
      </div>
      ${a.length?ts(a,i):""}
      ${$i(a,t)}
    </section>
  `}function Ii({draftSummary:e}){return`
    <section class="guest-tray-panel" data-guest-tray-panel="bucket">
      <div class="section-head">
        <div class="section-title">Your Bucket</div>
        <div class="section-sub">This draft round is shared across the active table session until it is sent.</div>
      </div>
      <div class="card">
        ${s.partyBucket.lastSyncError?`
          <div class="alert alert-amber" style="margin-bottom:16px;"><div>Sync delayed. Retrying in the background.</div></div>
        `:""}
        ${e.lines.length?e.lines.map(t=>`
          <div class="order-line order-line-editable">
            <div>
              <div class="order-line-name">${c(t.name)}</div>
              <div class="order-line-qty">${t.quantity} x ${x(t.unitTotal)}</div>
            </div>
            <div class="bucket-line-actions">
              <div class="qty-ctrl">
                <button class="qty-btn" type="button" data-bucket-line-item data-item-id="${t.id}" data-delta="-1" aria-label="${t.quantity>1?"Decrease quantity":"Remove item"}">-</button>
                <span class="qty-num ${t.quantity>0?"active":""}">${t.quantity}</span>
                <button class="qty-btn" type="button" data-bucket-line-item data-item-id="${t.id}" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <div class="order-line-price">${x(t.total)}</div>
            </div>
          </div>
        `).join(""):'<div class="empty-state">Add items from Menu to build your next round.</div>'}
        <div class="order-total">
          <div class="order-total-label">Round total</div>
          <div class="order-total-val">${x(e.total)}</div>
        </div>
        <button class="btn btn-primary btn-full" id="submit-table-order" style="margin-top:16px;" ${e.lines.length?"":"disabled"}>
          ${s.tableOrderSubmitting?"Sending order...":"Send order to table"}
        </button>
      </div>
    </section>
  `}function ki({entry:e,bill:t,venue:a}){const i=e.orders.filter(o=>o.type==="PRE_ORDER"),n=e.orders.filter(o=>o.type==="TABLE_ORDER"),r=R(a,"finalPayment");return`
    <section class="guest-tray-panel" data-guest-tray-panel="ordered">
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Ordered so far</div>
          <div class="card-sub">Locked pre-orders and every submitted table round appear here.</div>
          ${i.length?i.map(o=>yt(o,"Pre-order","Locked")).join(""):'<div class="empty-state">No pre-order items were locked before seating.</div>'}
          ${n.length?n.map(o=>yt(o,"Table order")).join(""):'<div class="empty-state" style="margin-top:14px;">No add-on table orders yet.</div>'}
        </div>
        <div class="card">
          <div class="card-title">Bill</div>
          <div class="card-sub">Live bill for this table session.</div>
          ${t?`
            <div class="order-line"><div class="order-line-name">Subtotal</div><div class="order-line-price">${x(t.summary.subtotalExGst)}</div></div>
            <div class="order-line"><div class="order-line-name">CGST</div><div class="order-line-price">${x(t.summary.cgst)}</div></div>
            <div class="order-line"><div class="order-line-name">SGST</div><div class="order-line-price">${x(t.summary.sgst)}</div></div>
            <div class="order-line"><div class="order-line-name">Deposit paid</div><div class="order-line-price">${x(t.summary.depositPaid)}</div></div>
            <div class="order-total">
              <div class="order-total-label">Balance due</div>
              <div class="order-total-val">${x(t.summary.balanceDue)}</div>
            </div>
            ${t.summary.balanceDue>0&&r?`
              <button class="btn btn-primary btn-full" id="final-pay-cta" style="margin-top:16px;">${s.paymentSubmitting?"Preparing payment...":"Pay balance"}</button>
            `:t.summary.balanceDue>0?`
              <div class="alert alert-blue" style="margin-top:16px;"><div>Online balance payment is disabled for this venue. Please settle with the venue team.</div></div>
            `:""}
          `:'<div class="empty-state">Bill data unavailable.</div>'}
        </div>
      </div>
    </section>
  `}function Pi({entry:e,venue:t,bill:a,guestSession:i}){const n=Et(t.menuCategories||[],ee.getDraftCart()),r=Ka(n),o=Xt(t),m=Xa(t,s.guestTray),v=Math.max(1,Number(s.partySessionMeta?.participantCount||s.partyParticipants.length||1));return`
    <div class="guest-seated-shell">
      <div class="guest-shell-top card">
        <div class="guest-shell-eyebrow">Table ${e.table?.label?c(e.table.label):"assigned"}</div>
        <div class="guest-shell-title">Now seated</div>
        <div class="guest-shell-sub">Add to your next round from Menu, review live totals in Ordered, and only pay the remaining balance when ready.</div>
        <div class="guest-shell-meta">${v} guest${v===1?"":"s"} in this table session</div>
        ${e.table?.section?`<div class="guest-shell-meta">Section: ${c(e.table.section)}</div>`:""}
        ${e.displayRef?`<div class="guest-shell-meta">Ref: <span class="mono">${c(e.displayRef)}</span></div>`:""}
      </div>
      <div id="guest-tray-host"></div>
      <div id="guest-floating-pay-host">${es(a?.summary?.balanceDue||0,R(t,"finalPayment"))}</div>
      <div id="guest-bucket-toast-host"></div>
      <div id="guest-bottom-nav-host">${Za(m,r,o)}</div>
    </div>
  `}function as(){const e=[...document.querySelectorAll("[data-guest-category-section]")],t=[...document.querySelectorAll("[data-category-jump]")];if(!e.length||!t.length||!window.IntersectionObserver)return;const a=new IntersectionObserver(i=>{const n=i.filter(o=>o.isIntersecting).sort((o,m)=>m.intersectionRatio-o.intersectionRatio)[0];if(!n)return;const r=n.target.getAttribute("data-guest-category-section");s.guestMenuActiveCategory=r,t.forEach(o=>{o.classList.toggle("active",o.getAttribute("data-category-jump")===r)})},{root:null,rootMargin:"-120px 0px -55% 0px",threshold:[.2,.45,.75]});e.forEach(i=>a.observe(i))}function Ci({slug:e,entry:t,venue:a,bill:i,guestSession:n}){const r=document.getElementById("guest-tray-host"),o=document.getElementById("guest-bottom-nav-host"),m=document.getElementById("guest-floating-pay-host"),v=document.getElementById("guest-bucket-toast-host");if(!r||!o||!m)return;s.activeGuestView={slug:e,entryId:t.id,entry:t,venue:a,bill:i,guestSession:n,refreshSeatedShell:null};const p=()=>{const g=s.activeGuestView||{slug:e,entryId:t.id,entry:t,venue:a,bill:i,guestSession:n,refreshSeatedShell:null},T=g.entry,A=g.venue,P=g.bill,d=g.guestSession,k=ee.getDraftCart(),B=Et(A.menuCategories||[],k),V=Ka(B),G=Xt(A);s.guestTray=Xa(A,s.guestTray),s.activeGuestView={...g,refreshSeatedShell:p},o.innerHTML=Za(s.guestTray,V,G);const Y=R(A,"finalPayment")&&s.guestTray!=="ordered";if(m.innerHTML=Y?es(P?.summary?.balanceDue||0,!0):"",v){const N=s.guestTray==="menu"&&V>0,M=v.dataset.toastKey||"",_=N?`show:${V}`:"hide";M!==_&&(v.dataset.toastKey=_,v.innerHTML=N?`
          <div class="bucket-toast">
            <span class="bucket-toast-text">${V} item${V===1?"":"s"} in your bucket</span>
            <button class="btn btn-primary btn-sm bucket-toast-btn" type="button" data-toast-go-bucket>View Bucket</button>
          </div>
        `:"",v.querySelector("[data-toast-go-bucket]")?.addEventListener("click",()=>{s.guestTray="bucket",s.guestTrayUserChosen=!0,p()}))}s.guestTray==="menu"?(r.innerHTML=Ai({venue:A,draftCart:k}),r.querySelectorAll("[data-bucket-item]").forEach(N=>{N.addEventListener("click",()=>{const M=N.getAttribute("data-item-id"),_=Number(N.getAttribute("data-delta"));s.activePartySessionId?ua(M,_):(ee.updateItem(T.id,M,_),p())})}),r.querySelectorAll("[data-category-jump]").forEach(N=>{N.addEventListener("click",()=>{const M=N.getAttribute("data-category-jump");s.guestMenuActiveCategory=M,r.querySelectorAll("[data-category-jump]").forEach(q=>{q.classList.toggle("active",q.getAttribute("data-category-jump")===M)}),document.getElementById(`guest-category-${M}`)?.scrollIntoView({behavior:"smooth",block:"start"})})}),as()):s.guestTray==="bucket"?(r.innerHTML=Ii({draftSummary:B}),r.querySelectorAll("[data-bucket-line-item]").forEach(N=>{N.addEventListener("click",()=>{const M=N.getAttribute("data-item-id"),_=Number(N.getAttribute("data-delta"));s.activePartySessionId?ua(M,_):(ee.updateItem(T.id,M,_),p())})}),r.querySelector("#submit-table-order")?.addEventListener("click",async()=>{if(s.tableOrderSubmitting)return;const N=ye(T.id);if(!N?.guestToken){S("amber","Re-enter OTP to continue ordering."),await W(e,T.id);return}s.tableOrderSubmitting=!0,p();try{const M=await E("/orders/table/guest",{method:"POST",auth:"guest",guestToken:N.guestToken,body:{queueEntryId:T.id,items:B.lines.map(_=>({menuItemId:_.id,quantity:_.quantity}))}});if(ee.clearDraftCart(),s.activePartySessionId)try{await cs({force:!0})}catch{S("amber","Order was sent, but the shared bucket needs a refresh."),await ds({includeSummary:!1,rerender:!1})}s.guestTray="ordered",s.guestTrayUserChosen=!0,S(M.posSync?.status==="manual_fallback"?"amber":"green",M.posSync?.status==="manual_fallback"?"Order recorded. Venue is using manual kitchen sync right now.":"Table order sent to the venue."),await W(e,T.id)}catch(M){S("red",M.message),await W(e,T.id)}finally{s.tableOrderSubmitting=!1}})):(r.innerHTML=ki({entry:T,bill:P,venue:A}),document.getElementById("final-pay-cta")?.addEventListener("click",async()=>{if(!s.paymentSubmitting){s.paymentSubmitting=!0,p();try{await vt({title:"Flock final bill",initiatePath:"/payments/final/initiate",initiateBody:{venueId:A.id,queueEntryId:T.id},capturePath:"/payments/final/capture",prefill:{name:T.guestName,contact:T.guestPhone},auth:"guest",guestToken:d.guestToken,apiRequest:E}),S("green","Final payment captured."),await W(e,T.id)}catch(N){S("red",N.message),await W(e,T.id)}finally{s.paymentSubmitting=!1}}})),o.querySelectorAll("[data-guest-tray]").forEach(N=>{N.addEventListener("click",()=>{const M=N.getAttribute("data-guest-tray");M!==s.guestTray&&(s.guestTray=M,s.guestTrayUserChosen=!0,p())})}),m.querySelector("#floating-final-pay-cta")?.addEventListener("click",async()=>{if(!s.paymentSubmitting){s.paymentSubmitting=!0,p();try{await vt({title:"Flock final bill",initiatePath:"/payments/final/initiate",initiateBody:{venueId:A.id,queueEntryId:T.id},capturePath:"/payments/final/capture",prefill:{name:T.guestName,contact:T.guestPhone},auth:"guest",guestToken:d.guestToken,apiRequest:E}),S("green","Final payment captured."),await W(e,T.id)}catch(N){S("red",N.message),await W(e,T.id)}finally{s.paymentSubmitting=!1}}})};p(),fs()}function Pt(e){return e.displayRef?`<div class="session-ref">Session ref: <span class="mono">${c(e.displayRef)}</span></div>`:""}function Se(e){return e?.guestNotes||e?.notes||""}function We(e){return bt(e?.seatingPreference||"FIRST_AVAILABLE")}function ft(e,t,a=0){const i=Number(e);return Number.isFinite(i)?Math.max(a,Math.floor(i)):t}function Oi(e,t){const a=Number.isFinite(t)?Math.max(1,Math.floor(t)):1,i=ft(e.waitEstimateBaseMin,3),n=ft(e.waitEstimateStepMin,5),r=Math.max(i,ft(e.waitEstimateMaxMin,30,1));return Math.min(r,i+n*(a-1))}function ss(e,t){const a=Math.max(0,Number(e?.estimatedWaitMin||0)),i=Ze(t);if(i.guestWaitFormula!=="FIXED_POSITION_V1")return a;const n=Number(e?.position||1),r=Number.isFinite(n)?Math.max(1,Math.floor(n)):1,o=Oi(i,r),m=Number(e?.waitEstimateFloorMin),v=Number.isFinite(m)?Math.max(0,Math.floor(m)):ft(i.waitEstimateBaseMin,3);if(i.waitEstimateDecayEnabled===!1)return a||o;const p=e?.waitEstimateStartedAt||e?.joinedAt,g=p?new Date(p).getTime():Number.NaN;if(!Number.isFinite(g))return Math.max(v,a||o);const T=Math.floor((Date.now()-g)/6e4);return Math.max(v,(a||o)-Math.max(0,T))}function Di(e,t){const a=ss(e,t);return a>0?`ETA ~${a} mins`:"Awaiting table match"}function gt(e){return e?.status==="NOTIFIED"&&!!(e?.isLateNoResponse||e?.tableReadyExpiredAt&&!e?.tableReadyDeadlineAt)}function Lt(e){if(gt(e))return{label:"Please check with the host desk",urgent:!0,lateNoResponse:!0};const t=e?.tableReadyDeadlineAt?new Date(e.tableReadyDeadlineAt).getTime():null;if(!t)return{label:e?.status==="NOTIFIED"?"Host desk call active":"",urgent:!1,lateNoResponse:!1};const a=Math.max(0,Math.ceil((t-Date.now())/6e4));return a<=0?{label:"Response window expired",urgent:!0,lateNoResponse:!1}:{label:`${a} minute${a===1?"":"s"} left to report`,urgent:a<=3,lateNoResponse:!1}}function Ri(e){return Lt(e).label}function la(e,t=3){const a=e?.notifiedAt?new Date(e.notifiedAt).getTime():null,i=e?.tableReadyDeadlineAt?new Date(e.tableReadyDeadlineAt).getTime():null;return!Number.isFinite(a)||!Number.isFinite(i)||i<=a?t:Math.max(1,Math.round((i-a)/6e4))}function Ni(e){return(e?.config?.opsConfig?.contentMode||e?.opsConfig?.contentMode)==="VENUE_WAIT_CONTENT"}function Bi(e){return e?.config?.brandConfig||e?.brandConfig||{}}function qi(e){return(e?.config?.uiConfig||e?.uiConfig||{}).showQueuePosition!==!1}function Li(e){return e==="NO_SHOW"?"No-show":e==="CANCELLED"?"Cancelled":String(e||"Closed")}function xi(e){return Array.isArray(e?.contentBlocks)?e.contentBlocks:[]}function Mi(e){const t=te(e);return re(e)?`A light venue feed from ${t}. Keep this page open for live host updates.`:`A light venue feed from ${t}. Keep this page open for live queue updates.`}function is(e){const t=e?.isQueueOpen?"Queue open":"Queue closed";return[e?.address,e?.city,t].filter(Boolean).join(" · ")}function _i(e){return!re(e)&&!H(e)?e.config?.uiConfig?.supportCopy||"No app download. Use your phone number as your queue identity and receive a seating OTP instantly.":"Join the waitlist, keep your phone nearby, and wait for the host call."}function Fi(e){const t=Ze(e);return!e?.slug||!Ca.has(e.slug)?!1:t.joinConfirmationMode!=="WEB_ONLY"||Array.isArray(t.readyNotificationChannels)&&t.readyNotificationChannels.includes("WHATSAPP")}function Gi(e){const t=[];for(const a of e?.menuCategories||[]){a?.name&&t.push(a.name);const i=(a?.items||[]).find(n=>n?.name);if(i?.name&&t.push(i.name),t.length>=4)break}return[...new Set(t)].filter(Boolean).slice(0,4)}function Vi(e,t){return e.length?e.map(a=>`<span class="wait-content-chip">${c(a)}</span>`).join(""):`<span class="wait-content-chip wait-content-chip-muted">${c(t)}</span>`}function Ui(e,t){const a=Bi(e),i=te(e),n=a.shortName||i,r=Gi(e),o=[n,e?.city,e?.address?"Ask the host desk about current drops":null].filter(Boolean);return[{slot:"MENU",title:r.length?"Current highlights":"Menu at a glance",body:r.length?`A quick look at the categories and dishes currently showing at ${n}.`:"Menu highlights will appear once the venue feed is populated.",imageUrl:null,isEnabled:!0,sortOrder:10,chips:r},{slot:"MERCH",title:n,body:e?.city?`Current venue touchpoints from ${n} in ${e.city}.`:`Current venue touchpoints from ${n}.`,imageUrl:null,isEnabled:!0,sortOrder:20,chips:o},{slot:"STORIES",title:a.tagline||`${i} by Flock`,body:t?.status==="NOTIFIED"?"Host desk call is active. Keep your OTP ready while the team prepares your table.":"Story feed pending.",imageUrl:null,isEnabled:!1,sortOrder:30,chips:[]},{slot:"EVENTS",title:e?.isQueueOpen?"Today":"Paused",body:e?.isQueueOpen?"Queue updates are live and the host desk will call the next party when a table is ready.":"The queue is currently closed. Please check back with the host desk for the next opening.",imageUrl:null,isEnabled:!1,sortOrder:40,chips:[]}]}function Wi(e,t){const a=xi(e);return(a.length?a:Ui(e,t)).filter(n=>n?.isEnabled).sort((n,r)=>(n.sortOrder??0)-(r.sortOrder??0))}function Qi(e){switch(e){case"MENU":return"wait-content-card wait-content-card--menu";case"MERCH":return"wait-content-card wait-content-card--merchandise";case"STORIES":return"wait-content-card wait-content-card--stories";case"EVENTS":return"wait-content-card wait-content-card--events";default:return"wait-content-card"}}function je(e){switch(e){case"MENU":return"Menu";case"MERCH":return"Merchandise";case"STORIES":return"Stories";case"EVENTS":return"Events";default:return e}}function da(e,t){return""}function ca(e,t){const a=[{label:"Venue",value:te(t)},{label:"Party size",value:`${e.partySize}`},{label:"Seating",value:We(e)}],i=Se(e);return i&&a.push({label:"Notes",value:i}),`
    <div class="guest-state-meta">
      ${a.map(n=>`
        <div class="guest-state-meta-item">
          <span class="guest-state-meta-label">${c(n.label)}</span>
          <span class="guest-state-meta-value">${c(n.value)}</span>
        </div>
      `).join("")}
    </div>
  `}function ns(e,t){if(H(e)||!re(e)||!Ni(e))return"";const a=Wi(e,t);return a.length?`
    <section class="wait-content" data-wait-content="venue">
      <div class="section-head wait-content-head">
        <div class="section-title">While you wait</div>
        <div class="section-sub">${c(Mi(e))}</div>
      </div>
      <div class="wait-content-grid">
        ${a.map(i=>`
          <article class="${Qi(i.slot)}">
            <div class="wait-content-label">${c(je(i.slot))}</div>
            <div class="wait-content-title">${c(i.title||je(i.slot))}</div>
            ${i.imageUrl?`<img class="wait-content-image" src="${c(i.imageUrl)}" alt="${c(i.title||je(i.slot))}">`:""}
            <div class="wait-content-copy">${c(i.body||"")}</div>
            ${Array.isArray(i.chips)?`<div class="wait-content-chip-row">${Vi(i.chips.filter(Boolean),"No updates yet")}</div>`:""}
          </article>
        `).join("")}
      </div>
    </section>
  `:""}function rs(e,t,a){const i=t?.otp,n=re(a),r=Ie(a),o=qi(a),m=n?i?"":`<div class="otp-label">${e.status==="NOTIFIED"?"Use the OTP from your WhatsApp message at the host desk.":"Use the OTP from your WhatsApp message when the host desk calls you."}</div>`:i?`<div class="otp-label">${e.status==="NOTIFIED"?"Your reserved table is waiting":"Show this OTP when called"}</div>`:'<div class="otp-label">Restore this device with the seating OTP if you need the live code here.</div>';if(e.status==="WAITING"){const v=ss(e,a),p=n||!o,g=p?`${v||0} minutes`:`${e.position}`,T=la(e,a.tableReadyWindowMin);return`
      <div class="queue-hero queue-hero-waiting">
        <div class="queue-hero-primary">
          <div class="queue-pos-num">${c(g)}</div>
          <div class="queue-pos-label">${p?"Estimated wait":n?"Waitlist position":"Queue position"}</div>
        </div>
        <div class="queue-pos-sub">${n?r?`We'll let you know when your turn comes. Please report to the host desk within ${T} minutes once called.`:"We will message you once it is your turn.":"We will notify you when a matching table clears."}</div>
        ${Pt(e)}
        ${n?ca(e,a):""}
        <div class="row guest-hero-actions">
          <button class="btn btn-secondary btn-full" id="leave-waitlist-cta" type="button">Leave waitlist</button>
        </div>
      </div>
      <div class="otp-block">
        <div class="otp-num">${i?c(i):"WhatsApp"}</div>
        ${m}
      </div>
    `}if(e.status==="NOTIFIED"){const v=gt(e),p=la(e,a.tableReadyWindowMin),g=e?.tableReadyDeadlineAt?new Date(e.tableReadyDeadlineAt).getTime():null,T=g?Math.max(1,Math.ceil((g-Date.now())/6e4)):p;return`
      <div class="queue-hero queue-hero-waiting">
        <div class="queue-hero-primary">
          <div class="queue-pos-num">Called</div>
          <div class="queue-pos-label">${v?"Check with host desk":"Called to host desk"}</div>
        </div>
        <div class="queue-pos-sub">${v?"If you are still at the venue, please check with the host desk.":`Please head to the host desk within ${T} minute${T===1?"":"s"} and show your OTP.`}</div>
        ${Pt(e)}
        ${n?ca(e,a):""}
        <div class="row guest-hero-actions">
          <button class="btn btn-secondary btn-full" id="leave-waitlist-cta" type="button">Leave waitlist</button>
        </div>
      </div>
      <div class="otp-block">
        <div class="otp-num">${i?c(i):"WhatsApp"}</div>
        ${m}
      </div>
    `}return e.status==="SEATED"?`
      <div class="queue-hero">
        <div class="queue-pos-num">${n?"Seated":c(e.table?.label||"Seated")}</div>
        <div class="queue-pos-label">${n?"You have been seated":"Now seated"}</div>
        <div class="queue-pos-sub">${n?"Please reach out to staff for ordering.":"Your table is live. Add more items from your phone and clear the balance when ready."}</div>
      </div>
    `:e.status==="COMPLETED"?`
      <div class="queue-hero">
        <div class="queue-pos-num">${n?"Seated":"Done"}</div>
        <div class="queue-pos-label">${n?"You have been seated":"Service complete"}</div>
        <div class="queue-pos-sub">${n?"Please reach out to staff for ordering.":"Payment is captured and the table can move into the next turn."}</div>
        ${Pt(e)}
      </div>
    `:`
    <div class="queue-hero">
      <div class="queue-pos-num">Closed</div>
      <div class="queue-pos-label">${c(Li(e.status))}</div>
      <div class="queue-pos-sub">This queue entry is no longer active.</div>
    </div>
  `}function os({slug:e,entry:t,venue:a,bill:i,guestSession:n,tableCartSummary:r}){const o=!!n?.isPartyJoiner,m=R(a,"preOrder"),v=R(a,"seatedOrdering"),p=R(a,"finalPayment"),g=re(a);if(t.status==="WAITING")return g?`
        ${da()}
      `:`
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Waiting state</div>
          <div class="card-sub">Phone number is the guest identity. The seating OTP is already active.</div>
          <div class="alert alert-blue"><div>WhatsApp and SMS notifications are sent through the backend notification layer.</div></div>
          ${t.depositPaid>0?o?`<div class="alert alert-blue"><div>The host has already placed a pre-order (${x(t.preOrderTotal||0)}). You can add more items once seated.</div></div>`:`<div class="alert alert-green"><div>Deposit captured: ${x(t.depositPaid)}. Pre-order total: ${x(t.preOrderTotal||0)}.</div></div>`:m?'<button class="btn btn-primary" id="preorder-cta">Pre-order now</button>':'<div class="alert alert-blue"><div>Pre-order is disabled for this venue.</div></div>'}
        </div>
        <div class="card">
          <div class="card-title">Venue</div>
          <div class="card-sub">${c(a.name)} · ${c(a.city)}</div>
          <div class="muted">Default deposit policy: ${a.depositPercent}%</div>
          <div class="muted">Queue open: ${a.isQueueOpen?"Yes":"No"}</div>
        </div>
      </div>
    `;if(t.status==="NOTIFIED")return g?`
        ${da()}
      `:`
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Table ready</div>
          <div class="card-sub">${t.table?.label?`Reserved: ${c(t.table.label)}`:"A matching table was reserved for you."}</div>
          <div class="alert alert-green"><div>Arrive within the venue window and show the OTP to staff to avoid reassignment.</div></div>
          ${t.depositPaid>0?o?`<div class="alert alert-blue"><div>The host locked a pre-order before seating. You'll be able to add items once seated.</div></div>`:`<div class="muted">Deposit secured: ${x(t.depositPaid)}</div>`:m?'<button class="btn btn-primary" id="preorder-cta">Add a pre-order before seating</button>':'<div class="alert alert-blue"><div>Pre-order is disabled for this venue.</div></div>'}
        </div>
        <div class="card">
          <div class="card-title">Guest snapshot</div>
          <div class="muted">${t.partySize} pax</div>
          <div class="muted">Phone: ${c(t.guestPhone)}</div>
          <div class="muted">Venue: ${c(a.name)}</div>
        </div>
      </div>
    `;if(t.status==="SEATED"||t.status==="COMPLETED"){if(g)return"";const T=t.orders.filter(d=>d.type==="PRE_ORDER"),A=t.orders.filter(d=>d.type==="TABLE_ORDER"),P=t.status==="SEATED"&&v&&!!n?.guestToken;return`
      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Table ${t.table?.label?c(t.table.label):"assigned"}</div>
          <div class="card-sub">${t.status==="COMPLETED"?"Service is complete. Ordering is closed and the table can turn over cleanly.":"Pre-orders stay locked. Add more items from your phone while seated and settle only the balance due."}</div>
          ${t.table?.section?`<div class="muted" style="margin-bottom:14px;">Section: ${c(t.table.section)}</div>`:""}
          ${T.length?`
            <div class="alert alert-blue" style="margin-bottom:14px;"><div>Locked pre-order</div></div>
            ${T.map(d=>yt(d,"Pre-order","Locked")).join("")}
          `:'<div class="empty-state">No pre-order items were locked before seating.</div>'}
          ${A.length?A.map(d=>`
            ${yt(d,"Table order")}
          `).join(""):'<div class="empty-state" style="margin-top:14px;">No add-on table orders yet.</div>'}

          ${t.status==="SEATED"&&v?`
            <div class="section-head" style="margin-top:18px;">
              <div class="section-title">Order at table</div>
              <div class="section-sub">The menu stays visible while seated. Pre-order items are already locked, any new rounds add to the live bill, and only the remaining balance is paid later.</div>
            </div>
            <div class="${P?"":"menu-locked"}">
              ${ji(a.menuCategories||[],ze(t.id),!P)}
            </div>
            <div class="card" style="margin-top:16px; background:rgba(255,255,255,0.02);">
              <div class="card-title">${P?"Current table-order cart":"Unlock ordering on this device"}</div>
              <div class="card-sub">${P?"This cart is separate from the locked pre-order. Submit as many rounds as needed while seated.":"The menu remains visible, but this browser does not have the active guest session token. Enter the seating OTP once to unlock ordering in place."}</div>
              ${P?`
                ${r.lines.length?r.lines.map(d=>`
                  <div class="order-line">
                    <div>
                      <div class="order-line-name">${c(d.name)}</div>
                      <div class="order-line-qty">${d.quantity} x ${x(d.unitTotal)}</div>
                    </div>
                    <div class="order-line-price">${x(d.total)}</div>
                  </div>
                `).join(""):'<div class="empty-state">Add items to build a table order.</div>'}
                <div class="order-total">
                  <div class="order-total-label">Round total</div>
                  <div class="order-total-val">${x(r.total)}</div>
                </div>
                <button class="btn btn-primary btn-full" id="submit-table-order" style="margin-top:16px;" ${r.lines.length?"":"disabled"}>Submit order to table</button>
              `:`
                <form id="recover-guest-session-form">
                  <div class="form-group">
                    <label class="form-label" for="guest-session-otp">Seating OTP</label>
                    <input class="form-input" id="guest-session-otp" required maxlength="6" placeholder="123456">
                  </div>
                  <button class="btn btn-secondary btn-full" type="submit">Restore ordering</button>
                </form>
              `}
            </div>
          `:t.status==="SEATED"?`
            <div class="alert alert-blue" style="margin-top:18px;"><div>At-table ordering is disabled for this venue. Review the live bill on the right and settle with the venue team when ready.</div></div>
          `:""}
        </div>
        <div class="card">
          <div class="card-title">Bill</div>
          <div class="card-sub">Powered by <span class="mono">GET /orders/bill/:queueEntryId</span>.</div>
          ${i?`
            <div class="order-line"><div class="order-line-name">Subtotal</div><div class="order-line-price">${x(i.summary.subtotalExGst)}</div></div>
            <div class="order-line"><div class="order-line-name">CGST</div><div class="order-line-price">${x(i.summary.cgst)}</div></div>
            <div class="order-line"><div class="order-line-name">SGST</div><div class="order-line-price">${x(i.summary.sgst)}</div></div>
            <div class="order-line"><div class="order-line-name">Deposit paid</div><div class="order-line-price">${x(i.summary.depositPaid)}</div></div>
            <div class="order-total">
              <div class="order-total-label">Balance due</div>
              <div class="order-total-val">${x(i.summary.balanceDue)}</div>
            </div>
            ${t.status==="SEATED"&&i.summary.balanceDue>0&&p?`
              <button class="btn btn-primary btn-full" id="final-pay-cta" style="margin-top:16px;">Pay balance</button>
            `:t.status==="SEATED"&&i.summary.balanceDue>0?`
              <div class="alert alert-blue" style="margin-top:16px;"><div>Online balance payment is disabled for this venue. Please settle directly with the venue team.</div></div>
            `:""}
            ${t.status==="COMPLETED"?`
              <div class="alert alert-green" style="margin-top:16px;"><div>Final payment completed. The invoice generation path has already been triggered.</div></div>
              <div class="order-line" style="margin-top:10px;"><div class="order-line-name">Final amount settled</div><div class="order-line-price">${x(Math.max(0,(i.summary.totalIncGst||i.summary.subtotalExGst+i.summary.cgst+i.summary.sgst||0)-(i.summary.depositPaid||0)))}</div></div>
            `:""}
          `:'<div class="empty-state">Bill data unavailable.</div>'}
        </div>
      </div>
    `}return`
    <div class="card">
      <div class="card-title">Queue entry closed</div>
      <div class="card-sub">${t.status==="NO_SHOW"?"The host desk marked this entry as a no-show.":"This guest entry is no longer available for actions."}</div>
    </div>
  `}function yt(e,t,a=""){return`
    <div class="order-line" style="display:block; padding:14px 0;">
      <div style="display:flex; justify-content:space-between; gap:16px;">
        <div>
          <div class="order-line-name">${c(t)}${a?` <span class="pre-tag">${c(a)}</span>`:""}</div>
          <div class="order-line-qty">${e.items.length} items · ${c(e.status)}</div>
        </div>
        <div class="order-line-price">${x(e.totalIncGst||e.total||0)}</div>
      </div>
      <div class="card-sub" style="margin-top:10px;">${Zt(e.items)}</div>
    </div>
  `}function Zt(e){return e.map(t=>`${c(t.name)} x${t.quantity}`).join(" · ")}function ji(e,t,a=!1){return e.map(i=>`
    <section>
      <div class="cat-header">
        <div class="cat-header-name">${c(i.name)}</div>
        <div class="cat-header-line"></div>
      </div>
      <div class="menu-grid">
        ${i.items.map(n=>{const r=t[n.id]||0;return`
            <div class="menu-item ${r>0?"selected":""} ${a?"locked":""}">
              <div class="menu-item-body">
                <div class="menu-item-name">${c(n.name)}</div>
                <div class="menu-item-desc">${c(n.description||"No description")}</div>
                <div class="menu-item-price">${x(Ne(n))}</div>
              </div>
              <div class="menu-item-foot">
                <div class="qty-ctrl">
                  <button class="qty-btn" type="button" data-table-cart-item data-item-id="${n.id}" data-delta="-1" ${a?"disabled":""}>−</button>
                  <span class="qty-num ${r>0?"active":""}">${r}</span>
                  <button class="qty-btn" type="button" data-table-cart-item data-item-id="${n.id}" data-delta="1" ${a?"disabled":""}>+</button>
                </div>
              </div>
            </div>
          `}).join("")}
      </div>
    </section>
  `).join("")}function Hi(e,t){return e.map(a=>`
    <section id="guest-category-${a.id}" data-guest-category-section="${a.id}">
      <div class="cat-header">
        <div class="cat-header-name">${c(a.name)}</div>
        <div class="cat-header-line"></div>
      </div>
      <div class="menu-grid">
        ${a.items.map(i=>{const n=t[i.id]||0;return`
            <div class="menu-item ${n>0?"selected":""}">
              <div class="menu-item-body">
                <div class="menu-item-name">${c(i.name)}</div>
                <div class="menu-item-desc">${c(i.description||"No description")}</div>
                <div class="menu-item-price">${x(Ne(i))}</div>
              </div>
              <div class="menu-item-foot">
                <div class="qty-ctrl">
                  <button class="qty-btn" type="button" data-cart-item data-item-id="${i.id}" data-delta="-1">−</button>
                  <span class="qty-num ${n>0?"active":""}">${n}</span>
                  <button class="qty-btn" type="button" data-cart-item data-item-id="${i.id}" data-delta="1">+</button>
                </div>
              </div>
            </div>
          `}).join("")}
      </div>
    </section>
  `).join("")}function fe(e,t,a){return`<button class="tab ${a===e?"active":""}" data-tab="${e}">${t}</button>`}function ls(){const e=document.querySelector(".tabs .tab.active");e&&e.scrollIntoView({behavior:"instant",block:"nearest",inline:"nearest"})}function Ji(e){return e.status==="FREE"?`
      <button class="btn btn-secondary btn-sm" data-table-id="${e.id}" data-table-status="OCCUPIED">Mark occupied</button>
      <button class="btn btn-secondary btn-sm" data-table-id="${e.id}" data-table-status="RESERVED">Reserve</button>
    `:e.status==="OCCUPIED"?`<button class="btn btn-secondary btn-sm" data-table-id="${e.id}" data-table-status="CLEARING">Mark clearing</button>`:e.status==="CLEARING"||e.status==="RESERVED"?`<button class="btn btn-success btn-sm" data-table-id="${e.id}" data-table-status="FREE">Mark free</button>`:`<button class="btn btn-secondary btn-sm" data-table-id="${e.id}" data-table-status="FREE">Reset</button>`}function Z(e){return`<div class="alert ${e.kind==="green"?"alert-green":e.kind==="red"?"alert-red":e.kind==="blue"?"alert-blue":"alert-amber"}"><div>${c(e.message)}</div></div>`}async function E(e,t={}){const a={method:t.method||"GET",headers:{}};if(t.body!==void 0&&(a.headers["Content-Type"]="application/json",a.body=JSON.stringify(t.body)),t.auth==="guest"){if(!t.guestToken)throw new Error("Guest session missing");a.headers.Authorization=`Bearer ${t.guestToken}`}else if(t.auth){const o=he();if(!o?.token)throw new Error("Unauthorized");a.headers.Authorization=`Bearer ${o.token}`}const i=await fetch(`${va}${e}`,a),n=await i.text();let r={};if(n)try{r=JSON.parse(n)}catch{r={success:!1,error:Qe(n,i.status)}}if(!i.ok||r.success===!1)throw new Error(Qe(r.error,i.status));return r.data}const ee={getDraftCart(){if(s.activePartySessionId)return{...s.partyBucket.cart};const e=s.activeGuestView?.entryId;return e?ze(e):{}},setDraftCart(e){const t=mt(e);if(s.activePartySessionId){s.partyBucket.cart=t,s.partyBucket.dirty=!0;return}const a=s.activeGuestView?.entryId;a&&$e(a,t)},applyDelta(e,t){const a=ee.getDraftCart(),i=a[e]||0,n=Math.max(0,i+t);n===0?delete a[e]:a[e]=n,ee.setDraftCart(a)},replaceFromServer(e){s.partyBucket.serverItems=e||[],s.partyBucket.cart=mt(As(e)),s.partyBucket.lastSyncedAt=Date.now(),s.partyBucket.lastSyncError="",s.partyBucket.dirty=!1},clearDraftCart(){ee.setDraftCart({})},getDraft(e){return s.activePartySessionId?ee.getDraftCart():ze(e)},setDraft(e,t){if(s.activePartySessionId){ee.setDraftCart(t);return}$e(e,t)},updateItem(e,t,a){if(s.activePartySessionId){ee.applyDelta(t,a);return}Ls(e,t,a)},clearDraft(e){if(s.activePartySessionId){ee.clearDraftCart();return}$e(e,{})}};function ht(){s.activeGuestView?.refreshSeatedShell?.()}async function Yi(e,t){if(!e?.partySession?.id||!t?.guestToken)return console.warn("Party session unavailable for seated guest shell. Falling back to local bucket."),s.activePartySessionId=null,s.partySessionMeta=null,s.partyParticipants=[],pt(),!1;s.partyBucket.isLoading=!0;try{const a=e.partySession.id,i=await E(`/party-sessions/${a}/realtime`,{auth:"guest",guestToken:t.guestToken});return s.activePartySessionId=a,s.partySessionMeta=i.session,s.partyParticipants=i.participants||[],ee.replaceFromServer(i.bucket||[]),s.activeGuestView?.bill&&i.billSummary&&(s.activeGuestView.bill.summary=i.billSummary),s.partyPoll.failureCount=0,s.partyPoll.nextDelayMs=s.partyPoll.baseDelayMs,s.partyPoll.lastError="",!0}catch(a){return console.warn("Failed to load party session state:",a),s.activePartySessionId=null,s.partySessionMeta=null,s.partyParticipants=[],pt(),s.partyPoll.failureCount+=1,s.partyPoll.lastError=a.message||"Party session load failed.",!1}finally{s.partyBucket.isLoading=!1}}async function ds({includeSummary:e=!1,rerender:t=!0}={}){const a=s.activePartySessionId,i=s.activeGuestView?.guestSession?.guestToken;if(!a||!i)return!1;try{const n=await E(`/party-sessions/${a}/realtime`,{auth:"guest",guestToken:i});return n.session&&(s.partySessionMeta=n.session,s.activeGuestView?.entry&&(s.activeGuestView.entry.status=n.session.queueStatus||s.activeGuestView.entry.status)),s.partyParticipants=n.participants||[],!s.partyBucket.dirty&&!s.partyBucket.isSyncing?ee.replaceFromServer(n.bucket||[]):(s.partyBucket.serverItems=n.bucket||[],s.partyBucket.lastSyncedAt=Date.now()),s.activeGuestView?.bill&&n.billSummary&&(s.activeGuestView.bill.summary=n.billSummary),s.partyPoll.failureCount=0,s.partyPoll.nextDelayMs=s.partyPoll.baseDelayMs,s.partyPoll.lastError="",t&&ht(),!0}catch(n){return s.partyBucket.lastSyncError=n.message||"Shared bucket refresh failed.",s.partyPoll.failureCount+=1,s.partyPoll.lastError=s.partyBucket.lastSyncError,s.partyPoll.nextDelayMs=Ps(s.partyPoll.baseDelayMs,s.partyPoll.maxDelayMs,s.partyPoll.failureCount),t&&ht(),!1}}async function cs(e={}){const t=s.activePartySessionId,a=s.activeGuestView?.guestSession?.guestToken,i=e.force===!0;if(!t||!a)return null;if(!s.partyBucket.dirty&&!i)return s.partyBucket.serverItems;if(s.partyBucket.isSyncing)return s.partyBucket.dirty=!0,null;const n={...s.partyBucket.cart},r=ia(n);s.partyBucket.isSyncing=!0;try{const o=await E(`/party-sessions/${t}/bucket`,{method:"PUT",auth:"guest",guestToken:a,body:{items:Is(n)}}),m=ia(s.partyBucket.cart);return s.partyBucket.lastSyncError="",s.partyBucket.lastSyncedAt=Date.now(),m===r?ee.replaceFromServer(o):(s.partyBucket.serverItems=o,s.partyBucket.dirty=!0),o}catch(o){throw s.partyBucket.lastSyncError=o.message||"Shared bucket sync failed.",s.partyBucket.dirty=!0,o}finally{s.partyBucket.isSyncing=!1,s.partyBucket.dirty&&us(!0),ht()}}function us(e=!1){s.activePartySessionId&&(Ra(),s.partyBucket.pendingSyncTimer=window.setTimeout(()=>{s.partyBucket.pendingSyncTimer=null,cs().catch(()=>{})},e?0:350))}function ua(e,t){ee.applyDelta(e,t),s.activePartySessionId&&us(),ht()}function fs(){jt(),s.partyPoll.nextDelayMs=s.partyPoll.baseDelayMs;const e=async()=>{const t=await ds({includeSummary:!1,rerender:!0});if(s.activePartySessionId&&s.activeGuestView?.entry?.status==="SEATED"){const a=Math.floor(Math.random()*450);s.partyPollerId=window.setTimeout(()=>{e().catch(()=>{})},Cs(s.partyPoll.nextDelayMs,document.hidden,a))}t&&!document.hidden&&(s.partyPoll.nextDelayMs=s.partyPoll.baseDelayMs)};s.partyPollerId=window.setTimeout(()=>{e().catch(()=>{})},s.partyPoll.baseDelayMs)}function xt(e){return e==="OWNER"||e==="MANAGER"}function zi(){return s.staffSeat.otpDigits.join("")}function ms(e){const t=String(e||"").replace(/\D/g,"").slice(0,6).split("");s.staffSeat.otpDigits=[0,1,2,3,4,5].map(a=>t[a]||"")}async function vs(e){const t=await Promise.all(e.map(async a=>{try{const i=await E(`/orders/bill/${a.id}`,{auth:!0});return[a.id,i]}catch{return[a.id,null]}}));return Object.fromEntries(t)}function fa(e,t){const a=t.filter(i=>(i.status==="FREE"||i.status==="RESERVED")&&i.capacity>=e.partySize);return e.table?.id&&a.some(i=>i.id===e.table.id)?e.table.id:a.sort((i,n)=>i.capacity-n.capacity)[0]?.id||""}function Ki(e){return[e.label,`${e.capacity} seats`,e.section||null,e.status].filter(Boolean).join(" · ")}function ma(e){return e.status==="NOTIFIED"?"Called":"Waiting"}function Xi(){s.staffSeat={otpDigits:["","","","","",""],tableId:"",prefilledFromQueueId:null,suggestedTableId:null,entrySummary:null,error:"",success:"",isSubmitting:!1}}
