"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[2158],{4075(O,w,m){m.d(w,{b3:()=>v,c1:()=>h,db:()=>g,fX:()=>S,gu:()=>E});var g=(l,y)=>{if(l===null||typeof l!="object")throw new TypeError(`${y} effect requires a parameters object, but got ${JSON.stringify(l)}`)},h=(l,y)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${y}" must be a finite number, but got ${JSON.stringify(l)}`)},v=(l,y)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${y}" must be a non-empty string, but got ${JSON.stringify(l)}`)},E=(l,y)=>{l!==void 0&&v(l,y)},S=(l,y)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${y}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(O,w,m){m.d(w,{DS:()=>S,Gl:()=>l,JR:()=>v,UI:()=>y,fH:()=>E});var g=new WeakMap,h=new WeakSet,v=({device:n,key:a,create:u})=>{if(h.has(n))throw new Error("Cannot create WebGPU resources with a lost device");let d=g.get(n);if(!d){d=new Map,g.set(n,d);const A=d;n.lost.then(()=>{h.add(n),A.clear(),g.delete(n)})}if(d.has(a))return d.get(a);const T=u();return d.set(a,T),T},E=`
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
`,S=(n,a)=>{const u=n.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:u,label:a,resources:null}},l=n=>{n.resources?.source?.texture.destroy(),n.resources?.uniforms.destroy(),n.resources?.auxiliary?.texture.destroy(),n.resources=null,n.context.unconfigure()},y=({state:n,source:a,device:u,shader:d,uniformData:T},A=null)=>{const _=A?.sourceFilter??"linear",r=A?.auxiliaryTexture??null,p="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,b="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value,R=Math.max(16,Math.ceil(T.byteLength/16)*16);if(n.resources&&(n.resources.device!==u||n.resources.shader!==d||n.resources.uniformBufferSize!==R||n.resources.sourceFilter!==_||(n.resources.auxiliary?.width??null)!==(r?.width??null)||(n.resources.auxiliary?.height??null)!==(r?.height??null)||(n.resources.auxiliary?.format??null)!==(r?.format??null))&&l(n),!n.resources){const D=navigator.gpu.getPreferredCanvasFormat();n.context.configure({device:u,format:D,alphaMode:"premultiplied"});const P=v({device:u,key:JSON.stringify(["single-pass",d,D,_,r?.format??null]),create:()=>{const z=u.createShaderModule({code:d,label:n.label}),F=u.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),k=u.createRenderPipeline({label:n.label,layout:u.createPipelineLayout({bindGroupLayouts:[F]}),vertex:{module:z,entryPoint:"vertex"},fragment:{module:z,entryPoint:"fragment",targets:[{format:D}]},primitive:{topology:"triangle-list"}}),W=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:_,minFilter:_});return{pipeline:k,sampler:W,bindGroupLayout:F}}}),M=u.createBuffer({size:R,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),B=r?{texture:u.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;n.resources={device:u,shader:d,uniformBufferSize:R,sourceFilter:_,auxiliary:B,pipeline:P.pipeline,uniforms:M,sampler:P.sampler,bindGroupLayout:P.bindGroupLayout,source:null}}const{resources:f}=n;if(f.source&&(f.source.width!==p||f.source.height!==b)&&(f.source.texture.destroy(),f.source=null),!f.source){const D=u.createTexture({size:[p,b],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),P=u.createBindGroup({layout:f.bindGroupLayout,entries:[...f.auxiliary?[{binding:3,resource:f.auxiliary.texture.createView()}]:[],{binding:0,resource:D.createView()},{binding:1,resource:f.sampler},{binding:2,resource:{buffer:f.uniforms}}]});f.source={texture:D,bindGroup:P,width:p,height:b}}r&&f.auxiliary&&f.auxiliary.uploadedData!==r.data&&(u.queue.writeTexture({texture:f.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),f.auxiliary.uploadedData=r.data),u.queue.copyExternalImageToTexture({source:a},{texture:f.source.texture,premultipliedAlpha:!0},[p,b]),u.queue.writeBuffer(f.uniforms,0,T);const N=u.createCommandEncoder(),U=N.beginRenderPass({colorAttachments:[{view:n.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});U.setPipeline(f.pipeline),U.setBindGroup(0,f.source.bindGroup),U.draw(3),U.end(),u.queue.submit([N.finish()])}},7191(O,w,m){m.d(w,{I:()=>h,t:()=>g});var g=`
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
`,h=`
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
`},8197(O,w,m){m.d(w,{$j:()=>v,FC:()=>a,HQ:()=>S,J:()=>y,Oj:()=>A,PQ:()=>h,XP:()=>d,Xb:()=>n,cz:()=>T,n7:()=>E,y0:()=>l,yk:()=>u,zp:()=>_});var g=m(4075),h=1,v=0,E=0,S={type:"number",min:0,max:1,step:.01,default:h,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:h,description:"Amount",hiddenFromList:!1},y={type:"number",min:-1,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},n={type:"rotation-degrees",step:1,default:E,description:"Degrees"},a=(r,p)=>{r!==void 0&&(0,g.c1)(r,p)},u=(r,p)=>{if(r<0)throw new TypeError(`"${p}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${p}" must be <= 1, but got ${JSON.stringify(r)}`)},d=(r,p)=>{if(r<0)throw new TypeError(`"${p}" must be >= 0, but got ${JSON.stringify(r)}`)},T=(r,p)=>{if(r<-1)throw new TypeError(`"${p}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${p}" must be <= 1, but got ${JSON.stringify(r)}`)},A=r=>Math.max(0,Math.min(255,r)),_=(r,p)=>{r.clearRect(0,0,1,1),r.fillStyle=p,r.fillRect(0,0,1,1);const{data:b}=r.getImageData(0,0,1,1);return[b[0],b[1],b[2],b[3]]}},2158(O,w,m){m.r(w),m.d(w,{turbulentDisplace:()=>W});var g=m(9728),h=m(7191),v=m(8197),E=m(4075),S=m(3947),l=`#version 300 es
precision highp float;
precision highp int;

in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uAmount;
uniform float uSize;
uniform vec2 uOffset;
uniform float uComplexity;
uniform float uEvolution;
uniform bool uCycleEvolution;
uniform float uCycle;
uniform uint uSeed;
uniform int uDisplacement;
uniform int uPinning;
const int uNoiseType = 2;

${h.t}

float noiseLayer(vec2 p, float z, uint seed) {
  if (!uCycleEvolution) return valueNoise(vec3(p, uEvolution + z), seed);
  float t = mod(uEvolution, uCycle);
  // Zero blend derivatives at the seam keep the looping motion smooth.
  float weight = smoothstep(0.0, 1.0, t / uCycle);
  return mix(valueNoise(vec3(p, t + z), seed), valueNoise(vec3(p, t - uCycle + z), seed), weight);
}

float turbulence(vec2 p, uint channel) {
  float sum = 0.0;
  float norm = 0.0;
  float amplitude = 1.0;
  float frequency = 1.0;
  float falloff = uDisplacement >= 3 && uDisplacement <= 5 ? 0.3 : 0.5;
  for (int octave = 0; octave < 10; octave++) {
    float weight = clamp(uComplexity - float(octave), 0.0, 1.0);
    if (weight == 0.0) break;
    uint seed = (uSeed ^ 0x7d15u) + channel + uint(octave) * 101u;
    sum += noiseLayer(p * frequency, float(octave) * 5.17, seed) * amplitude * weight;
    norm += amplitude * weight;
    amplitude *= falloff;
    frequency *= 2.0;
  }
  return sum / norm - 0.5;
}

vec4 readPixel(ivec2 p) {
  if (any(lessThan(p, ivec2(0))) || any(greaterThanEqual(p, ivec2(uResolution)))) return vec4(0.0);
  return texelFetch(uSource, ivec2(p.x, int(uResolution.y) - 1 - p.y), 0);
}

vec4 sampleSource(vec2 p) {
  // Bilinear interpolation with transparent samples outside the source, so
  // warped alpha edges do not smear the outermost pixel across the canvas.
  ivec2 base = ivec2(floor(p - 0.5));
  vec2 t = fract(p - 0.5);
  return mix(mix(readPixel(base), readPixel(base + ivec2(1,0)), t.x),
    mix(readPixel(base + ivec2(0,1)), readPixel(base + ivec2(1,1)), t.x), t.y);
}

void main() {
  if (uAmount == 0.0) {
    fragColor = texture(uSource, vUv);
    return;
  }
  vec2 pixel = vec2(vUv.x, 1.0 - vUv.y) * uResolution;
  vec2 p = (pixel - uOffset * uResolution) / uSize;
  vec2 displacement;
  if (uDisplacement == 1 || uDisplacement == 2 || uDisplacement == 4 || uDisplacement == 5) {
    float epsilon = 0.05;
    vec2 gradient = vec2(
      turbulence(p + vec2(epsilon,0), 0u) - turbulence(p - vec2(epsilon,0), 0u),
      turbulence(p + vec2(0,epsilon), 0u) - turbulence(p - vec2(0,epsilon), 0u)
    ) / (2.0 * epsilon);
    displacement = (uDisplacement == 1 || uDisplacement == 4) ? gradient : vec2(-gradient.y, gradient.x);
    displacement *= uAmount * 0.25;
  } else if (uDisplacement == 6) {
    displacement = vec2(0.0, turbulence(p, 17u) * uAmount);
  } else if (uDisplacement == 7) {
    displacement = vec2(turbulence(p, 0u) * uAmount, 0.0);
  } else if (uDisplacement == 8) {
    displacement = vec2(turbulence(p, 0u) * uAmount);
  } else {
    displacement = vec2(turbulence(p, 0u), turbulence(p, 17u)) * uAmount;
  }
  bool locked = uPinning >= 8;
  int pin = locked ? uPinning - 7 : uPinning;
  float edge = max(1.0, min(uResolution.x, uResolution.y) * (locked ? 0.25 : 0.1));
  vec2 nearEdge = clamp((pixel - 0.5) / edge, 0.0, 1.0);
  vec2 farEdge = clamp((uResolution - 0.5 - pixel) / edge, 0.0, 1.0);
  float horizontal = min(nearEdge.x, farEdge.x);
  float vertical = min(nearEdge.y, farEdge.y);
  float weight = 1.0;
  if (pin == 1) weight = min(horizontal, vertical);
  if (pin == 2) weight = vertical;
  if (pin == 3) weight = horizontal;
  if (pin == 4) weight = nearEdge.x;
  if (pin == 5) weight = nearEdge.y;
  if (pin == 6) weight = farEdge.x;
  if (pin == 7) weight = farEdge.y;
  vec2 sourcePixel = pixel + displacement * weight;
  if (locked) sourcePixel = clamp(sourcePixel, vec2(0.5), uResolution - 0.5);
  fragColor = sampleSource(sourcePixel);
}
`,y=`
${g.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { size: vec2f, offset: vec2f, amount: f32, scale: f32, complexity: f32, evolution: f32, cycle: f32, seed: u32, displacement: f32, pinning: f32, cycleEvolution: f32, }
fn noiseType() -> i32 { return 2; }
${h.I}
fn noiseLayer(p: vec2f,z: f32,seed: u32) -> f32 {
  if(params.cycleEvolution==0.0) { return valueNoise(vec3f(p,params.evolution+z),seed); }
  let t=params.evolution-floor(params.evolution/params.cycle)*params.cycle;
  let weight=smoothstep(0.0,1.0,t/params.cycle);
  return mix(valueNoise(vec3f(p,t+z),seed),valueNoise(vec3f(p,t-params.cycle+z),seed),weight);
}
fn turbulence(p: vec2f,channel: u32) -> f32 {
  var sum=0.0; var norm=0.0; var amplitude=1.0; var frequency=1.0;
  let falloff=select(0.5,0.3,params.displacement>=3.0 && params.displacement<=5.0);
  for(var octave=0;octave<10;octave++) {
    let weight=clamp(params.complexity-f32(octave),0.0,1.0);
    if(weight==0.0) { break; }
    let seed=(params.seed ^ 0x7d15u)+channel+u32(octave)*101u;
    sum += noiseLayer(p*frequency,f32(octave)*5.17,seed)*amplitude*weight;
    norm += amplitude*weight; amplitude *= falloff; frequency *= 2.0;
  }
  return sum/norm-0.5;
}
fn readPixel(p: vec2i) -> vec4f {
  if(any(p<vec2i(0)) || any(p>=vec2i(params.size))) { return vec4f(0); }
  let sourceSize=vec2i(textureDimensions(source));
  let sourcePixel=p+vec2i(0,sourceSize.y-i32(params.size.y));
  if(any(sourcePixel<vec2i(0)) || any(sourcePixel>=sourceSize)) { return vec4f(0); }
  return textureLoad(source,sourcePixel,0);
}
fn sampleSource(p: vec2f) -> vec4f {
  let base=vec2i(floor(p-vec2f(0.5))); let t=fract(p-vec2f(0.5));
  return mix(mix(readPixel(base),readPixel(base+vec2i(1,0)),t.x),mix(readPixel(base+vec2i(0,1)),readPixel(base+vec2i(1,1)),t.x),t.y);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  if(params.amount==0.0) { return textureSampleLevel(source,sourceSampler,input.uv,0); }
  let pixel=input.uv*params.size;
  let p=(pixel-params.offset*params.size)/params.scale;
  let mode=i32(params.displacement);
  var displacement: vec2f;
  if(mode==1 || mode==2 || mode==4 || mode==5) {
    let epsilon=0.05;
    let gradient=vec2f(turbulence(p+vec2f(epsilon,0),0u)-turbulence(p-vec2f(epsilon,0),0u),turbulence(p+vec2f(0,epsilon),0u)-turbulence(p-vec2f(0,epsilon),0u))/(2.0*epsilon);
    displacement=select(vec2f(-gradient.y,gradient.x),gradient,mode==1 || mode==4)*params.amount*0.25;
  } else if(mode==6) { displacement=vec2f(0,turbulence(p,17u)*params.amount); }
  else if(mode==7) { displacement=vec2f(turbulence(p,0u)*params.amount,0); }
  else if(mode==8) { displacement=vec2f(turbulence(p,0u)*params.amount); }
  else { displacement=vec2f(turbulence(p,0u),turbulence(p,17u))*params.amount; }
  let locked=params.pinning>=8.0;
  let pin=select(params.pinning,params.pinning-7.0,locked);
  let edge=max(1.0,min(params.size.x,params.size.y)*select(0.1,0.25,locked));
  let nearEdge=clamp((pixel-vec2f(0.5))/edge,vec2f(0),vec2f(1));
  let farEdge=clamp((params.size-vec2f(0.5)-pixel)/edge,vec2f(0),vec2f(1));
  let horizontal=min(nearEdge.x,farEdge.x); let vertical=min(nearEdge.y,farEdge.y);
  var weight=1.0;
  if(pin==1.0) { weight=min(horizontal,vertical); }
  if(pin==2.0) { weight=vertical; } if(pin==3.0) { weight=horizontal; }
  if(pin==4.0) { weight=nearEdge.x; } if(pin==5.0) { weight=nearEdge.y; }
  if(pin==6.0) { weight=farEdge.x; } if(pin==7.0) { weight=farEdge.y; }
  var sourcePixel=pixel+displacement*weight;
  if(locked) { sourcePixel=clamp(sourcePixel,vec2f(0.5),params.size-vec2f(0.5)); }
  return sampleSource(sourcePixel);
}

`,{createEffect:n,createWebGL2ContextError:a}=S.Internals,u="turbulent",d=50,T=100,A=[.5,.5],_=1,r=0,p=!1,b=1,R=0,f="all",N=["turbulent","bulge","twist","turbulent-smoother","bulge-smoother","twist-smoother","vertical","horizontal","cross"],U=["none","all","horizontal","vertical","left","top","right","bottom","all-locked","horizontal-locked","vertical-locked","left-locked","top-locked","right-locked","bottom-locked"],D={displacement:{type:"enum",variants:{turbulent:{},bulge:{},twist:{},"turbulent-smoother":{},"bulge-smoother":{},"twist-smoother":{},vertical:{},horizontal:{},cross:{}},default:u,description:"Displacement"},amount:{type:"number",min:-200,max:200,step:1,default:d,description:"Amount",hiddenFromList:!1},size:{type:"number",min:1,max:1e3,step:1,default:T,description:"Size",hiddenFromList:!1},offset:{type:"uv-coordinate",step:.01,default:A,description:"Offset"},complexity:{type:"number",min:1,max:10,step:.1,default:_,description:"Complexity",hiddenFromList:!1},evolution:{type:"rotation-degrees",step:1,default:r,description:"Evolution"},cycleEvolution:{type:"boolean",default:p,description:"Cycle evolution"},cycle:{type:"number",min:1,max:100,step:1,integer:!0,default:b,description:"Cycle length",hiddenFromList:!1},seed:{type:"number",min:0,max:4294967295,step:1,integer:!0,default:R,description:"Seed",hiddenFromList:!1},pinning:{type:"enum",variants:{none:{},all:{},horizontal:{},vertical:{},left:{},top:{},right:{},bottom:{},"all-locked":{},"horizontal-locked":{},"vertical-locked":{},"left-locked":{},"top-locked":{},"right-locked":{},"bottom-locked":{}},default:f,description:"Pinning"}},P=t=>({displacement:t.displacement??u,amount:t.amount??d,size:t.size??T,offset:t.offset??A,complexity:t.complexity??_,evolution:t.evolution??r,cycleEvolution:t.cycleEvolution??p,cycle:t.cycle??b,seed:t.seed??R,pinning:t.pinning??f}),M=t=>{if((0,E.db)(t,"Turbulent displace"),(0,v.FC)(t.amount,"amount"),(0,v.FC)(t.size,"size"),(0,v.FC)(t.complexity,"complexity"),(0,v.FC)(t.evolution,"evolution"),(0,E.fX)(t.cycleEvolution,"cycleEvolution"),(0,v.FC)(t.cycle,"cycle"),(0,v.FC)(t.seed,"seed"),t.displacement!==void 0&&!N.includes(t.displacement))throw new TypeError("Invalid displacement: "+JSON.stringify(t.displacement));if(t.pinning!==void 0&&!U.includes(t.pinning))throw new TypeError("Invalid pinning: "+JSON.stringify(t.pinning));if(t.offset!==void 0){if(!Array.isArray(t.offset)||t.offset.length!==2)throw new TypeError('"offset" must be a two-number tuple');(0,E.c1)(t.offset[0],"offset[0]"),(0,E.c1)(t.offset[1],"offset[1]")}const e=P(t);if(e.size<1)throw new TypeError('"size" must be at least 1');if(e.complexity<1||e.complexity>10)throw new TypeError('"complexity" must be between 1 and 10');if(!Number.isInteger(e.cycle)||e.cycle<1||e.cycle>65535)throw new TypeError('"cycle" must be an integer between 1 and 65535');if(!Number.isInteger(e.seed)||e.seed<0||e.seed>4294967295)throw new TypeError('"seed" must be an unsigned 32-bit integer')},B=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,z=(t,e,x)=>{const s=t.createShader(e);if(!s)throw new Error("Failed to create WebGL shader");if(t.shaderSource(s,x),t.compileShader(s),!t.getShaderParameter(s,t.COMPILE_STATUS)){const i=t.getShaderInfoLog(s);throw t.deleteShader(s),new Error(`TurbulentDisplace shader compile failed: ${i??"(no log)"}`)}return s},F=(t,e,x)=>{const s=t.createProgram();if(!s)throw new Error("Failed to create WebGL program");if(t.attachShader(s,e),t.attachShader(s,x),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){const i=t.getProgramInfoLog(s);throw t.deleteProgram(s),new Error(`TurbulentDisplace program link failed: ${i??"(no log)"}`)}return s},k=t=>{const e=t.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw a("turbulent displace effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const x=z(e,e.VERTEX_SHADER,B),s=z(e,e.FRAGMENT_SHADER,l),i=F(e,x,s);e.deleteShader(x),e.deleteShader(s);const L=e.createVertexArray();if(!L)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(L);const c=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),o=e.createBuffer();if(!o)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,c,e.STATIC_DRAW);const G=e.getAttribLocation(i,"aPos"),I=e.getAttribLocation(i,"aUv");e.enableVertexAttribArray(G),e.vertexAttribPointer(G,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(I),e.vertexAttribPointer(I,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const C=e.createTexture();if(!C)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,C),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:i,vao:L,vbo:o,texture:C,uSource:e.getUniformLocation(i,"uSource"),uResolution:e.getUniformLocation(i,"uResolution"),uDisplacement:e.getUniformLocation(i,"uDisplacement"),uAmount:e.getUniformLocation(i,"uAmount"),uSize:e.getUniformLocation(i,"uSize"),uOffset:e.getUniformLocation(i,"uOffset"),uComplexity:e.getUniformLocation(i,"uComplexity"),uEvolution:e.getUniformLocation(i,"uEvolution"),uCycleEvolution:e.getUniformLocation(i,"uCycleEvolution"),uCycle:e.getUniformLocation(i,"uCycle"),uSeed:e.getUniformLocation(i,"uSeed"),uPinning:e.getUniformLocation(i,"uPinning")}},W=n({type:"remotion/turbulent-displace",label:"turbulentDisplace()",documentationLink:"https://www.remotion.dev/docs/effects/turbulent-displace",calculateKey:t=>{const e=P(t);return`turbulent-displace-${JSON.stringify(e)}`},implementations:{webgpu:S.Internals.createEffectImplementation({setup:t=>(0,g.DS)(t,"index"),apply:({source:t,width:e,height:x,params:s,state:i,gpuDevice:L})=>{if(!L)throw new Error("A WebGPU device is required for the index effect");const c=P(s),o=new Float32Array([e,x,c.offset[0],c.offset[1],c.amount,c.size,c.complexity,c.evolution/360,c.cycle,0,N.indexOf(c.displacement),U.indexOf(c.pinning),c.cycleEvolution?1:0,0,0,0]);new Uint32Array(o.buffer)[9]=c.seed,(0,g.UI)({state:i,source:t,width:e,height:x,device:L,shader:y,uniformData:o})},cleanup:g.Gl}),webgl2:S.Internals.createEffectImplementation({setup:t=>k(t),apply:({source:t,width:e,height:x,params:s,state:i,flipSourceY:L})=>{const c=P(s),{gl:o,program:G,texture:I,vao:C}=i;o.viewport(0,0,e,x),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,I),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,L),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,t),o.useProgram(G),i.uSource&&o.uniform1i(i.uSource,0),i.uResolution&&o.uniform2f(i.uResolution,e,x),i.uDisplacement&&o.uniform1i(i.uDisplacement,N.indexOf(c.displacement)),i.uAmount&&o.uniform1f(i.uAmount,c.amount),i.uSize&&o.uniform1f(i.uSize,c.size),i.uOffset&&o.uniform2f(i.uOffset,c.offset[0],c.offset[1]),i.uComplexity&&o.uniform1f(i.uComplexity,c.complexity),i.uEvolution&&o.uniform1f(i.uEvolution,c.evolution/360),i.uCycleEvolution&&o.uniform1i(i.uCycleEvolution,c.cycleEvolution?1:0),i.uCycle&&o.uniform1f(i.uCycle,c.cycle),i.uSeed&&o.uniform1ui(i.uSeed,c.seed),i.uPinning&&o.uniform1i(i.uPinning,U.indexOf(c.pinning)),o.bindVertexArray(C),o.drawArrays(o.TRIANGLE_STRIP,0,4),o.bindVertexArray(null),o.bindTexture(o.TEXTURE_2D,null),o.useProgram(null)},cleanup:({gl:t,program:e,vao:x,vbo:s,texture:i})=>{t.deleteTexture(i),t.deleteBuffer(s),t.deleteProgram(e),t.deleteVertexArray(x)}})},schema:D,validateParams:M})}}]);
