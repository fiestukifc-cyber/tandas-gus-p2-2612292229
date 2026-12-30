"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[9792],{9792(N,P,v){v.r(P),v.d(P,{emboss:()=>I,embossSchema:()=>r});var E=v(9728),h=v(8197),_=v(4075),T=v(3947),w=`
${E.fH}
struct Params {
  resolution: vec2f, amount: f32, size: f32,
  lineWidth: f32, depth: f32, angle: f32, lightAngle: f32,
  offset: f32, padding1: f32, padding2: f32, padding3: f32,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

fn rotation(angle: f32) -> mat2x2f {
  let c = cos(angle);
  let s = sin(angle);
  return mat2x2f(vec2f(c, -s), vec2f(s, c));
}
fn roundedBoxSdf(p: vec2f, halfSize: vec2f, radius: f32) -> f32 {
  let q = abs(p) - halfSize + vec2f(radius);
  return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - radius;
}
fn reliefHeight(fragPos: vec2f) -> f32 {
  let size = max(params.size, 0.001);
  let lineWidth = clamp(params.lineWidth, 0.001, size * 0.85);
  var pos = rotation(params.angle) * (fragPos - params.resolution * 0.5);
  pos.x += params.offset;
  let cell = floor(pos / size);
  let local = (fract(pos / size) - vec2f(0.5)) * size;
  let cellSum = cell.x + cell.y;
  let alternate = cellSum - 2.0 * floor(cellSum / 2.0);
  let dashAngle = mix(0.78539816339, -0.78539816339, step(0.5, alternate));
  let dash = rotation(dashAngle) * local;
  let sdf = roundedBoxSdf(dash, vec2f(size * 0.36, lineWidth * 0.5), lineWidth * 0.5);
  return 1.0 - smoothstep(-1.0, 1.0, sdf);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let color = textureSampleLevel(source, sourceSampler, input.uv, 0.0);
  let alpha = color.a;
  if (alpha <= 0.001) { return vec4f(0.0); }
  if (params.amount <= 0.0 || params.depth <= 0.0) { return color; }
  let fragPos = vec2f(input.uv.x, 1.0 - input.uv.y) * params.resolution;
  let h = reliefHeight(fragPos);
  let hLeft = reliefHeight(fragPos - vec2f(1.0, 0.0));
  let hRight = reliefHeight(fragPos + vec2f(1.0, 0.0));
  let hDown = reliefHeight(fragPos - vec2f(0.0, 1.0));
  let hUp = reliefHeight(fragPos + vec2f(0.0, 1.0));
  let normal = normalize(vec3f((hLeft - hRight) * params.depth * 3.8, (hDown - hUp) * params.depth * 3.8, 1.0));
  let light = normalize(vec3f(cos(params.lightAngle), sin(params.lightAngle), 0.7));
  let lit = dot(normal, light);
  let bevel = (lit - 0.64) * 0.72 * params.depth;
  let plateau = (h - 0.5) * 0.08 * params.depth;
  let edge = min(abs(hRight - hLeft) + abs(hUp - hDown), 1.0);
  let rgb = color.rgb / alpha;
  let shaded = clamp(rgb + vec3f(bevel + plateau - edge * 0.035 * params.depth), vec3f(0.0), vec3f(1.0));
  return vec4f(mix(rgb, shaded, params.amount) * alpha, alpha);
}
`,{createEffect:s,createWebGL2ContextError:b}=T.Internals,a=.7,o=26,n=7,m=.75,A=0,S=135,y=0,r={amount:{type:"number",min:0,max:1,step:.01,default:a,description:"Amount",hiddenFromList:!1},size:{type:"number",min:1,max:200,step:1,default:o,description:"Size",hiddenFromList:!1},lineWidth:{type:"number",min:.1,max:100,step:.1,default:n,description:"Line width",hiddenFromList:!1},depth:{type:"number",min:0,max:1,step:.01,default:m,description:"Depth",hiddenFromList:!1},angle:{type:"rotation-degrees",step:1,default:A,description:"Angle"},lightAngle:{type:"rotation-degrees",step:1,default:S,description:"Light angle"},offset:{type:"number",step:.1,default:y,description:"Offset",hiddenFromList:!1}},d=t=>({amount:t.amount??a,size:t.size??o,lineWidth:t.lineWidth??n,depth:t.depth??m,angle:t.angle??A,lightAngle:t.lightAngle??S,offset:t.offset??y}),x=(t,e)=>{if(t<=0)throw new TypeError(`"${e}" must be greater than 0, but got ${JSON.stringify(t)}`)},G=t=>{(0,_.db)(t,"Emboss"),(0,h.FC)(t.amount,"amount"),(0,h.FC)(t.size,"size"),(0,h.FC)(t.lineWidth,"lineWidth"),(0,h.FC)(t.depth,"depth"),(0,h.FC)(t.angle,"angle"),(0,h.FC)(t.lightAngle,"lightAngle"),(0,h.FC)(t.offset,"offset");const e=d(t);(0,h.yk)(e.amount,"amount"),x(e.size,"size"),x(e.lineWidth,"lineWidth"),(0,h.yk)(e.depth,"depth")},u=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,O=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uAmount;
uniform float uSize;
uniform float uLineWidth;
uniform float uDepth;
uniform float uAngle;
uniform float uLightAngle;
uniform float uOffset;

mat2 rotation(float angle) {
	float c = cos(angle);
	float s = sin(angle);
	return mat2(c, -s, s, c);
}

float roundedBoxSdf(vec2 p, vec2 halfSize, float radius) {
	vec2 q = abs(p) - halfSize + vec2(radius);
	return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - radius;
}

float reliefHeight(vec2 fragPos) {
	float size = max(uSize, 0.001);
	float lineWidth = clamp(uLineWidth, 0.001, size * 0.85);
	vec2 pos = rotation(uAngle) * (fragPos - uResolution * 0.5);
	pos.x += uOffset;

	vec2 cell = floor(pos / size);
	vec2 local = (fract(pos / size) - 0.5) * size;
	float alternate = mod(cell.x + cell.y, 2.0);
	float dashAngle = mix(0.78539816339, -0.78539816339, step(0.5, alternate));
	vec2 dash = rotation(dashAngle) * local;

	float sdf = roundedBoxSdf(
		dash,
		vec2(size * 0.36, lineWidth * 0.5),
		lineWidth * 0.5
	);

	return 1.0 - smoothstep(-1.0, 1.0, sdf);
}

void main() {
	vec4 texColor = texture(uSource, vUv);
	float alpha = texColor.a;

	if (alpha <= 0.001) {
		fragColor = vec4(0.0);
		return;
	}

	if (uAmount <= 0.0 || uDepth <= 0.0) {
		fragColor = texColor;
		return;
	}

	vec2 fragPos = vUv * uResolution;
	float h = reliefHeight(fragPos);
	float hLeft = reliefHeight(fragPos - vec2(1.0, 0.0));
	float hRight = reliefHeight(fragPos + vec2(1.0, 0.0));
	float hDown = reliefHeight(fragPos - vec2(0.0, 1.0));
	float hUp = reliefHeight(fragPos + vec2(0.0, 1.0));

	vec3 normal = normalize(vec3(
		(hLeft - hRight) * uDepth * 3.8,
		(hDown - hUp) * uDepth * 3.8,
		1.0
	));
	vec3 light = normalize(vec3(cos(uLightAngle), sin(uLightAngle), 0.7));
	float lit = dot(normal, light);

	float bevel = (lit - 0.64) * 0.72 * uDepth;
	float plateau = (h - 0.5) * 0.08 * uDepth;
	float edge = min(
		abs(hRight - hLeft) + abs(hUp - hDown),
		1.0
	);

	vec3 rgb = texColor.rgb / alpha;
	vec3 shaded = clamp(rgb + bevel + plateau - edge * 0.035 * uDepth, 0.0, 1.0);
	rgb = mix(rgb, shaded, uAmount);

	fragColor = vec4(rgb * alpha, alpha);
}
`,R=(t,e,p)=>{const l=t.createShader(e);if(!l)throw new Error("Failed to create WebGL shader");if(t.shaderSource(l,p),t.compileShader(l),!t.getShaderParameter(l,t.COMPILE_STATUS)){const f=t.getShaderInfoLog(l);throw t.deleteShader(l),new Error(`Emboss shader compile failed: ${f??"(no log)"}`)}return l},U=(t,e,p)=>{const l=t.createProgram();if(!l)throw new Error("Failed to create WebGL program");if(t.attachShader(l,e),t.attachShader(l,p),t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS)){const f=t.getProgramInfoLog(l);throw t.deleteProgram(l),new Error(`Emboss program link failed: ${f??"(no log)"}`)}return l},D=t=>{const e=t.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw b("emboss effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const p=R(e,e.VERTEX_SHADER,u),l=R(e,e.FRAGMENT_SHADER,O),f=U(e,p,l);e.deleteShader(p),e.deleteShader(l);const L=e.createVertexArray();if(!L)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(L);const g=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),i=e.createBuffer();if(!i)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,g,e.STATIC_DRAW);const z=e.getAttribLocation(f,"aPos"),C=e.getAttribLocation(f,"aUv");e.enableVertexAttribArray(z),e.vertexAttribPointer(z,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(C),e.vertexAttribPointer(C,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const W=e.createTexture();if(!W)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,W),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:f,vao:L,vbo:i,texture:W,uniforms:{uSource:e.getUniformLocation(f,"uSource"),uResolution:e.getUniformLocation(f,"uResolution"),uAmount:e.getUniformLocation(f,"uAmount"),uSize:e.getUniformLocation(f,"uSize"),uLineWidth:e.getUniformLocation(f,"uLineWidth"),uDepth:e.getUniformLocation(f,"uDepth"),uAngle:e.getUniformLocation(f,"uAngle"),uLightAngle:e.getUniformLocation(f,"uLightAngle"),uOffset:e.getUniformLocation(f,"uOffset")}}},F=t=>t*Math.PI/180,I=s({type:"dev.remotion.effects.emboss",label:"emboss()",documentationLink:"https://www.remotion.dev/docs/effects/emboss",calculateKey:t=>{const e=d(t);return`emboss-${e.amount}-${e.size}-${e.lineWidth}-${e.depth}-${e.angle}-${e.lightAngle}-${e.offset}`},implementations:{webgl2:T.Internals.createEffectImplementation({setup:t=>D(t),apply:({source:t,width:e,height:p,params:l,state:f,flipSourceY:L})=>{const g=d(l),{gl:i,program:z,vao:C,texture:W,uniforms:c}=f;i.viewport(0,0,e,p),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(z),i.bindVertexArray(C),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,W),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,t),c.uSource&&i.uniform1i(c.uSource,0),c.uResolution&&i.uniform2f(c.uResolution,e,p),c.uAmount&&i.uniform1f(c.uAmount,g.amount),c.uSize&&i.uniform1f(c.uSize,g.size),c.uLineWidth&&i.uniform1f(c.uLineWidth,g.lineWidth),c.uDepth&&i.uniform1f(c.uDepth,g.depth),c.uAngle&&i.uniform1f(c.uAngle,F(g.angle)),c.uLightAngle&&i.uniform1f(c.uLightAngle,F(g.lightAngle)),c.uOffset&&i.uniform1f(c.uOffset,g.offset),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:t,program:e,vao:p,vbo:l,texture:f})=>{t.deleteTexture(f),t.deleteBuffer(l),t.deleteProgram(e),t.deleteVertexArray(p)}}),webgpu:T.Internals.createEffectImplementation({setup:t=>(0,E.DS)(t,"emboss"),apply:({source:t,width:e,height:p,params:l,state:f,gpuDevice:L})=>{if(!L)throw new Error("A WebGPU device is required for the emboss effect");const g=d(l);(0,E.UI)({state:f,source:t,width:e,height:p,device:L,shader:w,uniformData:new Float32Array([e,p,g.amount,g.size,g.lineWidth,g.depth,F(g.angle),F(g.lightAngle),g.offset,0,0,0])})},cleanup:E.Gl})},schema:r,validateParams:G})},4075(N,P,v){v.d(P,{b3:()=>_,c1:()=>h,db:()=>E,fX:()=>w,gu:()=>T});var E=(s,b)=>{if(s===null||typeof s!="object")throw new TypeError(`${b} effect requires a parameters object, but got ${JSON.stringify(s)}`)},h=(s,b)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${b}" must be a finite number, but got ${JSON.stringify(s)}`)},_=(s,b)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${b}" must be a non-empty string, but got ${JSON.stringify(s)}`)},T=(s,b)=>{s!==void 0&&_(s,b)},w=(s,b)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${b}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(N,P,v){v.d(P,{DS:()=>w,Gl:()=>s,JR:()=>_,UI:()=>b,fH:()=>T});var E=new WeakMap,h=new WeakSet,_=({device:a,key:o,create:n})=>{if(h.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let m=E.get(a);if(!m){m=new Map,E.set(a,m);const S=m;a.lost.then(()=>{h.add(a),S.clear(),E.delete(a)})}if(m.has(o))return m.get(o);const A=n();return m.set(o,A),A},T=`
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
`,w=(a,o)=>{const n=a.getContext("webgpu");if(!n)throw new Error(`WebGPU is not available for the ${o} effect`);return{context:n,label:o,resources:null}},s=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},b=({state:a,source:o,device:n,shader:m,uniformData:A},S=null)=>{const y=S?.sourceFilter??"linear",r=S?.auxiliaryTexture??null,d="displayWidth"in o?o.displayWidth:"videoWidth"in o?o.videoWidth:"naturalWidth"in o?o.naturalWidth:typeof o.width=="number"?o.width:o.width.baseVal.value,x="displayHeight"in o?o.displayHeight:"videoHeight"in o?o.videoHeight:"naturalHeight"in o?o.naturalHeight:typeof o.height=="number"?o.height:o.height.baseVal.value,G=Math.max(16,Math.ceil(A.byteLength/16)*16);if(a.resources&&(a.resources.device!==n||a.resources.shader!==m||a.resources.uniformBufferSize!==G||a.resources.sourceFilter!==y||(a.resources.auxiliary?.width??null)!==(r?.width??null)||(a.resources.auxiliary?.height??null)!==(r?.height??null)||(a.resources.auxiliary?.format??null)!==(r?.format??null))&&s(a),!a.resources){const U=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:n,format:U,alphaMode:"premultiplied"});const D=_({device:n,key:JSON.stringify(["single-pass",m,U,y,r?.format??null]),create:()=>{const t=n.createShaderModule({code:m,label:a.label}),e=n.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),p=n.createRenderPipeline({label:a.label,layout:n.createPipelineLayout({bindGroupLayouts:[e]}),vertex:{module:t,entryPoint:"vertex"},fragment:{module:t,entryPoint:"fragment",targets:[{format:U}]},primitive:{topology:"triangle-list"}}),l=n.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:p,sampler:l,bindGroupLayout:e}}}),F=n.createBuffer({size:G,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),I=r?{texture:n.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;a.resources={device:n,shader:m,uniformBufferSize:G,sourceFilter:y,auxiliary:I,pipeline:D.pipeline,uniforms:F,sampler:D.sampler,bindGroupLayout:D.bindGroupLayout,source:null}}const{resources:u}=a;if(u.source&&(u.source.width!==d||u.source.height!==x)&&(u.source.texture.destroy(),u.source=null),!u.source){const U=n.createTexture({size:[d,x],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),D=n.createBindGroup({layout:u.bindGroupLayout,entries:[...u.auxiliary?[{binding:3,resource:u.auxiliary.texture.createView()}]:[],{binding:0,resource:U.createView()},{binding:1,resource:u.sampler},{binding:2,resource:{buffer:u.uniforms}}]});u.source={texture:U,bindGroup:D,width:d,height:x}}r&&u.auxiliary&&u.auxiliary.uploadedData!==r.data&&(n.queue.writeTexture({texture:u.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),u.auxiliary.uploadedData=r.data),n.queue.copyExternalImageToTexture({source:o},{texture:u.source.texture,premultipliedAlpha:!0},[d,x]),n.queue.writeBuffer(u.uniforms,0,A);const O=n.createCommandEncoder(),R=O.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});R.setPipeline(u.pipeline),R.setBindGroup(0,u.source.bindGroup),R.draw(3),R.end(),n.queue.submit([O.finish()])}},8197(N,P,v){v.d(P,{$j:()=>_,FC:()=>o,HQ:()=>w,J:()=>b,Oj:()=>S,PQ:()=>h,XP:()=>m,Xb:()=>a,cz:()=>A,n7:()=>T,y0:()=>s,yk:()=>n,zp:()=>y});var E=v(4075),h=1,_=0,T=0,w={type:"number",min:0,max:1,step:.01,default:h,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:h,description:"Amount",hiddenFromList:!1},b={type:"number",min:-1,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:T,description:"Degrees"},o=(r,d)=>{r!==void 0&&(0,E.c1)(r,d)},n=(r,d)=>{if(r<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(r)}`)},m=(r,d)=>{if(r<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(r)}`)},A=(r,d)=>{if(r<-1)throw new TypeError(`"${d}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(r)}`)},S=r=>Math.max(0,Math.min(255,r)),y=(r,d)=>{r.clearRect(0,0,1,1),r.fillStyle=d,r.fillRect(0,0,1,1);const{data:x}=r.getImageData(0,0,1,1);return[x[0],x[1],x[2],x[3]]}}}]);
