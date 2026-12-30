"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[6418],{6418(M,S,x){x.r(S),x.d(S,{evolve:()=>B,evolveSchema:()=>c});var E=x(9728),h=x(8197),T=x(4075),P=x(3947),{createEffect:A,createWebGL2ContextError:s}=P.Internals,g=["left","right","top","bottom","angle"],o=["relative","pixels"],a={left:[1,0],right:[-1,0],top:[0,1],bottom:[0,-1]},n=.5,m=.1,_="left",U=90,y="relative",t=0,c={progress:{type:"number",min:0,max:1,step:.01,default:n,description:"Progress",hiddenFromList:!1},direction:{type:"enum",variants:{left:{},right:{},top:{},bottom:{},angle:{angle:{type:"rotation-degrees",step:1,default:U,description:"Angle"}}},default:_,description:"Direction"},featherUnit:{type:"enum",variants:{relative:{feather:{type:"number",min:0,max:1,step:.01,default:m,description:"Feather",hiddenFromList:!1}},pixels:{featherPixels:{type:"number",min:0,max:500,step:1,default:t,description:"Feather in pixels",hiddenFromList:!1}}},default:y,description:"Feather unit"}},b=e=>e.length===2?`"${e[0]}" or "${e[1]}"`:`${e.slice(0,-1).map(r=>`"${r}"`).join(", ")} or "${e[e.length-1]}"`,L=(e,r,d)=>{if(e!==void 0&&!d.includes(e))throw new TypeError(`"${r}" must be ${b(d)}, but got ${JSON.stringify(e)}`)},u=e=>({progress:e.progress??n,direction:e.direction??_,feather:e.feather??m,angle:e.angle??U,featherUnit:e.featherUnit??y,featherPixels:e.featherPixels??t}),O=e=>{(0,T.db)(e,"Evolve"),(0,h.FC)(e.progress,"progress"),(0,h.FC)(e.feather,"feather"),(0,h.FC)(e.angle,"angle"),(0,h.FC)(e.featherPixels,"featherPixels"),L(e.featherUnit,"featherUnit",o),L(e.direction,"direction",g);const r=u(e);(0,h.yk)(r.progress,"progress"),(0,h.yk)(r.feather,"feather"),(0,h.XP)(r.featherPixels,"featherPixels")},G=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,w=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uProgress;
uniform float uFeather;
uniform int uDirection;
uniform vec2 uResolution;
uniform vec2 uTravelDirection;
uniform bool uUsePixelFeather;
uniform float uFeatherPixels;

float getT(vec2 uv) {
	// 0: left, 1: right, 2: top, 3: bottom
	if (uDirection == 0) {
		return uv.x;
	}

	if (uDirection == 1) {
		return 1.0 - uv.x;
	}

	if (uDirection == 2) {
		// vUv.y is bottom-to-top; top reveal starts at y=1
		return 1.0 - uv.y;
	}

	return uv.y;
}

float maskValue(float t, float progress, float feather) {
	float p = clamp(progress, 0.0, 1.0);
	float f = max(feather, 0.0);

	if (p <= 0.000001) {
		return 0.0;
	}

	if (p >= 0.999999) {
		return 1.0;
	}

	if (f <= 0.0001) {
		return step(t, p);
	}

	return 1.0 - smoothstep(p, min(p + f, 1.0), t);
}

void main() {
	vec4 source = texture(uSource, vUv);
	float t = getT(vUv);
	float mask;
	if (uDirection == 4 || uUsePixelFeather) {
		vec2 extent = uResolution * uTravelDirection;
		float low = min(0.0, extent.x) + min(0.0, extent.y);
		float high = max(0.0, extent.x) + max(0.0, extent.y);
		vec2 position = vec2(vUv.x, 1.0 - vUv.y) * uResolution;
		float projection = dot(position, uTravelDirection);
		if (uUsePixelFeather) {
			// Adapted from EffectCraft's linear_wipe(), under the MIT license:
			// https://github.com/storytold/effectcraft/blob/eb5108786b90bf994a6abe4e6c0b2614c6aeaa29/crates/effects/src/misc.rs
			// See ../THIRD_PARTY_LICENSES.md. Increasing progress reveals the source.
			float edge = mix(low - uFeatherPixels, high + uFeatherPixels, uProgress);
			mask = uFeatherPixels > 0.0
				? clamp((edge - projection) / uFeatherPixels + 0.5, 0.0, 1.0)
				: step(projection, edge);
			if (uProgress <= 0.0) mask = 0.0;
			if (uProgress >= 1.0) mask = 1.0;
		} else {
			t = (projection - low) / (high - low);
			mask = maskValue(t, uProgress, uFeather);
		}
	} else {
		mask = maskValue(t, uProgress, uFeather);
	}
	fragColor = vec4(source.rgb * mask, source.a * mask);
}
`,F=(e,r,d)=>{const l=e.createShader(r);if(!l)throw new Error("Failed to create WebGL shader");if(e.shaderSource(l,d),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)){const f=e.getShaderInfoLog(l);throw e.deleteShader(l),new Error(`Evolve shader compile failed: ${f??"(no log)"}`)}return l},k=(e,r,d)=>{const l=e.createProgram();if(!l)throw new Error("Failed to create WebGL program");if(e.attachShader(l,r),e.attachShader(l,d),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){const f=e.getProgramInfoLog(l);throw e.deleteProgram(l),new Error(`Evolve program link failed: ${f??"(no log)"}`)}return l},V=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},N=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw s("evolve effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const d=F(r,r.VERTEX_SHADER,G),l=F(r,r.FRAGMENT_SHADER,w),f=k(r,d,l);r.deleteShader(d),r.deleteShader(l);const R=r.createVertexArray();if(!R)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(R);const p=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),i=r.createBuffer();if(!i)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,i),r.bufferData(r.ARRAY_BUFFER,p,r.STATIC_DRAW);const D=r.getAttribLocation(f,"aPos"),C=r.getAttribLocation(f,"aUv");r.enableVertexAttribArray(D),r.vertexAttribPointer(D,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(C),r.vertexAttribPointer(C,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const v=V(r);return{gl:r,program:f,vao:R,vbo:i,textureSource:v,uniforms:{uSource:r.getUniformLocation(f,"uSource"),uProgress:r.getUniformLocation(f,"uProgress"),uDirection:r.getUniformLocation(f,"uDirection"),uFeather:r.getUniformLocation(f,"uFeather"),uResolution:r.getUniformLocation(f,"uResolution"),uTravelDirection:r.getUniformLocation(f,"uTravelDirection"),uUsePixelFeather:r.getUniformLocation(f,"uUsePixelFeather"),uFeatherPixels:r.getUniformLocation(f,"uFeatherPixels")}}},I=e=>{switch(e){case"left":return 0;case"right":return 1;case"top":return 2;case"bottom":return 3;case"angle":return 4;default:return e}},$=`
${E.fH}
struct Params { resolutionTravel: vec4f, controls: vec4f, featherPixels: vec4f, }
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
fn maskValue(t: f32, progress: f32, feather: f32) -> f32 {
	let p = clamp(progress, 0.0, 1.0);
	let f = max(feather, 0.0);
	if (p <= 0.000001) { return 0.0; }
	if (p >= 0.999999) { return 1.0; }
	if (f <= 0.0001) { return step(t, p); }
	return 1.0 - smoothstep(p, min(p + f, 1.0), t);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
	let progress = params.controls.x;
	let direction = params.controls.z;
	let usePixelFeather = params.controls.w != 0.0;
	var t = input.uv.x;
	if (direction == 1.0) { t = 1.0 - input.uv.x; }
	if (direction == 2.0) { t = input.uv.y; }
	if (direction == 3.0) { t = 1.0 - input.uv.y; }
	var mask: f32;
	if (direction == 4.0 || usePixelFeather) {
		let extent = params.resolutionTravel.xy * params.resolutionTravel.zw;
		let low = min(0.0, extent.x) + min(0.0, extent.y);
		let high = max(0.0, extent.x) + max(0.0, extent.y);
		let position = input.uv * params.resolutionTravel.xy;
		let projection = dot(position, params.resolutionTravel.zw);
		if (usePixelFeather) {
			let feather = params.featherPixels.x;
			let edge = mix(low - feather, high + feather, progress);
			mask = step(projection, edge);
			if (feather > 0.0) { mask = clamp((edge - projection) / feather + 0.5, 0.0, 1.0); }
			if (progress <= 0.0) { mask = 0.0; }
			if (progress >= 1.0) { mask = 1.0; }
		} else {
			t = (projection - low) / (high - low);
			mask = maskValue(t, progress, params.controls.y);
		}
	} else { mask = maskValue(t, progress, params.controls.y); }
	return color * mask;
}
`,B=A({type:"dev.remotion.effects.evolve",label:"evolve()",documentationLink:"https://www.remotion.dev/docs/effects/evolve",calculateKey:e=>{const r=u(e);return`evolve-${r.progress}-${r.direction}-${r.feather}-${r.angle}-${r.featherUnit}-${r.featherPixels}`},implementations:{webgpu:P.Internals.createEffectImplementation({setup:e=>(0,E.DS)(e,"evolve"),apply:({source:e,width:r,height:d,params:l,state:f,gpuDevice:R})=>{if(!R)throw new Error("A WebGPU device is required for the evolve effect");const p=u(l),i=p.angle%360*Math.PI/180,D=p.direction==="angle"?[Math.sin(i),-Math.cos(i)]:a[p.direction];(0,E.UI)({source:e,width:r,height:d,state:f,device:R,shader:$,uniformData:new Float32Array([r,d,D[0],D[1],p.progress,p.feather,I(p.direction),p.featherUnit==="pixels"?1:0,p.featherPixels,0,0,0])})},cleanup:E.Gl}),webgl2:P.Internals.createEffectImplementation({setup:e=>N(e),apply:({source:e,width:r,height:d,params:l,state:f,flipSourceY:R})=>{const p=u(l),{gl:i,program:D,textureSource:C,uniforms:v,vao:H}=f;i.viewport(0,0,r,d),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,C),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e),i.useProgram(D),v.uSource&&i.uniform1i(v.uSource,0),v.uProgress&&i.uniform1f(v.uProgress,p.progress),v.uFeather&&i.uniform1f(v.uFeather,p.feather),v.uDirection&&i.uniform1i(v.uDirection,I(p.direction)),i.uniform2f(v.uResolution,r,d);const W=p.angle%360*Math.PI/180,X=p.direction==="angle"?[Math.sin(W),-Math.cos(W)]:a[p.direction];i.uniform2f(v.uTravelDirection,X[0],X[1]),i.uniform1i(v.uUsePixelFeather,p.featherUnit==="pixels"?1:0),i.uniform1f(v.uFeatherPixels,p.featherPixels),i.bindVertexArray(H),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:e,program:r,vao:d,vbo:l,textureSource:f})=>{e.deleteTexture(f),e.deleteBuffer(l),e.deleteProgram(r),e.deleteVertexArray(d)}})},schema:c,validateParams:O})},4075(M,S,x){x.d(S,{b3:()=>T,c1:()=>h,db:()=>E,fX:()=>A,gu:()=>P});var E=(s,g)=>{if(s===null||typeof s!="object")throw new TypeError(`${g} effect requires a parameters object, but got ${JSON.stringify(s)}`)},h=(s,g)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${g}" must be a finite number, but got ${JSON.stringify(s)}`)},T=(s,g)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${g}" must be a non-empty string, but got ${JSON.stringify(s)}`)},P=(s,g)=>{s!==void 0&&T(s,g)},A=(s,g)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${g}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(M,S,x){x.d(S,{DS:()=>A,Gl:()=>s,JR:()=>T,UI:()=>g,fH:()=>P});var E=new WeakMap,h=new WeakSet,T=({device:o,key:a,create:n})=>{if(h.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let m=E.get(o);if(!m){m=new Map,E.set(o,m);const U=m;o.lost.then(()=>{h.add(o),U.clear(),E.delete(o)})}if(m.has(a))return m.get(a);const _=n();return m.set(a,_),_},P=`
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
`,A=(o,a)=>{const n=o.getContext("webgpu");if(!n)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:n,label:a,resources:null}},s=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},g=({state:o,source:a,device:n,shader:m,uniformData:_},U=null)=>{const y=U?.sourceFilter??"linear",t=U?.auxiliaryTexture??null,c="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,b="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value,L=Math.max(16,Math.ceil(_.byteLength/16)*16);if(o.resources&&(o.resources.device!==n||o.resources.shader!==m||o.resources.uniformBufferSize!==L||o.resources.sourceFilter!==y||(o.resources.auxiliary?.width??null)!==(t?.width??null)||(o.resources.auxiliary?.height??null)!==(t?.height??null)||(o.resources.auxiliary?.format??null)!==(t?.format??null))&&s(o),!o.resources){const w=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:n,format:w,alphaMode:"premultiplied"});const F=T({device:n,key:JSON.stringify(["single-pass",m,w,y,t?.format??null]),create:()=>{const N=n.createShaderModule({code:m,label:o.label}),I=n.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),$=n.createRenderPipeline({label:o.label,layout:n.createPipelineLayout({bindGroupLayouts:[I]}),vertex:{module:N,entryPoint:"vertex"},fragment:{module:N,entryPoint:"fragment",targets:[{format:w}]},primitive:{topology:"triangle-list"}}),B=n.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:$,sampler:B,bindGroupLayout:I}}}),k=n.createBuffer({size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),V=t?{texture:n.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;o.resources={device:n,shader:m,uniformBufferSize:L,sourceFilter:y,auxiliary:V,pipeline:F.pipeline,uniforms:k,sampler:F.sampler,bindGroupLayout:F.bindGroupLayout,source:null}}const{resources:u}=o;if(u.source&&(u.source.width!==c||u.source.height!==b)&&(u.source.texture.destroy(),u.source=null),!u.source){const w=n.createTexture({size:[c,b],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),F=n.createBindGroup({layout:u.bindGroupLayout,entries:[...u.auxiliary?[{binding:3,resource:u.auxiliary.texture.createView()}]:[],{binding:0,resource:w.createView()},{binding:1,resource:u.sampler},{binding:2,resource:{buffer:u.uniforms}}]});u.source={texture:w,bindGroup:F,width:c,height:b}}t&&u.auxiliary&&u.auxiliary.uploadedData!==t.data&&(n.queue.writeTexture({texture:u.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),u.auxiliary.uploadedData=t.data),n.queue.copyExternalImageToTexture({source:a},{texture:u.source.texture,premultipliedAlpha:!0},[c,b]),n.queue.writeBuffer(u.uniforms,0,_);const O=n.createCommandEncoder(),G=O.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});G.setPipeline(u.pipeline),G.setBindGroup(0,u.source.bindGroup),G.draw(3),G.end(),n.queue.submit([O.finish()])}},8197(M,S,x){x.d(S,{$j:()=>T,FC:()=>a,HQ:()=>A,J:()=>g,Oj:()=>U,PQ:()=>h,XP:()=>m,Xb:()=>o,cz:()=>_,n7:()=>P,y0:()=>s,yk:()=>n,zp:()=>y});var E=x(4075),h=1,T=0,P=0,A={type:"number",min:0,max:1,step:.01,default:h,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:h,description:"Amount",hiddenFromList:!1},g={type:"number",min:-1,max:1,step:.01,default:T,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:P,description:"Degrees"},a=(t,c)=>{t!==void 0&&(0,E.c1)(t,c)},n=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},m=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`)},_=(t,c)=>{if(t<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},U=t=>Math.max(0,Math.min(255,t)),y=(t,c)=>{t.clearRect(0,0,1,1),t.fillStyle=c,t.fillRect(0,0,1,1);const{data:b}=t.getImageData(0,0,1,1);return[b[0],b[1],b[2],b[3]]}}}]);
