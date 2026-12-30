"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5223],{5223(z,T,d){d.r(T),d.d(T,{burlap:()=>M});var b=d(9728),E=d(7525),p=d(8197),_=d(4075),g=d(3947),u=`
${b.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {
 geometry: vec4f,
 values: vec4f,
 color: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}
fn glslModulo(value: f32, divisor: f32) -> f32 { return value - divisor * floor(value / divisor); }

fn hash21(p: vec2f) -> f32 {
 var p3 = fract(p.xyx * vec3f(443.8975, 397.2973, 491.1871));
 p3 += vec3f(dot(p3, p3.yzx + vec3f(19.19) + vec3f(params.values.y * 0.137)));
 return fract((p3.x + p3.y) * p3.z);
}
fn valueNoise(p: vec2f) -> f32 {
 let i = floor(p);
 var f = fract(p);
 f = f * f * (vec2f(3.0) - 2.0 * f);
 let a = hash21(i);
 let b = hash21(i + vec2f(1, 0));
 let c = hash21(i + vec2f(0, 1));
 let d = hash21(i + vec2f(1, 1));
 return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
fn strand(value: f32) -> f32 {
 let centered = abs(fract(value) - 0.5);
 return 1.0 - smoothstep(0.2, 0.5, centered);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let texColor = sampleSource(vUv);
 let alpha = texColor.a;
 if (alpha <= 0.001) { return vec4f(0); }
 if (params.geometry.z <= 0.0) { return texColor; }
 // Match WebGL pixel centers without interpolated-UV rounding.
 let fragPos = vec2f(input.position.x, params.geometry.y - input.position.y);
 let strandSize = max(params.geometry.w, 0.001);
 let weave = fragPos / strandSize;
 let roughness = params.values.x;
 let seed = params.values.y;
 let rowJitter = (hash21(vec2f(floor(weave.y), 13.17)) - 0.5) * roughness * 0.28;
 let columnJitter = (hash21(vec2f(71.43, floor(weave.x))) - 0.5) * roughness * 0.28;
 let vertical = strand(weave.x + rowJitter);
 let horizontal = strand(weave.y + columnJitter);
 let cellParity = glslModulo(floor(weave.x) + floor(weave.y), 2.0);
 let overUnder = mix(vertical, horizontal, cellParity);
 let ridge = max(max(vertical, horizontal) * 0.45, overUnder * 0.75);
 let gaps = (1.0 - vertical) * (1.0 - horizontal);
 let coarse = valueNoise(fragPos / (strandSize * 7.0) + vec2f(seed * 1.7, seed * 0.6));
 let fine = valueNoise(fragPos / max(strandSize * 0.55, 0.5) + vec2f(seed * 3.1, 4.7));
 let dashH = smoothstep(0.64, 0.98, hash21(floor(vec2f(weave.x * 2.0, weave.y)) + vec2f(23.9))) * horizontal;
 let dashV = smoothstep(0.64, 0.98, hash21(floor(vec2f(weave.x, weave.y * 2.0)) + vec2f(91.4))) * vertical;
 var texture = 0.0;
 texture += (ridge - 0.42) * 0.22;
 texture -= gaps * 0.18;
 texture += (coarse - 0.5) * 0.18 * roughness;
 texture += (fine - 0.5) * 0.16 * roughness;
 texture -= (dashH + dashV) * 0.08 * roughness;
 var rgb = texColor.rgb / alpha;
 let darkFiber = clamp(-texture * 3.2 + gaps * 0.12 + (dashH + dashV) * 0.18, 0.0, 1.0);
 let shaded = mix(rgb, params.color.rgb, darkFiber * params.color.a);
 let textured = clamp(shaded * (1.0 + max(texture, 0.0) * 0.45), vec3f(0), vec3f(1));
 rgb = mix(rgb, textured, params.geometry.z);
 return vec4f(rgb * alpha, alpha);

}
`,{createEffect:f,createWebGL2ContextError:o}=g.Internals,n=.55,s=5,m=.7,w=0,S="#000000",P={amount:{type:"number",min:0,max:1,step:.01,default:n,description:"Amount",hiddenFromList:!1},size:{type:"number",min:.1,max:80,step:.1,default:s,description:"Size",hiddenFromList:!1},roughness:{type:"number",min:0,max:1,step:.01,default:m,description:"Roughness",hiddenFromList:!1},seed:{type:"number",step:1,default:w,description:"Seed",hiddenFromList:!1},color:{type:"color",default:S,description:"Color"}},t=r=>({amount:r.amount??n,size:r.size??s,roughness:r.roughness??m,seed:r.seed??w,color:r.color??S}),h=(r,e)=>{if(r<=0)throw new TypeError(`"${e}" must be greater than 0, but got ${JSON.stringify(r)}`)},y=r=>{(0,_.db)(r,"Burlap"),(0,p.FC)(r.amount,"amount"),(0,p.FC)(r.size,"size"),(0,p.FC)(r.roughness,"roughness"),(0,p.FC)(r.seed,"seed"),(0,_.gu)(r.color,"color");const e=t(r);(0,p.yk)(e.amount,"amount"),h(e.size,"size"),(0,p.yk)(e.roughness,"roughness")},F=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,c=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uAmount;
uniform float uSize;
uniform float uRoughness;
uniform float uSeed;
uniform vec4 uColor;

float hash21(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * vec3(443.8975, 397.2973, 491.1871));
	p3 += dot(p3, p3.yzx + 19.19 + uSeed * 0.137);
	return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);

	float a = hash21(i);
	float b = hash21(i + vec2(1.0, 0.0));
	float c = hash21(i + vec2(0.0, 1.0));
	float d = hash21(i + vec2(1.0, 1.0));

	return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float strand(float value) {
	float centered = abs(fract(value) - 0.5);
	return 1.0 - smoothstep(0.2, 0.5, centered);
}

void main() {
	vec4 texColor = texture(uSource, vUv);
	float alpha = texColor.a;

	if (alpha <= 0.001) {
		fragColor = vec4(0.0);
		return;
	}

	if (uAmount <= 0.0) {
		fragColor = texColor;
		return;
	}

	// Use pixel centers so weave-cell boundaries do not depend on UV interpolation.
	vec2 fragPos = gl_FragCoord.xy;
	float strandSize = max(uSize, 0.001);
	vec2 weave = fragPos / strandSize;

	float rowJitter = (hash21(vec2(floor(weave.y), 13.17)) - 0.5) * uRoughness * 0.28;
	float columnJitter = (hash21(vec2(71.43, floor(weave.x))) - 0.5) * uRoughness * 0.28;
	float vertical = strand(weave.x + rowJitter);
	float horizontal = strand(weave.y + columnJitter);

	float cellParity = mod(floor(weave.x) + floor(weave.y), 2.0);
	float overUnder = mix(vertical, horizontal, cellParity);
	float ridge = max(max(vertical, horizontal) * 0.45, overUnder * 0.75);
	float gaps = (1.0 - vertical) * (1.0 - horizontal);

	float coarse = valueNoise(fragPos / (strandSize * 7.0) + vec2(uSeed * 1.7, uSeed * 0.6));
	float fine = valueNoise(fragPos / max(strandSize * 0.55, 0.5) + vec2(uSeed * 3.1, 4.7));
	float dashH = smoothstep(0.64, 0.98, hash21(floor(vec2(weave.x * 2.0, weave.y)) + 23.9)) * horizontal;
	float dashV = smoothstep(0.64, 0.98, hash21(floor(vec2(weave.x, weave.y * 2.0)) + 91.4)) * vertical;

	float texture = 0.0;
	texture += (ridge - 0.42) * 0.22;
	texture -= gaps * 0.18;
	texture += (coarse - 0.5) * 0.18 * uRoughness;
	texture += (fine - 0.5) * 0.16 * uRoughness;
	texture -= (dashH + dashV) * 0.08 * uRoughness;

	vec3 rgb = texColor.rgb / alpha;
	float darkFiber = clamp(-texture * 3.2 + gaps * 0.12 + (dashH + dashV) * 0.18, 0.0, 1.0);
	vec3 shaded = mix(rgb, uColor.rgb, darkFiber * uColor.a);
	vec3 textured = clamp(shaded * (1.0 + max(texture, 0.0) * 0.45), 0.0, 1.0);
	rgb = mix(rgb, textured, uAmount);

	fragColor = vec4(rgb * alpha, alpha);
}
`,D=(r,e,v)=>{const l=r.createShader(e);if(!l)throw new Error("Failed to create WebGL shader");if(r.shaderSource(l,v),r.compileShader(l),!r.getShaderParameter(l,r.COMPILE_STATUS)){const a=r.getShaderInfoLog(l);throw r.deleteShader(l),new Error(`Burlap shader compile failed: ${a??"(no log)"}`)}return l},C=(r,e,v)=>{const l=r.createProgram();if(!l)throw new Error("Failed to create WebGL program");if(r.attachShader(l,e),r.attachShader(l,v),r.linkProgram(l),!r.getProgramParameter(l,r.LINK_STATUS)){const a=r.getProgramInfoLog(l);throw r.deleteProgram(l),new Error(`Burlap program link failed: ${a??"(no log)"}`)}return l},U=r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw o("burlap effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const v=D(e,e.VERTEX_SHADER,F),l=D(e,e.FRAGMENT_SHADER,c),a=C(e,v,l);e.deleteShader(v),e.deleteShader(l);const R=e.createVertexArray();if(!R)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(R);const x=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),i=e.createBuffer();if(!i)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,x,e.STATIC_DRAW);const L=e.getAttribLocation(a,"aPos"),N=e.getAttribLocation(a,"aUv");e.enableVertexAttribArray(L),e.vertexAttribPointer(L,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(N),e.vertexAttribPointer(N,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const G=e.createTexture();if(!G)throw new Error("Failed to create WebGL texture");e.bindTexture(e.TEXTURE_2D,G),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null);const O=document.createElement("canvas");O.width=1,O.height=1;const B=O.getContext("2d",{willReadFrequently:!0});if(!B)throw new Error("Failed to acquire 2D context for color parsing");return{gl:e,program:a,vao:R,vbo:i,texture:G,uSource:e.getUniformLocation(a,"uSource"),uResolution:e.getUniformLocation(a,"uResolution"),uAmount:e.getUniformLocation(a,"uAmount"),uSize:e.getUniformLocation(a,"uSize"),uRoughness:e.getUniformLocation(a,"uRoughness"),uSeed:e.getUniformLocation(a,"uSeed"),uColor:e.getUniformLocation(a,"uColor"),colorCtx:B,cachedColor:"",cachedColorRgba:[0,0,0,255]}},A=r=>[r[0]/255,r[1]/255,r[2]/255,r[3]/255],M=f({type:"dev.remotion.effects.burlap",label:"burlap()",documentationLink:"https://www.remotion.dev/docs/effects/burlap",calculateKey:r=>{const e=t(r);return`burlap-${e.amount}-${e.size}-${e.roughness}-${e.seed}-${e.color}`},implementations:{webgpu:g.Internals.createEffectImplementation({setup:r=>(0,E.o)(r,"burlap"),apply:({source:r,width:e,height:v,params:l,state:a,gpuDevice:R})=>{if(!R)throw new Error("A WebGPU device is required for the burlap effect");const x=t(l),i=(0,E.B)(a,[x.color]),L=new Float32Array([e,v,x.amount,x.size,x.roughness,x.seed,0,0,i[0]/255,i[1]/255,i[2]/255,i[3]/255]);(0,b.UI)({state:a,source:r,width:e,height:v,device:R,shader:u,uniformData:L})},cleanup:b.Gl}),webgl2:g.Internals.createEffectImplementation({setup:r=>U(r),apply:({source:r,width:e,height:v,params:l,state:a,flipSourceY:R})=>{const x=t(l),{gl:i,program:L,vao:N,texture:G}=a;a.cachedColor!==x.color&&(a.cachedColor=x.color,a.cachedColorRgba=(0,p.zp)(a.colorCtx,x.color));const[O,B,I,W]=A(a.cachedColorRgba);i.viewport(0,0,e,v),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(L),i.bindVertexArray(N),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,G),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,r),a.uSource&&i.uniform1i(a.uSource,0),a.uResolution&&i.uniform2f(a.uResolution,e,v),a.uAmount&&i.uniform1f(a.uAmount,x.amount),a.uSize&&i.uniform1f(a.uSize,x.size),a.uRoughness&&i.uniform1f(a.uRoughness,x.roughness),a.uSeed&&i.uniform1f(a.uSeed,x.seed),a.uColor&&i.uniform4f(a.uColor,O,B,I,W),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:r,program:e,vao:v,vbo:l,texture:a})=>{r.deleteTexture(a),r.deleteBuffer(l),r.deleteProgram(e),r.deleteVertexArray(v)}})},schema:P,validateParams:y})},4075(z,T,d){d.d(T,{b3:()=>p,c1:()=>E,db:()=>b,fX:()=>g,gu:()=>_});var b=(u,f)=>{if(u===null||typeof u!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(u)}`)},E=(u,f)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(u)}`)},p=(u,f)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(u)}`)},_=(u,f)=>{u!==void 0&&p(u,f)},g=(u,f)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(z,T,d){d.d(T,{DS:()=>g,Gl:()=>u,JR:()=>p,UI:()=>f,fH:()=>_});var b=new WeakMap,E=new WeakSet,p=({device:o,key:n,create:s})=>{if(E.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let m=b.get(o);if(!m){m=new Map,b.set(o,m);const S=m;o.lost.then(()=>{E.add(o),S.clear(),b.delete(o)})}if(m.has(n))return m.get(n);const w=s();return m.set(n,w),w},_=`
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
`,g=(o,n)=>{const s=o.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:s,label:n,resources:null}},u=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},f=({state:o,source:n,device:s,shader:m,uniformData:w},S=null)=>{const P=S?.sourceFilter??"linear",t=S?.auxiliaryTexture??null,h="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,y="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,F=Math.max(16,Math.ceil(w.byteLength/16)*16);if(o.resources&&(o.resources.device!==s||o.resources.shader!==m||o.resources.uniformBufferSize!==F||o.resources.sourceFilter!==P||(o.resources.auxiliary?.width??null)!==(t?.width??null)||(o.resources.auxiliary?.height??null)!==(t?.height??null)||(o.resources.auxiliary?.format??null)!==(t?.format??null))&&u(o),!o.resources){const U=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:s,format:U,alphaMode:"premultiplied"});const A=p({device:s,key:JSON.stringify(["single-pass",m,U,P,t?.format??null]),create:()=>{const e=s.createShaderModule({code:m,label:o.label}),v=s.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),l=s.createRenderPipeline({label:o.label,layout:s.createPipelineLayout({bindGroupLayouts:[v]}),vertex:{module:e,entryPoint:"vertex"},fragment:{module:e,entryPoint:"fragment",targets:[{format:U}]},primitive:{topology:"triangle-list"}}),a=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:P,minFilter:P});return{pipeline:l,sampler:a,bindGroupLayout:v}}}),M=s.createBuffer({size:F,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),r=t?{texture:s.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;o.resources={device:s,shader:m,uniformBufferSize:F,sourceFilter:P,auxiliary:r,pipeline:A.pipeline,uniforms:M,sampler:A.sampler,bindGroupLayout:A.bindGroupLayout,source:null}}const{resources:c}=o;if(c.source&&(c.source.width!==h||c.source.height!==y)&&(c.source.texture.destroy(),c.source=null),!c.source){const U=s.createTexture({size:[h,y],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),A=s.createBindGroup({layout:c.bindGroupLayout,entries:[...c.auxiliary?[{binding:3,resource:c.auxiliary.texture.createView()}]:[],{binding:0,resource:U.createView()},{binding:1,resource:c.sampler},{binding:2,resource:{buffer:c.uniforms}}]});c.source={texture:U,bindGroup:A,width:h,height:y}}t&&c.auxiliary&&c.auxiliary.uploadedData!==t.data&&(s.queue.writeTexture({texture:c.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),c.auxiliary.uploadedData=t.data),s.queue.copyExternalImageToTexture({source:n},{texture:c.source.texture,premultipliedAlpha:!0},[h,y]),s.queue.writeBuffer(c.uniforms,0,w);const D=s.createCommandEncoder(),C=D.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});C.setPipeline(c.pipeline),C.setBindGroup(0,c.source.bindGroup),C.draw(3),C.end(),s.queue.submit([D.finish()])}},7525(z,T,d){d.d(T,{B:()=>_,o:()=>p});var b=d(9728),E=d(8197),p=(g,u)=>{const f=document.createElement("canvas");f.width=1,f.height=1;const o=f.getContext("2d",{willReadFrequently:!0});if(!o)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,b.DS)(g,u),colorContext:o,colors:null}},_=(g,u)=>{const f=JSON.stringify(u);if(g.colors?.key===f)return g.colors.data;const o=new Uint8Array(u.length*4);for(let n=0;n<u.length;n++)o.set((0,E.zp)(g.colorContext,u[n]),n*4);return g.colors={key:f,data:o},o}},8197(z,T,d){d.d(T,{$j:()=>p,FC:()=>n,HQ:()=>g,J:()=>f,Oj:()=>S,PQ:()=>E,XP:()=>m,Xb:()=>o,cz:()=>w,n7:()=>_,y0:()=>u,yk:()=>s,zp:()=>P});var b=d(4075),E=1,p=0,_=0,g={type:"number",min:0,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:E,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:p,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:_,description:"Degrees"},n=(t,h)=>{t!==void 0&&(0,b.c1)(t,h)},s=(t,h)=>{if(t<0)throw new TypeError(`"${h}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${h}" must be <= 1, but got ${JSON.stringify(t)}`)},m=(t,h)=>{if(t<0)throw new TypeError(`"${h}" must be >= 0, but got ${JSON.stringify(t)}`)},w=(t,h)=>{if(t<-1)throw new TypeError(`"${h}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${h}" must be <= 1, but got ${JSON.stringify(t)}`)},S=t=>Math.max(0,Math.min(255,t)),P=(t,h)=>{t.clearRect(0,0,1,1),t.fillStyle=h,t.fillRect(0,0,1,1);const{data:y}=t.getImageData(0,0,1,1);return[y[0],y[1],y[2],y[3]]}}}]);
