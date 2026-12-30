"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[1788],{4075(S,y,g){g.d(y,{b3:()=>p,c1:()=>h,db:()=>_,fX:()=>b,gu:()=>T});var _=(l,s)=>{if(l===null||typeof l!="object")throw new TypeError(`${s} effect requires a parameters object, but got ${JSON.stringify(l)}`)},h=(l,s)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${s}" must be a finite number, but got ${JSON.stringify(l)}`)},p=(l,s)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${s}" must be a non-empty string, but got ${JSON.stringify(l)}`)},T=(l,s)=>{l!==void 0&&p(l,s)},b=(l,s)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${s}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(S,y,g){g.d(y,{DS:()=>b,Gl:()=>l,JR:()=>p,UI:()=>s,fH:()=>T});var _=new WeakMap,h=new WeakSet,p=({device:a,key:n,create:i})=>{if(h.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let e=_.get(a);if(!e){e=new Map,_.set(a,e);const d=e;a.lost.then(()=>{h.add(a),d.clear(),_.delete(a)})}if(e.has(n))return e.get(n);const u=i();return e.set(n,u),u},T=`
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
`,b=(a,n)=>{const i=a.getContext("webgpu");if(!i)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:i,label:n,resources:null}},l=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},s=({state:a,source:n,device:i,shader:e,uniformData:u},d=null)=>{const E=d?.sourceFilter??"linear",r=d?.auxiliaryTexture??null,c="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,t="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,m=Math.max(16,Math.ceil(u.byteLength/16)*16);if(a.resources&&(a.resources.device!==i||a.resources.shader!==e||a.resources.uniformBufferSize!==m||a.resources.sourceFilter!==E||(a.resources.auxiliary?.width??null)!==(r?.width??null)||(a.resources.auxiliary?.height??null)!==(r?.height??null)||(a.resources.auxiliary?.format??null)!==(r?.format??null))&&l(a),!a.resources){const v=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:i,format:v,alphaMode:"premultiplied"});const f=p({device:i,key:JSON.stringify(["single-pass",e,v,E,r?.format??null]),create:()=>{const R=i.createShaderModule({code:e,label:a.label}),U=i.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),D=i.createRenderPipeline({label:a.label,layout:i.createPipelineLayout({bindGroupLayouts:[U]}),vertex:{module:R,entryPoint:"vertex"},fragment:{module:R,entryPoint:"fragment",targets:[{format:v}]},primitive:{topology:"triangle-list"}}),G=i.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:E,minFilter:E});return{pipeline:D,sampler:G,bindGroupLayout:U}}}),x=i.createBuffer({size:m,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),A=r?{texture:i.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;a.resources={device:i,shader:e,uniformBufferSize:m,sourceFilter:E,auxiliary:A,pipeline:f.pipeline,uniforms:x,sampler:f.sampler,bindGroupLayout:f.bindGroupLayout,source:null}}const{resources:o}=a;if(o.source&&(o.source.width!==c||o.source.height!==t)&&(o.source.texture.destroy(),o.source=null),!o.source){const v=i.createTexture({size:[c,t],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),f=i.createBindGroup({layout:o.bindGroupLayout,entries:[...o.auxiliary?[{binding:3,resource:o.auxiliary.texture.createView()}]:[],{binding:0,resource:v.createView()},{binding:1,resource:o.sampler},{binding:2,resource:{buffer:o.uniforms}}]});o.source={texture:v,bindGroup:f,width:c,height:t}}r&&o.auxiliary&&o.auxiliary.uploadedData!==r.data&&(i.queue.writeTexture({texture:o.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),o.auxiliary.uploadedData=r.data),i.queue.copyExternalImageToTexture({source:n},{texture:o.source.texture,premultipliedAlpha:!0},[c,t]),i.queue.writeBuffer(o.uniforms,0,u);const P=i.createCommandEncoder(),w=P.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});w.setPipeline(o.pipeline),w.setBindGroup(0,o.source.bindGroup),w.draw(3),w.end(),i.queue.submit([P.finish()])}},6359(S,y,g){g.d(y,{CT:()=>b,ww:()=>l,yc:()=>T,zE:()=>p});var _=g(3947),h=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,p=(s,a,n,i)=>{const e=s.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw _.Internals.createWebGL2ContextError(`${n} effect`);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const u=[],d=e.createProgram(),E=e.createVertexArray(),r=e.createBuffer(),c=e.createTexture();try{if(!d||!E||!r||!c)throw new Error(`Could not allocate ${n} WebGL resources`);for(const[t,m]of[[e.VERTEX_SHADER,h],[e.FRAGMENT_SHADER,a]]){const o=e.createShader(t);if(!o)throw new Error(`Could not create ${n} shader`);if(u.push(o),e.shaderSource(o,m),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))throw new Error(`${n} shader compile failed: ${e.getShaderInfoLog(o)}`);e.attachShader(d,o)}if(e.linkProgram(d),!e.getProgramParameter(d,e.LINK_STATUS))throw new Error(`${n} program link failed: ${e.getProgramInfoLog(d)}`);return e.bindVertexArray(E),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,16,8),e.bindVertexArray(null),e.bindTexture(e.TEXTURE_2D,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:d,vao:E,vbo:r,texture:c,uniforms:Object.fromEntries(["uSource",...i].map(t=>[t,e.getUniformLocation(d,t)]))}}catch(t){throw e.deleteTexture(c),e.deleteBuffer(r),e.deleteVertexArray(E),e.deleteProgram(d),t}finally{for(const t of u)e.deleteShader(t)}},T=({state:s,source:a,width:n,height:i,flipSourceY:e})=>{const{gl:u,program:d,texture:E,vao:r,uniforms:c}=s;u.viewport(0,0,n,i),u.bindFramebuffer(u.FRAMEBUFFER,null),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,E),u.pixelStorei(u.UNPACK_FLIP_Y_WEBGL,e),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,a),u.useProgram(d),u.uniform1i(c.uSource,0),u.bindVertexArray(r)},b=({gl:s})=>{s.drawArrays(s.TRIANGLE_STRIP,0,4),s.bindVertexArray(null),s.bindTexture(s.TEXTURE_2D,null),s.useProgram(null)},l=({gl:s,program:a,vao:n,vbo:i,texture:e})=>{s.deleteTexture(e),s.deleteBuffer(i),s.deleteProgram(a),s.deleteVertexArray(n)}},8197(S,y,g){g.d(y,{$j:()=>p,FC:()=>n,HQ:()=>b,J:()=>s,Oj:()=>d,PQ:()=>h,XP:()=>e,Xb:()=>a,cz:()=>u,n7:()=>T,y0:()=>l,yk:()=>i,zp:()=>E});var _=g(4075),h=1,p=0,T=0,b={type:"number",min:0,max:1,step:.01,default:h,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:h,description:"Amount",hiddenFromList:!1},s={type:"number",min:-1,max:1,step:.01,default:p,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:T,description:"Degrees"},n=(r,c)=>{r!==void 0&&(0,_.c1)(r,c)},i=(r,c)=>{if(r<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(r)}`)},e=(r,c)=>{if(r<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(r)}`)},u=(r,c)=>{if(r<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(r)}`)},d=r=>Math.max(0,Math.min(255,r)),E=(r,c)=>{r.clearRect(0,0,1,1),r.fillStyle=c,r.fillRect(0,0,1,1);const{data:t}=r.getImageData(0,0,1,1);return[t[0],t[1],t[2],t[3]]}},1788(S,y,g){g.r(y),g.d(y,{radialWipe:()=>c});var _=g(6359),h=g(9728),p=g(8197),T=g(4075),b=g(3947),l=0,s=0,a=[.5,.5],n="clockwise",i=0,e=["clockwise","counterclockwise","both"],u={progress:{type:"number",min:0,max:1,step:.01,default:l,description:"Progress",hiddenFromList:!1},startAngle:{type:"rotation-degrees",step:1,default:s,description:"Start angle"},center:{type:"uv-coordinate",min:0,max:1,step:.01,default:a,description:"Center"},direction:{type:"enum",variants:{clockwise:{},counterclockwise:{},both:{}},default:n,description:"Direction"},feather:{type:"number",min:0,max:360,step:1,default:i,description:"Feather",hiddenFromList:!1}},d=t=>({progress:t.progress??l,startAngle:t.startAngle??s,center:t.center??a,direction:t.direction??n,feather:t.feather??i}),E=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform vec2 uResolution;
uniform vec2 uCenter;
uniform float uStartAngle;
uniform float uProgress;
uniform float uFeather;
uniform int uDirection;

void main() {
	vec4 source = texture(uSource, vUv);
	if (uProgress <= 0.0) { fragColor = source; return; }
	if (uProgress >= 1.0) { fragColor = vec4(0.0); return; }
	vec2 delta = (vec2(vUv.x, 1.0 - vUv.y) - uCenter) * uResolution;
	// atan(0, 0) is undefined; the center belongs to the erased sector.
	if (dot(delta, delta) == 0.0) { fragColor = vec4(0.0); return; }
	float angle = mod(degrees(atan(delta.x, -delta.y)) - uStartAngle, 360.0);
	float sweep = 360.0;
	if (uDirection == 1) angle = 360.0 - angle;
	if (uDirection == 2) { angle = min(angle, 360.0 - angle); sweep = 180.0; }
	float distance = angle - uProgress * sweep;
	float mask = uFeather > 0.0 ? clamp(distance / uFeather + 0.5, 0.0, 1.0) : step(0.0, distance);
	fragColor = source * mask;
}
`,r=`
${h.fH}
struct Params { resolutionCenter: vec4f, controls: vec4f, }
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
	let progress = params.controls.y;
	if (progress <= 0.0) { return color; }
	if (progress >= 1.0) { return vec4f(0); }
	let delta = (input.uv - params.resolutionCenter.zw) * params.resolutionCenter.xy;
	if (dot(delta, delta) == 0.0) { return vec4f(0); }
	// Avoid the implementation-dependent atan2 result at a signed-zero X argument.
	var polarAngle = atan2(delta.x, -delta.y);
	if (delta.y == 0.0) { polarAngle = select(-1.5707963267948966, 1.5707963267948966, delta.x >= 0.0); }
	let rawAngle = degrees(polarAngle) - params.controls.x;
	var angle = rawAngle - 360.0 * floor(rawAngle / 360.0);
	var sweep = 360.0;
	if (params.controls.w == 1.0) { angle = 360.0 - angle; }
	if (params.controls.w == 2.0) { angle = min(angle, 360.0 - angle); sweep = 180.0; }
	let distance = angle - progress * sweep;
	var mask = step(0.0, distance);
	if (params.controls.z > 0.0) { mask = clamp(distance / params.controls.z + 0.5, 0.0, 1.0); }
	return color * mask;
}
`,c=b.Internals.createEffect({type:"remotion/radial-wipe",label:"radialWipe()",documentationLink:"https://www.remotion.dev/docs/effects/radial-wipe",calculateKey:t=>`radial-wipe-${JSON.stringify(d(t))}`,implementations:{webgpu:b.Internals.createEffectImplementation({setup:t=>(0,h.DS)(t,"radial-wipe"),apply:({source:t,width:m,height:o,params:P,state:w,gpuDevice:v})=>{if(!v)throw new Error("A WebGPU device is required for the radial-wipe effect");const f=d(P);(0,h.UI)({source:t,width:m,height:o,state:w,device:v,shader:r,uniformData:new Float32Array([m,o,f.center[0],f.center[1],f.startAngle%360,f.progress,f.feather,e.indexOf(f.direction)])})},cleanup:h.Gl}),webgl2:b.Internals.createEffectImplementation({setup:t=>(0,_.zE)(t,E,"radial wipe",["uResolution","uCenter","uStartAngle","uProgress","uFeather","uDirection"]),apply:({source:t,width:m,height:o,params:P,state:w,flipSourceY:v})=>{const f=d(P),{gl:x,uniforms:A}=w;(0,_.yc)({state:w,source:t,width:m,height:o,flipSourceY:v}),x.uniform2f(A.uResolution,m,o),x.uniform2f(A.uCenter,f.center[0],f.center[1]),x.uniform1f(A.uStartAngle,f.startAngle%360),x.uniform1f(A.uProgress,f.progress),x.uniform1f(A.uFeather,f.feather),x.uniform1i(A.uDirection,e.indexOf(f.direction)),(0,_.CT)(w)},cleanup:_.ww})},schema:u,validateParams:t=>{if((0,T.db)(t,"Radial wipe"),(0,p.FC)(t.progress,"progress"),(0,p.FC)(t.startAngle,"startAngle"),(0,p.FC)(t.feather,"feather"),t.center!==void 0){if(!Array.isArray(t.center)||t.center.length!==2)throw new TypeError('"center" must be a tuple of two finite numbers');(0,T.c1)(t.center[0],"center[0]"),(0,T.c1)(t.center[1],"center[1]")}const m=d(t);if(t.direction!==void 0&&!e.includes(t.direction))throw new TypeError('"direction" must be "clockwise", "counterclockwise" or "both"');if((0,p.yk)(m.progress,"progress"),(0,p.yk)(m.center[0],"center[0]"),(0,p.yk)(m.center[1],"center[1]"),(0,p.XP)(m.feather,"feather"),m.feather>360)throw new TypeError('"feather" must be at most 360')}})}}]);
