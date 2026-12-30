"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[2339],{2339(I,P,m){m.r(P),m.d(P,{dotGrid:()=>D,dotGridSchema:()=>g});var v=m(9728),h=m(8197),T=m(4075),x=m(3947),w=`
${v.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {
 geometry: vec4f,
 flags: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let gridPos = vec2f(input.position.x, params.geometry.y - input.position.y) - params.geometry.xy * 0.5;
 let gridSize = max(params.geometry.w, 0.001);
 let cellIndex = floor(gridPos / gridSize + vec2f(0.5));
 let diff = gridPos - cellIndex * gridSize;
 let radius = params.geometry.z * 0.5;
 var coverage = 0.0;
 if (radius > 0.005) { coverage = 1.0 - smoothstep(radius - 0.75, radius + 0.75, length(diff)); }
 if (params.flags.x != 0.0) { coverage = 1.0 - coverage; }
 return sampleSource(vUv) * coverage;

}
`,{createEffect:d,createWebGL2ContextError:p}=x.Internals,o=16,a=20,u=!1,g={dotSize:{type:"number",min:0,max:400,step:1,default:o,description:"Dot size",hiddenFromList:!1},gridSize:{type:"number",min:1,max:400,step:1,default:a,description:"Grid size",hiddenFromList:!1},invert:{type:"boolean",default:u,description:"Invert"}},b=r=>({dotSize:r.dotSize??o,gridSize:r.gridSize??a,invert:r.invert??u}),U=(r,e)=>{if(r!==void 0&&typeof r!="boolean")throw new TypeError(`"${e}" must be a boolean, but got ${JSON.stringify(r)}`)},y=(r,e)=>{if(r<=0)throw new TypeError(`"${e}" must be greater than 0, but got ${JSON.stringify(r)}`)},t=r=>{(0,T.db)(r,"Dot grid"),(0,h.FC)(r.dotSize,"dotSize"),(0,h.FC)(r.gridSize,"gridSize"),U(r.invert,"invert"),r.dotSize!==void 0&&(0,h.XP)(r.dotSize,"dotSize"),r.gridSize!==void 0&&y(r.gridSize,"gridSize")},c=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,S=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uDotSize;
uniform float uGridSize;
uniform bool uInvert;

void main() {
	vec2 fragPos = gl_FragCoord.xy;
	vec2 center = uResolution * 0.5;
	vec2 gridPos = fragPos - center;

	float gridSize = max(uGridSize, 0.001);
	vec2 cellIndex = floor(gridPos / gridSize + 0.5);
	vec2 gridCenter = cellIndex * gridSize;
	vec2 diff = gridPos - gridCenter;

	float radius = uDotSize * 0.5;
	float dotCoverage = radius <= 0.005
		? 0.0
		: 1.0 - smoothstep(radius - 0.75, radius + 0.75, length(diff));
	float coverage = uInvert ? 1.0 - dotCoverage : dotCoverage;

	vec4 texColor = texture(uSource, vUv);
	fragColor = texColor * coverage;
}
`,R=(r,e,f)=>{const s=r.createShader(e);if(!s)throw new Error("Failed to create WebGL shader");if(r.shaderSource(s,f),r.compileShader(s),!r.getShaderParameter(s,r.COMPILE_STATUS)){const n=r.getShaderInfoLog(s);throw r.deleteShader(s),new Error(`Dot grid shader compile failed: ${n??"(no log)"}`)}return s},l=(r,e,f)=>{const s=r.createProgram();if(!s)throw new Error("Failed to create WebGL program");if(r.attachShader(s,e),r.attachShader(s,f),r.linkProgram(s),!r.getProgramParameter(s,r.LINK_STATUS)){const n=r.getProgramInfoLog(s);throw r.deleteProgram(s),new Error(`Dot grid program link failed: ${n??"(no log)"}`)}return s},D=d({type:"dev.remotion.effects.dotGrid",label:"dotGrid()",documentationLink:"https://www.remotion.dev/docs/effects/dot-grid",calculateKey:r=>{const e=b(r);return`dot-grid-${e.dotSize}-${e.gridSize}-${e.invert?1:0}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:r=>(0,v.DS)(r,"dot-grid"),apply:({source:r,width:e,height:f,params:s,state:n,gpuDevice:_})=>{if(!_)throw new Error("A WebGPU device is required for the dot-grid effect");const E=b(s),i=new Float32Array([e,f,E.dotSize,E.gridSize,E.invert?1:0,0,0,0]);(0,v.UI)({state:n,source:r,width:e,height:f,device:_,shader:w,uniformData:i})},cleanup:v.Gl}),webgl2:x.Internals.createEffectImplementation({setup:r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw p("dot grid effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const f=R(e,e.VERTEX_SHADER,c),s=R(e,e.FRAGMENT_SHADER,S),n=l(e,f,s);e.deleteShader(f),e.deleteShader(s);const _=e.createVertexArray();if(!_)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(_);const E=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),i=e.createBuffer();if(!i)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,E,e.STATIC_DRAW);const A=e.getAttribLocation(n,"aPos"),L=e.getAttribLocation(n,"aUv");e.enableVertexAttribArray(A),e.vertexAttribPointer(A,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(L),e.vertexAttribPointer(L,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const G=e.createTexture();if(!G)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,G),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:n,vao:_,vbo:i,texture:G,uSource:e.getUniformLocation(n,"uSource"),uResolution:e.getUniformLocation(n,"uResolution"),uDotSize:e.getUniformLocation(n,"uDotSize"),uGridSize:e.getUniformLocation(n,"uGridSize"),uInvert:e.getUniformLocation(n,"uInvert")}},apply:({source:r,width:e,height:f,params:s,state:n,flipSourceY:_})=>{const E=b(s),{gl:i,program:A,vao:L,texture:G}=n;i.viewport(0,0,e,f),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(A),i.bindVertexArray(L),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,G),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,r),n.uSource&&i.uniform1i(n.uSource,0),n.uResolution&&i.uniform2f(n.uResolution,e,f),n.uDotSize&&i.uniform1f(n.uDotSize,E.dotSize),n.uGridSize&&i.uniform1f(n.uGridSize,E.gridSize),n.uInvert&&i.uniform1i(n.uInvert,E.invert?1:0),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:r,program:e,vao:f,vbo:s,texture:n})=>{r.deleteBuffer(s),r.deleteProgram(e),r.deleteVertexArray(f),r.deleteTexture(n)}})},schema:g,validateParams:t})},4075(I,P,m){m.d(P,{b3:()=>T,c1:()=>h,db:()=>v,fX:()=>w,gu:()=>x});var v=(d,p)=>{if(d===null||typeof d!="object")throw new TypeError(`${p} effect requires a parameters object, but got ${JSON.stringify(d)}`)},h=(d,p)=>{if(typeof d!="number"||!Number.isFinite(d))throw new TypeError(`"${p}" must be a finite number, but got ${JSON.stringify(d)}`)},T=(d,p)=>{if(typeof d!="string"||d.length===0)throw new TypeError(`"${p}" must be a non-empty string, but got ${JSON.stringify(d)}`)},x=(d,p)=>{d!==void 0&&T(d,p)},w=(d,p)=>{if(d!==void 0&&typeof d!="boolean")throw new TypeError(`"${p}" must be a boolean, but got ${JSON.stringify(d)}`)}},9728(I,P,m){m.d(P,{DS:()=>w,Gl:()=>d,JR:()=>T,UI:()=>p,fH:()=>x});var v=new WeakMap,h=new WeakSet,T=({device:o,key:a,create:u})=>{if(h.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let g=v.get(o);if(!g){g=new Map,v.set(o,g);const U=g;o.lost.then(()=>{h.add(o),U.clear(),v.delete(o)})}if(g.has(a))return g.get(a);const b=u();return g.set(a,b),b},x=`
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
`,w=(o,a)=>{const u=o.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:u,label:a,resources:null}},d=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},p=({state:o,source:a,device:u,shader:g,uniformData:b},U=null)=>{const y=U?.sourceFilter??"linear",t=U?.auxiliaryTexture??null,c="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,S="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value,R=Math.max(16,Math.ceil(b.byteLength/16)*16);if(o.resources&&(o.resources.device!==u||o.resources.shader!==g||o.resources.uniformBufferSize!==R||o.resources.sourceFilter!==y||(o.resources.auxiliary?.width??null)!==(t?.width??null)||(o.resources.auxiliary?.height??null)!==(t?.height??null)||(o.resources.auxiliary?.format??null)!==(t?.format??null))&&d(o),!o.resources){const e=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:u,format:e,alphaMode:"premultiplied"});const f=T({device:u,key:JSON.stringify(["single-pass",g,e,y,t?.format??null]),create:()=>{const _=u.createShaderModule({code:g,label:o.label}),E=u.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),i=u.createRenderPipeline({label:o.label,layout:u.createPipelineLayout({bindGroupLayouts:[E]}),vertex:{module:_,entryPoint:"vertex"},fragment:{module:_,entryPoint:"fragment",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),A=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:i,sampler:A,bindGroupLayout:E}}}),s=u.createBuffer({size:R,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),n=t?{texture:u.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;o.resources={device:u,shader:g,uniformBufferSize:R,sourceFilter:y,auxiliary:n,pipeline:f.pipeline,uniforms:s,sampler:f.sampler,bindGroupLayout:f.bindGroupLayout,source:null}}const{resources:l}=o;if(l.source&&(l.source.width!==c||l.source.height!==S)&&(l.source.texture.destroy(),l.source=null),!l.source){const e=u.createTexture({size:[c,S],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),f=u.createBindGroup({layout:l.bindGroupLayout,entries:[...l.auxiliary?[{binding:3,resource:l.auxiliary.texture.createView()}]:[],{binding:0,resource:e.createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:l.uniforms}}]});l.source={texture:e,bindGroup:f,width:c,height:S}}t&&l.auxiliary&&l.auxiliary.uploadedData!==t.data&&(u.queue.writeTexture({texture:l.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),l.auxiliary.uploadedData=t.data),u.queue.copyExternalImageToTexture({source:a},{texture:l.source.texture,premultipliedAlpha:!0},[c,S]),u.queue.writeBuffer(l.uniforms,0,b);const D=u.createCommandEncoder(),r=D.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});r.setPipeline(l.pipeline),r.setBindGroup(0,l.source.bindGroup),r.draw(3),r.end(),u.queue.submit([D.finish()])}},8197(I,P,m){m.d(P,{$j:()=>T,FC:()=>a,HQ:()=>w,J:()=>p,Oj:()=>U,PQ:()=>h,XP:()=>g,Xb:()=>o,cz:()=>b,n7:()=>x,y0:()=>d,yk:()=>u,zp:()=>y});var v=m(4075),h=1,T=0,x=0,w={type:"number",min:0,max:1,step:.01,default:h,description:"Amount",hiddenFromList:!1},d={type:"number",min:0,step:.01,default:h,description:"Amount",hiddenFromList:!1},p={type:"number",min:-1,max:1,step:.01,default:T,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:x,description:"Degrees"},a=(t,c)=>{t!==void 0&&(0,v.c1)(t,c)},u=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},g=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`)},b=(t,c)=>{if(t<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},U=t=>Math.max(0,Math.min(255,t)),y=(t,c)=>{t.clearRect(0,0,1,1),t.fillStyle=c,t.fillRect(0,0,1,1);const{data:S}=t.getImageData(0,0,1,1);return[S[0],S[1],S[2],S[3]]}}}]);
