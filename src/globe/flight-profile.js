import { MathUtils } from 'three';
import { harbourHeight } from './harbour-flight.js';
import { valleyScale, floodplainLift } from './landmark-flight.js';
import { MAX_VALLEY_SCALE, YAMUNA_APPROACH, YAMUNA_REVEAL } from './river-courses.js';

const { smoothstep, lerp } = MathUtils;

// The cruise and the district cameras run on the same distance clock.
// An inset can change the eye height without changing the target or
// restarting the clock when the first buildings come into view.
export function flightProfile(port, river, night) {
  const plain = river && !night;
  return {
    ascentRate(d) {
      if (port) return 1-.49*smoothstep(d,1.36,1.79)*(1-smoothstep(d,2.23,2.35));
      if (night) return 1-.50*smoothstep(d,1.60,1.78)*(1-smoothstep(d,2.15,2.32));
      return 1;
    },
    descentRate(d) {
      if (port) return 1-.55*smoothstep(d,1.37,1.84);
      if (!plain) return 1;
      const basin = smoothstep(d,1.72,1.9);
      return 1-basin*(.38+.29*smoothstep(d,2.185,2.24));
    },
    pose(d,home,tilt,bearing,arriving) {
      const overhead = smoothstep(d,Math.max(1.06,home),port ? 1.94 : 2.04)**1.17;
      const vertical = lerp(tilt,Math.PI/2-.0001,overhead);
      if (port) {
        // Keep north locked to the chart until the eye tilts toward the quay.
        const yaw = lerp(bearing,port.yaw,smoothstep(d,home,1.94));
        return { overhead, pitch:vertical, yaw, lift:harbourHeight(d)-d,
          scale:1, valley:0, showDistrict:d<=2.25, sky:2.35 };
      }
      const bank = .23*smoothstep(d,1.73,1.99)*(1-smoothstep(d,2.02,2.35));
      const arrival = arriving ? smoothstep(d/home,1,2.8) : 0;
      const valley = plain ? smoothstep(d,1.70,2.10) : 0;
      const scale = valley ? valleyScale(d) : 1;
      const lift = valley ? (d+floodplainLift(d))*Math.min(MAX_VALLEY_SCALE,scale)-d : 0;
      return { overhead, pitch:vertical-bank, yaw:(bearing-.24*arrival)*(1-overhead),
        lift, scale, valley, showDistrict:valley>0 && d<=YAMUNA_REVEAL, sky:night ? 2.68 : plain ? YAMUNA_APPROACH : 2.35 };
    }
  };
}
