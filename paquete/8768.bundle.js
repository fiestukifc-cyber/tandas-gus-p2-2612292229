"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8768],{4075(w,S,v){v.d(S,{b3:()=>h,c1:()=>x,db:()=>m,fX:()=>P,gu:()=>b});var m=(f,c)=>{if(f===null||typeof f!="object")throw new TypeError(`${c} effect requires a parameters object, but got ${JSON.stringify(f)}`)},x=(f,c)=>{if(typeof f!="number"||!Number.isFinite(f))throw new TypeError(`"${c}" must be a finite number, but got ${JSON.stringify(f)}`)},h=(f,c)=>{if(typeof f!="string"||f.length===0)throw new TypeError(`"${c}" must be a non-empty string, but got ${JSON.stringify(f)}`)},b=(f,c)=>{f!==void 0&&h(f,c)},P=(f,c)=>{if(f!==void 0&&typeof f!="boolean")throw new TypeError(`"${c}" must be a boolean, but got ${JSON.stringify(f)}`)}},9728(w,S,v){v.d(S,{DS:()=>P,Gl:()=>f,JR:()=>h,UI:()=>c,fH:()=>b});var m=new WeakMap,x=new WeakSet,h=({device:i,key:n,create:u})=>{if(x.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let d=m.get(i);if(!d){d=new Map,m.set(i,d);const _=d;i.lost.then(()=>{x.add(i),_.clear(),m.delete(i)})}if(d.has(n))return d.get(n);const g=u();return d.set(n,g),g},b=`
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
`,P=(i,n)=>{const u=i.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:u,label:n,resources:null}},f=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},c=({state:i,source:n,device:u,shader:d,uniformData:g},_=null)=>{const T=_?.sourceFilter??"linear",t=_?.auxiliaryTexture??null,l="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,E="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,e=Math.max(16,Math.ceil(g.byteLength/16)*16);if(i.resources&&(i.resources.device!==u||i.resources.shader!==d||i.resources.uniformBufferSize!==e||i.resources.sourceFilter!==T||(i.resources.auxiliary?.width??null)!==(t?.width??null)||(i.resources.auxiliary?.height??null)!==(t?.height??null)||(i.resources.auxiliary?.format??null)!==(t?.format??null))&&f(i),!i.resources){const r=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:u,format:r,alphaMode:"premultiplied"});const s=h({device:u,key:JSON.stringify(["single-pass",d,r,T,t?.format??null]),create:()=>{const A=u.createShaderModule({code:d,label:i.label}),R=u.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),G=u.createRenderPipeline({label:i.label,layout:u.createPipelineLayout({bindGroupLayouts:[R]}),vertex:{module:A,entryPoint:"vertex"},fragment:{module:A,entryPoint:"fragment",targets:[{format:r}]},primitive:{topology:"triangle-list"}}),L=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:T,minFilter:T});return{pipeline:G,sampler:L,bindGroupLayout:R}}}),y=u.createBuffer({size:e,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),U=t?{texture:u.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;i.resources={device:u,shader:d,uniformBufferSize:e,sourceFilter:T,auxiliary:U,pipeline:s.pipeline,uniforms:y,sampler:s.sampler,bindGroupLayout:s.bindGroupLayout,source:null}}const{resources:o}=i;if(o.source&&(o.source.width!==l||o.source.height!==E)&&(o.source.texture.destroy(),o.source=null),!o.source){const r=u.createTexture({size:[l,E],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),s=u.createBindGroup({layout:o.bindGroupLayout,entries:[...o.auxiliary?[{binding:3,resource:o.auxiliary.texture.createView()}]:[],{binding:0,resource:r.createView()},{binding:1,resource:o.sampler},{binding:2,resource:{buffer:o.uniforms}}]});o.source={texture:r,bindGroup:s,width:l,height:E}}t&&o.auxiliary&&o.auxiliary.uploadedData!==t.data&&(u.queue.writeTexture({texture:o.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),o.auxiliary.uploadedData=t.data),u.queue.copyExternalImageToTexture({source:n},{texture:o.source.texture,premultipliedAlpha:!0},[l,E]),u.queue.writeBuffer(o.uniforms,0,g);const p=u.createCommandEncoder(),a=p.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});a.setPipeline(o.pipeline),a.setBindGroup(0,o.source.bindGroup),a.draw(3),a.end(),u.queue.submit([p.finish()])}},8197(w,S,v){v.d(S,{$j:()=>h,FC:()=>n,HQ:()=>P,J:()=>c,Oj:()=>_,PQ:()=>x,XP:()=>d,Xb:()=>i,cz:()=>g,n7:()=>b,y0:()=>f,yk:()=>u,zp:()=>T});var m=v(4075),x=1,h=0,b=0,P={type:"number",min:0,max:1,step:.01,default:x,description:"Amount",hiddenFromList:!1},f={type:"number",min:0,step:.01,default:x,description:"Amount",hiddenFromList:!1},c={type:"number",min:-1,max:1,step:.01,default:h,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:b,description:"Degrees"},n=(t,l)=>{t!==void 0&&(0,m.c1)(t,l)},u=(t,l)=>{if(t<0)throw new TypeError(`"${l}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${l}" must be <= 1, but got ${JSON.stringify(t)}`)},d=(t,l)=>{if(t<0)throw new TypeError(`"${l}" must be >= 0, but got ${JSON.stringify(t)}`)},g=(t,l)=>{if(t<-1)throw new TypeError(`"${l}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${l}" must be <= 1, but got ${JSON.stringify(t)}`)},_=t=>Math.max(0,Math.min(255,t)),T=(t,l)=>{t.clearRect(0,0,1,1),t.fillStyle=l,t.fillRect(0,0,1,1);const{data:E}=t.getImageData(0,0,1,1);return[E[0],E[1],E[2],E[3]]}},8768(w,S,v){v.r(S),v.d(S,{tvSignalOff:()=>E});var m=v(9728),x=v(8197),h=v(4075),b=v(3947),{createEffect:P,createWebGL2ContextError:f}=b.Internals,c=1,i={amount:{type:"number",min:0,max:1,step:.01,default:c,description:"Amount",hiddenFromList:!1}},n=e=>({amount:e.amount??c}),u=e=>{(0,h.db)(e,"TV signal off"),(0,x.FC)(e.amount,"amount"),(0,x.yk)(e.amount??c,"amount")},d=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,g=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uAmount;
uniform vec2 uResolution;

vec3 topBar(float x) {
	if (x < 1.0 / 7.0) return vec3(0.74);
	if (x < 2.0 / 7.0) return vec3(1.0, 1.0, 0.0);
	if (x < 3.0 / 7.0) return vec3(0.0, 1.0, 1.0);
	if (x < 4.0 / 7.0) return vec3(0.0, 1.0, 0.0);
	if (x < 5.0 / 7.0) return vec3(1.0, 0.0, 1.0);
	if (x < 6.0 / 7.0) return vec3(1.0, 0.0, 0.0);
	return vec3(0.0, 0.0, 1.0);
}

vec3 middleBar(float x) {
	if (x < 1.0 / 7.0) return vec3(0.0, 0.0, 1.0);
	if (x < 2.0 / 7.0) return vec3(0.0);
	if (x < 3.0 / 7.0) return vec3(1.0, 0.0, 1.0);
	if (x < 4.0 / 7.0) return vec3(0.0);
	if (x < 5.0 / 7.0) return vec3(0.0, 1.0, 1.0);
	if (x < 6.0 / 7.0) return vec3(0.0);
	return vec3(0.74);
}

vec3 tvPattern(vec2 uv) {
	if (uv.y < 0.64) {
		return topBar(uv.x);
	}

	if (uv.y < 0.76) {
		return middleBar(uv.x);
	}

	if (uv.y < 0.88) {
		if (uv.x < 0.58) return vec3(1.0);
		float ramp = smoothstep(0.58, 1.0, uv.x);
		return vec3(1.0 - ramp);
	}

	if (uv.x < 0.58) {
		float stepValue = floor(uv.x * 12.0) / 11.0;
		return vec3(stepValue);
	}

	return vec3(0.0);
}

void main() {
	vec4 color = texture(uSource, vUv);
	vec3 sourceColor = color.a == 0.0 ? vec3(0.0) : color.rgb / color.a;
	// Exact pixel centers keep stepped bars stable at fractional boundaries.
	vec3 bars = tvPattern(gl_FragCoord.xy / uResolution);
	vec3 mixed = mix(sourceColor, bars, uAmount);

	fragColor = vec4(mixed * color.a, color.a);
}
`,_=(e,o,p)=>{const a=e.createShader(o);if(!a)throw new Error("Failed to create shader");if(e.shaderSource(a,p),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)){const r=e.getShaderInfoLog(a)??"Unknown shader compile error";throw e.deleteShader(a),new Error(r)}return a},T=(e,o,p)=>{const a=_(e,e.VERTEX_SHADER,o),r=_(e,e.FRAGMENT_SHADER,p),s=e.createProgram();if(!s)throw new Error("Failed to create program");if(e.attachShader(s,a),e.attachShader(s,r),e.linkProgram(s),e.deleteShader(a),e.deleteShader(r),!e.getProgramParameter(s,e.LINK_STATUS)){const y=e.getProgramInfoLog(s)??"Unknown program link error";throw e.deleteProgram(s),new Error(y)}return s},t=(e,o,p)=>{const a=T(e,o,p),r=e.createVertexArray(),s=e.createBuffer(),y=e.createTexture();if(!r||!s||!y)throw new Error("Failed to create WebGL resources");e.bindVertexArray(r),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW);const U=e.getAttribLocation(a,"aPos"),A=e.getAttribLocation(a,"aUv");return e.enableVertexAttribArray(U),e.vertexAttribPointer(U,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(A),e.vertexAttribPointer(A,2,e.FLOAT,!1,16,8),e.bindTexture(e.TEXTURE_2D,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{gl:e,program:a,vao:r,vbo:s,texture:y,uSource:e.getUniformLocation(a,"uSource"),uAmount:e.getUniformLocation(a,"uAmount"),uResolution:e.getUniformLocation(a,"uResolution")}},l=`
${m.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: vec4f;
fn topBar(x: f32) -> vec3f {
	if (x < 1.0 / 7.0) { return vec3f(0.74); }
	if (x < 2.0 / 7.0) { return vec3f(1.0, 1.0, 0.0); }
	if (x < 3.0 / 7.0) { return vec3f(0.0, 1.0, 1.0); }
	if (x < 4.0 / 7.0) { return vec3f(0.0, 1.0, 0.0); }
	if (x < 5.0 / 7.0) { return vec3f(1.0, 0.0, 1.0); }
	if (x < 6.0 / 7.0) { return vec3f(1.0, 0.0, 0.0); }
	return vec3f(0.0, 0.0, 1.0);
}

fn middleBar(x: f32) -> vec3f {
	if (x < 1.0 / 7.0) { return vec3f(0.0, 0.0, 1.0); }
	if (x < 2.0 / 7.0) { return vec3f(0.0); }
	if (x < 3.0 / 7.0) { return vec3f(1.0, 0.0, 1.0); }
	if (x < 4.0 / 7.0) { return vec3f(0.0); }
	if (x < 5.0 / 7.0) { return vec3f(0.0, 1.0, 1.0); }
	if (x < 6.0 / 7.0) { return vec3f(0.0); }
	return vec3f(0.74);
}

fn tvPattern(uv: vec2f) -> vec3f {
	if (uv.y < 0.64) {
		return topBar(uv.x);
	}

	if (uv.y < 0.76) {
		return middleBar(uv.x);
	}

	if (uv.y < 0.88) {
		if (uv.x < 0.58) { return vec3f(1.0); }
		let ramp = smoothstep(0.58, 1.0, uv.x);
		return vec3f(1.0 - ramp);
	}

	if (uv.x < 0.58) {
		let stepValue = floor(uv.x * 12.0) / 11.0;
		return vec3f(stepValue);
	}

	return vec3f(0.0);
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
 if (color.a == 0.0) {return vec4f(0);}
 let bars = tvPattern(vec2f(input.position.x, params.z - input.position.y) / params.yz);
 return vec4f(mix(color.rgb / color.a, bars, params.x) * color.a, color.a);
}
`,E=P({type:"dev.remotion.effects.tvSignalOff",label:"tvSignalOff()",documentationLink:"https://www.remotion.dev/docs/effects/tv-signal-off",calculateKey:e=>`tv-signal-off-${n(e).amount}`,implementations:{webgpu:b.Internals.createEffectImplementation({setup:e=>(0,m.DS)(e,"tv-signal-off"),apply:({source:e,width:o,height:p,params:a,state:r,gpuDevice:s})=>{if(!s)throw new Error("A WebGPU device is required for the TV signal off effect");(0,m.UI)({state:r,source:e,width:o,height:p,device:s,shader:l,uniformData:new Float32Array([n(a).amount,o,p,0])})},cleanup:m.Gl}),webgl2:b.Internals.createEffectImplementation({setup:e=>{const o=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!o)throw f("TV signal off effect");return o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t(o,d,g)},apply:({source:e,width:o,height:p,params:a,state:r,flipSourceY:s})=>{const y=n(a);r.gl.viewport(0,0,o,p),r.gl.bindFramebuffer(r.gl.FRAMEBUFFER,null),r.gl.activeTexture(r.gl.TEXTURE0),r.gl.bindTexture(r.gl.TEXTURE_2D,r.texture),r.gl.pixelStorei(r.gl.UNPACK_FLIP_Y_WEBGL,s),r.gl.texImage2D(r.gl.TEXTURE_2D,0,r.gl.RGBA,r.gl.RGBA,r.gl.UNSIGNED_BYTE,e),r.gl.useProgram(r.program),r.uSource&&r.gl.uniform1i(r.uSource,0),r.uAmount&&r.gl.uniform1f(r.uAmount,y.amount),r.gl.uniform2f(r.uResolution,o,p),r.gl.bindVertexArray(r.vao),r.gl.drawArrays(r.gl.TRIANGLE_STRIP,0,4)},cleanup:({gl:e,program:o,vao:p,vbo:a,texture:r})=>{e.deleteTexture(r),e.deleteBuffer(a),e.deleteProgram(o),e.deleteVertexArray(p)}})},schema:i,validateParams:u})}}]);
