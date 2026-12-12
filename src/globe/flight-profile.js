import { MathUtils } from 'three';
import { harbourHeight, paris } from './harbour-flight.js';
import { valleyScale, floodplainLift } from './landmark-flight.js';
import { MAX_VALLEY_SCALE, YAMUNA_APPROACH, YAMUNA_REVEAL } from './river-courses.js';

const { smoothstep, lerp } = MathUtils;

// The cruise and the district cameras run on the same distance clock.
// An inset can change the eye height without changing the target or
// restarting the clock when the first buildings come into view.
export function flightProfile(port, river, night, bay = false) {
  const plain = river && !night;
  return {
    ascentRate(d) {
      // Spend more of the pullback over the quays, where a small
      // step in distance spans an entire neighbourhood.
      if (port===paris) return 1-.60*smoothstep(d,1.43,1.76)
        +.15*smoothstep(d,1.92,2.075)+.45*smoothstep(d,2.23,2.35);
      if (port) return 1-.49*smoothstep(d,1.36,1.79)*(1-smoothstep(d,2.23,2.35));
      if (night) return 1-.50*smoothstep(d,1.60,1.78)*(1-smoothstep(d,2.15,2.32));
      return 1;
    },
    descentRate(d) {
      if (port === paris) return 1+.18*(1-smoothstep(d,1.,1.32))-
        .51*smoothstep(d,1.63,1.84)*(1-.66*smoothstep(d,2.2,2.35));
      if (port) return 1-.55*smoothstep(d,1.37,1.84);
      if (bay) return 1-.41*smoothstep(d,1.7,1.98)*(1.-smoothstep(d,2.17,2.31));
      if (!plain) return 1;
      const basin = smoothstep(d,1.72,1.9);
      return 1-basin*(.38+.29*smoothstep(d,2.185,2.24));
    },
    pose(d,home,tilt,bearing,arriving) {
      const overhead = smoothstep(d,Math.max(1.06,home),port ? 1.94 : bay ? 2.47 : 2.04)**1.17;
      const vertical = lerp(tilt,Math.PI/2-.0001,overhead);
      if (port) {
        // Keep north locked to the chart until the eye tilts toward the quay.
        const delta = port.yaw-bearing;
        const turn = port === paris ? Math.atan2(Math.sin(delta),Math.cos(delta)) : delta;
        const yaw = bearing + turn*smoothstep(d,home,1.94);
        // Once the last blocks are gone only the globe needs to keep
        // climbing. Keep the local eye inside its far clipping plane.
        const height = harbourHeight(d,port);
        // Centre on the tower before the lift begins. Otherwise setting
        // the eye radius for the first time also drops the focus offset.
        const focus = port === paris ? lerp(overhead,1,smoothstep(d,1.4,1.71)) : overhead;
        return { overhead:focus, pitch:vertical, yaw, lift:(port === paris ? Math.min(80,height) : height)-d,
          scale:1, valley:0, showDistrict:d<=(port === paris ? 2.055 : 2.25), sky:2.35 };
      }
      const bank = .23*smoothstep(d,1.73,1.99)*(1-smoothstep(d,2.02,2.35));
      const arrival = arriving ? smoothstep(d/home,1,2.8) : 0;
      const valley = plain ? smoothstep(d,1.70,2.10) : 0;
      const scale = valley ? valleyScale(d) : 1;
      const lift = valley ? (d+floodplainLift(d))*Math.min(MAX_VALLEY_SCALE,scale)-d : 0;
      return { overhead, pitch:vertical-bank, yaw:(bearing-.24*arrival)*(1-overhead),
        lift, scale, valley, showDistrict:bay ? d<2.17 : valley>0 && d<=YAMUNA_REVEAL, sky:night ? 2.68 : plain ? YAMUNA_APPROACH : 2.35 };
    }
  };
}
