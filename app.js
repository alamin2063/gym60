{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('g60.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('g60.'+k,JSON.stringify(v))}catch(e){}}};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const vid=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);

/* ---------- Exercise library ---------- */
const X={
bike:{n:'Stationary bike',m:'Heart, legs',c:['Seat at hip height, slight knee bend at the bottom','Easy pace you could hold for an hour','Cadence about 80–90 rpm'],q:'stationary bike seat height setup'},
dyn:{n:'Dynamic warm-up',m:'Whole body',c:['10 arm circles each way','10 leg swings per leg, forward and sideways','10 bodyweight squats to a bench','10 hip hinges and 10 wall slides'],q:'5 minute dynamic warm up before gym beginner'},
legpress:{n:'Leg press',m:'Quads, glutes',c:['Feet shoulder-width, middle of the platform','Lower until knees reach about 90°, lower back stays on the pad','Push through the whole foot; never lock the knees'],q:'leg press proper form beginner'},
gobsq:{n:'Goblet squat to bench',m:'Quads, glutes, core',c:['Hold one dumbbell at your chest, elbows down','Sit back and down until you lightly touch the bench, then stand','Knees follow your toes, chest stays up'],q:'goblet squat to box proper form'},
rdl:{n:'Dumbbell Romanian deadlift',m:'Hamstrings, glutes, back',c:['Soft knees, push your hips back','Dumbbells slide down the thighs to mid-shin','Flat back the whole time; squeeze glutes to stand'],q:'dumbbell romanian deadlift proper form'},
split:{n:'Split squat (hold a rack)',m:'Quads, glutes',c:['Long stance, one hand on a rack for balance','Drop the back knee straight down','Front heel stays planted'],q:'split squat beginner proper form'},
legcurl:{n:'Seated leg curl',m:'Hamstrings',c:['Line your knee up with the machine pivot','Curl fully, squeeze for 1 s','Return slowly over 2–3 s'],q:'seated leg curl proper form'},
calf:{n:'Standing calf raise',m:'Calves',c:['Balls of the feet on the edge','Full stretch at the bottom, pause','Rise high and hold 1 s'],q:'standing calf raise proper form'},
bridge:{n:'Glute bridge',m:'Glutes',c:['Feet flat, hip-width, close to your hips','Drive hips up until shoulders, hips and knees line up','Squeeze 2 s at the top without arching your back'],q:'glute bridge proper form'},
chestpress:{n:'Machine chest press',m:'Chest, shoulders, triceps',c:['Handles level with mid-chest','Shoulder blades back and down','Press out without locking elbows; 2–3 s back'],q:'machine chest press proper form'},
incdb:{n:'Incline dumbbell press',m:'Upper chest, shoulders',c:['Bench at about 30°','Lower to chest level, elbows about 45° from your body','Press up and slightly in'],q:'incline dumbbell press proper form'},
pushup:{n:'Incline push-up',m:'Chest, triceps, core',c:['Hands on a bench or Smith bar, body in one straight line','Lower your chest to the edge','Use a lower incline as you get stronger'],q:'incline push up proper form beginner'},
shpress:{n:'Seated dumbbell shoulder press',m:'Shoulders, triceps',c:['Back against the pad, core tight','Start with dumbbells at ear level','Press up without arching your back'],q:'seated dumbbell shoulder press proper form'},
latraise:{n:'Lateral raise',m:'Side shoulders',c:['Light weight, slight bend in the elbows','Raise to shoulder height, lead with the elbows','Lower over 3 s'],q:'dumbbell lateral raise proper form'},
pulldown:{n:'Lat pulldown',m:'Back, biceps',c:['Grip a little wider than your shoulders','Pull the bar to your upper chest, elbows down to your ribs','Lean back only slightly'],q:'lat pulldown proper form beginner'},
row:{n:'Seated cable row',m:'Mid-back, biceps',c:['Tall chest, slight knee bend','Pull the handle to your belly button, squeeze shoulder blades','Let arms go straight without rounding your back'],q:'seated cable row proper form'},
dbrow:{n:'One-arm dumbbell row',m:'Lats, mid-back',c:['Hand and knee on the bench, flat back','Pull the dumbbell to your hip pocket','Lower fully for a stretch'],q:'one arm dumbbell row proper form'},
facepull:{n:'Cable face pull',m:'Rear shoulders, upper back',c:['Rope at upper-chest height','Pull toward your eyes, elbows high and wide','Pause, then return slowly'],q:'cable face pull proper form'},
curl:{n:'Dumbbell curl',m:'Biceps',c:['Elbows pinned to your sides','Turn palms up as you lift','No swinging; 2 s down'],q:'dumbbell bicep curl proper form'},
tri:{n:'Cable triceps pushdown',m:'Triceps',c:['Elbows tucked at your sides','Push down until arms are straight','Only the forearms move'],q:'cable tricep pushdown proper form'},
plank:{n:'Plank',m:'Core',c:['Forearms under shoulders; knees down is fine','Squeeze glutes, ribs down','Keep breathing; stop when hips sag'],q:'plank proper form beginner'},
deadbug:{n:'Dead bug',m:'Deep core',c:['Lower back pressed into the floor','Slowly extend opposite arm and leg','Breathe out as you reach'],q:'dead bug exercise proper form'},
birddog:{n:'Bird dog',m:'Core, lower back',c:['Hands under shoulders, knees under hips','Reach opposite arm and leg, hips stay level','Hold 2 s each rep'],q:'bird dog exercise proper form'},
pallof:{n:'Pallof press',m:'Core (anti-rotation)',c:['Stand side-on to a cable at chest height','Press the handle straight out and resist twisting','Hold 2 s, return'],q:'pallof press proper form'},
farmer:{n:'Farmer carry',m:'Grip, core, conditioning',c:['Heavy dumbbells at your sides','Stand tall, short quick steps','Walk 30 m, rest, repeat'],q:'farmer carry proper form'},
walk:{n:'Incline treadmill walk',m:'Fat-burning cardio, low impact',c:['Don’t hold the rails: slow down instead','Zone 2: breathing harder, but you can still talk in sentences','Lean slightly forward from the ankles'],q:'incline treadmill walk zone 2 beginner'},
rower:{n:'Rowing machine',m:'Full-body cardio',c:['Drive: legs, then lean back, then arms','Return: arms, lean forward, then legs','Damper 3–5, smooth strokes'],q:'rowing machine technique beginner'},
core:{n:'Core circuit',m:'Core',c:['Move slowly with control','Lower back stays flat in the floor exercises','Rest 60 s between rounds'],q:'beginner core workout dead bug bird dog plank'},
circuit:{n:'Low-impact circuit',m:'Whole body, conditioning',c:['Goblet squat to bench','Incline push-up','Cable row','Step-up on a low box','Farmer carry'],q:'low impact gym circuit beginner overweight'},
mob:{n:'Mobility routine',m:'Hips, back, shoulders',c:['90/90 hip switches × 8','Cat-cow × 10, thread the needle × 6 per side','World’s greatest stretch × 5 per side','Couch stretch 45 s per side'],q:'full body mobility routine beginner 10 minutes'},
cool:{n:'Cool-down stretch',m:'Whole body',c:['2 min slow walk','Hold 30 s each: hip flexor, hamstring, chest (doorway), calves','Finish with 5 slow, deep breaths'],q:'post workout cool down stretch 5 minutes'},
brisk:{n:'Brisk walk',m:'Easy cardio, recovery',c:['Outdoors or flat treadmill, 5–6 km/h','Easy enough to breathe through your nose','About 6,000 steps in this block'],q:'brisk walking technique'},
roll:{n:'Foam rolling',m:'Recovery',c:['Quads, hamstrings, calves, upper back','60–90 s per area','Go slowly; never roll directly on joints or the lower back'],q:'foam rolling routine beginner'},
checkin:{n:'Weekly check-in',m:'Planning',c:['Average this week’s morning weights in the Progress tab','Measure your waist at the navel','Plan and shop next week’s meals'],q:'how to track weight loss progress'}
};

/* ---------- Workouts ---------- */
const W={
A:{t:'Full body A',s:'A',f:'Machines: learn each movement',ex:[['legpress','12–15',90],['chestpress','12–15',90],['pulldown','12–15',90],['bridge','15',60],['deadbug','8 per side',45],['plank','20–30 s',45]]},
B:{t:'Full body B',s:'B',f:'Free weights: balance and control',ex:[['gobsq','10–12',90],['row','12–15',90],['pushup','8–12',60],['legcurl','12–15',60],['shpress','10–12',60],['birddog','8 per side',45]]},
LO:{t:'Lower body',s:'Lower',f:'Legs and glutes: your biggest calorie burner',ex:[['legpress','10–12',90],['rdl','10–12',90],['split','8–10 per leg',75],['legcurl','12',60],['calf','15',45],['pallof','10 per side',45]]},
UP:{t:'Upper body',s:'Upper',f:'Chest, back, shoulders, arms',ex:[['incdb','10–12',90],['pulldown','10–12',90],['dbrow','10–12 per arm',75],['shpress','10–12',75],['facepull','15',45],['curl','12–15',45],['tri','12–15',45]]},
PUSH:{t:'Push',s:'Push',f:'Chest, shoulders, triceps',ex:[['incdb','8–10',120,4],['chestpress','10–12',90],['shpress','8–10',90],['latraise','12–15',45],['tri','12–15',45],['pushup','stop 2 reps before failure',60,2]]},
PULL:{t:'Pull',s:'Pull',f:'Back, rear shoulders, biceps, grip',ex:[['pulldown','8–10',120,4],['row','10–12',90],['dbrow','10 per arm',75],['facepull','15',45],['curl','12',45],['farmer','30 m',90]]},
LEGS:{t:'Legs',s:'Legs',f:'Quads, hamstrings, glutes, calves',ex:[['gobsq','8–10',120,4],['rdl','8–10',120,4],['legpress','12',90],['split','10 per leg',75],['legcurl','12',60],['calf','15',45]]},
FULL:{t:'Full body pump',s:'Full',f:'Shorter rests, higher heart rate',ex:[['legpress','12–15',60],['chestpress','12–15',60],['row','12–15',60],['shpress','12',60],['bridge','15',45],['plank','30–45 s',45]]}
};
const WEEK={1:['A','B','CARDIO','A','B','COND','REC'],2:['LO','UP','CARDIO','LO','UP','COND','REC'],3:['PUSH','PULL','LEGS','CARDIO','FULL','COND','REC']};
const PH={1:['Foundation','Days 1–14','Learn the moves, build the habit'],2:['Build','Days 15–35','Upper/lower split, more volume'],3:['Push','Days 36–60','Push/pull/legs, cardio intervals']};
const EFFORT={1:'Stop every set with 3–4 reps still in the tank. Learn the movement first; weight comes later.',2:'Stop with 2–3 reps in the tank. When you hit the top of the rep range on every set, add the smallest weight step next time.',3:'Stop with 1–2 reps in the tank. Add a little weight or one rep each week.'};
const phaseOf=d=>d<=14?1:d<=35?2:3;
const T=(ex,min,detail)=>({type:'timed',ex,min,detail:detail||''});
const setMin=(s,r)=>Math.round(s*(45+r)/60)+1;

function buildDay(d){
  const p=phaseOf(d),key=WEEK[p][(d-1)%7];
  const warm={name:'Warm-up',items:[T('bike',5,'Easy pace, effort 3 out of 10.'),T('dyn',5)]};
  const cool={name:'Cool-down',items:[T('cool',7)]};
  let blocks,title,short,focus;
  if(W[key]){
    const w=W[key],def=p===1?(d<=7?2:3):3;
    const items=w.ex.map(([ex,reps,rest,sets])=>{const s=sets||def;return{type:'sets',ex,reps,rest,sets:s,min:setMin(s,rest)}});
    const sm=items.reduce((a,b)=>a+b.min,0),cm=Math.max(20,90-10-7-sm);
    let card;
    const intv=d>=50?8:6;
    if(p===1)card=T('walk',cm,'Incline 3–6%, 4.5–5.5 km/h. Zone 2: breathing harder, but you can still talk in full sentences (effort 4–5 out of 10).');
    else if(p===2)card=T('walk',cm,'Incline 6–10%, 5–5.5 km/h. For the last 5 minutes add 2% incline. Don’t hold the rails.');
    else if(key==='PUSH'||key==='LEGS')card=T('bike',cm,`Intervals: 5 min easy, then ${intv} × (30 s hard at effort 8 out of 10, then 90 s easy), then easy pedalling until the time is up.`);
    else card=T('walk',cm,'Incline 8–12%, 5–5.5 km/h, steady zone 2. Don’t hold the rails.');
    blocks=[warm,{name:'Strength',items},{name:'Cardio',items:[card]},cool];
    title=w.t;short=w.s;focus=w.f;
  }else if(key==='CARDIO'){
    const core={1:'3 rounds: dead bug 8 per side, bird dog 8 per side, plank 20–30 s (knees down is fine). Rest 60 s between rounds.',2:'3 rounds: dead bug 10 per side, Pallof press 10 per side, plank 30–40 s, side plank 20 s per side.',3:'4 rounds: dead bug 10 per side, Pallof press 12 per side, plank 45 s, side plank 30 s per side.'}[p];
    blocks=[warm,{name:'Zone 2 cardio',items:[T('walk',30,['Incline 3–5%, 4.5–5 km/h, steady.','Incline 6–9%, 5–5.5 km/h, steady.','Incline 8–12%, 5–5.5 km/h, steady.'][p-1]),T(p===1?'bike':'rower',20,p===1?'Steady pace, effort 5 out of 10. You should finish feeling you could do more.':'Steady 20 minutes at about 22–24 strokes per minute, effort 5–6 out of 10.')]},{name:'Core',items:[T('core',15,core)]},{name:'Mobility',items:[T('mob',8)]},cool];
    title='Cardio and core';short='Cardio';focus='Long steady fat-burning cardio, then core';
  }else if(key==='COND'){
    const r={1:4,2:5,3:6}[p];
    blocks=[warm,{name:'Rowing skill',items:[T('rower',10,'Learn the stroke: 20 easy strokes, then 10 firm strokes; repeat.')]},{name:'Circuit',items:[T('circuit',30,`${r} rounds, 40 s work and 20 s rest on each exercise: goblet squat to bench, incline push-up, cable row, step-up on a low box, farmer carry. Rest 2 min between rounds. Effort ${p===3?7:6} out of 10.`)]},{name:'Steady cardio',items:[T('bike',25,'Steady zone 2 on the bike or elliptical. Effort 5 out of 10.')]},{name:'Mobility',items:[T('mob',8)]},cool];
    title='Conditioning';short='Circuit';focus='Low-impact circuit for heart and full body';
  }else{
    blocks=[{name:'Easy movement',items:[T('brisk',50,'Easy walk, outdoors if you can. This is recovery, not a workout.')]},{name:'Mobility',items:[T('mob',20,'Do the routine twice, slowly.')]},{name:'Recovery',items:[T('roll',10)]},{name:'Check-in',items:[T('checkin',10)]}];
    title='Active recovery';short='Rest';focus='Easy day: muscles grow and joints recover today';
  }
  blocks.forEach(b=>b.min=b.items.reduce((a,i)=>a+i.min,0));
  let special='';
  if(d===1)special='<b>Before your first session:</b> weigh yourself in the morning after the toilet, measure your waist at the navel and take a photo. Today use light weights, ask staff to show you each machine, and finish every set feeling you could do 3–4 more reps.';
  if(d===8)special='<b>Week 2:</b> strength days move to 3 sets per exercise.';
  if(d===15)special='<b>New phase: Build.</b> You now train upper and lower body on separate days with 3 sets each. Use the weights you finished week 2 with.';
  if(d===36)special='<b>New phase: Push.</b> Push/pull/legs plus bike intervals. Main lifts go to 4 sets.';
  if(d===50)special='<b>Final stretch:</b> bike intervals go to 8 rounds.';
  if(d===60)special='<b>Day 60: retest.</b> Weigh in, measure your waist and take the same photo as Day 1. Compare in the Progress tab.';
  return{d,p,key,title,short,focus,blocks,special};
}

/* ---------- State ---------- */
const today=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
let start=store.get('start',iso(today()));
const todayNum=()=>Math.min(60,Math.max(1,Math.round((today()-parse(start))/864e5)+1));
let view='today',sel=todayNum();
const done=()=>store.get('done',{});
const HAB=[['protein','Hit my protein target',''],['kcal','Stayed within my calories',''],['water','Drank about 4 L of water','Plain water, tea or coffee without sugar'],['steps','7,000+ steps outside the gym','Check your phone’s step count'],['sleep','Slept 7+ hours','Last night'],['weigh','Morning weigh-in logged','Progress tab, after the toilet, before food']];
/* name, serving, kcal, protein, carbs, fat (approximate) */
const FOODS=[
['Rice, white, cooked','1 cup (160 g)',205,4,45,0.4],['Rice, brown, cooked','1 cup (195 g)',216,5,45,1.8],['Roti / chapati','1 medium (40 g)',120,3,18,3.7],['Paratha','1 (80 g)',260,5,36,10],
['Bread, whole-grain','1 slice',80,4,14,1],['Bread, white','1 slice',75,2.5,14,1],['Oats, dry','40 g',150,5,27,2.7],['Pasta, cooked','1 cup (140 g)',220,8,43,1.3],
['Potato, boiled','1 medium (170 g)',145,3,33,0.2],['Sweet potato, baked','1 medium (130 g)',112,2,26,0.1],['Biryani','1 plate (350 g)',600,25,70,22],['Khichuri','1 cup (250 g)',280,9,42,8],
['Egg, whole, boiled','1 large',72,6.3,0.4,4.8],['Egg white','1 large',17,3.6,0.2,0],['Omelette, 2 eggs with oil','1',200,13,1,16],
['Chicken breast, cooked','100 g',165,31,0,3.6],['Chicken curry','1 cup (240 g)',290,25,8,18],['Beef, lean, cooked','100 g',217,26,0,12],['Beef curry','1 cup (240 g)',350,28,8,23],
['Fish, white (rohu, tilapia), cooked','100 g',128,26,0,2.7],['Fish curry','1 cup (240 g)',240,22,6,14],['Salmon, cooked','100 g',206,22,0,12],['Tuna in water, canned','100 g',116,26,0,1],
['Dal, cooked','1 bowl (200 ml)',180,9,24,5],['Chickpeas, cooked','1 cup (165 g)',269,14.5,45,4.2],['Paneer','100 g',265,18,1.2,21],['Tofu, firm','100 g',144,17,3,9],
['Milk, low-fat','1 cup (250 ml)',105,8.5,12,2.5],['Milk, whole','1 cup (250 ml)',150,8,12,8],['Greek yogurt, plain, non-fat','200 g',120,20,7,0.8],['Yogurt / curd, plain','1 cup (245 g)',150,8.5,11.4,8],
['Whey protein','1 scoop (30 g)',120,24,3,1.5],['Cheese, cheddar','1 slice (20 g)',80,5,0.3,6.6],
['Banana','1 medium',105,1.3,27,0.4],['Apple','1 medium',95,0.5,25,0.3],['Orange','1 medium',62,1.2,15,0.2],['Mango','1 cup sliced',99,1.4,25,0.6],['Dates','3 large',200,1.3,54,0.2],['Guava','1 medium',37,1.4,8,0.5],
['Vegetables, cooked plain','1 cup',60,3,12,0.5],['Vegetable curry / bhaji','1 cup',150,3,14,9],['Salad (cucumber, tomato, onion)','1 bowl',35,1.5,7,0.3],
['Cooking oil','1 tbsp',120,0,0,14],['Cooking oil','1 tsp',40,0,0,4.5],['Ghee / butter','1 tsp',45,0,0,5],
['Peanuts','30 g (small handful)',170,7.5,5,14.5],['Almonds','28 g (about 23)',164,6,6,14],['Peanut butter','1 tbsp',95,3.5,3.5,8],
['Tea with milk and sugar','1 cup',70,2,10,2],['Black coffee or plain tea','1 cup',2,0,0,0],['Sugar','1 tsp',16,0,4,0],['Soft drink','1 can (330 ml)',140,0,35,0],['Fruit juice','1 glass (250 ml)',115,1,27,0.3],
['Samosa / singara','1',260,4,24,17],['Pizza, cheese','1 slice',285,12,36,10],['Burger, fast-food','1 regular',350,17,35,15],['French fries','1 medium',365,4,48,17],
['Instant noodles','1 pack',380,8,52,15],['Biscuit / cookie','1',50,0.7,7,2],['Chocolate bar','1 (45 g)',235,3,26,13],['Sweet (rasgulla, mishti)','1 piece',150,3,28,3]
];
const allFoods=()=>FOODS.concat(store.get('myfoods',[]));
const logGet=d=>store.get('log',{})[d]||[];
function logSet(d,a){const L=store.get('log',{});if(a.length)L[d]=a;else delete L[d];store.set('log',L)}
const sum=a=>a.reduce((s,e)=>({k:s.k+e.k,p:s.p+e.p,c:s.c+(e.c||0),f:s.f+(e.f||0)}),{k:0,p:0,c:0,f:0});
const dateOf=d=>{const x=parse(start);x.setDate(x.getDate()+d-1);return x};
const fmtDate=d=>d.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});
const clock=m=>`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;

/* ---------- Views ---------- */
function rx(i){return i.type==='sets'?`${i.sets} sets × ${i.reps} · rest ${i.rest} s`:(i.detail||X[i.ex].m)}
function vToday(){
  const day=buildDay(sel),tn=todayNum(),dn=done()[sel];
  let t=0;
  const list=day.blocks.map(b=>{const bs=t;const lis=b.items.map(i=>{const at=t;t+=i.min;const x=X[i.ex];
    return`<li><details><summary><span class="t">${clock(at)}</span><span class="nm">${esc(x.n)}<span class="rx">${esc(rx(i))}</span></span><span class="mn">${i.min} min</span></summary>
    <div class="cues">${i.type==='timed'&&i.detail?'':`<p class="small">${esc(x.m)}</p>`}<ul>${x.c.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><a href="${vid(x.q)}" target="_blank" rel="noopener">Watch a form video on YouTube</a></div></details></li>`}).join('');
    return`<section class="blk"><h3>${esc(b.name)}<span>${clock(bs)}–${clock(t)} · ${b.min} min</span></h3><ol class="steps">${lis}</ol></section>`}).join('');
  return`<section class="hero"><div class="wrap">
    ${sel!==tn?`<button class="back" id="toToday">Back to today (Day ${tn})</button>`:''}
    <p class="kick">${esc(fmtDate(dateOf(sel)))} · Phase ${day.p}: ${PH[day.p][0]}${dn?' · Completed':''}</p>
    <h1>Day ${sel} <small>of 60</small></h1>
    <h2>${esc(day.title)}</h2><p class="f">${esc(day.focus)}</p>
    <div class="tl">${day.blocks.map(b=>`<div style="flex:${b.min}" title="${esc(b.name)}"><b>${b.min}′</b><span>${esc(b.name)}</span></div>`).join('')}</div>
    <button class="go" id="start">${dn?'Do it again':'Start session'} · 90 min</button>
  </div></section>
  <div class="wrap">
    ${day.special?`<div class="note">${day.special}</div>`:''}
    ${W[day.key]?`<div class="note"><b>Effort:</b> ${esc(EFFORT[day.p])}</div>`:''}
    ${list}
    ${vHabits(sel)}
    <p class="small" style="margin-top:22px">Tap any step for form cues and a video. Clock times show when each step starts within your 90 minutes.</p>
    <div class="note"><b>Safety:</b> starting at 94 kg is completely fine, but check with a doctor first if you have chest pain, dizziness, high blood pressure, diabetes or joint problems. Stop any exercise that causes sharp pain (normal muscle burn is OK).</div>
  </div>`;
}
function vHabits(d){
  const h=(store.get('chk',{})[d])||{},dn=done()[d],r=calc({...F0,...store.get('food',{})}),t=sum(logGet(iso(dateOf(d))));
  return`<section class="blk"><h3>Day ${d} checklist<span>${HAB.filter(x=>h[x[0]]).length}/${HAB.length} habits</span></h3>
  <ul class="hab">${HAB.map(([k,l,s])=>`<li><input type="checkbox" id="h-${k}" data-h="${k}"${h[k]?' checked':''}><label for="h-${k}">${esc(l)}<small>${esc(k==='kcal'?`Food log: ${Math.round(t.k).toLocaleString()} of ${r.kcal.toLocaleString()} kcal`:k==='protein'?`Food log: ${Math.round(t.p)} of ${r.pro} g`:s)}</small></label></li>`).join('')}</ul>
  <button class="go" id="markDone" style="margin-top:14px;${dn?'background:var(--band)':''}">${dn?`Day ${d} completed · tap to undo`:`Mark Day ${d} complete`}</button></section>`;
}
function vPlan(){
  const dn=done(),tn=todayNum(),ck=store.get('chk',{}),n=Object.keys(dn).length;
  let g='';
  for(let w=0;w<9;w++){let rows='',wd=0,c=0;
    for(let d=w*7+1;d<=Math.min(60,w*7+7);d++){const b=buildDay(d),h=ck[d]||{},hc=HAB.filter(x=>h[x[0]]).length;c++;if(dn[d])wd++;
      rows+=`<li class="p${b.p}${d===tn?' now':''}${dn[d]?' ok':''}"><input type="checkbox" id="dc${d}" data-done="${d}"${dn[d]?' checked':''} aria-label="Day ${d} completed"><button class="open" data-day="${d}">Day ${d} · ${esc(b.title)}<small>${esc(fmtDate(dateOf(d)))}${d===tn?' · today':''}</small></button><span class="hc">${hc}/${HAB.length} habits</span></li>`}
    g+=`<h3 class="wk">Week ${w+1}<span>${wd} of ${c} done</span></h3><ul class="ck">${rows}</ul>`}
  return`<div class="wrap page"><h1>Checklist</h1>
  <p class="lead">${n} of 60 days complete. Tick a day when you finish it, or tap its name to open the session and its habit checklist.</p>
  <div class="meter" role="img" aria-label="${n} of 60 days complete"><div style="width:${n/60*100}%"></div></div>
  <div class="phases">${[1,2,3].map(p=>`<div style="flex:${[14,21,25][p-1]}"><b>${PH[p][0]}</b><span>${PH[p][1]}</span></div>`).join('')}</div>
  <ul class="rules">${[1,2,3].map(p=>`<li><b>${PH[p][0]}:</b> ${esc(PH[p][2])}.</li>`).join('')}</ul>
  <div class="row" style="margin:16px 0"><label for="startDate">Day 1 date<input type="date" id="startDate" value="${start}"></label></div>
  ${g}
  <h2 class="sec">How the weeks work</h2>
  <ul class="rules"><li>4 strength days a week, each followed by cardio. Strength keeps your muscle while you lose fat.</li><li>1 long cardio and core day, plus 1 low-impact circuit day.</li><li>Day 7 of every week is active recovery: a walk and mobility, still about 90 minutes but easy.</li><li>Cardio is incline walking, bike and rower rather than running, to protect your knees and back at your current weight. Running can come after Day 60.</li><li>Missed a day? Do the next one in order. Don’t try to double up.</li></ul>
  <h2 class="sec">Where this comes from</h2>
  <p class="src">Strength sets, reps, rest and progression follow the <a href="https://pubmed.ncbi.nlm.nih.gov/19204579/" target="_blank" rel="noopener">ACSM position stand on resistance training</a>: 1–3 sets of 8–12 reps for beginners, every major muscle group, building up gradually. Weekly cardio and strength amounts exceed the minimums in the <a href="https://www.who.int/europe/publications/i/item/9789240014886" target="_blank" rel="noopener">WHO physical activity guidelines</a>: 150–300 min of moderate aerobic activity plus strength work on 2 or more days a week. Protein targets follow the <a href="https://pubmed.ncbi.nlm.nih.gov/28642676/" target="_blank" rel="noopener">ISSN position stand on protein and exercise</a>.</p>
  </div>`;
}
const MEALT=['Breakfast','Lunch','Snacks','Dinner'];
let logDate=iso(today()),lastMeal=(h=>h<11?'Breakfast':h<16?'Lunch':h<19?'Snacks':'Dinner')(new Date().getHours());
function results(q){
  q=q.trim().toLowerCase();
  const hits=allFoods().map((f,i)=>[f,i]).filter(([f])=>!q||f[0].toLowerCase().includes(q)).slice(0,q?25:10);
  return hits.length?hits.map(([f,i])=>`<li><button class="add" data-add="${i}"><span>${esc(f[0])}<small>${esc(f[1])} · ${f[3]} g protein</small></span><b>+ ${f[2]} kcal</b></button></li>`).join(''):'<li class="small">No match. Add it as your own food below.</li>';
}
function vLog(){
  const r=calc({...F0,...store.get('food',{})}),es=logGet(logDate),t=sum(es),left=r.kcal-Math.round(t.k),over=left<0;
  const groups=MEALT.map(m=>{const it=es.map((e,i)=>[e,i]).filter(([e])=>e.m===m);if(!it.length)return'';
    return`<h3 class="ml">${m}<span>${Math.round(sum(it.map(x=>x[0])).k)} kcal</span></h3><ul class="ent">${it.map(([e,i])=>`<li><span>${esc(e.n)}<small>${e.q} × ${esc(e.u)} · ${Math.round(e.p)} g protein</small></span><b>${Math.round(e.k)}</b><button data-rm="${i}" aria-label="Remove ${esc(e.n)}">Remove</button></li>`).join('')}</ul>`}).join('');
  return`<div class="wrap page"><h1>Food log</h1>
  <p class="lead">Log what you eat to see your calories and protein against your target.</p>
  <div class="row"><label for="lDate">Date<input type="date" id="lDate" value="${logDate}"></label>${logDate!==iso(today())?'<button class="btn ghost" id="lToday">Today</button>':''}</div>
  <div class="big">
    <div class="k"><b>${Math.round(t.k).toLocaleString()}</b><span>kcal eaten of ${r.kcal.toLocaleString()}</span></div>
    <div><b style="${over?'color:var(--acc)':''}">${Math.abs(left).toLocaleString()}</b><span>kcal ${over?'over target':'left'}</span></div>
    <div><b>${Math.round(t.p)} g</b><span>protein of ${r.pro} g</span></div>
    <div><b>${Math.round(t.c)} / ${Math.round(t.f)}</b><span>carbs / fat (g)</span></div>
  </div>
  <div class="meter" role="img" aria-label="Calories"><div class="${over?'over':''}" style="width:${Math.min(100,t.k/r.kcal*100)}%"></div></div>
  <div class="meter" role="img" aria-label="Protein"><div style="width:${Math.min(100,t.p/r.pro*100)}%;background:#2f7f6f"></div></div>
  <p class="small">Top bar: calories. Bottom bar: protein. The target comes from the Nutrition tab.</p>
  <h2 class="sec">Add food</h2>
  <div class="form">
    <label for="fq" style="grid-column:1/-1">Search<input id="fq" type="search" placeholder="rice, egg, chicken, roti…" autocomplete="off"></label>
    <label for="fqty">Servings<input id="fqty" type="number" inputmode="decimal" min="0.25" step="0.25" value="1"></label>
    <label for="fmeal">Meal<select id="fmeal">${MEALT.map(m=>`<option${m===lastMeal?' selected':''}>${m}</option>`).join('')}</select></label>
  </div>
  <ul class="res" id="res">${results('')}</ul>
  <details><summary class="small" style="min-height:44px;cursor:pointer;padding:10px 0">Food not listed? Add your own</summary>
    <div class="form"><label for="cName">Food and portion<input id="cName" placeholder="e.g. Chicken roll, 1"></label><label for="cK">kcal per serving<input id="cK" type="number" inputmode="numeric"></label><label for="cP">Protein (g)<input id="cP" type="number" inputmode="decimal" value="0"></label></div>
    <button class="btn" id="cAdd">Add and save to my foods</button>
  </details>
  <h2 class="sec">Eaten ${logDate===iso(today())?'today':'on '+esc(fmtDate(parse(logDate)))}</h2>
  ${groups||'<p class="lead">Nothing logged yet. Search above and tap a food to add it.</p>'}
  <p class="src" style="margin-top:20px">Calorie values are approximate averages for home-style portions. Packaged food: use the label. Restaurant food often has more oil than you’d expect.</p>
  </div>`;
}
const F0={sex:'m',age:26,h:175,w:94,pace:500};
function calc(f){
  const w=+f.w||94,h=+f.h||175,a=+f.age||30,m=f.sex==='m';
  const bmr=10*w+6.25*h-5*a+(m?5:-161),tdee=bmr*1.55;
  const kcal=Math.max(m?1500:1200,Math.round((tdee-(+f.pace||500))/50)*50);
  const pro=Math.round(1.6*w/5)*5,fat=Math.round(kcal*.25/9),carb=Math.max(0,Math.round((kcal-pro*4-fat*9)/4));
  return{bmr:Math.round(bmr),tdee:Math.round(tdee/10)*10,kcal,pro,fat,carb,water:(w*.035+.75).toFixed(1),bmi:(w/((h/100)**2)).toFixed(1)};
}
const MEALS=[
  ['Breakfast','Omelette of 3 whole eggs and 3 egg whites with onion, tomato and spinach; 2 slices whole-grain bread or 1 roti; 1 banana',525,38],
  ['Mid-morning','1 scoop whey in water, or 200 g plain Greek yogurt; 1 apple',215,25],
  ['Lunch','150 g cooked chicken breast; 1 cup cooked rice; 1 bowl dal; big salad; 1 tsp oil',690,55],
  ['Pre-gym (60–90 min before)','40 g oats cooked in 200 ml low-fat milk',250,13],
  ['Dinner','150 g fish or lean meat; 1 cup rice or 2 rotis; 2 cups mixed vegetables cooked in 2 tsp oil; cucumber salad',580,43]
];
function vFood(){
  const f={...F0,...store.get('food',{})},r=calc(f),mk=MEALS.reduce((a,m)=>a+m[2],0),mp=MEALS.reduce((a,m)=>a+m[3],0),diff=r.kcal-mk;
  const tot=r.pro*4+r.fat*9+r.carb*4;
  return`<div class="wrap page"><h1>Nutrition</h1>
  <p class="lead">Fat loss comes mostly from food. The gym keeps your muscle and adds to the deficit.</p>
  <div class="form">
    <label for="fSex">Sex<select id="fSex"><option value="m"${f.sex==='m'?' selected':''}>Male</option><option value="f"${f.sex==='f'?' selected':''}>Female</option></select></label>
    <label for="fAge">Age<input id="fAge" type="number" inputmode="numeric" min="16" max="80" value="${esc(f.age)}"></label>
    <label for="fH">Height (cm)<input id="fH" type="number" inputmode="decimal" value="${esc(f.h)}"></label>
    <label for="fW">Weight (kg)<input id="fW" type="number" inputmode="decimal" step="0.1" value="${esc(f.w)}"></label>
    <label for="fPace">Pace<select id="fPace">${[[400,'Gentle (−400 kcal)'],[500,'Standard (−500 kcal)'],[700,'Faster (−700 kcal)']].map(([v,t])=>`<option value="${v}"${+f.pace===v?' selected':''}>${t}</option>`).join('')}</select></label>
  </div>
  <p class="small">Male, 26 years. BMI ${r.bmi}. Maintenance is about ${r.tdee.toLocaleString()} kcal (Mifflin-St Jeor × 1.55 activity).</p>
  <div class="big">
    <div class="k"><b>${r.kcal.toLocaleString()}</b><span>kcal per day</span></div>
    <div><b>${r.pro} g</b><span>protein</span></div>
    <div><b>${r.carb} g</b><span>carbs</span></div>
    <div><b>${r.water} L</b><span>water, about</span></div>
  </div>
  <div class="bar" aria-label="Calories by macro"><div style="width:${r.pro*400/tot}%;background:var(--band)">Protein ${Math.round(r.pro*400/tot)}%</div><div style="width:${r.carb*400/tot}%;background:#2f7f6f">Carbs ${Math.round(r.carb*400/tot)}%</div><div style="width:${r.fat*900/tot}%;background:var(--acc)">Fat ${r.fat} g</div></div>
  <p class="small">Expect about 0.5–0.9 kg loss a week. Water weight can make the first week drop faster.</p>
  <h2 class="sec">A sample day</h2>
  <p class="lead">About ${mk.toLocaleString()} kcal and ${mp} g protein. ${diff>60?`Add about ${diff} kcal to reach your target: a fruit, a glass of milk or an extra half cup of rice.`:diff<-60?`Trim about ${-diff} kcal: halve the rice at dinner.`:'That matches your target.'}</p>
  ${MEALS.map(m=>`<div class="meal"><div><b>${m[0]}</b><p>${m[1]}</p></div><div class="mn">${m[2]} kcal<br>${m[3]} g P</div></div>`).join('')}
  <p class="small">Swaps with the same protein: chicken ↔ fish ↔ lean beef ↔ 200 g paneer or tofu (more fat) ↔ 1.5 cups cooked lentils plus 1 cup curd.</p>
  <h2 class="sec">Rules that matter most</h2>
  <ul class="rules">
    <li>Protein at every meal, 25–45 g, spread over the day.</li>
    <li>Half of lunch and dinner plates are vegetables.</li>
    <li>Drink water, black coffee or tea without sugar. No soft drinks or juice, and avoid alcohol for these 60 days.</li>
    <li>Weigh food for the first two weeks so you learn portion sizes. Oil counts: 1 tbsp is about 120 kcal.</li>
    <li>Sleep 7–9 hours. Poor sleep raises hunger.</li>
    <li>Walk 7,000–8,000 steps a day outside the gym.</li>
    <li>If your weekly average weight hasn’t dropped for 2 weeks, cut 150–200 kcal from carbs or fat.</li>
  </ul>
  <p class="src">Protein: 1.6 g per kg of body weight, inside the 1.4–2.0 g/kg range in the <a href="https://pubmed.ncbi.nlm.nih.gov/28642676/" target="_blank" rel="noopener">ISSN position stand</a>. This is general guidance, not medical advice. If you have diabetes, kidney disease or take medication, check the plan with a doctor or dietitian.</p>
  </div>`;
}
function vProg(){
  const log=store.get('w',[]).slice().sort((a,b)=>a.date<b.date?-1:1),dn=done();
  const sw=log.length?log[0].w:+({...F0,...store.get('food',{})}.w),last=log.length?log[log.length-1].w:sw;
  let streak=0;for(let d=todayNum();d>=1&&dn[d];d--)streak++;
  return`<div class="wrap page"><h1>Progress</h1>
  <p class="lead">Weigh in every morning after the toilet, before food. Judge your progress by the weekly trend, not single days.</p>
  <div class="row"><label for="wDate">Date<input id="wDate" type="date" value="${iso(today())}"></label><label for="wVal">Weight (kg)<input id="wVal" type="number" inputmode="decimal" step="0.1" placeholder="94.0"></label><button class="btn" id="wSave">Save</button></div>
  <div class="big">
    <div class="k"><b>${(last-sw).toFixed(1)} kg</b><span>change since start</span></div>
    <div><b>${last.toFixed(1)}</b><span>latest kg</span></div>
    <div><b>${Object.keys(dn).length}/60</b><span>sessions done</span></div>
    <div><b>${streak}</b><span>day streak</span></div>
  </div>
  <svg id="chart" role="img" aria-label="Weight over 60 days with target range"></svg>
  <p class="small">The shaded band is a healthy pace: 0.5–1% of body weight lost per week.</p>
  <h2 class="sec">Log</h2>
  ${log.length?`<ul class="log">${log.slice().reverse().map(e=>`<li><span>${esc(fmtDate(parse(e.date)))}</span><span><b>${esc(e.w)} kg</b><button data-del="${esc(e.date)}" aria-label="Delete">Remove</button></span></li>`).join('')}</ul>`:'<p class="lead">No weigh-ins yet. Your first entry becomes your starting weight.</p>'}
  </div>`;
}
function drawChart(){
  const svg=$('#chart');if(!svg)return;
  const W2=svg.clientWidth||320,H=200,L=36,R=12,Tp=12,B=26;
  const log=store.get('w',[]).slice().sort((a,b)=>a.date<b.date?-1:1);
  const sw=log.length?log[0].w:+({...F0,...store.get('food',{})}.w);
  const lo1=sw*(1-.01*60/7),lo05=sw*(1-.005*60/7);
  const ws=log.map(e=>e.w),ymin=Math.floor(Math.min(lo1,...ws)-1),ymax=Math.ceil(Math.max(sw,...ws)+1);
  const x=d=>L+(d-1)/59*(W2-L-R),y=v=>Tp+(ymax-v)/(ymax-ymin)*(H-Tp-B);
  const ink=getComputedStyle(document.body).color;
  let s=`<polygon points="${x(1)},${y(sw)} ${x(60)},${y(lo05)} ${x(60)},${y(lo1)}" fill="var(--sup)" opacity=".18"/>`;
  for(let v=ymin;v<=ymax;v+=Math.max(1,Math.round((ymax-ymin)/4)))s+=`<line x1="${L}" x2="${W2-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end" font-size="13" fill="${ink}" opacity=".7">${v}</text>`;
  [1,15,36,60].forEach(d=>s+=`<text x="${x(d)}" y="${H-6}" text-anchor="${d===60?'end':d===1?'start':'middle'}" font-size="13" fill="${ink}" opacity=".7">Day ${d}</text>`);
  const pts=log.map(e=>[Math.round((parse(e.date)-parse(start))/864e5)+1,e.w]).filter(p=>p[0]>=1&&p[0]<=60);
  if(pts.length)s+=`<polyline points="${pts.map(p=>x(p[0])+','+y(p[1])).join(' ')}" fill="none" stroke="var(--acc)" stroke-width="3" stroke-linejoin="round"/>`+pts.map(p=>`<circle cx="${x(p[0])}" cy="${y(p[1])}" r="4" fill="var(--acc)"/>`).join('');
  svg.setAttribute('viewBox',`0 0 ${W2} ${H}`);svg.innerHTML=s;
}
const chartObs=new ResizeObserver(drawChart);

function render(){
  const app=$('#app');
  app.innerHTML=view==='today'?vToday():view==='plan'?vPlan():view==='log'?vLog():view==='food'?vFood():vProg();
  document.querySelectorAll('nav.tabs button').forEach(b=>{if(b.dataset.v===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  chartObs.disconnect();
  if(view==='prog'){const c=$('#chart');if(c){chartObs.observe(c);drawChart()}}
}

document.querySelector('nav.tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;view=b.dataset.v;if(view==='today')sel=todayNum();render();scrollTo(0,0)});
$('#app').addEventListener('click',e=>{
  const t=e.target;
  if(t.closest('#start'))return openPlayer(sel);
  if(t.closest('#toToday')){sel=todayNum();render();return}
  const g=t.closest('[data-day]');if(g){sel=+g.dataset.day;view='today';render();scrollTo(0,0);return}
  if(t.closest('#wSave')){const v=parseFloat($('#wVal').value),d=$('#wDate').value;if(!(v>30&&v<300)||!d){$('#wVal').focus();return}
    const log=store.get('w',[]).filter(x=>x.date!==d);log.push({date:d,w:Math.round(v*10)/10});store.set('w',log);render();return}
  const del=t.closest('[data-del]');if(del){store.set('w',store.get('w',[]).filter(x=>x.date!==del.dataset.del));render();return}
  if(t.closest('#markDone')){const dn=done();if(dn[sel])delete dn[sel];else dn[sel]=true;store.set('done',dn);keep(render);return}
  if(t.closest('#lToday')){logDate=iso(today());render();return}
  const add=t.closest('[data-add]');if(add){const f=allFoods()[+add.dataset.add];if(!f)return;const q=Math.max(.25,parseFloat($('#fqty').value)||1);lastMeal=$('#fmeal').value;
    const a=logGet(logDate);a.push({n:f[0],u:f[1],q,k:f[2]*q,p:f[3]*q,c:(f[4]||0)*q,f:(f[5]||0)*q,m:lastMeal});logSet(logDate,a);keep(render);return}
  const rm=t.closest('[data-rm]');if(rm){const a=logGet(logDate);a.splice(+rm.dataset.rm,1);logSet(logDate,a);keep(render);return}
  if(t.closest('#cAdd')){const n=$('#cName').value.trim(),k=parseFloat($('#cK').value),p=parseFloat($('#cP').value)||0;if(!n||!(k>=0)){$(n?'#cK':'#cName').focus();return}
    const mf=store.get('myfoods',[]).filter(x=>x[0]!==n);mf.push([n,'1 serving (my food)',k,p,0,0]);store.set('myfoods',mf);
    const q=Math.max(.25,parseFloat($('#fqty').value)||1);lastMeal=$('#fmeal').value;const a=logGet(logDate);a.push({n,u:'1 serving',q,k:k*q,p:p*q,c:0,f:0,m:lastMeal});logSet(logDate,a);keep(render)}
});
const keep=fn=>{const y=scrollY;fn();scrollTo(0,y)};
$('#app').addEventListener('input',e=>{if(e.target.id==='fq')$('#res').innerHTML=results(e.target.value)});
$('#app').addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.h){const c=store.get('chk',{});c[sel]={...(c[sel]||{}),[t.dataset.h]:t.checked};store.set('chk',c);keep(render);return}
  if(t.dataset.done){const dn=done(),d=+t.dataset.done;if(t.checked)dn[d]=true;else delete dn[d];store.set('done',dn);keep(render);return}
  if(t.id==='lDate'&&t.value){logDate=t.value;render();return}
  if(t.id==='fmeal'){lastMeal=t.value;return}
  if(t.id==='startDate'&&t.value){start=t.value;store.set('start',start);render();return}
  if(/^f(Sex|Age|H|W|Pace)$/.test(t.id)){store.set('food',{sex:$('#fSex').value,age:$('#fAge').value,h:$('#fH').value,w:$('#fW').value,pace:+$('#fPace').value});const y=scrollY;render();scrollTo(0,y)}
});

/* ---------- Player ---------- */
let P=null,tick=0,ac=null;
function beep(){try{if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.25,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.4);o.start();o.stop(ac.currentTime+.4)}catch(e){}}
function openPlayer(d){
  const day=buildDay(d),st=[];
  day.blocks.forEach(b=>b.items.forEach(i=>st.push({...i,block:b.name})));
  P={d,st,i:0};
  try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume()}catch(e){}
  $('#player').hidden=false;document.body.style.overflow='hidden';
  load();clearInterval(tick);tick=setInterval(upd,250);
}
function load(){const s=P.st[P.i];P.set=1;P.fin=false;if(s.type==='timed'){P.mode='paused';P.left=s.min*60}else{P.mode='work';P.left=0}draw()}
function next(){if(P.i<P.st.length-1){P.i++;load()}else finish()}
function finish(){const dn=done();dn[P.d]=true;store.set('done',dn);clearInterval(tick);
  $('#pBlock').textContent='Finished';$('#pCount').textContent='';$('#pProg').style.width='100%';$('#pName').textContent=`Day ${P.d} complete`;
  $('#pRx').textContent='Great work. Eat a protein-rich meal within the next couple of hours and drink water.';$('#pTimer').textContent='90:00';$('#pState').textContent='';$('#pCues').innerHTML='';$('#pVid').hidden=true;
  $('#pMain').textContent='Done';P.mode='end'}
function closeP(){clearInterval(tick);P=null;$('#player').hidden=true;document.body.style.overflow='';render()}
function upd(){if(!P||P.mode==='end')return;if(P.mode==='run'||P.mode==='rest'){P.left=Math.max(0,(P.end-Date.now())/1000);if(P.left<=0){beep();if(P.mode==='rest'){P.set++;P.mode='work'}else{P.mode='paused';P.fin=true}}}draw()}
const mmss=s=>{s=Math.ceil(s);return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
function draw(){
  const s=P.st[P.i],x=X[s.ex];
  $('#pBlock').textContent=s.block;$('#pCount').textContent=`Step ${P.i+1} of ${P.st.length}`;
  $('#pProg').style.width=(P.i/P.st.length*100)+'%';$('#pName').textContent=x.n;
  $('#pRx').textContent=s.type==='sets'?`${s.sets} sets × ${s.reps} · rest ${s.rest} s · ${x.m}`:(s.detail||x.m);
  const cues=x.c.map(c=>`<li>${esc(c)}</li>`).join('');if($('#pCues').innerHTML!==cues)$('#pCues').innerHTML=cues;
  $('#pVid').hidden=false;$('#pVid').href=vid(x.q);
  let tm,stt,btn;
  if(s.type==='timed'){tm=mmss(P.left);stt=P.fin?'Time’s up':P.mode==='run'?'Keep going':`${s.min} minutes`;btn=P.fin?'Next step':P.mode==='run'?'Pause':(P.left<s.min*60?'Resume':'Start timer')}
  else if(P.mode==='rest'){tm=mmss(P.left);stt=`Rest, then set ${P.set+1} of ${s.sets}`;btn='Skip rest'}
  else{tm=`${P.set}/${s.sets}`;stt=`Set ${P.set} of ${s.sets}: do ${s.reps}`;btn=P.set<s.sets?'Set done':'Exercise done'}
  $('#pTimer').textContent=tm;$('#pState').textContent=stt;$('#pMain').textContent=btn;
}
$('#pMain').addEventListener('click',()=>{
  if(!P)return;if(P.mode==='end')return closeP();
  const s=P.st[P.i];
  if(s.type==='timed'){if(P.fin)return next();if(P.mode==='run'){P.mode='paused';P.left=Math.max(0,(P.end-Date.now())/1000)}else{P.mode='run';P.end=Date.now()+P.left*1000}}
  else if(P.mode==='rest'){P.set++;P.mode='work'}
  else if(P.set<s.sets){P.mode='rest';P.end=Date.now()+s.rest*1000;P.left=s.rest}
  else return next();
  draw();
});
$('#pNext').addEventListener('click',()=>{if(P&&P.mode!=='end')next()});
$('#pPrev').addEventListener('click',()=>{if(P&&P.mode!=='end'&&P.i>0){P.i--;load()}});
$('#pClose').addEventListener('click',closeP);
addEventListener('keydown',e=>{if(e.key==='Escape'&&P)closeP()});

addEventListener('claude:export',e=>{const rows=[];for(let d=1;d<=60;d++){const b=buildDay(d);rows.push({Day:String(d),Phase:PH[b.p][0],Session:b.title,Steps:b.blocks.map(k=>k.name+' '+k.min+' min: '+k.items.map(i=>X[i.ex].n+(i.type==='sets'?` ${i.sets}×${i.reps}`:` ${i.min} min`)).join(', ')).join(' | ')})}e.detail.setRows('#app',rows)});

const startApp=data=>{if(data&&data.view){view=data.view;sel=data.sel||todayNum()}render()};
window.claude?.hot?.snapshot(()=>({view,sel}));
window.claude?.hot?.ready?window.claude.hot.ready(startApp):startApp(window.claude?.hot?.data??{});
}
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
