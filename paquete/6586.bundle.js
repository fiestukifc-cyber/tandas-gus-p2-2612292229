"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[6586],{4075(M,P,g){g.d(P,{b3:()=>y,c1:()=>E,db:()=>h,fX:()=>G,gu:()=>_});var h=(l,d)=>{if(l===null||typeof l!="object")throw new TypeError(`${d} effect requires a parameters object, but got ${JSON.stringify(l)}`)},E=(l,d)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${d}" must be a finite number, but got ${JSON.stringify(l)}`)},y=(l,d)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${d}" must be a non-empty string, but got ${JSON.stringify(l)}`)},_=(l,d)=>{l!==void 0&&y(l,d)},G=(l,d)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${d}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(M,P,g){g.d(P,{DS:()=>G,Gl:()=>l,JR:()=>y,UI:()=>d,fH:()=>_});var h=new WeakMap,E=new WeakSet,y=({device:o,key:n,create:u})=>{if(E.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let f=h.get(o);if(!f){f=new Map,h.set(o,f);const w=f;o.lost.then(()=>{E.add(o),w.clear(),h.delete(o)})}if(f.has(n))return f.get(n);const A=u();return f.set(n,A),A},_=`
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
`,G=(o,n)=>{const u=o.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:u,label:n,resources:null}},l=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},d=({state:o,source:n,device:u,shader:f,uniformData:A},w=null)=>{const U=w?.sourceFilter??"linear",t=w?.auxiliaryTexture??null,c="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,T="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,O=Math.max(16,Math.ceil(A.byteLength/16)*16);if(o.resources&&(o.resources.device!==u||o.resources.shader!==f||o.resources.uniformBufferSize!==O||o.resources.sourceFilter!==U||(o.resources.auxiliary?.width??null)!==(t?.width??null)||(o.resources.auxiliary?.height??null)!==(t?.height??null)||(o.resources.auxiliary?.format??null)!==(t?.format??null))&&l(o),!o.resources){const L=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:u,format:L,alphaMode:"premultiplied"});const x=y({device:u,key:JSON.stringify(["single-pass",f,L,U,t?.format??null]),create:()=>{const D=u.createShaderModule({code:f,label:o.label}),C=u.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),e=u.createRenderPipeline({label:o.label,layout:u.createPipelineLayout({bindGroupLayouts:[C]}),vertex:{module:D,entryPoint:"vertex"},fragment:{module:D,entryPoint:"fragment",targets:[{format:L}]},primitive:{topology:"triangle-list"}}),r=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:U,minFilter:U});return{pipeline:e,sampler:r,bindGroupLayout:C}}}),N=u.createBuffer({size:O,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),B=t?{texture:u.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;o.resources={device:u,shader:f,uniformBufferSize:O,sourceFilter:U,auxiliary:B,pipeline:x.pipeline,uniforms:N,sampler:x.sampler,bindGroupLayout:x.bindGroupLayout,source:null}}const{resources:m}=o;if(m.source&&(m.source.width!==c||m.source.height!==T)&&(m.source.texture.destroy(),m.source=null),!m.source){const L=u.createTexture({size:[c,T],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),x=u.createBindGroup({layout:m.bindGroupLayout,entries:[...m.auxiliary?[{binding:3,resource:m.auxiliary.texture.createView()}]:[],{binding:0,resource:L.createView()},{binding:1,resource:m.sampler},{binding:2,resource:{buffer:m.uniforms}}]});m.source={texture:L,bindGroup:x,width:c,height:T}}t&&m.auxiliary&&m.auxiliary.uploadedData!==t.data&&(u.queue.writeTexture({texture:m.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),m.auxiliary.uploadedData=t.data),u.queue.copyExternalImageToTexture({source:n},{texture:m.source.texture,premultipliedAlpha:!0},[c,T]),u.queue.writeBuffer(m.uniforms,0,A);const F=u.createCommandEncoder(),R=F.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});R.setPipeline(m.pipeline),R.setBindGroup(0,m.source.bindGroup),R.draw(3),R.end(),u.queue.submit([F.finish()])}},8197(M,P,g){g.d(P,{$j:()=>y,FC:()=>n,HQ:()=>G,J:()=>d,Oj:()=>w,PQ:()=>E,XP:()=>f,Xb:()=>o,cz:()=>A,n7:()=>_,y0:()=>l,yk:()=>u,zp:()=>U});var h=g(4075),E=1,y=0,_=0,G={type:"number",min:0,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:E,description:"Amount",hiddenFromList:!1},d={type:"number",min:-1,max:1,step:.01,default:y,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:_,description:"Degrees"},n=(t,c)=>{t!==void 0&&(0,h.c1)(t,c)},u=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},f=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`)},A=(t,c)=>{if(t<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},w=t=>Math.max(0,Math.min(255,t)),U=(t,c)=>{t.clearRect(0,0,1,1),t.fillStyle=c,t.fillRect(0,0,1,1);const{data:T}=t.getImageData(0,0,1,1);return[T[0],T[1],T[2],T[3]]}},6586(M,P,g){g.r(P),g.d(P,{zoomBlur:()=>C});var h=g(9728),E=g(8197),y=g(4075),_=g(3947),G=`
${h.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params { resolutionAndCenter: vec4f, amountAndSamples: vec4f, }
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let resolution = params.resolutionAndCenter.xy;
  let center = vec2f(params.resolutionAndCenter.z, 1.0 - params.resolutionAndCenter.w);
  let direction = input.uv - center;
  let amount = params.amountAndSamples.x / min(resolution.x, resolution.y);
  let samples = i32(params.amountAndSamples.y);
  var color = vec4f(0);
  var total = 0.0;
  for (var i = 0; i < 64; i++) {
    if (i >= samples) { break; }
    let denominator = max(f32(samples - 1), 1.0);
    let progress = f32(i) / denominator;
    let uv = clamp(input.uv - direction * amount * progress, vec2f(0), vec2f(1));
    color += textureSampleLevel(source, sourceSampler, uv, 0);
    total += 1.0;
  }
  return color / total;
}
`,l=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,d=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform vec2 uCenter;
uniform float uAmount;
uniform int uSamples;

const int MAX_SAMPLES = 64;

void main() {
	vec2 direction = vUv - uCenter;
	float normalizedAmount = uAmount / min(uResolution.x, uResolution.y);
	vec4 color = vec4(0.0);
	float total = 0.0;

	for (int i = 0; i < MAX_SAMPLES; i++) {
		if (i >= uSamples) {
			break;
		}

		float denominator = max(float(uSamples - 1), 1.0);
		float progress = float(i) / denominator;
		vec2 sampleUv = clamp(vUv - direction * normalizedAmount * progress, 0.0, 1.0);
		color += texture(uSource, sampleUv);
		total += 1.0;
	}

	fragColor = color / total;
}
`,{createWebGL2ContextError:o}=_.Internals,n=(e,r,s)=>{const a=e.createShader(r);if(!a)throw new Error("Failed to create WebGL shader");if(e.shaderSource(a,s),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)){const p=e.getShaderInfoLog(a);throw e.deleteShader(a),new Error(`Shader compile failed: ${p??"(no log)"}`)}return a},u=(e,r,s)=>{const a=e.createProgram();if(!a)throw new Error("Failed to create WebGL program");if(e.attachShader(a,r),e.attachShader(a,s),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS)){const p=e.getProgramInfoLog(a);throw e.deleteProgram(a),new Error(`Program link failed: ${p??"(no log)"}`)}return a},f=(e,r,s)=>{const a=n(e,e.VERTEX_SHADER,r),p=n(e,e.FRAGMENT_SHADER,s),b=u(e,a,p);return e.deleteShader(a),e.deleteShader(p),b},A=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},w=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw o("zoom blur effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const s=f(r,l,d),a=r.createVertexArray();if(!a)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(a);const p=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),b=r.createBuffer();if(!b)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,b),r.bufferData(r.ARRAY_BUFFER,p,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const v=A(r);return{gl:r,program:s,vao:a,vbo:b,textureSource:v,uniforms:{uSource:r.getUniformLocation(s,"uSource"),uResolution:r.getUniformLocation(s,"uResolution"),uCenter:r.getUniformLocation(s,"uCenter"),uAmount:r.getUniformLocation(s,"uAmount"),uSamples:r.getUniformLocation(s,"uSamples")}}},U=e=>{const{gl:r,program:s,vao:a,vbo:p,textureSource:b}=e;r.deleteTexture(b),r.deleteBuffer(p),r.deleteProgram(s),r.deleteVertexArray(a)},t=e=>{const{gl:r,vao:s}=e;r.bindVertexArray(s),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)},c=({state:e,source:r,width:s,height:a,amount:p,center:b,samples:v,flipSourceY:I})=>{const{gl:i,program:$,textureSource:W,uniforms:S}=e;i.viewport(0,0,s,a),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I),i.bindTexture(i.TEXTURE_2D,W),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,r),i.bindTexture(i.TEXTURE_2D,null),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram($),S.uSource&&i.uniform1i(S.uSource,0),S.uResolution&&i.uniform2f(S.uResolution,s,a),S.uCenter&&i.uniform2f(S.uCenter,b[0],b[1]),S.uAmount&&i.uniform1f(S.uAmount,p),S.uSamples&&i.uniform1i(S.uSamples,v),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,W),t(e),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},{createEffect:T}=_.Internals,O=40,m=[.5,.5],F=24,R=64,L={amount:{type:"number",min:0,max:200,step:1,default:O,description:"Amount",hiddenFromList:!1},center:{type:"uv-coordinate",step:.01,default:m,description:"Center"},samples:{type:"number",min:1,max:R,step:1,integer:!0,default:F,description:"Samples",hiddenFromList:!1}},x=e=>({amount:e.amount??O,center:[...e.center??m],samples:e.samples??F}),N=(e,r)=>{if(e!==void 0&&(!Array.isArray(e)||e.length!==2||e.some(s=>typeof s!="number"||!Number.isFinite(s))))throw new TypeError(`"${r}" must be a [number, number] tuple`)},B=(e,r)=>{if(e!==void 0&&!Number.isInteger(e))throw new TypeError(`"${r}" must be an integer, but got ${JSON.stringify(e)}`)},D=e=>{(0,y.db)(e,"Zoom Blur"),(0,E.FC)(e.amount,"amount"),N(e.center,"center"),(0,E.FC)(e.samples,"samples"),B(e.samples,"samples");const r=x(e);if((0,E.XP)(r.amount,"amount"),(0,E.yk)(r.center[0],"center[0]"),(0,E.yk)(r.center[1],"center[1]"),r.samples<1)throw new TypeError(`"samples" must be >= 1, but got ${JSON.stringify(r.samples)}`);if(r.samples>R)throw new TypeError(`"samples" must be <= ${R}, but got ${JSON.stringify(r.samples)}`)},C=T({type:"remotion/zoom-blur",label:"zoomBlur()",documentationLink:"https://www.remotion.dev/docs/effects/zoom-blur",calculateKey:e=>{const r=x(e);return`zoom-blur-${r.amount}-${r.center[0]}-${r.center[1]}-${r.samples}`},implementations:{webgpu:_.Internals.createEffectImplementation({setup:e=>(0,h.DS)(e,"zoom-blur"),apply:({source:e,width:r,height:s,params:a,state:p,gpuDevice:b})=>{if(!b)throw new Error("A WebGPU device is required for the zoom-blur effect");const v=x(a),I=new Float32Array([r,s,v.center[0],v.center[1],v.amount,v.samples,0,0]);(0,h.UI)({state:p,source:e,width:r,height:s,device:b,shader:G,uniformData:I})},cleanup:h.Gl}),webgl2:_.Internals.createEffectImplementation({setup:e=>w(e),apply:({source:e,width:r,height:s,params:a,state:p,flipSourceY:b})=>{const v=x(a);c({state:p,source:e,width:r,height:s,amount:v.amount,center:v.center,samples:v.samples,flipSourceY:b})},cleanup:e=>U(e)})},schema:L,validateParams:D})}}]);
