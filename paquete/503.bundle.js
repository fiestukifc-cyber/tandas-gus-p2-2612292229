"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[503],{4075(M,P,v){v.d(P,{b3:()=>E,c1:()=>d,db:()=>x,fX:()=>L,gu:()=>y});var x=(o,g)=>{if(o===null||typeof o!="object")throw new TypeError(`${g} effect requires a parameters object, but got ${JSON.stringify(o)}`)},d=(o,g)=>{if(typeof o!="number"||!Number.isFinite(o))throw new TypeError(`"${g}" must be a finite number, but got ${JSON.stringify(o)}`)},E=(o,g)=>{if(typeof o!="string"||o.length===0)throw new TypeError(`"${g}" must be a non-empty string, but got ${JSON.stringify(o)}`)},y=(o,g)=>{o!==void 0&&E(o,g)},L=(o,g)=>{if(o!==void 0&&typeof o!="boolean")throw new TypeError(`"${g}" must be a boolean, but got ${JSON.stringify(o)}`)}},9728(M,P,v){v.d(P,{DS:()=>L,Gl:()=>o,JR:()=>E,UI:()=>g,fH:()=>y});var x=new WeakMap,d=new WeakSet,E=({device:a,key:n,create:s})=>{if(d.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let b=x.get(a);if(!b){b=new Map,x.set(a,b);const A=b;a.lost.then(()=>{d.add(a),A.clear(),x.delete(a)})}if(b.has(n))return b.get(n);const T=s();return b.set(n,T),T},y=`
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
`,L=(a,n)=>{const s=a.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:s,label:n,resources:null}},o=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},g=({state:a,source:n,device:s,shader:b,uniformData:T},A=null)=>{const _=A?.sourceFilter??"linear",t=A?.auxiliaryTexture??null,m="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,S="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,R=Math.max(16,Math.ceil(T.byteLength/16)*16);if(a.resources&&(a.resources.device!==s||a.resources.shader!==b||a.resources.uniformBufferSize!==R||a.resources.sourceFilter!==_||(a.resources.auxiliary?.width??null)!==(t?.width??null)||(a.resources.auxiliary?.height??null)!==(t?.height??null)||(a.resources.auxiliary?.format??null)!==(t?.format??null))&&o(a),!a.resources){const w=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:s,format:w,alphaMode:"premultiplied"});const F=E({device:s,key:JSON.stringify(["single-pass",b,w,_,t?.format??null]),create:()=>{const N=s.createShaderModule({code:b,label:a.label}),I=s.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),z=s.createRenderPipeline({label:a.label,layout:s.createPipelineLayout({bindGroupLayouts:[I]}),vertex:{module:N,entryPoint:"vertex"},fragment:{module:N,entryPoint:"fragment",targets:[{format:w}]},primitive:{topology:"triangle-list"}}),k=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:_,minFilter:_});return{pipeline:z,sampler:k,bindGroupLayout:I}}}),W=s.createBuffer({size:R,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),$=t?{texture:s.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;a.resources={device:s,shader:b,uniformBufferSize:R,sourceFilter:_,auxiliary:$,pipeline:F.pipeline,uniforms:W,sampler:F.sampler,bindGroupLayout:F.bindGroupLayout,source:null}}const{resources:p}=a;if(p.source&&(p.source.width!==m||p.source.height!==S)&&(p.source.texture.destroy(),p.source=null),!p.source){const w=s.createTexture({size:[m,S],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),F=s.createBindGroup({layout:p.bindGroupLayout,entries:[...p.auxiliary?[{binding:3,resource:p.auxiliary.texture.createView()}]:[],{binding:0,resource:w.createView()},{binding:1,resource:p.sampler},{binding:2,resource:{buffer:p.uniforms}}]});p.source={texture:w,bindGroup:F,width:m,height:S}}t&&p.auxiliary&&p.auxiliary.uploadedData!==t.data&&(s.queue.writeTexture({texture:p.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),p.auxiliary.uploadedData=t.data),s.queue.copyExternalImageToTexture({source:n},{texture:p.source.texture,premultipliedAlpha:!0},[m,S]),s.queue.writeBuffer(p.uniforms,0,T);const G=s.createCommandEncoder(),U=G.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});U.setPipeline(p.pipeline),U.setBindGroup(0,p.source.bindGroup),U.draw(3),U.end(),s.queue.submit([G.finish()])}},8197(M,P,v){v.d(P,{$j:()=>E,FC:()=>n,HQ:()=>L,J:()=>g,Oj:()=>A,PQ:()=>d,XP:()=>b,Xb:()=>a,cz:()=>T,n7:()=>y,y0:()=>o,yk:()=>s,zp:()=>_});var x=v(4075),d=1,E=0,y=0,L={type:"number",min:0,max:1,step:.01,default:d,description:"Amount",hiddenFromList:!1},o={type:"number",min:0,step:.01,default:d,description:"Amount",hiddenFromList:!1},g={type:"number",min:-1,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:y,description:"Degrees"},n=(t,m)=>{t!==void 0&&(0,x.c1)(t,m)},s=(t,m)=>{if(t<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(t)}`)},b=(t,m)=>{if(t<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(t)}`)},T=(t,m)=>{if(t<-1)throw new TypeError(`"${m}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(t)}`)},A=t=>Math.max(0,Math.min(255,t)),_=(t,m)=>{t.clearRect(0,0,1,1),t.fillStyle=m,t.fillRect(0,0,1,1);const{data:S}=t.getImageData(0,0,1,1);return[S[0],S[1],S[2],S[3]]}},503(M,P,v){v.r(P),v.d(P,{noiseDisplacement:()=>k});var x=v(9728),d=v(8197),E=v(4075),y=v(3947),L=`
${x.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { size: vec2f, center: vec2f, radius: f32, strength: f32, seed: f32, grainSize: f32, passes: f32, blur: f32, feather: f32, biasDirection: f32, biasAmount: f32, }
const DISC = array<vec2f,9>(vec2f(0),vec2f(1,0),vec2f(-1,0),vec2f(0,1),vec2f(0,-1),vec2f(0.707,0.707),vec2f(-0.707,0.707),vec2f(0.707,-0.707),vec2f(-0.707,-0.707));
const DISC_W = array<f32,9>(1.0,0.7,0.7,0.7,0.7,0.5,0.5,0.5,0.5);
fn hash12(p: vec2f) -> f32 {
  var p3=fract(p.xyx*0.1031+vec3f(params.seed*0.0973));
  p3 += vec3f(dot(p3,p3.yzx+vec3f(33.33)));
  return fract((p3.x+p3.y)*p3.z);
}
fn valueNoise(p: vec2f) -> f32 {
  let i=floor(p); let f=fract(p); let u=f*f*(vec2f(3.0)-2.0*f);
  return mix(mix(hash12(i),hash12(i+vec2f(1,0)),u.x),mix(hash12(i+vec2f(0,1)),hash12(i+vec2f(1,1)),u.x),u.y);
}
fn noiseVector(p: vec2f) -> vec2f { return vec2f(valueNoise(p+vec2f(17.13,71.79)),valueNoise(p+vec2f(83.41,29.67)))*2.0-vec2f(1.0); }
fn effectMask(pixel: vec2f) -> f32 {
  let radius=params.radius*min(params.size.x,params.size.y);
  let distance=length(pixel-params.center*params.size);
  if(distance>=radius) { return 0.0; }
  if(params.feather<=0.0001) { return 1.0; }
  return 1.0-smoothstep(radius*(1.0-params.feather),radius,distance);
}
fn sampleSource(pixel: vec2f) -> vec4f { return textureSampleLevel(source,sourceSampler,clamp(pixel/params.size,vec2f(0),vec2f(1)),0); }
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let pixel=input.uv*params.size;
  let mask=effectMask(pixel);
  if(mask<=0.0 || params.strength<=0.0) { return textureSampleLevel(source,sourceSampler,input.uv,0); }
  let noiseCoord=pixel/max(params.grainSize,0.001);
  let direction=params.biasDirection*3.141592653589793/180.0;
  let displacement=(noiseVector(noiseCoord)+vec2f(cos(direction),sin(direction))*params.biasAmount)*params.strength*mask;
  let passes=max(i32(params.passes),1);
  let blurRadius=params.blur*mask;
  let blurTaps=select(1,9,blurRadius>0.5);
  var color=vec4f(0); var totalWeight=0.0;
  for(var s=0;s<12;s++) {
    if(s>=passes) { break; }
    let t=select(f32(s)/f32(max(passes-1,1)),1.0,passes==1);
    let samplePixel=pixel+displacement*t;
    let passWeight=1.0-t*0.6;
    for(var b=0;b<9;b++) {
      if(b>=blurTaps) { break; }
      let weight=passWeight*DISC_W[b];
      color += sampleSource(samplePixel+DISC[b]*blurRadius)*weight;
      totalWeight += weight;
    }
  }
  return color/totalWeight;
}

`,{createEffect:o,createWebGL2ContextError:g}=y.Internals,a=36,n=0,s=8,b=6,T=0,A=.25,_=0,t=0,m=12,S={center:{type:"uv-coordinate",step:.01,default:void 0,description:"Center"},radius:{type:"number",min:.001,max:1,step:.01,default:void 0,description:"Radius",hiddenFromList:!1},strength:{type:"number",min:0,max:200,step:.1,default:a,description:"Strength",hiddenFromList:!1},seed:{type:"number",step:1,default:n,description:"Seed",hiddenFromList:!1},grainSize:{type:"number",min:.1,max:100,step:.1,default:s,description:"Grain size",hiddenFromList:!1},passes:{type:"number",min:1,max:m,step:1,integer:!0,default:b,description:"Passes",hiddenFromList:!1},blur:{type:"number",min:0,max:100,step:.1,default:T,description:"Blur",hiddenFromList:!1},feather:{type:"number",min:0,max:1,step:.01,default:A,description:"Feather",hiddenFromList:!1},biasDirection:{type:"rotation-degrees",step:1,default:_,description:"Bias direction"},biasAmount:{type:"number",min:0,max:1,step:.01,default:t,description:"Bias amount",hiddenFromList:!1}},R=r=>({center:[...r.center],radius:r.radius,strength:r.strength??a,seed:r.seed??n,grainSize:r.grainSize??s,passes:r.passes??b,blur:r.blur??T,feather:r.feather??A,biasDirection:r.biasDirection??_,biasAmount:r.biasAmount??t}),p=(r,e)=>{if(!Array.isArray(r)||r.length!==2||r.some(h=>typeof h!="number"||!Number.isFinite(h)))throw new TypeError(`"${e}" must be a [number, number] tuple`)},G=(r,e)=>{if(r!==void 0&&!Number.isInteger(r))throw new TypeError(`"${e}" must be an integer, but got ${JSON.stringify(r)}`)},U=(r,e)=>{if(r<=0)throw new TypeError(`"${e}" must be greater than 0, but got ${JSON.stringify(r)}`)},w=(r,e,h)=>{if(r>e)throw new TypeError(`"${h}" must be <= ${e}, but got ${JSON.stringify(r)}`)},F=r=>{(0,E.db)(r,"Noise Displacement"),p(r.center,"center"),(0,E.c1)(r.radius,"radius"),(0,d.FC)(r.strength,"strength"),(0,d.FC)(r.seed,"seed"),(0,d.FC)(r.grainSize,"grainSize"),(0,d.FC)(r.passes,"passes"),G(r.passes,"passes"),(0,d.FC)(r.blur,"blur"),(0,d.FC)(r.feather,"feather"),(0,d.FC)(r.biasDirection,"biasDirection"),(0,d.FC)(r.biasAmount,"biasAmount");const e=R(r);if((0,d.yk)(e.center[0],"center[0]"),(0,d.yk)(e.center[1],"center[1]"),U(e.radius,"radius"),(0,d.yk)(e.radius,"radius"),e.strength<0)throw new TypeError(`"strength" must be >= 0, but got ${JSON.stringify(e.strength)}`);if(U(e.grainSize,"grainSize"),U(e.passes,"passes"),w(e.passes,m,"passes"),e.blur<0)throw new TypeError(`"blur" must be >= 0, but got ${JSON.stringify(e.blur)}`);if((0,d.yk)(e.feather,"feather"),e.biasAmount<0)throw new TypeError(`"biasAmount" must be >= 0, but got ${JSON.stringify(e.biasAmount)}`)},W=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,$=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uStrength;
uniform float uSeed;
uniform float uGrainSize;
uniform int uPasses;
uniform float uBlur;
uniform float uFeather;
uniform float uBiasDirection;
uniform float uBiasAmount;

const float PI = 3.141592653589793;
const vec2 DISC[9] = vec2[9](
	vec2(0.0, 0.0),
	vec2(1.0, 0.0), vec2(-1.0, 0.0), vec2(0.0, 1.0), vec2(0.0, -1.0),
	vec2(0.707, 0.707), vec2(-0.707, 0.707),
	vec2(0.707, -0.707), vec2(-0.707, -0.707)
);
const float DISC_W[9] = float[9](1.0, 0.7, 0.7, 0.7, 0.7, 0.5, 0.5, 0.5, 0.5);

float hash12(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * 0.1031 + uSeed * 0.0973);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
		mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
		u.y
	);
}

vec2 noiseVector(vec2 p) {
	return vec2(
		valueNoise(p + vec2(17.13, 71.79)),
		valueNoise(p + vec2(83.41, 29.67))
	) * 2.0 - 1.0;
}

float effectMask(vec2 pixel) {
	vec2 centerPx = uCenter * uResolution;
	float radiusPx = uRadius * min(uResolution.x, uResolution.y);
	float dist = length(pixel - centerPx);

	if (dist >= radiusPx) {
		return 0.0;
	}

	if (uFeather <= 0.0001) {
		return 1.0;
	}

	float inner = radiusPx * (1.0 - uFeather);
	return 1.0 - smoothstep(inner, radiusPx, dist);
}

vec4 sampleSource(vec2 pixel) {
	vec2 uv = clamp(
		vec2(pixel.x / uResolution.x, 1.0 - pixel.y / uResolution.y),
		vec2(0.0),
		vec2(1.0)
	);
	return texture(uSource, uv);
}

void main() {
	vec2 pixel = vec2(vUv.x, 1.0 - vUv.y) * uResolution;
	float mask = effectMask(pixel);

	if (mask <= 0.0 || uStrength <= 0.0) {
		fragColor = texture(uSource, vUv);
		return;
	}

	vec2 noiseCoord = pixel / max(uGrainSize, 0.001);
	vec2 biasDir = vec2(
		cos(uBiasDirection * PI / 180.0),
		sin(uBiasDirection * PI / 180.0)
	);
	vec2 displacement = (noiseVector(noiseCoord) + biasDir * uBiasAmount) * uStrength * mask;
	int passes = max(uPasses, 1);
	float blurRadius = uBlur * mask;
	int blurTaps = blurRadius > 0.5 ? 9 : 1;

	vec4 color = vec4(0.0);
	float totalWeight = 0.0;
	for (int s = 0; s < 12; s++) {
		if (s >= passes) {
			break;
		}

		float t = passes == 1 ? 1.0 : float(s) / float(passes - 1);
		vec2 samplePixel = pixel + displacement * t;
		float passWeight = 1.0 - t * 0.6;

		for (int b = 0; b < 9; b++) {
			if (b >= blurTaps) {
				break;
			}

			float weight = passWeight * DISC_W[b];
			color += sampleSource(samplePixel + DISC[b] * blurRadius) * weight;
			totalWeight += weight;
		}
	}

	fragColor = color / totalWeight;
}
`,N=(r,e,h)=>{const u=r.createShader(e);if(!u)throw new Error("Failed to create WebGL shader");if(r.shaderSource(u,h),r.compileShader(u),!r.getShaderParameter(u,r.COMPILE_STATUS)){const l=r.getShaderInfoLog(u);throw r.deleteShader(u),new Error(`Noise displacement shader compile failed: ${l??"(no log)"}`)}return u},I=(r,e,h)=>{const u=r.createProgram();if(!u)throw new Error("Failed to create WebGL program");if(r.attachShader(u,e),r.attachShader(u,h),r.linkProgram(u),!r.getProgramParameter(u,r.LINK_STATUS)){const l=r.getProgramInfoLog(u);throw r.deleteProgram(u),new Error(`Noise displacement program link failed: ${l??"(no log)"}`)}return u},z=r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw g("noise displacement effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const h=N(e,e.VERTEX_SHADER,W),u=N(e,e.FRAGMENT_SHADER,$),l=I(e,h,u);e.deleteShader(h),e.deleteShader(u);const D=e.createVertexArray();if(!D)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(D);const f=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),i=e.createBuffer();if(!i)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,f,e.STATIC_DRAW);const B=e.getAttribLocation(l,"aPos"),O=e.getAttribLocation(l,"aUv");e.enableVertexAttribArray(B),e.vertexAttribPointer(B,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(O),e.vertexAttribPointer(O,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const C=e.createTexture();if(!C)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,C),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:l,vao:D,vbo:i,texture:C,uniforms:{uSource:e.getUniformLocation(l,"uSource"),uResolution:e.getUniformLocation(l,"uResolution"),uCenter:e.getUniformLocation(l,"uCenter"),uRadius:e.getUniformLocation(l,"uRadius"),uStrength:e.getUniformLocation(l,"uStrength"),uSeed:e.getUniformLocation(l,"uSeed"),uGrainSize:e.getUniformLocation(l,"uGrainSize"),uPasses:e.getUniformLocation(l,"uPasses"),uBlur:e.getUniformLocation(l,"uBlur"),uFeather:e.getUniformLocation(l,"uFeather"),uBiasDirection:e.getUniformLocation(l,"uBiasDirection"),uBiasAmount:e.getUniformLocation(l,"uBiasAmount")}}},k=o({type:"dev.remotion.effects.noiseDisplacement",label:"noiseDisplacement()",documentationLink:"https://www.remotion.dev/docs/effects/noise-displacement",calculateKey:r=>{const e=R(r);return`noise-displacement-${e.center.join(":")}-${e.radius}-${e.strength}-${e.seed}-${e.grainSize}-${e.passes}-${e.blur}-${e.feather}-${e.biasDirection}-${e.biasAmount}`},implementations:{webgpu:y.Internals.createEffectImplementation({setup:r=>(0,x.DS)(r,"noise-displacement"),apply:({source:r,width:e,height:h,params:u,state:l,gpuDevice:D})=>{if(!D)throw new Error("A WebGPU device is required for the noise-displacement effect");const f=R(u),i=new Float32Array([e,h,f.center[0],f.center[1],f.radius,f.strength,f.seed,f.grainSize,f.passes,f.blur,f.feather,f.biasDirection,f.biasAmount,0,0,0]);(0,x.UI)({state:l,source:r,width:e,height:h,device:D,shader:L,uniformData:i})},cleanup:x.Gl}),webgl2:y.Internals.createEffectImplementation({setup:r=>z(r),apply:({source:r,width:e,height:h,params:u,state:l,flipSourceY:D})=>{const f=R(u),{gl:i,program:B,texture:O,vao:C,uniforms:c}=l;i.viewport(0,0,e,h),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,O),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,r),i.useProgram(B),c.uSource&&i.uniform1i(c.uSource,0),c.uResolution&&i.uniform2f(c.uResolution,e,h),c.uCenter&&i.uniform2f(c.uCenter,f.center[0],f.center[1]),c.uRadius&&i.uniform1f(c.uRadius,f.radius),c.uStrength&&i.uniform1f(c.uStrength,f.strength),c.uSeed&&i.uniform1f(c.uSeed,f.seed),c.uGrainSize&&i.uniform1f(c.uGrainSize,f.grainSize),c.uPasses&&i.uniform1i(c.uPasses,f.passes),c.uBlur&&i.uniform1f(c.uBlur,f.blur),c.uFeather&&i.uniform1f(c.uFeather,f.feather),c.uBiasDirection&&i.uniform1f(c.uBiasDirection,f.biasDirection),c.uBiasAmount&&i.uniform1f(c.uBiasAmount,f.biasAmount),i.bindVertexArray(C),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:r,program:e,vao:h,vbo:u,texture:l})=>{r.deleteTexture(l),r.deleteBuffer(u),r.deleteProgram(e),r.deleteVertexArray(h)}})},schema:S,validateParams:F})}}]);
