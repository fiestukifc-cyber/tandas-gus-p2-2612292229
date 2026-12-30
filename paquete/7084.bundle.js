"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[7084],{4075($,L,v){v.d(L,{b3:()=>y,c1:()=>m,db:()=>E,fX:()=>R,gu:()=>x});var E=(c,b)=>{if(c===null||typeof c!="object")throw new TypeError(`${b} effect requires a parameters object, but got ${JSON.stringify(c)}`)},m=(c,b)=>{if(typeof c!="number"||!Number.isFinite(c))throw new TypeError(`"${b}" must be a finite number, but got ${JSON.stringify(c)}`)},y=(c,b)=>{if(typeof c!="string"||c.length===0)throw new TypeError(`"${b}" must be a non-empty string, but got ${JSON.stringify(c)}`)},x=(c,b)=>{c!==void 0&&y(c,b)},R=(c,b)=>{if(c!==void 0&&typeof c!="boolean")throw new TypeError(`"${b}" must be a boolean, but got ${JSON.stringify(c)}`)}},9728($,L,v){v.d(L,{DS:()=>R,Gl:()=>c,JR:()=>y,UI:()=>b,fH:()=>x});var E=new WeakMap,m=new WeakSet,y=({device:o,key:u,create:l})=>{if(m.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let g=E.get(o);if(!g){g=new Map,E.set(o,g);const P=g;o.lost.then(()=>{m.add(o),P.clear(),E.delete(o)})}if(g.has(u))return g.get(u);const S=l();return g.set(u,S),S},x=`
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
`,R=(o,u)=>{const l=o.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${u} effect`);return{context:l,label:u,resources:null}},c=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},b=({state:o,source:u,device:l,shader:g,uniformData:S},P=null)=>{const w=P?.sourceFilter??"linear",t=P?.auxiliaryTexture??null,p="displayWidth"in u?u.displayWidth:"videoWidth"in u?u.videoWidth:"naturalWidth"in u?u.naturalWidth:typeof u.width=="number"?u.width:u.width.baseVal.value,_="displayHeight"in u?u.displayHeight:"videoHeight"in u?u.videoHeight:"naturalHeight"in u?u.naturalHeight:typeof u.height=="number"?u.height:u.height.baseVal.value,I=Math.max(16,Math.ceil(S.byteLength/16)*16);if(o.resources&&(o.resources.device!==l||o.resources.shader!==g||o.resources.uniformBufferSize!==I||o.resources.sourceFilter!==w||(o.resources.auxiliary?.width??null)!==(t?.width??null)||(o.resources.auxiliary?.height??null)!==(t?.height??null)||(o.resources.auxiliary?.format??null)!==(t?.format??null))&&c(o),!o.resources){const U=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:l,format:U,alphaMode:"premultiplied"});const A=y({device:l,key:JSON.stringify(["single-pass",g,U,w,t?.format??null]),create:()=>{const N=l.createShaderModule({code:g,label:o.label}),C=l.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),W=l.createRenderPipeline({label:o.label,layout:l.createPipelineLayout({bindGroupLayouts:[C]}),vertex:{module:N,entryPoint:"vertex"},fragment:{module:N,entryPoint:"fragment",targets:[{format:U}]},primitive:{topology:"triangle-list"}}),X=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:w,minFilter:w});return{pipeline:W,sampler:X,bindGroupLayout:C}}}),O=l.createBuffer({size:I,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),M=t?{texture:l.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;o.resources={device:l,shader:g,uniformBufferSize:I,sourceFilter:w,auxiliary:M,pipeline:A.pipeline,uniforms:O,sampler:A.sampler,bindGroupLayout:A.bindGroupLayout,source:null}}const{resources:f}=o;if(f.source&&(f.source.width!==p||f.source.height!==_)&&(f.source.texture.destroy(),f.source=null),!f.source){const U=l.createTexture({size:[p,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),A=l.createBindGroup({layout:f.bindGroupLayout,entries:[...f.auxiliary?[{binding:3,resource:f.auxiliary.texture.createView()}]:[],{binding:0,resource:U.createView()},{binding:1,resource:f.sampler},{binding:2,resource:{buffer:f.uniforms}}]});f.source={texture:U,bindGroup:A,width:p,height:_}}t&&f.auxiliary&&f.auxiliary.uploadedData!==t.data&&(l.queue.writeTexture({texture:f.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),f.auxiliary.uploadedData=t.data),l.queue.copyExternalImageToTexture({source:u},{texture:f.source.texture,premultipliedAlpha:!0},[p,_]),l.queue.writeBuffer(f.uniforms,0,S);const G=l.createCommandEncoder(),D=G.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});D.setPipeline(f.pipeline),D.setBindGroup(0,f.source.bindGroup),D.draw(3),D.end(),l.queue.submit([G.finish()])}},8197($,L,v){v.d(L,{$j:()=>y,FC:()=>u,HQ:()=>R,J:()=>b,Oj:()=>P,PQ:()=>m,XP:()=>g,Xb:()=>o,cz:()=>S,n7:()=>x,y0:()=>c,yk:()=>l,zp:()=>w});var E=v(4075),m=1,y=0,x=0,R={type:"number",min:0,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},c={type:"number",min:0,step:.01,default:m,description:"Amount",hiddenFromList:!1},b={type:"number",min:-1,max:1,step:.01,default:y,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:x,description:"Degrees"},u=(t,p)=>{t!==void 0&&(0,E.c1)(t,p)},l=(t,p)=>{if(t<0)throw new TypeError(`"${p}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${p}" must be <= 1, but got ${JSON.stringify(t)}`)},g=(t,p)=>{if(t<0)throw new TypeError(`"${p}" must be >= 0, but got ${JSON.stringify(t)}`)},S=(t,p)=>{if(t<-1)throw new TypeError(`"${p}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${p}" must be <= 1, but got ${JSON.stringify(t)}`)},P=t=>Math.max(0,Math.min(255,t)),w=(t,p)=>{t.clearRect(0,0,1,1),t.fillStyle=p,t.fillRect(0,0,1,1);const{data:_}=t.getImageData(0,0,1,1);return[_[0],_[1],_[2],_[3]]}},7084($,L,v){v.r(L),v.d(L,{lightTrail:()=>J});var E=v(9728),m=v(8197),y=v(4075),x=v(3947),R=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,c=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uDirection;
uniform vec2 uTexelSize;
uniform vec4 uColor;
uniform float uDistance;
uniform float uIntensity;
uniform float uDecay;
uniform float uThreshold;
uniform int uSamples;

const int MAX_SAMPLES = 64;

float getContribution(vec4 color) {
	if (color.a <= 0.001) {
		return 0.0;
	}

	vec3 rgb = color.rgb / color.a;
	float luminance = dot(rgb, vec3(0.299, 0.587, 0.114));
	float source = max(color.a, luminance);
	float threshold = clamp(uThreshold, 0.0, 1.0);

	if (threshold >= 1.0) {
		return step(1.0, source);
	}

	return clamp((source - threshold) / max(1.0 - threshold, 0.0001), 0.0, 1.0);
}

void main() {
	vec4 source = texture(uSource, vUv);
	vec4 trail = vec4(0.0);
	float sampleCount = float(max(uSamples, 1));

	for (int i = 1; i <= MAX_SAMPLES; i++) {
		if (i > uSamples) {
			break;
		}

		float progress = float(i) / sampleCount;
		vec2 offset = uDirection * uTexelSize * uDistance * progress;
		vec4 sampleColor = texture(uSource, vUv - offset);
		float contribution = getContribution(sampleColor);
		float weight = pow(clamp(uDecay, 0.0, 1.0), float(i - 1)) * contribution;
		float alpha = sampleColor.a * uColor.a * weight;

		trail += vec4(uColor.rgb * alpha, alpha);
	}

	trail *= max(uIntensity, 0.0) / sampleCount;

	vec4 outColor = source + trail;
	fragColor = vec4(min(outColor.rgb, vec3(1.0)), min(outColor.a, 1.0));
}
`,{createWebGL2ContextError:b}=x.Internals,o=(e,r,n)=>{const i=e.createShader(r);if(!i)throw new Error("Failed to create WebGL shader");if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){const s=e.getShaderInfoLog(i);throw e.deleteShader(i),new Error(`Light trail shader compile failed: ${s??"(no log)"}`)}return i},u=(e,r,n)=>{const i=e.createProgram();if(!i)throw new Error("Failed to create WebGL program");if(e.attachShader(i,r),e.attachShader(i,n),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){const s=e.getProgramInfoLog(i);throw e.deleteProgram(i),new Error(`Light trail program link failed: ${s??"(no log)"}`)}return i},l=(e,r,n)=>{const i=o(e,e.VERTEX_SHADER,r),s=o(e,e.FRAGMENT_SHADER,n),T=u(e,i,s);return e.deleteShader(i),e.deleteShader(s),T},g=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},S=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw b("light trail effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const n=l(r,R,c),i=r.createVertexArray();if(!i)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(i);const s=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),T=r.createBuffer();if(!T)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,T),r.bufferData(r.ARRAY_BUFFER,s,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const d=document.createElement("canvas");d.width=1,d.height=1;const F=d.getContext("2d",{willReadFrequently:!0});if(!F)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,program:n,vao:i,vbo:T,textureSource:g(r),uniforms:{uSource:r.getUniformLocation(n,"uSource"),uDirection:r.getUniformLocation(n,"uDirection"),uTexelSize:r.getUniformLocation(n,"uTexelSize"),uColor:r.getUniformLocation(n,"uColor"),uDistance:r.getUniformLocation(n,"uDistance"),uIntensity:r.getUniformLocation(n,"uIntensity"),uDecay:r.getUniformLocation(n,"uDecay"),uThreshold:r.getUniformLocation(n,"uThreshold"),uSamples:r.getUniformLocation(n,"uSamples")},colorCtx:F,cachedColorStr:"",cachedColorRgba:[255,255,255,255]}},P=e=>{const{gl:r,program:n,vao:i,vbo:s,textureSource:T}=e;r.deleteTexture(T),r.deleteBuffer(s),r.deleteProgram(n),r.deleteVertexArray(i)},w=e=>{const{gl:r,vao:n}=e;r.bindVertexArray(n),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)},t=({state:e,source:r,width:n,height:i,direction:s,distance:T,intensity:d,decay:F,threshold:V,samples:H,color:B,flipSourceY:Y})=>{const{gl:a,program:j,textureSource:z,uniforms:h}=e,k=s*Math.PI/180,K=Math.cos(k),q=Math.sin(k);a.viewport(0,0,n,i),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,Y),a.bindTexture(a.TEXTURE_2D,z),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(j),h.uSource&&a.uniform1i(h.uSource,0),h.uDirection&&a.uniform2f(h.uDirection,K,q),h.uTexelSize&&a.uniform2f(h.uTexelSize,1/n,1/i),h.uColor&&a.uniform4f(h.uColor,B[0]/255,B[1]/255,B[2]/255,B[3]/255),h.uDistance&&a.uniform1f(h.uDistance,T),h.uIntensity&&a.uniform1f(h.uIntensity,d),h.uDecay&&a.uniform1f(h.uDecay,F),h.uThreshold&&a.uniform1f(h.uThreshold,V),h.uSamples&&a.uniform1i(h.uSamples,H),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,z),w(e),a.bindTexture(a.TEXTURE_2D,null),a.useProgram(null)},p=`
${E.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {resolution: vec2f, direction: vec2f, color: vec4f, values: vec4f, samples: vec4f,}
fn contribution(color: vec4f) -> f32 {
 if (color.a<=0.001) {return 0.0;}
 let luminance=dot(color.rgb/color.a,vec3f(0.299,0.587,0.114));
 let value=max(color.a,luminance);let threshold=clamp(params.values.w,0.0,1.0);
 if (threshold>=1.0) {return step(1.0,value);}
 return clamp((value-threshold)/max(1.0-threshold,0.0001),0.0,1.0);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let color=textureSampleLevel(source,sourceSampler,input.uv,0);
 var trail=vec4f(0);let count=max(params.samples.x,1.0);
 for (var i=1; i<=64; i++) {
  if (f32(i)>params.samples.x) {break;}
  let progress=f32(i)/count;
  let offset=params.direction/params.resolution*params.values.x*progress;
  let sampled=textureSampleLevel(source,sourceSampler,input.uv-offset,0);
  let weight=pow(clamp(params.values.z,0.0,1.0),f32(i-1))*contribution(sampled);
  let alpha=sampled.a*params.color.a*weight;
  trail+=vec4f(params.color.rgb*alpha,alpha);
 }
 return min(color+trail*max(params.values.y,0.0)/count,vec4f(1));
}
`,{createEffect:_}=x.Internals,I=180,f=80,G=1,D=.9,U=0,A=32,O="#ffffff",M=64,N={direction:{type:"rotation-degrees",step:1,default:I,description:"Direction"},distance:{type:"number",min:0,max:300,step:1,default:f,description:"Distance",hiddenFromList:!1},intensity:{type:"number",min:0,max:5,step:.1,default:G,description:"Intensity",hiddenFromList:!1},decay:{type:"number",min:0,max:1,step:.01,default:D,description:"Decay",hiddenFromList:!1},threshold:{type:"number",min:0,max:1,step:.01,default:U,description:"Threshold",hiddenFromList:!1},samples:{type:"number",min:1,max:M,step:1,integer:!0,default:A,description:"Samples",hiddenFromList:!1},color:{type:"color",default:O,description:"Color"}},C=e=>({direction:e.direction??I,distance:e.distance??f,intensity:e.intensity??G,decay:e.decay??D,threshold:e.threshold??U,samples:e.samples??A,color:e.color??O}),W=e=>{if(!Number.isInteger(e))throw new TypeError(`"samples" must be an integer, but got ${e}`);if(e<1)throw new TypeError(`"samples" must be >= 1, but got ${e}`);if(e>M)throw new TypeError(`"samples" must be <= ${M}, but got ${e}`)},X=e=>{(0,y.db)(e,"Light trail"),(0,m.FC)(e.direction,"direction"),(0,m.FC)(e.distance,"distance"),(0,m.FC)(e.intensity,"intensity"),(0,m.FC)(e.decay,"decay"),(0,m.FC)(e.threshold,"threshold"),(0,m.FC)(e.samples,"samples"),(0,y.gu)(e.color,"color");const r=C(e);(0,m.XP)(r.distance,"distance"),(0,m.XP)(r.intensity,"intensity"),(0,m.yk)(r.decay,"decay"),(0,m.yk)(r.threshold,"threshold"),W(r.samples)},J=_({type:"remotion/light-trail",label:"lightTrail()",documentationLink:"https://www.remotion.dev/docs/effects/light-trail",calculateKey:e=>{const r=C(e);return`light-trail-${r.direction}-${r.distance}-${r.intensity}-${r.decay}-${r.threshold}-${r.samples}-${r.color}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:e=>{const r=document.createElement("canvas");r.width=1,r.height=1;const n=r.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("Could not create color parser");return{...(0,E.DS)(e,"light-trail"),colorCtx:n,cachedColor:null,cachedRgba:[0,0,0,0]}},apply:({source:e,width:r,height:n,params:i,state:s,gpuDevice:T})=>{if(!T)throw new Error("A WebGPU device is required for this effect");const d=C(i),F=d.direction*Math.PI/180;s.cachedColor!==d.color&&(s.cachedColor=d.color,s.cachedRgba=(0,m.zp)(s.colorCtx,d.color));const V=s.cachedRgba.map(H=>H/255);(0,E.UI)({state:s,source:e,width:r,height:n,device:T,shader:p,uniformData:new Float32Array([r,n,Math.cos(F),-Math.sin(F),...V,d.distance,d.intensity,d.decay,d.threshold,d.samples,0,0,0])})},cleanup:E.Gl}),webgl2:x.Internals.createEffectImplementation({setup:e=>S(e),apply:({source:e,width:r,height:n,params:i,state:s,flipSourceY:T})=>{const d=C(i);s.cachedColorStr!==d.color&&(s.cachedColorStr=d.color,s.cachedColorRgba=(0,m.zp)(s.colorCtx,d.color)),t({state:s,source:e,width:r,height:n,direction:d.direction,distance:d.distance,intensity:d.intensity,decay:d.decay,threshold:d.threshold,samples:d.samples,color:s.cachedColorRgba,flipSourceY:T})},cleanup:e=>P(e)})},schema:N,validateParams:X})}}]);
