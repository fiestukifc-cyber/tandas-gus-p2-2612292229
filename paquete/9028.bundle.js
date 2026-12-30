"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[9028],{4075(I,A,E){E.d(A,{b3:()=>c,c1:()=>b,db:()=>_,fX:()=>T,gu:()=>y});var _=(l,o)=>{if(l===null||typeof l!="object")throw new TypeError(`${o} effect requires a parameters object, but got ${JSON.stringify(l)}`)},b=(l,o)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${o}" must be a finite number, but got ${JSON.stringify(l)}`)},c=(l,o)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${o}" must be a non-empty string, but got ${JSON.stringify(l)}`)},y=(l,o)=>{l!==void 0&&c(l,o)},T=(l,o)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${o}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(I,A,E){E.d(A,{DS:()=>T,Gl:()=>l,JR:()=>c,UI:()=>o,fH:()=>y});var _=new WeakMap,b=new WeakSet,c=({device:t,key:i,create:a})=>{if(b.has(t))throw new Error("Cannot create WebGPU resources with a lost device");let e=_.get(t);if(!e){e=new Map,_.set(t,e);const p=e;t.lost.then(()=>{b.add(t),p.clear(),_.delete(t)})}if(e.has(i))return e.get(i);const u=a();return e.set(i,u),u},y=`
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
`,T=(t,i)=>{const a=t.getContext("webgpu");if(!a)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:a,label:i,resources:null}},l=t=>{t.resources?.source?.texture.destroy(),t.resources?.uniforms.destroy(),t.resources?.auxiliary?.texture.destroy(),t.resources=null,t.context.unconfigure()},o=({state:t,source:i,device:a,shader:e,uniformData:u},p=null)=>{const h=p?.sourceFilter??"linear",r=p?.auxiliaryTexture??null,f="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,m="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,U=Math.max(16,Math.ceil(u.byteLength/16)*16);if(t.resources&&(t.resources.device!==a||t.resources.shader!==e||t.resources.uniformBufferSize!==U||t.resources.sourceFilter!==h||(t.resources.auxiliary?.width??null)!==(r?.width??null)||(t.resources.auxiliary?.height??null)!==(r?.height??null)||(t.resources.auxiliary?.format??null)!==(r?.format??null))&&l(t),!t.resources){const v=navigator.gpu.getPreferredCanvasFormat();t.context.configure({device:a,format:v,alphaMode:"premultiplied"});const P=c({device:a,key:JSON.stringify(["single-pass",e,v,h,r?.format??null]),create:()=>{const g=a.createShaderModule({code:e,label:t.label}),x=a.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),R=a.createRenderPipeline({label:t.label,layout:a.createPipelineLayout({bindGroupLayouts:[x]}),vertex:{module:g,entryPoint:"vertex"},fragment:{module:g,entryPoint:"fragment",targets:[{format:v}]},primitive:{topology:"triangle-list"}}),D=a.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:h,minFilter:h});return{pipeline:R,sampler:D,bindGroupLayout:x}}}),S=a.createBuffer({size:U,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),w=r?{texture:a.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;t.resources={device:a,shader:e,uniformBufferSize:U,sourceFilter:h,auxiliary:w,pipeline:P.pipeline,uniforms:S,sampler:P.sampler,bindGroupLayout:P.bindGroupLayout,source:null}}const{resources:s}=t;if(s.source&&(s.source.width!==f||s.source.height!==m)&&(s.source.texture.destroy(),s.source=null),!s.source){const v=a.createTexture({size:[f,m],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),P=a.createBindGroup({layout:s.bindGroupLayout,entries:[...s.auxiliary?[{binding:3,resource:s.auxiliary.texture.createView()}]:[],{binding:0,resource:v.createView()},{binding:1,resource:s.sampler},{binding:2,resource:{buffer:s.uniforms}}]});s.source={texture:v,bindGroup:P,width:f,height:m}}r&&s.auxiliary&&s.auxiliary.uploadedData!==r.data&&(a.queue.writeTexture({texture:s.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),s.auxiliary.uploadedData=r.data),a.queue.copyExternalImageToTexture({source:i},{texture:s.source.texture,premultipliedAlpha:!0},[f,m]),a.queue.writeBuffer(s.uniforms,0,u);const n=a.createCommandEncoder(),d=n.beginRenderPass({colorAttachments:[{view:t.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});d.setPipeline(s.pipeline),d.setBindGroup(0,s.source.bindGroup),d.draw(3),d.end(),a.queue.submit([n.finish()])}},6359(I,A,E){E.d(A,{CT:()=>T,ww:()=>l,yc:()=>y,zE:()=>c});var _=E(3947),b=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,c=(o,t,i,a)=>{const e=o.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw _.Internals.createWebGL2ContextError(`${i} effect`);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const u=[],p=e.createProgram(),h=e.createVertexArray(),r=e.createBuffer(),f=e.createTexture();try{if(!p||!h||!r||!f)throw new Error(`Could not allocate ${i} WebGL resources`);for(const[m,U]of[[e.VERTEX_SHADER,b],[e.FRAGMENT_SHADER,t]]){const s=e.createShader(m);if(!s)throw new Error(`Could not create ${i} shader`);if(u.push(s),e.shaderSource(s,U),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS))throw new Error(`${i} shader compile failed: ${e.getShaderInfoLog(s)}`);e.attachShader(p,s)}if(e.linkProgram(p),!e.getProgramParameter(p,e.LINK_STATUS))throw new Error(`${i} program link failed: ${e.getProgramInfoLog(p)}`);return e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,16,8),e.bindVertexArray(null),e.bindTexture(e.TEXTURE_2D,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:p,vao:h,vbo:r,texture:f,uniforms:Object.fromEntries(["uSource",...a].map(m=>[m,e.getUniformLocation(p,m)]))}}catch(m){throw e.deleteTexture(f),e.deleteBuffer(r),e.deleteVertexArray(h),e.deleteProgram(p),m}finally{for(const m of u)e.deleteShader(m)}},y=({state:o,source:t,width:i,height:a,flipSourceY:e})=>{const{gl:u,program:p,texture:h,vao:r,uniforms:f}=o;u.viewport(0,0,i,a),u.bindFramebuffer(u.FRAMEBUFFER,null),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,h),u.pixelStorei(u.UNPACK_FLIP_Y_WEBGL,e),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,t),u.useProgram(p),u.uniform1i(f.uSource,0),u.bindVertexArray(r)},T=({gl:o})=>{o.drawArrays(o.TRIANGLE_STRIP,0,4),o.bindVertexArray(null),o.bindTexture(o.TEXTURE_2D,null),o.useProgram(null)},l=({gl:o,program:t,vao:i,vbo:a,texture:e})=>{o.deleteTexture(e),o.deleteBuffer(a),o.deleteProgram(t),o.deleteVertexArray(i)}},8197(I,A,E){E.d(A,{$j:()=>c,FC:()=>i,HQ:()=>T,J:()=>o,Oj:()=>p,PQ:()=>b,XP:()=>e,Xb:()=>t,cz:()=>u,n7:()=>y,y0:()=>l,yk:()=>a,zp:()=>h});var _=E(4075),b=1,c=0,y=0,T={type:"number",min:0,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:b,description:"Amount",hiddenFromList:!1},o={type:"number",min:-1,max:1,step:.01,default:c,description:"Amount",hiddenFromList:!1},t={type:"rotation-degrees",step:1,default:y,description:"Degrees"},i=(r,f)=>{r!==void 0&&(0,_.c1)(r,f)},a=(r,f)=>{if(r<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(r)}`)},e=(r,f)=>{if(r<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(r)}`)},u=(r,f)=>{if(r<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(r)}`)},p=r=>Math.max(0,Math.min(255,r)),h=(r,f)=>{r.clearRect(0,0,1,1),r.fillStyle=f,r.fillRect(0,0,1,1);const{data:m}=r.getImageData(0,0,1,1);return[m[0],m[1],m[2],m[3]]}},6647(I,A,E){E.r(A),E.d(A,{irisWipe:()=>s,irisWipeSchema:()=>h});var _=E(6359),b=E(9728),c=E(8197),y=E(4075),T=E(3947),{createEffect:l}=T.Internals,o=[.5,.5],t=6,i=0,a=!1,e=0,u=0,p=0,h={center:{type:"uv-coordinate",min:0,max:1,step:.01,default:o,description:"Center"},points:{type:"number",min:3,max:64,step:1,integer:!0,default:t,description:"Points",hiddenFromList:!1},outerRadius:{type:"number",min:0,max:2e3,step:1,default:i,description:"Outer radius",hiddenFromList:!1},useInnerRadius:{type:"boolean",default:a,description:"Use inner radius"},innerRadius:{type:"number",min:0,max:2e3,step:1,default:e,description:"Inner radius",hiddenFromList:!1},rotation:{type:"rotation-degrees",step:1,default:u,description:"Rotation"},feather:{type:"number",min:0,max:500,step:1,default:p,description:"Feather",hiddenFromList:!1}},r=n=>({center:n.center??o,points:n.points??t,outerRadius:n.outerRadius??i,useInnerRadius:n.useInnerRadius??a,innerRadius:n.innerRadius??e,rotation:n.rotation??u,feather:n.feather??p}),f=n=>{if((0,y.db)(n,"Iris wipe"),(0,c.FC)(n.points,"points"),(0,c.FC)(n.outerRadius,"outerRadius"),(0,y.fX)(n.useInnerRadius,"useInnerRadius"),(0,c.FC)(n.innerRadius,"innerRadius"),(0,c.FC)(n.rotation,"rotation"),(0,c.FC)(n.feather,"feather"),n.center!==void 0){if(!Array.isArray(n.center)||n.center.length!==2)throw new TypeError('"center" must be a [number, number] tuple');(0,y.c1)(n.center[0],"center[0]"),(0,y.c1)(n.center[1],"center[1]"),(0,c.yk)(n.center[0],"center[0]"),(0,c.yk)(n.center[1],"center[1]")}const d=r(n);if(!Number.isInteger(d.points)||d.points<3||d.points>64)throw new TypeError(`"points" must be an integer between 3 and 64, but got ${JSON.stringify(d.points)}`);(0,c.XP)(d.outerRadius,"outerRadius"),(0,c.XP)(d.innerRadius,"innerRadius"),(0,c.XP)(d.feather,"feather")},m=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform vec2 uCenter;
uniform int uPoints;
uniform float uOuterRadius;
uniform bool uUseInnerRadius;
uniform float uInnerRadius;
uniform float uRotation;
uniform float uFeather;

const float TAU = 6.283185307179586;

float cross2d(vec2 a, vec2 b) {
	return a.x * b.y - a.y * b.x;
}

void main() {
	vec4 source = texture(uSource, vUv);
	if (uOuterRadius <= 0.0) {
		fragColor = source;
		return;
	}

	vec2 position = (vec2(vUv.x, 1.0 - vUv.y) - uCenter) * uResolution;
	float radius = length(position);
	float innerRadius = uUseInnerRadius ? uInnerRadius : uOuterRadius;
	float boundary = min(uOuterRadius, innerRadius);
	if (radius > 0.000001) {
		float vertexCount = float(uPoints) * (uUseInnerRadius ? 2.0 : 1.0);
		float angleStep = TAU / vertexCount;
		float angle = mod(atan(position.x, -position.y) - uRotation, TAU);
		float index = min(floor(angle / angleStep), vertexCount - 1.0);
		float firstRadius = uUseInnerRadius && mod(index, 2.0) == 1.0
			? innerRadius : uOuterRadius;
		float secondRadius = uUseInnerRadius && mod(index + 1.0, 2.0) == 1.0
			? innerRadius : uOuterRadius;
		float firstAngle = uRotation + index * angleStep;
		float secondAngle = firstAngle + angleStep;
		vec2 first = firstRadius * vec2(sin(firstAngle), -cos(firstAngle));
		vec2 second = secondRadius * vec2(sin(secondAngle), -cos(secondAngle));
		vec2 edge = second - first;
		float denominator = cross2d(position / radius, edge);
		boundary = abs(denominator) < 0.000001
			? uOuterRadius : cross2d(first, edge) / denominator;
	}

	float mask = uFeather > 0.0
		? clamp((radius - boundary) / uFeather + 0.5, 0.0, 1.0)
		: step(boundary, radius);
	fragColor = source * mask;
}
`,U=`
${b.fH}
// Polygon and star geometry adapted from EffectCraft; see THIRD_PARTY_LICENSES.md.
struct Params { resolutionCenter: vec4f, radii: vec4f, controls: vec4f, }
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
fn cross2d(a: vec2f, b: vec2f) -> f32 { return a.x * b.y - a.y * b.x; }
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
	let outerRadius = params.radii.y;
	if (outerRadius <= 0.0) { return color; }
	let position = (input.uv - params.resolutionCenter.zw) * params.resolutionCenter.xy;
	let radius = length(position);
	let useInnerRadius = params.radii.z != 0.0;
	let innerRadius = select(outerRadius, params.radii.w, useInnerRadius);
	var boundary = min(outerRadius, innerRadius);
	if (radius > 0.000001) {
		let vertexCount = params.radii.x * select(1.0, 2.0, useInnerRadius);
		let angleStep = 6.283185307179586 / vertexCount;
		// Avoid the implementation-dependent atan2 result at a signed-zero X argument.
		var polarAngle = atan2(position.x, -position.y);
		if (position.y == 0.0) { polarAngle = select(-1.5707963267948966, 1.5707963267948966, position.x >= 0.0); }
		let rawAngle = polarAngle - params.controls.x;
		let angle = rawAngle - 6.283185307179586 * floor(rawAngle / 6.283185307179586);
		let index = min(floor(angle / angleStep), vertexCount - 1.0);
		let firstRadius = select(outerRadius, innerRadius, useInnerRadius && index % 2.0 == 1.0);
		let secondRadius = select(outerRadius, innerRadius, useInnerRadius && (index + 1.0) % 2.0 == 1.0);
		let firstAngle = params.controls.x + index * angleStep;
		let secondAngle = firstAngle + angleStep;
		let first = firstRadius * vec2f(sin(firstAngle), -cos(firstAngle));
		let second = secondRadius * vec2f(sin(secondAngle), -cos(secondAngle));
		let edge = second - first;
		let denominator = cross2d(position / radius, edge);
		boundary = outerRadius;
		if (abs(denominator) >= 0.000001) { boundary = cross2d(first, edge) / denominator; }
	}
	var mask = step(boundary, radius);
	if (params.controls.y > 0.0) { mask = clamp((radius - boundary) / params.controls.y + 0.5, 0.0, 1.0); }
	return color * mask;
}
`,s=l({type:"remotion/iris-wipe",label:"irisWipe()",documentationLink:"https://www.remotion.dev/docs/effects/iris-wipe",calculateKey:n=>{const d=r(n);return`iris-wipe-${d.center.join(":")}-${d.points}-${d.outerRadius}-${d.useInnerRadius}-${d.innerRadius}-${d.rotation}-${d.feather}`},implementations:{webgpu:T.Internals.createEffectImplementation({setup:n=>(0,b.DS)(n,"iris-wipe"),apply:({source:n,width:d,height:v,params:P,state:S,gpuDevice:w})=>{if(!w)throw new Error("A WebGPU device is required for the iris-wipe effect");const g=r(P);(0,b.UI)({source:n,width:d,height:v,state:S,device:w,shader:U,uniformData:new Float32Array([d,v,g.center[0],g.center[1],g.points,g.outerRadius,g.useInnerRadius?1:0,g.innerRadius,g.rotation%360*Math.PI/180,g.feather,0,0])})},cleanup:b.Gl}),webgl2:T.Internals.createEffectImplementation({setup:n=>(0,_.zE)(n,m,"iris wipe",["uResolution","uCenter","uPoints","uOuterRadius","uUseInnerRadius","uInnerRadius","uRotation","uFeather"]),apply:({source:n,width:d,height:v,params:P,state:S,flipSourceY:w})=>{const g=r(P),{gl:x,uniforms:R}=S;(0,_.yc)({state:S,source:n,width:d,height:v,flipSourceY:w}),R.uResolution&&x.uniform2f(R.uResolution,d,v),R.uCenter&&x.uniform2f(R.uCenter,g.center[0],g.center[1]),R.uPoints&&x.uniform1i(R.uPoints,g.points),R.uOuterRadius&&x.uniform1f(R.uOuterRadius,g.outerRadius),R.uUseInnerRadius&&x.uniform1i(R.uUseInnerRadius,g.useInnerRadius?1:0),R.uInnerRadius&&x.uniform1f(R.uInnerRadius,g.innerRadius),R.uRotation&&x.uniform1f(R.uRotation,g.rotation%360*Math.PI/180),R.uFeather&&x.uniform1f(R.uFeather,g.feather),(0,_.CT)(S)},cleanup:_.ww})},schema:h,validateParams:f})}}]);
