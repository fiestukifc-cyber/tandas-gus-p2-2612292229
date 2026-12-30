"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5511],{4075(I,P,m){m.d(P,{b3:()=>b,c1:()=>v,db:()=>h,fX:()=>_,gu:()=>y});var h=(s,p)=>{if(s===null||typeof s!="object")throw new TypeError(`${p} effect requires a parameters object, but got ${JSON.stringify(s)}`)},v=(s,p)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${p}" must be a finite number, but got ${JSON.stringify(s)}`)},b=(s,p)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${p}" must be a non-empty string, but got ${JSON.stringify(s)}`)},y=(s,p)=>{s!==void 0&&b(s,p)},_=(s,p)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${p}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(I,P,m){m.d(P,{DS:()=>_,Gl:()=>s,JR:()=>b,UI:()=>p,fH:()=>y});var h=new WeakMap,v=new WeakSet,b=({device:a,key:o,create:i})=>{if(v.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let c=h.get(a);if(!c){c=new Map,h.set(a,c);const S=c;a.lost.then(()=>{v.add(a),S.clear(),h.delete(a)})}if(c.has(o))return c.get(o);const w=i();return c.set(o,w),w},y=`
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
`,_=(a,o)=>{const i=a.getContext("webgpu");if(!i)throw new Error(`WebGPU is not available for the ${o} effect`);return{context:i,label:o,resources:null}},s=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},p=({state:a,source:o,device:i,shader:c,uniformData:w},S=null)=>{const x=S?.sourceFilter??"linear",t=S?.auxiliaryTexture??null,d="displayWidth"in o?o.displayWidth:"videoWidth"in o?o.videoWidth:"naturalWidth"in o?o.naturalWidth:typeof o.width=="number"?o.width:o.width.baseVal.value,E="displayHeight"in o?o.displayHeight:"videoHeight"in o?o.videoHeight:"naturalHeight"in o?o.naturalHeight:typeof o.height=="number"?o.height:o.height.baseVal.value,F=Math.max(16,Math.ceil(w.byteLength/16)*16);if(a.resources&&(a.resources.device!==i||a.resources.shader!==c||a.resources.uniformBufferSize!==F||a.resources.sourceFilter!==x||(a.resources.auxiliary?.width??null)!==(t?.width??null)||(a.resources.auxiliary?.height??null)!==(t?.height??null)||(a.resources.auxiliary?.format??null)!==(t?.format??null))&&s(a),!a.resources){const A=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:i,format:A,alphaMode:"premultiplied"});const G=b({device:i,key:JSON.stringify(["single-pass",c,A,x,t?.format??null]),create:()=>{const u=i.createShaderModule({code:c,label:a.label}),n=i.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),f=i.createRenderPipeline({label:a.label,layout:i.createPipelineLayout({bindGroupLayouts:[n]}),vertex:{module:u,entryPoint:"vertex"},fragment:{module:u,entryPoint:"fragment",targets:[{format:A}]},primitive:{topology:"triangle-list"}}),C=i.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:x,minFilter:x});return{pipeline:f,sampler:C,bindGroupLayout:n}}}),e=i.createBuffer({size:F,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),r=t?{texture:i.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;a.resources={device:i,shader:c,uniformBufferSize:F,sourceFilter:x,auxiliary:r,pipeline:G.pipeline,uniforms:e,sampler:G.sampler,bindGroupLayout:G.bindGroupLayout,source:null}}const{resources:l}=a;if(l.source&&(l.source.width!==d||l.source.height!==E)&&(l.source.texture.destroy(),l.source=null),!l.source){const A=i.createTexture({size:[d,E],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),G=i.createBindGroup({layout:l.bindGroupLayout,entries:[...l.auxiliary?[{binding:3,resource:l.auxiliary.texture.createView()}]:[],{binding:0,resource:A.createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:l.uniforms}}]});l.source={texture:A,bindGroup:G,width:d,height:E}}t&&l.auxiliary&&l.auxiliary.uploadedData!==t.data&&(i.queue.writeTexture({texture:l.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),l.auxiliary.uploadedData=t.data),i.queue.copyExternalImageToTexture({source:o},{texture:l.source.texture,premultipliedAlpha:!0},[d,E]),i.queue.writeBuffer(l.uniforms,0,w);const O=i.createCommandEncoder(),T=O.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});T.setPipeline(l.pipeline),T.setBindGroup(0,l.source.bindGroup),T.draw(3),T.end(),i.queue.submit([O.finish()])}},8197(I,P,m){m.d(P,{$j:()=>b,FC:()=>o,HQ:()=>_,J:()=>p,Oj:()=>S,PQ:()=>v,XP:()=>c,Xb:()=>a,cz:()=>w,n7:()=>y,y0:()=>s,yk:()=>i,zp:()=>x});var h=m(4075),v=1,b=0,y=0,_={type:"number",min:0,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:v,description:"Amount",hiddenFromList:!1},p={type:"number",min:-1,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:y,description:"Degrees"},o=(t,d)=>{t!==void 0&&(0,h.c1)(t,d)},i=(t,d)=>{if(t<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(t)}`)},c=(t,d)=>{if(t<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(t)}`)},w=(t,d)=>{if(t<-1)throw new TypeError(`"${d}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(t)}`)},S=t=>Math.max(0,Math.min(255,t)),x=(t,d)=>{t.clearRect(0,0,1,1),t.fillStyle=d,t.fillRect(0,0,1,1);const{data:E}=t.getImageData(0,0,1,1);return[E[0],E[1],E[2],E[3]]}},5511(I,P,m){m.r(P),m.d(P,{linearGradient:()=>G});var h=m(9728),v=m(8197),b=m(4075),y=m(3947),_=`
${h.fH}
struct Params { start: vec2f, end: vec2f, startColor: vec4f, endColor: vec4f, amount: f32, padding1: f32, padding2: f32, padding3: f32 }
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

fn gradientProgress(uv: vec2f) -> f32 {
  let gradient = params.end - params.start;
  let gradientLengthSq = dot(gradient, gradient);
  if (gradientLengthSq <= 0.0000001) { return 0.0; }
  return clamp(dot(uv - params.start, gradient) / gradientLengthSq, 0.0, 1.0);
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let color = mix(params.startColor, params.endColor, gradientProgress(input.uv));
  return vec4f(color.rgb * color.a, color.a);
}
`,{createEffect:s,createWebGL2ContextError:p}=y.Internals,a=[0,.5],o=[1,.5],i="#000000",c="#ffffff",w={start:{type:"uv-coordinate",min:-1,max:2,step:.01,default:a,description:"Start",visual:{type:"line",to:"end"}},end:{type:"uv-coordinate",min:-1,max:2,step:.01,default:o,description:"End"},startColor:{type:"color",default:i,description:"Start color"},endColor:{type:"color",default:c,description:"End color"}},S=e=>({start:[...e.start??a],end:[...e.end??o],startColor:e.startColor??i,endColor:e.endColor??c}),x=(e,r)=>{if(e!==void 0&&(!Array.isArray(e)||e.length!==2||e.some(u=>typeof u!="number"||!Number.isFinite(u))))throw new TypeError(`"${r}" must be a [number, number] tuple`)},t=e=>{(0,b.db)(e,"Linear gradient"),x(e.start,"start"),x(e.end,"end"),(0,b.gu)(e.startColor,"startColor"),(0,b.gu)(e.endColor,"endColor")},d=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,E=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uStart;
uniform vec2 uEnd;
uniform vec4 uStartColor;
uniform vec4 uEndColor;

float gradientProgress(vec2 uv) {
	vec2 gradient = uEnd - uStart;
	float gradientLengthSq = dot(gradient, gradient);
	if (gradientLengthSq <= 0.0000001) {
		return 0.0;
	}

	return clamp(dot(uv - uStart, gradient) / gradientLengthSq, 0.0, 1.0);
}

void main() {
	vec2 publicUv = vec2(vUv.x, 1.0 - vUv.y);
	vec4 color = mix(uStartColor, uEndColor, gradientProgress(publicUv));
	fragColor = vec4(color.rgb * color.a, color.a);
}
`,F=(e,r,u)=>{const n=e.createShader(r);if(!n)throw new Error("Failed to create WebGL shader");if(e.shaderSource(n,u),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)){const f=e.getShaderInfoLog(n);throw e.deleteShader(n),new Error(`Linear gradient shader compile failed: ${f??"(no log)"}`)}return n},l=e=>{const r=F(e,e.VERTEX_SHADER,d),u=F(e,e.FRAGMENT_SHADER,E),n=e.createProgram();if(!n)throw new Error("Failed to create WebGL program");if(e.attachShader(n,r),e.attachShader(n,u),e.linkProgram(n),e.deleteShader(r),e.deleteShader(u),!e.getProgramParameter(n,e.LINK_STATUS)){const f=e.getProgramInfoLog(n);throw e.deleteProgram(n),new Error(`Linear gradient program link failed: ${f??"(no log)"}`)}return n},O=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw p("linear gradient effect");const u=l(r),n=r.createVertexArray();if(!n)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(n);const f=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),C=r.createBuffer();if(!C)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,C),r.bufferData(r.ARRAY_BUFFER,f,r.STATIC_DRAW);const R=r.getAttribLocation(u,"aPos"),N=r.getAttribLocation(u,"aUv");r.enableVertexAttribArray(R),r.vertexAttribPointer(R,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(N),r.vertexAttribPointer(N,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const L=document.createElement("canvas");L.width=1,L.height=1;const D=L.getContext("2d",{willReadFrequently:!0});if(!D)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,program:u,vao:n,vbo:C,uniforms:{uStart:r.getUniformLocation(u,"uStart"),uEnd:r.getUniformLocation(u,"uEnd"),uStartColor:r.getUniformLocation(u,"uStartColor"),uEndColor:r.getUniformLocation(u,"uEndColor")},colorCtx:D,cachedStartColor:"",cachedStartColorRgba:[0,0,0,255],cachedEndColor:"",cachedEndColorRgba:[255,255,255,255]}},T=e=>[e[0]/255,e[1]/255,e[2]/255,e[3]/255],A=(e,r)=>(e.cachedStartColor!==r.startColor&&(e.cachedStartColor=r.startColor,e.cachedStartColorRgba=(0,v.zp)(e.colorCtx,r.startColor)),e.cachedEndColor!==r.endColor&&(e.cachedEndColor=r.endColor,e.cachedEndColorRgba=(0,v.zp)(e.colorCtx,r.endColor)),{start:e.cachedStartColorRgba,end:e.cachedEndColorRgba}),G=s({type:"dev.remotion.effects.linearGradient",label:"linearGradient()",documentationLink:"https://www.remotion.dev/docs/effects/linear-gradient",calculateKey:e=>{const r=S(e);return`linear-gradient-${r.start.join(":")}-${r.end.join(":")}-${r.startColor}-${r.endColor}`},implementations:{webgl2:y.Internals.createEffectImplementation({setup:e=>O(e),apply:({width:e,height:r,params:u,state:n})=>{const f=S(u),{start:C,end:R}=A(n,f),[N,L,D,$]=T(C),[B,M,W,V]=T(R),{gl:g,program:H,uniforms:U,vao:q}=n;g.viewport(0,0,e,r),g.bindFramebuffer(g.FRAMEBUFFER,null),g.clearColor(0,0,0,0),g.clear(g.COLOR_BUFFER_BIT),g.useProgram(H),U.uStart&&g.uniform2f(U.uStart,f.start[0],f.start[1]),U.uEnd&&g.uniform2f(U.uEnd,f.end[0],f.end[1]),U.uStartColor&&g.uniform4f(U.uStartColor,N,L,D,$),U.uEndColor&&g.uniform4f(U.uEndColor,B,M,W,V),g.bindVertexArray(q),g.drawArrays(g.TRIANGLE_STRIP,0,4),g.bindVertexArray(null),g.useProgram(null)},cleanup:({gl:e,program:r,vao:u,vbo:n})=>{e.deleteBuffer(n),e.deleteProgram(r),e.deleteVertexArray(u)}}),webgpu:y.Internals.createEffectImplementation({setup:e=>{const r=document.createElement("canvas");r.width=1,r.height=1;const u=r.getContext("2d",{willReadFrequently:!0});if(!u)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,h.DS)(e,"linear-gradient"),colorCtx:u,cachedStartColor:"",cachedStartColorRgba:[0,0,0,255],cachedEndColor:"",cachedEndColorRgba:[255,255,255,255]}},apply:({source:e,width:r,height:u,params:n,state:f,gpuDevice:C})=>{if(!C)throw new Error("A WebGPU device is required for the linear-gradient effect");const R=S(n),{start:N,end:L}=A(f,R);(0,h.UI)({state:f,source:e,width:r,height:u,device:C,shader:_,uniformData:new Float32Array([...R.start,...R.end,...T(N),...T(L),0,0,0,0])})},cleanup:h.Gl})},schema:w,validateParams:t})}}]);
