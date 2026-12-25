// Calisthenics movements for the 3D man: easier push-ups, the low bar row, bench and parallel bar work, first skills.
{
const D=Demo.D,A=Demo.A,fr=[.42,.47,.5];
const hi={S:[.415,.58,0],H:[-.054,.409,0],hd:[.655,.63,0],fl:[-.9,.1,.09],fr:[-.9,.1,-.09],hl:[.42,.04,.27],hr:[.42,.04,-.27]},dn={...hi,S:[.493,.24,0],H:[-.004,.19,0],hd:[.733,.29,0]},kt={S:[.415,.575,0],H:[-.002,.30,0],hd:[.65,.65,0],fl:[-.66,.38,.08],fr:[-.66,.38,-.08],hl:[.42,.04,.27],hr:[.42,.04,-.27]},kd={...kt,S:[.52,.25,0],H:[.04,.165,0],hd:[.765,.29,0]},
wide=p=>({...p,fl:[-.86,.1,.36],fr:[-.86,.1,-.36]}),near=p=>({...p,hl:[.43,.04,.045],hr:[.43,.04,-.045]}),two=(p,x,y,z)=>({...p,hl:[x,y,z],hr:[x,y,-z]}),up=[.5,.2,1];
const low=[[[-.42,1.09,-.62],[-.42,1.09,.62],.018,fr],[[-.42,0,-.62],[-.42,1.09,-.62],.022,fr],[[-.42,0,.62],[-.42,1.09,.62],.022,fr],[[-.62,.012,-.62],[-.22,.012,-.62],.02,fr],[[-.62,.012,.62],[-.22,.012,.62],.02,fr]],
rowp=(z,x)=>[two({S:[-.42,.5,0],H:[.06,.41,0],hd:[-.66,.56,0],fl:[.5,.07,.1],fr:[.5,.07,-.1]},x,1.012,z),two({S:[-.36,.88,0],H:[.07,.63,0],hd:[-.57,1.02,0],fl:[.5,.07,.1],fr:[.5,.07,-.1]},x,1.012,z)],
seat=[['bench',[-.27,0,0],{x:[0,0,1],z:[-1,0,0]}]],dip=[two({H:[.0,.45,0],S:[-.09,.95,0],hd:[-.05,1.2,0],fl:[.79,.1,.09],fr:[.79,.1,-.09]},-.2,.445,.23),two({H:[.09,.2,0],S:[-.02,.69,0],hd:[.02,.94,0],fl:[.79,.1,.09],fr:[.79,.1,-.09]},-.2,.445,.23)],bars=D.i_dip.gear;
// hands: hs is where the fingers point, hu where the palm faces; over = overhand on a bar, under = underhand, par = on parallel bars, flat = resting on a bench
const over={hs:[0,1,0],hu:[1,0,0]},under={hs:[0,1,0],hu:[-1,0,0]},par={hs:[.1,-.35,.9],hu:[0,-1,-.35],hc:1.15},rest={hs:[1,-.12,0],hu:[0,-1,0],hc:.5},
low1=(k,dx,g)=>{const d=D[k];Object.assign(d,g);d.P=d.P.map((p,i)=>{const y=v=>[v[0],v[1]-(i?.045:.06),v[2]],o={...p};for(const j of['S','H','hd','fl','fr'])if(o[j])o[j]=y(o[j]);for(const j of['hl','hr'])o[j]=[o[j][0]+dx,o[j][1]-.075,o[j][2]];return o})};
low1('i_pull',-.03,over);low1('i_leg',-.03,over);low1('f_hang',-.03,over);low1('i_chin',.03,under);
{const d=D.i_dip;Object.assign(d,par);d.P=d.P.map(p=>{const u=v=>[v[0],v[1]+.05,v[2]],o={...p};for(const j of['S','H','fl','fr','hd'])if(o[j])o[j]=u(o[j]);o.hl=[.04,1.135,.225];o.hr=[.04,1.135,-.225];return o})}
Object.assign(D,{
ck_ng:{yaw:.5,t:4.6,ep:[-.6,.2,1],kp:[0,-1,0],tuck:1,P:[wide(hi),wide(dn)]},
ck_hf:{yaw:.5,t:2.6,ep:[-.6,.2,1],kp:[0,-1,0],tuck:1,P:[wide(hi),wide({...hi,S:[.455,.42,0],H:[-.03,.30,0],hd:[.695,.47,0]})]},
ck_kp:{yaw:.5,t:3,ep:[-.6,.2,1],kp:[0,-1,0],P:[kt,kd]},
ck_kd:{yaw:.5,t:3,ep:[-.9,.2,.9],kp:[0,-1,0],P:[near(kt),near(kd)]},
ck_aw:{yaw:.55,t:3,gp:1,...over,ep:[.2,-.8,1],kp:[.3,1,.1],rods:low,P:rowp(.36,-.45)},
ck_an:{yaw:.55,t:3,gp:1,...under,ep:[.5,-1,.2],kp:[.3,1,.1],rods:low,P:rowp(.17,-.39)},
ck_db:{yaw:.55,t:3,...rest,ep:[-1,.2,.1],kp:[0,1,0],gear:seat,rods:[],P:dip},
ck_kr:{yaw:.5,t:3,gp:1,...par,ep:[-1,.1,.25],kp:[1,.4,.1],gear:bars,rods:D.i_dip.rods,P:[two({H:[0,1.17,0],S:[.04,1.67,0],fl:[-.06,.32,.07],fr:[-.06,.32,-.07]},.04,1.135,.225),two({H:[.03,1.18,0],S:[0,1.67,0],fl:[.4,.83,.07],fr:[.4,.83,-.07]},.04,1.135,.225)]},
ck_ls:{yaw:.5,t:4,gp:1,...par,ep:[-1,.1,.25],kp:[.2,1,.1],gear:bars,rods:D.i_dip.rods,P:[0,.02].map(d=>two({H:[.02,1.17+d,0],S:[-.03,1.67+d,0],fl:[.88,1.19+d*2,.06],fr:[.88,1.19+d*2,-.06]},.04,1.135,.225))},
ck_tk:{yaw:.35,t:4,ep:[0,-.2,1],kp:[-.4,1,0],P:[0,.018].map(d=>two({H:[.05,.12,0],S:[-.41,.25+d,0],hd:[-.62,.38+d,0],fl:[.5,.56,.06],fr:[.5,.56,-.06]},.08,.2+d,.25))},
ck_cr:{yaw:.35,t:3,ep:[.2,.6,1],kp:[0,1,0],P:[{H:[.05,.12,0],S:[-.45,.13,0],hd:[-.7,.15,0],fl:[.46,.07,.12],fr:[.46,.07,-.12],hl:[-.63,.2,.14],hr:[-.63,.2,-.14]},{H:[.05,.12,0],S:[-.38,.34,0],hd:[-.54,.53,0],fl:[.46,.07,.12],fr:[.46,.07,-.12],hl:[-.46,.52,.14],hr:[-.46,.52,-.14]}]},
ck_sj:{yaw:.4,t:3.2,seq:[0,1,2,3],ep:[-1,0,.6],kp:[1,-.1,0],P:[[.55,.3,.07,-.5,.14],[1.08,.12,.33,-.16,.33],[.55,-.5,.14,.3,.07],[1.08,-.16,.33,.12,.33]].map(([y,a,ay,b,by])=>two({H:[-.1,y,0],S:[-.07,y+.5,0],fl:[a,ay,.12],fr:[b,by,-.12]},.12,y+.3,.24))},
ck_bx:{yaw:.4,t:4,ep:[-.6,.2,1],kp:[0,-1,0],toe:'d',gear:[['bench',[-.8,0,0],{x:[0,0,1],z:[-1,0,0]}]],rods:[],P:[0,.012].map(d=>two({H:[-.05,1.02+d,0],S:[.1,.56,0],hd:[.12,.31,0],fl:[-.7,.52,.1],fr:[-.7,.52,-.1]},.13,.04,.22))},
ck_sp:{yaw:1,t:3,gp:1,...over,ep:[0,-.4,1],kp:[1,-1,0],gear:D.f_hang.gear,rods:D.f_hang.rods,P:[0,.075].map(y=>two({H:[0,1.09+y,0],S:[0,1.6+y,0],hd:[.02,1.85+y*1.2,0],fl:[-.05,.27+y,.08],fr:[-.05,.27+y,-.08]},-.03,2.245,.27))},
ck_sh:{yaw:.1,t:4,ep:[0,0,-1],kp:[0,0,1],P:[0,.014].map(d=>({S:[.41,.62+d,0],H:[-.04,.43+d,0],hd:[.64,.7+d,0],fl:[-.87,.17,0],fr:[-.87,.07,0],hz:[0,1,0],sz:[0,1,0],hr:[.45,.04,0],hl:[.42,1.32+d,0]}))},
ck_fg:{yaw:.7,t:4,ep:[-.7,.3,.9],kp:[1,-.5,1],toe:'d',P:[0,.012].map(d=>two({H:[-.13,.66+d,0],S:[.24,.42+d,0],hd:[.47,.4+d,0],fl:[-.3,.3+d,.09],fr:[-.3,.3+d,-.09],kpl:[1,-.5,1.1],kpr:[1,-.5,-1.1]},.17,.04,.21))}
});
for(const[k,a]of Object.entries({ck_ng:'pec tri|dA abs',ck_hf:'pec tri|dA abs',ck_kp:'pec tri|dA abs',ck_kd:'tri|pec dA',ck_aw:'lat trap|bic dP',ck_an:'lat bic|trap',ck_db:'tri|dA pec',ck_kr:'abs flex|tri lat',ck_ls:'abs flex|tri quad',ck_tk:'abs|flex ob',ck_cr:'abs|ob',ck_sj:'quad glu|ham calf',ck_bx:'dA tri|trap abs',ck_sp:'lat trap|fore',ck_sh:'ob|gmed dL',ck_fg:'dA abs|tri fore'}))A[k]=a;
}
