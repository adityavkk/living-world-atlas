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
    float fabric=(1.-smoothstep(.30,.68,r))*(.76-.33*park);
    vec3 base=mix(diffuseColor.rgb,stone*.66,fabric);
    diffuseColor.rgb=mix(base,tint,field*zone);
  }`;
