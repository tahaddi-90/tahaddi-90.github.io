// Anatomy and movement knowledge behind the 3D body. Roles are qualitative (main, helper, stabiliser), never measured EMG or percentages.
{
// id: [Arabic, Latin/English, region, layer 1 outer .. 3 deep, origin, insertion, action]
const M={
pecC:['الصدرية الكبرى، الجزء الترقوي','Pectoralis major, clavicular head','chest',1,'النصف الأنسي للترقوة','عظم العضد، حافة الأخدود بين الحديبتين','ترفع الذراع للأمام وتقرّبها من الجسم وتديرها للداخل'],
pecS:['الصدرية الكبرى، الجزء القصي','Pectoralis major, sternocostal head','chest',1,'عظم القص وغضاريف الأضلاع 1–6 وغمد المستقيمة','عظم العضد، حافة الأخدود بين الحديبتين','تقرّب الذراع أفقياً أمام الصدر وتديرها للداخل'],
pecM:['الصدرية الصغرى','Pectoralis minor','chest',2,'الأضلاع 3–5','الناتئ الغرابي في لوح الكتف','تسحب لوح الكتف للأمام والأسفل'],
serr:['المنشارية الأمامية','Serratus anterior','chest',1,'الأضلاع 1–8 أو 9','الحافة الأنسية للوح الكتف','تدفع لوح الكتف للأمام وتديره للأعلى وتثبّته على القفص الصدري'],
dA:['الدالية الأمامية','Anterior deltoid','shoulder',1,'الثلث الخارجي للترقوة','الأحدوبة الدالية في العضد','ترفع الذراع للأمام وتديرها للداخل'],
dL:['الدالية الجانبية','Lateral (acromial) deltoid','shoulder',1,'الناتئ الأخرمي','الأحدوبة الدالية في العضد','ترفع الذراع للجانب'],
dP:['الدالية الخلفية','Posterior deltoid','shoulder',1,'شوكة لوح الكتف','الأحدوبة الدالية في العضد','تسحب الذراع للخلف وتديرها للخارج'],
supra:['فوق الشوكة','Supraspinatus','shoulder',2,'الحفرة فوق شوكة اللوح','الحديبة الكبرى للعضد','تبدأ رفع الذراع للجانب وتثبّت رأس العضد (من الكفّة المدوّرة)'],
infra:['تحت الشوكة','Infraspinatus','shoulder',2,'الحفرة تحت شوكة اللوح','الحديبة الكبرى للعضد','تدير الذراع للخارج وتثبّت رأس العضد (من الكفّة المدوّرة)'],
tmin:['المدوّرة الصغرى','Teres minor','shoulder',2,'الحافة الخارجية للوح الكتف','الحديبة الكبرى للعضد','تدير الذراع للخارج وتثبّت رأس العضد (من الكفّة المدوّرة)'],
subs:['تحت الكتف','Subscapularis','shoulder',3,'السطح الأمامي للوح الكتف','الحديبة الصغرى للعضد','تدير الذراع للداخل وتثبّت رأس العضد (من الكفّة المدوّرة)'],
tmaj:['المدوّرة الكبرى','Teres major','shoulder',2,'الزاوية السفلى للوح الكتف','عظم العضد، حافة الأخدود بين الحديبتين','تقرّب الذراع وتمدّها للخلف وتديرها للداخل'],
trD:['شبه المنحرفة، العلوية','Trapezius, descending part','back',1,'الجمجمة والرباط القفوي','الثلث الخارجي للترقوة','ترفع لوح الكتف وتشارك في تدويره للأعلى'],
trT:['شبه المنحرفة، الوسطى','Trapezius, transverse part','back',1,'الفقرات الرقبية السابعة والصدرية العليا','الأخرم وشوكة اللوح','تضم لوحي الكتف'],
trA:['شبه المنحرفة، السفلية','Trapezius, ascending part','back',1,'الفقرات الصدرية السفلى','شوكة لوح الكتف','تخفض لوح الكتف وتشارك في تدويره للأعلى'],
lat:['العريضة الظهرية','Latissimus dorsi','back',1,'الفقرات الصدرية السفلى واللفافة القطنية وعرف الحوض','قاع الأخدود بين حديبتي العضد','تسحب الذراع للأسفل والخلف وتقرّبها من الجسم'],
rhom:['المعينيتان','Rhomboid major and minor','back',2,'الفقرات من الرقبية السابعة إلى الصدرية الخامسة','الحافة الأنسية للوح الكتف','تضمان لوح الكتف نحو العمود الفقري'],
levs:['رافعة لوح الكتف','Levator scapulae','neck',2,'الفقرات الرقبية 1–4','الزاوية العليا للوح الكتف','ترفع لوح الكتف'],
bicL:['ذات الرأسين العضدية، الرأس الطويل','Biceps brachii, long head','arm',1,'أعلى التجويف الحقاني للوح الكتف','أحدوبة الكعبرة','تثني الكوع وتدير الساعد لوجه الكف للأعلى'],
bicS:['ذات الرأسين العضدية، الرأس القصير','Biceps brachii, short head','arm',1,'الناتئ الغرابي','أحدوبة الكعبرة','تثني الكوع وتدير الساعد لوجه الكف للأعلى'],
brac:['العضلة العضدية','Brachialis','arm',2,'النصف السفلي الأمامي للعضد','أحدوبة الزند','تثني الكوع في كل أوضاع الساعد'],
corb:['الغرابية العضدية','Coracobrachialis','arm',2,'الناتئ الغرابي','منتصف العضد من الداخل','تساعد في رفع الذراع للأمام وتقريبها'],
triL:['ثلاثية الرؤوس، الرأس الطويل','Triceps brachii, long head','arm',1,'أسفل التجويف الحقاني للوح الكتف','ناتئ المرفق في الزند','تمد الكوع وتساعد في سحب الذراع للخلف'],
triE:['ثلاثية الرؤوس، الرأس الجانبي','Triceps brachii, lateral head','arm',1,'السطح الخلفي للعضد','ناتئ المرفق في الزند','تمد الكوع'],
triM:['ثلاثية الرؤوس، الرأس الأنسي','Triceps brachii, medial head','arm',2,'السطح الخلفي السفلي للعضد','ناتئ المرفق في الزند','تمد الكوع'],
brar:['العضدية الكعبرية','Brachioradialis','forearm',1,'أسفل العضد من الخارج','الناتئ الإبري للكعبرة','تثني الكوع، خصوصاً والإبهام للأعلى'],
ffl:['قابضات الرسغ والأصابع','Wrist and finger flexors','forearm',1,'اللقيمة الأنسية للعضد والزند والكعبرة','عظام الرسغ والأصابع','تثني الرسغ وتغلق القبضة'],
pron:['الكابّات','Pronator teres and quadratus','forearm',2,'العضد والزند','الكعبرة','تدير الساعد لوجه الكف للأسفل'],
fex:['باسطات الرسغ والأصابع','Wrist and finger extensors, supinator','forearm',1,'اللقيمة الوحشية للعضد والزند والكعبرة','ظهر عظام اليد والأصابع','تمد الرسغ والأصابع وتثبّت الرسغ أثناء القبض'],
hand:['عضلات اليد','Intrinsic hand muscles','forearm',1,'عظام الرسغ والمشط','الأصابع','تحرّك الأصابع حركات دقيقة'],
rect:['المستقيمة البطنية','Rectus abdominis','core',1,'عظم العانة','الناتئ الرهابي وغضاريف الأضلاع 5–7','تثني الجذع وتمنع تقوّس أسفل الظهر'],
exob:['المائلة الظاهرة','External oblique','core',1,'الأضلاع 5–12','عرف الحوض والخط الأبيض','تدير الجذع للجهة المقابلة وتميله لجهتها وتثبّته'],
inob:['المائلة الباطنة','Internal oblique','core',2,'عرف الحوض واللفافة القطنية','الأضلاع 10–12 والخط الأبيض','تدير الجذع لجهتها وتميله وتثبّته'],
trva:['المستعرضة البطنية','Transversus abdominis','core',3,'الأضلاع السفلى واللفافة القطنية وعرف الحوض','الخط الأبيض','تشد جدار البطن وتزيد ثبات الجذع'],
diap:['الحجاب الحاجز','Diaphragm','core',3,'القص والأضلاع السفلى والفقرات القطنية','الوتر المركزي','عضلة الشهيق الأساسية'],
ql:['المربعة القطنية','Quadratus lumborum','core',3,'عرف الحوض','الضلع 12 والفقرات القطنية','تميل الجذع للجانب وتثبّت الحوض'],
ilio:['الحرقفية الضلعية','Iliocostalis (erector spinae)','back',2,'العجز وعرف الحوض والأضلاع','الأضلاع والفقرات الرقبية','تمد العمود الفقري وتميله للجانب'],
long:['الطويلة الصدرية','Longissimus thoracis (erector spinae)','back',2,'العجز والفقرات القطنية','الفقرات الصدرية والأضلاع','تمد العمود الفقري وتحافظ على استقامته'],
spin:['الشوكية وما تحتها','Spinalis and semispinalis thoracis','back',3,'النواتئ الشوكية والمستعرضة','النواتئ الشوكية الأعلى','تمد العمود الفقري الصدري'],
mult:['متعددة الشقوق','Multifidus','back',3,'العجز ونواتئ الفقرات','النواتئ الشوكية الأعلى','تثبّت الفقرات القطنية'],
psoa:['القطنية الكبرى','Psoas major','hip',3,'الفقرات القطنية','المدور الصغير للفخذ','تثني الورك وترفع الركبة'],
ilia:['الحرقفية','Iliacus','hip',3,'السطح الداخلي لعظم الحوض','المدور الصغير للفخذ','تثني الورك وترفع الركبة'],
gmax:['الألوية الكبرى','Gluteus maximus','hip',1,'ظهر الحوض والعجز والعصعص','السبيل الحرقفي الظنبوبي والأحدوبة الألوية','تمد الورك وتديره للخارج'],
gmed:['الألوية الوسطى','Gluteus medius','hip',1,'السطح الخارجي لعظم الحوض','المدور الكبير للفخذ','تبعد الفخذ وتحافظ على استواء الحوض عند الوقوف على رجل'],
gmin:['الألوية الصغرى','Gluteus minimus','hip',3,'السطح الخارجي لعظم الحوض','المدور الكبير للفخذ','تبعد الفخذ وتثبّت الحوض'],
tfl:['موترة اللفافة العريضة','Tensor fasciae latae','hip',1,'مقدمة عرف الحوض','السبيل الحرقفي الظنبوبي','تساعد في ثني الورك وإبعاد الفخذ'],
rotl:['المدوّرات العميقة للورك','Piriformis and deep lateral rotators','hip',3,'العجز وعظم الورك','المدور الكبير للفخذ','تدير الفخذ للخارج وتثبّت مفصل الورك'],
pelv:['عضلات قاع الحوض','Levator ani and coccygeus','hip',3,'عظم العانة والشوكة الإسكية','العصعص ومحيط الفتحات','تسند أعضاء الحوض وتساعد في التحكم بالبول. وهي عضلات تمارين كيغل'],
rf:['المستقيمة الفخذية','Rectus femoris','thigh',1,'مقدمة عظم الحوض','الرضفة ثم أحدوبة الظنبوب','تمد الركبة وتثني الورك'],
vl:['المتسعة الوحشية','Vastus lateralis','thigh',1,'أعلى الفخذ من الخارج','الرضفة ثم أحدوبة الظنبوب','تمد الركبة'],
vm:['المتسعة الأنسية','Vastus medialis','thigh',1,'الفخذ من الداخل','الرضفة ثم أحدوبة الظنبوب','تمد الركبة وتساعد في توجيه الرضفة'],
vi:['المتسعة الوسطى','Vastus intermedius','thigh',3,'السطح الأمامي للفخذ','الرضفة ثم أحدوبة الظنبوب','تمد الركبة'],
sart:['الخياطية','Sartorius','thigh',1,'مقدمة عرف الحوض','أعلى الظنبوب من الداخل','تثني الورك والركبة وتدير الفخذ للخارج'],
grac:['الرشيقة','Gracilis','thigh',1,'عظم العانة','أعلى الظنبوب من الداخل','تقرّب الفخذ وتساعد في ثني الركبة'],
addL:['المقرّبتان الطويلة والقصيرة','Adductor longus and brevis','thigh',2,'عظم العانة','الخط الخشن للفخذ','تقرّبان الفخذ'],
addM:['المقرّبة الكبرى','Adductor magnus','thigh',2,'العانة والأحدوبة الإسكية','الخط الخشن وأسفل الفخذ','تقرّب الفخذ، ويمد جزؤها الخلفي الورك'],
pect:['العانية','Pectineus','thigh',2,'عظم العانة','أعلى الفخذ من الخلف','تثني الورك وتقرّب الفخذ'],
bfl:['ذات الرأسين الفخذية، الرأس الطويل','Biceps femoris, long head','thigh',1,'الأحدوبة الإسكية','رأس الشظية','تمد الورك وتثني الركبة'],
bfs:['ذات الرأسين الفخذية، الرأس القصير','Biceps femoris, short head','thigh',2,'الخط الخشن للفخذ','رأس الشظية','تثني الركبة'],
st:['نصف الوترية','Semitendinosus','thigh',1,'الأحدوبة الإسكية','أعلى الظنبوب من الداخل','تمد الورك وتثني الركبة'],
sm:['نصف الغشائية','Semimembranosus','thigh',2,'الأحدوبة الإسكية','اللقمة الأنسية للظنبوب','تمد الورك وتثني الركبة'],
gasM:['التوأمية، الرأس الأنسي','Gastrocnemius, medial head','leg',1,'اللقمة الأنسية للفخذ','عظم العقب عبر وتر أخيل','ترفع الكعب وتساعد في ثني الركبة'],
gasL:['التوأمية، الرأس الوحشي','Gastrocnemius, lateral head','leg',1,'اللقمة الوحشية للفخذ','عظم العقب عبر وتر أخيل','ترفع الكعب وتساعد في ثني الركبة'],
sol:['النعلية','Soleus','leg',2,'خلف الشظية والظنبوب','عظم العقب عبر وتر أخيل','ترفع الكعب، وتعمل أكثر والركبة مثنية'],
ta:['الظنبوبية الأمامية','Tibialis anterior','leg',1,'السطح الخارجي للظنبوب','الإسفيني الأنسي ومشط القدم الأول','ترفع مقدمة القدم'],
tp:['الظنبوبية الخلفية','Tibialis posterior','leg',3,'خلف الظنبوب والشظية','العظم الزورقي وعظام وسط القدم','تسند قوس القدم وتقلبها للداخل'],
fib:['الشظويات','Fibularis longus, brevis and tertius','leg',1,'الشظية','مشط القدم الأول والخامس','تقلب القدم للخارج وتثبّت الكاحل'],
edl:['باسطات أصابع القدم','Extensor digitorum and hallucis longus','leg',1,'الظنبوب والشظية','أصابع القدم','ترفع أصابع القدم ومقدمتها'],
fdl:['قابضات أصابع القدم','Flexor digitorum and hallucis longus','leg',3,'خلف الظنبوب والشظية','أصابع القدم','تثني أصابع القدم وتساعد في الدفع'],
popl:['المأبضية','Popliteus','leg',3,'اللقمة الوحشية للفخذ','خلف أعلى الظنبوب','تفتح قفل الركبة في بداية الثني'],
foot:['عضلات القدم','Intrinsic foot muscles','leg',1,'عظام القدم','أصابع القدم','تسند قوس القدم وتحرّك الأصابع'],
scm:['القصية الترقوية الخشائية','Sternocleidomastoid','neck',1,'القص والترقوة','الناتئ الخشائي خلف الأذن','تدير الرأس للجهة المقابلة وتثني الرقبة'],
spl:['الطحالية وشبه الشوكية للرأس','Splenius and semispinalis capitis','neck',2,'الفقرات الرقبية والصدرية العليا','خلف الجمجمة','تمد الرقبة وتدير الرأس'],
scal:['الأخمعيات','Scalenes','neck',2,'الفقرات الرقبية','الضلعان الأول والثاني','تميل الرقبة وتساعد في الشهيق'],
neck:['عضلات مقدمة الرقبة','Hyoid and prevertebral muscles','neck',2,'العظم اللامي والقص والفك والفقرات','العظم اللامي والجمجمة','تحرّك الحنجرة عند البلع وتثني الرقبة'],
mass:['الماضغة','Masseter','head',1,'القوس الوجنية','زاوية الفك السفلي','تغلق الفك'],
temp:['الصدغية','Temporalis','head',1,'جانب الجمجمة','الفك السفلي','تغلق الفك'],
face:['عضلات تعابير الوجه','Muscles of facial expression','head',1,'عظام الوجه','جلد الوجه','تصنع تعابير الوجه'],
itb:['السبيل الحرقفي الظنبوبي','Iliotibial tract','thigh',1,'عرف الحوض','أعلى الظنبوب من الخارج','نسيج ليفي ينقل شد الألوية الكبرى وموترة اللفافة ويثبّت الركبة. ليس عضلة'],
ach:['وتر أخيل','Calcaneal tendon','leg',1,'التوأمية والنعلية','عظم العقب','ينقل قوة السمانة إلى الكعب. ليس عضلة'],
alba:['الخط الأبيض والرباط الإربي','Linea alba and inguinal ligament','core',1,'القص والحوض','عظم العانة','نسيج ليفي تلتقي عنده عضلات البطن. ليس عضلة'],
apon:['صفاق فروة الرأس ورباط الرسغ','Epicranial aponeurosis, flexor retinaculum','head',1,'','','نسيج ليفي. ليس عضلة'],
};
const B={skull:['الجمجمة','Skull'],mand:['الفك السفلي','Mandible'],teeth:['الأسنان','Teeth'],eye:['العين','Eye'],cart:['غضاريف الأنف والأذن والحنجرة','Cartilages'],vert:['الفقرات','Vertebrae'],disk:['الأقراص بين الفقرات','Intervertebral discs'],ribs:['الأضلاع','Ribs'],ccart:['غضاريف الأضلاع','Costal cartilages'],ster:['عظم القص','Sternum'],clav:['الترقوة','Clavicle'],scap:['لوح الكتف','Scapula'],hum:['عظم العضد','Humerus'],rad:['الكعبرة','Radius'],uln:['الزند','Ulna'],hbon:['عظام اليد','Hand bones'],hip:['عظم الورك','Hip bone'],sacr:['العجز','Sacrum'],fem:['عظم الفخذ','Femur'],pat:['الرضفة','Patella'],tib:['الظنبوب','Tibia'],fibu:['الشظية','Fibula'],fbon:['عظام القدم','Foot bones']};
const REG={chest:'الصدر',shoulder:'الكتف',arm:'العضد',forearm:'الساعد',back:'الظهر',core:'البطن والجذع',hip:'الورك والأرداف',thigh:'الفخذ',leg:'الساق',neck:'الرقبة',head:'الرأس'};
// short names for groups of parts
const G={pec:'pecS pecC',tri:'triL triE triM',bic:'bicL bicS brac',quad:'vl vm rf vi',ham:'bfl st sm',calf:'gasM gasL sol',ere:'ilio long',core:'rect exob inob trva',obl:'exob inob',cuff:'infra tmin',flx:'psoa ilia rf',add:'addL addM grac',trap:'trD trT trA',grip:'ffl fex'};
const ex=s=>(s||'').split(' ').filter(Boolean).flatMap(t=>{const m=t.match(/^([A-Za-z0-9]+)([\^_+]?)$/);return(G[m[1]]||m[1]).split(' ').map(i=>[i,m[2]])});
// movement families: joint actions, moments of the movement and goals
const F={
hpush:{j:['الكتف: تقريب أفقي عند الدفع، وتبعيد أفقي عند النزول','الكوع: مدّ عند الدفع، وثني عند النزول','لوح الكتف: يتقدم للأمام عند الدفع، وينضم عند النزول'],w:'الدفع',r:'النزول',o:'قوة وحجم عضلات الصدر وخلف الذراع'},
vpush:{j:['الكتف: رفع الذراع عند الدفع، وخفضها عند النزول','الكوع: مدّ ثم ثني','لوح الكتف: تدوير للأعلى مع رفع الذراع'],w:'الدفع للأعلى',r:'النزول',o:'قوة الكتف وثبات الجذع والوزن فوق الرأس'},
elx:{j:['الكوع: مدّ ثم ثني','الكتف: ثابت والذراع مرفوعة'],w:'مدّ الكوع',r:'ثني الكوع',o:'قوة وحجم خلف الذراع'},
hpull:{j:['الكتف: مدّ الذراع للخلف عند السحب، ثم رجوعها للأمام','الكوع: ثني ثم مدّ','لوح الكتف: ضم عند السحب، ثم رجوع'],w:'السحب',r:'الرجوع',o:'قوة الظهر وتوازن الكتف مع تمارين الدفع'},
rear:{j:['الكتف: تبعيد أفقي للخلف','لوح الكتف: ضم'],w:'الفتح',r:'الرجوع',o:'خلف الكتف ووضعية أعلى الظهر'},
elf:{j:['الكوع: ثني ثم مدّ','الساعد: ثابت أو يدور لوجه الكف للأعلى'],w:'ثني الكوع',r:'مدّ الكوع',o:'قوة وحجم مقدمة الذراع والقبضة'},
sq:{j:['الركبة: ثني عند النزول، ومدّ عند الصعود','الورك: ثني عند النزول، ومدّ عند الصعود','الكاحل: تقترب الساق من القدم عند النزول، ثم تبتعد'],w:'الصعود',r:'النزول',o:'قوة الفخذ والأرداف في حركة الجلوس والنهوض'},
hg:{j:['الورك: ثني عند النزول، ومدّ عند الصعود','الركبة: انثناء خفيف ثابت تقريباً','العمود الفقري: ثابت مستقيم'],w:'مدّ الورك',r:'ثني الورك',o:'قوة الأرداف وخلف الفخذ'},
cf:{j:['الكاحل: دفع مقدمة القدم للأسفل ورفع الكعب، ثم خفضه'],w:'رفع الكعب',r:'خفض الكعب',o:'قوة السمانة والدفع في المشي والجري'},
iso:{j:['الجذع: ثابت، يقاوم الهبوط أو الدوران'],w:'ثبات',r:'ثبات',o:'ثبات الجذع والتحمل'},
flex:{j:['الجذع: ثني ثم رجوع'],w:'رفع الكتفين',r:'النزول',o:'قوة البطن'},
limb:{j:['الورك أو الكتف: يتحرك طرف بينما الجذع ثابت'],w:'الحركة',r:'الرجوع',o:'التحكم في الجذع مع حركة الأطراف'},
abd:{j:['الورك: إبعاد الفخذ عن خط الوسط، ثم الرجوع'],w:'الإبعاد',r:'الرجوع',o:'ثبات الحوض والركبة'},
kx:{j:['الركبة: مدّ ثم ثني'],w:'مدّ الركبة',r:'الرجوع',o:'قوة مقدمة الفخذ حول الركبة'},
full:{j:['الورك والركبة: مدّ عند الصعود','الكتف والكوع: دفع للأعلى بعد الوقوف'],w:'الصعود والدفع',r:'النزول',o:'قوة وتحمل الجسم كله ورفع النبض'},
gait:{j:['الورك: ثني لرفع الركبة، ثم مدّ','الكاحل: دفع وامتصاص'],w:'رفع الركبة',r:'خفض القدم',o:'رفع النبض وتنسيق الحركة'},
st:{j:['إطالة هادئة دون ارتداد'],w:'إطالة',r:'إطالة',o:'زيادة المدى المريح للحركة'},
mob:{j:['العمود الفقري: ثني ومدّ أو دوران ضمن مدى مريح'],w:'الحركة',r:'الرجوع',o:'حركة أسهل للعمود الفقري'}};
// key: [family, phases (C shortening under load, E lengthening under load, H hold, S stretch), main, helpers, stabilisers, easier, harder]
// ^ works harder near the second pose, _ near the first pose, + strong helper
const X={
push:['hpush','EC','pec tri','dA+ serr','core gmax quad','wall','fpress'],pu2:['hpush','EC','pec tri','dA+ serr','core gmax quad','wall','close'],wall:['hpush','EC','pec tri','dA+ serr','core',0,'push'],close:['hpush','EC','tri pecS','dA pecC serr','core gmax','push',0],fpress:['hpush','CE','pec tri','dA+','serr cuff grip','bpress',0],bpress:['hpush','CE','pec tri','dA+ serr','core grip','wall','fpress'],dip:['hpush','EC','tri','pecS dA','lat trA core',0,'close'],
pike:['vpush','EC','dA dL','tri+ trD serr pecC','core trA','push','press'],press:['vpush','CE','dA dL','tri+ trD trA serr supra pecC','core ere gmax cuff','bohp','thr'],bohp:['vpush','CE','dA dL','tri+ trD trA serr supra pecC','core ere gmax cuff',0,'press'],
tri:['elx','EC','tri','','core dA grip','btri',0],btri:['elx','CE','tri','','core dA grip',0,'tri'],
row:['hpull','CE','lat rhom trT','dP tmaj trA bic+ brar','ere mult obl grip','brow',0],brow:['hpull','CE','lat rhom trT','dP tmaj trA bic+ brar','ere mult grip',0,'row'],pover:['hpull','EC','lat pecS','triL tmaj serr pecM','core grip','bapart','row'],
w:['rear','CE','rhom trT trA dP','cuff','ere gmax',0,'bapart'],towel:['rear','HH','trT rhom dP','cuff grip tri','core',0,'w'],bapart:['rear','CE','dP rhom trT','cuff trA','core grip triE','towel','brow'],
curl:['elf','CE','bic','brar+ ffl','fex dA trT core','bcurl',0],bcurl:['elf','CE','bic','brar+ ffl','fex dA trT core',0,'curl'],
reach:['sq','EC','quad gmax^','addM sol dA','ere ham gmed core','sitst','squat'],sq2:['sq','EC','quad gmax^','addM sol','ere ham gmed core','sitst','squat'],squat:['sq','EC','quad gmax^','addM sol','ere ham gmed core dA bic','reach','split'],bsquat:['sq','EC','quad gmax^','addM sol','ere ham gmed core','reach','squat'],sitst:['sq','EC','quad gmax^','addM sol','ere ham gmed core',0,'reach'],
lunge:['sq','EC','quad gmax^','addM ham gmed','core ere calf tp fib','split',0],split:['sq','EC','quad gmax^','addM ham gmed','core ere calf tp fib','sitst','lunge'],
bridge:['hg','CE','gmax','ham+ addM','core ere gmed',0,'rdl'],rdl:['hg','EC','ham gmax','ere addM','spin lat trT rhom grip core','brdl',0],brdl:['hg','EC','ham gmax','ere addM','spin lat trT rhom grip core','hinge','rdl'],hinge:['hg','EC','ham gmax','ere addM','spin core',0,'brdl'],bkick:['hg','CE','gmax','ham','gmed core ere mult',0,'bridge'],
rplank:['hg','HH','gmax ham','ere dP triL','lat rhom trT core','bridge',0],
calf:['cf','CE','gasM gasL sol','fdl tp fib','ta foot core','heel',0],heel:['cf','CE','gasM gasL sol','fdl tp fib','ta foot',0,'calf'],
plank:['iso','HH','rect trva','obl+','gmax quad serr dA','bug','climber'],side:['iso','HH','obl ql','gmed gmin trva','dL infra gmax ere','plank',0],climber:['iso','CECE','rect obl','flx+','trva dA tri serr pecS quad','plank',0],mc2:['iso','CECE','rect obl','flx+','trva dA tri serr pecS quad','plank',0],
walkout:['iso','CECE','rect obl','dA pecS serr tri','trva ere quad','plank',0],bug:['limb','ECEC','trva rect','obl+','flx dA',0,'plank'],bird:['limb','CECE','ere mult gmax','ham trA dP','trva obl gmed rect tri',0,'bug'],bdog:['limb','CECE','ere mult gmax','ham trA dP','trva obl gmed rect tri',0,'bug'],
crun:['flex','CE','rect','obl','trva flx',0,'plank'],cr2:['flex','CE','rect','obl','trva flx',0,'plank'],tilt:['flex','CE','rect','obl gmax','trva',0,'bug'],
march:['gait','CECE','grip obl','trD trT flx gmed','ere ql rect trva calf','walk',0],walk:['gait','CECE','flx','calf gmax ham','gmed core ta',0,'stepj'],hknee:['gait','CECE','flx','calf+ quad gmax','gmed core ta','walk','climber'],stepj:['gait','CECE','dL gmed','supra trD quad calf','core add','walk',0],jack:['gait','CE','dL gmed calf','supra trD quad','core add','stepj',0],
thr:['full','CE','quad gmax_ dA dL','tri+ trD serr addM','core ere ham calf grip','squat',0],bthr:['full','CE','quad gmax_ dA dL','tri+ trD serr addM','core ere ham calf grip','bsquat','thr'],
bwalk:['abd','CE','gmed gmin','tfl gmax quad','core rotl calf','abd',0],abd:['abd','CE','gmed gmin','tfl gmax','core ql',0,'bwalk'],
slr:['kx','CE','flx','vl vm vi tfl','core',0,'laq'],laq:['kx','CE','quad','','core',0,'sitst'],saq:['kx','CE','quad','','',0,'laq'],qset:['kx','HH','quad','','',0,'saq'],
tandem:['iso','HH','','ta tp fib calf gmed','core quad foot',0,'onel'],onel:['iso','HH','gmed gmin','ta tp fib sol foot','gmax core quad','tandem',0],
cat:['mob','CC','','rect ere','trva serr',0,'bird'],thor:['mob','SSSS','pec dA','obl rhom','',0,0],lie:['mob','HH','diap','trva','',0,'tilt'],
hip:['st','SS','flx','','gmax core',0,'lng'],child:['st','SS','ere lat','gmax triL','',0,0],neck:['st','SS','trD levs scal','scm spl','',0,0],chest:['st','SS','pec dA','bicS corb','',0,0],quad:['st','SS','rf vl vm vi','psoa ilia','gmed core',0,0],calfw:['st','SS','gasM gasL','sol','',0,0],ham:['st','SS','ham','gasM gasL','',0,0],hams:['st','SS','ham','gasM gasL','',0,0],hsit:['st','SS','ham','gasM gasL ere','',0,0],fold:['st','SS','ham ere','gasM gasL','',0,0],aham:['st','SS','ham','gasM gasL','quad psoa ilia',0,0],knee:['st','SS','gmax','ere','',0,0],dkn:['st','SS','gmax ere','','',0,0],fly:['st','SS','add pect','','',0,0],prop:['st','SS','rect','psoa ilia','',0,0],shx:['st','SS','dP','cuff rhom','',0,0],trix:['st','SS','triL','lat tmaj','',0,0],sideb:['st','SS','obl ql lat','gmed','',0,0],lng:['st','SS','flx','addM','gmax core',0,0],sol:['st','SS','sol','fdl','',0,0],pir:['st','SS','rotl gmax','gmed gmin','',0,0]};
// one-sided movements: the side that works (1 = the figure's index 0 side), and how much of the colour the other side keeps
const SD={};'press row curl btri hip lng quad calfw ham hams aham knee pir trix sol qset slr laq saq abd bkick onel side thor'.split(' ').forEach(k=>SD[k]=[-1,.12]);'hsit shx sideb neck'.split(' ').forEach(k=>SD[k]=[1,.12]);SD.lunge=SD.split=[1,.5];
const TY={C:'انقباض مركزي: العضلة تقصر وهي تعمل',E:'انقباض لامركزي: العضلة تطول وهي تكبح الحركة',H:'انقباض ثابت: لا يتغير طول العضلة تقريباً',S:'إطالة: العضلة تتمدد ولا تنقبض بقوة'};
// where the movement is now: step, eased progress between two poses, distance from the first pose
const where=(k,t)=>{const d=Demo.D[k],q=d.seq||[0,1],n=q.length,f=((t/d.t)%1+1)%1*n,i=Math.floor(f),u=Math.min(1,Math.max(0,(f-i-.12)/.76)),e=u*u*(3-2*u),x=X[k],h=x?x[1][i%x[1].length]:'H',mv=Math.min(1,Math.min(u,1-u)*7);return{i,n,u,e,h,mv,far:q[i]?1-e:e}};
// main 1, helper .42, stabiliser .16. A little less while lengthening, because effort for the same load is then lower.
const roles={};const role=k=>roles[k]??=(()=>{const x=X[k];if(!x)return null;const o={};[[x[4],.16,'b'],[x[3],.42,'s'],[x[2],1,'p']].forEach(([s,v,r])=>ex(s).forEach(([i,m])=>o[i]={v:m==='+'?.56:v,r,m}));return o})();
const work=(k,d,t,o={})=>{const R=role(k),st={};if(!R)return{st};const w=where(k,t),S=w.h==='S';for(const i in R){const r=R[i];let a=r.v;const o=SD[k]&&r.r!=='b';if(S){st[i]=r.r==='b'?{a:.1}:{a:2+(r.r==='p'?1:.5),o};continue}
  if(r.r!=='b'){const f=w.h==='C'?1:w.h==='E'?.72:w.h==='H'?.9:1;a*=f+(1-w.mv)*(.9-f)*.6;if(r.m==='^')a*=.62+.38*w.far;if(r.m==='_')a*=1-.38*w.far}
  st[i]={a,o,c:r.r==='p'?(w.h==='C'?w.e:w.h==='E'?1-w.e:.5):0}}
 if(R.ilio)st.lat={...st.lat,cut:1};if(o.sel&&(M[o.sel]||B[o.sel]))st[o.sel]={...st[o.sel],sel:1};return{st,t,only:SD[k]}};
window.SCI={SD,M,B,REG,G,F,X,TY,ex,role,work,where,
 list:(k,r)=>Object.entries(role(k)||{}).filter(([,v])=>v.r===r).map(([i])=>i),name:i=>M[i]?.[0]||B[i]?.[0]||i,
 by:id=>Object.keys(X).filter(k=>window.P90E?.E[k]&&['p','s'].includes(role(k)[id]?.r)).sort((a,b)=>(role(a)[id].r>role(b)[id].r?1:-1)),
 REF:[['OpenStax, Anatomy and Physiology 2e: المنشأ والمدغم والوظيفة','https://openstax.org/details/books/anatomy-and-physiology-2e'],['García-Valverde وزملاؤه، 2025: مراجعة منهجية لنشاط عضلات الرجلين في السكوات','https://doi.org/10.12800/ccd.v20i66.2261'],['Gluteus Maximus Activation, J Sports Sci Med 2020: مراجعة منهجية للألوية الكبرى','https://pmc.ncbi.nlm.nih.gov/articles/PMC7039033'],['Arghadeh وزملاؤه، 2024: مراجعة منهجية لعضلات الكتف في الضغط','https://doi.org/10.3389/fspor.2024.1385693'],['Fauth وزملاؤه: النشاط أقل في مرحلة النزول منه في الصعود','https://ojs.ub.uni-konstanz.de/cpa/article/view/4531/4218'],['Vigotsky وزملاؤه، 2018: كيف نفهم قياسات EMG وحدودها','https://doi.org/10.3389/fphys.2017.00985']]};
Demo.work=work;
}
