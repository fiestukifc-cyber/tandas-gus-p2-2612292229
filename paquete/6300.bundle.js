"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[6300],{6300(P,v,m){m.r(v),m.d(v,{brightness:()=>e});var b=m(6359),g=m(9728),_=m(6921),p=m(8197),y=m(4075),l=m(3947),{createEffect:i}=l.Internals,a={amount:p.J},t=o=>({amount:o.amount??p.$j}),n=o=>{(0,y.db)(o,"Brightness"),(0,p.FC)(o.amount,"amount");const{amount:s}=t(o);(0,p.cz)(s,"amount")},e=i({type:"dev.remotion.effects.brightness",label:"brightness()",documentationLink:"https://www.remotion.dev/docs/effects/brightness",calculateKey:o=>`brightness-${t(o).amount}`,implementations:{...(0,_.O)("brightness",o=>{const{amount:s}=t(o),d=Math.round(s*255);return new Float32Array([1,0,0,d,0,1,0,d,0,0,1,d,1,1,s===0?1:0,0])}),"2d":l.Internals.createEffectImplementation({setup:()=>null,apply:({source:o,target:s,width:d,height:r,params:c})=>{const f=s.getContext("2d");if(!f)throw new Error("Failed to acquire 2D context for brightness effect. The canvas may have been assigned a different context type.");const T=t(c);if(f.clearRect(0,0,d,r),f.drawImage(o,0,0,d,r),T.amount===0)return;const u=f.getImageData(0,0,d,r),x=Math.round(T.amount*255),{data:h}=u;for(let E=0;E<h.length;E+=4)h[E]=(0,p.Oj)(h[E]+x),h[E+1]=(0,p.Oj)(h[E+1]+x),h[E+2]=(0,p.Oj)(h[E+2]+x);f.putImageData(u,0,0)},cleanup:()=>{}})},schema:a,validateParams:n})},4075(P,v,m){m.d(v,{b3:()=>_,c1:()=>g,db:()=>b,fX:()=>y,gu:()=>p});var b=(l,i)=>{if(l===null||typeof l!="object")throw new TypeError(`${i} effect requires a parameters object, but got ${JSON.stringify(l)}`)},g=(l,i)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${i}" must be a finite number, but got ${JSON.stringify(l)}`)},_=(l,i)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${i}" must be a non-empty string, but got ${JSON.stringify(l)}`)},p=(l,i)=>{l!==void 0&&_(l,i)},y=(l,i)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${i}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(P,v,m){m.d(v,{DS:()=>y,Gl:()=>l,JR:()=>_,UI:()=>i,fH:()=>p});var b=new WeakMap,g=new WeakSet,_=({device:a,key:t,create:n})=>{if(g.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let e=b.get(a);if(!e){e=new Map,b.set(a,e);const s=e;a.lost.then(()=>{g.add(a),s.clear(),b.delete(a)})}if(e.has(t))return e.get(t);const o=n();return e.set(t,o),o},p=`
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
`,y=(a,t)=>{const n=a.getContext("webgpu");if(!n)throw new Error(`WebGPU is not available for the ${t} effect`);return{context:n,label:t,resources:null}},l=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},i=({state:a,source:t,device:n,shader:e,uniformData:o},s=null)=>{const d=s?.sourceFilter??"linear",r=s?.auxiliaryTexture??null,c="displayWidth"in t?t.displayWidth:"videoWidth"in t?t.videoWidth:"naturalWidth"in t?t.naturalWidth:typeof t.width=="number"?t.width:t.width.baseVal.value,f="displayHeight"in t?t.displayHeight:"videoHeight"in t?t.videoHeight:"naturalHeight"in t?t.naturalHeight:typeof t.height=="number"?t.height:t.height.baseVal.value,T=Math.max(16,Math.ceil(o.byteLength/16)*16);if(a.resources&&(a.resources.device!==n||a.resources.shader!==e||a.resources.uniformBufferSize!==T||a.resources.sourceFilter!==d||(a.resources.auxiliary?.width??null)!==(r?.width??null)||(a.resources.auxiliary?.height??null)!==(r?.height??null)||(a.resources.auxiliary?.format??null)!==(r?.format??null))&&l(a),!a.resources){const E=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:n,format:E,alphaMode:"premultiplied"});const w=_({device:n,key:JSON.stringify(["single-pass",e,E,d,r?.format??null]),create:()=>{const R=n.createShaderModule({code:e,label:a.label}),A=n.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),D=n.createRenderPipeline({label:a.label,layout:n.createPipelineLayout({bindGroupLayouts:[A]}),vertex:{module:R,entryPoint:"vertex"},fragment:{module:R,entryPoint:"fragment",targets:[{format:E}]},primitive:{topology:"triangle-list"}}),O=n.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:d,minFilter:d});return{pipeline:D,sampler:O,bindGroupLayout:A}}}),S=n.createBuffer({size:T,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),U=r?{texture:n.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;a.resources={device:n,shader:e,uniformBufferSize:T,sourceFilter:d,auxiliary:U,pipeline:w.pipeline,uniforms:S,sampler:w.sampler,bindGroupLayout:w.bindGroupLayout,source:null}}const{resources:u}=a;if(u.source&&(u.source.width!==c||u.source.height!==f)&&(u.source.texture.destroy(),u.source=null),!u.source){const E=n.createTexture({size:[c,f],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),w=n.createBindGroup({layout:u.bindGroupLayout,entries:[...u.auxiliary?[{binding:3,resource:u.auxiliary.texture.createView()}]:[],{binding:0,resource:E.createView()},{binding:1,resource:u.sampler},{binding:2,resource:{buffer:u.uniforms}}]});u.source={texture:E,bindGroup:w,width:c,height:f}}r&&u.auxiliary&&u.auxiliary.uploadedData!==r.data&&(n.queue.writeTexture({texture:u.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),u.auxiliary.uploadedData=r.data),n.queue.copyExternalImageToTexture({source:t},{texture:u.source.texture,premultipliedAlpha:!0},[c,f]),n.queue.writeBuffer(u.uniforms,0,o);const x=n.createCommandEncoder(),h=x.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});h.setPipeline(u.pipeline),h.setBindGroup(0,u.source.bindGroup),h.draw(3),h.end(),n.queue.submit([x.finish()])}},6359(P,v,m){m.d(v,{CT:()=>y,ww:()=>l,yc:()=>p,zE:()=>_});var b=m(3947),g=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,_=(i,a,t,n)=>{const e=i.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw b.Internals.createWebGL2ContextError(`${t} effect`);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const o=[],s=e.createProgram(),d=e.createVertexArray(),r=e.createBuffer(),c=e.createTexture();try{if(!s||!d||!r||!c)throw new Error(`Could not allocate ${t} WebGL resources`);for(const[f,T]of[[e.VERTEX_SHADER,g],[e.FRAGMENT_SHADER,a]]){const u=e.createShader(f);if(!u)throw new Error(`Could not create ${t} shader`);if(o.push(u),e.shaderSource(u,T),e.compileShader(u),!e.getShaderParameter(u,e.COMPILE_STATUS))throw new Error(`${t} shader compile failed: ${e.getShaderInfoLog(u)}`);e.attachShader(s,u)}if(e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS))throw new Error(`${t} program link failed: ${e.getProgramInfoLog(s)}`);return e.bindVertexArray(d),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,16,8),e.bindVertexArray(null),e.bindTexture(e.TEXTURE_2D,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:s,vao:d,vbo:r,texture:c,uniforms:Object.fromEntries(["uSource",...n].map(f=>[f,e.getUniformLocation(s,f)]))}}catch(f){throw e.deleteTexture(c),e.deleteBuffer(r),e.deleteVertexArray(d),e.deleteProgram(s),f}finally{for(const f of o)e.deleteShader(f)}},p=({state:i,source:a,width:t,height:n,flipSourceY:e})=>{const{gl:o,program:s,texture:d,vao:r,uniforms:c}=i;o.viewport(0,0,t,n),o.bindFramebuffer(o.FRAMEBUFFER,null),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,d),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,e),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,a),o.useProgram(s),o.uniform1i(c.uSource,0),o.bindVertexArray(r)},y=({gl:i})=>{i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},l=({gl:i,program:a,vao:t,vbo:n,texture:e})=>{i.deleteTexture(e),i.deleteBuffer(n),i.deleteProgram(a),i.deleteVertexArray(t)}},6921(P,v,m){m.d(v,{O:()=>l});var b=m(6359),g=m(9728),_=m(3947),p=`#version 300 es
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
${g.fH}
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
`,l=(i,a)=>({webgl2:_.Internals.createEffectImplementation({setup:t=>(0,b.zE)(t,p,i,["uRed","uGreen","uBlue","uFlags"]),apply:({source:t,width:n,height:e,params:o,state:s,flipSourceY:d})=>{(0,b.yc)({state:s,source:t,width:n,height:e,flipSourceY:d});const r=a(o),{gl:c,uniforms:f}=s;c.uniform4fv(f.uRed,r.subarray(0,4)),c.uniform4fv(f.uGreen,r.subarray(4,8)),c.uniform4fv(f.uBlue,r.subarray(8,12)),c.uniform4fv(f.uFlags,r.subarray(12,16)),(0,b.CT)(s)},cleanup:b.ww}),webgpu:_.Internals.createEffectImplementation({setup:t=>(0,g.DS)(t,i),apply:({source:t,width:n,height:e,params:o,state:s,gpuDevice:d})=>{if(!d)throw new Error(`A WebGPU device is required for the ${i} effect`);(0,g.UI)({state:s,source:t,width:n,height:e,device:d,shader:y,uniformData:a(o)})},cleanup:g.Gl})})},8197(P,v,m){m.d(v,{$j:()=>_,FC:()=>t,HQ:()=>y,J:()=>i,Oj:()=>s,PQ:()=>g,XP:()=>e,Xb:()=>a,cz:()=>o,n7:()=>p,y0:()=>l,yk:()=>n,zp:()=>d});var b=m(4075),g=1,_=0,p=0,y={type:"number",min:0,max:1,step:.01,default:g,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:g,description:"Amount",hiddenFromList:!1},i={type:"number",min:-1,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:p,description:"Degrees"},t=(r,c)=>{r!==void 0&&(0,b.c1)(r,c)},n=(r,c)=>{if(r<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(r)}`)},e=(r,c)=>{if(r<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(r)}`)},o=(r,c)=>{if(r<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(r)}`)},s=r=>Math.max(0,Math.min(255,r)),d=(r,c)=>{r.clearRect(0,0,1,1),r.fillStyle=c,r.fillRect(0,0,1,1);const{data:f}=r.getImageData(0,0,1,1);return[f[0],f[1],f[2],f[3]]}}}]);
