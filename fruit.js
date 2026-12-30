// Fruit by name: what is in season this month, four different ones a week, weighed so that the sugar stays what the plan counted.
{
// name, per 100 g: kcal, protein, carbohydrate, fat; months in season (Mediterranean), grams of one piece (0 = no single piece), bought weight for the eaten weight
const F={ap:['تفاح',52,.3,14,.2,'0123456789ab',180,1.1],bn:['موز',89,1.1,23,.3,'0123456789ab',120,1.5],or:['برتقال',47,.9,12,.1,'01234ab',150,1.35],md:['يوسفي (مندلينا)',53,.8,13,.3,'01ab',75,1.35],kw:['كيوي',61,1.1,15,.5,'0123ab',75,1.15],pm:['رمان',83,1.7,19,1.2,'089ab',0,1.8],pr:['إجاص (كمثرى)',57,.4,15,.1,'01789ab',170,1.1],st:['فراولة',32,.7,8,.3,'12345',0,1.05],gr:['عنب',69,.7,18,.2,'6789a',0,1.05],wm:['بطيخ',30,.6,8,.2,'5678',0,1.7],ml:['شمام',34,.8,8,.2,'5678',0,1.7],pc:['خوخ (دراق)',39,.9,10,.3,'5678',150,1.1],ac:['مشمش',48,1.4,11,.4,'456',35,1.1],fg:['تين',74,.8,19,.3,'678',50,1.05],mg:['مانجو',60,.8,15,.4,'5678',0,1.5],pl:['برقوق',46,.7,11,.3,'5678',65,1.1],ch:['كرز',63,1.1,16,.2,'456',0,1.15],gv:['جوافة',68,2.6,14,1,'0129ab',90,1.1],pp:['تين شوكي',41,.7,10,.5,'678',0,1.5]};
const no=()=>{try{return JSON.parse(localStorage.getItem('p90-data'))?.ml?.nf||[]}catch{return[]}};
// iso day, 0 = the day's fruit, 1 = a second one the same day, how often it was swapped, the grams counted at 14 g carbohydrate per 100 g
const at=(d,slot,sw,g)=>{const t=new Date(d+'T12:00'),n=Math.round(t.getTime()/864e5),x=no(),m='0123456789ab'[t.getMonth()];let L=Object.keys(F).filter(k=>F[k][5].includes(m)&&!x.includes(k));if(!L.length)L=Object.keys(F).filter(k=>!x.includes(k));if(!L.length)return null;
 const w=Math.floor(n/7),i=(w*4+(n%7)%4+slot*2+(sw||0))%L.length,k=L[i],f=F[k],q=Math.max(30,Math.min(400,Math.round(g*14/f[3]/10)*10)),c=f[6]?Math.max(1,Math.round(q/f[6]*2)/2):0;
 return{k,n:f[0],g:q,buy:q*f[7],pc:c?c===1?'نحو حبة واحدة':c===2?'نحو حبتين':c%1?c===1.5?'نحو حبة ونصف':c===2.5?'نحو حبتين ونصف':'نحو '+Math.floor(c)+' حبات ونصف':'نحو '+c+' حبات':''}};
window.P90FR={F,at,no};
}
