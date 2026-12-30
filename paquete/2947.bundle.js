"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[2947],{4075(N,A,h){h.d(A,{b3:()=>_,c1:()=>g,db:()=>E,fX:()=>U,gu:()=>v});var E=(l,m)=>{if(l===null||typeof l!="object")throw new TypeError(`${m} effect requires a parameters object, but got ${JSON.stringify(l)}`)},g=(l,m)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${m}" must be a finite number, but got ${JSON.stringify(l)}`)},_=(l,m)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${m}" must be a non-empty string, but got ${JSON.stringify(l)}`)},v=(l,m)=>{l!==void 0&&_(l,m)},U=(l,m)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${m}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(N,A,h){h.d(A,{DS:()=>U,Gl:()=>l,JR:()=>_,UI:()=>m,fH:()=>v});var E=new WeakMap,g=new WeakSet,_=({device:i,key:o,create:s})=>{if(g.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let p=E.get(i);if(!p){p=new Map,E.set(i,p);const y=p;i.lost.then(()=>{g.add(i),y.clear(),E.delete(i)})}if(p.has(o))return p.get(o);const S=s();return p.set(o,S),S},v=`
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
`,U=(i,o)=>{const s=i.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${o} effect`);return{context:s,label:o,resources:null}},l=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},m=({state:i,source:o,device:s,shader:p,uniformData:S},y=null)=>{const P=y?.sourceFilter??"linear",t=y?.auxiliaryTexture??null,f="displayWidth"in o?o.displayWidth:"videoWidth"in o?o.videoWidth:"naturalWidth"in o?o.naturalWidth:typeof o.width=="number"?o.width:o.width.baseVal.value,T="displayHeight"in o?o.displayHeight:"videoHeight"in o?o.videoHeight:"naturalHeight"in o?o.naturalHeight:typeof o.height=="number"?o.height:o.height.baseVal.value,F=Math.max(16,Math.ceil(S.byteLength/16)*16);if(i.resources&&(i.resources.device!==s||i.resources.shader!==p||i.resources.uniformBufferSize!==F||i.resources.sourceFilter!==P||(i.resources.auxiliary?.width??null)!==(t?.width??null)||(i.resources.auxiliary?.height??null)!==(t?.height??null)||(i.resources.auxiliary?.format??null)!==(t?.format??null))&&l(i),!i.resources){const w=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:s,format:w,alphaMode:"premultiplied"});const L=_({device:s,key:JSON.stringify(["single-pass",p,w,P,t?.format??null]),create:()=>{const d=s.createShaderModule({code:p,label:i.label}),u=s.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),a=s.createRenderPipeline({label:i.label,layout:s.createPipelineLayout({bindGroupLayouts:[u]}),vertex:{module:d,entryPoint:"vertex"},fragment:{module:d,entryPoint:"fragment",targets:[{format:w}]},primitive:{topology:"triangle-list"}}),x=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:P,minFilter:P});return{pipeline:a,sampler:x,bindGroupLayout:u}}}),r=s.createBuffer({size:F,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),e=t?{texture:s.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;i.resources={device:s,shader:p,uniformBufferSize:F,sourceFilter:P,auxiliary:e,pipeline:L.pipeline,uniforms:r,sampler:L.sampler,bindGroupLayout:L.bindGroupLayout,source:null}}const{resources:c}=i;if(c.source&&(c.source.width!==f||c.source.height!==T)&&(c.source.texture.destroy(),c.source=null),!c.source){const w=s.createTexture({size:[f,T],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),L=s.createBindGroup({layout:c.bindGroupLayout,entries:[...c.auxiliary?[{binding:3,resource:c.auxiliary.texture.createView()}]:[],{binding:0,resource:w.createView()},{binding:1,resource:c.sampler},{binding:2,resource:{buffer:c.uniforms}}]});c.source={texture:w,bindGroup:L,width:f,height:T}}t&&c.auxiliary&&c.auxiliary.uploadedData!==t.data&&(s.queue.writeTexture({texture:c.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),c.auxiliary.uploadedData=t.data),s.queue.copyExternalImageToTexture({source:o},{texture:c.source.texture,premultipliedAlpha:!0},[f,T]),s.queue.writeBuffer(c.uniforms,0,S);const C=s.createCommandEncoder(),R=C.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});R.setPipeline(c.pipeline),R.setBindGroup(0,c.source.bindGroup),R.draw(3),R.end(),s.queue.submit([C.finish()])}},8197(N,A,h){h.d(A,{$j:()=>_,FC:()=>o,HQ:()=>U,J:()=>m,Oj:()=>y,PQ:()=>g,XP:()=>p,Xb:()=>i,cz:()=>S,n7:()=>v,y0:()=>l,yk:()=>s,zp:()=>P});var E=h(4075),g=1,_=0,v=0,U={type:"number",min:0,max:1,step:.01,default:g,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:g,description:"Amount",hiddenFromList:!1},m={type:"number",min:-1,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:v,description:"Degrees"},o=(t,f)=>{t!==void 0&&(0,E.c1)(t,f)},s=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},p=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`)},S=(t,f)=>{if(t<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},y=t=>Math.max(0,Math.min(255,t)),P=(t,f)=>{t.clearRect(0,0,1,1),t.fillStyle=f,t.fillRect(0,0,1,1);const{data:T}=t.getImageData(0,0,1,1);return[T[0],T[1],T[2],T[3]]}},2947(N,A,h){h.r(A),h.d(A,{scanlines:()=>L});var E=h(9728),g=h(8197),_=h(4075),v=h(3947),{createEffect:U,createWebGL2ContextError:l}=v.Internals,m=.15,i=4,o=1,s=0,p=!1,S={amount:{type:"number",min:0,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},spacing:{type:"number",min:.1,max:100,step:.1,default:i,description:"Spacing",hiddenFromList:!1},thickness:{type:"number",min:0,max:100,step:.1,default:o,description:"Thickness",hiddenFromList:!1},offset:{type:"number",step:.1,default:s,description:"Offset",hiddenFromList:!1},premultiply:{type:"boolean",default:p,description:"Premultiply"}},y=r=>({amount:r.amount??m,spacing:r.spacing??i,thickness:r.thickness??o,offset:r.offset??s,premultiply:r.premultiply??p}),P=(r,e)=>{if(r!==void 0&&typeof r!="boolean")throw new TypeError(`"${e}" must be a boolean, but got ${JSON.stringify(r)}`)},t=(r,e)=>{if(r<=0)throw new TypeError(`"${e}" must be greater than 0, but got ${JSON.stringify(r)}`)},f=r=>{(0,_.db)(r,"Scanlines"),(0,g.FC)(r.amount,"amount"),(0,g.FC)(r.spacing,"spacing"),(0,g.FC)(r.thickness,"thickness"),(0,g.FC)(r.offset,"offset"),P(r.premultiply,"premultiply");const e=y(r);(0,g.yk)(e.amount,"amount"),t(e.spacing,"spacing"),(0,g.XP)(e.thickness,"thickness")},T=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,F=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uAmount;
uniform float uSpacing;
uniform float uThickness;
uniform float uOffset;
uniform bool uPremultiply;

void main() {
	vec4 texColor = texture(uSource, vUv);
	float alpha = texColor.a;

	if (alpha <= 0.001) {
		fragColor = vec4(0.0);
		return;
	}

	if (uAmount <= 0.0 || uThickness <= 0.0) {
		fragColor = texColor;
		return;
	}

	float spacing = max(uSpacing, 0.001);
	float thickness = min(uThickness, spacing);
	float halfThickness = thickness * 0.5;
	float position = mod(gl_FragCoord.y + uOffset, spacing);
	float distanceToLine = min(position, spacing - position);
	float line = 1.0 - smoothstep(halfThickness, halfThickness + 1.0, distanceToLine);
	float dutyCycle = thickness / spacing;
	float signal = line - dutyCycle;

	vec3 rgb = texColor.rgb / alpha;
	vec3 scanlineLayer = uPremultiply ? rgb * signal : vec3(signal);
	rgb = clamp(rgb + scanlineLayer * uAmount, 0.0, 1.0);
	fragColor = vec4(rgb * alpha, alpha);
}
`,c=(r,e,d)=>{const u=r.createShader(e);if(!u)throw new Error("Failed to create WebGL shader");if(r.shaderSource(u,d),r.compileShader(u),!r.getShaderParameter(u,r.COMPILE_STATUS)){const a=r.getShaderInfoLog(u);throw r.deleteShader(u),new Error(`Scanlines shader compile failed: ${a??"(no log)"}`)}return u},C=(r,e,d)=>{const u=r.createProgram();if(!u)throw new Error("Failed to create WebGL program");if(r.attachShader(u,e),r.attachShader(u,d),r.linkProgram(u),!r.getProgramParameter(u,r.LINK_STATUS)){const a=r.getProgramInfoLog(u);throw r.deleteProgram(u),new Error(`Scanlines program link failed: ${a??"(no log)"}`)}return u},R=r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw l("scanlines effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const d=c(e,e.VERTEX_SHADER,T),u=c(e,e.FRAGMENT_SHADER,F),a=C(e,d,u);e.deleteShader(d),e.deleteShader(u);const x=e.createVertexArray();if(!x)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(x);const b=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),n=e.createBuffer();if(!n)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,b,e.STATIC_DRAW);const O=e.getAttribLocation(a,"aPos"),D=e.getAttribLocation(a,"aUv");e.enableVertexAttribArray(O),e.vertexAttribPointer(O,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(D),e.vertexAttribPointer(D,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const G=e.createTexture();if(!G)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,G),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:a,vao:x,vbo:n,texture:G,uSource:e.getUniformLocation(a,"uSource"),uAmount:e.getUniformLocation(a,"uAmount"),uSpacing:e.getUniformLocation(a,"uSpacing"),uThickness:e.getUniformLocation(a,"uThickness"),uOffset:e.getUniformLocation(a,"uOffset"),uPremultiply:e.getUniformLocation(a,"uPremultiply")}},w=`
${E.fH}
struct Params { controls: vec4f, options: vec4f, }
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let texColor = textureSampleLevel(source, sourceSampler, input.uv, 0);
 let alpha = texColor.a;
 if (alpha <= 0.001) { return vec4f(0); }
 if (params.controls.x <= 0.0 || params.controls.z <= 0.0) { return texColor; }
 let spacing = max(params.controls.y, 0.001);
 let thickness = min(params.controls.z, spacing);
 let halfThickness = thickness * 0.5;
 // WebGL fragment coordinates run bottom-to-top.
 let rawPosition = params.options.y - input.position.y + params.controls.w;
 let position = rawPosition - spacing * floor(rawPosition / spacing);
 let distanceToLine = min(position, spacing - position);
 let line = 1.0 - smoothstep(halfThickness, halfThickness + 1.0, distanceToLine);
 let dutyCycle = thickness / spacing;
 let signal = line - dutyCycle;
 let rgb = texColor.rgb / alpha;
 let scanlineLayer = select(vec3f(signal), rgb * signal, params.options.x != 0.0);
 let result = clamp(rgb + scanlineLayer * params.controls.x, vec3f(0), vec3f(1));
 return vec4f(result * alpha, alpha);
}
`,L=U({type:"dev.remotion.effects.scanlines",label:"scanlines()",documentationLink:"https://www.remotion.dev/docs/effects/scanlines",calculateKey:r=>{const e=y(r);return`scanlines-${e.amount}-${e.spacing}-${e.thickness}-${e.offset}-${e.premultiply?1:0}`},implementations:{webgpu:v.Internals.createEffectImplementation({setup:r=>(0,E.DS)(r,"scanlines"),apply:({source:r,width:e,height:d,params:u,state:a,gpuDevice:x})=>{if(!x)throw new Error("A WebGPU device is required for the scanlines effect");const b=y(u);(0,E.UI)({source:r,width:e,height:d,state:a,device:x,shader:w,uniformData:new Float32Array([b.amount,b.spacing,b.thickness,b.offset,b.premultiply?1:0,d,0,0])})},cleanup:E.Gl}),webgl2:v.Internals.createEffectImplementation({setup:r=>R(r),apply:({source:r,width:e,height:d,params:u,state:a,flipSourceY:x})=>{const b=y(u),{gl:n,program:O,texture:D,vao:G}=a;n.viewport(0,0,e,d),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,D),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r),n.useProgram(O),a.uSource&&n.uniform1i(a.uSource,0),a.uAmount&&n.uniform1f(a.uAmount,b.amount),a.uSpacing&&n.uniform1f(a.uSpacing,b.spacing),a.uThickness&&n.uniform1f(a.uThickness,b.thickness),a.uOffset&&n.uniform1f(a.uOffset,b.offset),a.uPremultiply&&n.uniform1i(a.uPremultiply,b.premultiply?1:0),n.bindVertexArray(G),n.drawArrays(n.TRIANGLE_STRIP,0,4),n.bindVertexArray(null),n.bindTexture(n.TEXTURE_2D,null),n.useProgram(null)},cleanup:({gl:r,program:e,vao:d,vbo:u,texture:a})=>{r.deleteTexture(a),r.deleteBuffer(u),r.deleteProgram(e),r.deleteVertexArray(d)}})},schema:S,validateParams:f})}}]);
