// Under the raised buildings, keep the live map visible across the whole
// approach. Project it onto the ground only. A full-screen dissolve here
// would paint the flat map over towers and throw a second grid across roofs.
export function harbourSurface(ground, water, uniforms, porto) {
  function patch(material, name, body) {
    const key = material.customProgramCacheKey();
    const compile = material.onBeforeCompile;
    material.customProgramCacheKey = () => key+'-'+name;
    material.onBeforeCompile = shader => {
      compile(shader);
      const land = material === ground.material;
      if (land) {
        // Sample at the foot of each hill. Sampling at the raised vertex
        // instead drags the river uphill as the camera tilts.
        shader.vertexShader = 'varying vec4 chartClip;\n' + shader.vertexShader.replace(
          '#include <project_vertex>', `#include <project_vertex>
          chartClip=projectionMatrix*modelViewMatrix*vec4(position.x,0.,position.z,1.);`);
        shader.uniforms.harbourAtlas = uniforms.atlas;
      }
      shader.uniforms.harbourAltitude = uniforms.altitude;
      shader.uniforms.harbourNight = uniforms.night;
      shader.fragmentShader = `
        ${land ? 'varying vec4 chartClip; uniform sampler2D harbourAtlas;' : ''}
        uniform float harbourAltitude, harbourNight;
      ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
        float mapped = smoothstep(1.735,1.95,harbourAltitude);
        if (mapped>0.) {
          ${body}
        }
        #include <opaque_fragment>
      `);
    };
  }
  patch(ground.material,porto?'ribeira':'battery',`
    vec2 pixel=.5+.5*chartClip.xy/max(.0001,chartClip.w);
    vec3 paving=texture2D(harbourAtlas,pixel).rgb;
    float edge=smoothstep(.33,1.14,length(terrainXZ));
    float mixGround=${porto ? '.12+.88*edge' : '.64+.36*edge'};
    // The illustrated quays include steps and terraces absent from the
    // mapped bank. Keep those surfaces solid all the way to the water.
    float wet=smoothstep(.013,.038,paving.b-paving.r)*(1.-harbourNight);
    wet*=1.-smoothstep(.86,1.33,length(terrainXZ));
    outgoingLight=mix(outgoingLight,paving*(1.-contactShade),mixGround*mapped*(1.-wet));
  `);
  patch(water,porto?'douro':'hudson',`
    vec3 surfaceTone=mix(${porto ? 'vec3(.025,.119,.158)' : 'vec3(.018,.113,.183)'},
      vec3(.004,.016,.048),harbourNight);
    outgoingLight=mix(outgoingLight,surfaceTone,mapped*.96);
  `);
}
