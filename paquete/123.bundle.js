"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[123],{123(w,y,f){f.r(y),f.d(y,{filmBurn:()=>r,filmBurnSchema:()=>e});var v=f(9728),g=f(6359),p=f(8197),x=f(4075),E=f(3947),c=`
${v.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { size: vec2f, progress: f32, seed: u32, center: vec2f, }
fn lattice(point: vec3i, seed: u32) -> f32 {
  let p = bitcast<vec3u>(point);
  var h = (p.x * 0x27d4eb2du) ^ (p.y * 0x165667b1u) ^ (p.z * 0x9e3779b9u) ^ (seed * 0x85ebca6bu);
  h ^= h >> 15u; h *= 0x2c1b3c6du; h ^= h >> 12u; h *= 0x297a2d39u; h ^= h >> 15u;
  return f32(h & 65535u) / 65535.0;
}
fn valueNoise(point: vec3f, seed: u32) -> f32 {
  let cell = vec3i(floor(point));
  let t = fract(point);
  let fade = t * t * t * (t * (t * 6.0 - vec3f(15.0)) + vec3f(10.0));
  let lower = mix(mix(lattice(cell,seed),lattice(cell+vec3i(1,0,0),seed),fade.x),mix(lattice(cell+vec3i(0,1,0),seed),lattice(cell+vec3i(1,1,0),seed),fade.x),fade.y);
  let upper = mix(mix(lattice(cell+vec3i(0,0,1),seed),lattice(cell+vec3i(1,0,1),seed),fade.x),mix(lattice(cell+vec3i(0,1,1),seed),lattice(cell+vec3i(1,1,1),seed),fade.x),fade.y);
  return mix(lower,upper,fade.z);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let color = textureSampleLevel(source,sourceSampler,input.uv,0);
  if (params.progress <= 0.0 || color.a == 0.0) { return color; }
  if (params.progress >= 1.0) { return vec4f(0); }
  let pixel = input.uv * params.size;
  let distanceFromCenter = length(pixel-params.center*params.size)/max(length(params.size),1.0);
  var noise = 0.0; var amplitude = 1.0; var frequency = 1.0;
  for(var octave=0;octave<4;octave++) {
    noise += valueNoise(vec3f(pixel/60.0*frequency,f32(octave)*7.31),params.seed+17u+u32(octave))*amplitude;
    amplitude *= 0.5; frequency *= 2.0;
  }
  noise /= 1.875;
  let field = noise*0.65+(1.0-min(distanceFromCenter,1.0))*0.35;
  let threshold = 1.0-params.progress*1.25;
  let band = 0.12*min(params.progress*10.0,1.0);
  if(field>threshold+band) { return vec4f(0); }
  if(field<=threshold-band*2.0) { return color; }
  let scorch = smoothstep(threshold-band*2.0,threshold,field);
  let hot = smoothstep(threshold,threshold+band,field);
  var rgb = color.rgb/color.a*(1.0-scorch*0.85);
  rgb = vec3f(rgb.r+(1.0-rgb.r)*hot*0.9,rgb.g+(0.45-rgb.g)*hot*0.9,rgb.b*(1.0-hot));
  let alpha = color.a*(1.0-hot*0.6);
  return vec4f(rgb*alpha,alpha);
}

`,{createEffect:l}=E.Internals,o=0,i=[.5,.5],a=0,e={progress:{type:"number",min:0,max:1,step:.01,default:o,description:"Progress",hiddenFromList:!1},center:{type:"uv-coordinate",min:0,max:1,step:.01,default:i,description:"Center"},seed:{type:"number",min:0,max:4294967295,step:1,integer:!0,default:a,description:"Seed",hiddenFromList:!1}},n=t=>({progress:t.progress??o,center:t.center??i,seed:t.seed??a}),d=t=>{if((0,x.db)(t,"Film burn"),(0,p.FC)(t.progress,"progress"),(0,p.FC)(t.seed,"seed"),t.center!==void 0){if(!Array.isArray(t.center)||t.center.length!==2)throw new TypeError('"center" must be a [number, number] tuple');(0,x.c1)(t.center[0],"center[0]"),(0,x.c1)(t.center[1],"center[1]"),(0,p.yk)(t.center[0],"center[0]"),(0,p.yk)(t.center[1],"center[1]")}const u=n(t);if((0,p.yk)(u.progress,"progress"),!Number.isInteger(u.seed)||u.seed<0||u.seed>4294967295)throw new TypeError('"seed" must be an unsigned 32-bit integer')},m=`#version 300 es
precision highp float;
precision highp int;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uProgress;
uniform vec2 uCenter;
uniform uint uSeed;

float lattice(ivec3 point, uint seed) {
	uvec3 p = uvec3(point);
	uint h = p.x * 0x27d4eb2du ^ p.y * 0x165667b1u
		^ p.z * 0x9e3779b9u ^ seed * 0x85ebca6bu;
	h ^= h >> 15;
	h *= 0x2c1b3c6du;
	h ^= h >> 12;
	h *= 0x297a2d39u;
	h ^= h >> 15;
	return float(h & 65535u) / 65535.0;
}

float valueNoise(vec3 point, uint seed) {
	ivec3 cell = ivec3(floor(point));
	vec3 t = fract(point);
	vec3 fade = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
	float lower = mix(
		mix(lattice(cell, seed), lattice(cell + ivec3(1, 0, 0), seed), fade.x),
		mix(lattice(cell + ivec3(0, 1, 0), seed), lattice(cell + ivec3(1, 1, 0), seed), fade.x),
		fade.y
	);
	float upper = mix(
		mix(lattice(cell + ivec3(0, 0, 1), seed), lattice(cell + ivec3(1, 0, 1), seed), fade.x),
		mix(lattice(cell + ivec3(0, 1, 1), seed), lattice(cell + ivec3(1, 1, 1), seed), fade.x),
		fade.y
	);
	return mix(lower, upper, fade.z);
}

void main() {
	vec4 source = texture(uSource, vUv);
	if (uProgress <= 0.0 || source.a == 0.0) {
		fragColor = source;
		return;
	}
	if (uProgress >= 1.0) {
		fragColor = vec4(0.0);
		return;
	}

	vec2 pixel = vec2(vUv.x, 1.0 - vUv.y) * uResolution;
	float distanceFromCenter = length(pixel - uCenter * uResolution)
		/ max(length(uResolution), 1.0);
	float noise = 0.0;
	float amplitude = 1.0;
	float frequency = 1.0;
	for (int octave = 0; octave < 4; octave++) {
		noise += valueNoise(
			vec3(pixel / 60.0 * frequency, float(octave) * 7.31),
			uSeed + 17u + uint(octave)
		) * amplitude;
		amplitude *= 0.5;
		frequency *= 2.0;
	}
	noise /= 1.875;
	float field = noise * 0.65 + (1.0 - min(distanceFromCenter, 1.0)) * 0.35;
	float threshold = 1.0 - uProgress * 1.25;
	float band = 0.12 * min(uProgress * 10.0, 1.0);
	if (field > threshold + band) {
		fragColor = vec4(0.0);
		return;
	}
	if (field <= threshold - band * 2.0) {
		fragColor = source;
		return;
	}

	float scorch = smoothstep(threshold - band * 2.0, threshold, field);
	float hot = smoothstep(threshold, threshold + band, field);
	vec3 color = source.rgb / source.a * (1.0 - scorch * 0.85);
	color = vec3(
		color.r + (1.0 - color.r) * hot * 0.9,
		color.g + (0.45 - color.g) * hot * 0.9,
		color.b * (1.0 - hot)
	);
	float alpha = source.a * (1.0 - hot * 0.6);
	fragColor = vec4(color * alpha, alpha);
}
`,r=l({type:"remotion/film-burn",label:"filmBurn()",documentationLink:"https://www.remotion.dev/docs/effects/film-burn",calculateKey:t=>{const u=n(t);return`film-burn-${u.progress}-${u.center.join(":")}-${u.seed}`},implementations:{webgpu:E.Internals.createEffectImplementation({setup:t=>(0,v.DS)(t,"film-burn"),apply:({source:t,width:u,height:_,params:s,state:S,gpuDevice:P})=>{if(!P)throw new Error("A WebGPU device is required for the film-burn effect");const h=n(s),b=new Float32Array([u,_,h.progress,0,h.center[0],h.center[1],0,0]);new Uint32Array(b.buffer)[3]=h.seed,(0,v.UI)({state:S,source:t,width:u,height:_,device:P,shader:c,uniformData:b})},cleanup:v.Gl}),webgl2:E.Internals.createEffectImplementation({setup:t=>(0,g.zE)(t,m,"film burn",["uResolution","uProgress","uCenter","uSeed"]),apply:({source:t,width:u,height:_,params:s,state:S,flipSourceY:P})=>{const h=n(s),{gl:b,uniforms:T}=S;(0,g.yc)({state:S,source:t,width:u,height:_,flipSourceY:P}),T.uResolution&&b.uniform2f(T.uResolution,u,_),T.uProgress&&b.uniform1f(T.uProgress,h.progress),T.uCenter&&b.uniform2f(T.uCenter,h.center[0],h.center[1]),T.uSeed&&b.uniform1ui(T.uSeed,h.seed),(0,g.CT)(S)},cleanup:g.ww})},schema:e,validateParams:d})},4075(w,y,f){f.d(y,{b3:()=>p,c1:()=>g,db:()=>v,fX:()=>E,gu:()=>x});var v=(c,l)=>{if(c===null||typeof c!="object")throw new TypeError(`${l} effect requires a parameters object, but got ${JSON.stringify(c)}`)},g=(c,l)=>{if(typeof c!="number"||!Number.isFinite(c))throw new TypeError(`"${l}" must be a finite number, but got ${JSON.stringify(c)}`)},p=(c,l)=>{if(typeof c!="string"||c.length===0)throw new TypeError(`"${l}" must be a non-empty string, but got ${JSON.stringify(c)}`)},x=(c,l)=>{c!==void 0&&p(c,l)},E=(c,l)=>{if(c!==void 0&&typeof c!="boolean")throw new TypeError(`"${l}" must be a boolean, but got ${JSON.stringify(c)}`)}},9728(w,y,f){f.d(y,{DS:()=>E,Gl:()=>c,JR:()=>p,UI:()=>l,fH:()=>x});var v=new WeakMap,g=new WeakSet,p=({device:o,key:i,create:a})=>{if(g.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let e=v.get(o);if(!e){e=new Map,v.set(o,e);const d=e;o.lost.then(()=>{g.add(o),d.clear(),v.delete(o)})}if(e.has(i))return e.get(i);const n=a();return e.set(i,n),n},x=`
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
`,E=(o,i)=>{const a=o.getContext("webgpu");if(!a)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:a,label:i,resources:null}},c=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},l=({state:o,source:i,device:a,shader:e,uniformData:n},d=null)=>{const m=d?.sourceFilter??"linear",r=d?.auxiliaryTexture??null,t="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,u="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,_=Math.max(16,Math.ceil(n.byteLength/16)*16);if(o.resources&&(o.resources.device!==a||o.resources.shader!==e||o.resources.uniformBufferSize!==_||o.resources.sourceFilter!==m||(o.resources.auxiliary?.width??null)!==(r?.width??null)||(o.resources.auxiliary?.height??null)!==(r?.height??null)||(o.resources.auxiliary?.format??null)!==(r?.format??null))&&c(o),!o.resources){const h=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:a,format:h,alphaMode:"premultiplied"});const b=p({device:a,key:JSON.stringify(["single-pass",e,h,m,r?.format??null]),create:()=>{const R=a.createShaderModule({code:e,label:o.label}),A=a.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),D=a.createRenderPipeline({label:o.label,layout:a.createPipelineLayout({bindGroupLayouts:[A]}),vertex:{module:R,entryPoint:"vertex"},fragment:{module:R,entryPoint:"fragment",targets:[{format:h}]},primitive:{topology:"triangle-list"}}),C=a.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:m,minFilter:m});return{pipeline:D,sampler:C,bindGroupLayout:A}}}),T=a.createBuffer({size:_,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),U=r?{texture:a.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;o.resources={device:a,shader:e,uniformBufferSize:_,sourceFilter:m,auxiliary:U,pipeline:b.pipeline,uniforms:T,sampler:b.sampler,bindGroupLayout:b.bindGroupLayout,source:null}}const{resources:s}=o;if(s.source&&(s.source.width!==t||s.source.height!==u)&&(s.source.texture.destroy(),s.source=null),!s.source){const h=a.createTexture({size:[t,u],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),b=a.createBindGroup({layout:s.bindGroupLayout,entries:[...s.auxiliary?[{binding:3,resource:s.auxiliary.texture.createView()}]:[],{binding:0,resource:h.createView()},{binding:1,resource:s.sampler},{binding:2,resource:{buffer:s.uniforms}}]});s.source={texture:h,bindGroup:b,width:t,height:u}}r&&s.auxiliary&&s.auxiliary.uploadedData!==r.data&&(a.queue.writeTexture({texture:s.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),s.auxiliary.uploadedData=r.data),a.queue.copyExternalImageToTexture({source:i},{texture:s.source.texture,premultipliedAlpha:!0},[t,u]),a.queue.writeBuffer(s.uniforms,0,n);const S=a.createCommandEncoder(),P=S.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});P.setPipeline(s.pipeline),P.setBindGroup(0,s.source.bindGroup),P.draw(3),P.end(),a.queue.submit([S.finish()])}},6359(w,y,f){f.d(y,{CT:()=>E,ww:()=>c,yc:()=>x,zE:()=>p});var v=f(3947),g=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,p=(l,o,i,a)=>{const e=l.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw v.Internals.createWebGL2ContextError(`${i} effect`);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const n=[],d=e.createProgram(),m=e.createVertexArray(),r=e.createBuffer(),t=e.createTexture();try{if(!d||!m||!r||!t)throw new Error(`Could not allocate ${i} WebGL resources`);for(const[u,_]of[[e.VERTEX_SHADER,g],[e.FRAGMENT_SHADER,o]]){const s=e.createShader(u);if(!s)throw new Error(`Could not create ${i} shader`);if(n.push(s),e.shaderSource(s,_),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS))throw new Error(`${i} shader compile failed: ${e.getShaderInfoLog(s)}`);e.attachShader(d,s)}if(e.linkProgram(d),!e.getProgramParameter(d,e.LINK_STATUS))throw new Error(`${i} program link failed: ${e.getProgramInfoLog(d)}`);return e.bindVertexArray(m),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,16,8),e.bindVertexArray(null),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:d,vao:m,vbo:r,texture:t,uniforms:Object.fromEntries(["uSource",...a].map(u=>[u,e.getUniformLocation(d,u)]))}}catch(u){throw e.deleteTexture(t),e.deleteBuffer(r),e.deleteVertexArray(m),e.deleteProgram(d),u}finally{for(const u of n)e.deleteShader(u)}},x=({state:l,source:o,width:i,height:a,flipSourceY:e})=>{const{gl:n,program:d,texture:m,vao:r,uniforms:t}=l;n.viewport(0,0,i,a),n.bindFramebuffer(n.FRAMEBUFFER,null),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,m),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,e),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,o),n.useProgram(d),n.uniform1i(t.uSource,0),n.bindVertexArray(r)},E=({gl:l})=>{l.drawArrays(l.TRIANGLE_STRIP,0,4),l.bindVertexArray(null),l.bindTexture(l.TEXTURE_2D,null),l.useProgram(null)},c=({gl:l,program:o,vao:i,vbo:a,texture:e})=>{l.deleteTexture(e),l.deleteBuffer(a),l.deleteProgram(o),l.deleteVertexArray(i)}},8197(w,y,f){f.d(y,{$j:()=>p,FC:()=>i,HQ:()=>E,J:()=>l,Oj:()=>d,PQ:()=>g,XP:()=>e,Xb:()=>o,cz:()=>n,n7:()=>x,y0:()=>c,yk:()=>a,zp:()=>m});var v=f(4075),g=1,p=0,x=0,E={type:"number",min:0,max:1,step:.01,default:g,description:"Amount",hiddenFromList:!1},c={type:"number",min:0,step:.01,default:g,description:"Amount",hiddenFromList:!1},l={type:"number",min:-1,max:1,step:.01,default:p,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:x,description:"Degrees"},i=(r,t)=>{r!==void 0&&(0,v.c1)(r,t)},a=(r,t)=>{if(r<0)throw new TypeError(`"${t}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${t}" must be <= 1, but got ${JSON.stringify(r)}`)},e=(r,t)=>{if(r<0)throw new TypeError(`"${t}" must be >= 0, but got ${JSON.stringify(r)}`)},n=(r,t)=>{if(r<-1)throw new TypeError(`"${t}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${t}" must be <= 1, but got ${JSON.stringify(r)}`)},d=r=>Math.max(0,Math.min(255,r)),m=(r,t)=>{r.clearRect(0,0,1,1),r.fillStyle=t,r.fillRect(0,0,1,1);const{data:u}=r.getImageData(0,0,1,1);return[u[0],u[1],u[2],u[3]]}}}]);
