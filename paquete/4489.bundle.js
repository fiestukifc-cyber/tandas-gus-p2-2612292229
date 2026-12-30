"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[4489],{4075(T,E,p){p.d(E,{b3:()=>v,c1:()=>m,db:()=>g,fX:()=>b,gu:()=>_});var g=(s,i)=>{if(s===null||typeof s!="object")throw new TypeError(`${i} effect requires a parameters object, but got ${JSON.stringify(s)}`)},m=(s,i)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${i}" must be a finite number, but got ${JSON.stringify(s)}`)},v=(s,i)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${i}" must be a non-empty string, but got ${JSON.stringify(s)}`)},_=(s,i)=>{s!==void 0&&v(s,i)},b=(s,i)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${i}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(T,E,p){p.d(E,{DS:()=>b,Gl:()=>s,JR:()=>v,UI:()=>i,fH:()=>_});var g=new WeakMap,m=new WeakSet,v=({device:a,key:t,create:n})=>{if(m.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let e=g.get(a);if(!e){e=new Map,g.set(a,e);const u=e;a.lost.then(()=>{m.add(a),u.clear(),g.delete(a)})}if(e.has(t))return e.get(t);const o=n();return e.set(t,o),o},_=`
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
`,b=(a,t)=>{const n=a.getContext("webgpu");if(!n)throw new Error(`WebGPU is not available for the ${t} effect`);return{context:n,label:t,resources:null}},s=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},i=({state:a,source:t,device:n,shader:e,uniformData:o},u=null)=>{const d=u?.sourceFilter??"linear",r=u?.auxiliaryTexture??null,l="displayWidth"in t?t.displayWidth:"videoWidth"in t?t.videoWidth:"naturalWidth"in t?t.naturalWidth:typeof t.width=="number"?t.width:t.width.baseVal.value,c="displayHeight"in t?t.displayHeight:"videoHeight"in t?t.videoHeight:"naturalHeight"in t?t.naturalHeight:typeof t.height=="number"?t.height:t.height.baseVal.value,h=Math.max(16,Math.ceil(o.byteLength/16)*16);if(a.resources&&(a.resources.device!==n||a.resources.shader!==e||a.resources.uniformBufferSize!==h||a.resources.sourceFilter!==d||(a.resources.auxiliary?.width??null)!==(r?.width??null)||(a.resources.auxiliary?.height??null)!==(r?.height??null)||(a.resources.auxiliary?.format??null)!==(r?.format??null))&&s(a),!a.resources){const y=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:n,format:y,alphaMode:"premultiplied"});const x=v({device:n,key:JSON.stringify(["single-pass",e,y,d,r?.format??null]),create:()=>{const R=n.createShaderModule({code:e,label:a.label}),A=n.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),D=n.createRenderPipeline({label:a.label,layout:n.createPipelineLayout({bindGroupLayouts:[A]}),vertex:{module:R,entryPoint:"vertex"},fragment:{module:R,entryPoint:"fragment",targets:[{format:y}]},primitive:{topology:"triangle-list"}}),G=n.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:d,minFilter:d});return{pipeline:D,sampler:G,bindGroupLayout:A}}}),S=n.createBuffer({size:h,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),U=r?{texture:n.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;a.resources={device:n,shader:e,uniformBufferSize:h,sourceFilter:d,auxiliary:U,pipeline:x.pipeline,uniforms:S,sampler:x.sampler,bindGroupLayout:x.bindGroupLayout,source:null}}const{resources:f}=a;if(f.source&&(f.source.width!==l||f.source.height!==c)&&(f.source.texture.destroy(),f.source=null),!f.source){const y=n.createTexture({size:[l,c],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),x=n.createBindGroup({layout:f.bindGroupLayout,entries:[...f.auxiliary?[{binding:3,resource:f.auxiliary.texture.createView()}]:[],{binding:0,resource:y.createView()},{binding:1,resource:f.sampler},{binding:2,resource:{buffer:f.uniforms}}]});f.source={texture:y,bindGroup:x,width:l,height:c}}r&&f.auxiliary&&f.auxiliary.uploadedData!==r.data&&(n.queue.writeTexture({texture:f.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),f.auxiliary.uploadedData=r.data),n.queue.copyExternalImageToTexture({source:t},{texture:f.source.texture,premultipliedAlpha:!0},[l,c]),n.queue.writeBuffer(f.uniforms,0,o);const w=n.createCommandEncoder(),P=w.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});P.setPipeline(f.pipeline),P.setBindGroup(0,f.source.bindGroup),P.draw(3),P.end(),n.queue.submit([w.finish()])}},6359(T,E,p){p.d(E,{CT:()=>b,ww:()=>s,yc:()=>_,zE:()=>v});var g=p(3947),m=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,v=(i,a,t,n)=>{const e=i.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw g.Internals.createWebGL2ContextError(`${t} effect`);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const o=[],u=e.createProgram(),d=e.createVertexArray(),r=e.createBuffer(),l=e.createTexture();try{if(!u||!d||!r||!l)throw new Error(`Could not allocate ${t} WebGL resources`);for(const[c,h]of[[e.VERTEX_SHADER,m],[e.FRAGMENT_SHADER,a]]){const f=e.createShader(c);if(!f)throw new Error(`Could not create ${t} shader`);if(o.push(f),e.shaderSource(f,h),e.compileShader(f),!e.getShaderParameter(f,e.COMPILE_STATUS))throw new Error(`${t} shader compile failed: ${e.getShaderInfoLog(f)}`);e.attachShader(u,f)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS))throw new Error(`${t} program link failed: ${e.getProgramInfoLog(u)}`);return e.bindVertexArray(d),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,16,8),e.bindVertexArray(null),e.bindTexture(e.TEXTURE_2D,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:u,vao:d,vbo:r,texture:l,uniforms:Object.fromEntries(["uSource",...n].map(c=>[c,e.getUniformLocation(u,c)]))}}catch(c){throw e.deleteTexture(l),e.deleteBuffer(r),e.deleteVertexArray(d),e.deleteProgram(u),c}finally{for(const c of o)e.deleteShader(c)}},_=({state:i,source:a,width:t,height:n,flipSourceY:e})=>{const{gl:o,program:u,texture:d,vao:r,uniforms:l}=i;o.viewport(0,0,t,n),o.bindFramebuffer(o.FRAMEBUFFER,null),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,d),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,e),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,a),o.useProgram(u),o.uniform1i(l.uSource,0),o.bindVertexArray(r)},b=({gl:i})=>{i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},s=({gl:i,program:a,vao:t,vbo:n,texture:e})=>{i.deleteTexture(e),i.deleteBuffer(n),i.deleteProgram(a),i.deleteVertexArray(t)}},6921(T,E,p){p.d(E,{O:()=>s});var g=p(6359),m=p(9728),v=p(3947),_=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform vec4 uRed;
uniform vec4 uGreen;
uniform vec4 uBlue;
uniform vec4 uFlags;
void main() {
	vec4 source = texture(uSource, vUv);
	if (uFlags.z > 0.0 || source.a == 0.0) { fragColor = source; return; }
	vec3 rgb = source.rgb / source.a;
	if (uFlags.x > 0.0) {
		vec3 bytes = floor(rgb * 255.0 + 0.5);
		bytes = uFlags.x == 1.0 ? bytes + uRed.w : (bytes - 128.0) * uRed.x + 128.0;
		rgb = roundEven(clamp(bytes, 0.0, 255.0)) / 255.0;
	} else {
		vec4 color = vec4(rgb, 1.0);
		rgb = clamp(vec3(dot(uRed, color), dot(uGreen, color), dot(uBlue, color)), 0.0, 1.0);
	}
	fragColor = vec4(rgb * source.a, source.a);
}
`,b=`
${m.fH}
struct Params {
	red: vec4f,
	green: vec4f,
	blue: vec4f,
	flags: vec4f,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let sampled = textureSample(source, sourceSampler, input.uv);
	if (params.flags.z > 0.0 || sampled.a == 0.0) { return sampled; }
	var rgb = sampled.rgb / sampled.a;
	if (params.flags.x > 0.0) {
		var bytes = floor(rgb * 255.0 + vec3f(0.5));
		if (params.flags.x == 1.0) {
			bytes += vec3f(params.red.w);
		} else {
			bytes = (bytes - vec3f(128.0)) * params.red.x + vec3f(128.0);
		}
		bytes = clamp(bytes, vec3f(0.0), vec3f(255.0));
		let lower = floor(bytes);
		let fraction = bytes - lower;
		let odd = lower - floor(lower * 0.5) * 2.0 == vec3f(1.0);
		let aboveHalf = fraction > vec3f(0.5);
		let halfway = fraction == vec3f(0.5);
		rgb = (lower + select(vec3f(0.0), vec3f(1.0), aboveHalf | (halfway & odd))) / 255.0;
	} else {
		let color = vec4f(rgb, 1.0);
		rgb = clamp(vec3f(dot(params.red, color), dot(params.green, color), dot(params.blue, color)), vec3f(0.0), vec3f(1.0));
	}
	return vec4f(rgb * sampled.a, sampled.a);
}
`,s=(i,a)=>({webgl2:v.Internals.createEffectImplementation({setup:t=>(0,g.zE)(t,_,i,["uRed","uGreen","uBlue","uFlags"]),apply:({source:t,width:n,height:e,params:o,state:u,flipSourceY:d})=>{(0,g.yc)({state:u,source:t,width:n,height:e,flipSourceY:d});const r=a(o),{gl:l,uniforms:c}=u;l.uniform4fv(c.uRed,r.subarray(0,4)),l.uniform4fv(c.uGreen,r.subarray(4,8)),l.uniform4fv(c.uBlue,r.subarray(8,12)),l.uniform4fv(c.uFlags,r.subarray(12,16)),(0,g.CT)(u)},cleanup:g.ww}),webgpu:v.Internals.createEffectImplementation({setup:t=>(0,m.DS)(t,i),apply:({source:t,width:n,height:e,params:o,state:u,gpuDevice:d})=>{if(!d)throw new Error(`A WebGPU device is required for the ${i} effect`);(0,m.UI)({state:u,source:t,width:n,height:e,device:d,shader:b,uniformData:a(o)})},cleanup:m.Gl})})},8197(T,E,p){p.d(E,{$j:()=>v,FC:()=>t,HQ:()=>b,J:()=>i,Oj:()=>u,PQ:()=>m,XP:()=>e,Xb:()=>a,cz:()=>o,n7:()=>_,y0:()=>s,yk:()=>n,zp:()=>d});var g=p(4075),m=1,v=0,_=0,b={type:"number",min:0,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:m,description:"Amount",hiddenFromList:!1},i={type:"number",min:-1,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:_,description:"Degrees"},t=(r,l)=>{r!==void 0&&(0,g.c1)(r,l)},n=(r,l)=>{if(r<0)throw new TypeError(`"${l}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${l}" must be <= 1, but got ${JSON.stringify(r)}`)},e=(r,l)=>{if(r<0)throw new TypeError(`"${l}" must be >= 0, but got ${JSON.stringify(r)}`)},o=(r,l)=>{if(r<-1)throw new TypeError(`"${l}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${l}" must be <= 1, but got ${JSON.stringify(r)}`)},u=r=>Math.max(0,Math.min(255,r)),d=(r,l)=>{r.clearRect(0,0,1,1),r.fillStyle=l,r.fillRect(0,0,1,1);const{data:c}=r.getImageData(0,0,1,1);return[c[0],c[1],c[2],c[3]]}},4489(T,E,p){p.r(E),p.d(E,{invert:()=>e});var g=p(6359),m=p(9728),v=p(6921),_=p(8197),b=p(4075),s=p(3947),{createEffect:i}=s.Internals,a={amount:_.HQ},t=o=>({amount:o.amount??_.PQ}),n=o=>{(0,b.db)(o,"Invert"),(0,_.FC)(o.amount,"amount");const{amount:u}=t(o);(0,_.yk)(u,"amount")},e=i({type:"dev.remotion.effects.invert",label:"invert()",documentationLink:"https://www.remotion.dev/docs/effects/invert",calculateKey:o=>`invert-${t(o).amount}`,implementations:{...(0,v.O)("invert",o=>{const{amount:u}=t(o),d=1-2*u;return new Float32Array([d,0,0,u,0,d,0,u,0,0,d,u,0,0,u===0?1:0,0])}),"2d":s.Internals.createEffectImplementation({setup:()=>null,apply:({source:o,target:u,width:d,height:r,params:l})=>{const c=u.getContext("2d");if(!c)throw new Error("Failed to acquire 2D context for invert effect. The canvas may have been assigned a different context type.");const h=t(l);c.clearRect(0,0,d,r),c.filter=`invert(${h.amount*100}%)`,c.drawImage(o,0,0,d,r),c.filter="none"},cleanup:()=>{}})},schema:a,validateParams:n})}}]);
