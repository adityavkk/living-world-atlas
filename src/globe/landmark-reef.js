// Reef flats below the Pitons. Water depth and patches of coral modulate
// the seabed through refraction. Keep the specular surface continuous, even
// across the shoals, and attenuate the fine sand ripples as the eye rises.
export function reefShallows(material) {
  const compile = material.onBeforeCompile;
  material.customProgramCacheKey = () => 'pitons-reef';
  material.onBeforeCompile = shader => {
    compile(shader);
    shader.fragmentShader = `
      float reefNoise(vec2 p){
        vec2 f=fract(p);
        vec4 key=dot(floor(p),vec2(23.,163.))+vec4(0.,23.,163.,186.);
        vec4 value=fract(sin(key)*1248.37);
        f=f*f*(3.-2.*f);
        return mix(mix(value.x,value.y,f.x),mix(value.z,value.w,f.x),f.y);
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 sea=waterPoint.xz;
      float shelf=length((sea-vec2(.018,.006))*vec2(.64,1.));
      if(shelf<.36) {
        float t=waveTime*.76;
        vec2 pt=sea+.00079*vec2(sin(sea.y*471.+t),cos(389.*sea.x+t));
        float b=reefNoise(pt*29.), f=reefNoise(pt*113.+2.*b);
        float c=reefNoise(pt*468.+3.*f);
        float edge=shelf+.056*(b-.5)+.018*(f-.5);
        float reef=(1.-smoothstep(.119,.187,edge))*smoothstep(.031,.064,edge);
        float coarse=smoothstep(.28,.72,f+.48*(b-.5)+.29*(c-.5));
        vec3 lagoon=mix(vec3(.065,.63,.54),vec3(.007,.28,.27),coarse);
        lagoon*=.78+.37*c;
        float shoal=1.-smoothstep(.043,.174,edge);
        diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.025,.54,.49),.84*shoal);
        diffuseColor.rgb=mix(diffuseColor.rgb,lagoon,.82*reef);
        float surf=1.-smoothstep(.0,.005,abs(edge-.14+.0019*sin(t)));
        diffuseColor.rgb+=.32*surf*smoothstep(.42,.73,c+.2*b);
      }`);
  };
}
