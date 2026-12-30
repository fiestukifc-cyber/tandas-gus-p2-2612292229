"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8233],{4075(D,P,g){g.d(P,{b3:()=>T,c1:()=>E,db:()=>b,fX:()=>A,gu:()=>x});var b=(l,m)=>{if(l===null||typeof l!="object")throw new TypeError(`${m} effect requires a parameters object, but got ${JSON.stringify(l)}`)},E=(l,m)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${m}" must be a finite number, but got ${JSON.stringify(l)}`)},T=(l,m)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${m}" must be a non-empty string, but got ${JSON.stringify(l)}`)},x=(l,m)=>{l!==void 0&&T(l,m)},A=(l,m)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${m}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(D,P,g){g.d(P,{DS:()=>A,Gl:()=>l,JR:()=>T,UI:()=>m,fH:()=>x});var b=new WeakMap,E=new WeakSet,T=({device:i,key:a,create:u})=>{if(E.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let d=b.get(i);if(!d){d=new Map,b.set(i,d);const U=d;i.lost.then(()=>{E.add(i),U.clear(),b.delete(i)})}if(d.has(a))return d.get(a);const h=u();return d.set(a,h),h},x=`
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
`,A=(i,a)=>{const u=i.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:u,label:a,resources:null}},l=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},m=({state:i,source:a,device:u,shader:d,uniformData:h},U=null)=>{const S=U?.sourceFilter??"linear",t=U?.auxiliaryTexture??null,c="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,y="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value,R=Math.max(16,Math.ceil(h.byteLength/16)*16);if(i.resources&&(i.resources.device!==u||i.resources.shader!==d||i.resources.uniformBufferSize!==R||i.resources.sourceFilter!==S||(i.resources.auxiliary?.width??null)!==(t?.width??null)||(i.resources.auxiliary?.height??null)!==(t?.height??null)||(i.resources.auxiliary?.format??null)!==(t?.format??null))&&l(i),!i.resources){const e=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:u,format:e,alphaMode:"premultiplied"});const p=T({device:u,key:JSON.stringify(["single-pass",d,e,S,t?.format??null]),create:()=>{const _=u.createShaderModule({code:d,label:i.label}),v=u.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),o=u.createRenderPipeline({label:i.label,layout:u.createPipelineLayout({bindGroupLayouts:[v]}),vertex:{module:_,entryPoint:"vertex"},fragment:{module:_,entryPoint:"fragment",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),w=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:S,minFilter:S});return{pipeline:o,sampler:w,bindGroupLayout:v}}}),s=u.createBuffer({size:R,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),n=t?{texture:u.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;i.resources={device:u,shader:d,uniformBufferSize:R,sourceFilter:S,auxiliary:n,pipeline:p.pipeline,uniforms:s,sampler:p.sampler,bindGroupLayout:p.bindGroupLayout,source:null}}const{resources:f}=i;if(f.source&&(f.source.width!==c||f.source.height!==y)&&(f.source.texture.destroy(),f.source=null),!f.source){const e=u.createTexture({size:[c,y],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),p=u.createBindGroup({layout:f.bindGroupLayout,entries:[...f.auxiliary?[{binding:3,resource:f.auxiliary.texture.createView()}]:[],{binding:0,resource:e.createView()},{binding:1,resource:f.sampler},{binding:2,resource:{buffer:f.uniforms}}]});f.source={texture:e,bindGroup:p,width:c,height:y}}t&&f.auxiliary&&f.auxiliary.uploadedData!==t.data&&(u.queue.writeTexture({texture:f.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),f.auxiliary.uploadedData=t.data),u.queue.copyExternalImageToTexture({source:a},{texture:f.source.texture,premultipliedAlpha:!0},[c,y]),u.queue.writeBuffer(f.uniforms,0,h);const G=u.createCommandEncoder(),r=G.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});r.setPipeline(f.pipeline),r.setBindGroup(0,f.source.bindGroup),r.draw(3),r.end(),u.queue.submit([G.finish()])}},8197(D,P,g){g.d(P,{$j:()=>T,FC:()=>a,HQ:()=>A,J:()=>m,Oj:()=>U,PQ:()=>E,XP:()=>d,Xb:()=>i,cz:()=>h,n7:()=>x,y0:()=>l,yk:()=>u,zp:()=>S});var b=g(4075),E=1,T=0,x=0,A={type:"number",min:0,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:E,description:"Amount",hiddenFromList:!1},m={type:"number",min:-1,max:1,step:.01,default:T,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:x,description:"Degrees"},a=(t,c)=>{t!==void 0&&(0,b.c1)(t,c)},u=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},d=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`)},h=(t,c)=>{if(t<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},U=t=>Math.max(0,Math.min(255,t)),S=(t,c)=>{t.clearRect(0,0,1,1),t.fillStyle=c,t.fillRect(0,0,1,1);const{data:y}=t.getImageData(0,0,1,1);return[y[0],y[1],y[2],y[3]]}},8233(D,P,g){g.r(P),g.d(P,{noise:()=>G});var b=g(9728),E=g(8197),T=g(4075),x=g(3947),A=`
${b.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { size: vec2f, amount: f32, seed: f32, premultiply: f32, }
fn random(co: vec2f) -> f32 {
  var p3 = fract(co.xyx * 0.1031 + vec3f(params.seed * 0.0973));
  p3 += vec3f(dot(p3, p3.yzx + vec3f(33.33)));
  return fract((p3.x + p3.y) * p3.z);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
  if (color.a <= 0.001) { return vec4f(0); }
  let noise = random(vec2f(input.position.x, params.size.y - input.position.y)) - 0.5;
  let rgb = color.rgb / color.a;
  let layer = select(vec3f(noise), rgb * noise, params.premultiply != 0.0);
  return vec4f(clamp(rgb + layer * params.amount, vec3f(0), vec3f(1)) * color.a, color.a);
}

`,{createEffect:l,createWebGL2ContextError:m}=x.Internals,i=.15,a=0,u=!1,d={amount:{type:"number",min:0,max:1,step:.01,default:i,description:"Amount",hiddenFromList:!1},seed:{type:"number",step:1,default:a,description:"Seed",hiddenFromList:!1},premultiply:{type:"boolean",default:u,description:"Premultiply"}},h=r=>({amount:r.amount??i,seed:r.seed??a,premultiply:r.premultiply??u}),U=(r,e)=>{if(r!==void 0&&typeof r!="boolean")throw new TypeError(`"${e}" must be a boolean, but got ${JSON.stringify(r)}`)},S=r=>{(0,T.db)(r,"Noise"),(0,E.FC)(r.amount,"amount"),(0,E.FC)(r.seed,"seed"),U(r.premultiply,"premultiply");const e=h(r);(0,E.yk)(e.amount,"amount")},t=`#version 300 es
in vec2 aPos;
in vec2 aUv;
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
uniform vec2 uResolution;
uniform float uAmount;
uniform float uSeed;
uniform bool uPremultiply;

float random(vec2 co) {
	vec3 p3 = fract(vec3(co.xyx) * 0.1031 + uSeed * 0.0973);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}

void main() {
	vec4 texColor = texture(uSource, vUv);
	float alpha = texColor.a;

	if (alpha <= 0.001) {
		fragColor = vec4(0.0);
		return;
	}

	float noise = random(gl_FragCoord.xy) - 0.5;
	vec3 rgb = texColor.rgb / alpha;
	vec3 noiseLayer = uPremultiply ? rgb * noise : vec3(noise);
	rgb = clamp(rgb + noiseLayer * uAmount, 0.0, 1.0);
	fragColor = vec4(rgb * alpha, alpha);
}
`,y=(r,e,p)=>{const s=r.createShader(e);if(!s)throw new Error("Failed to create WebGL shader");if(r.shaderSource(s,p),r.compileShader(s),!r.getShaderParameter(s,r.COMPILE_STATUS)){const n=r.getShaderInfoLog(s);throw r.deleteShader(s),new Error(`Noise shader compile failed: ${n??"(no log)"}`)}return s},R=(r,e,p)=>{const s=r.createProgram();if(!s)throw new Error("Failed to create WebGL program");if(r.attachShader(s,e),r.attachShader(s,p),r.linkProgram(s),!r.getProgramParameter(s,r.LINK_STATUS)){const n=r.getProgramInfoLog(s);throw r.deleteProgram(s),new Error(`Noise program link failed: ${n??"(no log)"}`)}return s},f=r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw m("noise effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const p=y(e,e.VERTEX_SHADER,t),s=y(e,e.FRAGMENT_SHADER,c),n=R(e,p,s);e.deleteShader(p),e.deleteShader(s);const _=e.createVertexArray();if(!_)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(_);const v=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),o=e.createBuffer();if(!o)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,v,e.STATIC_DRAW);const w=e.getAttribLocation(n,"aPos"),F=e.getAttribLocation(n,"aUv");e.enableVertexAttribArray(w),e.vertexAttribPointer(w,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(F),e.vertexAttribPointer(F,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const L=e.createTexture();if(!L)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,L),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:n,vao:_,vbo:o,texture:L,uSource:e.getUniformLocation(n,"uSource"),uResolution:e.getUniformLocation(n,"uResolution"),uAmount:e.getUniformLocation(n,"uAmount"),uSeed:e.getUniformLocation(n,"uSeed"),uPremultiply:e.getUniformLocation(n,"uPremultiply")}},G=l({type:"dev.remotion.effects.noise",label:"noise()",documentationLink:"https://www.remotion.dev/docs/effects/noise",calculateKey:r=>{const e=h(r);return`noise-${e.amount}-${e.seed}-${e.premultiply?1:0}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:r=>(0,b.DS)(r,"noise"),apply:({source:r,width:e,height:p,params:s,state:n,gpuDevice:_})=>{if(!_)throw new Error("A WebGPU device is required for the noise effect");const v=h(s),o=new Float32Array([e,p,v.amount,v.seed,v.premultiply?1:0,0,0,0]);(0,b.UI)({state:n,source:r,width:e,height:p,device:_,shader:A,uniformData:o})},cleanup:b.Gl}),webgl2:x.Internals.createEffectImplementation({setup:r=>f(r),apply:({source:r,width:e,height:p,params:s,state:n,flipSourceY:_})=>{const v=h(s),{gl:o,program:w,texture:F,vao:L}=n;o.viewport(0,0,e,p),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,F),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,_),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r),o.useProgram(w),n.uSource&&o.uniform1i(n.uSource,0),n.uResolution&&o.uniform2f(n.uResolution,e,p),n.uAmount&&o.uniform1f(n.uAmount,v.amount),n.uSeed&&o.uniform1f(n.uSeed,v.seed),n.uPremultiply&&o.uniform1i(n.uPremultiply,v.premultiply?1:0),o.bindVertexArray(L),o.drawArrays(o.TRIANGLE_STRIP,0,4),o.bindVertexArray(null),o.bindTexture(o.TEXTURE_2D,null),o.useProgram(null)},cleanup:({gl:r,program:e,vao:p,vbo:s,texture:n})=>{r.deleteTexture(n),r.deleteBuffer(s),r.deleteProgram(e),r.deleteVertexArray(p)}})},schema:d,validateParams:S})}}]);
