// Draw boulevards and pedestrian streets directly on the same triangles
// as the terrain. Widths and orientations correspond to district lots.
export function precinctPlan(id,style,landmark,phase) {
  const name=landmark.name;
  const lanes=/hanoi|jeddah|baščaršija|doha|tbilisi|shangani|rauma|old quarter|old bazaar/i.test(name);
  const gardens=/chișinău|minsk|tartu|belgrade|dhaka|nicosia|plovdiv|berlin/i.test(name);
  const civic=/skanderbeg|lviv|riga|warsaw|forum|trinity college|prado|opera theatre|stockholm|bruges|libertà/i.test(name);
  const bridge=id.endsWith('_bridge');
  const avenue=/taipei|dubai|kuala lumpur|astana|singapore|petronas/i.test(name);
  const street=style==='skyline'?.164:style==='yemeni'?.104:.116;
  const angle=bridge || civic || avenue ? 0 : Math.sin(phase)*.46;
  const type=lanes?0:gardens?1:civic?2:bridge?3:avenue?4:5;
  return [Math.cos(angle),Math.sin(angle),type,street];
}

export const precinctPaving=`
  {
    vec2 q=mat2(plan.x,plan.y,-plan.y,plan.x)*p;
    vec2 grid=abs(mod(p,plan.w)-.5*plan.w);
    float field=1.-smoothstep(.38,.66,r);
    float alley=min(grid.x,grid.y);
    float margin=abs(q.x)-.116;
    float side=abs(q.y)-.153;
    float court=max(margin,side);
    float off=abs(abs(q.x)-.128);
    float u=max(.0007,length(fwidth(p))*.64);
    float pave=1.-smoothstep(.005-u,.008+u,alley);
    float lines=abs(q.x);
    float promenade=0.;
    vec3 stone=vec3(.52,.416,.312);
    if(plan.z<.5){
      lines=min(abs(q.x+.026*sin(15.*q.y)),abs(q.y+.029*sin(26.*q.x)));
      court=max(margin-.031,side+.02);
      stone=vec3(.64,.476,.314);
    } else if(plan.z<1.5){
      lines=min(off,min(abs(q.y-.147),abs(q.y+.142)));
      lines=min(lines,abs(abs(q.x)-.59*abs(q.y))*.84);
      court=max(margin+.029,side+.054);
      stone=vec3(.73,.60,.40);
    } else if(plan.z<2.5) {
      lines=min(min(abs(p.x),abs(p.y-.11)),abs(p.x+.77*p.y+.13));
      court=max(margin-.056,side-.026);
      promenade=.38*(1.-smoothstep(.001,.0025+u,abs(max(margin-.043,side-.012))));
    } else if(plan.z<3.5) {
      lines=min(abs(p.y),abs(abs(p.x)-.158));
      court=abs(p.y)-.017;
      stone=vec3(.42,.386,.348);
    } else if(plan.z<4.5) {
      lines=min(abs(p.x),abs(p.y-.136));
      court=max(margin-.011,side+.038);
      stone=vec3(.33,.35,.382);
    } else {
      lines=min(abs(q.x+.028*sin(q.y*12.)),min(abs(q.y+.133),abs(q.y-.157)));
      court=max(margin-.019,side+.048);
    }
    float plaza=1.-smoothstep(-u,u,court);
    float lane=1.-smoothstep(.008-u,.013+u,lines);
    float edge=1.-smoothstep(.0005,.0025+u,abs(alley-.011));
    vec3 tint=mix(vec3(.255,.237,.214),stone,plaza);
    tint=mix(tint,stone*1.17,edge*.24+promenade);
    float bridge=1.-step(.25,abs(plan.z-3.));
    float park=1.-step(.25,abs(plan.z-1.));
    float zone=max(max(.78*pave*(1.-bridge),.95*plaza),.86*lane);
    float fabric=(1.-smoothstep(.21,.49,r))*(.68-.38*park);
    vec3 base=mix(diffuseColor.rgb,stone*.66,fabric);
    diffuseColor.rgb=mix(base,tint,field*zone);
    // The park paths have pale limestone edging and retain turf between them.
    float verge=smoothstep(.014,.021,lines)*(1.-plaza)*park*(1.-pave);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.287,.089),verge*field*.68);
  }`;

// Large cut-stone bands stay legible from above. Inside them the pavers
// resolve into alternating courses and fan-shaped setts at walking height.
export const squareInlay = `
  {
    vec2 q=mat2(plan.x,plan.y,-plan.y,plan.x)*p;
    float pixel=max(.0001,length(fwidth(q)));
    float court=1.-smoothstep(.137,.176,max(abs(q.x),abs(q.y)*.92));
    float formal=1.-step(.3,abs(plan.z-2.));
    float park=1.-step(.3,abs(plan.z-1.));
    vec2 tile=q*vec2(18.,21.);
    vec2 panel=abs(fract(tile+.5)-.5);
    float border=max(panel.x,panel.y);
    float w=min(.13,pixel*12.);
    float band=smoothstep(.414-w,.414+w,border);
    float trim=1.-smoothstep(.009,.018+w,abs(.37-border));
    float diamond=1.-smoothstep(.092-w,.107+w,panel.x+panel.y);
    float inset=mix(1.,.55,band)+.19*trim-.32*diamond;
    vec3 pavement=diffuseColor.rgb;
    pavement=mix(pavement,pavement*vec3(.76,.88,1.04),.52+.3*formal);
    float join=abs(length(vec2(panel.x,panel.y+.13))-.5);
    float arc=1.-smoothstep(.014,.028+w,join);
    float coursing=1.-smoothstep(.0014,.0045,pixel);
    vec2 key=floor(tile+.5);
    float alternate=mod(key.x+key.y,2.);
    vec3 inlay=pavement*mix(.94,1.065,alternate)*inset;
    inlay*=1.-.34*arc*coursing;
    vec2 dist=abs(abs(q)-vec2(.113,.123));
    float frame=1.-smoothstep(.001,.002+pixel,min(dist.x,dist.y));
    inlay=mix(inlay,vec3(.74,.61,.42),frame*.6);
    float pavedArea=1.-smoothstep(.01,.06,diffuseColor.g-diffuseColor.r);
    diffuseColor.rgb=mix(diffuseColor.rgb,inlay,court*pavedArea*(.74+.22*formal-.28*park));
  }`;
