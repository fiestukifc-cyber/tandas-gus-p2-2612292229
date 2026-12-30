"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[9014],{4075(B,R,g){g.d(R,{b3:()=>v,c1:()=>h,db:()=>b,fX:()=>P,gu:()=>y});var b=(s,m)=>{if(s===null||typeof s!="object")throw new TypeError(`${m} effect requires a parameters object, but got ${JSON.stringify(s)}`)},h=(s,m)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${m}" must be a finite number, but got ${JSON.stringify(s)}`)},v=(s,m)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${m}" must be a non-empty string, but got ${JSON.stringify(s)}`)},y=(s,m)=>{s!==void 0&&v(s,m)},P=(s,m)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${m}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(B,R,g){g.d(R,{DS:()=>P,Gl:()=>s,JR:()=>v,UI:()=>m,fH:()=>y});var b=new WeakMap,h=new WeakSet,v=({device:a,key:o,create:i})=>{if(h.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let f=b.get(a);if(!f){f=new Map,b.set(a,f);const w=f;a.lost.then(()=>{h.add(a),w.clear(),b.delete(a)})}if(f.has(o))return f.get(o);const C=i();return f.set(o,C),C},y=`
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
`,P=(a,o)=>{const i=a.getContext("webgpu");if(!i)throw new Error(`WebGPU is not available for the ${o} effect`);return{context:i,label:o,resources:null}},s=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},m=({state:a,source:o,device:i,shader:f,uniformData:C},w=null)=>{const T=w?.sourceFilter??"linear",t=w?.auxiliaryTexture??null,c="displayWidth"in o?o.displayWidth:"videoWidth"in o?o.videoWidth:"naturalWidth"in o?o.naturalWidth:typeof o.width=="number"?o.width:o.width.baseVal.value,S="displayHeight"in o?o.displayHeight:"videoHeight"in o?o.videoHeight:"naturalHeight"in o?o.naturalHeight:typeof o.height=="number"?o.height:o.height.baseVal.value,F=Math.max(16,Math.ceil(C.byteLength/16)*16);if(a.resources&&(a.resources.device!==i||a.resources.shader!==f||a.resources.uniformBufferSize!==F||a.resources.sourceFilter!==T||(a.resources.auxiliary?.width??null)!==(t?.width??null)||(a.resources.auxiliary?.height??null)!==(t?.height??null)||(a.resources.auxiliary?.format??null)!==(t?.format??null))&&s(a),!a.resources){const _=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:i,format:_,alphaMode:"premultiplied"});const A=v({device:i,key:JSON.stringify(["single-pass",f,_,T,t?.format??null]),create:()=>{const e=i.createShaderModule({code:f,label:a.label}),r=i.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),u=i.createRenderPipeline({label:a.label,layout:i.createPipelineLayout({bindGroupLayouts:[r]}),vertex:{module:e,entryPoint:"vertex"},fragment:{module:e,entryPoint:"fragment",targets:[{format:_}]},primitive:{topology:"triangle-list"}}),l=i.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:T,minFilter:T});return{pipeline:u,sampler:l,bindGroupLayout:r}}}),I=i.createBuffer({size:F,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),W=t?{texture:i.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;a.resources={device:i,shader:f,uniformBufferSize:F,sourceFilter:T,auxiliary:W,pipeline:A.pipeline,uniforms:I,sampler:A.sampler,bindGroupLayout:A.bindGroupLayout,source:null}}const{resources:d}=a;if(d.source&&(d.source.width!==c||d.source.height!==S)&&(d.source.texture.destroy(),d.source=null),!d.source){const _=i.createTexture({size:[c,S],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),A=i.createBindGroup({layout:d.bindGroupLayout,entries:[...d.auxiliary?[{binding:3,resource:d.auxiliary.texture.createView()}]:[],{binding:0,resource:_.createView()},{binding:1,resource:d.sampler},{binding:2,resource:{buffer:d.uniforms}}]});d.source={texture:_,bindGroup:A,width:c,height:S}}t&&d.auxiliary&&d.auxiliary.uploadedData!==t.data&&(i.queue.writeTexture({texture:d.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),d.auxiliary.uploadedData=t.data),i.queue.copyExternalImageToTexture({source:o},{texture:d.source.texture,premultipliedAlpha:!0},[c,S]),i.queue.writeBuffer(d.uniforms,0,C);const O=i.createCommandEncoder(),L=O.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});L.setPipeline(d.pipeline),L.setBindGroup(0,d.source.bindGroup),L.draw(3),L.end(),i.queue.submit([O.finish()])}},8197(B,R,g){g.d(R,{$j:()=>v,FC:()=>o,HQ:()=>P,J:()=>m,Oj:()=>w,PQ:()=>h,XP:()=>f,Xb:()=>a,cz:()=>C,n7:()=>y,y0:()=>s,yk:()=>i,zp:()=>T});var b=g(4075),h=1,v=0,y=0,P={type:"number",min:0,max:1,step:.01,default:h,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:h,description:"Amount",hiddenFromList:!1},m={type:"number",min:-1,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:y,description:"Degrees"},o=(t,c)=>{t!==void 0&&(0,b.c1)(t,c)},i=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},f=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`)},C=(t,c)=>{if(t<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},w=t=>Math.max(0,Math.min(255,t)),T=(t,c)=>{t.clearRect(0,0,1,1),t.fillStyle=c,t.fillRect(0,0,1,1);const{data:S}=t.getImageData(0,0,1,1);return[S[0],S[1],S[2],S[3]]}},9014(B,R,g){g.r(R),g.d(R,{linearGradientTint:()=>W});var b=g(9728),h=g(8197),v=g(4075),y=g(3947),P=`
${b.fH}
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
  let color = textureSampleLevel(source, sourceSampler, input.uv, 0.0);
  let alpha = color.a;
  if (alpha <= 0.001) { return vec4f(0.0); }
  let tintColor = mix(params.startColor, params.endColor, gradientProgress(input.uv));
  let blended = mix(color.rgb / alpha, tintColor.rgb, params.amount * tintColor.a);
  return vec4f(blended * alpha, alpha);
}
`,{createEffect:s,createWebGL2ContextError:m}=y.Internals,a=[0,.5],o=[1,.5],i="#000000",f="#ffffff",C=.5,w={start:{type:"uv-coordinate",min:-1,max:2,step:.01,default:a,description:"Start",visual:{type:"line",to:"end"}},end:{type:"uv-coordinate",min:-1,max:2,step:.01,default:o,description:"End"},startColor:{type:"color",default:i,description:"Start color"},endColor:{type:"color",default:f,description:"End color"},amount:{type:"number",min:0,max:1,step:.01,default:C,description:"Amount",hiddenFromList:!1}},T=e=>({start:[...e.start??a],end:[...e.end??o],startColor:e.startColor??i,endColor:e.endColor??f,amount:e.amount??C}),t=(e,r)=>{if(e!==void 0&&(!Array.isArray(e)||e.length!==2||e.some(u=>typeof u!="number"||!Number.isFinite(u))))throw new TypeError(`"${r}" must be a [number, number] tuple`)},c=e=>{(0,v.db)(e,"Linear gradient tint"),t(e.start,"start"),t(e.end,"end"),(0,v.gu)(e.startColor,"startColor"),(0,v.gu)(e.endColor,"endColor"),(0,h.FC)(e.amount,"amount"),(0,h.yk)(T(e).amount,"amount")},S=`#version 300 es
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
uniform vec2 uStart;
uniform vec2 uEnd;
uniform vec4 uStartColor;
uniform vec4 uEndColor;
uniform float uAmount;

float gradientProgress(vec2 uv) {
	vec2 gradient = uEnd - uStart;
	float gradientLengthSq = dot(gradient, gradient);
	if (gradientLengthSq <= 0.0000001) {
		return 0.0;
	}

	return clamp(dot(uv - uStart, gradient) / gradientLengthSq, 0.0, 1.0);
}

void main() {
	vec4 texColor = texture(uSource, vUv);
	float alpha = texColor.a;

	if (alpha <= 0.001) {
		fragColor = vec4(0.0);
		return;
	}

	vec2 publicUv = vec2(vUv.x, 1.0 - vUv.y);
	vec4 tintColor = mix(uStartColor, uEndColor, gradientProgress(publicUv));
	vec3 sourceRgb = texColor.rgb / alpha;
	vec3 blended = mix(sourceRgb, tintColor.rgb, uAmount * tintColor.a);

	fragColor = vec4(blended * alpha, alpha);
}
`,d=(e,r,u)=>{const l=e.createShader(r);if(!l)throw new Error("Failed to create WebGL shader");if(e.shaderSource(l,u),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)){const E=e.getShaderInfoLog(l);throw e.deleteShader(l),new Error(`Linear gradient tint shader compile failed: ${E??"(no log)"}`)}return l},O=e=>{const r=d(e,e.VERTEX_SHADER,S),u=d(e,e.FRAGMENT_SHADER,F),l=e.createProgram();if(!l)throw new Error("Failed to create WebGL program");if(e.attachShader(l,r),e.attachShader(l,u),e.linkProgram(l),e.deleteShader(r),e.deleteShader(u),!e.getProgramParameter(l,e.LINK_STATUS)){const E=e.getProgramInfoLog(l);throw e.deleteProgram(l),new Error(`Linear gradient tint program link failed: ${E??"(no log)"}`)}return l},L=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},_=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw m("linear gradient tint effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const u=O(r),l=r.createVertexArray();if(!l)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(l);const E=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),U=r.createBuffer();if(!U)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,U),r.bufferData(r.ARRAY_BUFFER,E,r.STATIC_DRAW);const p=r.getAttribLocation(u,"aPos"),G=r.getAttribLocation(u,"aUv");r.enableVertexAttribArray(p),r.vertexAttribPointer(p,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(G),r.vertexAttribPointer(G,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const D=L(r),N=document.createElement("canvas");N.width=1,N.height=1;const M=N.getContext("2d",{willReadFrequently:!0});if(!M)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,program:u,vao:l,vbo:U,textureSource:D,uniforms:{uSource:r.getUniformLocation(u,"uSource"),uStart:r.getUniformLocation(u,"uStart"),uEnd:r.getUniformLocation(u,"uEnd"),uStartColor:r.getUniformLocation(u,"uStartColor"),uEndColor:r.getUniformLocation(u,"uEndColor"),uAmount:r.getUniformLocation(u,"uAmount")},colorCtx:M,cachedStartColor:"",cachedStartColorRgba:[0,0,0,255],cachedEndColor:"",cachedEndColorRgba:[255,255,255,255]}},A=e=>[e[0]/255,e[1]/255,e[2]/255,e[3]/255],I=(e,r)=>(e.cachedStartColor!==r.startColor&&(e.cachedStartColor=r.startColor,e.cachedStartColorRgba=(0,h.zp)(e.colorCtx,r.startColor)),e.cachedEndColor!==r.endColor&&(e.cachedEndColor=r.endColor,e.cachedEndColorRgba=(0,h.zp)(e.colorCtx,r.endColor)),{start:e.cachedStartColorRgba,end:e.cachedEndColorRgba}),W=s({type:"dev.remotion.effects.linearGradientTint",label:"linearGradientTint()",documentationLink:"https://www.remotion.dev/docs/effects/linear-gradient-tint",calculateKey:e=>{const r=T(e);return`linear-gradient-tint-${r.start.join(":")}-${r.end.join(":")}-${r.startColor}-${r.endColor}-${r.amount}`},implementations:{webgl2:y.Internals.createEffectImplementation({setup:e=>_(e),apply:({source:e,width:r,height:u,params:l,state:E,flipSourceY:U})=>{const p=T(l),{start:G,end:D}=I(E,p),[N,M,$,V]=A(G),[X,H,q,J]=A(D),{gl:n,program:k,textureSource:z,uniforms:x,vao:Y}=E;n.viewport(0,0,r,u),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,z),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),n.useProgram(k),x.uSource&&n.uniform1i(x.uSource,0),x.uStart&&n.uniform2f(x.uStart,p.start[0],p.start[1]),x.uEnd&&n.uniform2f(x.uEnd,p.end[0],p.end[1]),x.uStartColor&&n.uniform4f(x.uStartColor,N,M,$,V),x.uEndColor&&n.uniform4f(x.uEndColor,X,H,q,J),x.uAmount&&n.uniform1f(x.uAmount,p.amount),n.bindVertexArray(Y),n.drawArrays(n.TRIANGLE_STRIP,0,4),n.bindVertexArray(null),n.bindTexture(n.TEXTURE_2D,null),n.useProgram(null)},cleanup:({gl:e,program:r,vao:u,vbo:l,textureSource:E})=>{e.deleteTexture(E),e.deleteBuffer(l),e.deleteProgram(r),e.deleteVertexArray(u)}}),webgpu:y.Internals.createEffectImplementation({setup:e=>{const r=document.createElement("canvas");r.width=1,r.height=1;const u=r.getContext("2d",{willReadFrequently:!0});if(!u)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,b.DS)(e,"linear-gradient-tint"),colorCtx:u,cachedStartColor:"",cachedStartColorRgba:[0,0,0,255],cachedEndColor:"",cachedEndColorRgba:[255,255,255,255]}},apply:({source:e,width:r,height:u,params:l,state:E,gpuDevice:U})=>{if(!U)throw new Error("A WebGPU device is required for the linear-gradient-tint effect");const p=T(l),{start:G,end:D}=I(E,p);(0,b.UI)({state:E,source:e,width:r,height:u,device:U,shader:P,uniformData:new Float32Array([...p.start,...p.end,...A(G),...A(D),p.amount,0,0,0])})},cleanup:b.Gl})},schema:w,validateParams:c})}}]);
