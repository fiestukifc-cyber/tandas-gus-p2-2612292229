"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[1660],{4075(X,U,T){T.d(U,{b3:()=>_,c1:()=>v,db:()=>A,fX:()=>w,gu:()=>g});var A=(c,h)=>{if(c===null||typeof c!="object")throw new TypeError(`${h} effect requires a parameters object, but got ${JSON.stringify(c)}`)},v=(c,h)=>{if(typeof c!="number"||!Number.isFinite(c))throw new TypeError(`"${h}" must be a finite number, but got ${JSON.stringify(c)}`)},_=(c,h)=>{if(typeof c!="string"||c.length===0)throw new TypeError(`"${h}" must be a non-empty string, but got ${JSON.stringify(c)}`)},g=(c,h)=>{c!==void 0&&_(c,h)},w=(c,h)=>{if(c!==void 0&&typeof c!="boolean")throw new TypeError(`"${h}" must be a boolean, but got ${JSON.stringify(c)}`)}},9728(X,U,T){T.d(U,{DS:()=>w,Gl:()=>c,JR:()=>_,UI:()=>h,fH:()=>g});var A=new WeakMap,v=new WeakSet,_=({device:o,key:n,create:s})=>{if(v.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let m=A.get(o);if(!m){m=new Map,A.set(o,m);const R=m;o.lost.then(()=>{v.add(o),R.clear(),A.delete(o)})}if(m.has(n))return m.get(n);const S=s();return m.set(n,S),S},g=`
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
`,w=(o,n)=>{const s=o.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:s,label:n,resources:null}},c=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},h=({state:o,source:n,device:s,shader:m,uniformData:S},R=null)=>{const x=R?.sourceFilter??"linear",a=R?.auxiliaryTexture??null,f="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,b="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,D=Math.max(16,Math.ceil(S.byteLength/16)*16);if(o.resources&&(o.resources.device!==s||o.resources.shader!==m||o.resources.uniformBufferSize!==D||o.resources.sourceFilter!==x||(o.resources.auxiliary?.width??null)!==(a?.width??null)||(o.resources.auxiliary?.height??null)!==(a?.height??null)||(o.resources.auxiliary?.format??null)!==(a?.format??null))&&c(o),!o.resources){const P=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:s,format:P,alphaMode:"premultiplied"});const L=_({device:s,key:JSON.stringify(["single-pass",m,P,x,a?.format??null]),create:()=>{const F=s.createShaderModule({code:m,label:o.label}),O=s.createBindGroupLayout({entries:[...a?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:a.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),W=s.createRenderPipeline({label:o.label,layout:s.createPipelineLayout({bindGroupLayouts:[O]}),vertex:{module:F,entryPoint:"vertex"},fragment:{module:F,entryPoint:"fragment",targets:[{format:P}]},primitive:{topology:"triangle-list"}}),$=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:x,minFilter:x});return{pipeline:W,sampler:$,bindGroupLayout:O}}}),V=s.createBuffer({size:D,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),G=a?{texture:s.createTexture({size:[a.width,a.height],format:a.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:a.width,height:a.height,format:a.format,uploadedData:null}:null;o.resources={device:s,shader:m,uniformBufferSize:D,sourceFilter:x,auxiliary:G,pipeline:L.pipeline,uniforms:V,sampler:L.sampler,bindGroupLayout:L.bindGroupLayout,source:null}}const{resources:d}=o;if(d.source&&(d.source.width!==f||d.source.height!==b)&&(d.source.texture.destroy(),d.source=null),!d.source){const P=s.createTexture({size:[f,b],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),L=s.createBindGroup({layout:d.bindGroupLayout,entries:[...d.auxiliary?[{binding:3,resource:d.auxiliary.texture.createView()}]:[],{binding:0,resource:P.createView()},{binding:1,resource:d.sampler},{binding:2,resource:{buffer:d.uniforms}}]});d.source={texture:P,bindGroup:L,width:f,height:b}}a&&d.auxiliary&&d.auxiliary.uploadedData!==a.data&&(s.queue.writeTexture({texture:d.auxiliary.texture},a.data,{bytesPerRow:a.width*4*a.data.BYTES_PER_ELEMENT},[a.width,a.height]),d.auxiliary.uploadedData=a.data),s.queue.copyExternalImageToTexture({source:n},{texture:d.source.texture,premultipliedAlpha:!0},[f,b]),s.queue.writeBuffer(d.uniforms,0,S);const B=s.createCommandEncoder(),N=B.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});N.setPipeline(d.pipeline),N.setBindGroup(0,d.source.bindGroup),N.draw(3),N.end(),s.queue.submit([B.finish()])}},8197(X,U,T){T.d(U,{$j:()=>_,FC:()=>n,HQ:()=>w,J:()=>h,Oj:()=>R,PQ:()=>v,XP:()=>m,Xb:()=>o,cz:()=>S,n7:()=>g,y0:()=>c,yk:()=>s,zp:()=>x});var A=T(4075),v=1,_=0,g=0,w={type:"number",min:0,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},c={type:"number",min:0,step:.01,default:v,description:"Amount",hiddenFromList:!1},h={type:"number",min:-1,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:g,description:"Degrees"},n=(a,f)=>{a!==void 0&&(0,A.c1)(a,f)},s=(a,f)=>{if(a<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(a)}`)},m=(a,f)=>{if(a<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(a)}`)},S=(a,f)=>{if(a<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(a)}`)},R=a=>Math.max(0,Math.min(255,a)),x=(a,f)=>{a.clearRect(0,0,1,1),a.fillStyle=f,a.fillRect(0,0,1,1);const{data:b}=a.getImageData(0,0,1,1);return[b[0],b[1],b[2],b[3]]}},1660(X,U,T){T.r(U),T.d(U,{roughenEdges:()=>z});var A=T(9728),v=T(8197),_=T(4075),g=T(3947),w=`
${A.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { size: vec2f, amount: f32, border: f32, scale: f32, seed: f32, }
@group(0) @binding(3) var noiseTexture: texture_2d<f32>;
fn sampleSource(uv: vec2f) -> vec4f { return textureSampleLevel(source,sourceSampler,clamp(vec2f(uv.x,1.0-uv.y),vec2f(0),vec2f(1)),0); }
fn sampleAlpha(uv: vec2f) -> f32 { return sampleSource(uv).a; }
fn seedOffset(salt: f32) -> vec2f {
  let seeded=params.seed+salt;
  return fract(sin(vec2f(seeded*12.9898+78.233,seeded*39.3468+11.135))*43758.5453);
}
fn randomR(p: vec2f) -> f32 {
  let uv=fract(floor(p)/100.0+vec2f(0.5));
  return textureLoad(noiseTexture,vec2i(floor(uv*vec2f(textureDimensions(noiseTexture)))),0).r;
}
fn valueNoise(st: vec2f) -> f32 {
  let i=floor(st); let f=fract(st); let u=f*f*(vec2f(3.0)-2.0*f);
  let a=randomR(i);let b=randomR(i+vec2f(1,0));let c=randomR(i+vec2f(0,1));let d=randomR(i+vec2f(1,1));
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
fn fbm(point: vec2f) -> f32 {
  var n=point; var total=0.0; var amplitude=0.5;
  for(var i=0;i<4;i++) { total += valueNoise(n)*amplitude; n *= 2.03; amplitude *= 0.55; }
  return total;
}
fn edgeProximity(uv: vec2f,alpha: f32) -> f32 {
  if(params.border<=0.0) { return 0.0; }
  let reach=vec2f(max(params.border,1.0))/params.size;
  var minAlpha=alpha;var maxAlpha=alpha;
  for(var y=-1;y<=1;y++) { for(var x=-1;x<=1;x++) {
    let a=sampleAlpha(uv+vec2f(f32(x),f32(y))*reach);minAlpha=min(minAlpha,a);maxAlpha=max(maxAlpha,a);
  } }
  return smoothstep(0.02,0.35,maxAlpha-minAlpha);
}
fn alphaGradient(uv: vec2f) -> vec2f {
  let reach=vec2f(max(params.border*0.25,1.0))/params.size;
  return vec2f(sampleAlpha(uv+vec2f(reach.x,0))-sampleAlpha(uv-vec2f(reach.x,0)),sampleAlpha(uv+vec2f(0,reach.y))-sampleAlpha(uv-vec2f(0,reach.y)));
}
fn edgeNoise(uv: vec2f,salt: f32) -> f32 {
  var patternUV=uv-vec2f(0.5);
  patternUV *= vec2f(params.size.x/max(params.size.y,1.0),1.0);
  patternUV *= 7.0/max(params.scale,0.001);
  patternUV += 64.0*seedOffset(salt);
  return fbm(patternUV);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let uv=vec2f(input.uv.x,1.0-input.uv.y);
  let color=sampleSource(uv);
  if(params.amount<=0.0 || params.border<=0.0) { return color; }
  let proximity=edgeProximity(uv,color.a);
  if(proximity<=0.001) { return color; }
  let gradient=alphaGradient(uv);
  let noiseVector=vec2f(edgeNoise(uv+vec2f(0.17,0),2.0),edgeNoise(uv+vec2f(0,0.31),3.0))*2.0-vec2f(1.0);
  var direction=gradient+0.7*noiseVector;
  if(length(direction)<=0.0001) { direction=select(noiseVector,vec2f(1,0),length(noiseVector)<=0.0001); }
  direction=normalize(direction);
  let scalar=edgeNoise(uv,4.0)*2.0-1.0;
  let offset=direction*scalar*params.border/params.size;
  return mix(color,sampleSource(uv+offset),clamp(proximity*params.amount,0.0,1.0));
}

`,{createEffect:c,createWebGL2ContextError:h}=g.Internals,o=1,n=26.5,s=.07,m=231.2,S=200,R=1e3,x=256,a={amount:{type:"number",min:0,max:1,step:.01,default:o,description:"Amount",hiddenFromList:!1},border:{type:"number",min:0,max:S,step:.1,default:n,description:"Border",hiddenFromList:!1},scale:{type:"number",min:.01,max:4,step:.01,default:s,description:"Scale",hiddenFromList:!1},seed:{type:"number",min:0,max:R,step:.01,default:m,description:"Seed",hiddenFromList:!1}},f=e=>({amount:e.amount??o,border:e.border??n,scale:e.scale??s,seed:e.seed??m}),b=(e,r,u)=>{if(e>r)throw new TypeError(`"${u}" must be <= ${r}, but got ${JSON.stringify(e)}`)},D=e=>{(0,_.db)(e,"Roughen edges"),(0,v.FC)(e.amount,"amount"),(0,v.FC)(e.border,"border"),(0,v.FC)(e.scale,"scale"),(0,v.FC)(e.seed,"seed");const r=f(e);if((0,v.yk)(r.amount,"amount"),(0,v.XP)(r.border,"border"),b(r.border,S,"border"),r.scale<=0)throw new TypeError(`"scale" must be greater than 0, but got ${JSON.stringify(r.scale)}`);b(r.scale,4,"scale"),(0,v.XP)(r.seed,"seed"),b(r.seed,R,"seed")},d=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,B=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uAmount;
uniform float uBorder;
uniform float uScale;
uniform float uSeed;
uniform sampler2D uNoiseTexture;

float sampleAlpha(vec2 uv) {
	return texture(uSource, clamp(uv, vec2(0.0), vec2(1.0))).a;
}

vec2 seedOffset(float salt) {
	float seeded = uSeed + salt;
	return fract(
		sin(
			vec2(
				seeded * 12.9898 + 78.233,
				seeded * 39.3468 + 11.135
			)
		) * 43758.5453
	);
}

float randomR(vec2 p) {
	vec2 uv = floor(p) / 100.0 + 0.5;
	return texture(uNoiseTexture, fract(uv)).r;
}

float valueNoise(vec2 st) {
	vec2 i = floor(st);
	vec2 f = fract(st);
	float a = randomR(i);
	float b = randomR(i + vec2(1.0, 0.0));
	float c = randomR(i + vec2(0.0, 1.0));
	float d = randomR(i + vec2(1.0, 1.0));
	vec2 u = f * f * (3.0 - 2.0 * f);
	float x1 = mix(a, b, u.x);
	float x2 = mix(c, d, u.x);
	return mix(x1, x2, u.y);
}

float fbm(vec2 n) {
	float total = 0.0;
	float amplitude = 0.5;
	for (int i = 0; i < 4; i++) {
		total += valueNoise(n) * amplitude;
		n *= 2.03;
		amplitude *= 0.55;
	}
	return total;
}

void addAlphaSample(
	vec2 uv,
	vec2 offset,
	inout float minAlpha,
	inout float maxAlpha
) {
	float alpha = sampleAlpha(uv + offset);
	minAlpha = min(minAlpha, alpha);
	maxAlpha = max(maxAlpha, alpha);
}

float edgeProximity(vec2 uv, float alpha) {
	if (uBorder <= 0.0) {
		return 0.0;
	}

	vec2 reach = max(uBorder, 1.0) / uResolution;
	float minAlpha = alpha;
	float maxAlpha = alpha;

	addAlphaSample(uv, vec2(reach.x, 0.0), minAlpha, maxAlpha);
	addAlphaSample(uv, vec2(-reach.x, 0.0), minAlpha, maxAlpha);
	addAlphaSample(uv, vec2(0.0, reach.y), minAlpha, maxAlpha);
	addAlphaSample(uv, vec2(0.0, -reach.y), minAlpha, maxAlpha);
	addAlphaSample(uv, vec2(reach.x, reach.y), minAlpha, maxAlpha);
	addAlphaSample(uv, vec2(-reach.x, reach.y), minAlpha, maxAlpha);
	addAlphaSample(uv, vec2(reach.x, -reach.y), minAlpha, maxAlpha);
	addAlphaSample(uv, vec2(-reach.x, -reach.y), minAlpha, maxAlpha);

	return smoothstep(0.02, 0.35, maxAlpha - minAlpha);
}

vec2 alphaGradient(vec2 uv) {
	vec2 reach = max(uBorder * 0.25, 1.0) / uResolution;
	return vec2(
		sampleAlpha(uv + vec2(reach.x, 0.0)) -
			sampleAlpha(uv - vec2(reach.x, 0.0)),
		sampleAlpha(uv + vec2(0.0, reach.y)) -
			sampleAlpha(uv - vec2(0.0, reach.y))
	);
}

float edgeNoise(vec2 uv, float salt) {
	vec2 patternUV = uv - 0.5;
	patternUV *= vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
	patternUV *= 7.0 / max(uScale, 0.001);
	patternUV += 64.0 * seedOffset(salt);
	return fbm(patternUV);
}

void main() {
	vec4 source = texture(uSource, vUv);

	if (uAmount <= 0.0 || uBorder <= 0.0) {
		fragColor = source;
		return;
	}

	float alpha = source.a;
	float proximity = edgeProximity(vUv, alpha);

	if (proximity <= 0.001) {
		fragColor = source;
		return;
	}

	vec2 gradient = alphaGradient(vUv);
	vec2 noiseVector = vec2(
		edgeNoise(vUv + vec2(0.17, 0.0), 2.0),
		edgeNoise(vUv + vec2(0.0, 0.31), 3.0)
	) * 2.0 - 1.0;
	vec2 direction = gradient + 0.7 * noiseVector;
	if (length(direction) <= 0.0001) {
		direction = length(noiseVector) <= 0.0001 ? vec2(1.0, 0.0) : noiseVector;
	}

	direction = normalize(direction);

	float scalar = edgeNoise(vUv, 4.0) * 2.0 - 1.0;
	vec2 offset = direction * scalar * uBorder / uResolution;
	vec4 roughened = texture(
		uSource,
		clamp(vUv + offset, vec2(0.0), vec2(1.0))
	);
	float blend = clamp(proximity * uAmount, 0.0, 1.0);

	fragColor = mix(source, roughened, blend);
}
`,N=(e,r,u)=>{const i=e.createShader(r);if(!i)throw new Error("Failed to create WebGL shader");if(e.shaderSource(i,u),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){const l=e.getShaderInfoLog(i);throw e.deleteShader(i),new Error(`Roughen edges shader compile failed: ${l??"(no log)"}`)}return i},P=(e,r,u)=>{const i=e.createProgram();if(!i)throw new Error("Failed to create WebGL program");if(e.attachShader(i,r),e.attachShader(i,u),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){const l=e.getProgramInfoLog(i);throw e.deleteProgram(i),new Error(`Roughen edges program link failed: ${l??"(no log)"}`)}return i},L=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},V=e=>{const r=Math.round(e*1e3),u=(2654435769^Math.imul(r,2246822507))>>>0;return u===0?2654435769:u},G=e=>{let r=e;return r^=r<<13,r^=r>>>17,r^=r<<5,r>>>0},F=e=>{const r=new Uint8Array(x*x*4);let u=V(e);for(let i=0;i<r.length;i+=4)u=G(u),r[i]=u&255,u=G(u),r[i+1]=u&255,u=G(u),r[i+2]=u&255,r[i+3]=255;return r},O=(e,r,u)=>{const i=F(u);e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,x,x,0,e.RGBA,e.UNSIGNED_BYTE,i)},W=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL noise texture");return O(e,r,m),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT),e.bindTexture(e.TEXTURE_2D,null),r},$=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw h("roughen edges effect");const u=N(r,r.VERTEX_SHADER,d),i=N(r,r.FRAGMENT_SHADER,B),l=P(r,u,i);r.deleteShader(u),r.deleteShader(i);const y=r.createVertexArray();if(!y)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(y);const p=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t=r.createBuffer();if(!t)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,t),r.bufferData(r.ARRAY_BUFFER,p,r.STATIC_DRAW);const I=r.getAttribLocation(l,"aPos"),M=r.getAttribLocation(l,"aUv");r.enableVertexAttribArray(I),r.vertexAttribPointer(I,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(M),r.vertexAttribPointer(M,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const H=L(r),C=W(r);return r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),{gl:r,program:l,vao:y,vbo:t,sourceTexture:H,noiseTexture:C,uniforms:{uSource:r.getUniformLocation(l,"uSource"),uResolution:r.getUniformLocation(l,"uResolution"),uAmount:r.getUniformLocation(l,"uAmount"),uBorder:r.getUniformLocation(l,"uBorder"),uScale:r.getUniformLocation(l,"uScale"),uSeed:r.getUniformLocation(l,"uSeed"),uNoiseTexture:r.getUniformLocation(l,"uNoiseTexture")},cachedNoiseSeed:m}},z=c({type:"dev.remotion.effects.roughen-edges",label:"roughenEdges()",documentationLink:"https://www.remotion.dev/docs/effects/roughen-edges",calculateKey:e=>{const r=f(e);return`roughen-edges-${r.amount}-${r.border}-${r.scale}-${r.seed}`},implementations:{webgpu:g.Internals.createEffectImplementation({setup:e=>({...(0,A.DS)(e,"roughen-edges"),noiseData:new Uint8Array(0),noiseSeed:null}),apply:({source:e,width:r,height:u,params:i,state:l,gpuDevice:y})=>{if(!y)throw new Error("A WebGPU device is required for the roughen-edges effect");const p=f(i),t=new Float32Array([r,u,p.amount,p.border,p.scale,p.seed,0,0]);l.noiseSeed!==p.seed&&(l.noiseData=F(p.seed),l.noiseSeed=p.seed),(0,A.UI)({state:l,source:e,width:r,height:u,device:y,shader:w,uniformData:t},{sourceFilter:null,auxiliaryTexture:{data:l.noiseData,width:x,height:x,format:"rgba8unorm"}})},cleanup:A.Gl}),webgl2:g.Internals.createEffectImplementation({setup:e=>$(e),apply:({source:e,width:r,height:u,params:i,state:l,flipSourceY:y})=>{const p=f(i),{gl:t,program:I,vao:M,sourceTexture:H,noiseTexture:C,uniforms:E}=l;t.viewport(0,0,r,u),t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(I),t.bindVertexArray(M),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,H),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,C),l.cachedNoiseSeed!==p.seed&&(O(t,C,p.seed),l.cachedNoiseSeed=p.seed),E.uSource&&t.uniform1i(E.uSource,0),E.uResolution&&t.uniform2f(E.uResolution,r,u),E.uAmount&&t.uniform1f(E.uAmount,p.amount),E.uBorder&&t.uniform1f(E.uBorder,p.border),E.uScale&&t.uniform1f(E.uScale,p.scale),E.uSeed&&t.uniform1f(E.uSeed,p.seed),E.uNoiseTexture&&t.uniform1i(E.uNoiseTexture,1),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(null)},cleanup:({gl:e,program:r,vao:u,vbo:i,sourceTexture:l,noiseTexture:y})=>{e.deleteTexture(l),e.deleteTexture(y),e.deleteBuffer(i),e.deleteProgram(r),e.deleteVertexArray(u)}})},schema:a,validateParams:D})}}]);
