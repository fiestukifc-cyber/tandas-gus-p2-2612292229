"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[1927],{1927(D,T,p){p.r(T),p.d(T,{flannel:()=>U});var x=p(9728),E=p(7525),m=p(8197),y=p(4075),b=p(3947),l=`
${x.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {
 geometry: vec4f,
 values: vec4f,
 base: vec4f,
 stripe: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}
fn stripe(coordinate: f32, center: f32, width: f32, softness: f32) -> f32 {
 let distanceFromCenter = abs(fract(coordinate) - center);
 let halfWidth = width * 0.5;
 return 1.0 - smoothstep(halfWidth, halfWidth + softness, distanceFromCenter);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let source = sampleSource(vUv);
 if (source.a <= 0.001 || params.geometry.z <= 0.0) { return source; }
 let pixel = vec2f(input.position.x, params.geometry.y - input.position.y);
 let plaid = pixel / max(params.geometry.w, 0.001);
 let edge = mix(0.002, 0.08, params.values.x);
 let verticalWide = stripe(plaid.x, 0.5, 0.34, edge);
 let horizontalWide = stripe(plaid.y, 0.5, 0.34, edge);
 let verticalFine = stripe(plaid.x * 2.0, 0.5, 0.07, edge * 0.5);
 let horizontalFine = stripe(plaid.y * 2.0, 0.5, 0.07, edge * 0.5);
 let bands = max(max(verticalWide, horizontalWide), max(verticalFine, horizontalFine) * 0.72);
 let crossing = max(verticalWide * horizontalWide, verticalFine * horizontalFine);
 let threadX = 0.5 + 0.5 * sin(pixel.x * 3.14159265);
 let threadY = 0.5 + 0.5 * sin(pixel.y * 3.14159265);
 let weave = (threadX - 0.5) * (threadY - 0.5) * 0.12;
 let sourceRgb = source.rgb / source.a;
 let luminance = dot(sourceRgb, vec3f(0.2126, 0.7152, 0.0722));
 var plaidColor = mix(params.base.rgb, params.stripe.rgb, bands * params.stripe.a);
 plaidColor = mix(plaidColor, params.stripe.rgb * 0.72, crossing * params.stripe.a);
 plaidColor *= mix(0.58, 1.18, luminance) + weave;
 let result = mix(sourceRgb, clamp(plaidColor, vec3f(0), vec3f(1)), params.geometry.z);
 return vec4f(result * source.a, source.a);

}
`,{createEffect:c,createWebGL2ContextError:i}=b.Internals,a=.7,s=96,h=.18,C="#c92f3d",w="#241015",A={amount:{type:"number",min:0,max:1,step:.01,default:a,description:"Amount",hiddenFromList:!1},size:{type:"number",min:1,max:500,step:1,default:s,description:"Pattern size",hiddenFromList:!1},softness:{type:"number",min:0,max:1,step:.01,default:h,description:"Softness",hiddenFromList:!1},baseColor:{type:"color",default:C,description:"Base color"},stripeColor:{type:"color",default:w,description:"Stripe color"}},t=o=>({amount:o.amount??a,size:o.size??s,softness:o.softness??h,baseColor:o.baseColor??C,stripeColor:o.stripeColor??w}),g=o=>{(0,y.db)(o,"Flannel"),(0,m.FC)(o.amount,"amount"),(0,m.FC)(o.size,"size"),(0,m.FC)(o.softness,"softness"),(0,y.gu)(o.baseColor,"baseColor"),(0,y.gu)(o.stripeColor,"stripeColor");const e=t(o);if((0,m.yk)(e.amount,"amount"),(0,m.yk)(e.softness,"softness"),e.size<=0)throw new TypeError(`"size" must be greater than 0, but got ${JSON.stringify(e.size)}`)},S=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,L=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uAmount;
uniform float uSize;
uniform float uSoftness;
uniform vec4 uBaseColor;
uniform vec4 uStripeColor;

float stripe(float coordinate, float center, float width, float softness) {
	float distanceFromCenter = abs(fract(coordinate) - center);
	float halfWidth = width * 0.5;
	return 1.0 - smoothstep(halfWidth, halfWidth + softness, distanceFromCenter);
}

void main() {
	vec4 source = texture(uSource, vUv);
	if (source.a <= 0.001 || uAmount <= 0.0) {
		fragColor = source;
		return;
	}

	vec2 pixel = gl_FragCoord.xy;
	vec2 plaid = pixel / max(uSize, 0.001);
	float edge = mix(0.002, 0.08, uSoftness);

	float verticalWide = stripe(plaid.x, 0.5, 0.34, edge);
	float horizontalWide = stripe(plaid.y, 0.5, 0.34, edge);
	float verticalFine = stripe(plaid.x * 2.0, 0.5, 0.07, edge * 0.5);
	float horizontalFine = stripe(plaid.y * 2.0, 0.5, 0.07, edge * 0.5);
	float bands = max(max(verticalWide, horizontalWide), max(verticalFine, horizontalFine) * 0.72);
	float crossing = max(verticalWide * horizontalWide, verticalFine * horizontalFine);

	float threadX = 0.5 + 0.5 * sin(pixel.x * 3.14159265);
	float threadY = 0.5 + 0.5 * sin(pixel.y * 3.14159265);
	float weave = (threadX - 0.5) * (threadY - 0.5) * 0.12;

	vec3 sourceRgb = source.rgb / source.a;
	float luminance = dot(sourceRgb, vec3(0.2126, 0.7152, 0.0722));
	vec3 plaidColor = mix(uBaseColor.rgb, uStripeColor.rgb, bands * uStripeColor.a);
	plaidColor = mix(plaidColor, uStripeColor.rgb * 0.72, crossing * uStripeColor.a);
	plaidColor *= mix(0.58, 1.18, luminance) + weave;
	vec3 result = mix(sourceRgb, clamp(plaidColor, 0.0, 1.0), uAmount);

	fragColor = vec4(result * source.a, source.a);
}
`,u=(o,e,v)=>{const f=o.createShader(e);if(!f)throw new Error("Failed to create WebGL shader");if(o.shaderSource(f,v),o.compileShader(f),!o.getShaderParameter(f,o.COMPILE_STATUS)){const r=o.getShaderInfoLog(f);throw o.deleteShader(f),new Error(`Flannel shader compile failed: ${r??"(no log)"}`)}return f},G=o=>{const e=o.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw i("flannel effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const v=u(e,e.VERTEX_SHADER,S),f=u(e,e.FRAGMENT_SHADER,L),r=e.createProgram();if(!r)throw new Error("Failed to create WebGL program");if(e.attachShader(r,v),e.attachShader(r,f),e.linkProgram(r),e.deleteShader(v),e.deleteShader(f),!e.getProgramParameter(r,e.LINK_STATUS)){const B=e.getProgramInfoLog(r);throw e.deleteProgram(r),new Error(`Flannel program link failed: ${B??"(no log)"}`)}const R=e.createVertexArray(),d=e.createBuffer();if(!R||!d)throw new Error("Failed to create WebGL geometry");e.bindVertexArray(R),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW);const _=e.getAttribLocation(r,"aPos"),F=e.getAttribLocation(r,"aUv");e.enableVertexAttribArray(_),e.vertexAttribPointer(_,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(F),e.vertexAttribPointer(F,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const n=e.createTexture();if(!n)throw new Error("Failed to create WebGL texture");e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null);const O=document.createElement("canvas");O.width=1,O.height=1;const W=O.getContext("2d",{willReadFrequently:!0});if(!W)throw new Error("Failed to acquire 2D context for color parsing");return{gl:e,program:r,vao:R,vbo:d,texture:n,uSource:e.getUniformLocation(r,"uSource"),uResolution:e.getUniformLocation(r,"uResolution"),uAmount:e.getUniformLocation(r,"uAmount"),uSize:e.getUniformLocation(r,"uSize"),uSoftness:e.getUniformLocation(r,"uSoftness"),uBaseColor:e.getUniformLocation(r,"uBaseColor"),uStripeColor:e.getUniformLocation(r,"uStripeColor"),colorCtx:W,cachedBaseColor:"",cachedBaseColorRgba:[0,0,0,255],cachedStripeColor:"",cachedStripeColorRgba:[0,0,0,255]}},P=o=>[o[0]/255,o[1]/255,o[2]/255,o[3]/255],U=c({type:"dev.remotion.effects.flannel",label:"flannel()",documentationLink:"https://www.remotion.dev/docs/effects/flannel",calculateKey:o=>{const e=t(o);return`flannel-${e.amount}-${e.size}-${e.softness}-${e.baseColor}-${e.stripeColor}`},implementations:{webgpu:b.Internals.createEffectImplementation({setup:o=>(0,E.o)(o,"flannel"),apply:({source:o,width:e,height:v,params:f,state:r,gpuDevice:R})=>{if(!R)throw new Error("A WebGPU device is required for the flannel effect");const d=t(f),_=(0,E.B)(r,[d.baseColor,d.stripeColor]),F=new Float32Array([e,v,d.amount,d.size,d.softness,0,0,0,_[0]/255,_[1]/255,_[2]/255,_[3]/255,_[4]/255,_[5]/255,_[6]/255,_[7]/255]);(0,x.UI)({state:r,source:o,width:e,height:v,device:R,shader:l,uniformData:F})},cleanup:x.Gl}),webgl2:b.Internals.createEffectImplementation({setup:G,apply:({source:o,width:e,height:v,params:f,state:r,flipSourceY:R})=>{const d=t(f);r.cachedBaseColor!==d.baseColor&&(r.cachedBaseColor=d.baseColor,r.cachedBaseColorRgba=(0,m.zp)(r.colorCtx,d.baseColor)),r.cachedStripeColor!==d.stripeColor&&(r.cachedStripeColor=d.stripeColor,r.cachedStripeColorRgba=(0,m.zp)(r.colorCtx,d.stripeColor));const _=P(r.cachedBaseColorRgba),F=P(r.cachedStripeColorRgba),{gl:n}=r;n.viewport(0,0,e,v),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.useProgram(r.program),n.bindVertexArray(r.vao),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,r.texture),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,o),r.uSource&&n.uniform1i(r.uSource,0),r.uResolution&&n.uniform2f(r.uResolution,e,v),r.uAmount&&n.uniform1f(r.uAmount,d.amount),r.uSize&&n.uniform1f(r.uSize,d.size),r.uSoftness&&n.uniform1f(r.uSoftness,d.softness),r.uBaseColor&&n.uniform4f(r.uBaseColor,..._),r.uStripeColor&&n.uniform4f(r.uStripeColor,...F),n.drawArrays(n.TRIANGLE_STRIP,0,4),n.bindVertexArray(null),n.bindTexture(n.TEXTURE_2D,null),n.useProgram(null)},cleanup:({gl:o,program:e,vao:v,vbo:f,texture:r})=>{o.deleteTexture(r),o.deleteBuffer(f),o.deleteProgram(e),o.deleteVertexArray(v)}})},schema:A,validateParams:g})},4075(D,T,p){p.d(T,{b3:()=>m,c1:()=>E,db:()=>x,fX:()=>b,gu:()=>y});var x=(l,c)=>{if(l===null||typeof l!="object")throw new TypeError(`${c} effect requires a parameters object, but got ${JSON.stringify(l)}`)},E=(l,c)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${c}" must be a finite number, but got ${JSON.stringify(l)}`)},m=(l,c)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${c}" must be a non-empty string, but got ${JSON.stringify(l)}`)},y=(l,c)=>{l!==void 0&&m(l,c)},b=(l,c)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${c}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(D,T,p){p.d(T,{DS:()=>b,Gl:()=>l,JR:()=>m,UI:()=>c,fH:()=>y});var x=new WeakMap,E=new WeakSet,m=({device:i,key:a,create:s})=>{if(E.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let h=x.get(i);if(!h){h=new Map,x.set(i,h);const w=h;i.lost.then(()=>{E.add(i),w.clear(),x.delete(i)})}if(h.has(a))return h.get(a);const C=s();return h.set(a,C),C},y=`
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
`,b=(i,a)=>{const s=i.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:s,label:a,resources:null}},l=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},c=({state:i,source:a,device:s,shader:h,uniformData:C},w=null)=>{const A=w?.sourceFilter??"linear",t=w?.auxiliaryTexture??null,g="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,S="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value,L=Math.max(16,Math.ceil(C.byteLength/16)*16);if(i.resources&&(i.resources.device!==s||i.resources.shader!==h||i.resources.uniformBufferSize!==L||i.resources.sourceFilter!==A||(i.resources.auxiliary?.width??null)!==(t?.width??null)||(i.resources.auxiliary?.height??null)!==(t?.height??null)||(i.resources.auxiliary?.format??null)!==(t?.format??null))&&l(i),!i.resources){const U=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:s,format:U,alphaMode:"premultiplied"});const o=m({device:s,key:JSON.stringify(["single-pass",h,U,A,t?.format??null]),create:()=>{const f=s.createShaderModule({code:h,label:i.label}),r=s.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),R=s.createRenderPipeline({label:i.label,layout:s.createPipelineLayout({bindGroupLayouts:[r]}),vertex:{module:f,entryPoint:"vertex"},fragment:{module:f,entryPoint:"fragment",targets:[{format:U}]},primitive:{topology:"triangle-list"}}),d=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:A,minFilter:A});return{pipeline:R,sampler:d,bindGroupLayout:r}}}),e=s.createBuffer({size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),v=t?{texture:s.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;i.resources={device:s,shader:h,uniformBufferSize:L,sourceFilter:A,auxiliary:v,pipeline:o.pipeline,uniforms:e,sampler:o.sampler,bindGroupLayout:o.bindGroupLayout,source:null}}const{resources:u}=i;if(u.source&&(u.source.width!==g||u.source.height!==S)&&(u.source.texture.destroy(),u.source=null),!u.source){const U=s.createTexture({size:[g,S],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),o=s.createBindGroup({layout:u.bindGroupLayout,entries:[...u.auxiliary?[{binding:3,resource:u.auxiliary.texture.createView()}]:[],{binding:0,resource:U.createView()},{binding:1,resource:u.sampler},{binding:2,resource:{buffer:u.uniforms}}]});u.source={texture:U,bindGroup:o,width:g,height:S}}t&&u.auxiliary&&u.auxiliary.uploadedData!==t.data&&(s.queue.writeTexture({texture:u.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),u.auxiliary.uploadedData=t.data),s.queue.copyExternalImageToTexture({source:a},{texture:u.source.texture,premultipliedAlpha:!0},[g,S]),s.queue.writeBuffer(u.uniforms,0,C);const G=s.createCommandEncoder(),P=G.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});P.setPipeline(u.pipeline),P.setBindGroup(0,u.source.bindGroup),P.draw(3),P.end(),s.queue.submit([G.finish()])}},7525(D,T,p){p.d(T,{B:()=>y,o:()=>m});var x=p(9728),E=p(8197),m=(b,l)=>{const c=document.createElement("canvas");c.width=1,c.height=1;const i=c.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,x.DS)(b,l),colorContext:i,colors:null}},y=(b,l)=>{const c=JSON.stringify(l);if(b.colors?.key===c)return b.colors.data;const i=new Uint8Array(l.length*4);for(let a=0;a<l.length;a++)i.set((0,E.zp)(b.colorContext,l[a]),a*4);return b.colors={key:c,data:i},i}},8197(D,T,p){p.d(T,{$j:()=>m,FC:()=>a,HQ:()=>b,J:()=>c,Oj:()=>w,PQ:()=>E,XP:()=>h,Xb:()=>i,cz:()=>C,n7:()=>y,y0:()=>l,yk:()=>s,zp:()=>A});var x=p(4075),E=1,m=0,y=0,b={type:"number",min:0,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:E,description:"Amount",hiddenFromList:!1},c={type:"number",min:-1,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:y,description:"Degrees"},a=(t,g)=>{t!==void 0&&(0,x.c1)(t,g)},s=(t,g)=>{if(t<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(t)}`)},h=(t,g)=>{if(t<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(t)}`)},C=(t,g)=>{if(t<-1)throw new TypeError(`"${g}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(t)}`)},w=t=>Math.max(0,Math.min(255,t)),A=(t,g)=>{t.clearRect(0,0,1,1),t.fillStyle=g,t.fillRect(0,0,1,1);const{data:S}=t.getImageData(0,0,1,1);return[S[0],S[1],S[2],S[3]]}}}]);
