"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8564],{4075(O,B,x){x.d(B,{b3:()=>A,c1:()=>v,db:()=>P,fX:()=>G,gu:()=>_});var P=(n,s)=>{if(n===null||typeof n!="object")throw new TypeError(`${s} effect requires a parameters object, but got ${JSON.stringify(n)}`)},v=(n,s)=>{if(typeof n!="number"||!Number.isFinite(n))throw new TypeError(`"${s}" must be a finite number, but got ${JSON.stringify(n)}`)},A=(n,s)=>{if(typeof n!="string"||n.length===0)throw new TypeError(`"${s}" must be a non-empty string, but got ${JSON.stringify(n)}`)},_=(n,s)=>{n!==void 0&&A(n,s)},G=(n,s)=>{if(n!==void 0&&typeof n!="boolean")throw new TypeError(`"${s}" must be a boolean, but got ${JSON.stringify(n)}`)}},9728(O,B,x){x.d(B,{DS:()=>G,Gl:()=>n,JR:()=>A,UI:()=>s,fH:()=>_});var P=new WeakMap,v=new WeakSet,A=({device:u,key:d,create:i})=>{if(v.has(u))throw new Error("Cannot create WebGPU resources with a lost device");let h=P.get(u);if(!h){h=new Map,P.set(u,h);const t=h;u.lost.then(()=>{v.add(u),t.clear(),P.delete(u)})}if(h.has(d))return h.get(d);const E=i();return h.set(d,E),E},_=`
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
`,G=(u,d)=>{const i=u.getContext("webgpu");if(!i)throw new Error(`WebGPU is not available for the ${d} effect`);return{context:i,label:d,resources:null}},n=u=>{u.resources?.source?.texture.destroy(),u.resources?.uniforms.destroy(),u.resources?.auxiliary?.texture.destroy(),u.resources=null,u.context.unconfigure()},s=({state:u,source:d,device:i,shader:h,uniformData:E},t=null)=>{const S=t?.sourceFilter??"linear",a=t?.auxiliaryTexture??null,T="displayWidth"in d?d.displayWidth:"videoWidth"in d?d.videoWidth:"naturalWidth"in d?d.naturalWidth:typeof d.width=="number"?d.width:d.width.baseVal.value,y="displayHeight"in d?d.displayHeight:"videoHeight"in d?d.videoHeight:"naturalHeight"in d?d.naturalHeight:typeof d.height=="number"?d.height:d.height.baseVal.value,F=Math.max(16,Math.ceil(E.byteLength/16)*16);if(u.resources&&(u.resources.device!==i||u.resources.shader!==h||u.resources.uniformBufferSize!==F||u.resources.sourceFilter!==S||(u.resources.auxiliary?.width??null)!==(a?.width??null)||(u.resources.auxiliary?.height??null)!==(a?.height??null)||(u.resources.auxiliary?.format??null)!==(a?.format??null))&&n(u),!u.resources){const b=navigator.gpu.getPreferredCanvasFormat();u.context.configure({device:i,format:b,alphaMode:"premultiplied"});const U=A({device:i,key:JSON.stringify(["single-pass",h,b,S,a?.format??null]),create:()=>{const L=i.createShaderModule({code:h,label:u.label}),D=i.createBindGroupLayout({entries:[...a?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:a.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),N=i.createRenderPipeline({label:u.label,layout:i.createPipelineLayout({bindGroupLayouts:[D]}),vertex:{module:L,entryPoint:"vertex"},fragment:{module:L,entryPoint:"fragment",targets:[{format:b}]},primitive:{topology:"triangle-list"}}),X=i.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:S,minFilter:S});return{pipeline:N,sampler:X,bindGroupLayout:D}}}),R=i.createBuffer({size:F,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),I=a?{texture:i.createTexture({size:[a.width,a.height],format:a.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:a.width,height:a.height,format:a.format,uploadedData:null}:null;u.resources={device:i,shader:h,uniformBufferSize:F,sourceFilter:S,auxiliary:I,pipeline:U.pipeline,uniforms:R,sampler:U.sampler,bindGroupLayout:U.bindGroupLayout,source:null}}const{resources:g}=u;if(g.source&&(g.source.width!==T||g.source.height!==y)&&(g.source.texture.destroy(),g.source=null),!g.source){const b=i.createTexture({size:[T,y],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),U=i.createBindGroup({layout:g.bindGroupLayout,entries:[...g.auxiliary?[{binding:3,resource:g.auxiliary.texture.createView()}]:[],{binding:0,resource:b.createView()},{binding:1,resource:g.sampler},{binding:2,resource:{buffer:g.uniforms}}]});g.source={texture:b,bindGroup:U,width:T,height:y}}a&&g.auxiliary&&g.auxiliary.uploadedData!==a.data&&(i.queue.writeTexture({texture:g.auxiliary.texture},a.data,{bytesPerRow:a.width*4*a.data.BYTES_PER_ELEMENT},[a.width,a.height]),g.auxiliary.uploadedData=a.data),i.queue.copyExternalImageToTexture({source:d},{texture:g.source.texture,premultipliedAlpha:!0},[T,y]),i.queue.writeBuffer(g.uniforms,0,E);const c=i.createCommandEncoder(),f=c.beginRenderPass({colorAttachments:[{view:u.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});f.setPipeline(g.pipeline),f.setBindGroup(0,g.source.bindGroup),f.draw(3),f.end(),i.queue.submit([c.finish()])}},113(O,B,x){x.d(B,{$h:()=>_,JM:()=>G,NK:()=>v,SB:()=>A});var P=x(9728),v=`
${P.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var secondary: texture_2d<f32>;
`,A=(n,s)=>{const u=n.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${s} effect`);return{context:u,label:s,resources:null}},_=n=>{n.resources?.source?.texture.destroy(),n.resources?.auxiliary?.texture.destroy(),n.resources?.textures.forEach(s=>s.destroy()),n.resources?.passes.forEach(s=>s.uniforms.destroy()),n.resources=null,n.context.unconfigure()},G=({state:n,source:s,width:u,height:d,device:i,passes:h,auxiliarySource:E})=>{if(n.resources&&n.resources.device!==i&&_(n),!n.resources){const c=navigator.gpu.getPreferredCanvasFormat();n.context.configure({device:i,format:c,alphaMode:"premultiplied"});const f=(0,P.JR)({device:i,key:"multipass-layout",create:()=>{const b=i.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}}]}),U=i.createSampler({magFilter:"linear",minFilter:"linear"});return{layout:b,sampler:U}}});n.resources={device:i,format:c,layout:f.layout,sampler:f.sampler,passes:[],textures:[],source:null,auxiliary:null,width:u,height:d}}const t=n.resources,S="displayWidth"in s?s.displayWidth:"videoWidth"in s?s.videoWidth:"naturalWidth"in s?s.naturalWidth:typeof s.width=="number"?s.width:s.width.baseVal.value,a="displayHeight"in s?s.displayHeight:"videoHeight"in s?s.videoHeight:"naturalHeight"in s?s.naturalHeight:typeof s.height=="number"?s.height:s.height.baseVal.value;t.source&&(t.source.width!==S||t.source.height!==a)&&(t.source.texture.destroy(),t.source=null),t.source||(t.source={width:S,height:a,texture:i.createTexture({size:[S,a],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),i.queue.copyExternalImageToTexture({source:s},{texture:t.source.texture,premultipliedAlpha:!0},[S,a]),t.auxiliary&&(!E||t.auxiliary.width!==E.width||t.auxiliary.height!==E.height)&&(t.auxiliary.texture.destroy(),t.auxiliary=null),E&&(t.auxiliary||(t.auxiliary={width:E.width,height:E.height,texture:i.createTexture({size:[E.width,E.height],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),i.queue.copyExternalImageToTexture({source:E},{texture:t.auxiliary.texture,premultipliedAlpha:!0},[E.width,E.height])),(t.width!==u||t.height!==d)&&(t.textures.forEach(c=>c.destroy()),t.textures.length=0,t.width=u,t.height=d);const T=h.map((c,f)=>f);for(let c=0;c<h.length;c++)for(const f of[h[c].source,h[c].secondary])f>=0&&(T[f]=c);const y=[],F=[];for(let c=0;c<h.length-1;c++){let f=F.findIndex(b=>b<c);f===-1&&(f=F.length),F[f]=T[c],y.push(f)}for(;t.textures.length<F.length;)t.textures.push(i.createTexture({size:[u,d],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}));for(;t.textures.length>F.length;)t.textures.pop()?.destroy();for(;t.passes.length>h.length;)t.passes.pop()?.uniforms.destroy();const g=i.createCommandEncoder();for(let c=0;c<h.length;c++){const f=h[c],b=c===h.length-1?t.format:"rgba8unorm",U=Math.max(16,Math.ceil(f.uniforms.byteLength/16)*16);let R=t.passes[c];if(!R||R.shader!==f.shader||R.size!==U||R.format!==b){R?.uniforms.destroy();const D=(0,P.JR)({device:i,key:JSON.stringify(["multipass-pipeline",f.shader,b]),create:()=>{const N=i.createShaderModule({code:f.shader,label:n.label});return i.createRenderPipeline({label:n.label,layout:i.createPipelineLayout({bindGroupLayouts:[t.layout]}),vertex:{module:N,entryPoint:"vertex"},fragment:{module:N,entryPoint:"fragment",targets:[{format:b}]},primitive:{topology:"triangle-list"}})}});R={shader:f.shader,size:U,format:b,pipeline:D,uniforms:i.createBuffer({size:U,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},t.passes[c]=R}i.queue.writeBuffer(R.uniforms,0,f.uniforms);const I=i.createBindGroup({layout:t.layout,entries:[{binding:0,resource:(f.source===-1?t.source.texture:t.textures[y[f.source]]).createView()},{binding:1,resource:t.sampler},{binding:2,resource:{buffer:R.uniforms}},{binding:3,resource:(f.secondary===-2&&t.auxiliary?t.auxiliary.texture:f.secondary===-1?t.source.texture:t.textures[y[f.secondary]]).createView()}]}),L=g.beginRenderPass({colorAttachments:[{view:(c===h.length-1?n.context.getCurrentTexture():t.textures[y[c]]).createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});L.setPipeline(R.pipeline),L.setBindGroup(0,I),L.draw(3),L.end()}i.queue.submit([g.finish()])}},6064(O,B,x){x.d(B,{j:()=>v});var P=x(113),v=`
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
`},8197(O,B,x){x.d(B,{$j:()=>A,FC:()=>d,HQ:()=>G,J:()=>s,Oj:()=>t,PQ:()=>v,XP:()=>h,Xb:()=>u,cz:()=>E,n7:()=>_,y0:()=>n,yk:()=>i,zp:()=>S});var P=x(4075),v=1,A=0,_=0,G={type:"number",min:0,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},n={type:"number",min:0,step:.01,default:v,description:"Amount",hiddenFromList:!1},s={type:"number",min:-1,max:1,step:.01,default:A,description:"Amount",hiddenFromList:!1},u={type:"rotation-degrees",step:1,default:_,description:"Degrees"},d=(a,T)=>{a!==void 0&&(0,P.c1)(a,T)},i=(a,T)=>{if(a<0)throw new TypeError(`"${T}" must be >= 0, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${T}" must be <= 1, but got ${JSON.stringify(a)}`)},h=(a,T)=>{if(a<0)throw new TypeError(`"${T}" must be >= 0, but got ${JSON.stringify(a)}`)},E=(a,T)=>{if(a<-1)throw new TypeError(`"${T}" must be >= -1, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${T}" must be <= 1, but got ${JSON.stringify(a)}`)},t=a=>Math.max(0,Math.min(255,a)),S=(a,T)=>{a.clearRect(0,0,1,1),a.fillStyle=T,a.fillRect(0,0,1,1);const{data:y}=a.getImageData(0,0,1,1);return[y[0],y[1],y[2],y[3]]}},8564(O,B,x){x.r(B),x.d(B,{radialProgressiveBlur:()=>J});var P=x(9728),v=x(113),A=x(6064),_=x(8197),G=x(4075),n=x(3947),s=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,u=e=>`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uTexelSize;
uniform vec2 uCenter;
uniform float uWidth;
uniform float uHeight;
uniform float uRotation;
uniform float uStart;
uniform float uStartBlur;
uniform float uEndBlur;

const int MIN_KERNEL_HALF = 4;
const int MAX_KERNEL_HALF = 32;
const float TARGET_SAMPLE_DISTANCE_PX = 2.0;
const vec2 DIRECTION = ${e==="horizontal"?"vec2(1.0, 0.0)":"vec2(0.0, 1.0)"};

float progressiveRadius(vec2 uv) {
	vec2 radii = vec2(uWidth / uTexelSize.x, uHeight / uTexelSize.y) * 0.5;

	if (radii.x <= 0.0000001 || radii.y <= 0.0000001) {
		return max(0.0, uStartBlur);
	}

	vec2 delta = (uv - uCenter) / uTexelSize;
	float angle = radians(uRotation);
	float c = cos(angle);
	float s = sin(angle);
	vec2 local = vec2(
		c * delta.x + s * delta.y,
		-s * delta.x + c * delta.y
	);
	float ellipseProgress = clamp(length(local / radii), 0.0, 1.0);
	float distance = 1.0 - uStart;
	float progress = abs(distance) <= 0.0000001
		? step(uStart, ellipseProgress)
		: clamp((ellipseProgress - uStart) / distance, 0.0, 1.0);
	return max(0.0, mix(uStartBlur, uEndBlur, progress));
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
`,{createWebGL2ContextError:d}=n.Internals,i=(e,r,m)=>{const l=e.createShader(r);if(!l)throw new Error("Failed to create WebGL shader");if(e.shaderSource(l,m),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)){const p=e.getShaderInfoLog(l);throw e.deleteShader(l),new Error(`Radial progressive blur shader compile failed: ${p??"(no log)"}`)}return l},h=(e,r,m)=>{const l=e.createProgram();if(!l)throw new Error("Failed to create WebGL program");if(e.attachShader(l,r),e.attachShader(l,m),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){const p=e.getProgramInfoLog(l);throw e.deleteProgram(l),new Error(`Radial progressive blur program link failed: ${p??"(no log)"}`)}return l},E=(e,r,m)=>{const l=i(e,e.VERTEX_SHADER,r),p=i(e,e.FRAGMENT_SHADER,m),w=h(e,l,p);return e.deleteShader(l),e.deleteShader(p),w},t=(e,r)=>({uSource:e.getUniformLocation(r,"uSource"),uTexelSize:e.getUniformLocation(r,"uTexelSize"),uCenter:e.getUniformLocation(r,"uCenter"),uWidth:e.getUniformLocation(r,"uWidth"),uHeight:e.getUniformLocation(r,"uHeight"),uRotation:e.getUniformLocation(r,"uRotation"),uStart:e.getUniformLocation(r,"uStart"),uStartBlur:e.getUniformLocation(r,"uStartBlur"),uEndBlur:e.getUniformLocation(r,"uEndBlur")}),S=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},a=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw d("radial progressive blur effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const m=E(r,s,u("horizontal")),l=E(r,s,u("vertical")),p=r.createVertexArray();if(!p)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(p);const w=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),o=r.createBuffer();if(!o)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,o),r.bufferData(r.ARRAY_BUFFER,w,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const W=S(r),M=S(r),C=r.createFramebuffer();if(!C)throw new Error("Failed to create WebGL framebuffer");const H=Math.max(1,e.width),$=Math.max(1,e.height);r.bindTexture(r.TEXTURE_2D,M),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,H,$,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,C),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,M,0);const K=r.checkFramebufferStatus(r.FRAMEBUFFER);if(r.bindFramebuffer(r.FRAMEBUFFER,null),K!==r.FRAMEBUFFER_COMPLETE)throw new Error(`Radial progressive blur framebuffer incomplete: 0x${K.toString(16)}`);return{gl:r,programHorizontal:m,programVertical:l,vao:p,vbo:o,textureSource:W,textureIntermediate:M,framebuffer:C,horizontal:t(r,m),vertical:t(r,l)}},T=e=>{const{gl:r,programHorizontal:m,programVertical:l,vao:p,vbo:w,textureSource:o,textureIntermediate:W,framebuffer:M}=e;r.deleteFramebuffer(M),r.deleteTexture(o),r.deleteTexture(W),r.deleteBuffer(w),r.deleteProgram(m),r.deleteProgram(l),r.deleteVertexArray(p)},y=({gl:e,textureSource:r,textureIntermediate:m,source:l,width:p,height:w,flipSourceY:o})=>{e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o),e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,l),e.bindTexture(e.TEXTURE_2D,m),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,p,w,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null)},F=({gl:e,uniforms:r,width:m,height:l,params:p})=>{r.uSource&&e.uniform1i(r.uSource,0),r.uTexelSize&&e.uniform2f(r.uTexelSize,1/m,1/l),r.uCenter&&e.uniform2f(r.uCenter,p.center[0],p.center[1]),r.uWidth&&e.uniform1f(r.uWidth,p.width),r.uHeight&&e.uniform1f(r.uHeight,p.height),r.uRotation&&e.uniform1f(r.uRotation,p.rotation),r.uStart&&e.uniform1f(r.uStart,p.start),r.uStartBlur&&e.uniform1f(r.uStartBlur,p.startBlur),r.uEndBlur&&e.uniform1f(r.uEndBlur,p.endBlur)},g=e=>{const{gl:r,vao:m}=e;r.bindVertexArray(m),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)},c=({state:e,source:r,width:m,height:l,params:p,flipSourceY:w})=>{const{gl:o,programHorizontal:W,programVertical:M,textureSource:C,textureIntermediate:H,framebuffer:$}=e;o.viewport(0,0,m,l),y({gl:o,textureSource:C,textureIntermediate:H,source:r,width:m,height:l,flipSourceY:w}),o.clearColor(0,0,0,0),o.bindFramebuffer(o.FRAMEBUFFER,$),o.clear(o.COLOR_BUFFER_BIT),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,C),o.useProgram(W),F({gl:o,uniforms:e.horizontal,width:m,height:l,params:p}),g(e),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clear(o.COLOR_BUFFER_BIT),o.bindTexture(o.TEXTURE_2D,H),o.useProgram(M),F({gl:o,uniforms:e.vertical,width:m,height:l,params:p}),g(e),o.bindTexture(o.TEXTURE_2D,null),o.useProgram(null)},{createEffect:f}=n.Internals,b=[.5,.5],U=1,R=1,I=0,L=0,D=0,N=50,X={center:{type:"uv-coordinate",min:-1,max:2,step:.01,default:b,description:"Center",visual:{type:"ellipse",width:"width",height:"height",rotation:"rotation",innerScale:"start"}},width:{type:"number",min:0,step:.01,default:U,description:"Width",hiddenFromList:!1},height:{type:"number",min:0,step:.01,default:R,description:"Height",hiddenFromList:!1},rotation:{type:"rotation-degrees",step:1,default:I,description:"Rotation"},start:{type:"number",min:0,max:1,step:.01,default:L,description:"Start",hiddenFromList:!1},startBlur:{type:"number",min:0,max:200,step:1,default:D,description:"Start blur",hiddenFromList:!1},endBlur:{type:"number",min:0,max:200,step:1,default:N,description:"End blur",hiddenFromList:!1}},V=e=>Math.max(0,e),z=e=>({center:[...e.center??b],width:e.width??U,height:e.height??R,rotation:e.rotation??I,start:e.start??L,startBlur:V(e.startBlur??D),endBlur:V(e.endBlur??N)}),k=(e,r)=>{if(e!==void 0&&(!Array.isArray(e)||e.length!==2||e.some(m=>typeof m!="number"||!Number.isFinite(m))))throw new TypeError(`"${r}" must be a [number, number] tuple`)},j=e=>{(0,G.db)(e,"Radial progressive blur"),k(e.center,"center"),(0,_.FC)(e.width,"width"),(0,_.FC)(e.height,"height"),(0,_.FC)(e.rotation,"rotation"),(0,_.XP)(e.width??U,"width"),(0,_.XP)(e.height??R,"height"),(0,_.FC)(e.start,"start"),(0,_.yk)(e.start??L,"start"),(0,_.FC)(e.startBlur,"startBlur"),(0,_.FC)(e.endBlur,"endBlur")},J=f({type:"dev.remotion.effects.radialProgressiveBlur",label:"radialProgressiveBlur()",documentationLink:"https://www.remotion.dev/docs/effects/radial-progressive-blur",calculateKey:e=>{const r=z(e);return`radial-progressive-blur-${r.center.join(":")}-${r.width}-${r.height}-${r.rotation}-${r.start}-${r.startBlur}-${r.endBlur}`},implementations:{webgpu:n.Internals.createEffectImplementation({setup:e=>(0,v.SB)(e,"radial-progressive-blur"),apply:({source:e,width:r,height:m,params:l,state:p,gpuDevice:w})=>{if(!w)throw new Error("A WebGPU device is required for this effect");const o=z(l);(0,v.JM)({auxiliarySource:null,state:p,source:e,width:r,height:m,device:w,passes:[{shader:A.j,uniforms:new Float32Array([r,m,1,0,0,2,o.startBlur,o.endBlur,...o.center,o.width,o.height,o.rotation,o.start,0,0]),source:-1,secondary:-1},{shader:A.j,uniforms:new Float32Array([r,m,0,1,0,2,o.startBlur,o.endBlur,...o.center,o.width,o.height,o.rotation,o.start,0,0]),source:0,secondary:-1}]})},cleanup:v.$h}),webgl2:n.Internals.createEffectImplementation({setup:e=>a(e),apply:({source:e,width:r,height:m,params:l,state:p,flipSourceY:w})=>{const o=z(l);c({state:p,source:e,width:r,height:m,params:o,flipSourceY:w})},cleanup:e=>T(e)})},schema:X,validateParams:j})}}]);
