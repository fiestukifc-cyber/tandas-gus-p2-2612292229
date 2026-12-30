"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8336],{8336(M,w,b){b.r(w),b.d(w,{colorKey:()=>A,colorKeySchema:()=>C});var S=b(9728),f=b(8197),v=b(4075),x=b(3947),U=`
${S.fH}

struct Params {
  keyColor: vec3f,
  similarity: f32,
  smoothness: f32,
  spillSuppression: f32,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

fn suppressSpill(rgb: vec3f, keyColor: vec3f, amount: f32) -> vec3f {
  var color = rgb;
  if (keyColor.g > keyColor.r && keyColor.g > keyColor.b) {
    let limit = (color.r + color.b) * 0.5;
    color.g = mix(color.g, min(color.g, limit), amount);
  } else if (keyColor.r > keyColor.g && keyColor.r > keyColor.b) {
    let limit = (color.g + color.b) * 0.5;
    color.r = mix(color.r, min(color.r, limit), amount);
  } else if (keyColor.b > keyColor.r && keyColor.b > keyColor.g) {
    let limit = (color.r + color.g) * 0.5;
    color.b = mix(color.b, min(color.b, limit), amount);
  }
  return color;
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let texColor = textureSampleLevel(source, sourceSampler, input.uv, 0);
  let alpha = texColor.a;
  if (alpha <= 0.001) { return vec4f(0); }

  let rgb = texColor.rgb / alpha;
  let distanceNormalized = distance(rgb, params.keyColor) / 1.7320508075688772;
  var keepMask: f32;
  if (params.smoothness <= 0.0001) {
    keepMask = step(params.similarity, distanceNormalized);
  } else {
    let edge0 = max(0.0, params.similarity - params.smoothness);
    let edge1 = min(1.0, params.similarity + params.smoothness);
    if (edge1 <= edge0 + 0.0001) {
      keepMask = step(params.similarity, distanceNormalized);
    } else {
      keepMask = smoothstep(edge0, edge1, distanceNormalized);
    }
  }

  var cleanRgb = rgb;
  if (params.spillSuppression > 0.0) {
    cleanRgb = suppressSpill(rgb, params.keyColor, params.spillSuppression);
  }
  let keyedAlpha = alpha * keepMask;
  return vec4f(cleanRgb * keyedAlpha, keyedAlpha);
}
`,{createEffect:u,createWebGL2ContextError:h}=x.Internals,t="#00ff00",n=.18,l=.08,d=.25,C={keyColor:{type:"color",default:t,description:"Key color"},similarity:{type:"number",min:0,max:1,step:.01,default:n,description:"Similarity",hiddenFromList:!1},smoothness:{type:"number",min:0,max:1,step:.01,default:l,description:"Smoothness",hiddenFromList:!1},spillSuppression:{type:"number",min:0,max:1,step:.01,default:d,description:"Spill suppression",hiddenFromList:!1}},_=e=>({keyColor:e.keyColor??t,similarity:e.similarity??n,smoothness:e.smoothness??l,spillSuppression:e.spillSuppression??d}),R=e=>{(0,v.db)(e,"Color key"),(0,v.gu)(e.keyColor,"keyColor"),(0,f.FC)(e.similarity,"similarity"),(0,f.FC)(e.smoothness,"smoothness"),(0,f.FC)(e.spillSuppression,"spillSuppression");const r=_(e);(0,f.yk)(r.similarity,"similarity"),(0,f.yk)(r.smoothness,"smoothness"),(0,f.yk)(r.spillSuppression,"spillSuppression")},o=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
vUv = aUv;
gl_Position = vec4(aPos, 0.0, 1.0);
}
`,m=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec3 uKeyColor;
uniform float uSimilarity;
uniform float uSmoothness;
uniform float uSpillSuppression;

const float SQRT_3 = 1.7320508075688772;

vec3 suppressSpill(vec3 color, vec3 keyColor, float amount) {
if (keyColor.g > keyColor.r && keyColor.g > keyColor.b) {
float limit = (color.r + color.b) * 0.5;
color.g = mix(color.g, min(color.g, limit), amount);
} else if (keyColor.r > keyColor.g && keyColor.r > keyColor.b) {
float limit = (color.g + color.b) * 0.5;
color.r = mix(color.r, min(color.r, limit), amount);
} else if (keyColor.b > keyColor.r && keyColor.b > keyColor.g) {
float limit = (color.r + color.g) * 0.5;
color.b = mix(color.b, min(color.b, limit), amount);
}
return color;
}

void main() {
vec4 texColor = texture(uSource, vUv);
float alpha = texColor.a;

if (alpha <= 0.001) {
fragColor = vec4(0.0);
return;
}

vec3 rgb = texColor.rgb / alpha;
float distanceNormalized = distance(rgb, uKeyColor) / SQRT_3;

float keepMask;
if (uSmoothness <= 0.0001) {
keepMask = step(uSimilarity, distanceNormalized);
} else {
float edge0 = max(0.0, uSimilarity - uSmoothness);
float edge1 = min(1.0, uSimilarity + uSmoothness);
if (edge1 <= edge0 + 0.0001) {
keepMask = step(uSimilarity, distanceNormalized);
} else {
keepMask = smoothstep(edge0, edge1, distanceNormalized);
}
}

vec3 cleanRgb = uSpillSuppression > 0.0
? suppressSpill(rgb, uKeyColor, uSpillSuppression)
: rgb;

float keyedAlpha = alpha * keepMask;
fragColor = vec4(cleanRgb * keyedAlpha, keyedAlpha);
}
`,E=(e,r,s)=>{const i=e.createShader(r);if(!i)throw new Error("Failed to create WebGL shader");if(e.shaderSource(i,s),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){const p=e.getShaderInfoLog(i);throw e.deleteShader(i),new Error(`Color key shader compile failed: ${p??"(no log)"}`)}return i},F=(e,r,s)=>{const i=e.createProgram();if(!i)throw new Error("Failed to create WebGL program");if(e.attachShader(i,r),e.attachShader(i,s),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){const p=e.getProgramInfoLog(i);throw e.deleteProgram(i),new Error(`Color key program link failed: ${p??"(no log)"}`)}return i},c=(e,r,s)=>{const i=E(e,e.VERTEX_SHADER,r),p=E(e,e.FRAGMENT_SHADER,s),g=F(e,i,p);return e.deleteShader(i),e.deleteShader(p),g},O=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},L=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw h("color key effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const s=c(r,o,m),i=r.createVertexArray();if(!i)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(i);const p=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),g=r.createBuffer();if(!g)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,g),r.bufferData(r.ARRAY_BUFFER,p,r.STATIC_DRAW);const y=r.getAttribLocation(s,"aPos"),P=r.getAttribLocation(s,"aUv");r.enableVertexAttribArray(y),r.vertexAttribPointer(y,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(P),r.vertexAttribPointer(P,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const a=O(r),G=document.createElement("canvas");G.width=1,G.height=1;const D=G.getContext("2d",{willReadFrequently:!0});if(!D)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,program:s,vao:i,vbo:g,textureSource:a,uniforms:{uSource:r.getUniformLocation(s,"uSource"),uKeyColor:r.getUniformLocation(s,"uKeyColor"),uSimilarity:r.getUniformLocation(s,"uSimilarity"),uSmoothness:r.getUniformLocation(s,"uSmoothness"),uSpillSuppression:r.getUniformLocation(s,"uSpillSuppression")},colorCtx:D,cachedColor:"",cachedColorRgba:[0,255,0,255]}},k=(e,r)=>{e.cachedColor!==r&&(e.cachedColor=r,e.cachedColorRgba=(0,f.zp)(e.colorCtx,r));const[s,i,p,g]=e.cachedColorRgba;if(g<=0)return[0,0,0];const y=g/255;return[Math.min(1,s/255/y),Math.min(1,i/255/y),Math.min(1,p/255/y)]},A=u({type:"dev.remotion.effects.colorKey",label:"colorKey()",documentationLink:"https://www.remotion.dev/docs/effects/color-key",calculateKey:e=>{const r=_(e);return`color-key-${r.keyColor}-${r.similarity}-${r.smoothness}-${r.spillSuppression}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:e=>{const r=document.createElement("canvas");r.width=1,r.height=1;const s=r.getContext("2d",{willReadFrequently:!0});if(!s)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,S.DS)(e,"color key"),colorCtx:s,cachedColor:"",cachedColorRgba:[0,255,0,255]}},apply:({source:e,width:r,height:s,params:i,state:p,gpuDevice:g})=>{if(!g)throw new Error("A WebGPU device is required for the color key effect");const y=_(i),P=k(p,y.keyColor);(0,S.UI)({state:p,source:e,width:r,height:s,device:g,shader:U,uniformData:new Float32Array([...P,y.similarity,y.smoothness,y.spillSuppression,0,0])})},cleanup:S.Gl}),webgl2:x.Internals.createEffectImplementation({setup:e=>L(e),apply:({source:e,width:r,height:s,params:i,state:p,flipSourceY:g})=>{const y=_(i),P=k(p,y.keyColor),{gl:a,program:G,textureSource:D,uniforms:T,vao:N}=p;a.viewport(0,0,r,s),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,D),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,g),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,e),a.useProgram(G),T.uSource&&a.uniform1i(T.uSource,0),T.uKeyColor&&a.uniform3f(T.uKeyColor,P[0],P[1],P[2]),T.uSimilarity&&a.uniform1f(T.uSimilarity,y.similarity),T.uSmoothness&&a.uniform1f(T.uSmoothness,y.smoothness),T.uSpillSuppression&&a.uniform1f(T.uSpillSuppression,y.spillSuppression),a.bindVertexArray(N),a.drawArrays(a.TRIANGLE_STRIP,0,4),a.bindVertexArray(null),a.bindTexture(a.TEXTURE_2D,null),a.useProgram(null)},cleanup:({gl:e,program:r,vao:s,vbo:i,textureSource:p})=>{e.deleteTexture(p),e.deleteBuffer(i),e.deleteProgram(r),e.deleteVertexArray(s)}})},schema:C,validateParams:R})},4075(M,w,b){b.d(w,{b3:()=>v,c1:()=>f,db:()=>S,fX:()=>U,gu:()=>x});var S=(u,h)=>{if(u===null||typeof u!="object")throw new TypeError(`${h} effect requires a parameters object, but got ${JSON.stringify(u)}`)},f=(u,h)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${h}" must be a finite number, but got ${JSON.stringify(u)}`)},v=(u,h)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${h}" must be a non-empty string, but got ${JSON.stringify(u)}`)},x=(u,h)=>{u!==void 0&&v(u,h)},U=(u,h)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${h}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(M,w,b){b.d(w,{DS:()=>U,Gl:()=>u,JR:()=>v,UI:()=>h,fH:()=>x});var S=new WeakMap,f=new WeakSet,v=({device:t,key:n,create:l})=>{if(f.has(t))throw new Error("Cannot create WebGPU resources with a lost device");let d=S.get(t);if(!d){d=new Map,S.set(t,d);const _=d;t.lost.then(()=>{f.add(t),_.clear(),S.delete(t)})}if(d.has(n))return d.get(n);const C=l();return d.set(n,C),C},x=`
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
`,U=(t,n)=>{const l=t.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:l,label:n,resources:null}},u=t=>{t.resources?.source?.texture.destroy(),t.resources?.uniforms.destroy(),t.resources?.auxiliary?.texture.destroy(),t.resources=null,t.context.unconfigure()},h=({state:t,source:n,device:l,shader:d,uniformData:C},_=null)=>{const R=_?.sourceFilter??"linear",o=_?.auxiliaryTexture??null,m="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,E="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,F=Math.max(16,Math.ceil(C.byteLength/16)*16);if(t.resources&&(t.resources.device!==l||t.resources.shader!==d||t.resources.uniformBufferSize!==F||t.resources.sourceFilter!==R||(t.resources.auxiliary?.width??null)!==(o?.width??null)||(t.resources.auxiliary?.height??null)!==(o?.height??null)||(t.resources.auxiliary?.format??null)!==(o?.format??null))&&u(t),!t.resources){const k=navigator.gpu.getPreferredCanvasFormat();t.context.configure({device:l,format:k,alphaMode:"premultiplied"});const A=v({device:l,key:JSON.stringify(["single-pass",d,k,R,o?.format??null]),create:()=>{const s=l.createShaderModule({code:d,label:t.label}),i=l.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),p=l.createRenderPipeline({label:t.label,layout:l.createPipelineLayout({bindGroupLayouts:[i]}),vertex:{module:s,entryPoint:"vertex"},fragment:{module:s,entryPoint:"fragment",targets:[{format:k}]},primitive:{topology:"triangle-list"}}),g=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:R,minFilter:R});return{pipeline:p,sampler:g,bindGroupLayout:i}}}),e=l.createBuffer({size:F,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),r=o?{texture:l.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;t.resources={device:l,shader:d,uniformBufferSize:F,sourceFilter:R,auxiliary:r,pipeline:A.pipeline,uniforms:e,sampler:A.sampler,bindGroupLayout:A.bindGroupLayout,source:null}}const{resources:c}=t;if(c.source&&(c.source.width!==m||c.source.height!==E)&&(c.source.texture.destroy(),c.source=null),!c.source){const k=l.createTexture({size:[m,E],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),A=l.createBindGroup({layout:c.bindGroupLayout,entries:[...c.auxiliary?[{binding:3,resource:c.auxiliary.texture.createView()}]:[],{binding:0,resource:k.createView()},{binding:1,resource:c.sampler},{binding:2,resource:{buffer:c.uniforms}}]});c.source={texture:k,bindGroup:A,width:m,height:E}}o&&c.auxiliary&&c.auxiliary.uploadedData!==o.data&&(l.queue.writeTexture({texture:c.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),c.auxiliary.uploadedData=o.data),l.queue.copyExternalImageToTexture({source:n},{texture:c.source.texture,premultipliedAlpha:!0},[m,E]),l.queue.writeBuffer(c.uniforms,0,C);const O=l.createCommandEncoder(),L=O.beginRenderPass({colorAttachments:[{view:t.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});L.setPipeline(c.pipeline),L.setBindGroup(0,c.source.bindGroup),L.draw(3),L.end(),l.queue.submit([O.finish()])}},8197(M,w,b){b.d(w,{$j:()=>v,FC:()=>n,HQ:()=>U,J:()=>h,Oj:()=>_,PQ:()=>f,XP:()=>d,Xb:()=>t,cz:()=>C,n7:()=>x,y0:()=>u,yk:()=>l,zp:()=>R});var S=b(4075),f=1,v=0,x=0,U={type:"number",min:0,max:1,step:.01,default:f,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:f,description:"Amount",hiddenFromList:!1},h={type:"number",min:-1,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},t={type:"rotation-degrees",step:1,default:x,description:"Degrees"},n=(o,m)=>{o!==void 0&&(0,S.c1)(o,m)},l=(o,m)=>{if(o<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(o)}`)},d=(o,m)=>{if(o<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(o)}`)},C=(o,m)=>{if(o<-1)throw new TypeError(`"${m}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(o)}`)},_=o=>Math.max(0,Math.min(255,o)),R=(o,m)=>{o.clearRect(0,0,1,1),o.fillStyle=m,o.fillRect(0,0,1,1);const{data:E}=o.getImageData(0,0,1,1);return[E[0],E[1],E[2],E[3]]}}}]);
