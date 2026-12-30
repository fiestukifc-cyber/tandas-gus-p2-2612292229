"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5245],{4075(R,y,p){p.d(y,{b3:()=>_,c1:()=>b,db:()=>E,fX:()=>w,gu:()=>g});var E=(u,m)=>{if(u===null||typeof u!="object")throw new TypeError(`${m} effect requires a parameters object, but got ${JSON.stringify(u)}`)},b=(u,m)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${m}" must be a finite number, but got ${JSON.stringify(u)}`)},_=(u,m)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${m}" must be a non-empty string, but got ${JSON.stringify(u)}`)},g=(u,m)=>{u!==void 0&&_(u,m)},w=(u,m)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${m}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(R,y,p){p.d(y,{DS:()=>w,Gl:()=>u,JR:()=>_,UI:()=>m,fH:()=>g});var E=new WeakMap,b=new WeakSet,_=({device:o,key:i,create:n})=>{if(b.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let c=E.get(o);if(!c){c=new Map,E.set(o,c);const S=c;o.lost.then(()=>{b.add(o),S.clear(),E.delete(o)})}if(c.has(i))return c.get(i);const T=n();return c.set(i,T),T},g=`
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
`,w=(o,i)=>{const n=o.getContext("webgpu");if(!n)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:n,label:i,resources:null}},u=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},m=({state:o,source:i,device:n,shader:c,uniformData:T},S=null)=>{const x=S?.sourceFilter??"linear",t=S?.auxiliaryTexture??null,d="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,v="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,P=Math.max(16,Math.ceil(T.byteLength/16)*16);if(o.resources&&(o.resources.device!==n||o.resources.shader!==c||o.resources.uniformBufferSize!==P||o.resources.sourceFilter!==x||(o.resources.auxiliary?.width??null)!==(t?.width??null)||(o.resources.auxiliary?.height??null)!==(t?.height??null)||(o.resources.auxiliary?.format??null)!==(t?.format??null))&&u(o),!o.resources){const a=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:n,format:a,alphaMode:"premultiplied"});const r=_({device:n,key:JSON.stringify(["single-pass",c,a,x,t?.format??null]),create:()=>{const A=n.createShaderModule({code:c,label:o.label}),U=n.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),G=n.createRenderPipeline({label:o.label,layout:n.createPipelineLayout({bindGroupLayouts:[U]}),vertex:{module:A,entryPoint:"vertex"},fragment:{module:A,entryPoint:"fragment",targets:[{format:a}]},primitive:{topology:"triangle-list"}}),L=n.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:x,minFilter:x});return{pipeline:G,sampler:L,bindGroupLayout:U}}}),l=n.createBuffer({size:P,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),h=t?{texture:n.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;o.resources={device:n,shader:c,uniformBufferSize:P,sourceFilter:x,auxiliary:h,pipeline:r.pipeline,uniforms:l,sampler:r.sampler,bindGroupLayout:r.bindGroupLayout,source:null}}const{resources:e}=o;if(e.source&&(e.source.width!==d||e.source.height!==v)&&(e.source.texture.destroy(),e.source=null),!e.source){const a=n.createTexture({size:[d,v],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),r=n.createBindGroup({layout:e.bindGroupLayout,entries:[...e.auxiliary?[{binding:3,resource:e.auxiliary.texture.createView()}]:[],{binding:0,resource:a.createView()},{binding:1,resource:e.sampler},{binding:2,resource:{buffer:e.uniforms}}]});e.source={texture:a,bindGroup:r,width:d,height:v}}t&&e.auxiliary&&e.auxiliary.uploadedData!==t.data&&(n.queue.writeTexture({texture:e.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),e.auxiliary.uploadedData=t.data),n.queue.copyExternalImageToTexture({source:i},{texture:e.source.texture,premultipliedAlpha:!0},[d,v]),n.queue.writeBuffer(e.uniforms,0,T);const s=n.createCommandEncoder(),f=s.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});f.setPipeline(e.pipeline),f.setBindGroup(0,e.source.bindGroup),f.draw(3),f.end(),n.queue.submit([s.finish()])}},8197(R,y,p){p.d(y,{$j:()=>_,FC:()=>i,HQ:()=>w,J:()=>m,Oj:()=>S,PQ:()=>b,XP:()=>c,Xb:()=>o,cz:()=>T,n7:()=>g,y0:()=>u,yk:()=>n,zp:()=>x});var E=p(4075),b=1,_=0,g=0,w={type:"number",min:0,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:b,description:"Amount",hiddenFromList:!1},m={type:"number",min:-1,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:g,description:"Degrees"},i=(t,d)=>{t!==void 0&&(0,E.c1)(t,d)},n=(t,d)=>{if(t<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(t)}`)},c=(t,d)=>{if(t<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(t)}`)},T=(t,d)=>{if(t<-1)throw new TypeError(`"${d}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(t)}`)},S=t=>Math.max(0,Math.min(255,t)),x=(t,d)=>{t.clearRect(0,0,1,1),t.fillStyle=d,t.fillRect(0,0,1,1);const{data:v}=t.getImageData(0,0,1,1);return[v[0],v[1],v[2],v[3]]}},5245(R,y,p){p.r(y),p.d(y,{whiteNoise:()=>P});var E=p(9728),b=p(8197),_=p(4075),g=p(3947),w=`
${E.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { size: vec2f, amount: f32, seed: f32, }
fn random(co: vec2f) -> f32 {
  return fract(sin(dot(co, vec2f(12.9898, 78.233)) + params.seed * 37.719) * 43758.5453);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
  let noise = random(vec2f(input.position.x, params.size.y - input.position.y));
  var rgb = vec3f(0);
  if (color.a != 0.0) { rgb = color.rgb / color.a; }
  return vec4f(mix(rgb, vec3f(noise), params.amount) * color.a, color.a);
}

`,{createEffect:u,createWebGL2ContextError:m}=g.Internals,o=1,i=0,n={amount:{type:"number",min:0,max:1,step:.01,default:o,description:"Amount",hiddenFromList:!1},seed:{type:"number",step:1,default:i,description:"Seed",hiddenFromList:!1}},c=e=>({amount:e.amount??o,seed:e.seed??i}),T=e=>{(0,_.db)(e,"White noise"),(0,b.FC)(e.amount,"amount"),(0,b.FC)(e.seed,"seed"),(0,b.yk)(e.amount??o,"amount")},S=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,x=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uAmount;
uniform float uSeed;

float random(vec2 co) {
	return fract(sin(dot(co, vec2(12.9898, 78.233)) + uSeed * 37.719) * 43758.5453);
}

void main() {
	vec4 color = texture(uSource, vUv);
	float noise = random(gl_FragCoord.xy);
	vec3 unpremultiplied = color.a == 0.0 ? vec3(0.0) : color.rgb / color.a;
	vec3 mixed = mix(unpremultiplied, vec3(noise), uAmount);
	fragColor = vec4(mixed * color.a, color.a);
}
`,t=(e,s,f)=>{const a=e.createShader(s);if(!a)throw new Error("Failed to create shader");if(e.shaderSource(a,f),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)){const r=e.getShaderInfoLog(a)??"Unknown shader compile error";throw e.deleteShader(a),new Error(r)}return a},d=(e,s,f)=>{const a=t(e,e.VERTEX_SHADER,s),r=t(e,e.FRAGMENT_SHADER,f),l=e.createProgram();if(!l)throw new Error("Failed to create program");if(e.attachShader(l,a),e.attachShader(l,r),e.linkProgram(l),e.deleteShader(a),e.deleteShader(r),!e.getProgramParameter(l,e.LINK_STATUS)){const h=e.getProgramInfoLog(l)??"Unknown program link error";throw e.deleteProgram(l),new Error(h)}return l},v=(e,s,f)=>{const a=d(e,s,f),r=e.createVertexArray(),l=e.createBuffer(),h=e.createTexture();if(!r||!l||!h)throw new Error("Failed to create WebGL resources");e.bindVertexArray(r),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW);const A=e.getAttribLocation(a,"aPos"),U=e.getAttribLocation(a,"aUv");return e.enableVertexAttribArray(A),e.vertexAttribPointer(A,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(U),e.vertexAttribPointer(U,2,e.FLOAT,!1,16,8),e.bindTexture(e.TEXTURE_2D,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{gl:e,program:a,vao:r,vbo:l,texture:h,uSource:e.getUniformLocation(a,"uSource"),uAmount:e.getUniformLocation(a,"uAmount"),uSeed:e.getUniformLocation(a,"uSeed")}},P=u({type:"dev.remotion.effects.whiteNoise",label:"whiteNoise()",documentationLink:"https://www.remotion.dev/docs/effects/white-noise",calculateKey:e=>{const s=c(e);return`white-noise-${s.amount}-${s.seed}`},implementations:{webgpu:g.Internals.createEffectImplementation({setup:e=>(0,E.DS)(e,"white-noise"),apply:({source:e,width:s,height:f,params:a,state:r,gpuDevice:l})=>{if(!l)throw new Error("A WebGPU device is required for the white-noise effect");const h=c(a),A=new Float32Array([s,f,h.amount,h.seed]);(0,E.UI)({state:r,source:e,width:s,height:f,device:l,shader:w,uniformData:A})},cleanup:E.Gl}),webgl2:g.Internals.createEffectImplementation({setup:e=>{const s=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!s)throw m("white noise effect");return s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),v(s,S,x)},apply:({source:e,width:s,height:f,params:a,state:r,flipSourceY:l})=>{const h=c(a);r.gl.viewport(0,0,s,f),r.gl.bindFramebuffer(r.gl.FRAMEBUFFER,null),r.gl.activeTexture(r.gl.TEXTURE0),r.gl.bindTexture(r.gl.TEXTURE_2D,r.texture),r.gl.pixelStorei(r.gl.UNPACK_FLIP_Y_WEBGL,l),r.gl.texImage2D(r.gl.TEXTURE_2D,0,r.gl.RGBA,r.gl.RGBA,r.gl.UNSIGNED_BYTE,e),r.gl.useProgram(r.program),r.uSource&&r.gl.uniform1i(r.uSource,0),r.uAmount&&r.gl.uniform1f(r.uAmount,h.amount),r.uSeed&&r.gl.uniform1f(r.uSeed,h.seed),r.gl.bindVertexArray(r.vao),r.gl.drawArrays(r.gl.TRIANGLE_STRIP,0,4)},cleanup:({gl:e,program:s,vao:f,vbo:a,texture:r})=>{e.deleteTexture(r),e.deleteBuffer(a),e.deleteProgram(s),e.deleteVertexArray(f)}})},schema:n,validateParams:T})}}]);
