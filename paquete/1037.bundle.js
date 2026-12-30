"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[1037],{4075(D,y,h){h.d(y,{b3:()=>x,c1:()=>p,db:()=>v,fX:()=>U,gu:()=>_});var v=(u,m)=>{if(u===null||typeof u!="object")throw new TypeError(`${m} effect requires a parameters object, but got ${JSON.stringify(u)}`)},p=(u,m)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${m}" must be a finite number, but got ${JSON.stringify(u)}`)},x=(u,m)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${m}" must be a non-empty string, but got ${JSON.stringify(u)}`)},_=(u,m)=>{u!==void 0&&x(u,m)},U=(u,m)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${m}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(D,y,h){h.d(y,{DS:()=>U,Gl:()=>u,JR:()=>x,UI:()=>m,fH:()=>_});var v=new WeakMap,p=new WeakSet,x=({device:i,key:n,create:a})=>{if(p.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let c=v.get(i);if(!c){c=new Map,v.set(i,c);const w=c;i.lost.then(()=>{p.add(i),w.clear(),v.delete(i)})}if(c.has(n))return c.get(n);const T=a();return c.set(n,T),T},_=`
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
`,U=(i,n)=>{const a=i.getContext("webgpu");if(!a)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:a,label:n,resources:null}},u=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},m=({state:i,source:n,device:a,shader:c,uniformData:T},w=null)=>{const E=w?.sourceFilter??"linear",o=w?.auxiliaryTexture??null,f="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,b="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,A=Math.max(16,Math.ceil(T.byteLength/16)*16);if(i.resources&&(i.resources.device!==a||i.resources.shader!==c||i.resources.uniformBufferSize!==A||i.resources.sourceFilter!==E||(i.resources.auxiliary?.width??null)!==(o?.width??null)||(i.resources.auxiliary?.height??null)!==(o?.height??null)||(i.resources.auxiliary?.format??null)!==(o?.format??null))&&u(i),!i.resources){const S=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:a,format:S,alphaMode:"premultiplied"});const t=x({device:a,key:JSON.stringify(["single-pass",c,S,E,o?.format??null]),create:()=>{const s=a.createShaderModule({code:c,label:i.label}),r=a.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),P=a.createRenderPipeline({label:i.label,layout:a.createPipelineLayout({bindGroupLayouts:[r]}),vertex:{module:s,entryPoint:"vertex"},fragment:{module:s,entryPoint:"fragment",targets:[{format:S}]},primitive:{topology:"triangle-list"}}),g=a.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:E,minFilter:E});return{pipeline:P,sampler:g,bindGroupLayout:r}}}),e=a.createBuffer({size:A,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),d=o?{texture:a.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;i.resources={device:a,shader:c,uniformBufferSize:A,sourceFilter:E,auxiliary:d,pipeline:t.pipeline,uniforms:e,sampler:t.sampler,bindGroupLayout:t.bindGroupLayout,source:null}}const{resources:l}=i;if(l.source&&(l.source.width!==f||l.source.height!==b)&&(l.source.texture.destroy(),l.source=null),!l.source){const S=a.createTexture({size:[f,b],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),t=a.createBindGroup({layout:l.bindGroupLayout,entries:[...l.auxiliary?[{binding:3,resource:l.auxiliary.texture.createView()}]:[],{binding:0,resource:S.createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:l.uniforms}}]});l.source={texture:S,bindGroup:t,width:f,height:b}}o&&l.auxiliary&&l.auxiliary.uploadedData!==o.data&&(a.queue.writeTexture({texture:l.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),l.auxiliary.uploadedData=o.data),a.queue.copyExternalImageToTexture({source:n},{texture:l.source.texture,premultipliedAlpha:!0},[f,b]),a.queue.writeBuffer(l.uniforms,0,T);const L=a.createCommandEncoder(),R=L.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});R.setPipeline(l.pipeline),R.setBindGroup(0,l.source.bindGroup),R.draw(3),R.end(),a.queue.submit([L.finish()])}},8197(D,y,h){h.d(y,{$j:()=>x,FC:()=>n,HQ:()=>U,J:()=>m,Oj:()=>w,PQ:()=>p,XP:()=>c,Xb:()=>i,cz:()=>T,n7:()=>_,y0:()=>u,yk:()=>a,zp:()=>E});var v=h(4075),p=1,x=0,_=0,U={type:"number",min:0,max:1,step:.01,default:p,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:p,description:"Amount",hiddenFromList:!1},m={type:"number",min:-1,max:1,step:.01,default:x,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:_,description:"Degrees"},n=(o,f)=>{o!==void 0&&(0,v.c1)(o,f)},a=(o,f)=>{if(o<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(o)}`)},c=(o,f)=>{if(o<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(o)}`)},T=(o,f)=>{if(o<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(o)}`)},w=o=>Math.max(0,Math.min(255,o)),E=(o,f)=>{o.clearRect(0,0,1,1),o.fillStyle=f,o.fillRect(0,0,1,1);const{data:b}=o.getImageData(0,0,1,1);return[b[0],b[1],b[2],b[3]]}},1037(D,y,h){h.r(y),h.d(y,{pixelDissolve:()=>S});var v=h(9728),p=h(8197),x=h(4075),_=h(3947),U=`
${v.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { progress: f32, columns: f32, rows: f32, seed: f32, feather: f32, }

fn hash21(p: vec2f) -> f32 {
  var p3 = fract(p.xyx * vec3f(443.8975, 397.2973, 491.1871));
  p3 += vec3f(dot(p3, p3.yzx + vec3f(19.19)));
  return fract((p3.x + p3.y) * p3.z);
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let divisions = max(vec2f(params.columns, params.rows), vec2f(1));
  let uv = vec2f(input.uv.x, 1.0 - input.uv.y);
  let cell = floor(min(uv, vec2f(1.0 - 0.000001)) * divisions + vec2f(0.00001));
  let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
  let noise = hash21(cell + vec2f(params.seed, params.seed * 1.618));
  let edge = max(params.feather, 0.0);
  let threshold = 1.0 - clamp(params.progress, 0.0, 1.0) * (1.0 + edge);
  var mask: f32;
  if (edge <= 0.0001) { mask = 1.0 - step(threshold, noise); }
  else { mask = 1.0 - smoothstep(threshold, threshold + edge, noise); }
  return color * mask;
}

`,{createEffect:u,createWebGL2ContextError:m}=_.Internals,i=.5,n=10,a=10,c=0,T=.15,w={progress:{type:"number",min:0,max:1,step:.01,default:i,description:"Progress",hiddenFromList:!1},columns:{type:"number",min:1,max:400,step:1,integer:!0,default:n,description:"Columns",hiddenFromList:!1},rows:{type:"number",min:1,max:400,step:1,integer:!0,default:a,description:"Rows",hiddenFromList:!1},seed:{type:"number",step:1,default:c,description:"Seed",hiddenFromList:!1},feather:{type:"number",min:0,max:1,step:.01,default:T,description:"Feather",hiddenFromList:!1}},E=t=>({progress:t.progress??i,columns:t.columns??n,rows:t.rows??a,seed:t.seed??c,feather:t.feather??T}),o=(t,e)=>{if(t!==void 0&&!Number.isInteger(t))throw new TypeError(`"${e}" must be an integer, but got ${JSON.stringify(t)}`)},f=t=>{(0,x.db)(t,"Pixel Dissolve"),(0,p.FC)(t.progress,"progress"),(0,p.FC)(t.columns,"columns"),(0,p.FC)(t.rows,"rows"),(0,p.FC)(t.seed,"seed"),(0,p.FC)(t.feather,"feather"),o(t.columns,"columns"),o(t.rows,"rows");const e=E(t);if((0,p.yk)(e.progress,"progress"),(0,p.yk)(e.feather,"feather"),e.columns<1)throw new TypeError(`"columns" must be >= 1, but got ${JSON.stringify(e.columns)}`);if(e.rows<1)throw new TypeError(`"rows" must be >= 1, but got ${JSON.stringify(e.rows)}`)},b=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,A=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uProgress;
uniform float uColumns;
uniform float uRows;
uniform float uSeed;
uniform float uFeather;

float hash21(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * vec3(443.8975, 397.2973, 491.1871));
	p3 += dot(p3, p3.yzx + 19.19);
	return fract((p3.x + p3.y) * p3.z);
}

float dissolveMask(float noise, float progress, float feather) {
	float edge = max(feather, 0.0);
	float threshold = 1.0 - clamp(progress, 0.0, 1.0) * (1.0 + edge);

	if (edge <= 0.0001) {
		return 1.0 - step(threshold, noise);
	}

	return 1.0 - smoothstep(threshold, threshold + edge, noise);
}

void main() {
	vec2 divisions = max(vec2(uColumns, uRows), vec2(1.0));
	vec2 gridUv = min(vUv, vec2(1.0) - vec2(0.000001));
	// Stabilize cells when a pixel center falls exactly on a grid boundary.
	vec2 cell = floor(gridUv * divisions + vec2(0.00001));
	vec4 color = texture(uSource, vUv);

	float noise = hash21(cell + vec2(uSeed, uSeed * 1.618));
	float mask = dissolveMask(noise, uProgress, uFeather);

	fragColor = vec4(color.rgb * mask, color.a * mask);
}
`,l=(t,e,d)=>{const s=t.createShader(e);if(!s)throw new Error("Failed to create WebGL shader");if(t.shaderSource(s,d),t.compileShader(s),!t.getShaderParameter(s,t.COMPILE_STATUS)){const r=t.getShaderInfoLog(s);throw t.deleteShader(s),new Error(`Pixel Dissolve shader compile failed: ${r??"(no log)"}`)}return s},L=(t,e,d)=>{const s=t.createProgram();if(!s)throw new Error("Failed to create WebGL program");if(t.attachShader(s,e),t.attachShader(s,d),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){const r=t.getProgramInfoLog(s);throw t.deleteProgram(s),new Error(`Pixel Dissolve program link failed: ${r??"(no log)"}`)}return s},R=t=>{const e=t.createVertexArray();if(!e)throw new Error("Failed to create WebGL vertex array");t.bindVertexArray(e);const d=t.createBuffer();if(!d)throw new Error("Failed to create WebGL buffer");return t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t.STATIC_DRAW),{vao:e,vbo:d}},S=u({type:"dev.remotion.effects.pixelDissolve",label:"pixelDissolve()",documentationLink:"https://www.remotion.dev/docs/effects/pixel-dissolve",calculateKey:t=>{const e=E(t);return`pixel-dissolve-${e.progress}-${e.columns}-${e.rows}-${e.seed}-${e.feather}`},implementations:{webgpu:_.Internals.createEffectImplementation({setup:t=>(0,v.DS)(t,"pixel-dissolve"),apply:({source:t,width:e,height:d,params:s,state:r,gpuDevice:P})=>{if(!P)throw new Error("A WebGPU device is required for the pixel-dissolve effect");const g=E(s),F=new Float32Array([g.progress,g.columns,g.rows,g.seed,g.feather,0,0,0]);(0,v.UI)({state:r,source:t,width:e,height:d,device:P,shader:U,uniformData:F})},cleanup:v.Gl}),webgl2:_.Internals.createEffectImplementation({setup:t=>{const e=t.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw m("pixel dissolve effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const d=l(e,e.VERTEX_SHADER,b),s=l(e,e.FRAGMENT_SHADER,A),r=L(e,d,s);e.deleteShader(d),e.deleteShader(s);const{vao:P,vbo:g}=R(e),F=e.getAttribLocation(r,"aPos"),O=e.getAttribLocation(r,"aUv");e.enableVertexAttribArray(F),e.vertexAttribPointer(F,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(O),e.vertexAttribPointer(O,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const G=e.createTexture();if(!G)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,G),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:r,vao:P,vbo:g,texture:G,uSource:e.getUniformLocation(r,"uSource"),uProgress:e.getUniformLocation(r,"uProgress"),uColumns:e.getUniformLocation(r,"uColumns"),uRows:e.getUniformLocation(r,"uRows"),uSeed:e.getUniformLocation(r,"uSeed"),uFeather:e.getUniformLocation(r,"uFeather")}},apply:({source:t,width:e,height:d,params:s,state:r,flipSourceY:P})=>{const g=E(s);r.gl.viewport(0,0,e,d),r.gl.bindFramebuffer(r.gl.FRAMEBUFFER,null),r.gl.clearColor(0,0,0,0),r.gl.clear(r.gl.COLOR_BUFFER_BIT),r.gl.useProgram(r.program),r.gl.bindVertexArray(r.vao),r.gl.activeTexture(r.gl.TEXTURE0),r.gl.bindTexture(r.gl.TEXTURE_2D,r.texture),r.gl.pixelStorei(r.gl.UNPACK_FLIP_Y_WEBGL,P),r.gl.texImage2D(r.gl.TEXTURE_2D,0,r.gl.RGBA,r.gl.RGBA,r.gl.UNSIGNED_BYTE,t),r.uSource&&r.gl.uniform1i(r.uSource,0),r.uProgress&&r.gl.uniform1f(r.uProgress,g.progress),r.uColumns&&r.gl.uniform1f(r.uColumns,g.columns),r.uRows&&r.gl.uniform1f(r.uRows,g.rows),r.uSeed&&r.gl.uniform1f(r.uSeed,g.seed),r.uFeather&&r.gl.uniform1f(r.uFeather,g.feather),r.gl.drawArrays(r.gl.TRIANGLE_STRIP,0,4),r.gl.bindVertexArray(null),r.gl.bindTexture(r.gl.TEXTURE_2D,null),r.gl.useProgram(null)},cleanup:({gl:t,program:e,vao:d,vbo:s,texture:r})=>{t.deleteTexture(r),t.deleteBuffer(s),t.deleteProgram(e),t.deleteVertexArray(d)}})},schema:w,validateParams:f})}}]);
