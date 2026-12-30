"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[2334],{4075(C,w,x){x.d(w,{b3:()=>A,c1:()=>b,db:()=>P,fX:()=>G,gu:()=>B});var P=(n,u)=>{if(n===null||typeof n!="object")throw new TypeError(`${u} effect requires a parameters object, but got ${JSON.stringify(n)}`)},b=(n,u)=>{if(typeof n!="number"||!Number.isFinite(n))throw new TypeError(`"${u}" must be a finite number, but got ${JSON.stringify(n)}`)},A=(n,u)=>{if(typeof n!="string"||n.length===0)throw new TypeError(`"${u}" must be a non-empty string, but got ${JSON.stringify(n)}`)},B=(n,u)=>{n!==void 0&&A(n,u)},G=(n,u)=>{if(n!==void 0&&typeof n!="boolean")throw new TypeError(`"${u}" must be a boolean, but got ${JSON.stringify(n)}`)}},9728(C,w,x){x.d(w,{DS:()=>G,Gl:()=>n,JR:()=>A,UI:()=>u,fH:()=>B});var P=new WeakMap,b=new WeakSet,A=({device:o,key:d,create:i})=>{if(b.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let E=P.get(o);if(!E){E=new Map,P.set(o,E);const t=E;o.lost.then(()=>{b.add(o),t.clear(),P.delete(o)})}if(E.has(d))return E.get(d);const h=i();return E.set(d,h),h},B=`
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
`,G=(o,d)=>{const i=o.getContext("webgpu");if(!i)throw new Error(`WebGPU is not available for the ${d} effect`);return{context:i,label:d,resources:null}},n=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},u=({state:o,source:d,device:i,shader:E,uniformData:h},t=null)=>{const y=t?.sourceFilter??"linear",a=t?.auxiliaryTexture??null,T="displayWidth"in d?d.displayWidth:"videoWidth"in d?d.videoWidth:"naturalWidth"in d?d.naturalWidth:typeof d.width=="number"?d.width:d.width.baseVal.value,v="displayHeight"in d?d.displayHeight:"videoHeight"in d?d.videoHeight:"naturalHeight"in d?d.naturalHeight:typeof d.height=="number"?d.height:d.height.baseVal.value,L=Math.max(16,Math.ceil(h.byteLength/16)*16);if(o.resources&&(o.resources.device!==i||o.resources.shader!==E||o.resources.uniformBufferSize!==L||o.resources.sourceFilter!==y||(o.resources.auxiliary?.width??null)!==(a?.width??null)||(o.resources.auxiliary?.height??null)!==(a?.height??null)||(o.resources.auxiliary?.format??null)!==(a?.format??null))&&n(o),!o.resources){const _=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:i,format:_,alphaMode:"premultiplied"});const U=A({device:i,key:JSON.stringify(["single-pass",E,_,y,a?.format??null]),create:()=>{const F=i.createShaderModule({code:E,label:o.label}),N=i.createBindGroupLayout({entries:[...a?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:a.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),D=i.createRenderPipeline({label:o.label,layout:i.createPipelineLayout({bindGroupLayouts:[N]}),vertex:{module:F,entryPoint:"vertex"},fragment:{module:F,entryPoint:"fragment",targets:[{format:_}]},primitive:{topology:"triangle-list"}}),H=i.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:D,sampler:H,bindGroupLayout:N}}}),S=i.createBuffer({size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),I=a?{texture:i.createTexture({size:[a.width,a.height],format:a.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:a.width,height:a.height,format:a.format,uploadedData:null}:null;o.resources={device:i,shader:E,uniformBufferSize:L,sourceFilter:y,auxiliary:I,pipeline:U.pipeline,uniforms:S,sampler:U.sampler,bindGroupLayout:U.bindGroupLayout,source:null}}const{resources:g}=o;if(g.source&&(g.source.width!==T||g.source.height!==v)&&(g.source.texture.destroy(),g.source=null),!g.source){const _=i.createTexture({size:[T,v],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),U=i.createBindGroup({layout:g.bindGroupLayout,entries:[...g.auxiliary?[{binding:3,resource:g.auxiliary.texture.createView()}]:[],{binding:0,resource:_.createView()},{binding:1,resource:g.sampler},{binding:2,resource:{buffer:g.uniforms}}]});g.source={texture:_,bindGroup:U,width:T,height:v}}a&&g.auxiliary&&g.auxiliary.uploadedData!==a.data&&(i.queue.writeTexture({texture:g.auxiliary.texture},a.data,{bytesPerRow:a.width*4*a.data.BYTES_PER_ELEMENT},[a.width,a.height]),g.auxiliary.uploadedData=a.data),i.queue.copyExternalImageToTexture({source:d},{texture:g.source.texture,premultipliedAlpha:!0},[T,v]),i.queue.writeBuffer(g.uniforms,0,h);const c=i.createCommandEncoder(),f=c.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});f.setPipeline(g.pipeline),f.setBindGroup(0,g.source.bindGroup),f.draw(3),f.end(),i.queue.submit([c.finish()])}},113(C,w,x){x.d(w,{$h:()=>B,JM:()=>G,NK:()=>b,SB:()=>A});var P=x(9728),b=`
${P.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var secondary: texture_2d<f32>;
`,A=(n,u)=>{const o=n.getContext("webgpu");if(!o)throw new Error(`WebGPU is not available for the ${u} effect`);return{context:o,label:u,resources:null}},B=n=>{n.resources?.source?.texture.destroy(),n.resources?.auxiliary?.texture.destroy(),n.resources?.textures.forEach(u=>u.destroy()),n.resources?.passes.forEach(u=>u.uniforms.destroy()),n.resources=null,n.context.unconfigure()},G=({state:n,source:u,width:o,height:d,device:i,passes:E,auxiliarySource:h})=>{if(n.resources&&n.resources.device!==i&&B(n),!n.resources){const c=navigator.gpu.getPreferredCanvasFormat();n.context.configure({device:i,format:c,alphaMode:"premultiplied"});const f=(0,P.JR)({device:i,key:"multipass-layout",create:()=>{const _=i.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}}]}),U=i.createSampler({magFilter:"linear",minFilter:"linear"});return{layout:_,sampler:U}}});n.resources={device:i,format:c,layout:f.layout,sampler:f.sampler,passes:[],textures:[],source:null,auxiliary:null,width:o,height:d}}const t=n.resources,y="displayWidth"in u?u.displayWidth:"videoWidth"in u?u.videoWidth:"naturalWidth"in u?u.naturalWidth:typeof u.width=="number"?u.width:u.width.baseVal.value,a="displayHeight"in u?u.displayHeight:"videoHeight"in u?u.videoHeight:"naturalHeight"in u?u.naturalHeight:typeof u.height=="number"?u.height:u.height.baseVal.value;t.source&&(t.source.width!==y||t.source.height!==a)&&(t.source.texture.destroy(),t.source=null),t.source||(t.source={width:y,height:a,texture:i.createTexture({size:[y,a],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),i.queue.copyExternalImageToTexture({source:u},{texture:t.source.texture,premultipliedAlpha:!0},[y,a]),t.auxiliary&&(!h||t.auxiliary.width!==h.width||t.auxiliary.height!==h.height)&&(t.auxiliary.texture.destroy(),t.auxiliary=null),h&&(t.auxiliary||(t.auxiliary={width:h.width,height:h.height,texture:i.createTexture({size:[h.width,h.height],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),i.queue.copyExternalImageToTexture({source:h},{texture:t.auxiliary.texture,premultipliedAlpha:!0},[h.width,h.height])),(t.width!==o||t.height!==d)&&(t.textures.forEach(c=>c.destroy()),t.textures.length=0,t.width=o,t.height=d);const T=E.map((c,f)=>f);for(let c=0;c<E.length;c++)for(const f of[E[c].source,E[c].secondary])f>=0&&(T[f]=c);const v=[],L=[];for(let c=0;c<E.length-1;c++){let f=L.findIndex(_=>_<c);f===-1&&(f=L.length),L[f]=T[c],v.push(f)}for(;t.textures.length<L.length;)t.textures.push(i.createTexture({size:[o,d],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}));for(;t.textures.length>L.length;)t.textures.pop()?.destroy();for(;t.passes.length>E.length;)t.passes.pop()?.uniforms.destroy();const g=i.createCommandEncoder();for(let c=0;c<E.length;c++){const f=E[c],_=c===E.length-1?t.format:"rgba8unorm",U=Math.max(16,Math.ceil(f.uniforms.byteLength/16)*16);let S=t.passes[c];if(!S||S.shader!==f.shader||S.size!==U||S.format!==_){S?.uniforms.destroy();const N=(0,P.JR)({device:i,key:JSON.stringify(["multipass-pipeline",f.shader,_]),create:()=>{const D=i.createShaderModule({code:f.shader,label:n.label});return i.createRenderPipeline({label:n.label,layout:i.createPipelineLayout({bindGroupLayouts:[t.layout]}),vertex:{module:D,entryPoint:"vertex"},fragment:{module:D,entryPoint:"fragment",targets:[{format:_}]},primitive:{topology:"triangle-list"}})}});S={shader:f.shader,size:U,format:_,pipeline:N,uniforms:i.createBuffer({size:U,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},t.passes[c]=S}i.queue.writeBuffer(S.uniforms,0,f.uniforms);const I=i.createBindGroup({layout:t.layout,entries:[{binding:0,resource:(f.source===-1?t.source.texture:t.textures[v[f.source]]).createView()},{binding:1,resource:t.sampler},{binding:2,resource:{buffer:S.uniforms}},{binding:3,resource:(f.secondary===-2&&t.auxiliary?t.auxiliary.texture:f.secondary===-1?t.source.texture:t.textures[v[f.secondary]]).createView()}]}),F=g.beginRenderPass({colorAttachments:[{view:(c===E.length-1?n.context.getCurrentTexture():t.textures[v[c]]).createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});F.setPipeline(S.pipeline),F.setBindGroup(0,I),F.draw(3),F.end()}i.queue.submit([g.finish()])}},6064(C,w,x){x.d(w,{j:()=>b});var P=x(113),b=`
${P.NK}
struct Params { resolution: vec2f, direction: vec2f, values: vec4f, startEnd: vec4f, radial: vec4f, }
fn radiusAt(uv: vec2f) -> f32 {
 let mode = params.values.y;
 if (mode == 0.0) {return params.values.x;}
 if (mode == 1.0) {
  let gradient = params.startEnd.zw - params.startEnd.xy;
  let lengthSq = dot(gradient, gradient);
  if (lengthSq <= 0.0000001) {return max(0.0, params.values.z);}
  let progress = clamp(dot(uv - params.startEnd.xy, gradient) / lengthSq, 0.0, 1.0);
  return max(0.0, mix(params.values.z, params.values.w, progress));
 }
 let radii = params.startEnd.zw * params.resolution * 0.5;
 if (radii.x <= 0.0000001 || radii.y <= 0.0000001) {return max(0.0, params.values.z);}
 let delta = (uv - params.startEnd.xy) * params.resolution;
 let angle = radians(params.radial.x);
 let c = cos(angle); let s = sin(angle);
 let local = vec2f(c * delta.x + s * delta.y, -s * delta.x + c * delta.y);
 let ellipseProgress = clamp(length(local / radii), 0.0, 1.0);
 let distance = 1.0 - params.radial.y;
 var progress = step(params.radial.y, ellipseProgress);
 if (abs(distance) > 0.0000001) {progress = clamp((ellipseProgress - params.radial.y) / distance, 0.0, 1.0);}
 return max(0.0, mix(params.values.z, params.values.w, progress));
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let radius = radiusAt(input.uv);
 if (radius <= 0.0) {return textureSampleLevel(source, sourceSampler, input.uv, 0);}
 let halfKernel = i32(clamp(ceil(radius / 2.0), 4.0, 32.0));
 let stride = radius / f32(halfKernel);
 let sigma = select(max(radius / 3.0, 0.0001), radius / 3.0, params.values.y == 0.0);
 let twoSigmaSq = 2.0 * sigma * sigma;
 var sum = vec4f(0); var weightSum = 0.0;
 for (var i = -32; i <= 32; i++) {
  if (abs(i) > halfKernel) {continue;}
  let offset = f32(i) * stride;
  let weight = exp(-(offset * offset) / twoSigmaSq);
  let uv = input.uv + params.direction / params.resolution * offset;
  sum += textureSampleLevel(source, sourceSampler, uv, 0) * weight;
  weightSum += weight;
 }
 return sum / weightSum;
}
`},8197(C,w,x){x.d(w,{$j:()=>A,FC:()=>d,HQ:()=>G,J:()=>u,Oj:()=>t,PQ:()=>b,XP:()=>E,Xb:()=>o,cz:()=>h,n7:()=>B,y0:()=>n,yk:()=>i,zp:()=>y});var P=x(4075),b=1,A=0,B=0,G={type:"number",min:0,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},n={type:"number",min:0,step:.01,default:b,description:"Amount",hiddenFromList:!1},u={type:"number",min:-1,max:1,step:.01,default:A,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:B,description:"Degrees"},d=(a,T)=>{a!==void 0&&(0,P.c1)(a,T)},i=(a,T)=>{if(a<0)throw new TypeError(`"${T}" must be >= 0, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${T}" must be <= 1, but got ${JSON.stringify(a)}`)},E=(a,T)=>{if(a<0)throw new TypeError(`"${T}" must be >= 0, but got ${JSON.stringify(a)}`)},h=(a,T)=>{if(a<-1)throw new TypeError(`"${T}" must be >= -1, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${T}" must be <= 1, but got ${JSON.stringify(a)}`)},t=a=>Math.max(0,Math.min(255,a)),y=(a,T)=>{a.clearRect(0,0,1,1),a.fillStyle=T,a.fillRect(0,0,1,1);const{data:v}=a.getImageData(0,0,1,1);return[v[0],v[1],v[2],v[3]]}},2334(C,w,x){x.r(w),x.d(w,{linearProgressiveBlur:()=>K});var P=x(9728),b=x(113),A=x(6064),B=x(8197),G=x(4075),n=x(3947),u=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,o=e=>`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uTexelSize;
uniform vec2 uStart;
uniform vec2 uEnd;
uniform float uStartBlur;
uniform float uEndBlur;

const int MIN_KERNEL_HALF = 4;
const int MAX_KERNEL_HALF = 32;
const float TARGET_SAMPLE_DISTANCE_PX = 2.0;
const vec2 DIRECTION = ${e==="horizontal"?"vec2(1.0, 0.0)":"vec2(0.0, 1.0)"};

float progressiveRadius(vec2 uv) {
	vec2 gradient = uEnd - uStart;
	float gradientLengthSq = dot(gradient, gradient);
	if (gradientLengthSq <= 0.0000001) {
		return max(0.0, uStartBlur);
	}

	float progress = dot(uv - uStart, gradient) / gradientLengthSq;
	return max(0.0, mix(uStartBlur, uEndBlur, clamp(progress, 0.0, 1.0)));
}

void main() {
	// Public UV coordinates use top-left origin, matching canvas/CSS coordinates.
	float radius = progressiveRadius(vec2(vUv.x, 1.0 - vUv.y));
	if (radius <= 0.0) {
		fragColor = texture(uSource, vUv);
		return;
	}

	int kernelHalf = int(
		min(
			float(MAX_KERNEL_HALF),
			max(float(MIN_KERNEL_HALF), ceil(radius / TARGET_SAMPLE_DISTANCE_PX))
		)
	);
	float pixelStride = radius / float(kernelHalf);
	float sigma = max(radius / 3.0, 0.0001);
	float twoSigmaSq = 2.0 * sigma * sigma;

	vec4 sum = vec4(0.0);
	float weightSum = 0.0;

	for (int i = -MAX_KERNEL_HALF; i <= MAX_KERNEL_HALF; ++i) {
		if (abs(i) > kernelHalf) {
			continue;
		}

		float offsetPx = float(i) * pixelStride;
		float w = exp(-(offsetPx * offsetPx) / twoSigmaSq);
		vec2 uv = vUv + DIRECTION * uTexelSize * offsetPx;
		sum += texture(uSource, uv) * w;
		weightSum += w;
	}

	fragColor = sum / weightSum;
}
`,{createWebGL2ContextError:d}=n.Internals,i=(e,r,m)=>{const l=e.createShader(r);if(!l)throw new Error("Failed to create WebGL shader");if(e.shaderSource(l,m),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)){const p=e.getShaderInfoLog(l);throw e.deleteShader(l),new Error(`Linear progressive blur shader compile failed: ${p??"(no log)"}`)}return l},E=(e,r,m)=>{const l=e.createProgram();if(!l)throw new Error("Failed to create WebGL program");if(e.attachShader(l,r),e.attachShader(l,m),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){const p=e.getProgramInfoLog(l);throw e.deleteProgram(l),new Error(`Linear progressive blur program link failed: ${p??"(no log)"}`)}return l},h=(e,r,m)=>{const l=i(e,e.VERTEX_SHADER,r),p=i(e,e.FRAGMENT_SHADER,m),R=E(e,l,p);return e.deleteShader(l),e.deleteShader(p),R},t=(e,r)=>({uSource:e.getUniformLocation(r,"uSource"),uTexelSize:e.getUniformLocation(r,"uTexelSize"),uStart:e.getUniformLocation(r,"uStart"),uEnd:e.getUniformLocation(r,"uEnd"),uStartBlur:e.getUniformLocation(r,"uStartBlur"),uEndBlur:e.getUniformLocation(r,"uEndBlur")}),y=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},a=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw d("linear progressive blur effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const m=h(r,u,o("horizontal")),l=h(r,u,o("vertical")),p=r.createVertexArray();if(!p)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(p);const R=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),s=r.createBuffer();if(!s)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,s),r.bufferData(r.ARRAY_BUFFER,R,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const W=y(r),M=y(r),O=r.createFramebuffer();if(!O)throw new Error("Failed to create WebGL framebuffer");const X=Math.max(1,e.width),z=Math.max(1,e.height);r.bindTexture(r.TEXTURE_2D,M),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,X,z,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,O),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,M,0);const V=r.checkFramebufferStatus(r.FRAMEBUFFER);if(r.bindFramebuffer(r.FRAMEBUFFER,null),V!==r.FRAMEBUFFER_COMPLETE)throw new Error(`Linear progressive blur framebuffer incomplete: 0x${V.toString(16)}`);return{gl:r,programHorizontal:m,programVertical:l,vao:p,vbo:s,textureSource:W,textureIntermediate:M,framebuffer:O,horizontal:t(r,m),vertical:t(r,l)}},T=e=>{const{gl:r,programHorizontal:m,programVertical:l,vao:p,vbo:R,textureSource:s,textureIntermediate:W,framebuffer:M}=e;r.deleteFramebuffer(M),r.deleteTexture(s),r.deleteTexture(W),r.deleteBuffer(R),r.deleteProgram(m),r.deleteProgram(l),r.deleteVertexArray(p)},v=({gl:e,textureSource:r,textureIntermediate:m,source:l,width:p,height:R,flipSourceY:s})=>{e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s),e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,l),e.bindTexture(e.TEXTURE_2D,m),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,p,R,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null)},L=({gl:e,uniforms:r,width:m,height:l,params:p})=>{r.uSource&&e.uniform1i(r.uSource,0),r.uTexelSize&&e.uniform2f(r.uTexelSize,1/m,1/l),r.uStart&&e.uniform2f(r.uStart,p.start[0],p.start[1]),r.uEnd&&e.uniform2f(r.uEnd,p.end[0],p.end[1]),r.uStartBlur&&e.uniform1f(r.uStartBlur,p.startBlur),r.uEndBlur&&e.uniform1f(r.uEndBlur,p.endBlur)},g=e=>{const{gl:r,vao:m}=e;r.bindVertexArray(m),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)},c=({state:e,source:r,width:m,height:l,params:p,flipSourceY:R})=>{const{gl:s,programHorizontal:W,programVertical:M,textureSource:O,textureIntermediate:X,framebuffer:z}=e;s.viewport(0,0,m,l),v({gl:s,textureSource:O,textureIntermediate:X,source:r,width:m,height:l,flipSourceY:R}),s.clearColor(0,0,0,0),s.bindFramebuffer(s.FRAMEBUFFER,z),s.clear(s.COLOR_BUFFER_BIT),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,O),s.useProgram(W),L({gl:s,uniforms:e.horizontal,width:m,height:l,params:p}),g(e),s.bindFramebuffer(s.FRAMEBUFFER,null),s.clear(s.COLOR_BUFFER_BIT),s.bindTexture(s.TEXTURE_2D,X),s.useProgram(M),L({gl:s,uniforms:e.vertical,width:m,height:l,params:p}),g(e),s.bindTexture(s.TEXTURE_2D,null),s.useProgram(null)},{createEffect:f}=n.Internals,_=[0,.5],U=[1,.5],S=0,I=50,F={start:{type:"uv-coordinate",min:-1,max:2,step:.01,default:_,description:"Start",visual:{type:"line",to:"end"}},end:{type:"uv-coordinate",min:-1,max:2,step:.01,default:U,description:"End"},startBlur:{type:"number",min:0,max:200,step:1,default:S,description:"Start blur",hiddenFromList:!1},endBlur:{type:"number",min:0,max:200,step:1,default:I,description:"End blur",hiddenFromList:!1}},N=e=>Math.max(0,e),D=e=>({start:[...e.start??_],end:[...e.end??U],startBlur:N(e.startBlur??S),endBlur:N(e.endBlur??I)}),H=(e,r)=>{if(e!==void 0&&(!Array.isArray(e)||e.length!==2||e.some(m=>typeof m!="number"||!Number.isFinite(m))))throw new TypeError(`"${r}" must be a [number, number] tuple`)},$=e=>{(0,G.db)(e,"Linear progressive blur"),H(e.start,"start"),H(e.end,"end"),(0,B.FC)(e.startBlur,"startBlur"),(0,B.FC)(e.endBlur,"endBlur")},K=f({type:"dev.remotion.effects.linearProgressiveBlur",label:"linearProgressiveBlur()",documentationLink:"https://www.remotion.dev/docs/effects/linear-progressive-blur",calculateKey:e=>{const r=D(e);return`linear-progressive-blur-${r.start.join(":")}-${r.end.join(":")}-${r.startBlur}-${r.endBlur}`},implementations:{webgpu:n.Internals.createEffectImplementation({setup:e=>(0,b.SB)(e,"linear-progressive-blur"),apply:({source:e,width:r,height:m,params:l,state:p,gpuDevice:R})=>{if(!R)throw new Error("A WebGPU device is required for this effect");const s=D(l);(0,b.JM)({auxiliarySource:null,state:p,source:e,width:r,height:m,device:R,passes:[{shader:A.j,uniforms:new Float32Array([r,m,1,0,0,1,s.startBlur,s.endBlur,...s.start,...s.end,0,0,0,0]),source:-1,secondary:-1},{shader:A.j,uniforms:new Float32Array([r,m,0,1,0,1,s.startBlur,s.endBlur,...s.start,...s.end,0,0,0,0]),source:0,secondary:-1}]})},cleanup:b.$h}),webgl2:n.Internals.createEffectImplementation({setup:e=>a(e),apply:({source:e,width:r,height:m,params:l,state:p,flipSourceY:R})=>{const s=D(l);c({state:p,source:e,width:r,height:m,params:s,flipSourceY:R})},cleanup:e=>T(e)})},schema:F,validateParams:$})}}]);
