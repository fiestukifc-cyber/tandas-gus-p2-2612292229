"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5065],{5065(G,E,y){y.r(E),y.d(E,{fractalNoise:()=>J});var b=y(9728),x=y(7191),f=y(8197),h=y(4075),w=y(3947),l=`#version 300 es
precision highp float;
precision highp int;

in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform vec2 uResolution;
uniform vec2 uOffset;
uniform float uScale;
uniform float uComplexity;
uniform float uEvolution;
uniform float uSubInfluence;
uniform float uSubScaling;
uniform float uContrast;
uniform float uBrightness;
uniform float uAmount;
uniform float uCycle;
uniform uint uSeed;
uniform int uFractalType;
uniform int uNoiseType;
uniform bool uInvert;
uniform bool uCycleEvolution;

${x.t}

float layer(vec2 p, float z, uint seed) {
  if (!uCycleEvolution) return valueNoise(vec3(p, uEvolution + z), seed);
  float t = mod(uEvolution, uCycle);
  return mix(valueNoise(vec3(p, t + z), seed), valueNoise(vec3(p, t - uCycle + z), seed), t / uCycle);
}

float shape(float n) {
  float s = 2.0 * n - 1.0;
  if (uFractalType == 1) return 1.0 - s * s;
  if (uFractalType == 2) return 1.0 - abs(s);
  if (uFractalType == 3) return (1.0 - abs(s)) * (1.0 - abs(s));
  if (uFractalType == 8) {
    float distance = clamp(abs(s) / 0.12, 0.0, 1.0);
    return 1.0 - distance * distance;
  }
  return n;
}

void main() {
  vec4 source = texture(uSource, vUv);
  if (source.a == 0.0 || uAmount == 0.0) {
    fragColor = source;
    return;
  }
  // Use exact pixel centers so block noise stays stable at cell boundaries.
  vec2 pixel = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y);
  vec2 base = (pixel - uResolution * 0.5 - uOffset) / uScale;
  float sum = 0.0;
  float norm = 0.0;
  float amplitude = 1.0;
  float frequency = 1.0;
  float best = 0.0;
  for (int octave = 0; octave < 20; octave++) {
    float weight = clamp(uComplexity - float(octave), 0.0, 1.0);
    if (weight == 0.0 || amplitude == 0.0) break;
    vec2 p = base * frequency;
    float z = float(octave) * 7.31;
    uint seed = (uSeed ^ 0x51edu) + uint(octave);
    if (uFractalType >= 4 && uFractalType <= 6) {
      float a = layer(p * 0.5, z + 3.1, seed ^ 0x55u) - 0.5;
      if (uFractalType == 5) {
        float angle = a * 3.0;
        p = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * p;
      } else {
        float b = layer(p * 0.5, z + 5.7, seed ^ 0xaau) - 0.5;
        float strength = uFractalType == 6 ? 0.5 + float(octave) * 0.35 : 1.0;
        p += vec2(a, b) * 1.5 * strength;
      }
    }
    float n = shape(layer(p, z, seed));
    // Fade fractional octaves in for Max too, so animating complexity is continuous.
    best = max(best, n * amplitude * weight);
    sum += n * amplitude * weight;
    norm += amplitude * weight;
    amplitude *= uSubInfluence;
    frequency /= uSubScaling;
  }
  float noise = uFractalType == 7 ? best : sum / norm;
  noise = clamp((noise - 0.5) * uContrast + 0.5 + uBrightness, 0.0, 1.0);
  if (uInvert) noise = 1.0 - noise;
  fragColor = vec4(mix(source.rgb, vec3(noise) * source.a, uAmount), source.a);
}
`,v=`
${b.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { size: vec2f, offset: vec2f, scale: f32, complexity: f32, evolution: f32, subInfluence: f32, subScaling: f32, contrast: f32, brightness: f32, amount: f32, cycle: f32, seed: u32, fractalType: f32, noiseType: f32, invert: f32, cycleEvolution: f32, }
fn noiseType() -> i32 { return i32(params.noiseType); }
${x.I}
fn layer(p: vec2f,z: f32,seed: u32) -> f32 {
  if(params.cycleEvolution==0.0) { return valueNoise(vec3f(p,params.evolution+z),seed); }
  let t=params.evolution-floor(params.evolution/params.cycle)*params.cycle;
  return mix(valueNoise(vec3f(p,t+z),seed),valueNoise(vec3f(p,t-params.cycle+z),seed),t/params.cycle);
}
fn shape(n: f32) -> f32 {
  let s=2.0*n-1.0;
  if(params.fractalType==1.0) { return 1.0-s*s; }
  if(params.fractalType==2.0) { return 1.0-abs(s); }
  if(params.fractalType==3.0) { return (1.0-abs(s))*(1.0-abs(s)); }
  if(params.fractalType==8.0) { let distance=clamp(abs(s)/0.12,0.0,1.0); return 1.0-distance*distance; }
  return n;
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let color=textureSampleLevel(source,sourceSampler,input.uv,0);
  if(color.a==0.0 || params.amount==0.0) { return color; }
  let pixel=input.position.xy;
  let base=(pixel-params.size*0.5-params.offset)/params.scale;
  var sum=0.0; var norm=0.0; var amplitude=1.0; var frequency=1.0; var best=0.0;
  for(var octave=0;octave<20;octave++) {
    let weight=clamp(params.complexity-f32(octave),0.0,1.0);
    if(weight==0.0 || amplitude==0.0) { break; }
    var p=base*frequency;
    let z=f32(octave)*7.31;
    let seed=(params.seed ^ 0x51edu)+u32(octave);
    if(params.fractalType>=4.0 && params.fractalType<=6.0) {
      let a=layer(p*0.5,z+3.1,seed ^ 0x55u)-0.5;
      if(params.fractalType==5.0) {
        let angle=a*3.0;
        p=mat2x2f(vec2f(cos(angle),sin(angle)),vec2f(-sin(angle),cos(angle)))*p;
      } else {
        let b=layer(p*0.5,z+5.7,seed ^ 0xaau)-0.5;
        let strength=select(1.0,0.5+f32(octave)*0.35,params.fractalType==6.0);
        p += vec2f(a,b)*1.5*strength;
      }
    }
    let n=shape(layer(p,z,seed));
    best=max(best,n*amplitude*weight); sum += n*amplitude*weight; norm += amplitude*weight;
    amplitude *= params.subInfluence; frequency /= params.subScaling;
  }
  var noise=select(sum/norm,best,params.fractalType==7.0);
  noise=clamp((noise-0.5)*params.contrast+0.5+params.brightness,0.0,1.0);
  if(params.invert!=0.0) { noise=1.0-noise; }
  return vec4f(mix(color.rgb,vec3f(noise)*color.a,params.amount),color.a);
}

`,{createEffect:n,createWebGL2ContextError:u}=w.Internals,s="basic",m="soft-linear",_=100,U=6,S=0,o=1,d=0,T=0,C=0,p=.7,O=.56,N=!1,A=1,F=0,z=!1,B=1,P=["basic","turbulent-smooth","turbulent-basic","turbulent-sharp","dynamic","dynamic-twist","dynamic-progressive","max","strings"],R=["block","linear","soft-linear","spline"],X={fractalType:{type:"enum",variants:{basic:{},"turbulent-smooth":{},"turbulent-basic":{},"turbulent-sharp":{},dynamic:{},"dynamic-twist":{},"dynamic-progressive":{},max:{},strings:{}},default:s,description:"Fractal type"},noiseType:{type:"enum",variants:{block:{},linear:{},"soft-linear":{},spline:{}},default:m,description:"Noise type"},scale:{type:"number",min:1,max:1e3,step:1,default:_,description:"Scale",hiddenFromList:!1},complexity:{type:"number",min:1,max:20,step:.1,default:U,description:"Complexity",hiddenFromList:!1},evolution:{type:"rotation-degrees",step:1,default:S,description:"Evolution"},contrast:{type:"number",min:0,max:10,step:.01,default:o,description:"Contrast",hiddenFromList:!1},brightness:{type:"number",min:-1,max:1,step:.01,default:d,description:"Brightness",hiddenFromList:!1},offsetX:{type:"number",step:1,default:T,description:"Offset X",hiddenFromList:!1},offsetY:{type:"number",step:1,default:C,description:"Offset Y",hiddenFromList:!1},subInfluence:{type:"number",min:0,max:1,step:.01,default:p,description:"Sub influence",hiddenFromList:!1},subScaling:{type:"number",min:.1,max:1,step:.01,default:O,description:"Sub scaling",hiddenFromList:!1},cycleEvolution:{type:"boolean",default:N,description:"Cycle evolution"},cycle:{type:"number",min:1,max:100,step:1,integer:!0,default:A,description:"Cycle length",hiddenFromList:!1},seed:{type:"number",min:0,max:4294967295,step:1,integer:!0,default:F,description:"Seed",hiddenFromList:!1},invert:{type:"boolean",default:z,description:"Invert"},amount:{type:"number",min:0,max:1,step:.01,default:B,description:"Amount",hiddenFromList:!1}},I=t=>({fractalType:t.fractalType??s,noiseType:t.noiseType??m,scale:t.scale??_,complexity:t.complexity??U,evolution:t.evolution??S,contrast:t.contrast??o,brightness:t.brightness??d,offsetX:t.offsetX??T,offsetY:t.offsetY??C,subInfluence:t.subInfluence??p,subScaling:t.subScaling??O,cycleEvolution:t.cycleEvolution??N,cycle:t.cycle??A,seed:t.seed??F,invert:t.invert??z,amount:t.amount??B}),$=t=>{(0,h.db)(t,"Fractal noise"),(0,f.FC)(t.scale,"scale"),(0,f.FC)(t.complexity,"complexity"),(0,f.FC)(t.evolution,"evolution"),(0,f.FC)(t.contrast,"contrast"),(0,f.FC)(t.brightness,"brightness"),(0,f.FC)(t.offsetX,"offsetX"),(0,f.FC)(t.offsetY,"offsetY"),(0,f.FC)(t.subInfluence,"subInfluence"),(0,f.FC)(t.subScaling,"subScaling"),(0,h.fX)(t.cycleEvolution,"cycleEvolution"),(0,f.FC)(t.cycle,"cycle"),(0,f.FC)(t.seed,"seed"),(0,h.fX)(t.invert,"invert"),(0,f.FC)(t.amount,"amount");const e=I(t);if(t.fractalType!==void 0&&!P.includes(t.fractalType))throw new TypeError("Invalid fractalType: "+JSON.stringify(t.fractalType));if(t.noiseType!==void 0&&!R.includes(t.noiseType))throw new TypeError("Invalid noiseType: "+JSON.stringify(t.noiseType));if(e.scale<1)throw new TypeError('"scale" must be at least 1');if(e.complexity<1||e.complexity>20)throw new TypeError('"complexity" must be between 1 and 20');if(e.subScaling<.1||e.subScaling>1)throw new TypeError('"subScaling" must be between 0.1 and 1');if(!Number.isInteger(e.cycle)||e.cycle<1||e.cycle>65535)throw new TypeError('"cycle" must be an integer between 1 and 65535');if(!Number.isInteger(e.seed)||e.seed<0||e.seed>4294967295)throw new TypeError('"seed" must be an unsigned 32-bit integer');(0,f.XP)(e.contrast,"contrast"),(0,f.yk)(e.subInfluence,"subInfluence"),(0,f.yk)(e.amount,"amount")},Y=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,V=(t,e,g)=>{const c=t.createShader(e);if(!c)throw new Error("Failed to create WebGL shader");if(t.shaderSource(c,g),t.compileShader(c),!t.getShaderParameter(c,t.COMPILE_STATUS)){const r=t.getShaderInfoLog(c);throw t.deleteShader(c),new Error(`FractalNoise shader compile failed: ${r??"(no log)"}`)}return c},k=(t,e,g)=>{const c=t.createProgram();if(!c)throw new Error("Failed to create WebGL program");if(t.attachShader(c,e),t.attachShader(c,g),t.linkProgram(c),!t.getProgramParameter(c,t.LINK_STATUS)){const r=t.getProgramInfoLog(c);throw t.deleteProgram(c),new Error(`FractalNoise program link failed: ${r??"(no log)"}`)}return c},H=t=>{const e=t.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw u("fractal noise effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const g=V(e,e.VERTEX_SHADER,Y),c=V(e,e.FRAGMENT_SHADER,l),r=k(e,g,c);e.deleteShader(g),e.deleteShader(c);const L=e.createVertexArray();if(!L)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(L);const a=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),i=e.createBuffer();if(!i)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,a,e.STATIC_DRAW);const M=e.getAttribLocation(r,"aPos"),W=e.getAttribLocation(r,"aUv");e.enableVertexAttribArray(M),e.vertexAttribPointer(M,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(W),e.vertexAttribPointer(W,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const D=e.createTexture();if(!D)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:r,vao:L,vbo:i,texture:D,uSource:e.getUniformLocation(r,"uSource"),uResolution:e.getUniformLocation(r,"uResolution"),uOffset:e.getUniformLocation(r,"uOffset"),uFractalType:e.getUniformLocation(r,"uFractalType"),uNoiseType:e.getUniformLocation(r,"uNoiseType"),uScale:e.getUniformLocation(r,"uScale"),uComplexity:e.getUniformLocation(r,"uComplexity"),uEvolution:e.getUniformLocation(r,"uEvolution"),uContrast:e.getUniformLocation(r,"uContrast"),uBrightness:e.getUniformLocation(r,"uBrightness"),uSubInfluence:e.getUniformLocation(r,"uSubInfluence"),uSubScaling:e.getUniformLocation(r,"uSubScaling"),uCycleEvolution:e.getUniformLocation(r,"uCycleEvolution"),uCycle:e.getUniformLocation(r,"uCycle"),uSeed:e.getUniformLocation(r,"uSeed"),uInvert:e.getUniformLocation(r,"uInvert"),uAmount:e.getUniformLocation(r,"uAmount")}},J=n({type:"remotion/fractal-noise",label:"fractalNoise()",documentationLink:"https://www.remotion.dev/docs/effects/fractal-noise",calculateKey:t=>{const e=I(t);return`fractal-noise-${JSON.stringify(e)}`},implementations:{webgpu:w.Internals.createEffectImplementation({setup:t=>(0,b.DS)(t,"index"),apply:({source:t,width:e,height:g,params:c,state:r,gpuDevice:L})=>{if(!L)throw new Error("A WebGPU device is required for the index effect");const a=I(c),i=new Float32Array([e,g,a.offsetX,a.offsetY,a.scale,a.complexity,a.evolution/360,a.subInfluence,a.subScaling,a.contrast,a.brightness,a.amount,a.cycle,0,P.indexOf(a.fractalType),R.indexOf(a.noiseType),a.invert?1:0,a.cycleEvolution?1:0,0,0]);new Uint32Array(i.buffer)[13]=a.seed,(0,b.UI)({state:r,source:t,width:e,height:g,device:L,shader:v,uniformData:i})},cleanup:b.Gl}),webgl2:w.Internals.createEffectImplementation({setup:t=>H(t),apply:({source:t,width:e,height:g,params:c,state:r,flipSourceY:L})=>{const a=I(c),{gl:i,program:M,texture:W,vao:D}=r;i.viewport(0,0,e,g),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,W),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,t),i.useProgram(M),r.uSource&&i.uniform1i(r.uSource,0),r.uResolution&&i.uniform2f(r.uResolution,e,g),r.uOffset&&i.uniform2f(r.uOffset,a.offsetX,a.offsetY),r.uFractalType&&i.uniform1i(r.uFractalType,P.indexOf(a.fractalType)),r.uNoiseType&&i.uniform1i(r.uNoiseType,R.indexOf(a.noiseType)),r.uScale&&i.uniform1f(r.uScale,a.scale),r.uComplexity&&i.uniform1f(r.uComplexity,a.complexity),r.uEvolution&&i.uniform1f(r.uEvolution,a.evolution/360),r.uContrast&&i.uniform1f(r.uContrast,a.contrast),r.uBrightness&&i.uniform1f(r.uBrightness,a.brightness),r.uSubInfluence&&i.uniform1f(r.uSubInfluence,a.subInfluence),r.uSubScaling&&i.uniform1f(r.uSubScaling,a.subScaling),r.uCycleEvolution&&i.uniform1i(r.uCycleEvolution,a.cycleEvolution?1:0),r.uCycle&&i.uniform1f(r.uCycle,a.cycle),r.uSeed&&i.uniform1ui(r.uSeed,a.seed),r.uInvert&&i.uniform1i(r.uInvert,a.invert?1:0),r.uAmount&&i.uniform1f(r.uAmount,a.amount),i.bindVertexArray(D),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:t,program:e,vao:g,vbo:c,texture:r})=>{t.deleteTexture(r),t.deleteBuffer(c),t.deleteProgram(e),t.deleteVertexArray(g)}})},schema:X,validateParams:$})},4075(G,E,y){y.d(E,{b3:()=>f,c1:()=>x,db:()=>b,fX:()=>w,gu:()=>h});var b=(l,v)=>{if(l===null||typeof l!="object")throw new TypeError(`${v} effect requires a parameters object, but got ${JSON.stringify(l)}`)},x=(l,v)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${v}" must be a finite number, but got ${JSON.stringify(l)}`)},f=(l,v)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${v}" must be a non-empty string, but got ${JSON.stringify(l)}`)},h=(l,v)=>{l!==void 0&&f(l,v)},w=(l,v)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${v}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(G,E,y){y.d(E,{DS:()=>w,Gl:()=>l,JR:()=>f,UI:()=>v,fH:()=>h});var b=new WeakMap,x=new WeakSet,f=({device:n,key:u,create:s})=>{if(x.has(n))throw new Error("Cannot create WebGPU resources with a lost device");let m=b.get(n);if(!m){m=new Map,b.set(n,m);const U=m;n.lost.then(()=>{x.add(n),U.clear(),b.delete(n)})}if(m.has(u))return m.get(u);const _=s();return m.set(u,_),_},h=`
struct VertexOutput {
	@builtin(position) position: vec4f,
	@location(0) uv: vec2f,
}

@vertex fn vertex(@builtin(vertex_index) index: u32) -> VertexOutput {
	let positions = array<vec2f, 3>(vec2f(-1, -1), vec2f(3, -1), vec2f(-1, 3));
	let position = positions[index];
	var output: VertexOutput;
	output.position = vec4f(position, 0, 1);
	output.uv = vec2f(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
	return output;
}
`,w=(n,u)=>{const s=n.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${u} effect`);return{context:s,label:u,resources:null}},l=n=>{n.resources?.source?.texture.destroy(),n.resources?.uniforms.destroy(),n.resources?.auxiliary?.texture.destroy(),n.resources=null,n.context.unconfigure()},v=({state:n,source:u,device:s,shader:m,uniformData:_},U=null)=>{const S=U?.sourceFilter??"linear",o=U?.auxiliaryTexture??null,d="displayWidth"in u?u.displayWidth:"videoWidth"in u?u.videoWidth:"naturalWidth"in u?u.naturalWidth:typeof u.width=="number"?u.width:u.width.baseVal.value,T="displayHeight"in u?u.displayHeight:"videoHeight"in u?u.videoHeight:"naturalHeight"in u?u.naturalHeight:typeof u.height=="number"?u.height:u.height.baseVal.value,C=Math.max(16,Math.ceil(_.byteLength/16)*16);if(n.resources&&(n.resources.device!==s||n.resources.shader!==m||n.resources.uniformBufferSize!==C||n.resources.sourceFilter!==S||(n.resources.auxiliary?.width??null)!==(o?.width??null)||(n.resources.auxiliary?.height??null)!==(o?.height??null)||(n.resources.auxiliary?.format??null)!==(o?.format??null))&&l(n),!n.resources){const A=navigator.gpu.getPreferredCanvasFormat();n.context.configure({device:s,format:A,alphaMode:"premultiplied"});const F=f({device:s,key:JSON.stringify(["single-pass",m,A,S,o?.format??null]),create:()=>{const P=s.createShaderModule({code:m,label:n.label}),R=s.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),X=s.createRenderPipeline({label:n.label,layout:s.createPipelineLayout({bindGroupLayouts:[R]}),vertex:{module:P,entryPoint:"vertex"},fragment:{module:P,entryPoint:"fragment",targets:[{format:A}]},primitive:{topology:"triangle-list"}}),I=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:S,minFilter:S});return{pipeline:X,sampler:I,bindGroupLayout:R}}}),z=s.createBuffer({size:C,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),B=o?{texture:s.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;n.resources={device:s,shader:m,uniformBufferSize:C,sourceFilter:S,auxiliary:B,pipeline:F.pipeline,uniforms:z,sampler:F.sampler,bindGroupLayout:F.bindGroupLayout,source:null}}const{resources:p}=n;if(p.source&&(p.source.width!==d||p.source.height!==T)&&(p.source.texture.destroy(),p.source=null),!p.source){const A=s.createTexture({size:[d,T],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),F=s.createBindGroup({layout:p.bindGroupLayout,entries:[...p.auxiliary?[{binding:3,resource:p.auxiliary.texture.createView()}]:[],{binding:0,resource:A.createView()},{binding:1,resource:p.sampler},{binding:2,resource:{buffer:p.uniforms}}]});p.source={texture:A,bindGroup:F,width:d,height:T}}o&&p.auxiliary&&p.auxiliary.uploadedData!==o.data&&(s.queue.writeTexture({texture:p.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),p.auxiliary.uploadedData=o.data),s.queue.copyExternalImageToTexture({source:u},{texture:p.source.texture,premultipliedAlpha:!0},[d,T]),s.queue.writeBuffer(p.uniforms,0,_);const O=s.createCommandEncoder(),N=O.beginRenderPass({colorAttachments:[{view:n.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});N.setPipeline(p.pipeline),N.setBindGroup(0,p.source.bindGroup),N.draw(3),N.end(),s.queue.submit([O.finish()])}},7191(G,E,y){y.d(E,{I:()=>x,t:()=>b});var b=`
float lattice(ivec3 point, uint seed) {
  // Wrap lattice indices as well as coordinates so interpolation stays continuous
  // across the period boundary, including negative coordinates.
  uvec3 p = uvec3(point) & uvec3(65535u);
  uint h = p.x * 0x27d4eb2du ^ p.y * 0x165667b1u ^ p.z * 0x9e3779b9u ^ seed * 0x85ebca6bu;
  h ^= h >> 15;
  h *= 0x2c1b3c6du;
  h ^= h >> 12;
  h *= 0x297a2d39u;
  h ^= h >> 15;
  return float(h & 65535u) / 65535.0;
}

float catmull(vec4 p, float t) {
  return 0.5 * (2.0 * p.y + (p.z - p.x) * t
    + (2.0 * p.x - 5.0 * p.y + 4.0 * p.z - p.w) * t * t
    + (3.0 * p.y - p.x - 3.0 * p.z + p.w) * t * t * t);
}

vec3 bspline(float t) {
  return vec3(0.5 * (1.0-t) * (1.0-t), 0.5 + t * (1.0-t), 0.5 * t * t);
}

float sliceNoise(ivec3 p, vec2 t, uint seed) {
  if (uNoiseType == 0) return lattice(p, seed);
  if (uNoiseType == 1) {
    return mix(mix(lattice(p, seed), lattice(p + ivec3(1,0,0), seed), t.x),
      mix(lattice(p + ivec3(0,1,0), seed), lattice(p + ivec3(1,1,0), seed), t.x), t.y);
  }
  if (uNoiseType == 2) {
    vec3 wx = bspline(t.x);
    vec3 wy = bspline(t.y);
    float result = 0.0;
    for (int y = 0; y < 3; y++) {
      for (int x = 0; x < 3; x++) {
        result += wx[x] * wy[y] * lattice(p + ivec3(x-1, y-1, 0), seed);
      }
    }
    return result;
  }
  vec4 rows;
  for (int y = 0; y < 4; y++) {
    vec4 row;
    for (int x = 0; x < 4; x++) {
      row[x] = lattice(p + ivec3(x-1, y-1, 0), seed);
    }
    rows[y] = catmull(row, t.x);
  }
  return catmull(rows, t.y);
}

float valueNoise(vec3 point, uint seed) {
  // A large period keeps conversion to integer coordinates defined at extreme scales.
  vec3 p = mod(point + vec3(uNoiseType == 2 ? 0.5 : 0.0, uNoiseType == 2 ? 0.5 : 0.0, 0.0), 65536.0);
  ivec3 cell = ivec3(floor(p));
  vec3 t = fract(p);
  float fz = t.z * t.z * t.z * (t.z * (t.z * 6.0 - 15.0) + 10.0);
  float n = mix(sliceNoise(cell, t.xy, seed), sliceNoise(cell + ivec3(0,0,1), t.xy, seed), fz);
  return uNoiseType == 2 ? 0.5 + (n - 0.5) * (181.0 / 231.0) / 0.55 : n;
}
`,x=`
fn lattice(point: vec3i, seed: u32) -> f32 {
  let p = bitcast<vec3u>(point) & vec3u(65535u);
  var h = (p.x*0x27d4eb2du) ^ (p.y*0x165667b1u) ^ (p.z*0x9e3779b9u) ^ (seed*0x85ebca6bu);
  h ^= h >> 15u; h *= 0x2c1b3c6du; h ^= h >> 12u; h *= 0x297a2d39u; h ^= h >> 15u;
  return f32(h & 65535u)/65535.0;
}
fn catmull(p: vec4f, t: f32) -> f32 {
  return 0.5*(2.0*p.y+(p.z-p.x)*t+(2.0*p.x-5.0*p.y+4.0*p.z-p.w)*t*t+(3.0*p.y-p.x-3.0*p.z+p.w)*t*t*t);
}
fn bspline(t: f32) -> vec3f { return vec3f(0.5*(1.0-t)*(1.0-t),0.5+t*(1.0-t),0.5*t*t); }
fn sliceNoise(p: vec3i,t: vec2f,seed: u32) -> f32 {
  if(noiseType()==0) { return lattice(p,seed); }
  if(noiseType()==1) { return mix(mix(lattice(p,seed),lattice(p+vec3i(1,0,0),seed),t.x),mix(lattice(p+vec3i(0,1,0),seed),lattice(p+vec3i(1,1,0),seed),t.x),t.y); }
  if(noiseType()==2) {
    let wx=bspline(t.x); let wy=bspline(t.y); var result=0.0;
    for(var y=0;y<3;y++) { for(var x=0;x<3;x++) { result += wx[x]*wy[y]*lattice(p+vec3i(x-1,y-1,0),seed); } }
    return result;
  }
  var rows: vec4f;
  for(var y=0;y<4;y++) {
    var row: vec4f;
    for(var x=0;x<4;x++) { row[x]=lattice(p+vec3i(x-1,y-1,0),seed); }
    rows[y]=catmull(row,t.x);
  }
  return catmull(rows,t.y);
}
fn valueNoise(point: vec3f,seed: u32) -> f32 {
  let offset=select(0.0,0.5,noiseType()==2);
  let shifted=point+vec3f(offset,offset,0.0);
  let p=shifted-floor(shifted/65536.0)*65536.0;
  let cell=vec3i(floor(p)); let t=fract(p);
  let fz=t.z*t.z*t.z*(t.z*(t.z*6.0-15.0)+10.0);
  let n=mix(sliceNoise(cell,t.xy,seed),sliceNoise(cell+vec3i(0,0,1),t.xy,seed),fz);
  return select(n,0.5+(n-0.5)*(181.0/231.0)/0.55,noiseType()==2);
}
`},8197(G,E,y){y.d(E,{$j:()=>f,FC:()=>u,HQ:()=>w,J:()=>v,Oj:()=>U,PQ:()=>x,XP:()=>m,Xb:()=>n,cz:()=>_,n7:()=>h,y0:()=>l,yk:()=>s,zp:()=>S});var b=y(4075),x=1,f=0,h=0,w={type:"number",min:0,max:1,step:.01,default:x,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:x,description:"Amount",hiddenFromList:!1},v={type:"number",min:-1,max:1,step:.01,default:f,description:"Amount",hiddenFromList:!1},n={type:"rotation-degrees",step:1,default:h,description:"Degrees"},u=(o,d)=>{o!==void 0&&(0,b.c1)(o,d)},s=(o,d)=>{if(o<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(o)}`)},m=(o,d)=>{if(o<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(o)}`)},_=(o,d)=>{if(o<-1)throw new TypeError(`"${d}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(o)}`)},U=o=>Math.max(0,Math.min(255,o)),S=(o,d)=>{o.clearRect(0,0,1,1),o.fillStyle=d,o.fillRect(0,0,1,1);const{data:T}=o.getImageData(0,0,1,1);return[T[0],T[1],T[2],T[3]]}}}]);
