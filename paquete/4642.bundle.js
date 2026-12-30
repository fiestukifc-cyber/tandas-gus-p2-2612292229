"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[4642],{4075(G,P,d){d.d(P,{b3:()=>x,c1:()=>m,db:()=>v,fX:()=>U,gu:()=>S});var v=(u,h)=>{if(u===null||typeof u!="object")throw new TypeError(`${h} effect requires a parameters object, but got ${JSON.stringify(u)}`)},m=(u,h)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${h}" must be a finite number, but got ${JSON.stringify(u)}`)},x=(u,h)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${h}" must be a non-empty string, but got ${JSON.stringify(u)}`)},S=(u,h)=>{u!==void 0&&x(u,h)},U=(u,h)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${h}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(G,P,d){d.d(P,{DS:()=>U,Gl:()=>u,JR:()=>x,UI:()=>h,fH:()=>S});var v=new WeakMap,m=new WeakSet,x=({device:o,key:s,create:n})=>{if(m.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let p=v.get(o);if(!p){p=new Map,v.set(o,p);const w=p;o.lost.then(()=>{m.add(o),w.clear(),v.delete(o)})}if(p.has(s))return p.get(s);const b=n();return p.set(s,b),b},S=`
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
`,U=(o,s)=>{const n=o.getContext("webgpu");if(!n)throw new Error(`WebGPU is not available for the ${s} effect`);return{context:n,label:s,resources:null}},u=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},h=({state:o,source:s,device:n,shader:p,uniformData:b},w=null)=>{const T=w?.sourceFilter??"linear",t=w?.auxiliaryTexture??null,f="displayWidth"in s?s.displayWidth:"videoWidth"in s?s.videoWidth:"naturalWidth"in s?s.naturalWidth:typeof s.width=="number"?s.width:s.width.baseVal.value,E="displayHeight"in s?s.displayHeight:"videoHeight"in s?s.videoHeight:"naturalHeight"in s?s.naturalHeight:typeof s.height=="number"?s.height:s.height.baseVal.value,L=Math.max(16,Math.ceil(b.byteLength/16)*16);if(o.resources&&(o.resources.device!==n||o.resources.shader!==p||o.resources.uniformBufferSize!==L||o.resources.sourceFilter!==T||(o.resources.auxiliary?.width??null)!==(t?.width??null)||(o.resources.auxiliary?.height??null)!==(t?.height??null)||(o.resources.auxiliary?.format??null)!==(t?.format??null))&&u(o),!o.resources){const i=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:n,format:i,alphaMode:"premultiplied"});const l=x({device:n,key:JSON.stringify(["single-pass",p,i,T,t?.format??null]),create:()=>{const A=n.createShaderModule({code:p,label:o.label}),_=n.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),a=n.createRenderPipeline({label:o.label,layout:n.createPipelineLayout({bindGroupLayouts:[_]}),vertex:{module:A,entryPoint:"vertex"},fragment:{module:A,entryPoint:"fragment",targets:[{format:i}]},primitive:{topology:"triangle-list"}}),R=n.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:T,minFilter:T});return{pipeline:a,sampler:R,bindGroupLayout:_}}}),y=n.createBuffer({size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),g=t?{texture:n.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;o.resources={device:n,shader:p,uniformBufferSize:L,sourceFilter:T,auxiliary:g,pipeline:l.pipeline,uniforms:y,sampler:l.sampler,bindGroupLayout:l.bindGroupLayout,source:null}}const{resources:r}=o;if(r.source&&(r.source.width!==f||r.source.height!==E)&&(r.source.texture.destroy(),r.source=null),!r.source){const i=n.createTexture({size:[f,E],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),l=n.createBindGroup({layout:r.bindGroupLayout,entries:[...r.auxiliary?[{binding:3,resource:r.auxiliary.texture.createView()}]:[],{binding:0,resource:i.createView()},{binding:1,resource:r.sampler},{binding:2,resource:{buffer:r.uniforms}}]});r.source={texture:i,bindGroup:l,width:f,height:E}}t&&r.auxiliary&&r.auxiliary.uploadedData!==t.data&&(n.queue.writeTexture({texture:r.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),r.auxiliary.uploadedData=t.data),n.queue.copyExternalImageToTexture({source:s},{texture:r.source.texture,premultipliedAlpha:!0},[f,E]),n.queue.writeBuffer(r.uniforms,0,b);const e=n.createCommandEncoder(),c=e.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});c.setPipeline(r.pipeline),c.setBindGroup(0,r.source.bindGroup),c.draw(3),c.end(),n.queue.submit([e.finish()])}},8197(G,P,d){d.d(P,{$j:()=>x,FC:()=>s,HQ:()=>U,J:()=>h,Oj:()=>w,PQ:()=>m,XP:()=>p,Xb:()=>o,cz:()=>b,n7:()=>S,y0:()=>u,yk:()=>n,zp:()=>T});var v=d(4075),m=1,x=0,S=0,U={type:"number",min:0,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:m,description:"Amount",hiddenFromList:!1},h={type:"number",min:-1,max:1,step:.01,default:x,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:S,description:"Degrees"},s=(t,f)=>{t!==void 0&&(0,v.c1)(t,f)},n=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},p=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`)},b=(t,f)=>{if(t<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},w=t=>Math.max(0,Math.min(255,t)),T=(t,f)=>{t.clearRect(0,0,1,1),t.fillStyle=f,t.fillRect(0,0,1,1);const{data:E}=t.getImageData(0,0,1,1);return[E[0],E[1],E[2],E[3]]}},4642(G,P,d){d.r(P),d.d(P,{lightLeak:()=>L,lightLeakEffectSchema:()=>p});var v=d(9728),m=d(8197),x=d(4075),S=d(3947),U=`
${v.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { size: vec2f, progress: f32, seed: f32, hue: f32, }
fn computePattern(uv: vec2f, s: f32, t: f32) -> vec3f {
  var p = uv * 0.8 + vec2f(sin(s * 1.61803) * 5.0, cos(s * 2.71828) * 5.0);
  for (var i = 1; i < 5; i++) {
    var newp = p;
    let fi = f32(i);
    let phase = s * 0.7 * fi;
    newp.x += 0.6 / fi * cos(fi * p.y + t * 0.7 + 0.3 * fi + phase) + 20.0;
    newp.y += 0.6 / fi * cos(fi * p.x + t * 0.7 + 0.3 * f32(i + 10) + phase) - 20.0 + 15.0;
    p = newp;
  }
  let v1 = 0.5 * sin(2.0 * p.x) + 0.5;
  let v2 = 0.5 * sin(2.0 * p.y) + 0.5;
  let blend = sin(p.x + p.y) * 0.5 + 0.5;
  let brightness = v1 * 0.5 + v2 * 0.5;
  return vec3f(brightness, blend, brightness * 0.6 + blend * 0.4);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let evolveProgress = min(1.0, params.progress * 2.0);
  let retractProgress = max(0.0, params.progress * 2.0 - 1.0);
  let refScale = 1.92;
  let uv = (vec2f(input.position.x, params.size.y - input.position.y) / params.size) * vec2f(refScale, refScale * params.size.y / params.size.x);
  let patA = computePattern(uv, params.seed, evolveProgress * 3.14159);
  let threshA = 1.0 - evolveProgress;
  let revealAlpha = smoothstep(threshA, threshA + 0.3, patA.z);
  let maxUv = vec2f(refScale, refScale * params.size.y / params.size.x);
  let patB = computePattern(maxUv - uv, params.seed + 42.0, retractProgress * 3.14159);
  let threshB = 1.0 - retractProgress;
  let eraseAlpha = smoothstep(threshB, threshB + 0.3, patB.z);
  let alpha = revealAlpha * (1.0 - eraseAlpha);
  var col = mix(vec3f(1.0, 0.85, 0.2), vec3f(1.0, 0.5, 0.05), patA.y) * (0.6 + 0.6 * patA.x);
  let angle = params.hue * 3.14159 / 180.0;
  let a = cos(angle);
  let b = sin(angle) * 0.57735;
  let c = (1.0 - a) / 3.0;
  let hueRot = mat3x3f(vec3f(a+c,c-b,c+b),vec3f(c+b,a+c,c-b),vec3f(c-b,c+b,a+c));
  col = clamp(hueRot * col, vec3f(0), vec3f(1));
  let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
  return vec4f(col * alpha, alpha) + color * (1.0 - alpha);
}

`,{createEffect:u,createWebGL2ContextError:h}=S.Internals,o=0,s=0,n=.5,p={seed:{type:"number",default:o,description:"Seed",hiddenFromList:!1},hueShift:{type:"number",min:0,max:360,default:s,description:"Hue Shift",hiddenFromList:!1},progress:{type:"number",min:0,max:1,step:.01,default:n,description:"Progress",hiddenFromList:!1}},b=r=>({seed:r.seed??o,hueShift:r.hueShift??s,progress:r.progress??n}),w=r=>{(0,x.db)(r,"lightLeak()"),(0,m.FC)(r.seed,"seed"),(0,m.FC)(r.hueShift,"hueShift"),(0,m.FC)(r.progress,"progress");const{hueShift:e,progress:c}=b(r);if(e<0)throw new TypeError(`"hueShift" must be >= 0, but got ${e}`);if(e>360)throw new TypeError(`"hueShift" must be <= 360, but got ${e}`);(0,m.yk)(c,"progress")},T=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,t=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float evolveProgress;
uniform float retractProgress;
uniform float seed;
uniform float retractSeed;
uniform float hueShift;
uniform vec2 resolution;

const float Pi = 3.14159;

vec3 computePattern(vec2 uv, float s, float t) {
	vec2 p = uv * 0.8;
	p += vec2(sin(s * 1.61803) * 5.0, cos(s * 2.71828) * 5.0);

	for (int i = 1; i < 5; i++) {
		vec2 newp = p;
		float fi = float(i);
		float phase = s * 0.7 * fi;
		newp.x += 0.6 / fi * cos(fi * p.y + t * 0.7 + 0.3 * fi + phase) + 20.0;
		newp.y += 0.6 / fi * cos(fi * p.x + t * 0.7 + 0.3 * float(i + 10) + phase) - 20.0 + 15.0;
		p = newp;
	}

	float v1 = 0.5 * sin(2.0 * p.x) + 0.5;
	float v2 = 0.5 * sin(2.0 * p.y) + 0.5;
	float blend = sin(p.x + p.y) * 0.5 + 0.5;
	float brightness = v1 * 0.5 + v2 * 0.5;
	float patternValue = brightness * 0.6 + blend * 0.4;

	return vec3(brightness, blend, patternValue);
}

void main() {
	float refScale = 1.92;
	vec2 uv = (gl_FragCoord.xy / resolution) * vec2(refScale, refScale * resolution.y / resolution.x);

	vec3 patA = computePattern(uv, seed, evolveProgress * Pi);
	float threshA = 1.0 - evolveProgress;
	float revealAlpha = smoothstep(threshA, threshA + 0.3, patA.z);

	vec2 maxUv = vec2(refScale, refScale * resolution.y / resolution.x);
	vec2 retractUv = maxUv - uv;
	vec3 patB = computePattern(retractUv, retractSeed, retractProgress * Pi);
	float threshB = 1.0 - retractProgress;
	float eraseAlpha = smoothstep(threshB, threshB + 0.3, patB.z);

	float alpha = revealAlpha * (1.0 - eraseAlpha);

	vec3 yellow = vec3(1.0, 0.85, 0.2);
	vec3 orange = vec3(1.0, 0.5, 0.05);
	vec3 col = mix(yellow, orange, patA.y);
	col *= 0.6 + 0.6 * patA.x;

	float angle = hueShift * Pi / 180.0;
	float cosA = cos(angle);
	float sinA = sin(angle);
	mat3 hueRot = mat3(
		cosA + (1.0 - cosA) / 3.0,
		(1.0 - cosA) / 3.0 - sinA * 0.57735,
		(1.0 - cosA) / 3.0 + sinA * 0.57735,
		(1.0 - cosA) / 3.0 + sinA * 0.57735,
		cosA + (1.0 - cosA) / 3.0,
		(1.0 - cosA) / 3.0 - sinA * 0.57735,
		(1.0 - cosA) / 3.0 - sinA * 0.57735,
		(1.0 - cosA) / 3.0 + sinA * 0.57735,
		cosA + (1.0 - cosA) / 3.0
	);
	col = clamp(hueRot * col, 0.0, 1.0);

	vec4 src = texture(uSource, vUv);
	vec4 leakPm = vec4(col * alpha, alpha);
	fragColor = leakPm + src * (1.0 - alpha);
}
`,f=(r,e,c)=>{const i=r.createShader(e);if(!i)throw new Error("Failed to create WebGL shader");if(r.shaderSource(i,c),r.compileShader(i),!r.getShaderParameter(i,r.COMPILE_STATUS)){const l=r.getShaderInfoLog(i);throw r.deleteShader(i),new Error(`Light leak shader compile failed: ${l??"(no log)"}`)}return i},E=(r,e,c)=>{const i=r.createProgram();if(!i)throw new Error("Failed to create WebGL program");if(r.attachShader(i,e),r.attachShader(i,c),r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS)){const l=r.getProgramInfoLog(i);throw r.deleteProgram(i),new Error(`Light leak program link failed: ${l??"(no log)"}`)}return i},L=u({type:"remotion/light-leak",label:"lightLeak()",documentationLink:"https://www.remotion.dev/docs/effects/light-leak",calculateKey:r=>{const e=b(r);return`light-leak-${e.seed}-${e.hueShift}-${e.progress}`},implementations:{webgpu:S.Internals.createEffectImplementation({setup:r=>(0,v.DS)(r,"light-leak"),apply:({source:r,width:e,height:c,params:i,state:l,gpuDevice:y})=>{if(!y)throw new Error("A WebGPU device is required for the light-leak effect");const g=b(i),A=new Float32Array([e,c,g.progress,g.seed,g.hueShift,0,0,0]);(0,v.UI)({state:l,source:r,width:e,height:c,device:y,shader:U,uniformData:A})},cleanup:v.Gl}),webgl2:S.Internals.createEffectImplementation({setup:r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw h("light leak effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const c=f(e,e.VERTEX_SHADER,T),i=f(e,e.FRAGMENT_SHADER,t),l=E(e,c,i);e.deleteShader(c),e.deleteShader(i);const y=e.createVertexArray();if(!y)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(y);const g=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),A=e.createBuffer();if(!A)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,g,e.STATIC_DRAW);const _=e.getAttribLocation(l,"aPos"),a=e.getAttribLocation(l,"aUv");e.enableVertexAttribArray(_),e.vertexAttribPointer(_,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(a),e.vertexAttribPointer(a,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const R=e.createTexture();if(!R)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,R),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:l,vao:y,vbo:A,texture:R,uSource:e.getUniformLocation(l,"uSource"),uEvolveProgress:e.getUniformLocation(l,"evolveProgress"),uRetractProgress:e.getUniformLocation(l,"retractProgress"),uSeed:e.getUniformLocation(l,"seed"),uRetractSeed:e.getUniformLocation(l,"retractSeed"),uHueShift:e.getUniformLocation(l,"hueShift"),uResolution:e.getUniformLocation(l,"resolution")}},apply:({source:r,width:e,height:c,params:i,state:l,flipSourceY:y})=>{const g=b(i),A=Math.min(1,g.progress*2),_=Math.max(0,g.progress*2-1),{gl:a,program:R,vao:M,texture:k,uSource:F,uEvolveProgress:D,uRetractProgress:B,uSeed:N,uRetractSeed:I,uHueShift:O,uResolution:C}=l;a.viewport(0,0,e,c),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(R),a.bindVertexArray(M),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,k),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r),F&&a.uniform1i(F,0),D&&a.uniform1f(D,A),B&&a.uniform1f(B,_),N&&a.uniform1f(N,g.seed),I&&a.uniform1f(I,g.seed+42),O&&a.uniform1f(O,g.hueShift),C&&a.uniform2f(C,e,c),a.drawArrays(a.TRIANGLE_STRIP,0,4),a.bindVertexArray(null),a.bindTexture(a.TEXTURE_2D,null),a.useProgram(null)},cleanup:({gl:r,program:e,vao:c,vbo:i,texture:l})=>{r.deleteBuffer(i),r.deleteProgram(e),r.deleteVertexArray(c),r.deleteTexture(l)}})},schema:p,validateParams:w})}}]);
