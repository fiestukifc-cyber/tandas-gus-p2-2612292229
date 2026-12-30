"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[1078],{8697(T,E,p){p.r(E),p.d(E,{hue:()=>e});var g=p(6359),m=p(9728),_=p(6921),b=p(8197),v=p(4075),u=p(3947),{createEffect:s}=u.Internals,a={degrees:b.Xb},t=o=>({degrees:o.degrees??b.n7}),i=o=>{(0,v.db)(o,"Hue"),(0,b.FC)(o.degrees,"degrees")},e=s({type:"dev.remotion.effects.hue",label:"hue()",documentationLink:"https://www.remotion.dev/docs/effects/hue",calculateKey:o=>`hue-${t(o).degrees}`,implementations:{...(0,_.O)("hue",o=>{const{degrees:l}=t(o),f=l%360*Math.PI/180,r=Math.cos(f),n=Math.sin(f);return new Float32Array([.213+.787*r-.213*n,.715-.715*r-.715*n,.072-.072*r+.928*n,0,.213-.213*r+.143*n,.715+.285*r+.14*n,.072-.072*r-.283*n,0,.213-.213*r-.787*n,.715-.715*r+.715*n,.072+.928*r+.072*n,0,0,0,l%360===0?1:0,0])}),"2d":u.Internals.createEffectImplementation({setup:()=>null,apply:({source:o,target:l,width:f,height:r,params:n})=>{const c=l.getContext("2d");if(!c)throw new Error("Failed to acquire 2D context for hue effect. The canvas may have been assigned a different context type.");const h=t(n);c.clearRect(0,0,f,r),c.filter=`hue-rotate(${h.degrees}deg)`,c.drawImage(o,0,0,f,r),c.filter="none"},cleanup:()=>{}})},schema:a,validateParams:i})},4075(T,E,p){p.d(E,{b3:()=>_,c1:()=>m,db:()=>g,fX:()=>v,gu:()=>b});var g=(u,s)=>{if(u===null||typeof u!="object")throw new TypeError(`${s} effect requires a parameters object, but got ${JSON.stringify(u)}`)},m=(u,s)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${s}" must be a finite number, but got ${JSON.stringify(u)}`)},_=(u,s)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${s}" must be a non-empty string, but got ${JSON.stringify(u)}`)},b=(u,s)=>{u!==void 0&&_(u,s)},v=(u,s)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${s}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(T,E,p){p.d(E,{DS:()=>v,Gl:()=>u,JR:()=>_,UI:()=>s,fH:()=>b});var g=new WeakMap,m=new WeakSet,_=({device:a,key:t,create:i})=>{if(m.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let e=g.get(a);if(!e){e=new Map,g.set(a,e);const l=e;a.lost.then(()=>{m.add(a),l.clear(),g.delete(a)})}if(e.has(t))return e.get(t);const o=i();return e.set(t,o),o},b=`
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
`,v=(a,t)=>{const i=a.getContext("webgpu");if(!i)throw new Error(`WebGPU is not available for the ${t} effect`);return{context:i,label:t,resources:null}},u=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},s=({state:a,source:t,device:i,shader:e,uniformData:o},l=null)=>{const f=l?.sourceFilter??"linear",r=l?.auxiliaryTexture??null,n="displayWidth"in t?t.displayWidth:"videoWidth"in t?t.videoWidth:"naturalWidth"in t?t.naturalWidth:typeof t.width=="number"?t.width:t.width.baseVal.value,c="displayHeight"in t?t.displayHeight:"videoHeight"in t?t.videoHeight:"naturalHeight"in t?t.naturalHeight:typeof t.height=="number"?t.height:t.height.baseVal.value,h=Math.max(16,Math.ceil(o.byteLength/16)*16);if(a.resources&&(a.resources.device!==i||a.resources.shader!==e||a.resources.uniformBufferSize!==h||a.resources.sourceFilter!==f||(a.resources.auxiliary?.width??null)!==(r?.width??null)||(a.resources.auxiliary?.height??null)!==(r?.height??null)||(a.resources.auxiliary?.format??null)!==(r?.format??null))&&u(a),!a.resources){const y=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:i,format:y,alphaMode:"premultiplied"});const x=_({device:i,key:JSON.stringify(["single-pass",e,y,f,r?.format??null]),create:()=>{const R=i.createShaderModule({code:e,label:a.label}),A=i.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),D=i.createRenderPipeline({label:a.label,layout:i.createPipelineLayout({bindGroupLayouts:[A]}),vertex:{module:R,entryPoint:"vertex"},fragment:{module:R,entryPoint:"fragment",targets:[{format:y}]},primitive:{topology:"triangle-list"}}),G=i.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:f,minFilter:f});return{pipeline:D,sampler:G,bindGroupLayout:A}}}),S=i.createBuffer({size:h,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),U=r?{texture:i.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;a.resources={device:i,shader:e,uniformBufferSize:h,sourceFilter:f,auxiliary:U,pipeline:x.pipeline,uniforms:S,sampler:x.sampler,bindGroupLayout:x.bindGroupLayout,source:null}}const{resources:d}=a;if(d.source&&(d.source.width!==n||d.source.height!==c)&&(d.source.texture.destroy(),d.source=null),!d.source){const y=i.createTexture({size:[n,c],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),x=i.createBindGroup({layout:d.bindGroupLayout,entries:[...d.auxiliary?[{binding:3,resource:d.auxiliary.texture.createView()}]:[],{binding:0,resource:y.createView()},{binding:1,resource:d.sampler},{binding:2,resource:{buffer:d.uniforms}}]});d.source={texture:y,bindGroup:x,width:n,height:c}}r&&d.auxiliary&&d.auxiliary.uploadedData!==r.data&&(i.queue.writeTexture({texture:d.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),d.auxiliary.uploadedData=r.data),i.queue.copyExternalImageToTexture({source:t},{texture:d.source.texture,premultipliedAlpha:!0},[n,c]),i.queue.writeBuffer(d.uniforms,0,o);const w=i.createCommandEncoder(),P=w.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});P.setPipeline(d.pipeline),P.setBindGroup(0,d.source.bindGroup),P.draw(3),P.end(),i.queue.submit([w.finish()])}},6359(T,E,p){p.d(E,{CT:()=>v,ww:()=>u,yc:()=>b,zE:()=>_});var g=p(3947),m=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,_=(s,a,t,i)=>{const e=s.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw g.Internals.createWebGL2ContextError(`${t} effect`);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const o=[],l=e.createProgram(),f=e.createVertexArray(),r=e.createBuffer(),n=e.createTexture();try{if(!l||!f||!r||!n)throw new Error(`Could not allocate ${t} WebGL resources`);for(const[c,h]of[[e.VERTEX_SHADER,m],[e.FRAGMENT_SHADER,a]]){const d=e.createShader(c);if(!d)throw new Error(`Could not create ${t} shader`);if(o.push(d),e.shaderSource(d,h),e.compileShader(d),!e.getShaderParameter(d,e.COMPILE_STATUS))throw new Error(`${t} shader compile failed: ${e.getShaderInfoLog(d)}`);e.attachShader(l,d)}if(e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS))throw new Error(`${t} program link failed: ${e.getProgramInfoLog(l)}`);return e.bindVertexArray(f),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,16,8),e.bindVertexArray(null),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:l,vao:f,vbo:r,texture:n,uniforms:Object.fromEntries(["uSource",...i].map(c=>[c,e.getUniformLocation(l,c)]))}}catch(c){throw e.deleteTexture(n),e.deleteBuffer(r),e.deleteVertexArray(f),e.deleteProgram(l),c}finally{for(const c of o)e.deleteShader(c)}},b=({state:s,source:a,width:t,height:i,flipSourceY:e})=>{const{gl:o,program:l,texture:f,vao:r,uniforms:n}=s;o.viewport(0,0,t,i),o.bindFramebuffer(o.FRAMEBUFFER,null),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,f),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,e),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,a),o.useProgram(l),o.uniform1i(n.uSource,0),o.bindVertexArray(r)},v=({gl:s})=>{s.drawArrays(s.TRIANGLE_STRIP,0,4),s.bindVertexArray(null),s.bindTexture(s.TEXTURE_2D,null),s.useProgram(null)},u=({gl:s,program:a,vao:t,vbo:i,texture:e})=>{s.deleteTexture(e),s.deleteBuffer(i),s.deleteProgram(a),s.deleteVertexArray(t)}},6921(T,E,p){p.d(E,{O:()=>u});var g=p(6359),m=p(9728),_=p(3947),b=`#version 300 es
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
`,v=`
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
`,u=(s,a)=>({webgl2:_.Internals.createEffectImplementation({setup:t=>(0,g.zE)(t,b,s,["uRed","uGreen","uBlue","uFlags"]),apply:({source:t,width:i,height:e,params:o,state:l,flipSourceY:f})=>{(0,g.yc)({state:l,source:t,width:i,height:e,flipSourceY:f});const r=a(o),{gl:n,uniforms:c}=l;n.uniform4fv(c.uRed,r.subarray(0,4)),n.uniform4fv(c.uGreen,r.subarray(4,8)),n.uniform4fv(c.uBlue,r.subarray(8,12)),n.uniform4fv(c.uFlags,r.subarray(12,16)),(0,g.CT)(l)},cleanup:g.ww}),webgpu:_.Internals.createEffectImplementation({setup:t=>(0,m.DS)(t,s),apply:({source:t,width:i,height:e,params:o,state:l,gpuDevice:f})=>{if(!f)throw new Error(`A WebGPU device is required for the ${s} effect`);(0,m.UI)({state:l,source:t,width:i,height:e,device:f,shader:v,uniformData:a(o)})},cleanup:m.Gl})})},8197(T,E,p){p.d(E,{$j:()=>_,FC:()=>t,HQ:()=>v,J:()=>s,Oj:()=>l,PQ:()=>m,XP:()=>e,Xb:()=>a,cz:()=>o,n7:()=>b,y0:()=>u,yk:()=>i,zp:()=>f});var g=p(4075),m=1,_=0,b=0,v={type:"number",min:0,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:m,description:"Amount",hiddenFromList:!1},s={type:"number",min:-1,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:b,description:"Degrees"},t=(r,n)=>{r!==void 0&&(0,g.c1)(r,n)},i=(r,n)=>{if(r<0)throw new TypeError(`"${n}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${n}" must be <= 1, but got ${JSON.stringify(r)}`)},e=(r,n)=>{if(r<0)throw new TypeError(`"${n}" must be >= 0, but got ${JSON.stringify(r)}`)},o=(r,n)=>{if(r<-1)throw new TypeError(`"${n}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${n}" must be <= 1, but got ${JSON.stringify(r)}`)},l=r=>Math.max(0,Math.min(255,r)),f=(r,n)=>{r.clearRect(0,0,1,1),r.fillStyle=n,r.fillRect(0,0,1,1);const{data:c}=r.getImageData(0,0,1,1);return[c[0],c[1],c[2],c[3]]}}}]);
