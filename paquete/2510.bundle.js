"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[2510],{4075(P,h,d){d.d(h,{b3:()=>v,c1:()=>m,db:()=>_,fX:()=>y,gu:()=>E});var _=(c,s)=>{if(c===null||typeof c!="object")throw new TypeError(`${s} effect requires a parameters object, but got ${JSON.stringify(c)}`)},m=(c,s)=>{if(typeof c!="number"||!Number.isFinite(c))throw new TypeError(`"${s}" must be a finite number, but got ${JSON.stringify(c)}`)},v=(c,s)=>{if(typeof c!="string"||c.length===0)throw new TypeError(`"${s}" must be a non-empty string, but got ${JSON.stringify(c)}`)},E=(c,s)=>{c!==void 0&&v(c,s)},y=(c,s)=>{if(c!==void 0&&typeof c!="boolean")throw new TypeError(`"${s}" must be a boolean, but got ${JSON.stringify(c)}`)}},9728(P,h,d){d.d(h,{DS:()=>y,Gl:()=>c,JR:()=>v,UI:()=>s,fH:()=>E});var _=new WeakMap,m=new WeakSet,v=({device:o,key:t,create:n})=>{if(m.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let e=_.get(o);if(!e){e=new Map,_.set(o,e);const f=e;o.lost.then(()=>{m.add(o),f.clear(),_.delete(o)})}if(e.has(t))return e.get(t);const i=n();return e.set(t,i),i},E=`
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
`,y=(o,t)=>{const n=o.getContext("webgpu");if(!n)throw new Error(`WebGPU is not available for the ${t} effect`);return{context:n,label:t,resources:null}},c=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},s=({state:o,source:t,device:n,shader:e,uniformData:i},f=null)=>{const p=f?.sourceFilter??"linear",r=f?.auxiliaryTexture??null,a="displayWidth"in t?t.displayWidth:"videoWidth"in t?t.videoWidth:"naturalWidth"in t?t.naturalWidth:typeof t.width=="number"?t.width:t.width.baseVal.value,l="displayHeight"in t?t.displayHeight:"videoHeight"in t?t.videoHeight:"naturalHeight"in t?t.naturalHeight:typeof t.height=="number"?t.height:t.height.baseVal.value,g=Math.max(16,Math.ceil(i.byteLength/16)*16);if(o.resources&&(o.resources.device!==n||o.resources.shader!==e||o.resources.uniformBufferSize!==g||o.resources.sourceFilter!==p||(o.resources.auxiliary?.width??null)!==(r?.width??null)||(o.resources.auxiliary?.height??null)!==(r?.height??null)||(o.resources.auxiliary?.format??null)!==(r?.format??null))&&c(o),!o.resources){const T=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:n,format:T,alphaMode:"premultiplied"});const x=v({device:n,key:JSON.stringify(["single-pass",e,T,p,r?.format??null]),create:()=>{const R=n.createShaderModule({code:e,label:o.label}),A=n.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),D=n.createRenderPipeline({label:o.label,layout:n.createPipelineLayout({bindGroupLayouts:[A]}),vertex:{module:R,entryPoint:"vertex"},fragment:{module:R,entryPoint:"fragment",targets:[{format:T}]},primitive:{topology:"triangle-list"}}),O=n.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:p,minFilter:p});return{pipeline:D,sampler:O,bindGroupLayout:A}}}),S=n.createBuffer({size:g,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),U=r?{texture:n.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;o.resources={device:n,shader:e,uniformBufferSize:g,sourceFilter:p,auxiliary:U,pipeline:x.pipeline,uniforms:S,sampler:x.sampler,bindGroupLayout:x.bindGroupLayout,source:null}}const{resources:u}=o;if(u.source&&(u.source.width!==a||u.source.height!==l)&&(u.source.texture.destroy(),u.source=null),!u.source){const T=n.createTexture({size:[a,l],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),x=n.createBindGroup({layout:u.bindGroupLayout,entries:[...u.auxiliary?[{binding:3,resource:u.auxiliary.texture.createView()}]:[],{binding:0,resource:T.createView()},{binding:1,resource:u.sampler},{binding:2,resource:{buffer:u.uniforms}}]});u.source={texture:T,bindGroup:x,width:a,height:l}}r&&u.auxiliary&&u.auxiliary.uploadedData!==r.data&&(n.queue.writeTexture({texture:u.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),u.auxiliary.uploadedData=r.data),n.queue.copyExternalImageToTexture({source:t},{texture:u.source.texture,premultipliedAlpha:!0},[a,l]),n.queue.writeBuffer(u.uniforms,0,i);const w=n.createCommandEncoder(),b=w.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});b.setPipeline(u.pipeline),b.setBindGroup(0,u.source.bindGroup),b.draw(3),b.end(),n.queue.submit([w.finish()])}},6359(P,h,d){d.d(h,{CT:()=>y,ww:()=>c,yc:()=>E,zE:()=>v});var _=d(3947),m=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,v=(s,o,t,n)=>{const e=s.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw _.Internals.createWebGL2ContextError(`${t} effect`);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const i=[],f=e.createProgram(),p=e.createVertexArray(),r=e.createBuffer(),a=e.createTexture();try{if(!f||!p||!r||!a)throw new Error(`Could not allocate ${t} WebGL resources`);for(const[l,g]of[[e.VERTEX_SHADER,m],[e.FRAGMENT_SHADER,o]]){const u=e.createShader(l);if(!u)throw new Error(`Could not create ${t} shader`);if(i.push(u),e.shaderSource(u,g),e.compileShader(u),!e.getShaderParameter(u,e.COMPILE_STATUS))throw new Error(`${t} shader compile failed: ${e.getShaderInfoLog(u)}`);e.attachShader(f,u)}if(e.linkProgram(f),!e.getProgramParameter(f,e.LINK_STATUS))throw new Error(`${t} program link failed: ${e.getProgramInfoLog(f)}`);return e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,16,8),e.bindVertexArray(null),e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:f,vao:p,vbo:r,texture:a,uniforms:Object.fromEntries(["uSource",...n].map(l=>[l,e.getUniformLocation(f,l)]))}}catch(l){throw e.deleteTexture(a),e.deleteBuffer(r),e.deleteVertexArray(p),e.deleteProgram(f),l}finally{for(const l of i)e.deleteShader(l)}},E=({state:s,source:o,width:t,height:n,flipSourceY:e})=>{const{gl:i,program:f,texture:p,vao:r,uniforms:a}=s;i.viewport(0,0,t,n),i.bindFramebuffer(i.FRAMEBUFFER,null),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,p),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,e),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,o),i.useProgram(f),i.uniform1i(a.uSource,0),i.bindVertexArray(r)},y=({gl:s})=>{s.drawArrays(s.TRIANGLE_STRIP,0,4),s.bindVertexArray(null),s.bindTexture(s.TEXTURE_2D,null),s.useProgram(null)},c=({gl:s,program:o,vao:t,vbo:n,texture:e})=>{s.deleteTexture(e),s.deleteBuffer(n),s.deleteProgram(o),s.deleteVertexArray(t)}},6921(P,h,d){d.d(h,{O:()=>c});var _=d(6359),m=d(9728),v=d(3947),E=`#version 300 es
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
`,y=`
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
`,c=(s,o)=>({webgl2:v.Internals.createEffectImplementation({setup:t=>(0,_.zE)(t,E,s,["uRed","uGreen","uBlue","uFlags"]),apply:({source:t,width:n,height:e,params:i,state:f,flipSourceY:p})=>{(0,_.yc)({state:f,source:t,width:n,height:e,flipSourceY:p});const r=o(i),{gl:a,uniforms:l}=f;a.uniform4fv(l.uRed,r.subarray(0,4)),a.uniform4fv(l.uGreen,r.subarray(4,8)),a.uniform4fv(l.uBlue,r.subarray(8,12)),a.uniform4fv(l.uFlags,r.subarray(12,16)),(0,_.CT)(f)},cleanup:_.ww}),webgpu:v.Internals.createEffectImplementation({setup:t=>(0,m.DS)(t,s),apply:({source:t,width:n,height:e,params:i,state:f,gpuDevice:p})=>{if(!p)throw new Error(`A WebGPU device is required for the ${s} effect`);(0,m.UI)({state:f,source:t,width:n,height:e,device:p,shader:y,uniformData:o(i)})},cleanup:m.Gl})})},8197(P,h,d){d.d(h,{$j:()=>v,FC:()=>t,HQ:()=>y,J:()=>s,Oj:()=>f,PQ:()=>m,XP:()=>e,Xb:()=>o,cz:()=>i,n7:()=>E,y0:()=>c,yk:()=>n,zp:()=>p});var _=d(4075),m=1,v=0,E=0,y={type:"number",min:0,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},c={type:"number",min:0,step:.01,default:m,description:"Amount",hiddenFromList:!1},s={type:"number",min:-1,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:E,description:"Degrees"},t=(r,a)=>{r!==void 0&&(0,_.c1)(r,a)},n=(r,a)=>{if(r<0)throw new TypeError(`"${a}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${a}" must be <= 1, but got ${JSON.stringify(r)}`)},e=(r,a)=>{if(r<0)throw new TypeError(`"${a}" must be >= 0, but got ${JSON.stringify(r)}`)},i=(r,a)=>{if(r<-1)throw new TypeError(`"${a}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${a}" must be <= 1, but got ${JSON.stringify(r)}`)},f=r=>Math.max(0,Math.min(255,r)),p=(r,a)=>{r.clearRect(0,0,1,1),r.fillStyle=a,r.fillRect(0,0,1,1);const{data:l}=r.getImageData(0,0,1,1);return[l[0],l[1],l[2],l[3]]}},2510(P,h,d){d.r(h),d.d(h,{tint:()=>r,tintSchema:()=>t});var _=d(6359),m=d(9728),v=d(6921),E=d(8197),y=d(4075),c=d(3947),{createEffect:s}=c.Internals,o=.5,t={color:{type:"color",default:void 0,description:"Color"},amount:{type:"number",min:0,max:1,step:.01,default:o,description:"Amount",hiddenFromList:!1}},n=a=>({color:a.color,amount:a.amount??o}),e=a=>{(0,y.db)(a,"Tint"),(0,y.b3)(a.color,"color"),(0,E.FC)(a.amount,"amount"),a.amount!==void 0&&(0,E.yk)(a.amount,"amount")},i=null,f=null,p=(0,v.O)("tint",a=>{if(!i){const u=document.createElement("canvas");if(u.width=1,u.height=1,i=u.getContext("2d",{willReadFrequently:!0}),!i)throw new Error("Failed to acquire 2D context for color parsing")}f?.key!==a.color&&(f={key:a.color,value:(0,E.zp)(i,a.color)});const l=f.value,g=(a.amount??o)*l[3]/255;return new Float32Array([1-g,0,0,l[0]/255*g,0,1-g,0,l[1]/255*g,0,0,1-g,l[2]/255*g,0,0,0,0])}),r=s({type:"dev.remotion.effects.tint",label:"tint()",documentationLink:"https://www.remotion.dev/docs/effects/tint",calculateKey:a=>{const l=n(a);return`tint-${l.color}-${l.amount}`},implementations:{...p,"2d":c.Internals.createEffectImplementation({setup:()=>null,apply:({source:a,target:l,width:g,height:u,params:w})=>{const b=l.getContext("2d");if(!b)throw new Error("Failed to acquire 2D context for tint effect. The canvas may have been assigned a different context type.");const T=n(w),x=Math.max(0,Math.min(1,T.amount));b.clearRect(0,0,g,u),b.globalAlpha=1,b.globalCompositeOperation="source-over",b.drawImage(a,0,0,g,u),b.globalAlpha=x,b.globalCompositeOperation="source-atop",b.fillStyle=T.color,b.fillRect(0,0,g,u),b.globalAlpha=1,b.globalCompositeOperation="source-over"},cleanup:()=>{}})},schema:t,validateParams:e})}}]);
