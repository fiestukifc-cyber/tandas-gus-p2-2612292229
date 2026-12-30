"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[9566],{4075(T,E,p){p.d(E,{b3:()=>m,c1:()=>g,db:()=>v,fX:()=>b,gu:()=>x});var v=(c,f)=>{if(c===null||typeof c!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(c)}`)},g=(c,f)=>{if(typeof c!="number"||!Number.isFinite(c))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(c)}`)},m=(c,f)=>{if(typeof c!="string"||c.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(c)}`)},x=(c,f)=>{c!==void 0&&m(c,f)},b=(c,f)=>{if(c!==void 0&&typeof c!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(c)}`)}},9728(T,E,p){p.d(E,{DS:()=>b,Gl:()=>c,JR:()=>m,UI:()=>f,fH:()=>x});var v=new WeakMap,g=new WeakSet,m=({device:i,key:n,create:u})=>{if(g.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let d=v.get(i);if(!d){d=new Map,v.set(i,d);const o=d;i.lost.then(()=>{g.add(i),o.clear(),v.delete(i)})}if(d.has(n))return d.get(n);const S=u();return d.set(n,S),S},x=`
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
`,b=(i,n)=>{const u=i.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:u,label:n,resources:null}},c=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},f=({state:i,source:n,device:u,shader:d,uniformData:S},o=null)=>{const e=o?.sourceFilter??"linear",r=o?.auxiliaryTexture??null,t="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,a="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,l=Math.max(16,Math.ceil(S.byteLength/16)*16);if(i.resources&&(i.resources.device!==u||i.resources.shader!==d||i.resources.uniformBufferSize!==l||i.resources.sourceFilter!==e||(i.resources.auxiliary?.width??null)!==(r?.width??null)||(i.resources.auxiliary?.height??null)!==(r?.height??null)||(i.resources.auxiliary?.format??null)!==(r?.format??null))&&c(i),!i.resources){const P=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:u,format:P,alphaMode:"premultiplied"});const y=m({device:u,key:JSON.stringify(["single-pass",d,P,e,r?.format??null]),create:()=>{const U=u.createShaderModule({code:d,label:i.label}),R=u.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),L=u.createRenderPipeline({label:i.label,layout:u.createPipelineLayout({bindGroupLayouts:[R]}),vertex:{module:U,entryPoint:"vertex"},fragment:{module:U,entryPoint:"fragment",targets:[{format:P}]},primitive:{topology:"triangle-list"}}),B=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:e,minFilter:e});return{pipeline:L,sampler:B,bindGroupLayout:R}}}),w=u.createBuffer({size:l,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),A=r?{texture:u.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;i.resources={device:u,shader:d,uniformBufferSize:l,sourceFilter:e,auxiliary:A,pipeline:y.pipeline,uniforms:w,sampler:y.sampler,bindGroupLayout:y.bindGroupLayout,source:null}}const{resources:s}=i;if(s.source&&(s.source.width!==t||s.source.height!==a)&&(s.source.texture.destroy(),s.source=null),!s.source){const P=u.createTexture({size:[t,a],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),y=u.createBindGroup({layout:s.bindGroupLayout,entries:[...s.auxiliary?[{binding:3,resource:s.auxiliary.texture.createView()}]:[],{binding:0,resource:P.createView()},{binding:1,resource:s.sampler},{binding:2,resource:{buffer:s.uniforms}}]});s.source={texture:P,bindGroup:y,width:t,height:a}}r&&s.auxiliary&&s.auxiliary.uploadedData!==r.data&&(u.queue.writeTexture({texture:s.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),s.auxiliary.uploadedData=r.data),u.queue.copyExternalImageToTexture({source:n},{texture:s.source.texture,premultipliedAlpha:!0},[t,a]),u.queue.writeBuffer(s.uniforms,0,S);const _=u.createCommandEncoder(),h=_.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});h.setPipeline(s.pipeline),h.setBindGroup(0,s.source.bindGroup),h.draw(3),h.end(),u.queue.submit([_.finish()])}},6934(T,E,p){p.d(E,{Gn:()=>S,_p:()=>u,bW:()=>n,py:()=>i,sc:()=>d});var v=p(9728),g=p(3947),{createWebGL2ContextError:m}=g.Internals,x=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,b=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform int uMode;
uniform vec2 uStart;
uniform vec2 uEnd;
uniform vec2 uCenter;
uniform float uWidth;
uniform float uHeight;
uniform float uRotation;
uniform float uRadialStart;
uniform float uStartBlockSize;
uniform float uEndBlockSize;

float linearProgress(vec2 uv) {
	vec2 gradient = uEnd - uStart;
	float gradientLengthSq = dot(gradient, gradient);
	if (gradientLengthSq <= 0.0000001) {
		return 0.0;
	}

	return clamp(dot(uv - uStart, gradient) / gradientLengthSq, 0.0, 1.0);
}

float radialProgress(vec2 uv) {
	vec2 radii = vec2(uWidth * uResolution.x, uHeight * uResolution.y) * 0.5;
	if (radii.x <= 0.0000001 || radii.y <= 0.0000001) {
		return 0.0;
	}

	vec2 delta = (uv - uCenter) * uResolution;
	float angle = radians(uRotation);
	float c = cos(angle);
	float s = sin(angle);
	vec2 local = vec2(
		c * delta.x + s * delta.y,
		-s * delta.x + c * delta.y
	);
	float ellipseProgress = clamp(length(local / radii), 0.0, 1.0);
	float distance = 1.0 - uRadialStart;
	return abs(distance) <= 0.0000001
		? step(uRadialStart, ellipseProgress)
		: clamp((ellipseProgress - uRadialStart) / distance, 0.0, 1.0);
}

vec4 samplePixelated(float blockSize) {
	vec2 pixelSizeUv = vec2(blockSize) / uResolution;
	vec2 blockUv = floor(vUv / pixelSizeUv) * pixelSizeUv + pixelSizeUv * 0.5;
	return texture(uSource, blockUv);
}

void main() {
	// Public UV coordinates use top-left origin, matching canvas/CSS coordinates.
	vec2 publicUv = vec2(vUv.x, 1.0 - vUv.y);
	float progress = uMode == 0
		? linearProgress(publicUv)
		: radialProgress(publicUv);
	float targetBlockSize = max(
		1.0,
		mix(uStartBlockSize, uEndBlockSize, progress)
	);

	// Adjacent power-of-two grids remain aligned as the block size changes.
	float level = log2(targetBlockSize);
	float lowerBlockSize = exp2(floor(level));
	float upperBlockSize = lowerBlockSize * 2.0;
	float levelProgress = fract(level);
	fragColor = mix(
		samplePixelated(lowerBlockSize),
		samplePixelated(upperBlockSize),
		levelProgress
	);
}
`,c=(o,e,r)=>{const t=o.createShader(e);if(!t)throw new Error("Failed to create WebGL shader");if(o.shaderSource(t,r),o.compileShader(t),!o.getShaderParameter(t,o.COMPILE_STATUS)){const a=o.getShaderInfoLog(t);throw o.deleteShader(t),new Error(`Progressive pixelate shader compile failed: ${a??"(no log)"}`)}return t},f=(o,e,r)=>{const t=o.createProgram();if(!t)throw new Error("Failed to create WebGL program");if(o.attachShader(t,e),o.attachShader(t,r),o.linkProgram(t),!o.getProgramParameter(t,o.LINK_STATUS)){const a=o.getProgramInfoLog(t);throw o.deleteProgram(t),new Error(`Progressive pixelate program link failed: ${a??"(no log)"}`)}return t},i=o=>{const e=o.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw m("progressive pixelate effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const r=c(e,e.VERTEX_SHADER,x),t=c(e,e.FRAGMENT_SHADER,b),a=f(e,r,t);e.deleteShader(r),e.deleteShader(t);const l=e.createVertexArray();if(!l)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(l);const s=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),_=e.createBuffer();if(!_)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,_),e.bufferData(e.ARRAY_BUFFER,s,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const h=e.createTexture();if(!h)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:a,vao:l,vbo:_,texture:h,uniforms:{uSource:e.getUniformLocation(a,"uSource"),uResolution:e.getUniformLocation(a,"uResolution"),uMode:e.getUniformLocation(a,"uMode"),uStart:e.getUniformLocation(a,"uStart"),uEnd:e.getUniformLocation(a,"uEnd"),uCenter:e.getUniformLocation(a,"uCenter"),uWidth:e.getUniformLocation(a,"uWidth"),uHeight:e.getUniformLocation(a,"uHeight"),uRotation:e.getUniformLocation(a,"uRotation"),uRadialStart:e.getUniformLocation(a,"uRadialStart"),uStartBlockSize:e.getUniformLocation(a,"uStartBlockSize"),uEndBlockSize:e.getUniformLocation(a,"uEndBlockSize")}}},n=({state:o,source:e,width:r,height:t,flipSourceY:a})=>{const{gl:l,uniforms:s}=o;l.viewport(0,0,r,t),l.bindFramebuffer(l.FRAMEBUFFER,null),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,o.texture),l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,a),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,e),l.useProgram(o.program),s.uSource&&l.uniform1i(s.uSource,0),s.uResolution&&l.uniform2f(s.uResolution,r,t)},u=o=>{const{gl:e}=o;e.bindVertexArray(o.vao),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),e.bindTexture(e.TEXTURE_2D,null),e.useProgram(null)},d=({gl:o,program:e,vao:r,vbo:t,texture:a})=>{o.deleteTexture(a),o.deleteBuffer(t),o.deleteProgram(e),o.deleteVertexArray(r)},S=`
${v.fH}
struct Params {
 resolutionModeBlock: vec4f,
 startEnd: vec4f,
 centerSize: vec4f,
 controls: vec4f,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
fn linearProgress(uv: vec2f) -> f32 {
 let gradient = params.startEnd.zw - params.startEnd.xy;
 let gradientLengthSq = dot(gradient, gradient);
 if (gradientLengthSq <= 0.0000001) { return 0.0; }
 return clamp(dot(uv - params.startEnd.xy, gradient) / gradientLengthSq, 0.0, 1.0);
}
fn radialProgress(uv: vec2f) -> f32 {
 let radii = params.centerSize.zw * params.resolutionModeBlock.xy * 0.5;
 if (radii.x <= 0.0000001 || radii.y <= 0.0000001) { return 0.0; }
 let delta = (uv - params.centerSize.xy) * params.resolutionModeBlock.xy;
 let angle = radians(params.controls.x);
 let c = cos(angle);
 let s = sin(angle);
 let local = vec2f(c * delta.x + s * delta.y, -s * delta.x + c * delta.y);
 let ellipseProgress = clamp(length(local / radii), 0.0, 1.0);
 let distance = 1.0 - params.controls.y;
 if (abs(distance) <= 0.0000001) { return step(params.controls.y, ellipseProgress); }
 return clamp((ellipseProgress - params.controls.y) / distance, 0.0, 1.0);
}
fn samplePixelated(uv: vec2f, blockSize: f32) -> vec4f {
 let pixelSizeUv = vec2f(blockSize) / params.resolutionModeBlock.xy;
 let blockUv = floor(uv / pixelSizeUv) * pixelSizeUv + pixelSizeUv * 0.5;
 return textureSampleLevel(source, sourceSampler, vec2f(blockUv.x, 1.0 - blockUv.y), 0);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 var progress: f32;
 if (params.resolutionModeBlock.z == 0.0) { progress = linearProgress(input.uv); }
 else { progress = radialProgress(input.uv); }
 let targetBlockSize = max(1.0, mix(params.resolutionModeBlock.w, params.controls.z, progress));
 let level = log2(targetBlockSize);
 let lowerBlockSize = exp2(floor(level));
 let upperBlockSize = lowerBlockSize * 2.0;
 let levelProgress = fract(level);
 let uv = vec2f(input.uv.x, 1.0 - input.uv.y);
 return mix(samplePixelated(uv, lowerBlockSize), samplePixelated(uv, upperBlockSize), levelProgress);
}
`},8197(T,E,p){p.d(E,{$j:()=>m,FC:()=>n,HQ:()=>b,J:()=>f,Oj:()=>o,PQ:()=>g,XP:()=>d,Xb:()=>i,cz:()=>S,n7:()=>x,y0:()=>c,yk:()=>u,zp:()=>e});var v=p(4075),g=1,m=0,x=0,b={type:"number",min:0,max:1,step:.01,default:g,description:"Amount",hiddenFromList:!1},c={type:"number",min:0,step:.01,default:g,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:x,description:"Degrees"},n=(r,t)=>{r!==void 0&&(0,v.c1)(r,t)},u=(r,t)=>{if(r<0)throw new TypeError(`"${t}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${t}" must be <= 1, but got ${JSON.stringify(r)}`)},d=(r,t)=>{if(r<0)throw new TypeError(`"${t}" must be >= 0, but got ${JSON.stringify(r)}`)},S=(r,t)=>{if(r<-1)throw new TypeError(`"${t}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${t}" must be <= 1, but got ${JSON.stringify(r)}`)},o=r=>Math.max(0,Math.min(255,r)),e=(r,t)=>{r.clearRect(0,0,1,1),r.fillStyle=t,r.fillRect(0,0,1,1);const{data:a}=r.getImageData(0,0,1,1);return[a[0],a[1],a[2],a[3]]}}}]);
