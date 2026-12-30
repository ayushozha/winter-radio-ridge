const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r,col,stroke='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,col,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const path=(d,col,stroke='none',w=3)=>'<path d="'+d+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const txt=(s,x,y,n,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-weight="900" fill="'+col+'">'+s+'</text>'
const at=(x,y,art,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+art+'</g>'
const sky=(c,d)=>'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient></defs>'+rect(0,0,700,520,'url(#sky)')
const stars=(n,col,depth=510)=>repeat(n,i=>dot((i*317.37)%704,(i*i*72.3+44)%depth,.9+i%3,col))


function scene(s){
 const dark='#322747',paper='#fff0c9',red='#ad4935'
 return sky('#e0a15f','#f7db97')+dot(128,112,79,paper)+path('M0 266L117 149L252 261L375 140L524 301L619 133L700 244V520H0','#765667')+path('M0 294Q354 211 700 254V520H0',dark)+path('M108 398Q326 495 577 390','none',paper,15)+rect(29,304,172,78,'#79c9c6',12)+repeat(3,j=>rect(45,318+j*21,135,5,paper))+rect(246,213,204,173,red)+rect(228,186,242,88,paper)+txt('CINEMA',350,244,38,dark)+rect(313,307,74,79,dark)+path('M496 382L583 110L668 382M541 269H625M531 295L606 210M625 294L553 212','none',paper,10)+dot(583,106,16,red)+repeat(3,i=>dot(583,106,29+i*23,'none',paper,4))+repeat(3,i=>dot(292+i*58,93,19,i<s.n?red:paper,dark,4))+repeat(3,i=>txt(['POOL','CINEMA','TOWER'][i],109+i*239,478,25,paper))
}

export {scene}
