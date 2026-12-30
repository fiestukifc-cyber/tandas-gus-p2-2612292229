"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5641],{4075(O,w,x){x.d(w,{b3:()=>v,c1:()=>E,db:()=>R,fX:()=>l,gu:()=>S});var R=(i,f)=>{if(i===null||typeof i!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(i)}`)},E=(i,f)=>{if(typeof i!="number"||!Number.isFinite(i))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(i)}`)},v=(i,f)=>{if(typeof i!="string"||i.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(i)}`)},S=(i,f)=>{i!==void 0&&v(i,f)},l=(i,f)=>{if(i!==void 0&&typeof i!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(i)}`)}},9728(O,w,x){x.d(w,{DS:()=>l,Gl:()=>i,JR:()=>v,UI:()=>f,fH:()=>S});var R=new WeakMap,E=new WeakSet,v=({device:n,key:u,create:t})=>{if(E.has(n))throw new Error("Cannot create WebGPU resources with a lost device");let c=R.get(n);if(!c){c=new Map,R.set(n,c);const m=c;n.lost.then(()=>{E.add(n),m.clear(),R.delete(n)})}if(c.has(u))return c.get(u);const _=t();return c.set(u,_),_},S=`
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
`,l=(n,u)=>{const t=n.getContext("webgpu");if(!t)throw new Error(`WebGPU is not available for the ${u} effect`);return{context:t,label:u,resources:null}},i=n=>{n.resources?.source?.texture.destroy(),n.resources?.uniforms.destroy(),n.resources?.auxiliary?.texture.destroy(),n.resources=null,n.context.unconfigure()},f=({state:n,source:u,device:t,shader:c,uniformData:_},m=null)=>{const T=m?.sourceFilter??"linear",o=m?.auxiliaryTexture??null,g="displayWidth"in u?u.displayWidth:"videoWidth"in u?u.videoWidth:"naturalWidth"in u?u.naturalWidth:typeof u.width=="number"?u.width:u.width.baseVal.value,y="displayHeight"in u?u.displayHeight:"videoHeight"in u?u.videoHeight:"naturalHeight"in u?u.naturalHeight:typeof u.height=="number"?u.height:u.height.baseVal.value,a=Math.max(16,Math.ceil(_.byteLength/16)*16);if(n.resources&&(n.resources.device!==t||n.resources.shader!==c||n.resources.uniformBufferSize!==a||n.resources.sourceFilter!==T||(n.resources.auxiliary?.width??null)!==(o?.width??null)||(n.resources.auxiliary?.height??null)!==(o?.height??null)||(n.resources.auxiliary?.format??null)!==(o?.format??null))&&i(n),!n.resources){const A=navigator.gpu.getPreferredCanvasFormat();n.context.configure({device:t,format:A,alphaMode:"premultiplied"});const e=v({device:t,key:JSON.stringify(["single-pass",c,A,T,o?.format??null]),create:()=>{const s=t.createShaderModule({code:c,label:n.label}),r=t.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),P=t.createRenderPipeline({label:n.label,layout:t.createPipelineLayout({bindGroupLayouts:[r]}),vertex:{module:s,entryPoint:"vertex"},fragment:{module:s,entryPoint:"fragment",targets:[{format:A}]},primitive:{topology:"triangle-list"}}),b=t.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:T,minFilter:T});return{pipeline:P,sampler:b,bindGroupLayout:r}}}),d=t.createBuffer({size:a,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),h=o?{texture:t.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;n.resources={device:t,shader:c,uniformBufferSize:a,sourceFilter:T,auxiliary:h,pipeline:e.pipeline,uniforms:d,sampler:e.sampler,bindGroupLayout:e.bindGroupLayout,source:null}}const{resources:p}=n;if(p.source&&(p.source.width!==g||p.source.height!==y)&&(p.source.texture.destroy(),p.source=null),!p.source){const A=t.createTexture({size:[g,y],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),e=t.createBindGroup({layout:p.bindGroupLayout,entries:[...p.auxiliary?[{binding:3,resource:p.auxiliary.texture.createView()}]:[],{binding:0,resource:A.createView()},{binding:1,resource:p.sampler},{binding:2,resource:{buffer:p.uniforms}}]});p.source={texture:A,bindGroup:e,width:g,height:y}}o&&p.auxiliary&&p.auxiliary.uploadedData!==o.data&&(t.queue.writeTexture({texture:p.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),p.auxiliary.uploadedData=o.data),t.queue.copyExternalImageToTexture({source:u},{texture:p.source.texture,premultipliedAlpha:!0},[g,y]),t.queue.writeBuffer(p.uniforms,0,_);const G=t.createCommandEncoder(),U=G.beginRenderPass({colorAttachments:[{view:n.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});U.setPipeline(p.pipeline),U.setBindGroup(0,p.source.bindGroup),U.draw(3),U.end(),t.queue.submit([G.finish()])}},4223(O,w,x){x.d(w,{KX:()=>v,pr:()=>E,wQ:()=>S});var R=x(9728),E=(l,i)=>{const f=l.getContext("webgpu");if(!f)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:f,label:i,resources:null}},v=l=>{l.resources?.uniforms.destroy(),l.resources?.multisample?.texture.destroy(),l.resources?.multisample?.resolved.destroy(),l.resources?.vertices?.buffer.destroy(),l.resources?.source?.texture.destroy(),l.resources=null,l.context.unconfigure()},S=({state:l,source:i,width:f,height:n,vertices:u,device:t,shader:c,uniformData:_,topology:m,blend:T,vertexCount:o,instanceCount:g})=>{const y=Math.max(16,Math.ceil(_.byteLength/16)*16);if(l.resources&&(l.resources.device!==t||l.resources.shader!==c||l.resources.uniformSize!==y||l.resources.topology!==m||l.resources.blend!==T)&&v(l),!l.resources){const r=navigator.gpu.getPreferredCanvasFormat();l.context.configure({device:t,format:r,alphaMode:"premultiplied"});const P=(0,R.JR)({device:t,key:JSON.stringify(["mesh",c,r,m,T]),create:()=>{const b=t.createShaderModule({code:c,label:l.label}),C={srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},F=t.createRenderPipeline({label:l.label,layout:t.createPipelineLayout({bindGroupLayouts:[t.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:3,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]})]}),vertex:{module:b,entryPoint:"vertex"},fragment:{module:b,entryPoint:"fragment",targets:[{format:r,...T?{blend:{color:C,alpha:C}}:{}}]},primitive:{topology:m},multisample:{count:4}}),L=t.createShaderModule({code:`${R.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 return textureSampleLevel(source,sourceSampler,vec2f(input.uv.x,1.0-input.uv.y),0);
}`}),D=t.createRenderPipeline({layout:"auto",vertex:{module:L,entryPoint:"vertex"},fragment:{module:L,entryPoint:"fragment",targets:[{format:r}]},primitive:{topology:"triangle-list"}}),M=t.createSampler({magFilter:"linear",minFilter:"linear"});return{pipeline:F,flipPipeline:D,sampler:M}}});l.resources={device:t,shader:c,uniformSize:y,topology:m,blend:T,pipeline:P.pipeline,flipPipeline:P.flipPipeline,sampler:P.sampler,uniforms:t.createBuffer({size:y,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),vertices:null,multisample:null,source:null}}const a=l.resources,p="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,G="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value;a.source&&(a.source.width!==p||a.source.height!==G)&&(a.source.texture.destroy(),a.source=null),a.source||(a.source={width:p,height:G,texture:t.createTexture({size:[p,G],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),t.queue.copyExternalImageToTexture({source:i},{texture:a.source.texture,premultipliedAlpha:!0},[p,G]);const U=Math.max(4,u?.byteLength??0);(!a.vertices||a.vertices.size<U)&&(a.vertices?.buffer.destroy(),a.vertices={size:U,buffer:t.createBuffer({size:U,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})}),u&&t.queue.writeBuffer(a.vertices.buffer,0,u.buffer,u.byteOffset,u.byteLength),t.queue.writeBuffer(a.uniforms,0,_);const A=t.createBindGroup({layout:a.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:a.source.texture.createView()},{binding:1,resource:a.sampler},{binding:2,resource:{buffer:a.uniforms}},{binding:3,resource:{buffer:a.vertices.buffer}}]});a.multisample&&(a.multisample.width!==f||a.multisample.height!==n)&&(a.multisample.texture.destroy(),a.multisample.resolved.destroy(),a.multisample=null),a.multisample||(a.multisample={width:f,height:n,resolved:t.createTexture({size:[f,n],format:navigator.gpu.getPreferredCanvasFormat(),usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),texture:t.createTexture({size:[f,n],format:navigator.gpu.getPreferredCanvasFormat(),sampleCount:4,usage:GPUTextureUsage.RENDER_ATTACHMENT})});const e=t.createCommandEncoder(),d=e.beginRenderPass({colorAttachments:[{view:a.multisample.texture.createView(),resolveTarget:a.multisample.resolved.createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});d.setPipeline(a.pipeline),d.setBindGroup(0,A),d.draw(o,g),d.end();const h=t.createBindGroup({layout:a.flipPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:a.multisample.resolved.createView()},{binding:1,resource:a.sampler}]}),s=e.beginRenderPass({colorAttachments:[{view:l.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});s.setPipeline(a.flipPipeline),s.setBindGroup(0,h),s.draw(3),s.end(),t.queue.submit([e.finish()])}},8197(O,w,x){x.d(w,{$j:()=>v,FC:()=>u,HQ:()=>l,J:()=>f,Oj:()=>m,PQ:()=>E,XP:()=>c,Xb:()=>n,cz:()=>_,n7:()=>S,y0:()=>i,yk:()=>t,zp:()=>T});var R=x(4075),E=1,v=0,S=0,l={type:"number",min:0,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},i={type:"number",min:0,step:.01,default:E,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},n={type:"rotation-degrees",step:1,default:S,description:"Degrees"},u=(o,g)=>{o!==void 0&&(0,R.c1)(o,g)},t=(o,g)=>{if(o<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(o)}`)},c=(o,g)=>{if(o<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(o)}`)},_=(o,g)=>{if(o<-1)throw new TypeError(`"${g}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(o)}`)},m=o=>Math.max(0,Math.min(255,o)),T=(o,g)=>{o.clearRect(0,0,1,1),o.fillStyle=g,o.fillRect(0,0,1,1);const{data:y}=o.getImageData(0,0,1,1);return[y[0],y[1],y[2],y[3]]}},5641(O,w,x){x.r(w),x.d(w,{tear:()=>A});var R=x(9728),E=x(4223),v=x(8197),S=x(4075),l=x(3947),i=`
struct Params {resolution: vec2f, angle: f32, progress: f32, rotation: f32, jaggedness: f32,}
struct VertexOutput {@builtin(position) position: vec4f, @location(0) uv: vec2f,}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@vertex fn vertex(@builtin(vertex_index) index: u32, @builtin(instance_index) instance: u32) -> VertexOutput {
 let aPos=vec2f(f32(index%2u),f32(index/2u)/192.0);
 let side=select(-1.0,1.0,instance!=0u);
 let direction=radians(params.angle);let dc=cos(direction);let ds=sin(direction);
 let toCanvas=mat2x2f(vec2f(dc,-ds),vec2f(ds,dc));
 let extent=vec2f(abs(dc)*params.resolution.x+abs(ds)*params.resolution.y,abs(ds)*params.resolution.x+abs(dc)*params.resolution.y);
 let outerEdge=select(0.0,extent.x,side>=0.0);
 let zigzag=1.0-4.0*abs(fract(aPos.y*6.0+0.25)-0.5);
 let seam=extent.x*0.5+zigzag*min(params.jaggedness,extent.x*0.45);
 let source=vec2f(mix(outerEdge,seam,aPos.x),aPos.y*extent.y);
 let sourceCanvas=toCanvas*(source-extent*0.5)+params.resolution*0.5;
 let tearProgress=min(params.progress,1.0);
 let tipY=tearProgress*extent.y;
 let pivot=vec2f(extent.x*0.5,tipY);
 let fullAngle=radians(params.rotation)*tearProgress;
 let bendHeight=max(extent.y*0.15,fullAngle*extent.x*1.5);
 let bend=smoothstep(0.0,bendHeight,tipY-source.y);
 let angle=side*fullAngle*bend;let c=cos(angle);let s=sin(angle);
 let delta=source-pivot;
 var position=pivot+vec2f(c*delta.x-s*delta.y,s*delta.x+c*delta.y);
 position.x+=side*max(params.progress-1.0,0.0)*extent.x*0.5;
 position=toCanvas*(position-extent*0.5)+params.resolution*0.5;
 var output: VertexOutput;
 // Mesh runtime restores orientation after resolving WebGL-compatible samples.
 output.position=vec4f(position.x/params.resolution.x*2.0-1.0,position.y/params.resolution.y*2.0-1.0,0,1);
 output.uv=sourceCanvas/params.resolution;
 return output;
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 if (any(input.uv<vec2f(0)) || any(input.uv>vec2f(1))) {discard;}
 return textureSample(sourceTexture,sourceSampler,input.uv);
}
`,{createEffect:f,createWebGL2ContextError:n}=l.Internals,u=.5,t=0,c=20,_=20,m=192,T={progress:{type:"number",min:0,step:.01,default:u,description:"Progress",hiddenFromList:!1},angle:{type:"number",step:1,default:t,description:"Angle",hiddenFromList:!1},rotation:{type:"number",min:0,max:90,step:1,default:c,description:"Rotation",hiddenFromList:!1},jaggedness:{type:"number",min:0,max:100,step:1,default:_,description:"Jaggedness",hiddenFromList:!1}},o=e=>({progress:e.progress??u,angle:e.angle??t,rotation:e.rotation??c,jaggedness:e.jaggedness??_}),g=e=>{(0,S.db)(e,"Tear"),(0,v.FC)(e.progress,"progress"),(0,v.FC)(e.angle,"angle"),(0,v.FC)(e.rotation,"rotation"),(0,v.FC)(e.jaggedness,"jaggedness");const d=o(e);if(d.progress<0)throw new Error('"progress" must be >= 0');if(d.rotation<0||d.rotation>90)throw new Error('"rotation" must be between 0 and 90');if(d.jaggedness<0)throw new Error('"jaggedness" must be >= 0')},y=`#version 300 es
in vec2 aPos;
out vec2 vUv;
uniform vec2 uResolution;
uniform float uAngle;
uniform float uProgress;
uniform float uRotation;
uniform float uJaggedness;
uniform float uSide;

float seam(float y, float width) {
	// Six zigzags, with matching edges on both pieces. Limit the amplitude
	// to keep the tear inside the source, even on very narrow canvases.
	float zigzag = 1.0 - 4.0 * abs(fract(y * 6.0 + 0.25) - 0.5);
	return width * 0.5 + zigzag * min(uJaggedness, width * 0.45);
}

void main() {
	// Work in a rectangle aligned with the rip, large enough to cover the
	// original canvas at every angle. Rotate UVs back to the source so the
	// image itself keeps its orientation.
	float direction = radians(uAngle);
	float dc = cos(direction);
	float ds = sin(direction);
	mat2 toCanvas = mat2(dc, -ds, ds, dc);
	vec2 extent = vec2(
		abs(dc) * uResolution.x + abs(ds) * uResolution.y,
		abs(ds) * uResolution.x + abs(dc) * uResolution.y
	);
	float outerEdge = uSide < 0.0 ? 0.0 : extent.x;
	vec2 source = vec2(mix(outerEdge, seam(aPos.y, extent.x), aPos.x), aPos.y * extent.y);
	vec2 sourceCanvas = toCanvas * (source - extent * 0.5) + uResolution * 0.5;
	vUv = vec2(sourceCanvas.x / uResolution.x, 1.0 - sourceCanvas.y / uResolution.y);

	float tearProgress = min(uProgress, 1.0);
	float tipY = tearProgress * extent.y;
	// Keep the motion independent of the jagged edge. Following the seam
	// with the pivot would rock the entire image at every zigzag.
	vec2 pivot = vec2(extent.x * 0.5, tipY);
	// The short bend near the tip joins the rotating portion continuously
	// to the untouched area below it. Work in pixels to preserve angles
	// at different aspect ratios.
	float fullAngle = radians(uRotation) * tearProgress;
	// Widen the bend for larger rotations / wider sheets so neighboring
	// rows cannot fold over each other at the outside edges.
	float bendHeight = max(extent.y * 0.15, fullAngle * extent.x * 1.5);
	float bend = smoothstep(0.0, bendHeight, tipY - source.y);
	float angle = uSide * fullAngle * bend;
	float c = cos(angle);
	float s = sin(angle);
	vec2 delta = source - pivot;
	vec2 position = pivot + vec2(c * delta.x - s * delta.y, s * delta.x + c * delta.y);
	// After the tear reaches the bottom, keep the rotation stable and
	// move each piece outward by half a canvas width per unit of progress.
	position.x += uSide * max(uProgress - 1.0, 0.0) * extent.x * 0.5;
	position = toCanvas * (position - extent * 0.5) + uResolution * 0.5;
	gl_Position = vec4(position.x / uResolution.x * 2.0 - 1.0, 1.0 - position.y / uResolution.y * 2.0, 0.0, 1.0);
}
`,a=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;

void main() {
	// The rotated mesh extends beyond the original image. Those parts
	// must remain transparent instead of smearing clamped border pixels.
	if (any(lessThan(vUv, vec2(0.0))) || any(greaterThan(vUv, vec2(1.0)))) {
		discard;
	}
	fragColor = texture(uSource, vUv);
}
`,p=(e,d,h)=>{const s=e.createShader(d);if(!s)throw new Error("Failed to create WebGL shader");if(e.shaderSource(s,h),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS)){const r=e.getShaderInfoLog(s);throw e.deleteShader(s),new Error(`Tear shader compile failed: ${r??"(no log)"}`)}return s},G=(e,d,h)=>{const s=e.createProgram();if(!s)throw new Error("Failed to create WebGL program");if(e.attachShader(s,d),e.attachShader(s,h),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){const r=e.getProgramInfoLog(s);throw e.deleteProgram(s),new Error(`Tear program link failed: ${r??"(no log)"}`)}return s},U=e=>{const d=p(e,e.VERTEX_SHADER,y),h=p(e,e.FRAGMENT_SHADER,a),s=G(e,d,h);e.deleteShader(d),e.deleteShader(h);const r=e.createVertexArray();if(!r)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(r);const P=new Float32Array((m+1)*4);for(let L=0;L<=m;L++)P.set([0,L/m,1,L/m],L*4);const b=e.createBuffer();if(!b)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,b),e.bufferData(e.ARRAY_BUFFER,P,e.STATIC_DRAW);const C=e.getAttribLocation(s,"aPos");e.enableVertexAttribArray(C),e.vertexAttribPointer(C,2,e.FLOAT,!1,8,0),e.bindVertexArray(null);const F=e.createTexture();if(!F)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,F),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:s,vao:r,vbo:b,texture:F,uSource:e.getUniformLocation(s,"uSource"),uResolution:e.getUniformLocation(s,"uResolution"),uAngle:e.getUniformLocation(s,"uAngle"),uProgress:e.getUniformLocation(s,"uProgress"),uRotation:e.getUniformLocation(s,"uRotation"),uJaggedness:e.getUniformLocation(s,"uJaggedness"),uSide:e.getUniformLocation(s,"uSide")}},A=f({type:"dev.remotion.effects.tear",label:"tear()",documentationLink:"https://www.remotion.dev/docs/effects/tear",calculateKey:e=>{const d=o(e);return`tear-${d.progress}-${d.rotation}-${d.jaggedness}-${d.angle}`},implementations:{webgpu:l.Internals.createEffectImplementation({setup:e=>(0,E.pr)(e,"tear"),apply:({source:e,width:d,height:h,params:s,state:r,gpuDevice:P})=>{if(!P)throw new Error("A WebGPU device is required for tear");const b=o(s);(0,E.wQ)({state:r,source:e,width:d,height:h,device:P,shader:i,uniformData:new Float32Array([d,h,b.angle%360,b.progress,b.rotation,b.jaggedness,0,0]),vertices:null,topology:"triangle-strip",blend:!1,vertexCount:(m+1)*2,instanceCount:2})},cleanup:E.KX}),webgl2:l.Internals.createEffectImplementation({setup:e=>{const d=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!d)throw n("tear effect");return U(d)},apply:({source:e,width:d,height:h,params:s,state:r,flipSourceY:P})=>{const b=o(s);r.gl.viewport(0,0,d,h),r.gl.bindFramebuffer(r.gl.FRAMEBUFFER,null),r.gl.clearColor(0,0,0,0),r.gl.clear(r.gl.COLOR_BUFFER_BIT),r.gl.useProgram(r.program),r.gl.bindVertexArray(r.vao),r.gl.activeTexture(r.gl.TEXTURE0),r.gl.bindTexture(r.gl.TEXTURE_2D,r.texture),r.gl.pixelStorei(r.gl.UNPACK_FLIP_Y_WEBGL,P),r.gl.pixelStorei(r.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.gl.texImage2D(r.gl.TEXTURE_2D,0,r.gl.RGBA,r.gl.RGBA,r.gl.UNSIGNED_BYTE,e),r.uSource&&r.gl.uniform1i(r.uSource,0),r.uAngle&&r.gl.uniform1f(r.uAngle,b.angle%360),r.uProgress&&r.gl.uniform1f(r.uProgress,b.progress),r.uRotation&&r.gl.uniform1f(r.uRotation,b.rotation),r.uJaggedness&&r.gl.uniform1f(r.uJaggedness,b.jaggedness),r.uResolution&&r.gl.uniform2f(r.uResolution,d,h);for(const C of[-1,1])r.uSide&&r.gl.uniform1f(r.uSide,C),r.gl.drawArrays(r.gl.TRIANGLE_STRIP,0,(m+1)*2);r.gl.bindVertexArray(null),r.gl.bindTexture(r.gl.TEXTURE_2D,null),r.gl.useProgram(null)},cleanup:({gl:e,program:d,vao:h,vbo:s,texture:r})=>{e.deleteTexture(r),e.deleteBuffer(s),e.deleteProgram(d),e.deleteVertexArray(h)}})},schema:T,validateParams:g})}}]);
