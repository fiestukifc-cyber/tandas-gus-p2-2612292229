"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[4407],{4075(G,C,h){h.d(C,{b3:()=>c,c1:()=>S,db:()=>b,fX:()=>x,gu:()=>_});var b=(s,p)=>{if(s===null||typeof s!="object")throw new TypeError(`${p} effect requires a parameters object, but got ${JSON.stringify(s)}`)},S=(s,p)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${p}" must be a finite number, but got ${JSON.stringify(s)}`)},c=(s,p)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${p}" must be a non-empty string, but got ${JSON.stringify(s)}`)},_=(s,p)=>{s!==void 0&&c(s,p)},x=(s,p)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${p}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(G,C,h){h.d(C,{DS:()=>x,Gl:()=>s,JR:()=>c,UI:()=>p,fH:()=>_});var b=new WeakMap,S=new WeakSet,c=({device:r,key:i,create:l})=>{if(S.has(r))throw new Error("Cannot create WebGPU resources with a lost device");let g=b.get(r);if(!g){g=new Map,b.set(r,g);const T=g;r.lost.then(()=>{S.add(r),T.clear(),b.delete(r)})}if(g.has(i))return g.get(i);const w=l();return g.set(i,w),w},_=`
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
`,x=(r,i)=>{const l=r.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:l,label:i,resources:null}},s=r=>{r.resources?.source?.texture.destroy(),r.resources?.uniforms.destroy(),r.resources?.auxiliary?.texture.destroy(),r.resources=null,r.context.unconfigure()},p=({state:r,source:i,device:l,shader:g,uniformData:w},T=null)=>{const F=T?.sourceFilter??"linear",o=T?.auxiliaryTexture??null,v="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,E="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,O=Math.max(16,Math.ceil(w.byteLength/16)*16);if(r.resources&&(r.resources.device!==l||r.resources.shader!==g||r.resources.uniformBufferSize!==O||r.resources.sourceFilter!==F||(r.resources.auxiliary?.width??null)!==(o?.width??null)||(r.resources.auxiliary?.height??null)!==(o?.height??null)||(r.resources.auxiliary?.format??null)!==(o?.format??null))&&s(r),!r.resources){const P=navigator.gpu.getPreferredCanvasFormat();r.context.configure({device:l,format:P,alphaMode:"premultiplied"});const L=c({device:l,key:JSON.stringify(["single-pass",g,P,F,o?.format??null]),create:()=>{const M=l.createShaderModule({code:g,label:r.label}),W=l.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),I=l.createRenderPipeline({label:r.label,layout:l.createPipelineLayout({bindGroupLayouts:[W]}),vertex:{module:M,entryPoint:"vertex"},fragment:{module:M,entryPoint:"fragment",targets:[{format:P}]},primitive:{topology:"triangle-list"}}),$=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:F,minFilter:F});return{pipeline:I,sampler:$,bindGroupLayout:W}}}),B=l.createBuffer({size:O,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),N=o?{texture:l.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;r.resources={device:l,shader:g,uniformBufferSize:O,sourceFilter:F,auxiliary:N,pipeline:L.pipeline,uniforms:B,sampler:L.sampler,bindGroupLayout:L.bindGroupLayout,source:null}}const{resources:d}=r;if(d.source&&(d.source.width!==v||d.source.height!==E)&&(d.source.texture.destroy(),d.source=null),!d.source){const P=l.createTexture({size:[v,E],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),L=l.createBindGroup({layout:d.bindGroupLayout,entries:[...d.auxiliary?[{binding:3,resource:d.auxiliary.texture.createView()}]:[],{binding:0,resource:P.createView()},{binding:1,resource:d.sampler},{binding:2,resource:{buffer:d.uniforms}}]});d.source={texture:P,bindGroup:L,width:v,height:E}}o&&d.auxiliary&&d.auxiliary.uploadedData!==o.data&&(l.queue.writeTexture({texture:d.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),d.auxiliary.uploadedData=o.data),l.queue.copyExternalImageToTexture({source:i},{texture:d.source.texture,premultipliedAlpha:!0},[v,E]),l.queue.writeBuffer(d.uniforms,0,w);const A=l.createCommandEncoder(),U=A.beginRenderPass({colorAttachments:[{view:r.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});U.setPipeline(d.pipeline),U.setBindGroup(0,d.source.bindGroup),U.draw(3),U.end(),l.queue.submit([A.finish()])}},7525(G,C,h){h.d(C,{B:()=>_,o:()=>c});var b=h(9728),S=h(8197),c=(x,s)=>{const p=document.createElement("canvas");p.width=1,p.height=1;const r=p.getContext("2d",{willReadFrequently:!0});if(!r)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,b.DS)(x,s),colorContext:r,colors:null}},_=(x,s)=>{const p=JSON.stringify(s);if(x.colors?.key===p)return x.colors.data;const r=new Uint8Array(s.length*4);for(let i=0;i<s.length;i++)r.set((0,S.zp)(x.colorContext,s[i]),i*4);return x.colors={key:p,data:r},r}},8197(G,C,h){h.d(C,{$j:()=>c,FC:()=>i,HQ:()=>x,J:()=>p,Oj:()=>T,PQ:()=>S,XP:()=>g,Xb:()=>r,cz:()=>w,n7:()=>_,y0:()=>s,yk:()=>l,zp:()=>F});var b=h(4075),S=1,c=0,_=0,x={type:"number",min:0,max:1,step:.01,default:S,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:S,description:"Amount",hiddenFromList:!1},p={type:"number",min:-1,max:1,step:.01,default:c,description:"Amount",hiddenFromList:!1},r={type:"rotation-degrees",step:1,default:_,description:"Degrees"},i=(o,v)=>{o!==void 0&&(0,b.c1)(o,v)},l=(o,v)=>{if(o<0)throw new TypeError(`"${v}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${v}" must be <= 1, but got ${JSON.stringify(o)}`)},g=(o,v)=>{if(o<0)throw new TypeError(`"${v}" must be >= 0, but got ${JSON.stringify(o)}`)},w=(o,v)=>{if(o<-1)throw new TypeError(`"${v}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${v}" must be <= 1, but got ${JSON.stringify(o)}`)},T=o=>Math.max(0,Math.min(255,o)),F=(o,v)=>{o.clearRect(0,0,1,1),o.fillStyle=v,o.fillRect(0,0,1,1);const{data:E}=o.getImageData(0,0,1,1);return[E[0],E[1],E[2],E[3]]}},4407(G,C,h){h.r(C),h.d(C,{liquidContours:()=>$,liquidContoursSchema:()=>d});var b=h(9728),S=h(7525),c=h(8197),_=h(4075),x=h(3947),s=`
${b.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {
 geometry: vec4f,
 noise: vec4f,
 offset: vec4f,
 first: vec4f,
 second: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}

fn hash(p: vec2f) -> f32 {
 var p3 = fract(p.xyx * 0.1031);
 p3 += vec3f(dot(p3, p3.yzx + vec3f(33.33) + vec3f(params.noise.z * 0.013)));
 return fract((p3.x + p3.y) * p3.z);
}
fn valueNoise(p: vec2f) -> f32 {
 let i = floor(p);
 let f = fract(p);
 let u = f * f * f * (f * (f * 6.0 - vec2f(15.0)) + vec2f(10.0));
 return mix(mix(hash(i), hash(i + vec2f(1, 0)), u.x), mix(hash(i + vec2f(0, 1)), hash(i + vec2f(1)), u.x), u.y);
}

fn fbm(position: vec2f) -> f32 {
 var p = position;
 var value = 0.0;
 var amplitude = 0.5;
 var total = 0.0;
 let persistence = mix(0.2, 0.58, params.noise.x);
 let rotate = mat2x2f(0.80, 0.60, -0.60, 0.80);
 for (var i = 0; i < 5; i++) {
  let octave = f32(i) / 4.0;
  let detail = mix(0.45, 1.0, params.noise.x);
  let octaveWeight = mix(1.0, 1.0 - smoothstep(0.4, 1.0, octave), 1.0 - detail);
  value += amplitude * octaveWeight * valueNoise(p);
  total += amplitude * octaveWeight;
  p = rotate * p * 2.03 + vec2f(13.17, 7.31);
  amplitude *= persistence;
 }
 return value / total;
}

fn waveAt(pixel: vec2f) -> f32 {
 let position = pixel + params.offset.xy;
 let p = position / max(params.geometry.w, 0.001) + vec2f(params.noise.z * 0.137, params.noise.z * 0.193);
 let warp = vec2f(fbm(p + vec2f(5.2, 1.3)), fbm(p + vec2f(1.7, 9.2))) - vec2f(0.5);
 let roundRotation = mat2x2f(0.7071, 0.7071, -0.7071, 0.7071);
 let roundedField = mix(valueNoise(p * 0.9), valueNoise(roundRotation * p * 0.78 + vec2f(8.3, 2.7)), 0.45);
 let detailedField = fbm(p + warp * mix(0.35, 1.8, params.noise.x));
 let detailMix = smoothstep(0.0, 1.0, params.noise.x);
 let field = mix(roundedField, detailedField, detailMix);
 let levels = max(max(params.geometry.x, params.geometry.y) / max(params.geometry.z, 0.001), 1.0);
 return sin((field * levels + params.noise.w) * 6.28318530718);

}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let pixel = vec2f(input.position.x, params.geometry.y - input.position.y);
 let wave = waveAt(pixel);
 var derivative = fwidth(wave);
 if (i32(params.geometry.y) % 2 != 0) {
  // Match WebGL's bottom-origin derivative quads on odd-height targets.
  let neighborY = select(-1.0, 1.0, i32(pixel.y) % 2 == 0);
  derivative = abs(dpdx(wave)) + abs(waveAt(pixel + vec2f(0, neighborY)) - wave);
 }
 let edgeWidth = derivative * mix(0.15, 1.4, params.noise.y);
 let selector = smoothstep(-edgeWidth, edgeWidth, wave);
 let color = mix(params.first, params.second, selector);
 return vec4f(color.rgb * color.a, color.a);

}
`,{createEffect:p,createWebGL2ContextError:r}=x.Internals,i="#ff1a0a",l="#050505",g=62,w=300,T=0,F=1,o=4,v=13.4,E=0,O=3.23,d={firstColor:{type:"color",default:i,description:"First color"},secondColor:{type:"color",default:l,description:"Second color"},spacing:{type:"number",min:2,max:300,step:1,default:g,description:"Spacing",hiddenFromList:!1},scale:{type:"number",min:20,max:1e3,step:1,default:w,description:"Scale",hiddenFromList:!1},complexity:{type:"number",min:0,max:1,step:.01,default:T,description:"Complexity",hiddenFromList:!1},smoothness:{type:"number",min:0,max:1,step:.01,default:F,description:"Edge smoothness",hiddenFromList:!1},seed:{type:"number",step:1,default:o,description:"Seed",hiddenFromList:!1},offsetX:{type:"number",step:.1,default:v,description:"Offset X",hiddenFromList:!1},offsetY:{type:"number",step:.1,default:E,description:"Offset Y",hiddenFromList:!1},phase:{type:"number",step:.01,default:O,description:"Phase",hiddenFromList:!1}},A=e=>({firstColor:e.firstColor??i,secondColor:e.secondColor??l,spacing:e.spacing??g,scale:e.scale??w,complexity:e.complexity??T,smoothness:e.smoothness??F,seed:e.seed??o,offsetX:e.offsetX??v,offsetY:e.offsetY??E,phase:e.phase??O}),U=(e,t)=>{if(e<=0)throw new TypeError(`"${t}" must be greater than 0, but got ${JSON.stringify(e)}`)},P=e=>{(0,_.db)(e,"Liquid contours"),(0,_.gu)(e.firstColor,"firstColor"),(0,_.gu)(e.secondColor,"secondColor"),(0,c.FC)(e.spacing,"spacing"),(0,c.FC)(e.scale,"scale"),(0,c.FC)(e.complexity,"complexity"),(0,c.FC)(e.smoothness,"smoothness"),(0,c.FC)(e.seed,"seed"),(0,c.FC)(e.offsetX,"offsetX"),(0,c.FC)(e.offsetY,"offsetY"),(0,c.FC)(e.phase,"phase");const t=A(e);U(t.spacing,"spacing"),U(t.scale,"scale"),(0,c.yk)(t.complexity,"complexity"),(0,c.yk)(t.smoothness,"smoothness")},L=`#version 300 es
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

uniform vec2 uResolution;
uniform vec4 uFirstColor;
uniform vec4 uSecondColor;
uniform float uSpacing;
uniform float uScale;
uniform float uComplexity;
uniform float uSmoothness;
uniform float uSeed;
uniform vec2 uOffset;
uniform float uPhase;

float hash(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33 + uSeed * 0.013);
	return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
	return mix(
		mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
		mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0)), u.x),
		u.y
	);
}

float fbm(vec2 p) {
	float value = 0.0;
	float amplitude = 0.5;
	float total = 0.0;
	float persistence = mix(0.2, 0.58, uComplexity);
	mat2 rotate = mat2(0.80, 0.60, -0.60, 0.80);

	for (int i = 0; i < 5; i++) {
		float octave = float(i) / 4.0;
		float detail = mix(0.45, 1.0, uComplexity);
		float octaveWeight = mix(1.0, 1.0 - smoothstep(0.4, 1.0, octave), 1.0 - detail);
		value += amplitude * octaveWeight * valueNoise(p);
		total += amplitude * octaveWeight;
		p = rotate * p * 2.03 + vec2(13.17, 7.31);
		amplitude *= persistence;
	}

	return value / total;
}

void main() {
	vec2 position = gl_FragCoord.xy + uOffset;
	vec2 p = position / max(uScale, 0.001) + vec2(uSeed * 0.137, uSeed * 0.193);
	vec2 warp = vec2(fbm(p + vec2(5.2, 1.3)), fbm(p + vec2(1.7, 9.2))) - 0.5;
	mat2 roundRotation = mat2(0.7071, 0.7071, -0.7071, 0.7071);
	float roundedField = mix(
		valueNoise(p * 0.9),
		valueNoise(roundRotation * p * 0.78 + vec2(8.3, 2.7)),
		0.45
	);
	float detailedField = fbm(p + warp * mix(0.35, 1.8, uComplexity));
	float detailMix = smoothstep(0.0, 1.0, uComplexity);
	float field = mix(roundedField, detailedField, detailMix);
	float levels = max(max(uResolution.x, uResolution.y) / max(uSpacing, 0.001), 1.0);
	float wave = sin((field * levels + uPhase) * 6.28318530718);
	float edgeWidth = fwidth(wave) * mix(0.15, 1.4, uSmoothness);
	float selector = smoothstep(-edgeWidth, edgeWidth, wave);
	vec4 color = mix(uFirstColor, uSecondColor, selector);
	fragColor = vec4(color.rgb * color.a, color.a);
}
`,N=(e,t,u)=>{const a=e.createShader(t);if(!a)throw new Error("Failed to create WebGL shader");if(e.shaderSource(a,u),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)){const f=e.getShaderInfoLog(a);throw e.deleteShader(a),new Error(`Liquid contours shader compile failed: ${f??"(no log)"}`)}return a},M=e=>{const t=N(e,e.VERTEX_SHADER,L),u=N(e,e.FRAGMENT_SHADER,B),a=e.createProgram();if(!a)throw new Error("Failed to create WebGL program");if(e.attachShader(a,t),e.attachShader(a,u),e.linkProgram(a),e.deleteShader(t),e.deleteShader(u),!e.getProgramParameter(a,e.LINK_STATUS)){const f=e.getProgramInfoLog(a);throw e.deleteProgram(a),new Error(`Liquid contours program link failed: ${f??"(no log)"}`)}return a},W=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw r("liquid contours effect");const u=M(t),a=t.createVertexArray();if(!a)throw new Error("Failed to create WebGL vertex array");t.bindVertexArray(a);const f=t.createBuffer();if(!f)throw new Error("Failed to create WebGL buffer");t.bindBuffer(t.ARRAY_BUFFER,f),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t.STATIC_DRAW);const R=t.getAttribLocation(u,"aPos"),y=t.getAttribLocation(u,"aUv");t.enableVertexAttribArray(R),t.vertexAttribPointer(R,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(y),t.vertexAttribPointer(y,2,t.FLOAT,!1,16,8),t.bindVertexArray(null);const n=document.createElement("canvas");n.width=1,n.height=1;const D=n.getContext("2d",{willReadFrequently:!0});if(!D)throw new Error("Failed to acquire 2D context for color parsing");return{gl:t,program:u,vao:a,vbo:f,colorCtx:D,uniforms:{uResolution:t.getUniformLocation(u,"uResolution"),uFirstColor:t.getUniformLocation(u,"uFirstColor"),uSecondColor:t.getUniformLocation(u,"uSecondColor"),uSpacing:t.getUniformLocation(u,"uSpacing"),uScale:t.getUniformLocation(u,"uScale"),uComplexity:t.getUniformLocation(u,"uComplexity"),uSmoothness:t.getUniformLocation(u,"uSmoothness"),uSeed:t.getUniformLocation(u,"uSeed"),uOffset:t.getUniformLocation(u,"uOffset"),uPhase:t.getUniformLocation(u,"uPhase")},cachedFirstColor:"",cachedFirstColorRgba:[255,26,10,255],cachedSecondColor:"",cachedSecondColorRgba:[5,5,5,255]}},I=e=>[e[0]/255,e[1]/255,e[2]/255,e[3]/255],$=p({type:"dev.remotion.effects.liquidContours",label:"liquidContours()",documentationLink:"https://www.remotion.dev/docs/effects/liquid-contours",calculateKey:e=>{const t=A(e);return`liquid-contours-${t.firstColor}-${t.secondColor}-${t.spacing}-${t.scale}-${t.complexity}-${t.smoothness}-${t.seed}-${t.offsetX}-${t.offsetY}-${t.phase}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:e=>(0,S.o)(e,"liquid-contours"),apply:({source:e,width:t,height:u,params:a,state:f,gpuDevice:R})=>{if(!R)throw new Error("A WebGPU device is required for the liquid-contours effect");const y=A(a),n=(0,S.B)(f,[y.firstColor,y.secondColor]),D=new Float32Array([t,u,y.spacing,y.scale,y.complexity,y.smoothness,y.seed,y.phase,y.offsetX,y.offsetY,0,0,n[0]/255,n[1]/255,n[2]/255,n[3]/255,n[4]/255,n[5]/255,n[6]/255,n[7]/255]);(0,b.UI)({state:f,source:e,width:t,height:u,device:R,shader:s,uniformData:D})},cleanup:b.Gl}),webgl2:x.Internals.createEffectImplementation({setup:W,apply:({width:e,height:t,params:u,state:a})=>{const f=A(u);a.cachedFirstColor!==f.firstColor&&(a.cachedFirstColor=f.firstColor,a.cachedFirstColorRgba=(0,c.zp)(a.colorCtx,f.firstColor)),a.cachedSecondColor!==f.secondColor&&(a.cachedSecondColor=f.secondColor,a.cachedSecondColorRgba=(0,c.zp)(a.colorCtx,f.secondColor));const R=I(a.cachedFirstColorRgba),y=I(a.cachedSecondColorRgba),{gl:n,program:D,vao:V,uniforms:m}=a;n.viewport(0,0,e,t),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.useProgram(D),m.uResolution&&n.uniform2f(m.uResolution,e,t),m.uFirstColor&&n.uniform4f(m.uFirstColor,...R),m.uSecondColor&&n.uniform4f(m.uSecondColor,...y),m.uSpacing&&n.uniform1f(m.uSpacing,f.spacing),m.uScale&&n.uniform1f(m.uScale,f.scale),m.uComplexity&&n.uniform1f(m.uComplexity,f.complexity),m.uSmoothness&&n.uniform1f(m.uSmoothness,f.smoothness),m.uSeed&&n.uniform1f(m.uSeed,f.seed),m.uOffset&&n.uniform2f(m.uOffset,f.offsetX,f.offsetY),m.uPhase&&n.uniform1f(m.uPhase,f.phase),n.bindVertexArray(V),n.drawArrays(n.TRIANGLE_STRIP,0,4),n.bindVertexArray(null),n.useProgram(null)},cleanup:({gl:e,program:t,vao:u,vbo:a})=>{e.deleteBuffer(a),e.deleteProgram(t),e.deleteVertexArray(u)}})},schema:d,validateParams:P})}}]);
