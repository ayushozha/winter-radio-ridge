const lines=[
 ['A report says the pool will freeze in July. Look where the lifeguard sits.','A dry towel hums like a projector. A ticket is hidden in its folds.','Tomorrow’s film shows a bicycle beside the radio mast. Who rides it?','The voice belongs to a future friend. What warning do you send back?'],
 ['A red light winks from the highest aerial in town.','The caretaker hands you a blue swimming cap. It feels frozen.','A movie stub turns up under the diving board. Whose initials are on it?','The screen shows the whole town listening. What secret do you keep?'],
 ['A message waits in the last row of the cinema.','The credits list a station only the tall antenna can reach.','Three splashes interrupt the signal. Where did the lifeguard go?','A waterproof radio floats in the deep end. Who gets to switch it off?']
]
const start=l=>({l,n:0,route:[[0,1,2],[2,0,1],[1,2,0]][l],rumor:''})
const labels=()=>['Pool','Cinema','Tower']
const step=(s,i)=>s.route[s.n]===i?{...s,n:s.n+1,rumor:''}:{...s,rumor:['The deep end smells of snow.','An usher knows your name.','The wires sing your tune.'][i],detour:(s.detour||0)+1}
const won=s=>s.n===3
const lost=s=>false
const status=s=>(s.rumor?'Rumor! '+s.rumor+' ':'')+lines[s.l][s.n]

export {start,step,won,lost,status,labels}
