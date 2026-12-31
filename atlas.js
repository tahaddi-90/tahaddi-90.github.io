// The checked facts of every exercise: scientific name, muscles by role, joint actions, steps, breathing, tempo, dose, easier and harder version, when to avoid it. One place, used by the library, the viewer, the muscle explorer and the plan.
{
const {X,F,SD,M}=SCI,L=P90LI.L,XF=P90F.X,D=Demo.D;
// walls, and hands flat on them
{const b={x:[-1,0,0],z:[0,0,-1]};for(const[k,x]of Object.entries({wall:.655,calfw:.635,sol:.635,c_kw:.555,c_wsl:.395}))if(D[k]){D[k].palm=1;D[k].yaw=-.42;D[k].gear=[['wall',[x,0,0]]]}for(const[k,x]of Object.entries({h_wsit:-.41,f_tib:-.31,g_wall:-.61}))D[k].gear=[['wall',[x,0,0],b]]}
// places a hand or a foot could not really reach (tests/reach.py)
{const rail=x=>[[[x,1.02,-.42],[x,1.02,.42],.022,[.55,.6,.62]],[[x,0,-.38],[x,1.02,-.38],.018,[.55,.6,.62]],[[x,0,.38],[x,1.02,.38],.018,[.55,.6,.62]]],P=k=>D[k].P;
P('calfw')[0].H=[-.1,.86,0];P('calfw')[0].S=[.12,1.31,0];P('calfw')[1].H=[-.01,.84,0];P('calfw')[1].S=[.23,1.27,0];for(const p of P('calfw'))p.fr=[-.38,.07,-.12];
P('i_pre')[0].hr=[.42,.48,-.1];for(const k of['heel','c_h1']){D[k].rods=rail(.27);for(const p of P(k)){p.hl=[.26,1.08,.2];p.hr=[.26,1.08,-.2]}}
P('h_down')[1].H=[-.12,.84,-.05];P('h_down')[1].S=[.08,1.31,-.04];P('h_down')[1].fl=[.3,.09,.12];P('x_kbp')[1].hr=[.27,1.0,.02];D.h_down.gear=[['block',[-.14,0,-.1],{s:[1,3,.55]}]];D.f_str.fy=.1;D.f_str.gear=[['block',[.05,0,0],{s:[.8,1.7,1.1]}]]}
// walking, knee lifts, skips and runs: arms against legs, hips and chest turning against each other, weight over the standing foot
{const step=(h,x,ar,lean,t)=>{const L=q=>{const z=q,m=p=>[p[0],p[1],p[2]*z],P={H:m([0,.945,-.022]),S:m([lean,1.445,-.012]),sz:[-.16*z,0,.987],hz:[.10*z,0,.995]};const up=[x,h,.10],dn=[-.02,.07,-.105],f=[.05+ar*.62,1.03+ar*.42,-.17],b=[-.10-ar*.35,.93+ar*.10,.27];if(z>0){P.fl=up;P.fr=dn;P.hr=f;P.hl=b}else{P.fr=m(up);P.fl=m(dn);P.hl=m(f);P.hr=m(b)}return P},mid=z=>({H:[0,.925,0],S:[lean*.8,1.425,0],fl:[z>0?.06:-.03,z>0?.105:.07,.105],fr:[z>0?-.03:.06,z>0?.07:.105,-.105],hl:[.03,.92,.26],hr:[.03,.92,-.26]});return{seq:[0,1,2,3],P:[L(1),mid(-1),L(-1),mid(1)],cyc:1,t,bx:0,ep:[-1,-.35,.25]}};
Object.assign(D.walk,step(.30,.10,.34,.01,1.5));Object.assign(D.hknee,step(.56,.18,.5,.02,1.0));Object.assign(D.r_a,step(.58,.20,.62,.03,.95));D.r_run.cyc=1;D.f_rope.hop=D.f_hop.hop=1}
// ---------- movement families that were missing: joint actions, moments, goal ----------
Object.assign(F,{
vpull:{j:['الكتف: تقريب ومدّ عند السحب، ثم رجوع الذراع للأعلى','الكوع: ثني ثم مدّ','لوح الكتف: ينزل وينضم عند السحب'],w:'السحب',r:'الرجوع',o:'قوة الظهر وعرضه وقوة القبضة'},
fly:{j:['الكتف: تقريب أفقي عند الضم، وتبعيد أفقي عند الفتح','الكوع: انثناء خفيف ثابت'],w:'الضم',r:'الفتح',o:'حجم الصدر بحمل أقل على الترايسبس'},
raise:{j:['الكتف: رفع الذراع ثم خفضها','لوح الكتف: تدوير للأعلى مع الرفع'],w:'الرفع',r:'النزول',o:'حجم الكتف وتحمّله'},
shrug:{j:['لوح الكتف: رفع ثم خفض'],w:'الرفع',r:'النزول',o:'قوة أعلى الظهر والرقبة'},
scap:{j:['لوح الكتف: ضم أو تقدّم مع تحكم','الكتف: ثبات'],w:'الضم',r:'الرجوع',o:'ثبات لوح الكتف'},
er:{j:['الكتف: دوران خارجي ثم رجوع','الكوع: مثني 90 درجة وثابت'],w:'الدوران للخارج',r:'الرجوع',o:'قوة الكفة المدورة وثبات الكتف'},
kf:{j:['الركبة: ثني ثم مدّ'],w:'ثني الركبة',r:'مدّ الركبة',o:'قوة خلف الفخذ وحماية الركبة'},
adh:{j:['الورك: تقريب الفخذين بلا حركة'],w:'العصر',r:'الإرخاء',o:'قوة داخل الفخذ وثبات الحوض'},
twist:{j:['الجذع والصدر: دوران','الورك: يدور مع الجذع'],w:'اللف',r:'الرجوع',o:'قوة الدوران للضرب والرمي'},
anti:{j:['الجذع: ثابت، يقاوم الدوران','الكوع: مدّ ثم ثني'],w:'الدفع للأمام',r:'الرجوع',o:'ثبات الجذع ضد الدوران'},
dfl:{j:['الكاحل: رفع مقدمة القدم ثم خفضها'],w:'رفع مقدمة القدم',r:'خفض مقدمة القدم',o:'قوة أمام الساق وامتصاص الصدمة'},
wrf:{j:['الرسغ: ثني ثم مدّ'],w:'ثني الرسغ',r:'فرد الرسغ',o:'سماكة باطن الساعد وقوة القبضة'},
wre:{j:['الرسغ: مدّ ثم ثني'],w:'رفع ظهر اليد',r:'إنزال ظهر اليد',o:'قوة ظاهر الساعد وحماية الكوع'},
wrt:{j:['الساعد: كبّ واستلقاء (لفّ الكف للأسفل وللأعلى)'],w:'اللف',r:'الرجوع',o:'قوة لفّ الساعد'},
hang:{j:['الكتف: مرفوع والجسم معلّق','الأصابع: قبض ثابت'],w:'التعلق',r:'التعلق',o:'قوة القبضة وراحة الكتف والظهر'},
jump:{j:['الورك والركبة والكاحل: ثني لامتصاص الصدمة، ومدّ سريع للدفع'],w:'الدفع',r:'الهبوط',o:'الانفجار وتحميل العظم والوتر'},
punch:{j:['الكتف: دفع الذراع للأمام','الكوع: مدّ سريع','الورك والجذع: دوران'],w:'اللكمة',r:'رجوع اليد',o:'سرعة الذراع ونقل القوة من الورك'},
kick:{j:['الورك: ثني لرفع الركبة','الركبة: مدّ عند الضربة','الورك الثابت: توازن'],w:'رفع الركبة والضربة',r:'الرجوع',o:'قوة الورك والتوازن على رجل'},
swing:{j:['الورك: ثني ومدّ بأرجحة هادئة'],w:'الأرجحة للأمام',r:'الرجوع',o:'مرونة خلف الفخذ مع الحركة'},
evade:{j:['الورك والركبة: ثني ومدّ','الجذع: ميل ودوران'],w:'الحركة',r:'الرجوع',o:'رشاقة وسرعة قرار'},
roll:{j:['الورك: دفع ودوران على الأرض','الجذع: ميل جانبي'],w:'الهروب بالورك',r:'الرجوع',o:'تنسيق الورك والجذع على الأرض'},
bal:{j:['الكاحل: تصحيحات صغيرة مستمرة','الورك: يمنع هبوط الحوض','الركبة: فوق القدم'],w:'الحركة',r:'الرجوع',o:'الإحساس بالمفصل والتوازن'},
joint:{j:['مفصل واحد: يصل إلى زاوية، يثبت، ثم يعيدها بلا نظر'],w:'الوصول إلى الزاوية',r:'الرجوع',o:'دقة الإحساس بزاوية المفصل'},
nk:{j:['الرقبة: دوران أو ميل أو ثبات ضمن مدى مريح'],w:'الحركة',r:'الرجوع',o:'حركة الرقبة وقوتها'},
gaze:{j:['الرقبة: دوران صغير','العين: ثابتة على نقطة'],w:'لفّ الرأس',r:'الرجوع',o:'ثبات النظر مع حركة الرأس'},
ankle:{j:['الكاحل: تتقدم الركبة فوق القدم والكعب ثابت'],w:'التقدم',r:'الرجوع',o:'مدى الكاحل للسكوات والهبوط'},
arch:{j:['القدم: تقصير القوس والأصابع مرتخية'],w:'الشد',r:'الإرخاء',o:'قوة قوس القدم'},
nerve:{j:['مفصلان يتحركان معاً ليتحرك العصب بلا شد قوي'],w:'الانزلاق',r:'الرجوع',o:'حركة مريحة للعصب'}});
const Q='quad gmax^|addM sol|ere ham gmed core';
// pose|family|phases|main|helpers|stabilisers
`m_st|gait|CE|calf|quad gmed|core foot
m_jab|punch|CECE|dA serr|tri+ pecS obl|gmax calf core
m_teep|kick|CCEE|flx|rect quad+ gmax|gmed trva calf
m_kn|kick|CE|flx|sart rect obl calf|gmed gmax trva
m_ck|kick|CE|flx|tfl obl ta|gmed calf trva
m_rk|kick|CCEE|obl gmed|flx tfl rotl|gmax calf trva
k_horse|sq|HH|quad gmax|addM addL gmed|ere core
k_front|sq|HH|quad gmax|addM psoa|gmed core calf
k_swing|swing|CE|psoa ilia|rf|gmed ham core
k_side|abd|CE|gmed gmin|tfl gmax|core ql
k_split|st|SS|add pect|st sm|
k_crane|bal|HH|gmed gmin|ta tp fib psoa|gmax core foot quad
b_slip|evade|CECE|obl|quad gmax|gmed trva calf
b_weave|evade|EHCEHC|quad gmax|obl addM|ere gmed trva
w_shot|sq|ECEC|quad gmax|ham calf|ere core
w_sprl|full|EC|gmax rect|psoa ilia tri pecS quad|ere trva
j_esc|roll|CE|gmax obl|ham quad|trva
u_turn|evade|CE|obl rotl|gmed gmax quad|trva calf
a_shuf|gait|CECE|gmed addL quad|calf gmax|core foot
s_jab|punch|CE|dA serr|tri+ pecS obl|gmax calf
s_crs|punch|CE|dA pecS obl|tri+ serr|gmax calf
s_hok|punch|CE|pecS dA obl|serr bic|gmax calf
s_upc|punch|CCE|dA bic obl|pecC gmax|calf
s_elb|punch|CE|dA pecS obl|serr|gmax calf
s_duck|evade|EC|quad gmax|obl|ere trva
f_wcf|wrf|CE|ffl|pron|
f_wce|wre|CE|fex|brar|
f_wrt|wrt|CE|pron brac|bic brar|ffl fex
f_ham|elf|CE|brar brac|bicL bicS|ffl fex dA
f_hang|hang|HH|ffl|lat trA hand|core
f_str|cf|CE|gasM gasL sol|fdl tp fib|foot core
f_sol|cf|CE|sol|gasM gasL tp fib|foot quad
f_tib|dfl|CE|ta|edl|quad gmax
f_rope|jump|CE|calf|quad fdl|foot core ta
f_hop|jump|CE|calf|quad gmax gmed|foot tp fib core
r_run|gait|CECE|psoa ilia gmax|ham calf quad|core gmed ta
r_a|gait|CE|psoa ilia|calf gmax ta rf|gmed core
g_hol|iso|HH|rect trva|obl psoa ilia|quad dA
g_arc|hg|HH|ere gmax|spin ham mult|trT rhom
g_sup|iso|HH|serr dA|tri pecS core|gmax quad
g_wall|vpush|HH|dA dL tri|trD trA serr|core ffl gmax
h_slide|kf|CE|ham|bfs psoa|quad ta
h_wsit|sq|HH|quad|gmax addM|core calf
h_down|sq|EC|quad gmax|addM sol gmed|core ham foot
h_sq|adh|HH|add|pect trva|rect
h_slid|kf|EC|ham|gmax bfs|core ere
h_sci|nerve|SS||ham gasM gasL|
h_med|nerve|SS||bicS pecS ffl|
h_uln|nerve|SS||triM ffl|
h_rad|nerve|SS||fex brar|
h_fem|nerve|SS||rf psoa|
h_cat|bal|HH|gmed gmin|ta tp fib dA|core quad foot
h_land|jump|EC|quad gmax|calf ham|core gmed foot
h_ext|mob|CE|long|trT trA rhom|trva
h_dog|arch|HH|foot|fdl tp|ta
c_rot|nk|CE|scm spl|levs scal|trD
c_tuck|nk|CE|neck|scal|trT trA
c_iso|nk|HH|scm scal spl|neck levs|trD
c_scap|scap|CE|rhom trT|trA|ere dP
c_pend|mob|HH|||cuff core
c_wsl|vpush|CE|serr trA|dA dL trD|cuff core
c_er|er|CE|infra tmin|dP|trT rhom trva
c_kw|ankle|SS|sol|fdl tp|quad gmed
c_h1|cf|CE|gasM gasL sol|tp fib fdl|gmed foot core
c_star|bal|ECECEC|gmed gmin quad|gmax ta fib tp|core foot ham
c_turn|bal|HH|gmed gmin|ta tp fib scm spl|core foot quad
x_pad|bal|HH|gmed gmin tp fib|ta sol foot|gmax core quad
x_bo1|bal|HH|gmed gmin tp fib|ta sol foot|gmax core quad
x_bo2|sq|EC|quad gmax|ta tp fib sol|gmed ere core
x_wob|bal|CECE|ta tp fib|calf foot|quad gmed core
x_tw|gait|CECE|calf gmed|psoa ilia ta tp fib|core foot
x_tb|gait|CECE|calf gmed|gmax ham tp fib|core foot
x_ov|gait|CCEE|psoa ilia|quad gmed ta|calf core
x_rdl1|hg|EC|ham gmax|gmed ere addM|core tp fib trT ffl
x_air|bal|CE|gmed gmax|ham rotl ere|core foot dL
x_sq1|sq|EC|quad gmax|gmed addM sol|core tp fib ham
x_clk|bal|ECECEC|gmed gmax|quad obl ta tp fib|core foot
x_per|bal|HHHH|gmed obl|tp fib ta|core gmax foot
x_thr|bal|CE|gmed gmin|pecS dA tri ta tp|core foot
x_kbp|bal|CE|gmed obl|dP pecS ffl ta tp|core foot
x_lh|jump|CECE|quad gmax gmed|calf addM|core tp fib foot
x_fh|jump|CEHH|quad gmax|calf gmed ham|core foot
x_qt|jump|CEHH|quad gmax|calf gmed obl|core foot
x_ll|sq|CE|quad gmax|addM addL gmed|core tp fib ham
x_tap|iso|CECE|obl rect|serr dA tri|gmax quad trva
x_bw|scap|HHHH|serr cuff|dA trA trT|tri core
x_kjp|joint|CHEH|quad||core
x_sjp|joint|CHEH|dA|serr trA cuff|core
x_gaz|gaze|CE|scm spl|neck|trD
x_hk|bal|HH|gmax gmed|psoa ilia|core quad
i_bsq|sq|EC|${Q}
i_gob|sq|EC|quad gmax^|addM sol|ere gmed core bic trT
i_fsq|sq|EC|quad|gmax+ addM sol|ere core trT
i_dl|hg|CE|gmax ham ere|quad addM trD|lat ffl core rhom
i_sumo|hg|CE|gmax quad addM|ham ere addL|lat ffl core
i_rdl|hg|EC|ham gmax|ere addM|lat ffl core trT
i_gm|hg|EC|ham ere|gmax addM|core trT
i_hipt|hg|CE|gmax|ham+ addM|core ere quad
i_kbs|hg|CE|gmax ham|ere quad addM|core lat ffl dA
i_cabk|hg|CE|gmax|ham|gmed core ere
i_bext|hg|CE|ere|spin gmax ham|mult rhom
i_row|hpull|CE|lat rhom trT|dP tmaj trA bic+ brar|ere ham core ffl
i_srow|hpull|CE|lat rhom trT|dP tmaj trA bic+ brar|ere ffl
i_lpd|vpull|CE|lat|tmaj bic+ trA rhom dP|ffl core
i_clpd|vpull|CE|lat|bic+ tmaj trA rhom pecS|ffl core
i_pull|vpull|CE|lat|tmaj bic+ trA rhom dP|ffl core
i_chin|vpull|CE|lat bic|tmaj trA rhom pecS|ffl core
i_clean|full|CEHE|gmax quad trD|ham calf ere dL|core ffl dA
i_kbc|full|CE|gmax ham|dA dL bic trD quad|core ffl
i_pp|vpush|ECE|dA dL|quad+ tri+ gmax trD serr|core calf
i_ohp|vpush|CE|dA dL|tri+ trD trA serr supra pecC|core ere gmax cuff
i_sdp|vpush|CE|dA dL|tri+ trD trA serr supra pecC|core cuff
i_bp|hpush|CE|pec|tri+ dA+ serr|cuff lat core
i_ibp|hpush|CE|pecC dA|pecS tri+ serr|cuff core
i_dbp|hpush|CE|pec|dA+ tri serr|cuff bic core
i_idb|hpush|CE|pecC dA|pecS tri serr|cuff bic
i_cg|hpush|CE|tri|pec dA+|cuff core
i_mcp|hpush|CE|pec|tri+ dA+ serr|cuff
i_dip|hpush|EC|pecS tri|dA pecM|lat trA core
i_fly|fly|CE|pec|dA bicS|cuff serr ffl
i_cros|fly|CE|pec|dA serr|core cuff
i_pec|fly|CE|pec|dA serr|cuff
i_skul|elx|EC|tri||dA core ffl
i_pdn|elx|CE|tri||lat core ffl
i_kick|elx|CE|tri|dP|lat ere core
i_lat|raise|CE|dL|supra dA trD serr|cuff core
i_cabl|raise|CE|dL|supra dA trD serr|cuff core
i_fr|raise|CE|dA|pecC dL serr|trA core
i_rev|rear|CE|dP|rhom trT infra|ere ham core
i_face|rear|CE|dP infra tmin|trT rhom dL|core bic
i_shr|shrug|CE|trD|levs|ffl rhom
i_dbc|elf|CE|bic|brar+ ffl|fex dA trT core
i_bbc|elf|CE|bic|brar+ ffl|fex dA trT core
i_cabc|elf|CE|bic|brar+ ffl|fex dA trT core
i_icc|elf|CE|bicL bicS|brac brar|ffl dA
i_pre|elf|CE|bic|brar|ffl fex
i_bulg|sq|EC|quad gmax^|addM ham gmed|core ere calf
i_wlu|sq|EC|quad gmax^|addM ham gmed|core ere calf
i_step|sq|CE|quad gmax|ham addM gmed calf|core ffl
i_lp|sq|CE|quad gmax|addM ham|calf
i_lext|kx|CE|quad||core
i_lcur|kf|CE|ham|bfs gasM gasL|core
i_hab|abd|CE|gmed gmin|tfl gmax|core
i_calf|cf|CE|gasM gasL sol|tp fib fdl|foot core ere
i_scf|cf|CE|sol|gasM gasL tp|foot
i_leg|flex|CE|rect psoa ilia|obl rf|ffl lat trva
i_ccr|flex|CE|rect|obl|trva lat
i_pal|anti|HH|obl trva|rect dA tri|gmed gmax
i_wood|twist|CE|obl|rect serr rotl lat|gmax quad
ck_ng|hpush|EC|pecS tri|dA pecM|serr core
ck_hf|hpush|EC|pecS tri|dA pecM|serr core
ck_kp|hpush|EC|pecS tri|dA pecM|serr core
ck_kd|hpush|EC|tri|pecS dA|serr core
ck_aw|hpull|CE|lat rhom trA|dP bic+|ffl core
ck_an|hpull|CE|lat bic|rhom trA|ffl core
ck_db|hpush|EC|tri|dA pecS|lat trA core
ck_kr|iso|CE|rect psoa|obl ilia|tri lat trA
ck_ls|iso|HH|rect psoa|quad obl|tri lat trA
ck_tk|iso|HH|rect trva|psoa obl|quad
ck_cr|iso|CE|rect|obl|trva
ck_sj|squat|CECE|quad gmax|gasM addM|ham core
ck_bx|vpush|HH|dA tri|serr trA|core
ck_sp|vpull|CE|lat trA|tmaj rhom|ffl core
ck_sh|iso|HH|obl ql|gmed dL|trva serr
ck_fg|iso|HH|dA serr|tri rect|ffl psoa
pk_kn|iso|HH|rect trva|obl+|gmax serr dA
pk_hi|iso|HH|rect trva|obl+ serr|gmax quad dA tri
pk_ll|iso|HH|rect trva|obl lat|gmax quad serr dA
pk_br|iso|CHHE|rect trva|quad obl+|flx+ serr dA
pk_sk|iso|HH|obl ql|gmed|trva dL ere
pk_sh|iso|EC|obl ql|gmed gmin|trva dL gmax ere
pk_sl|iso|CE|obl ql gmed|gmin tfl|trva dL gmax ere
pk_st|twist|CE|obl|ql gmed serr|trva dL rect ere
pk_cx|iso|CECE|obl rect|psoa ilia serr|trva dA tri quad
pk_ak|iso|CECE|rect obl|serr dA|trva ham tri gmed
pk_ks|iso|CECE|obl rect|psoa ilia tfl|trva serr dA quad
pk_cm|iso|CCEE|rect obl tri|pecS dA serr|trva gmax quad
pk_rc|iso|CECE|rect obl|dA serr|trva gmax tri trA
pk_lu|iso|CECE|rect gmax|obl ham|trva serr quad
pk_jk|iso|CE|rect trva|gmed addL addM|obl serr dA
pk_hd|iso|CECE|obl|rect ql|trva serr dA
pk_sw|iso|CE|rect trva|obl lat serr|dA gmax quad
pk_dp|iso|CE|rect trva|serr dA trA|obl ham gasM
pk_bl|iso|CECE|rect obl gmax|dA ham serr|trva ere quad
i_abw|iso|EC|rect|obl lat serr|tri gmax trva`.split('\n').forEach(l=>{const[k,f,h,a,b,c]=l.split('|');X[k]=[f,h,a,b,c,0,0]});
X.tandem=['bal','HH','ta tp fib','calf gmed foot','core quad',0,'onel'];X.onel[0]='bal';
// one side works: 1 is the figure's left
Object.assign(SD,{m_teep:[-1,.3],m_kn:[-1,.3],m_ck:[1,.3],m_rk:[-1,.3],k_swing:[-1,.15],k_side:[-1,.2],k_crane:[-1,.25],c_h1:[-1,.1],f_hop:[-1,.1],c_er:[-1,.1],c_star:[-1,.25],c_turn:[-1,.25],h_cat:[-1,.25],h_down:[-1,.4],x_pad:[-1,.2],x_bo1:[-1,.2],x_rdl1:[-1,.15],x_air:[-1,.2],x_sq1:[-1,.15],x_clk:[-1,.2],x_per:[-1,.3],x_thr:[-1,.3],x_kbp:[-1,.3],x_lh:[-1,.4],x_fh:[-1,.25],x_ll:[-1,.4],x_kjp:[-1,.1],x_sjp:[-1,.1],x_bw:[-1,.15],h_slide:[-1,.1],i_bulg:[1,.3],i_wlu:[1,.4],i_step:[1,.35],i_cabk:[-1,.1],i_cabl:[-1,.1],i_pre:[-1,.05],i_kbc:[-1,.4],s_jab:[1,.2],s_crs:[-1,.2],s_hok:[1,.2],s_upc:[-1,.2],s_elb:[-1,.2]});
// ---------- the same exercise listed in two sections: shown once, and still used by both ----------
const DU='p.bridge c.bridge|i.dro p.row|i.flp p.fpress m.fpress|i.dbc p.curl|i.ovh p.tri|i.gsq p.gob m.squat|m.rdl p.rdl|i.pov p.pov m.pover|m.w p.w c.wup|p.pike m.pike|m.wall c.wall|p.thor c.thor|f.shx c.shx|f.neck c.lat|f.fly c.fly|p.hip c.hipf|p.calfs c.calf|p.hop c.hop|p.strc c.step|p.land c.land|p.one c.h1|m.hinge c.hinge|m.sitst c.sit|m.bkick c.kick|m.brow c.row|m.onel c.onel|m.tandem c.tan|i.far p.carry|p.ham i.ham c.hand|i.thr m.thr|i.rd1 c.prd|p.wcf c.wrF|p.wce c.wrE|p.rot c.pron|m.reach p.squat|m.march c.march|p.side c.side|m.rplank p.plre|m.side p.plsd|c.ptp p.pltp|c.grip m.towel'.split('|').map(s=>s.split(' ')),by=P90LI.by,ALT={};
for(const[a,...r]of DU){const o=by(a);if(!o)continue;o.sps=[o.sp];o.also=[];for(const b of r){const q=by(b);if(!q)continue;q.dup=a;o.also.push(b);if(!o.sps.includes(q.sp))o.sps.push(q.sp);ALT[b]=a}}
for(const[t,l]of Object.entries({kick:'p.stance p.jab p.teep p.knee p.check p.round p.slip p.weave p.rope',mt:'p.jab p.rope p.slip p.sol',box:'p.stance p.shuf i.fac',kar:'p.jab p.teep p.round p.crane',tkd:'p.round p.teep m.onel',run:'p.strc p.one p.sol p.tib p.hop p.bridge i.stp c.psq m.stepj',ten:'p.wce p.rot c.er c.plh p.lunge i.woo',gymn:'p.hang i.pul i.chi i.dip i.hlr c.ptp p.pike',cross:'p.rope i.thr i.kbs i.cle i.far i.pul',wre:'i.pul i.far p.fing c.iso',jud:'i.far c.psq',bjj:'p.bridge p.hang p.sprawl',kf:'p.horse c.par'}))for(const k of l.split(' ')){const o=by(k);o.sps??=[o.sp];if(!o.sps.includes(t))o.sps.push(t)}
for(const k of['i.cle','i.pup','i.kbs','i.kbc'])by(k).q='pow';
// ---------- corrected names and levels ----------
const NM={'i.lex':'تمديد الركبة على الجهاز','i.dl':'الرفعة الميتة بالبار (ديدلفت)','i.sum':'الرفعة الميتة سومو','i.fra':'رفع أمامي بالدمبل','i.lat':'رفع جانبي بالدمبل','i.cla':'رفع جانبي بالكيبل','i.rev':'رفع خلفي منحنياً','m.pover':'بول أوفر على الأرض','p.pov':'بول أوفر','i.stp':'صعود على صندوق بالدمبل','p.bug':'الحشرة الميتة','c.tuck':'سحب الذقن للداخل','c.er':'الدوران الخارجي بالإلاستيك','p.twist':'عصر المنشفة','c.grip':'عصر المنشفة ثباتاً','c.side':'رفع الرجل جانباً واقفاً'},LF={'p.plhi':0,'p.plhd':1,'m.close':1,'m.pike':1,'p.pike':1,'m.rplank':1,'m.walkout':1,'m.split':0,'m.side':0,'i.lpd':0,'p.arch':0,'p.horse':0,'c.slid':1,'c.down':1,'c.land':1,'p.weave':1,'p.sup':1,'p.lunge':1,'p.jack':1,'m.thr':1,'m.bthr':1,'c.hop':2,'i.row':1};
for(const o of L){if(NM[o.id]){o.n=NM[o.id];if(XF[o.id])XF[o.id].n=o.n;if(XF['x.'+o.id])XF['x.'+o.id].n=o.n;if(P90E.E['x.'+o.id])P90E.E['x.'+o.id].n=o.n}if(LF[o.id]!=null)o.lv=LF[o.id]}
if(P90IR)for(const k in P90IR.E){const n=NM['i.'+k];if(n)P90IR.E[k].n=n}
// ---------- scientific names ----------
const EN={};`p.stance|Fighting stance bounce
p.rope|Rope skipping
p.hop|Single-leg pogo hop
p.strc|Standing calf raise on a step
p.one|Single-leg calf raise
p.sol|Bent-knee (soleus) calf raise
p.tib|Tibialis anterior raise
p.ham|Hammer curl
p.wcf|Seated wrist flexion (wrist curl)
p.wce|Seated wrist extension (reverse wrist curl)
p.rot|Forearm pronation and supination
p.twist|Towel wringing
p.hang|Dead hang
p.fing|Fingertip or knuckle wall push-up
p.jab|Straight punches (jab and cross)
p.teep|Front push kick (teep)
p.knee|Knee strike
p.check|Kick check
p.round|Slow roundhouse kick
p.slip|Slip (boxing head movement)
p.weave|Bob and weave
p.shot|Level change and penetration step
p.sprawl|Sprawl
p.esc|Hip escape (shrimp)
p.entry|Judo turn-in entry (uchi-komi)
p.shuf|Lateral shuffle
p.sprnt|Sprint in place
p.horse|Horse stance isometric squat
p.front|Front stance (zenkutsu-dachi)
p.swing|Dynamic straight-leg swing
p.side|Standing hip abduction (side kick lift)
p.split|Seated straddle stretch
p.crane|Crane stance (single-leg)
p.land|Drop landing / jump and stick
p.hip|Half-kneeling hip flexor stretch
p.thor|Thoracic rotation
p.calfs|Standing gastrocnemius stretch
p.hollow|Hollow body hold
p.arch|Arch hold (prone extension)
p.sup|Scapular protraction support hold
p.hs|Wall-supported handstand
p.press|One-arm dumbbell overhead press
p.pike|Pike push-up
p.push|Push-up
p.lunge|Reverse lunge
p.climb|Mountain climber
p.jack|Jumping jack
p.bridge|Glute bridge
p.plank|Forearm plank
p.catch|Single-leg ball catch
p.dual|Single-leg stance with a counting task
p.star|Star excursion (Y) reach
p.turn|Single-leg stance with head turns
p.fast|Fast-up, slow-down squat
p.askip|A-skip knee drive
p.bug|Dead bug
p.cueb|Reactive slip to a cue
p.cued|Reactive change of direction
c.rot|Cervical rotation
c.tuck|Chin tuck (cranio-cervical flexion)
c.iso|Isometric neck resistance
c.scap|Scapular retraction
c.pend|Codman pendulum
c.wsl|Wall slide
c.er|Band shoulder external rotation
c.walk|Easy walking
c.abd|Side-lying hip abduction
c.kw|Knee-to-wall ankle mobilisation
c.sol|Soleus stretch
c.heel|Supported double-leg heel raise
c.eyes|Single-leg stance, eyes closed
c.ext|Seated thoracic extension
c.grip|Isometric towel pull-apart
c.slid|Hamstring slide-out from a bridge
c.sqz|Isometric hip adduction squeeze
c.lun|Supported short lunge
c.toe|Short foot exercise
c.slide|Heel slide
c.qset|Quadriceps setting
c.slr|Straight leg raise
c.wsit|Wall sit
c.down|Eccentric step-down
c.sci|Sciatic nerve slider
c.fem|Femoral nerve slider
c.med|Median nerve slider
c.uln|Ulnar nerve slider
c.rad|Radial nerve slider
c.ptw|Tandem walking
c.pbk|Backward tandem walking
c.phk|Narrow half-kneeling hold
c.pov|Low hurdle step-over
c.pkj|Knee joint position sense
c.psj|Shoulder joint position sense
c.pnk|Cervical joint position sense
c.pgz|Gaze stabilisation (VOR x1)
c.pbd|Bird dog, eyes closed
c.pwb|Wobble board circles
c.ppd|Single-leg stance on foam
c.psq|Single-leg mini squat
c.pck|Single-leg clock reach
c.ppr|Band perturbation in single-leg stance
c.pll|Lateral lunge to balance
c.pth|Single-leg ball toss
c.pbw|Wall ball scapular writing
c.ptp|Plank shoulder tap
c.pb2|BOSU squat
c.pb1|BOSU single-leg stance
c.ppe|Foam stance, eyes closed
c.par|Airplane (single-leg hip rotation)
c.plh|Lateral hop and stick
c.pfh|Forward hop and stick
c.pqt|Quarter-turn jump and stick
c.pkb|Single-leg kettlebell pass
c.pde|Dual-task single-leg stance
c.phe|Single-leg heel raise, eyes closed
f.neck|Neck lateral flexion stretch
f.shx|Cross-body shoulder stretch
f.fold|Seated forward fold
f.lng|Low lunge stretch
f.quad|Standing quadriceps stretch
f.ham|Supine hamstring stretch
f.fly|Butterfly (adductor) stretch
f.knee|Single knee to chest
f.child|Child's pose
f.trix|Overhead triceps stretch
f.sideb|Standing side bend
f.hsit|Seated hamstring stretch
f.chest|Doorway chest stretch
i.bsq|Barbell back squat
i.fsq|Barbell front squat
i.gsq|Goblet squat
i.lpr|Leg press
i.lex|Leg extension
i.wlu|Dumbbell walking lunge
i.bul|Bulgarian split squat
i.stp|Dumbbell step-up
i.wls|Dumbbell split squat
i.dl|Conventional deadlift
i.sum|Sumo deadlift
i.rdl|Barbell Romanian deadlift
i.gm|Barbell good morning
i.lcu|Seated leg curl
i.rd1|Single-leg Romanian deadlift
i.hip|Barbell hip thrust
i.ckb|Cable hip extension (kickback)
i.hab|Machine hip abduction
i.kbs|Kettlebell swing
i.cal|Standing barbell calf raise
i.cas|Seated calf raise
i.bpr|Barbell bench press
i.ibp|Incline barbell bench press
i.dbp|Dumbbell bench press
i.idb|Incline dumbbell press
i.fly|Dumbbell fly
i.cro|Cable crossover
i.pec|Pec deck fly
i.mcp|Machine chest press
i.dip|Parallel bar dip
i.flp|Dumbbell floor press
i.row|Bent-over barbell row
i.dro|One-arm dumbbell row
i.sro|Seated cable row
i.lpd|Wide-grip lat pulldown
i.cpd|Close-grip lat pulldown
i.pul|Pull-up
i.chi|Chin-up
i.pov|Dumbbell pullover
i.shr|Dumbbell shrug
i.bex|Back extension (45 degree)
i.ohp|Standing overhead press
i.pup|Push press
i.sdp|Seated dumbbell shoulder press
i.lat|Dumbbell lateral raise
i.cla|Cable lateral raise
i.fra|Dumbbell front raise
i.rev|Bent-over reverse fly
i.fac|Cable face pull
i.bbc|Barbell curl
i.dbc|Dumbbell curl
i.icc|Incline dumbbell curl
i.pre|Concentration curl
i.cbc|Cable curl
i.pdn|Cable triceps pushdown
i.sku|Lying triceps extension
i.cgb|Close-grip bench press
i.ovh|Overhead dumbbell triceps extension
i.kic|Triceps kickback
i.pal|Pallof press
i.woo|Cable wood chop
i.ccr|Kneeling cable crunch
i.hlr|Hanging leg raise
i.abw|Ab wheel rollout
i.far|Farmer's carry
i.cle|Power clean
i.kbc|Kettlebell clean
p.cneg|Slow negative push-up
p.chlf|Half-rep push-up
p.ckpu|Knee push-up
p.ckdm|Knee diamond push-up
p.caur|Wide Australian pull-up
p.caun|Close underhand Australian pull-up
p.cdpb|Bench dip
p.cspt|Parallel bar knee raise
p.ctck|Tuck hollow hold
p.ccrn|Crunch
p.cspj|Split jump
p.cbxp|Box pike hold
p.cscp|Scapular pull-up
p.chsp|High side plank
p.cchn|Negative chin-up
p.cpul|Pull-up
p.cdip|Parallel bar dip
p.clst|L-sit
p.cfrg|Frog stand
p.plkn|Knee plank
p.plhi|High plank
p.plbr|Bear plank hold
p.plre|Reverse plank
p.pllg|Long-lever plank
p.plsk|Side plank on knees
p.plsd|Side plank
p.plsh|Side plank hip dip
p.plst|Side plank thread-through
p.plsl|Side plank with leg raise
p.pltp|Plank shoulder tap
p.plcx|Cross-body mountain climber
p.plak|Plank to opposite ankle touch
p.plks|Forearm plank knee to elbow (spider plank)
p.plcm|Plank up-down (commando plank)
p.plrc|Plank arm reach
p.pllu|Plank leg lift
p.plhd|Plank hip twist
p.pljk|Plank jack
p.pldp|Dolphin plank
p.plsw|Body saw plank
p.plbl|Two-point plank (arm and leg)
i.thr|Dumbbell thruster`.split('\n').forEach(l=>{const i=l.indexOf('|');EN[l.slice(0,i)]=l.slice(i+1)});
for(const o of L){const c=o.dup||o.id;o.en=EN[o.id]||EN[c]||(o.src==='main'||c.startsWith('m.')?P90E.M[c.slice(2)]?.[0]:'')||''}
// ---------- easier to harder, inside one movement ----------
const CH=`m.sitst m.reach m.bsquat i.gsq i.bsq i.fsq
c.wsit p.horse i.lpr
m.split i.wls p.lunge i.wlu i.bul
c.lun m.split p.front i.stp
c.down c.psq i.stp
c.qset c.slr i.lex
m.hinge m.brdl m.rdl i.rdl i.gm
m.rdl i.rd1 c.par
i.kbs i.dl i.sum
p.bridge c.slid i.hip
m.bkick i.ckb i.hip
c.slide i.lcu c.slid
c.sqz i.hab m.bwalk
c.abd m.bwalk p.side
c.heel m.calf p.strc p.one p.hop
p.sol i.cas i.cal
p.tib p.rope
c.toe p.tib
m.wall p.ckpu p.cneg p.push i.flp i.dbp i.bpr i.ibp
m.bpress i.mcp i.dbp i.idb
i.pec i.cro i.fly
p.ckdm p.push m.close i.cgb i.dip
m.bohp p.press i.sdp i.ohp i.pup
c.wsl i.fra i.sdp
p.sup p.cbxp p.pike p.hs
i.lat i.cla
i.shr i.far
c.scap m.w i.fac i.rev
c.grip m.bapart i.fac
c.er i.fac
m.brow i.sro i.dro i.row
i.lpd i.cpd i.chi i.pul
p.hang p.cscp p.cchn i.chi
p.caun p.caur m.brow
p.cdpb p.cdip
p.cspt i.hlr p.clst
p.ccrn p.ctck p.hollow
p.lunge p.cspj
m.rplank i.pov
p.arch i.bex i.gm
m.btri i.pdn i.ovh i.sku
i.pdn i.kic
m.bcurl i.dbc i.bbc i.icc
i.cbc i.pre
i.dbc p.ham
p.wcf p.twist p.fing
p.wce p.rot
p.plkn p.plhi p.plank p.hollow p.pllg p.plsw i.abw
p.bug m.bird p.plbr
p.plsk m.side p.plsh p.plst p.plsl
p.plrc c.ptp p.plcm p.plbl
p.pllu p.pldp
p.plhd p.plks p.plcx p.plak
i.pal i.woo
i.ccr i.hlr
m.march i.far
m.bthr i.thr i.kbc i.cle
c.walk m.walk m.stepj p.jack p.rope
p.askip p.sprnt
m.walkout p.climb p.pljk p.sprawl
p.land c.pfh c.plh c.pqt
p.fast p.land
m.tandem c.ptw c.pbk
m.onel p.crane c.ppd c.pb1 c.ppe
m.onel p.turn c.eyes c.phe
c.heel p.one c.phe
p.dual c.pde
p.star c.pck c.par
c.pwb c.pb2
c.phk c.pll
c.pov c.ptw
p.catch c.pth c.pkb
c.ppr c.pkb
c.pbd c.ptp
c.pbw c.ptp
c.pkj c.psq
c.psj c.pbw
c.pnk c.pgz p.turn
p.stance p.slip p.weave
p.slip p.cueb
p.shuf p.cued
p.stance p.jab
p.knee p.teep p.round
p.check p.teep
p.shot p.sprawl
p.esc p.entry
p.swing p.round
f.fly p.split
f.hsit f.fold
f.ham f.hsit
p.hip f.lng
f.quad f.lng
f.knee f.child
c.tuck c.iso
c.rot c.iso
f.neck c.iso
m.cat p.thor
c.ext p.thor
c.pend c.wsl
p.calfs c.kw
c.sol c.kw
f.shx f.trix
f.sideb f.child
f.chest c.wsl
c.sci f.ham
c.med f.chest
c.uln p.wcf
c.rad p.wce
c.fem f.quad`.split('\n').map(l=>l.split(' ')),EZ={},HD={};for(const c of CH)c.forEach((k,i)=>{if(i&&!EZ[k])EZ[k]=c[i-1];if(i<c.length-1&&!HD[k])HD[k]=c[i+1]});
const real=id=>ALT[id]||id;
// ---------- starting position ----------
const SP={};`استلقِ على ظهرك، الركبتان مثنيتان والقدمان على الأرض.|bridge h_sq bug lie tilt knee crun cr2 h_slid j_esc
استلقِ على ظهرك والرجلان ممدودتان.|slr qset saq g_hol h_slide ham aham
استلقِ على ظهرك على الأرض، الركبتان مثنيتان والوزن فوق صدرك.|fpress pover
استلقِ على بطنك والوجه للأسفل.|w g_arc
استند على يديك وركبتيك، والظهر مستقيم.|bird bdog cat thor pk_br
استلقِ على جنبك والرأس مسنود.|abd
كفّاك على الأرض تحت كتفيك، والجسم خط واحد من الرأس إلى الكعب.|ck_ng ck_hf push pu2 close climber mc2 g_sup x_tap w_sprl walkout pk_hi pk_cx pk_ak pk_rc pk_jk pk_bl
استند على ساعديك وأصابع قدميك، والجسم خط واحد.|plank pk_ll pk_ks pk_cm pk_lu pk_hd pk_sw pk_dp
استند على ساعديك وركبتيك، والقدمان مرفوعتان.|pk_kn
كفّاك على الأرض وركبتاك على منشفة، والقدمان مرفوعتان.|ck_kp ck_kd
أمسك العارضة المنخفضة وأنت تحتها، وركبتاك مثنيتان وقدماك على الأرض.|ck_aw ck_an
يداك على حافة المقعد خلفك، ورجلاك أمامك.|ck_db
استلقِ على ظهرك واثنِ ركبتيك.|ck_tk ck_cr
قف بقدم أمام وقدم خلف.|ck_sj
كفّاك على الأرض وقدماك على المقعد خلفك.|ck_bx
استند على كف واحدة وجانب القدم، والجسم خط واحد.|ck_sh
انزل قرفصاء وضع كفيك على الأرض بعرض الكتفين.|ck_fg
استند على ساعد واحد وركبتيك المثنيتين، والورك مرفوع.|pk_sk
استند على ساعد واحد وجانب القدم، والجسم خط واحد.|side pk_sh pk_sl pk_st
يداك على الأرض وحوضك عالٍ كحرف V مقلوب.|pike
يداك على الأرض، وقدماك على الحائط، وظهرك مستقيم.|g_wall
يداك على الأرض خلفك والجسم مرفوع ووجهك للأعلى.|rplank
قف وواجه الحائط، والكفان عليه بمستوى صدرك.|wall c_wsl x_bw calfw sol c_kw
ظهرك على الحائط والقدمان أمامك بنصف متر.|h_wsit f_tib
اجلس على كرسي ثابت، والقدمان على الأرض والظهر مستقيم.|sitst h_ext x_kjp c_tuck c_rot c_iso c_scap c_er neck f_wcf f_wce f_wrt h_med h_uln h_rad h_sci h_dog x_sjp x_gaz curl tri laq
اجلس على الأرض والظهر مستقيم.|brow fly k_split fold hsit
اجلس على كعبيك واخفض صدرك نحو الأرض.|child
اركع على ركبة واحدة، والقدم الأخرى أمامك.|hip lng x_hk h_fem
استلقِ على المقعد، القدمان على الأرض، ولوحا الكتف للخلف وللأسفل.|i_bp i_cg i_dbp i_fly i_skul
اجلس على المقعد المائل، والقدمان ثابتتان وظهرك ملتصق.|i_ibp i_idb i_icc
اجلس على المقعد وظهرك ملتصق بالمسند.|i_sdp i_lext i_lcur i_hab i_pec i_mcp
اجلس على المقعد، والجذع منتصب.|i_lpd i_clpd i_pre i_scf
اجلس أمام الكيبل، والقدمان على السند والركبتان مثنيتان قليلاً.|i_srow
اجلس على جهاز الدفع، وظهرك ملتصق والقدمان بعرض الكتف على اللوح.|i_lp
البار على أعلى ظهرك، والقدمان بعرض الكتف، والجذع مشدود.|i_bsq i_gm i_calf
البار على مقدمة كتفيك، والكوعان عاليان.|i_fsq i_ohp i_pp
قف والبار فوق وسط القدم، وأمسكه خارج ركبتيك وظهرك مستقيم.|i_dl i_clean
قدماك أوسع من كتفيك وأصابعهما للخارج، ويداك بين ركبتيك على البار.|i_sumo
قف وأمسك الوزن أمام فخذيك، والركبتان مثنيتان قليلاً.|i_rdl rdl brdl hinge
قف وانحنِ من الورك، والظهر مستقيم والوزن معلّق تحت كتفيك.|i_row row i_rev i_kick
أعلى ظهرك على المقعد، والبار فوق حوضك، والقدمان تحت ركبتيك.|i_hipt
قف والوزن أمامك، والقدمان بعرض الكتف.|i_kbs i_kbc c_pend
قف وأمسك الوزن ملتصقاً بصدرك.|i_gob squat bsquat
قف والدمبل على كتفيك.|press bohp thr bthr
قف والوزنان بجانبك، والكتفان للأسفل.|i_lat i_fr i_shr i_dbc i_bbc f_ham bcurl march i_wlu
قدمك الخلفية على المقعد، والأمامية بعيدة عنه بخطوة.|i_bulg
قف أمام الصندوق وقدم واحدة كاملة فوقه.|i_step h_down
قف خطوة أمامية وقدمك الخلفية على أصابعها.|split lunge k_front
قف أمام الكيبل، وابتعد خطوة حتى يشد.|i_pdn i_face i_cros i_cabc i_cabl i_cabk i_pal i_wood
اركع أمام الكيبل واليدان بجانب رأسك.|i_ccr
أمسك العارضة وتعلّق وكتفاك للأسفل قليلاً.|i_pull i_chin i_leg f_hang ck_sp
ارفع نفسك على العارضتين وذراعاك مفرودتان.|i_dip dip ck_kr ck_ls
حوضك على المسند والكاحلان مثبتان.|i_bext
اركع وأمسك العجلة تحت كتفيك، والبطن مشدود.|i_abw
قف على رجل واحدة بجانب شيء تستند إليه عند الحاجة.|onel h_cat c_turn c_star k_crane x_pad x_bo1 x_rdl1 x_air x_sq1 x_clk x_per x_thr x_kbp c_h1 quad k_side k_swing
قف قرب حائط أو كرسي للسند.|calf heel f_str f_sol tandem x_bo2 x_wob x_tw x_tb x_ov
قف وقفة قتال: قدم أمام قدم، والركبتان مثنيتان قليلاً، واليدان أمام وجهك.|m_st m_jab m_teep m_kn m_ck m_rk b_slip b_weave w_shot u_turn s_jab s_crs s_hok s_upc s_elb s_duck
قف والقدمان متباعدتان، وانزل كأنك تجلس على حصان.|k_horse
قف والقدمان بعرض الورك، والركبتان مرتخيتان.|a_shuf r_run r_a f_rope f_hop h_land x_lh x_fh x_qt x_ll reach sq2 walk hknee stepj jack bwalk bkick chest shx trix sideb pir hams dkn btri bpress towel bapart prop`.split('\n').forEach(l=>{const[t,k]=l.split('|');for(const q of k.split(' '))SP[q]=t});
// ---------- breathing, tempo and warnings by family ----------
const BR={lift:'أخرج الهواء في الجزء الصعب، وخذه في الرجوع.',big:'خذ نفساً وثبّت بطنك قبل النزول، وأخرجه بعد أصعب نقطة. إذا كان ضغطك مرتفعاً فلا تحبس نفسك.',hold:'تنفس بانتظام ولا تحبس نفسك.',st:'تنفس ببطء، وأطل الزفير لتزيد الإطالة بلطف.',jump:'خذ نفساً قبل القفز، وأخرجه عند الهبوط.',hit:'زفير قصير حاد مع كل ضربة.',gait:'تنفس بإيقاع ثابت من الأنف والفم.'};
const WR={hpush:'ألم حاد أمام الكتف أو في الرسغ.',vpush:'ألم الكتف عند رفع الذراع، أو ألم الرقبة.',elx:'ألم حاد في الكوع.',hpull:'ألم أسفل الظهر عند الانحناء، فاستعمل نسخة جالسة أو مسنودة.',vpull:'خلع سابق أو ألم في الكتف عند التعلق.',rear:'ألم حاد خلف الكتف.',elf:'ألم حاد في الكوع أو الرسغ.',sq:'ألم حاد أو تورم في الركبة. قلّل العمق أو اختر النسخة الأسهل.',hg:'ألم ظهر حاد أو ينزل في الرجل.',cf:'ألم حاد في وتر الكعب أو تمزق حديث.',iso:'ألم ظهر يزيد أثناء الثبات.',flex:'هشاشة عظام متقدمة أو ألم في القرص يزيد مع الثني.',limb:'ألم ظهر يزيد مع الحركة.',abd:'ألم حاد في جانب الورك عند النوم عليه.',kx:'ألم حاد خلف الرضفة، فتحرّك في مدى قصير.',full:'قلب أو ضغط غير مستقر، أو مبتدئ بلا مدرب مع البار.',gait:'إصابة حديثة في الكاحل أو الركبة.',st:'تمزق عضلي حديث. الشد خفيف بلا ألم.',mob:'ألم حاد أو تنميل يزيد مع الحركة.',fly:'ألم أمام الكتف عند الفتح الواسع.',raise:'ألم أو احتكاك عند رفع الذراع، فقلل المدى.',shrug:'ألم رقبة حاد أو تنميل في الذراع.',scap:'ألم حاد في الكتف.',er:'ألم حاد في الكتف أو جراحة حديثة.',kf:'تمزق حديث خلف الفخذ.',adh:'ألم حاد في أعلى الفخذ من الداخل.',twist:'ألم ظهر حاد مع الدوران.',anti:'ألم ظهر حاد.',dfl:'ألم حاد في عظم الساق.',wrf:'ألم حاد في الرسغ أو الكوع.',wre:'ألم حاد في الكوع من الخارج.',wrt:'ألم حاد في الرسغ أو الكوع.',hang:'خلع سابق في الكتف.',jump:'ألم مفصل، حمل، هشاشة عظام، أو وزن زائد بلا تدرج.',punch:'ألم الكتف أو الكوع مع الفرد السريع.',kick:'ألم الورك أو ضعف التوازن. استند إلى حائط.',swing:'تمزق حديث خلف الفخذ.',evade:'دوخة أو ألم ركبة.',roll:'ألم ظهر حاد أو حمل متقدم.',bal:'دوخة أو سقوط متكرر. ابقَ بجانب سند.',joint:'مفصل متورم أو جراحة حديثة بلا إذن.',nk:'دوخة أو تنميل أو إصابة رقبة حديثة.',gaze:'دوخة شديدة أو إصابة رأس حديثة.',ankle:'التواء حديث متورم.',arch:'ألم حاد في باطن القدم.',nerve:'إذا زاد التنميل أو الألم فتوقف.'};
const WO={'i.dip':'ألم أمام الكتف أو ألم عظم القص.','p.hs':'ضغط مرتفع، مشكلات عين أو رقبة، أو دوخة.','p.pike':'ضغط مرتفع أو ألم كتف.','f.fold':'ألم في القرص يزيد مع الانحناء، أو هشاشة عظام.','f.child':'ألم ركبة مع الثني الكامل.','i.sku':'ألم حاد في الكوع. استعمل مراقباً أو وزناً خفيفاً.','i.bpr':'ألم الكتف. لا تتمرن بوزن ثقيل بلا مراقب أو حواجز أمان.','i.gm':'أي ألم أسفل الظهر. وزن خفيف جداً في البداية.','i.cle':'بلا تعليم مباشر من مدرب، أو ألم رسغ أو ظهر.','p.arch':'ضيق القناة الشوكية أو ألم يزيد مع تقويس الظهر.','i.bex':'ألم يزيد مع تقويس الظهر.','c.iso':'إصابة رقبة حديثة أو تنميل في الذراع.','p.fing':'ألم مفاصل الأصابع. لا تضرب شيئاً صلباً.'};
// joint actions that differ from the rest of the family
const JO={};for(const[k,...j]of[['ck_sj','الورك والركبة: مدّ سريع عند القفز، وثني عند الهبوط','الكاحل: دفع وامتصاص','الجذع: منتصب وثابت'],['i_dl i_sumo i_kbs i_clean i_kbc','الورك: مدّ عند الرفع، وثني عند النزول','الركبة: مدّ عند الرفع، وثني عند النزول','العمود الفقري: ثابت مستقيم'],['i_hipt bridge h_slid','الورك: مدّ عند الرفع، وثني عند النزول','الركبة: مثنية والقدم على الأرض','العمود الفقري: ثابت مستقيم'],['i_bext g_arc','الورك: مدّ عند الرفع، وثني عند النزول','العمود الفقري: يستقيم مع الجسم بلا مبالغة','الركبة: ممدودة وثابتة'],['i_cabk bkick','الورك: مدّ للخلف ثم رجوع','الركبة: ثابتة','الحوض والظهر: ثابتان'],['h_wsit k_horse k_front','الورك والركبة: ثني ثابت بلا حركة','الجذع: منتصب وثابت'],['g_wall','الكتف: مرفوع بالكامل وثابت','الكوع: ممدود وثابت','الجذع: مستقيم وثابت'],['i_leg','الورك: ثني عند رفع الرجلين، ومدّ عند النزول','الحوض: يلتف للأعلى في آخر الحركة','الكتف: ثابت والجسم معلّق'],['i_ccr','العمود الفقري: ثني عند النزول، ومدّ عند الرجوع','الورك: ثابت'],['i_abw','الكتف: ترتفع الذراعان للأمام ثم ترجعان','الجذع: ثابت يقاوم هبوط الظهر'],['i_lp','الركبة: مدّ عند الدفع، وثني عند الرجوع','الورك: مدّ عند الدفع، وثني عند الرجوع','الظهر: ثابت على المسند'],['m_st','الكاحل: دفع خفيف متكرر','الركبة: انثناء خفيف ثابت','الجذع: ثابت'],['a_shuf','الورك: إبعاد وتقريب متكرر','الركبة: انثناء ثابت تقريباً','الكاحل: دفع وامتصاص'],['stepj','الورك: إبعاد الرجل وتقريبها','الكتف: رفع الذراعين وخفضهما'],['x_tw x_tb','الورك: خطوة قصيرة على خط','الكاحل: تثبيت من الجهتين'],['w_sprl','الورك: مدّ سريع للخلف، ثم ثني للرجوع','الكتف والكوع: إسناد الجسم على اليدين'],['i_clean','الورك والركبة والكاحل: مدّ سريع عند السحب','الكوع: يدور تحت البار للاستقبال','العمود الفقري: ثابت مستقيم'],['i_pp','الركبة والورك: ثني قصير ثم مدّ سريع','الكتف: رفع الذراع','الكوع: مدّ'],['c_wsl','الكتف: رفع الذراع ثم خفضها','لوح الكتف: تدوير للأعلى','الكوع: يمتد مع الرفع']])for(const q of k.split(' '))JO[q]=j;
const BIG=/^i_(bsq|fsq|dl|sumo|rdl|gm|row|clean|pp|ohp|bp|cg|ibp|hipt)$/;
function facts(o0){const o=typeof o0==='string'?by(o0):o0;if(!o)return null;const id=real(o.id),x=X[o.p],f=x&&F[x[0]],fam=x?.[0]||'',ph=x?x[1]:'H',st=fam==='st'||fam==='ankle'||ph==='SS',hold=!st&&/^H+$/.test(ph),pow=o.q==='pow'||fam==='jump'||/kbs|clean|_pp|kbc/.test(o.p);
 const names=r=>x?SCI.list(o.p,r).map(i=>M[i]?i:null).filter(Boolean):[];
 const br=st?BR.st:hold||/^(bal|joint|nerve|nk|gaze|arch|mob|adh|hang)$/.test(fam)?BR.hold:fam==='jump'?BR.jump:/^(punch|kick)$/.test(fam)?BR.hit:/^(gait|evade|swing)$/.test(fam)?BR.gait:BIG.test(o.p)?BR.big:BR.lift;
 const e=XF[o.id]||XF['x.'+o.id]||{},T=Array.isArray(e.t)&&typeof e.t[1]==='number'&&e.t.length>3?e.t:null,lift=!st&&!hold&&f&&!/^(bal|joint|nerve|nk|gaze|arch|mob|gait|evade|punch|kick|swing|jump|hang)$/.test(fam);
 const tp=st?'ثبات 30 ثانية لكل جهة':hold?(e.o?`ثبات ${e.o} ثانية`:'ثبات 20 إلى 45 ثانية'):pow?'ادفع بأسرع ما تستطيع، وارجع بتحكم':T&&lift?`${f.w}: ${T[1]} ث. ${f.r}: ${T[3]} ث`:lift?`${f.w}: ثانية إلى ثانيتين. ${f.r}: ثانيتان إلى ثلاث`:/^(punch|evade|gait)$/.test(fam)?'سريع ونظيف، وبطيء عند التعلم':'بطيء وبتحكم';
 const steps=[SP[o.p]||'خذ وضعية المجسم.',o.h,st?'اثبت بلا ارتداد، ثم ارجع ببطء.':hold?'اثبت وتنفس، وأوقف المجموعة عندما تتغير وضعيتك.':lift?`${f.r} ببطء، ثم أعد.`:'ارجع إلى البداية بهدوء، ثم أعد.'].filter(Boolean);
 return{id,en:o.en,st,p:names('p'),s:names('s'),b:names('b'),j:JO[o.p]||f?.j||[],goal:f?.o||'',steps,br,tp,wr:WO[id]||WR[fam]||'',ez:EZ[id]&&by(EZ[id]),hd:HD[id]&&by(HD[id]),fam}}
// every library item answers with its own movement, in colour
for(const o of L){if(X[o.p]){X['x.'+o.id]=X[o.p];if(SD[o.p])SD['x.'+o.id]=SD[o.p]}}
const regs=o=>o.rg??=[...new Set(['p','s'].flatMap(r=>X[o.p]?SCI.list(o.p,r):[]).map(i=>M[i]?.[2]).filter(Boolean))],main=o=>o.mr??=[...new Set((X[o.p]?SCI.list(o.p,'p'):[]).map(i=>M[i]?.[2]).filter(Boolean))];
const nrm=s=>String(s).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْـ]/g,'');
const text=o=>o.tx??=nrm([o.n,o.en,o.m,o.eq,P90LI.SPN[o.sp],P90LI.Q[o.q],...['p','s'].flatMap(r=>X[o.p]?SCI.list(o.p,r):[]).filter(i=>M[i]).flatMap(i=>[M[i][0],M[i][1]]),...(o.also||[]).map(a=>by(a).n)].join(' '));
const SO={main:0,iron:1,prog:2,care:3,flex:4},show=L.filter(o=>!o.dup).sort((a,b)=>SO[a.src]-SO[b.src]),forM=i=>show.filter(o=>X[o.p]&&['p','s'].includes(SCI.role(o.p)[i]?.r)).sort((a,b)=>(SCI.role(b.p)[i].v-SCI.role(a.p)[i].v)||a.lv-b.lv);
// colours of the working muscles on every small picture, also for bodies without 3D
for(const k in X)if(D[k]&&!Demo.A[k])Demo.A[k]='|';
// ---------- one word for each tool ----------
const TL={'':'بلا أداة',db:'دمبل',bar:'بار',cab:'كيبل',mc:'جهاز',kb:'كيتلبل',band:'إلاستيك',pull:'عارضة',home:'كرسي أو حائط أو منشفة',bal:'أدوات توازن',ball:'كرة'},TX={'i.pul':'pull','i.chi':'pull','i.hlr':'pull','p.hang':'pull','i.dip':'pull','i.bex':'mc','i.abw':'mc'},EQN={'i.pul':'عارضة','i.chi':'عارضة','i.hlr':'عارضة','p.hang':'عارضة ثابتة','i.dip':'عارضتان متوازيتان','i.bex':'مقعد تمديد الظهر','i.abw':'عجلة البطن','c.h1':'','p.strc':'درجة ثابتة','c.down':'درجة ثابتة','c.sqz':'وسادة','c.ext':'كرسي','c.grip':'منشفة','p.tib':'حائط','c.wsit':'حائط','c.wsl':'حائط','p.hs':'حائط','p.fing':'حائط','p.calfs':'حائط','c.sol':'حائط','c.kw':'حائط','c.pov':'حاجز منخفض'};
for(const o of L){if(EQN[o.id]!=null)o.eq=EQN[o.id];const e=o.eq;o.tl=TX[o.id]||(/دمبل/.test(e)?'db':/كيتلبل/.test(e)?'kb':/بار/.test(e)?'bar':/كيبل/.test(e)?'cab':/جهاز|مقعد/.test(e)?'mc':/إلاستيك/.test(e)?'band':/لوح|وسادة لينة|BOSU/.test(e)?'bal':/كرة/.test(e)?'ball':/كرسي|حائط|منشفة|درجة|وسادة|حاجز/.test(e)?'home':'')}
const {PG,esc,toast,page}=P90APP,$=i=>document.getElementById(i),{SPN,Q:QN,S:LS0}=P90LI,LV=['مبتدئ','متوسط','متقدم'],key=o=>o.src==='main'?o.k:'x.'+o.id,MT={str:'لبناء العضل: نحو 10 مجموعات في الأسبوع لكل عضلة. للقوة: وزن أثقل، 80% تقريباً من أقصى وزن.',pow:'أسرع ما يمكن بتقنية نظيفة، وتوقف عندما تبطئ.',agi:'جولات قصيرة 5 إلى 10 ثوانٍ وراحة كاملة.',rea:'وأنت مرتاح، لا بعد التعب.',bal:'دقائق قليلة، أغلب أيام الأسبوع.',mob:'شد خفيف بلا ألم، 60 ثانية مجموعة لكل عضلة.',core:'توقف عندما تتغير وضعيتك.',cond:'تستطيع الكلام في المتوسط، وبصعوبة في الشديد.',bone:'قليل ومتكرر، وراحة يوم بعد القفز.',reh:'الألم أقل من 4 من 10، ويهدأ خلال يوم.'};
const DS={mob:['1 إلى 2','30 ثانية ثبات','بلا راحة'],core:['2 إلى 4','','30 إلى 60 ثانية'],bone:['3','','60 ثانية'],bal:['2 إلى 3','','15 إلى 30 ثانية'],reh:['1 إلى 3','','15 إلى 30 ثانية'],cond:['3 إلى 6','30 إلى 60 ثانية','30 إلى 60 ثانية'],str:['2 إلى 4','8 إلى 15','60 إلى 90 ثانية']};
const dose=id=>{const o=by(id),f=facts(o),d=o.src==='main'?DS[o.q]:null,rep=d?(d[1]||(/^H+$/.test(X[o.p]?.[1]||'')?'20 إلى 45 ثانية':'8 إلى 15')):o.rep;return`<div class="t9c"><h2>الجرعة</h2><div class="res dose d2"><div><small>المجموعات</small><b>${d?d[0]:o.set}</b></div><div><small>التكرار أو المدة</small><b>${rep}${o.s?' <small>لكل جهة</small>':''}</b></div><div><small>الراحة</small><b>${d?d[2]:o.rest}</b></div><div><small>المستوى</small><b>${LV[o.lv]}</b></div></div><p><strong>الإيقاع:</strong> ${f.tp}.</p><p class="mut">${MT[o.q]||''}</p></div>`};
const TST={str:'الجلوس والوقوف في 30 ثانية، والضغط',pow:'القفز الطويل',agi:'5-10-5 أو اختبار T',rea:'رد الفعل بالعين',bal:'الوقوف على رجل واحدة',mob:'الجلوس ومدّ اليدين، أو الركبة إلى الحائط',core:'ثبات البلانك',cond:'رفع الركبة في دقيقتين',bone:'رفع كعب واحد حتى التعب',reh:'رقم الألم من 10'};
const link=o=>`<button data-ex="${key(o)}"><span>${o.n}</span><i>${LV[o.lv]}</i></button>`;
const more=id=>{const o=by(id),f=facts(o),bd=P90LI.bad(o,P90FN.flags()),pinned=LS0.pin.includes(o.id);return`<div class="t9c axn"><h2>أسهل وأصعب</h2><div class="axe">${f.ez?`<button data-ex="${key(f.ez)}"><span>أسهل: ${f.ez.n}</span></button>`:''}${f.hd?`<button data-ex="${key(f.hd)}"><span>أصعب: ${f.hd.n}</span></button>`:''}</div><p><strong>قبل أن تنتقل إلى الأصعب:</strong> ${o.q==='bal'||f.fam==='bal'?'30 ثانية بلا لمس السند، 3 مرات.':/^H+$/.test(X[o.p]?.[1]||'')?'45 ثانية ثبات بلا تغيّر الوضعية.':o.q==='mob'?'مدى مريح في الجهتين.':'أعلى عدد تكرارات في كل المجموعات، ويبقى عندك اثنان.'}</p></div>
 <div class="t9c axn"><h2>متى لا تعمله؟</h2><p>${f.wr} وتوقف عند أي ألم حاد أو دوخة أو ألم صدر.</p></div>
 <div class="t9c axn"><h2>قِس تقدمك</h2><p>القدرة: ${QN[o.q]}. الاختبار: ${TST[o.q]}.</p><button class="t9b t9o" data-pg="qual" data-arg="${o.q}">كل تمارين واختبارات ${QN[o.q]}</button></div>
 ${bd?'<div class="t9c dng"><p style="margin:0">لا يناسب ما ذكرته عن جسمك الآن، فلن يدخل خطتك.</p></div>':o.src==='iron'?`<button class="cta t9b" data-ir="${o.k}">أضفه إلى حصة الحديد</button>`:`<button class="cta t9b" data-pin="${o.id}">${pinned?'أخرجه من خطتي':'أضفه إلى حصتي'}</button>`}<button class="t9b t9o" data-xv="x.${o.id}">صحّح حركتي بالكاميرا</button>`};
const pin=(id,ir)=>{if(ir){toast(`أُضيف إلى ${P90IR.addTo(ir)} في الحديد.`);return}if(LS0.pin.includes(id)){LS0.pin=LS0.pin.filter(x=>x!==id);toast('أُخرج من خطتك.')}else{if(LS0.pin.length>=5)LS0.pin.shift();LS0.pin.push(id);LS0.mode='man';toast('أُضيف إلى إحماء حصتك.')}LS0.day=null;P90LI.save();P90T.render()};
// ---------- library page: search and filters ----------
let FT={q:'',m:'',t:'all',l:'',c:'',s:'',i:''},lim=24;const RG={chest:'الصدر',shoulder:'الكتف',arm:'الذراع',forearm:'الساعد',back:'الظهر',core:'البطن والجذع',hip:'الورك والأرداف',thigh:'الفخذ',leg:'الساق',neck:'الرقبة'};
const hits=()=>{const w=nrm(FT.q).split(/\s+/).filter(Boolean).map(x=>x.replace(/^ال(?=..)/,''));return show.filter(o=>(!FT.m||main(o).includes(FT.m))&&(FT.t==='all'||o.tl===FT.t)&&(FT.l===''||o.lv===+FT.l)&&(!FT.c||o.q===FT.c)&&(!FT.s||(o.sps||[o.sp]).includes(FT.s))&&(!FT.i||SCI.role(o.p)?.[FT.i]&&SCI.role(o.p)[FT.i].r!=='b')&&w.every(x=>text(o).includes(x)))};
const card=o=>`<button class="lbx lbg" data-ex="${key(o)}"><canvas data-fx="x.${o.id}" aria-hidden="true"></canvas><span><b>${o.n}</b><small>${[...main(o)].slice(0,2).map(r=>RG[r]).filter(Boolean).join(' و')||QN[o.q]}، ${LV[o.lv]}${o.eq?'، '+o.eq:''}</small>${LS0.pin.includes(o.id)?'<i>في خطتك</i>':''}</span></button>`;
const sel=(k,t,O,all)=>`<label>${t}<select data-f="${k}"><option value="${k==='t'?'all':''}">${all}</option>${Object.entries(O).map(([a,b])=>`<option value="${a}"${FT[k]===a?' selected':''}>${b}</option>`).join('')}</select></label>`;
PG.lib.draw=(el,a)=>{if(a?.[0]==='@'){FT={q:'',m:'',t:'all',l:'',c:'',s:'',i:a.slice(1)};lim=24}else if(a&&by(a)){PG.ex.draw(el,key(by(real(a))));return}
 const A=P90LI.select();el.innerHTML=`<div class="t9c"><h2>اختيارنا لك اليوم</h2>${A.length?`<ol class="lbs">${A.map(a=>`<li><button data-ex="${key(by(real(a.id)))}"><b>${a.o.n}</b><small>${esc(a.why)}.</small></button></li>`).join('')}</ol><p class="mut">تدخل تلقائياً في إحماء حصة اليوم.</p>`:`<p>${LS0.mode==='off'?'أوقفت الإضافات.':LS0.mode==='man'?'اختر تمريناً من المكتبة واضغط «أضفه».':'ابنِ برنامجك أولاً.'}</p>`}<details class="t9d"><summary><b>من يختار؟</b></summary><div class="t9r" style="flex-wrap:wrap">${[['auto','التطبيق'],['man','أنا أختار'],['mix','رياضات مختلطة'],['reh','تأهيل'],['off','بلا إضافات']].map(([k,t])=>`<button data-md="${k}" aria-pressed="${LS0.mode===k}">${t}</button>`).join('')}</div></details></div>
 <div class="lb2"><button class="t9o" data-pg="qual">القدرات والاختبارات</button><button class="t9o" data-pg="anat">مستكشف الجسم</button></div>
 <input type="search" id="lbq" placeholder="ابحث: صدر، squat، دمبل، توازن" aria-label="بحث في التمارين" value="${esc(FT.q)}"><div class="t9f lbf">${sel('m','العضلة',RG,'الكل')}${sel('t','الأداة',TL,'الكل')}${sel('l','المستوى',LV,'الكل')}${sel('c','القدرة',QN,'الكل')}${sel('s','الرياضة',SPN,'الكل')}<button class="t9o" data-clr="1">امسح الفلاتر</button></div><div id="lbl"></div>`;
 const list=()=>{const R=hits(),y=$('lbl');y.innerHTML=`<p class="mut" role="status">${FT.i?`عضلة ${M[FT.i][0]}: `:''}${R.length?R.length+' تمرين':'لا يوجد تمرين بهذه الشروط. امسح فلتراً واحداً.'}</p>${R.slice(0,lim).map(card).join('')}${R.length>lim?'<button class="t9b t9o" data-mo="1">المزيد</button>':''}`};list();
 $('lbq').oninput=e=>{FT.q=e.target.value;lim=24;list()};el.onchange=e=>{const f=e.target.dataset.f;if(f){FT[f]=e.target.value;lim=24;list()}};
 el.onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.ex)page('ex',d.ex);else if(d.md){LS0.mode=d.md;LS0.day=null;P90LI.save();PG.lib.draw(el);P90T.render()}else if(d.mo){lim+=24;list()}else if(d.clr){FT={q:'',m:'',t:'all',l:'',c:'',s:'',i:''};lim=24;PG.lib.draw(el)}}};
// ---------- physical abilities: what it is, how much, its tests with your last result, its exercises ----------
const ACSM=['إرشادات ACSM للمقاومة، 2026','https://acsm.org/resistance-training-guidelines-update-2026/'],WHO=['إرشادات منظمة الصحة العالمية للنشاط البدني، 2020','https://www.who.int/publications/i/item/9789240015128'],GRB=['ACSM، 2011: كمية ونوع التمرين','https://doi.org/10.1249/MSS.0b013e318213fefb'],BON=['ACSM، النشاط البدني وصحة العظم','https://doi.org/10.1249/01.MSS.0000142662.21767.58'];
const QL={str:['أن تنتج قوة ضد وزن أو جسمك.','يومان إلى 3 لكل عضلة في الأسبوع. 2 إلى 3 مجموعات، و80% تقريباً من أقصى وزن للقوة، أو 8 إلى 15 تكراراً لبناء العضل.',ACSM,['c:sit','c:pu']],pow:['أن تنتج القوة بسرعة.','مرتان في الأسبوع بعد الإحماء. 3 إلى 5 مجموعات × 3 إلى 6، وراحة دقيقتين، بوزن 30 إلى 70% أو وزن الجسم.',ACSM,['p:bj','p:vj']],agi:['أن تغيّر اتجاهك بسرعة وتوازن.','مرتان في الأسبوع. 4 إلى 8 جولات من 5 إلى 10 ثوانٍ، وراحة 40 إلى 60 ثانية.',GRB,['p:pro','p:tt','p:s10']],rea:['الوقت بين الإشارة وحركتك.','5 دقائق، 3 مرات في الأسبوع، في بداية الحصة.',0,['r:v','r:a','r:c']],bal:['أن تحس بمفاصلك وتصحح وضعك بلا نظر.','يومان إلى 3 في الأسبوع، 20 إلى 30 دقيقة في اليوم للمستويات المتقدمة، ودقائق قليلة تكفي للبداية.',GRB,['c:bal']],mob:['مدى حركة المفصل مع تحكم.','يومان إلى 3 على الأقل. ثبات 10 إلى 30 ثانية، ومجموع 60 ثانية لكل عضلة.',GRB,['c:shm','c:kw','c:sr','p:slr','p:slp']],core:['أن تمنع جذعك من الهبوط والدوران.','يومان إلى 3. 2 إلى 4 مجموعات، وتوقف عند تغيّر الوضعية.',ACSM,['c:pl']],cond:['أن يعمل قلبك وعضلك وقتاً أطول.','150 إلى 300 دقيقة متوسطة في الأسبوع، أو 75 إلى 150 دقيقة شديدة.',WHO,['c:stp']],bone:['تحمّل العظم والوتر للحمل.','تمارين بوزن الجسم 3 إلى 5 مرات، ومقاومة من يومين إلى 3. القفز الخفيف قليل ومتدرج، ومع الهشاشة بإذن الطبيب فقط.',BON,['x:hr']],reh:['رجوع آمن إلى الحركة بعد الألم.','حسب مرحلتك في مركز التأهيل. الألم أقل من 4 من 10 ويهدأ خلال يوم.',0,['x:pain']]};
const last=t=>{const[g,k]=t.split(':'),o=(()=>{try{return JSON.parse(localStorage.getItem('p90-data'))||{}}catch{return{}}})();const T=g==='c'?o.tr?.t||[]:g==='p'?o.pf?.t||[]:[];if(g==='r'){const a=o.pf?.r?.[k]||[];return a.length?[a[0].v,a.at(-1).v]:null}const v=T.filter(x=>x[k]!=null).map(x=>x[k]);return v.length?[v[0],v.at(-1)]:null};
const TN={'c:sit':['الجلوس والوقوف في 30 ثانية','مرة'],'c:pu':['أكبر عدد ضغط','مرة'],'c:pl':['ثبات البلانك','ث'],'c:stp':['رفع الركبة في دقيقتين','خطوة'],'c:shm':['اليدان خلف الظهر','سم'],'c:kw':['الركبة إلى الحائط','سم'],'c:sr':['الجلوس ومدّ اليدين','سم'],'c:bal':['الوقوف على رجل واحدة','ث'],'p:bj':['القفز الطويل','سم'],'p:vj':['القفز العمودي','سم'],'p:pro':['5-10-5','ث'],'p:tt':['اختبار T','ث'],'p:s10':['جري 10 أمتار','ث'],'p:slr':['رفع الرجل بنفسك','°'],'p:slp':['رفع الرجل بمساعدة','°'],'r:v':['رد الفعل بالعين','ms'],'r:a':['رد الفعل بالأذن','ms'],'r:c':['اختيار الجهة','ms'],'x:hr':['عدد رفع كعب واحد حتى التعب','مرة'],'x:pain':['رقم الألم من 10','']};
const PGM={str:[['الحديد','iron'],['تقسيمات وطرق القوة','prog','split'],['ساعدان وسمانة','prog','arm']],pow:[['رشاقة ومراوغة','prog','evade'],['الحديد','iron']],agi:[['رشاقة ومراوغة','prog','evade'],['مدرب المهارات','skill']],rea:[['رد الفعل والتركيز','perf'],['تحكم عصبي عضلي','prog','nm']],bal:[['التوازن الحسّي','prop'],['تحكم عصبي عضلي','prog','nm']],mob:[['فنون قتالية: مرونة','prog','mart'],['تأهيل: كل المناطق','reh']],core:[['جمباز أساسي','prog','gymn']],cond:[['تمارين وظيفية','prog','cross'],['رياضاتي','play']],bone:[['صلابة العظام في الفنون القتالية','prog','mart'],['ساعدان وسمانة','prog','arm']],reh:[['مركز التأهيل','reh']]};
let qk='str';PG.qual={t:'القدرات والاختبارات',draw(el,a){if(QL[a])qk=a;const q=QL[qk],p=P90T.S.p,lv=p?P90E.lvl(p):0,f=P90FN.flags(),R=show.filter(o=>o.q===qk&&!P90LI.bad(o,f)),mine=(L=>{const n={};return L.map(o=>[o,n[main(o)[0]]=(n[main(o)[0]]||0)+1]).sort((x,y)=>Math.abs(x[0].lv-lv)-Math.abs(y[0].lv-lv)||x[1]-y[1]).map(x=>x[0])})(R),W=P90PF.weak();
 el.innerHTML=`<div class="t9r" style="flex-wrap:wrap;margin-bottom:12px">${Object.entries(QN).map(([k,t])=>`<button data-qk="${k}" aria-pressed="${k===qk}">${t}</button>`).join('')}</div><div class="t9c"><h2>${QN[qk]}</h2><p>${q[0]}</p><p><strong>كم؟</strong> ${q[1]}</p>${q[2]?`<p class="mut"><a href="${q[2][1]}" target="_blank" rel="noopener">${q[2][0]}</a></p>`:''}</div>
 <div class="t9c"><h2>اختبارها</h2><ul class="wtl">${q[3].map(t=>{const v=last(t),n=TN[t];return`<li><span>${n[0]}<small>${v?v[0]===v[1]?'آخر نتيجة':'أول مرة ثم الآن':t[0]==='x'?'سجّله في المتابعة':'لم تعمله بعد'}</small></span>${v?`<b>${v[0]===v[1]?v[1]:v[0]+' ثم '+v[1]} <small>${n[1]}</small></b>`:''}</li>`}).join('')}</ul>${qk==='reh'?'<button class="t9b t9o" data-pg="reh">مركز التأهيل</button>':`<button class="t9b t9o" data-tt="${q[3][0][0]}">اعمل الاختبار</button>`}</div>
 <div class="t9c"><h2>برامج تدرّبها</h2><div class="axe">${(PGM[qk]||[]).map(([n,k,x])=>`<button data-pg="${k}"${x?` data-arg="${x}"`:''}><span>${n}</span></button>`).join('')}</div></div>
 ${W.length?`<div class="t9c"><h2>نتائجك تقول</h2><ul>${W.map(x=>`<li>${x[0]}</li>`).join('')}</ul><p class="mut">وعلى أساسها نختار إضافات حصتك تلقائياً.</p></div>`:''}
 <div class="t9c"><h2>تمارين تناسب مستواك</h2><div class="axe">${mine.slice(0,8).map(link).join('')}</div>${R.length>8?`<button class="t9b t9o" data-all="1">كل تمارينها (${show.filter(o=>o.q===qk).length})</button>`:''}</div>`;
 el.onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.qk){qk=d.qk;PG.qual.draw(el);$('pg').scrollTop=0}else if(d.ex)page('ex',d.ex);else if(d.all){FT={q:'',m:'',t:'all',l:'',c:qk,s:'',i:''};lim=24;page('lib')}else if(d.tt){if(d.tt==='c'&&P90T.S.p){P90APP.shut();P90T.goto('test')}else page('perf')}}}};
document.head.insertAdjacentHTML('beforeend',`<style>@media(min-width:700px){#lbl{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}#lbl>p,#lbl>.t9b{grid-column:1/-1}}#pg .lbs{display:grid!important;grid-template-columns:1fr!important}.res.d2{grid-template-columns:1fr 1fr!important}.lbg{justify-content:flex-start!important;gap:14px!important;padding:8px!important}.lbg canvas{width:84px;height:88px;flex:none;border-radius:14px;background:var(--s2)}.lbg i{display:block}.lbg span{min-width:0}.lbf{margin:10px 0;align-items:end}.lb2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}.lb2 button{padding:0 8px;font-size:16px}.stp{margin:0 0 12px;padding-inline-start:26px}.stp li{padding:4px 0}.dose b{font-size:19px!important;line-height:1.35!important}</style>`);
window.P90AT={RG,dose,more,pin,key,TL,hits,facts,JO,show,regs,main,text,nrm,forM,real,DU,EZ,HD,SP,EN};
}

// Independent, read-only teaching projection. The original plans own dose.
;(()=>{
const T={
 "head": [
  "مختبر الحركة: صحّح حركتك وافهمها",
  "Movement lab: correct and understand your movement",
  "Laboratoire du mouvement : corriger et comprendre",
  "Laboratorio del movimiento: corrige y entiende"
 ],
 "goal": [
  "الهدف",
  "Goal",
  "Objectif",
  "Objetivo"
 ],
 "main": [
  "المحركات الرئيسية",
  "Primary movers",
  "Moteurs principaux",
  "Motores principales"
 ],
 "help": [
  "مساعدة",
  "Assistants",
  "Synergistes",
  "Sinergistas"
 ],
 "fix": [
  "ملاحظة وتصحيح",
  "Observe and correct",
  "Observer et corriger",
  "Observa y corrige"
 ],
 "stable": [
  "تثبيت",
  "Stabilizers",
  "Stabilisateurs",
  "Estabilizadores"
 ],
 "stretch": [
  "أنسجة مستهدفة بالإطالة",
  "Stretch targets",
  "Cibles de l’étirement",
  "Objetivos del estiramiento"
 ],
 "pattern": [
  "نمط الحركة",
  "Movement family",
  "Famille de mouvement",
  "Familia de movimiento"
 ],
 "load": [
  "تعديل الحمل",
  "Load decisions",
  "Adapter la charge",
  "Ajustar la carga"
 ],
 "error": [
  "خطأ شائع",
  "Common error",
  "Erreur fréquente",
  "Error frecuente"
 ],
 "action": [
  "إشارة الأداء",
  "Technique cue",
  "Consigne",
  "Indicación técnica"
 ],
 "j": [
  "المفاصل",
  "Joints",
  "Articulations",
  "Articulaciones"
 ],
 "phase": [
  "المراحل",
  "Phases",
  "Phases",
  "Fases"
 ],
 "br": [
  "التنفس",
  "Breathing",
  "Respiration",
  "Respiración"
 ],
 "stop": [
  "تنبيه",
  "Caution",
  "Prudence",
  "Precaución"
 ],
 "easy": [
  "خيار أسهل للمقارنة",
  "Easier comparison",
  "Option plus facile",
  "Variante más fácil"
 ],
 "hard": [
  "خيار أصعب للمقارنة",
  "Harder comparison",
  "Option plus difficile",
  "Variante más difícil"
 ],
 "review": [
  "بيانات تحتاج مراجعة",
  "Review needed",
  "À vérifier",
  "Pendiente de revisión"
 ],
 "dose": [
  "الجرعة الفردية",
  "Individual dose",
  "Dose individuelle",
  "Dosis individual"
 ],
 "note": [
  "أدوار تقديرية من دليل التطبيق. ليست قياسا لنشاط العضلات.",
  "Qualitative roles from the app’s atlas. No muscle activity was measured.",
  "Rôles qualitatifs de l’atlas. Aucune activité musculaire mesurée.",
  "Funciones cualitativas del atlas. No se midió actividad muscular."
 ],
 "str": [
  "قوة • قلل المقاومة إذا قصر المدى. زدها تدريجيا بعد ثبات التقنية.",
  "Strength • Reduce resistance if range shrinks. Increase gradually once technique is consistent.",
  "Force • Réduisez la résistance si l’amplitude diminue. Augmentez progressivement une fois la technique stable.",
  "Fuerza • Reduce resistencia si pierdes recorrido. Aumenta gradualmente al dominar la técnica."
 ],
 "bal": [
  "تحكم بالتوازن",
  "Balance control",
  "Contrôle de l’équilibre",
  "Control de equilibrio"
 ],
 "core": [
  "ثبات الجذع • قلل طول الرافعة أو الوقت إذا فقدت التحكم. غيّر عاملا واحدا.",
  "Trunk control • Shorten the lever or duration if control slips. Change one factor at a time.",
  "Contrôle du tronc • Raccourcissez le levier ou la durée si le contrôle diminue. Un seul changement à la fois.",
  "Control del tronco • Acorta la palanca o la duración si pierdes control. Cambia una variable cada vez."
 ],
 "mob": [
  "حركة مفصلية",
  "Joint mobility",
  "Mobilité articulaire",
  "Movilidad articular"
 ],
 "pow": [
  "قدرة انفجارية • تدرب أولا بتحكم. استعد سرعتك ودقتك قبل المحاولة التالية.",
  "Power • Rehearse under control. Recover speed and accuracy before another attempt.",
  "Puissance • Répétez sous contrôle. Retrouvez vitesse et précision avant un nouvel essai.",
  "Potencia • Ensaya con control. Recupera velocidad y precisión antes del siguiente intento."
 ],
 "cond": [
  "تحمل • في الجهد الهوائي المتوسط يمكنك الكلام دون الغناء. خفف السرعة إذا صار الكلام صعبا.",
  "Conditioning • At moderate aerobic effort you can talk but not sing. Slow down if speaking becomes hard.",
  "Endurance • À intensité aérobie modérée on peut parler sans pouvoir chanter. Ralentissez si parler devient difficile.",
  "Resistencia • A intensidad aeróbica moderada puedes hablar pero no cantar. Baja el ritmo si cuesta hablar."
 ],
 "agi": [
  "رشاقة وتنسيق • تعلم التسلسل ببطء. زد السرعة عندما تثبت مواضع القدمين.",
  "Agility and coordination • Learn the sequence slowly. Add speed once foot placement is consistent.",
  "Agilité et coordination • Apprenez lentement puis accélérez une fois les appuis précis.",
  "Agilidad y coordinación • Aprende despacio. Acelera al colocar bien los pies."
 ],
 "rea": [
  "استجابة • افصل قرار الاتجاه عن سرعة التنفيذ. بسّط الإشارة إذا تكررت أخطاء الاختيار.",
  "Reaction • Separate choice from execution speed. Simplify the cue if selection errors recur.",
  "Réaction • Distinguez choix et vitesse. Simplifiez le signal si les erreurs de choix persistent.",
  "Reacción • Separa decisión y velocidad. Simplifica la señal si se repiten errores de elección."
 ],
 "reh": [
  "تأهيل • اتبع المدى والحمل المحددين مع المختص. لا تتدرج تلقائيا.",
  "Rehabilitation • Follow clinician-set range and load. No automatic progression.",
  "Rééducation • Respectez amplitude et charge convenues avec le soignant. Pas de progression automatique.",
  "Rehabilitación • Sigue el recorrido y la carga indicados por el profesional. Sin progresión automática."
 ],
 "bone": [
  "تحميل العظام • راجع ملاءمة الصدمات مع مختص قبل زيادتها.",
  "Bone loading • Check impact suitability with a clinician before increasing it.",
  "Charge osseuse • Vérifiez avec un professionnel avant d’augmenter les impacts.",
  "Carga ósea • Consulta con un profesional antes de aumentar el impacto."
 ],
 "sprint": [
  "سرعة الخطوات في المكان لا تقيس التسارع للأمام. يتطلب التسارع انتقالا ودفعا أفقيا ومسارا آمنا للتباطؤ.",
  "Fast steps in place do not measure forward acceleration. Acceleration needs displacement, horizontal propulsion and a safe run-out.",
  "Les pas rapides sur place ne mesurent pas l’accélération vers l’avant. Elle exige déplacement, propulsion horizontale et espace pour freiner.",
  "Los pasos rápidos en el sitio no miden aceleración hacia delante. Se necesitan desplazamiento, impulso horizontal y espacio para frenar."
 ],
 "cut": [
  "اخفض السرعة قبل تغيير الاتجاه ثم ادفع للأرض. إذا تجاوزت الهدف ابدأ الكبح أبكر وقلل سرعة الاقتراب.",
  "Brake before redirecting, then push off. If you overshoot, start braking earlier and reduce entry speed.",
  "Freinez avant de changer de direction puis poussez. Si vous dépassez la cible, freinez plus tôt et ralentissez l’approche.",
  "Frena antes del cambio de dirección y luego impulsa. Si te pasas, frena antes y reduce la velocidad de entrada."
 ],
 "lunge": [
  "أثناء النزول تحكم بثني الورك والركبة وحافظ على الحوض مستويا. إذا تمايل الجذع وسّع المسافة الجانبية بين القدمين واستعن بدعامة.",
  "Control hip and knee flexion on descent and keep the pelvis level. If the trunk wobbles, widen your tracks and use support.",
  "Contrôlez la flexion de hanche et de genou en descendant, bassin horizontal. Si le tronc oscille, écartez les appuis et prenez un support.",
  "Controla flexión de cadera y rodilla al bajar, pelvis nivelada. Si oscila el tronco, separa lateralmente los pies y usa apoyo."
 ],
 "squatting": [
  "انزل مع ثبات كامل القدم. إذا ارتفع الكعب قلل العمق قبل زيادة الحمل. موضع الحمل يغير متطلبات توازن الجذع.",
  "Descend with the whole foot planted. If heels rise, reduce depth before adding load. Load placement changes trunk balance demands.",
  "Descendez pied entier au sol. Si les talons se lèvent, limitez la profondeur avant de charger. La position de la charge modifie l’équilibre du tronc.",
  "Baja con todo el pie apoyado. Si se levantan los talones reduce profundidad antes de añadir carga. La posición de la carga cambia el equilibrio del tronco."
 ],
 "landing": [
  "اهبط بثني الوركين والركبتين وثبت قبل التكرار. عند فقد التوازن اخفض ارتفاع القفزة.",
  "Land with hip and knee flexion. Stabilize before repeating. Lower jump height if balance is lost.",
  "Fléchissez hanches et genoux à la réception. Stabilisez puis répétez. Sautez moins haut en cas de déséquilibre.",
  "Aterriza flexionando caderas y rodillas. Estabiliza antes de repetir. Reduce la altura si pierdes equilibrio."
 ],
 "hinging": [
  "أرسل الوركين للخلف مع ثني بسيط للركبتين. إذا تحول الانحناء إلى تقوس ظهري قصّر المدى.",
  "Move hips back with soft knees. If the motion shifts into spinal rounding, shorten the range.",
  "Reculez les hanches, genoux souples. Si le dos s’arrondit à la place, réduisez l’amplitude.",
  "Lleva caderas atrás con rodillas suaves. Si empieza a redondearse la espalda, acorta el recorrido."
 ],
 "support": [
  "ادفع الأرض وحافظ على استقامة الجذع. إذا هبط الحوض ارفع مستوى اليدين على سطح ثابت.",
  "Push the surface away and keep the trunk aligned. If hips sag, elevate hands on a stable surface.",
  "Repoussez le support, tronc aligné. Si le bassin descend, surélevez les mains sur un plan stable.",
  "Empuja la superficie y alinea el tronco. Si cae la cadera eleva las manos en una superficie estable."
 ],
 "cross": [
  "مد الطرفين المتعاكسين دون لف الحوض. عند الدوران حرك طرفا واحدا أولا.",
  "Reach with opposite limbs without twisting the pelvis. If it rotates, move one limb first.",
  "Allongez les membres opposés sans tourner le bassin. En cas de rotation commencez par un seul membre.",
  "Extiende extremidades opuestas sin girar la pelvis. Si gira empieza con una sola."
 ],
 "bridge": [
  "ارفع بالوركين ثم انزل بتحكم. إذا تقوس أسفل الظهر اخفض نهاية الرفع.",
  "Lift through the hips and lower under control. Reduce lift height if the low back arches.",
  "Levez le bassin et redescendez sous contrôle. Montez moins haut si le dos se creuse.",
  "Eleva las caderas y baja con control. Reduce la altura si se arquea la zona lumbar."
 ],
 "sq": [
  "ثني الورك والركبة",
  "Hip and knee bend",
  "Flexion de hanche et genou",
  "Flexión de cadera y rodilla"
 ],
 "squat": [
  "ثني الورك والركبة",
  "Hip and knee bend",
  "Flexion de hanche et genou",
  "Flexión de cadera y rodilla"
 ],
 "hg": [
  "مد الورك",
  "Hip extension",
  "Extension de hanche",
  "Extensión de cadera"
 ],
 "iso": [
  "تحكم وضعي",
  "Postural control",
  "Contrôle postural",
  "Control postural"
 ],
 "hpush": [
  "دفع بالذراعين",
  "Arm push",
  "Poussée des bras",
  "Empuje de brazos"
 ],
 "hpull": [
  "سحب بالذراعين",
  "Arm pull",
  "Tirage des bras",
  "Tracción de brazos"
 ],
 "vpush": [
  "دفع رأسي",
  "Vertical push",
  "Poussée verticale",
  "Empuje vertical"
 ],
 "vpull": [
  "سحب رأسي",
  "Vertical pull",
  "Tirage vertical",
  "Tracción vertical"
 ],
 "gait": [
  "خطوات متكررة",
  "Cyclic footwork",
  "Appuis cycliques",
  "Pasos cíclicos"
 ],
 "jump": [
  "وثب وهبوط",
  "Jump and landing",
  "Saut et réception",
  "Salto y aterrizaje"
 ],
 "st": [
  "إطالة",
  "Stretch",
  "Étirement",
  "Estiramiento"
 ],
 "cf": [
  "دفع بالقدم",
  "Ankle plantar flexion",
  "Flexion plantaire",
  "Flexión plantar"
 ],
 "dfl": [
  "رفع مقدمة القدم",
  "Ankle dorsiflexion",
  "Flexion dorsale",
  "Dorsiflexión"
 ],
 "elf": [
  "ثني المرفق",
  "Elbow flexion",
  "Flexion du coude",
  "Flexión del codo"
 ],
 "elx": [
  "مد المرفق",
  "Elbow extension",
  "Extension du coude",
  "Extensión del codo"
 ],
 "abd": [
  "إبعاد الورك",
  "Hip abduction",
  "Abduction de hanche",
  "Abducción de cadera"
 ],
 "rear": [
  "عودة الذراع للخلف",
  "Posterior shoulder work",
  "Travail postérieur de l’épaule",
  "Trabajo posterior del hombro"
 ],
 "full": [
  "حركة متعددة المفاصل",
  "Multi-joint action",
  "Action polyarticulaire",
  "Acción multiarticular"
 ],
 "ankle": [
  "حركة مفصلية",
  "Joint mobility",
  "Mobilité articulaire",
  "Movilidad articular"
 ],
 "nerve": [
  "تحريك عصبي",
  "Neural mobilization",
  "Mobilisation neurale",
  "Movilización neural"
 ],
 "kick": [
  "ركلة",
  "Kick",
  "Coup de pied",
  "Patada"
 ],
 "evade": [
  "تفادي",
  "Evasion",
  "Esquive",
  "Esquiva"
 ],
 "nk": [
  "تحكم بالرقبة",
  "Neck control",
  "Contrôle cervical",
  "Control cervical"
 ],
 "limb": [
  "تنسيق الأطراف",
  "Limb coordination",
  "Coordination des membres",
  "Coordinación de extremidades"
 ],
 "kf": [
  "ثني الركبة",
  "Knee flexion",
  "Flexion du genou",
  "Flexión de rodilla"
 ],
 "kx": [
  "مد الركبة أو تثبيتها",
  "Knee extension or hold",
  "Extension ou maintien du genou",
  "Extensión o fijación de rodilla"
 ],
 "fly": [
  "تقريب الذراعين",
  "Arm fly",
  "Rapprochement des bras",
  "Aperturas"
 ],
 "raise": [
  "رفع الذراع",
  "Arm elevation",
  "Élévation du bras",
  "Elevación del brazo"
 ],
 "wrf": [
  "ثني الرسغ",
  "Wrist flexion",
  "Flexion du poignet",
  "Flexión de muñeca"
 ],
 "wre": [
  "مد الرسغ",
  "Wrist extension",
  "Extension du poignet",
  "Extensión de muñeca"
 ],
 "wrt": [
  "دوران الساعد",
  "Forearm rotation",
  "Rotation de l’avant-bras",
  "Rotación del antebrazo"
 ],
 "twist": [
  "دوران الجذع",
  "Trunk rotation",
  "Rotation du tronc",
  "Rotación del tronco"
 ],
 "scap": [
  "تحكم بلوح الكتف",
  "Scapular control",
  "Contrôle scapulaire",
  "Control escapular"
 ],
 "flex": [
  "ثني الجذع أو الورك",
  "Trunk or hip flexion",
  "Flexion du tronc ou de hanche",
  "Flexión de tronco o cadera"
 ],
 "hang": [
  "تعلق",
  "Hang",
  "Suspension",
  "Suspensión"
 ],
 "punch": [
  "لكمة",
  "Punch",
  "Coup de poing",
  "Puñetazo"
 ],
 "roll": [
  "تغيير وضع أرضي",
  "Ground transition",
  "Transition au sol",
  "Transición en suelo"
 ],
 "swing": [
  "مرجحة الساق",
  "Leg swing",
  "Balancement de jambe",
  "Balanceo de pierna"
 ],
 "er": [
  "دوران خارجي",
  "External rotation",
  "Rotation externe",
  "Rotación externa"
 ],
 "adh": [
  "عمل المقربات",
  "Adductor work",
  "Travail des adducteurs",
  "Trabajo de aductores"
 ],
 "arch": [
  "قوس القدم",
  "Foot arch",
  "Voûte plantaire",
  "Arco plantar"
 ],
 "gaze": [
  "تثبيت النظر",
  "Gaze stability",
  "Stabilité du regard",
  "Estabilidad de mirada"
 ],
 "shrug": [
  "رفع الكتف",
  "Shoulder elevation",
  "Élévation de l’épaule",
  "Elevación de hombro"
 ],
 "anti": [
  "مقاومة الدوران",
  "Anti-rotation",
  "Anti-rotation",
  "Antirrotación"
 ],
 "joint": [
  "إعادة زاوية المفصل",
  "Joint repositioning",
  "Repositionnement articulaire",
  "Reposición articular"
 ],
 "goal_bal": [
  "توازن وإحساس بالمفصل • قرّب دعامة ثابتة وخفف الاعتماد عليها تدريجيا عند الثبات.",
  "Balance and position sense • Keep stable support near you. Reduce reliance only as control improves.",
  "Équilibre et proprioception • Gardez un appui stable à proximité. Réduisez l’aide selon le contrôle.",
  "Equilibrio y propiocepción • Mantén un apoyo firme cerca. Reduce la ayuda al mejorar el control."
 ],
 "goal_mob": [
  "حركة ومرونة • زد المدى المريح تدريجيا دون ارتداد أو ألم.",
  "Mobility and flexibility • Gradually explore comfortable range without bouncing or pain.",
  "Mobilité et souplesse • Progressez dans une amplitude confortable sans rebond ni douleur.",
  "Movilidad y flexibilidad • Amplía gradualmente el recorrido cómodo sin rebotes ni dolor."
 ],
 "balanceFix": [
  "إذا اعتمدت على التأرجح لاستعادة توازنك، ارجع إلى سطح ثابت مع سند وتدرّب قبل إضافة حركة ثانية.",
  "If you need momentum to recover balance, restart on firm ground with support before adding a second task.",
  "Si vous prenez de l’élan pour vous équilibrer, revenez au sol stable avec appui avant une double tâche.",
  "Si necesitas impulso para recuperar el equilibrio, vuelve al suelo firme con apoyo antes de añadir otra tarea."
 ],
 "stretchFix": [
  "إذا احتجت للارتداد لزيادة المدى فتراجع حتى تشعر بشد مريح واثبت دون ألم.",
  "If you bounce to gain range, back off to a comfortable pull and hold without pain.",
  "Si vous rebondissez pour aller plus loin, réduisez l’amplitude et maintenez une tension confortable sans douleur.",
  "Si rebotas para llegar más lejos, reduce el recorrido y mantén una tensión cómoda sin dolor."
 ],
 "curlFix": [
  "إذا تأرجح الجذع لرفع المقاومة خففها وأبق العضد مستقرا أثناء ثني المرفق ثم افرده بتحكم.",
  "If the torso swings to lift the weight, reduce resistance. Steady the upper arm while bending the elbow, then extend under control.",
  "Si le buste se balance, allégez. Stabilisez le bras pendant la flexion du coude puis dépliez avec contrôle.",
  "Si balanceas el tronco, baja la resistencia. Fija el brazo mientras flexionas el codo y luego extiende con control."
 ],
 "calfFix": [
  "إذا تدحرج الكاحل للخارج خفف ارتفاع الكعب واستند. انزل تدريجيا دون سقوط مفاجئ.",
  "If the ankle rolls outward, limit heel height and take support. Lower gradually instead of dropping.",
  "Si la cheville roule vers l’extérieur, montez moins haut avec appui. Redescendez progressivement.",
  "Si el tobillo se va hacia fuera, eleva menos el talón y busca apoyo. Baja gradualmente."
 ],
 "plankFix": [
  "عندما يهبط الحوض أوقف الثبات. قارن محاولة أقصر تستطيع فيها التنفس مع الحفاظ على الخط المطلوب.",
  "If the pelvis sags, end the hold. Compare a shorter attempt where you can breathe while maintaining alignment.",
  "Si le bassin s’affaisse, arrêtez le maintien. Essayez moins longtemps en respirant et en gardant l’alignement.",
  "Si cae la pelvis, termina la posición. Prueba menos tiempo respirando sin perder la alineación."
 ],
 "pressFix": [
  "إذا زاد تقوس الظهر أثناء الدفع فخفف المقاومة. أعد ترتيب الأضلاع فوق الحوض ثم ادفع ضمن مدى مريح.",
  "If your back arches more as you press, reduce resistance. Stack ribs over pelvis and press through comfortable range.",
  "Si la cambrure augmente en poussant, allégez. Replacez les côtes au-dessus du bassin et poussez sans gêne.",
  "Si aumenta el arco lumbar al empujar, reduce la carga. Alinea las costillas sobre la pelvis y empuja en un recorrido cómodo."
 ],
 "rowFix": [
  "إذا اندفع الصدر للخلف لإكمال السحب، خفف المقاومة وثبت الجذع أثناء عودة الذراعين.",
  "If you rock back to finish the pull, reduce resistance and steady the trunk as the arms return.",
  "Si vous basculez en arrière pour finir le tirage, allégez et stabilisez le tronc au retour des bras.",
  "Si te inclinas atrás al terminar el tirón, reduce resistencia y estabiliza el tronco al regresar los brazos."
 ],
 "sitFix": [
  "إذا سقطت على المقعد فارفع سطح الجلوس واستخدم دعامة. تحكم في الجزء الأخير من النزول.",
  "If you drop onto the chair, use a higher seat and support. Control the final part of the descent.",
  "Si vous retombez sur le siège, choisissez une assise plus haute et un appui. Contrôlez la fin de la descente.",
  "Si caes sobre la silla, usa un asiento más alto y apoyo. Controla el final de la bajada."
 ],
 "paceFix": [
  "إذا فقدت إيقاع الذراع المقابلة للساق، أبطئ الخطوات وقلل ارتفاع الركبة قبل زيادة السرعة.",
  "If opposite arm and leg timing breaks down, slow the steps and lower the knee lift before adding speed.",
  "Si bras et jambe opposés se désynchronisent, ralentissez et levez moins les genoux avant d’accélérer.",
  "Si pierdes el ritmo entre brazo y pierna contrarios, ralentiza el paso y eleva menos la rodilla antes de acelerar."
 ],
 "hipFix": [
  "إذا مال الجذع لتعويض حركة الساق للخارج قلل المدى وثبت الحوض قبل العودة.",
  "If the trunk leans to help the leg move out, shorten the range and steady the pelvis before returning.",
  "Si le tronc s’incline pour aider la jambe à s’écarter, réduisez l’amplitude et stabilisez le bassin avant le retour.",
  "Si inclinas el tronco al separar la pierna reduce el recorrido y estabiliza la pelvis antes de volver."
 ],
 "frontload": [
  "تقريب الحمل الأمامي من الجذع يقلل ذراع العزم الخارجي حول الورك عند ثبات الوضع. قارن مكان الحمل دون زيادة الوزن.",
  "At the same posture, bringing a front load closer reduces its horizontal lever about the hip. Compare placement without adding weight.",
  "À posture égale, rapprocher la charge avant réduit son bras de levier horizontal à la hanche. Comparez sans alourdir.",
  "Con la misma postura acercar la carga frontal reduce su brazo horizontal respecto a la cadera. Compara sin añadir peso."
 ],
 "moving": [
  "الحركة والثبات • أين تحدث الحركة وأي جزء تحاول إبقاءه مستقرا؟",
  "Motion and stability • Which region moves and which are you trying to keep steady?",
  "Mouvement et stabilité • Quelle région bouge et laquelle cherchez-vous à stabiliser ?",
  "Movimiento y estabilidad • ¿Qué zona se mueve y cuál intentas mantener estable?"
 ]
}
T.compare=['موضع الحمل • في زيرشر يستند البار إلى ثنيتي المرفقين أمام الجذع وفي القرفصاء الخلفية على أعلى الظهر. قارن المسافة الأفقية بين الورك وخط الجاذبية عند ثبات القوة. الرسم فكرة ميكانيكية فقط.','Load position • A Zercher squat carries the bar in the elbow creases in front of the torso. A back squat supports it across the upper back. Compare horizontal hip-to-load distance at equal force. Concept diagram only.','Position de charge • En Zercher la barre repose dans le pli des coudes devant le buste, en squat arrière sur le haut du dos. Comparez la distance horizontale hanche-charge à force égale. Schéma de principe.','Posición de carga • En Zercher la barra descansa en los pliegues de los codos delante del tronco y en sentadilla trasera sobre la espalda alta. Compara la distancia horizontal cadera-carga a igual fuerza. Solo esquema.']
T.place=['موضع الحمل','Load position','Position de la charge','Posición de la carga']
// corrections: where the pack has none of its own, the app's own common mistake and its own cue stand together. Nothing new is claimed
// a mistake that is about pain, dizziness or a fall is a reason to stop, so it never gets a cue as its answer
const PAIN=/ألم|الألم|تؤذي|تنميل|تورم|دوخة|ضغط مرتفع|مدرب|زلق|عارضة|مثبتة|الاستمرار|شخص|المسموح/;
T.see=['إذا لاحظت','If you notice','Si vous remarquez','Si notas'];T.do=['صحّح هكذا','Correct it like this','Corrigez ainsi','Corrige así'];T.sci=['ماذا يقول العلم؟','What does research say?','Que dit la recherche ?','¿Qué dice la ciencia?']
// read in PubMed (abstracts) on 31 December 2026. [text in ar en fr es, name, PMID]
const SCN={
 run:[['في 45 عدّاءً سليماً، زيادة عدد الخطوات في الدقيقة 5 إلى 10% بنفس السرعة قللت الحمل على الركبة. جرّب خطوات أقصر وأسرع قليلاً، بالتدريج.','In 45 healthy runners, 5 to 10% more steps per minute at the same speed lowered the load on the knee. Try slightly shorter, quicker steps, little by little.','Chez 45 coureurs en bonne santé, 5 à 10 % de pas en plus par minute à la même vitesse ont réduit la charge sur le genou. Essayez des pas un peu plus courts et rapides, progressivement.','En 45 corredores sanos, un 5 a 10 % más de pasos por minuto a la misma velocidad redujo la carga en la rodilla. Prueba pasos algo más cortos y rápidos, poco a poco.'],'Heiderscheit 2011',20581720],
 land:[['برامج الوقاية التي تدرّب الحركة خفّضت خطر إصابة الرباط الصليبي إلى النصف تقريباً. أغلب البيانات عن النساء، وهي غير كافية عن الرجال. هذا عن البرامج كاملة، لا عن تمرين واحد.','Injury prevention programmes cut the risk of cruciate ligament (ACL) injury by about half. Most data are from women and there are too few on men. This is about whole programmes, not one exercise.','Les programmes de prévention ont réduit d’environ moitié le risque de lésion du ligament croisé. La plupart des données concernent des femmes, trop peu les hommes. Il s’agit de programmes entiers, pas d’un seul exercice.','Los programas de prevención redujeron a cerca de la mitad el riesgo de lesión del ligamento cruzado. La mayoría de los datos son de mujeres y faltan datos en hombres. Se trata de programas completos, no de un solo ejercicio.'],'Webster 2018',29737024],
 bal:[['في 7 تجارب على 3726 شخصاً نشيطاً، تدريب التوازن قلّل التواء الكاحل.','In 7 trials with 3,726 active people, balance training reduced ankle sprains.','Dans 7 essais sur 3 726 personnes actives, l’entraînement de l’équilibre a réduit les entorses de la cheville.','En 7 ensayos con 3.726 personas activas, el entrenamiento del equilibrio redujo los esguinces de tobillo.'],'Rivera 2017',29140127],
 sq:[['في دراسة صغيرة على 7 رجال بالبار، منع الركبة تماماً من تجاوز أصابع القدم خفّف العزم على الركبة، لكنه زاد العزم على الورك كثيراً ومال الجذع أكثر. فلا تجبرها: المهم كعب ثابت وركبة باتجاه الأصابع.','In a small study of 7 men with a barbell, fully stopping the knees from passing the toes lowered torque at the knee but raised it a lot at the hip, with more forward lean. Do not force it: keep the heel down and the knee in line with the toes.','Dans une petite étude sur 7 hommes avec barre, empêcher totalement les genoux de dépasser les orteils a réduit le couple au genou mais l’a beaucoup augmenté à la hanche, avec un buste plus penché. Ne forcez pas : talon au sol, genou dans l’axe des orteils.','En un estudio pequeño con 7 hombres y barra, impedir por completo que las rodillas pasen los dedos redujo el torque en la rodilla, pero lo aumentó mucho en la cadera, con el tronco más inclinado. No lo fuerces: talón apoyado y rodilla en línea con los dedos.'],'Fry 2003',14636100],
 rom:[['في 16 دراسة، المدى الكامل زاد القوة أكثر من المدى الناقص. استعمل أكبر مدى تتحكم فيه بلا ألم قبل أن تزيد الوزن.','In 16 studies, full range of motion built more strength than partial range. Use the largest range you control without pain before adding weight.','Dans 16 études, l’amplitude complète a développé plus de force que l’amplitude partielle. Utilisez la plus grande amplitude maîtrisée sans douleur avant d’ajouter du poids.','En 16 estudios, el recorrido completo dio más fuerza que el parcial. Usa el mayor recorrido que controles sin dolor antes de añadir peso.'],'Pallarés 2021',34170576],
 ext:[["في المتوسط، كان التركيز على أثر الحركة أفضل من التركيز على الجسم في الأداء (73 دراسة) وتعلّم المهارة (40 دراسة). قل لنفسك «أدفع الأرض بعيداً» بدل «أشد فخذي».", "An external focus on the movement’s effect worked better on average than an internal focus on the body for performance (73 studies) and motor learning (40 studies). Tell yourself “push the floor away” instead of “tighten my thigh”.", "En moyenne, se concentrer sur l’effet du geste plutôt que sur son corps a favorisé la performance (73 études) et l’apprentissage moteur (40 études). Dites-vous « je repousse le sol » plutôt que « je serre la cuisse ».", "En promedio, centrarse en el efecto del movimiento en vez de en el cuerpo favoreció el rendimiento (73 estudios) y el aprendizaje motor (40 estudios). Piensa «empujo el suelo» en lugar de «aprieto el muslo»."],'Chua 2021',34843301]},
SCF={jump:'land',bal:'bal',sq:'sq',squat:'sq',hg:'rom',hpush:'rom',vpush:'rom',hpull:'rom',vpull:'rom',elf:'rom',elx:'rom',kx:'rom',kf:'rom',fly:'rom',raise:'rom',rear:'rom',cf:'rom'},SCP={r_run:'run',r_a:'run',onel:'bal',tandem:'bal',c_star:'bal',c_turn:'bal',x_pad:'bal',x_wob:'bal',x_bo1:'bal',x_bo2:'bal',h_land:'land',x_lh:'land',x_fh:'land',x_qt:'land'};
T.arm=['المسافة الأفقية','Horizontal distance','Distance horizontale','Distancia horizontal']
const coach={r_run:'sprint',a_shuf:'cut',lunge:'lunge',i_bsq:'squatting',i_fsq:'squatting',i_gob:'squatting',squat:'squatting',reach:'squatting',h_land:'landing',hinge:'hinging',rdl:'hinging',brdl:'hinging',i_rdl:'hinging',push:'support',close:'support',g_sup:'support',bird:'cross',bug:'cross',bdog:'cross',bridge:'bridge'}
const drill={
 balanceFix:'onel tandem c_star c_turn x_air x_pad x_wob x_bo1 x_bo2 x_clk x_tap x_hk h_cat',
 curlFix:'curl bcurl i_bbc i_dbc i_icc i_pre i_cabc f_ham',
 calfFix:'calf heel c_h1 f_str f_sol i_calf i_scf',
 plankFix:'plank side pk_kn pk_hi pk_ll pk_sk pk_br',
 pressFix:'press bohp i_ohp i_sdp',
 rowFix:'row brow i_row i_srow i_lpd i_clpd',
 sitFix:'sitst',paceFix:'march r_a walk',hipFix:'abd i_hab',
 squatting:'bsquat sq2',lunge:'i_wlu split',hinging:'x_rdl1'
}
for(const [name,poses] of Object.entries(drill))for(const p of poses.split(' '))coach[p]=name
function resolve(key){
 const e=P90F.X[key]||P90E.E[key]
 if(!e)return null
 const list=P90LI.L
 const direct=list.find(o=>P90AT.key(o)===key)||P90LI.by(key.replace(/^x\./,''))
 const p=P90F.X[key]?.p||direct?.p||key.replace(/^\w+\./,'')
 const candidates=list.filter(o=>o.p===p&&o.n===e.n)
 const o=direct?.p===p?direct:candidates.length===1?candidates[0]:null
 const f=P90AT.facts(o||{id:'~'+key,p,h:e.h,q:''})
 const family=SCI.X[p]?.[0],quality=o?.q||null
 const fields={main:f.st?[...f.p,...f.s]:f.p,help:f.st?[]:f.s,stable:f.st?[]:f.b,j:f.j,phase:f.steps,br:f.br,stop:f.wr,error:e.x||o?.x,action:e.h||o?.h,easy:o&&f.ez?.n,hard:o&&f.hd?.n}
 const missing=['dose']
 if(!quality||!T['goal_'+quality]&&!T[quality])missing.push('goal')
 if(!T[family])missing.push('pattern')
 for(const [k,v] of Object.entries(fields))if(!v?.length&&!(f.st&&['help','stable'].includes(k)))missing.push(k)
 const fix=coach[p]||(family==='st'?'stretchFix':null)
 if(!fix)missing.push('fix')
 if(!P90AT.SP[p]&&!missing.includes('phase'))missing.push('phase')
 return {key,p,library:o?.id||null,canonical:o?P90AT.real(o.id):null,match:o?(o===direct?'key':'name+pose'):'pose-only',family,quality,correction:fix,stretch:f.st,fields,missing}
}
function panel(key){
 try{
 const a=resolve(key)
 if(!a)return ''
 const ix=Math.max(0,['ar','en','fr','es'].indexOf(window.P90L?.lg)),t=k=>T[k]?.[ix]||'',esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const row=(k,v)=>v?'<div style="margin:10px 0"><strong>'+esc(t(k))+'</strong><div>'+esc(v)+'</div></div>':''
 const q=a.quality,F=a.fields
 let own=!a.correction&&F.error&&F.action&&!PAIN.test(F.error),html=row('pattern',t(a.family))+row('load',t('goal_'+q)||t(q))+(own?'<div class="labFix" style="margin:10px 0"><strong>'+esc(t('fix'))+'</strong><div><small>'+esc(t('see'))+'</small><p>'+esc(F.error)+'</p><small>'+esc(t('do'))+'</small><p>'+esc(F.action)+'</p></div></div>':row('fix',t(a.correction)))
 if(['squat','i_gob','i_fsq'].includes(a.p))html+=row('place',t('frontload'))
 if(['squat','i_gob','i_bsq','i_fsq'].includes(a.p))html+=row('place',t('compare').replace(/^[^•]*• /,''))+`
 <div dir="ltr"><svg viewBox="0 0 290 120" width="100%" aria-hidden="true" style="max-height:136px;background:#101d30;border-radius:12px">
 <path d="M45 105 L90 65 L35 65 L68 12" fill="none" stroke="#a8b8d1" stroke-width="9" stroke-linejoin="round"/>
 <circle cx="35" cy="65" r="7" fill="#72f2c3"/>
 <line x1="35" y1="65" x2="145" y2="65" stroke="#72f2c3" stroke-width="3" stroke-dasharray="4 2"/>
 <g transform="translate(145 0)" fill="#ffc26e"><circle cy="16" r="10"/><path d="M-2 25 H2 V88 H9 L0 104 L-9 88 H-2Z"/></g></svg>
 <label>${esc(t('arm'))}<input class="labDistance" type="range" min="45" max="245" value="145" style="display:block;width:100%"></label></div>`
 if(['core','bal'].includes(q))html+='<p>'+esc(t('moving'))+'</p>'
 for(const k of ['main','help','stable'])html+=row(k==='main'&&a.stretch?'stretch':k,F[k].map(id=>SCI.M[id]?.[0]).filter(Boolean).join(' · '))
 html+='<small>'+esc(t('note'))+'</small>'
 for(const k of ['j','phase','error','action','br','stop','easy','hard']){
 const v=F[k]
 if(own&&(k==='error'||k==='action'))continue
 if(k==='phase'&&a.missing.includes(k))continue
 if(Array.isArray(v))html+=v.length?'<div><strong>'+esc(t(k))+'</strong><ol>'+v.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol></div>':''
 else if(typeof v==='string')html+=row(k,v)
 }
 {const n=a.stretch||q==='reh'||q==='mob'?null:SCN[SCP[a.p]||SCF[a.family]||'ext'];if(n)html+='<div style="margin:10px 0"><strong>'+esc(t('sci'))+'</strong><p>'+esc(n[0][ix])+' <a href="https://pubmed.ncbi.nlm.nih.gov/'+n[2]+'/" target="_blank" rel="noopener" dir="ltr">'+n[1]+'</a></p></div>'}
 // what is still missing is in resolve(key).missing for the editors; the trainee sees only what is there
 return '<details class="movementLab t9c" style="padding:14px;margin:12px 0;line-height:1.6"><summary style="cursor:pointer;font-weight:bold">'+esc(t('head'))+'</summary>'+html+'</details>'
 }catch(err){console.warn('Movement lab',key,err);return ''}
}
document.addEventListener('input',event=>{
 const input=event.target
 if(!input.matches?.('.movementLab .labDistance'))return
 const svg=input.closest('label').previousElementSibling
 svg.querySelector('line').setAttribute('x2',input.value)
 svg.querySelector('g').setAttribute('transform','translate('+input.value+' 0)')
})
window.MovementLab={resolve,panel}
})()
