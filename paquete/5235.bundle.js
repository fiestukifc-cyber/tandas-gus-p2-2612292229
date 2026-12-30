"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5235],{4075(O,y,h){h.d(y,{b3:()=>f,c1:()=>_,db:()=>v,fX:()=>w,gu:()=>U});var v=(l,b)=>{if(l===null||typeof l!="object")throw new TypeError(`${b} effect requires a parameters object, but got ${JSON.stringify(l)}`)},_=(l,b)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${b}" must be a finite number, but got ${JSON.stringify(l)}`)},f=(l,b)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${b}" must be a non-empty string, but got ${JSON.stringify(l)}`)},U=(l,b)=>{l!==void 0&&f(l,b)},w=(l,b)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${b}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(O,y,h){h.d(y,{DS:()=>w,Gl:()=>l,JR:()=>f,UI:()=>b,fH:()=>U});var v=new WeakMap,_=new WeakSet,f=({device:o,key:n,create:s})=>{if(_.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let m=v.get(o);if(!m){m=new Map,v.set(o,m);const S=m;o.lost.then(()=>{_.add(o),S.clear(),v.delete(o)})}if(m.has(n))return m.get(n);const x=s();return m.set(n,x),x},U=`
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
`,w=(o,n)=>{const s=o.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:s,label:n,resources:null}},l=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},b=({state:o,source:n,device:s,shader:m,uniformData:x},S=null)=>{const A=S?.sourceFilter??"linear",t=S?.auxiliaryTexture??null,c="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,T="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,G=Math.max(16,Math.ceil(x.byteLength/16)*16);if(o.resources&&(o.resources.device!==s||o.resources.shader!==m||o.resources.uniformBufferSize!==G||o.resources.sourceFilter!==A||(o.resources.auxiliary?.width??null)!==(t?.width??null)||(o.resources.auxiliary?.height??null)!==(t?.height??null)||(o.resources.auxiliary?.format??null)!==(t?.format??null))&&l(o),!o.resources){const C=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:s,format:C,alphaMode:"premultiplied"});const F=f({device:s,key:JSON.stringify(["single-pass",m,C,A,t?.format??null]),create:()=>{const N=s.createShaderModule({code:m,label:o.label}),I=s.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),W=s.createRenderPipeline({label:o.label,layout:s.createPipelineLayout({bindGroupLayouts:[I]}),vertex:{module:N,entryPoint:"vertex"},fragment:{module:N,entryPoint:"fragment",targets:[{format:C}]},primitive:{topology:"triangle-list"}}),V=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:A,minFilter:A});return{pipeline:W,sampler:V,bindGroupLayout:I}}}),B=s.createBuffer({size:G,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),M=t?{texture:s.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;o.resources={device:s,shader:m,uniformBufferSize:G,sourceFilter:A,auxiliary:M,pipeline:F.pipeline,uniforms:B,sampler:F.sampler,bindGroupLayout:F.bindGroupLayout,source:null}}const{resources:d}=o;if(d.source&&(d.source.width!==c||d.source.height!==T)&&(d.source.texture.destroy(),d.source=null),!d.source){const C=s.createTexture({size:[c,T],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),F=s.createBindGroup({layout:d.bindGroupLayout,entries:[...d.auxiliary?[{binding:3,resource:d.auxiliary.texture.createView()}]:[],{binding:0,resource:C.createView()},{binding:1,resource:d.sampler},{binding:2,resource:{buffer:d.uniforms}}]});d.source={texture:C,bindGroup:F,width:c,height:T}}t&&d.auxiliary&&d.auxiliary.uploadedData!==t.data&&(s.queue.writeTexture({texture:d.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),d.auxiliary.uploadedData=t.data),s.queue.copyExternalImageToTexture({source:n},{texture:d.source.texture,premultipliedAlpha:!0},[c,T]),s.queue.writeBuffer(d.uniforms,0,x);const P=s.createCommandEncoder(),D=P.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});D.setPipeline(d.pipeline),D.setBindGroup(0,d.source.bindGroup),D.draw(3),D.end(),s.queue.submit([P.finish()])}},8060(O,y,h){h.d(y,{S:()=>v});var v=_=>[_[0],1-_[1]]},8197(O,y,h){h.d(y,{$j:()=>f,FC:()=>n,HQ:()=>w,J:()=>b,Oj:()=>S,PQ:()=>_,XP:()=>m,Xb:()=>o,cz:()=>x,n7:()=>U,y0:()=>l,yk:()=>s,zp:()=>A});var v=h(4075),_=1,f=0,U=0,w={type:"number",min:0,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:_,description:"Amount",hiddenFromList:!1},b={type:"number",min:-1,max:1,step:.01,default:f,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:U,description:"Degrees"},n=(t,c)=>{t!==void 0&&(0,v.c1)(t,c)},s=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},m=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`)},x=(t,c)=>{if(t<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},S=t=>Math.max(0,Math.min(255,t)),A=(t,c)=>{t.clearRect(0,0,1,1),t.fillStyle=c,t.fillRect(0,0,1,1);const{data:T}=t.getImageData(0,0,1,1);return[T[0],T[1],T[2],T[3]]}},5235(O,y,h){h.r(y),h.d(y,{vignette:()=>J,vignetteSchema:()=>T});var v=h(9728),_=h(8060),f=h(8197),U=h(4075),w=h(3947),l=`
${v.fH}
struct Params { shape: vec4f, color: vec4f, center: vec2f, mode: f32, padding: f32 }
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let color = textureSampleLevel(source, sourceSampler, input.uv, 0.0);
  let centered = abs(input.uv - params.center) * 2.0;
  let distanceFromCenter = mix(max(centered.x, centered.y), length(centered), params.shape.w);
  var mask: f32;
  if (params.shape.z <= 0.0001) {
    mask = select(0.0, params.shape.x, distanceFromCenter >= params.shape.y);
  } else {
    mask = smoothstep(params.shape.y, params.shape.y + params.shape.z, distanceFromCenter) * params.shape.x;
  }
  if (params.mode == 1.0) { return color * (1.0 - mask); }
  let overlayAlpha = mask * params.color.a;
  return vec4f(params.color.rgb * overlayAlpha + color.rgb * (1.0 - overlayAlpha), overlayAlpha + color.a * (1.0 - overlayAlpha));
}
`,{createEffect:b,createWebGL2ContextError:o}=w.Internals,n=["color","alpha"],s=.5,m=.65,x=.35,S=1,A="#000000",t="color",c=[.5,.5],T={amount:{type:"number",min:0,max:1,step:.01,default:s,description:"Amount",hiddenFromList:!1},radius:{type:"number",min:0,max:1,step:.01,default:m,description:"Radius",hiddenFromList:!1},feather:{type:"number",min:0,max:1,step:.01,default:x,description:"Feather",hiddenFromList:!1},roundness:{type:"number",min:0,max:1,step:.01,default:S,description:"Roundness",hiddenFromList:!1},color:{type:"color",default:A,description:"Color"},mode:{type:"enum",default:t,description:"Mode",variants:{color:{},alpha:{}}},center:{type:"uv-coordinate",step:.01,default:c,description:"Center"}},G=e=>e.length===2?`"${e[0]}" or "${e[1]}"`:`${e.slice(0,-1).map(r=>`"${r}"`).join(", ")} or "${e[e.length-1]}"`,d=(e,r,i)=>{if(e!==void 0&&!i.includes(e))throw new TypeError(`"${r}" must be ${G(i)}, but got ${JSON.stringify(e)}`)},P=e=>({amount:e.amount??s,radius:e.radius??m,feather:e.feather??x,roundness:e.roundness??S,color:e.color??A,mode:e.mode??t,center:[...e.center??c]}),D=(e,r)=>{if(e!==void 0&&(!Array.isArray(e)||e.length!==2||e.some(i=>typeof i!="number"||!Number.isFinite(i))))throw new TypeError(`"${r}" must be a [number, number] tuple`)},C=e=>{(0,U.db)(e,"Vignette"),(0,f.FC)(e.amount,"amount"),(0,f.FC)(e.radius,"radius"),(0,f.FC)(e.feather,"feather"),(0,f.FC)(e.roundness,"roundness"),(0,U.gu)(e.color,"color"),d(e.mode,"mode",n),D(e.center,"center");const r=P(e);(0,f.yk)(r.amount,"amount"),(0,f.yk)(r.radius,"radius"),(0,f.yk)(r.feather,"feather"),(0,f.yk)(r.roundness,"roundness")},F=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,B=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uAmount;
uniform float uRadius;
uniform float uFeather;
uniform float uRoundness;
uniform vec4 uColor;
uniform int uMode;
uniform vec2 uCenter;

float vignetteMask() {
	vec2 centered = abs(vUv - uCenter) * 2.0;
	float rectangleDistance = max(centered.x, centered.y);
	float ellipseDistance = length(centered);
	float distanceFromCenter = mix(rectangleDistance, ellipseDistance, uRoundness);

	if (uFeather <= 0.0001) {
		return distanceFromCenter >= uRadius ? uAmount : 0.0;
	}

	return smoothstep(uRadius, uRadius + uFeather, distanceFromCenter) * uAmount;
}

void main() {
	vec4 texColor = texture(uSource, vUv);
	float alpha = texColor.a;
	float mask = vignetteMask();

	if (uMode == 1) {
		float outputAlpha = alpha * (1.0 - mask);
		fragColor = vec4(texColor.rgb * (1.0 - mask), outputAlpha);
		return;
	}

	float overlayAlpha = mask * uColor.a;
	vec3 outputRgb = uColor.rgb * overlayAlpha + texColor.rgb * (1.0 - overlayAlpha);
	float outputAlpha = overlayAlpha + alpha * (1.0 - overlayAlpha);
	fragColor = vec4(outputRgb, outputAlpha);
}
`,M=(e,r,i)=>{const u=e.createShader(r);if(!u)throw new Error("Failed to create WebGL shader");if(e.shaderSource(u,i),e.compileShader(u),!e.getShaderParameter(u,e.COMPILE_STATUS)){const g=e.getShaderInfoLog(u);throw e.deleteShader(u),new Error(`Vignette shader compile failed: ${g??"(no log)"}`)}return u},N=(e,r,i)=>{const u=e.createProgram();if(!u)throw new Error("Failed to create WebGL program");if(e.attachShader(u,r),e.attachShader(u,i),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){const g=e.getProgramInfoLog(u);throw e.deleteProgram(u),new Error(`Vignette program link failed: ${g??"(no log)"}`)}return u},I=(e,r,i)=>{const u=M(e,e.VERTEX_SHADER,r),g=M(e,e.FRAGMENT_SHADER,i),R=N(e,u,g);return e.deleteShader(u),e.deleteShader(g),R},W=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},V=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw o("vignette effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const i=I(r,F,B),u=r.createVertexArray();if(!u)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(u);const g=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),R=r.createBuffer();if(!R)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,R),r.bufferData(r.ARRAY_BUFFER,g,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const p=W(r),L=document.createElement("canvas");L.width=1,L.height=1;const $=L.getContext("2d",{willReadFrequently:!0});if(!$)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,program:i,vao:u,vbo:R,textureSource:p,uniforms:{uSource:r.getUniformLocation(i,"uSource"),uAmount:r.getUniformLocation(i,"uAmount"),uRadius:r.getUniformLocation(i,"uRadius"),uFeather:r.getUniformLocation(i,"uFeather"),uRoundness:r.getUniformLocation(i,"uRoundness"),uColor:r.getUniformLocation(i,"uColor"),uMode:r.getUniformLocation(i,"uMode"),uCenter:r.getUniformLocation(i,"uCenter")},colorCtx:$,cachedColor:"",cachedColorRgba:[0,0,0,255]}},k=(e,r)=>(e.cachedColor!==r.color&&(e.cachedColor=r.color,e.cachedColorRgba=(0,f.zp)(e.colorCtx,r.color)),e.cachedColorRgba),X=e=>[e[0]/255,e[1]/255,e[2]/255,e[3]/255],J=b({type:"dev.remotion.effects.vignette",label:"vignette()",documentationLink:"https://www.remotion.dev/docs/effects/vignette",calculateKey:e=>{const r=P(e);return`vignette-${r.amount}-${r.radius}-${r.feather}-${r.roundness}-${r.color}-${r.mode}-${r.center.join(":")}`},implementations:{webgl2:w.Internals.createEffectImplementation({setup:e=>V(e),apply:({source:e,width:r,height:i,params:u,state:g,flipSourceY:R})=>{const p=P(u),L=k(g,p),[$,j,z,K]=X(L),{gl:a,program:Y,textureSource:q,uniforms:E,vao:Q}=g;if(a.viewport(0,0,r,i),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,q),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,R),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,e),a.useProgram(Y),E.uSource&&a.uniform1i(E.uSource,0),E.uAmount&&a.uniform1f(E.uAmount,p.amount),E.uRadius&&a.uniform1f(E.uRadius,p.radius),E.uFeather&&a.uniform1f(E.uFeather,p.feather),E.uRoundness&&a.uniform1f(E.uRoundness,p.roundness),E.uColor&&a.uniform4f(E.uColor,$,j,z,K),E.uMode&&a.uniform1i(E.uMode,p.mode==="alpha"?1:0),E.uCenter){const H=(0,_.S)(p.center);a.uniform2f(E.uCenter,H[0],H[1])}a.bindVertexArray(Q),a.drawArrays(a.TRIANGLE_STRIP,0,4),a.bindVertexArray(null),a.bindTexture(a.TEXTURE_2D,null),a.useProgram(null)},cleanup:({gl:e,program:r,vao:i,vbo:u,textureSource:g})=>{e.deleteTexture(g),e.deleteBuffer(u),e.deleteProgram(r),e.deleteVertexArray(i)}}),webgpu:w.Internals.createEffectImplementation({setup:e=>{const r=document.createElement("canvas");r.width=1,r.height=1;const i=r.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,v.DS)(e,"vignette"),colorCtx:i,cachedColor:"",cachedColorRgba:[0,0,0,255]}},apply:({source:e,width:r,height:i,params:u,state:g,gpuDevice:R})=>{if(!R)throw new Error("A WebGPU device is required for the vignette effect");const p=P(u),L=k(g,p);(0,v.UI)({state:g,source:e,width:r,height:i,device:R,shader:l,uniformData:new Float32Array([p.amount,p.radius,p.feather,p.roundness,...X(L),...p.center,p.mode==="alpha"?1:0,0])})},cleanup:v.Gl})},schema:T,validateParams:C})}}]);
