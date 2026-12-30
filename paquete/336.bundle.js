"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[336],{4075(R,T,m){m.d(T,{b3:()=>E,c1:()=>b,db:()=>h,fX:()=>_,gu:()=>P});var h=(s,f)=>{if(s===null||typeof s!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(s)}`)},b=(s,f)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(s)}`)},E=(s,f)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(s)}`)},P=(s,f)=>{s!==void 0&&E(s,f)},_=(s,f)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(s)}`)}},8840(R,T,m){m.d(T,{Ai:()=>b,Ms:()=>w,RA:()=>E,VO:()=>P,o6:()=>f,vc:()=>x});var h=m(3947),b=(o,i)=>{const e=o.getContext("webgl2");if(!e)throw h.Internals.createWebGL2ContextError("projection effect");const c=e.createProgram(),v=[];try{for(const[r,p]of[[e.VERTEX_SHADER,`#version 300 es
void main() {
 vec2 positions[3] = vec2[3](vec2(-1, -1), vec2(3, -1), vec2(-1, 3));
 gl_Position = vec4(positions[gl_VertexID], 0, 1);
}`],[e.FRAGMENT_SHADER,i]]){const d=e.createShader(r);if(v.push(d),e.shaderSource(d,p),e.compileShader(d),!e.getShaderParameter(d,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(d)??"Projection shader compilation failed");e.attachShader(c,d)}if(e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(c)??"Projection program linking failed")}catch(r){throw e.deleteProgram(c),r}finally{for(const r of v)e.deleteShader(r)}const a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),{gl:e,program:c,texture:a,vao:e.createVertexArray(),uniforms:e.getUniformLocation(c,"uParams"),source:e.getUniformLocation(c,"uSource")}},E=({state:o,source:i,width:e,height:c,flipSourceY:v,uniformData:a})=>{const{gl:r}=o;r.viewport(0,0,e,c),r.bindFramebuffer(r.FRAMEBUFFER,null),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.disable(r.SCISSOR_TEST),r.useProgram(o.program),r.bindVertexArray(o.vao),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,o.texture),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,i),r.uniform1i(o.source,0),r.uniform4fv(o.uniforms,a),r.drawArrays(r.TRIANGLES,0,3)},P=({gl:o,program:i,texture:e,vao:c})=>{o.deleteTexture(e),o.deleteProgram(i),o.deleteVertexArray(c)},_=new WeakMap,s=new WeakSet,f=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources=null,o.context.unconfigure()},x=(o,i)=>{const e=o.getContext("webgpu");if(!e)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:e,resources:null}},w=({state:o,source:i,device:e,shader:c,uniformData:v})=>{if(s.has(e))throw new Error("Cannot apply a WebGPU projection with a lost device");const a="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,r="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,p=navigator.gpu.getPreferredCanvasFormat();if(o.resources&&(o.resources.device!==e||o.resources.shader!==c||o.resources.format!==p||o.resources.uniforms.size!==v.byteLength)&&f(o),!o.resources){let l=_.get(e);if(!l){const D=new Map;l={pipelines:D,sampler:e.createSampler({addressModeU:"repeat",magFilter:"linear",minFilter:"linear"})},_.set(e,l),e.lost.then(()=>{s.add(e),D.clear(),_.delete(e)})}let g=l.pipelines.get(c);g||(g=new Map,l.pipelines.set(c,g));let u=g.get(p);if(!u){const D=e.createShaderModule({code:c});u=e.createRenderPipeline({layout:"auto",vertex:{module:D,entryPoint:"vertex"},fragment:{module:D,entryPoint:"fragment",targets:[{format:p}]},primitive:{topology:"triangle-list"}}),g.set(p,u)}o.context.configure({device:e,format:p,alphaMode:"premultiplied"});const y=e.createBuffer({size:v.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});o.resources={device:e,shader:c,format:p,pipeline:u,uniforms:y,sampler:l.sampler,source:null}}const{resources:d}=o;if(!d.source||d.source.width!==a||d.source.height!==r){const l=e.createTexture({size:[a,r],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});try{const g=e.createBindGroup({layout:d.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:l.createView()},{binding:1,resource:d.sampler},{binding:2,resource:{buffer:d.uniforms}}]});d.source?.texture.destroy(),d.source={texture:l,bindGroup:g,width:a,height:r}}catch(g){throw l.destroy(),g}}e.queue.copyExternalImageToTexture({source:i},{texture:d.source.texture,premultipliedAlpha:!0},[a,r]),e.queue.writeBuffer(d.uniforms,0,v);const t=e.createCommandEncoder(),n=t.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});n.setPipeline(d.pipeline),n.setBindGroup(0,d.source.bindGroup),n.draw(3),n.end(),e.queue.submit([t.finish()])}},8197(R,T,m){m.d(T,{$j:()=>E,FC:()=>w,HQ:()=>_,J:()=>f,Oj:()=>c,PQ:()=>b,XP:()=>i,Xb:()=>x,cz:()=>e,n7:()=>P,y0:()=>s,yk:()=>o,zp:()=>v});var h=m(4075),b=1,E=0,P=0,_={type:"number",min:0,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:b,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},x={type:"rotation-degrees",step:1,default:P,description:"Degrees"},w=(a,r)=>{a!==void 0&&(0,h.c1)(a,r)},o=(a,r)=>{if(a<0)throw new TypeError(`"${r}" must be >= 0, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${r}" must be <= 1, but got ${JSON.stringify(a)}`)},i=(a,r)=>{if(a<0)throw new TypeError(`"${r}" must be >= 0, but got ${JSON.stringify(a)}`)},e=(a,r)=>{if(a<-1)throw new TypeError(`"${r}" must be >= -1, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${r}" must be <= 1, but got ${JSON.stringify(a)}`)},c=a=>Math.max(0,Math.min(255,a)),v=(a,r)=>{a.clearRect(0,0,1,1),a.fillStyle=r,a.fillRect(0,0,1,1);const{data:p}=a.getImageData(0,0,1,1);return[p[0],p[1],p[2],p[3]]}},336(R,T,m){m.r(T),m.d(T,{pageTurn:()=>d});var h=m(8840),b=m(8197),E=m(4075),P=m(3947),_=`
struct Params {
  resolution: vec2f,
  foldPosition: vec2f,
  geometry: vec4f,
  paperColor: vec4f,
  back: vec4f,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

@vertex fn vertex(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let positions = array<vec2f, 3>(vec2f(-1, -1), vec2f(3, -1), vec2f(-1, 3));
  return vec4f(positions[index], 0, 1);
}

fn samplePage(pixel: vec2f) -> vec4f {
  if (any(pixel < vec2f(0)) || any(pixel >= params.resolution)) { return vec4f(0); }
  // The shared projection sampler wraps horizontally; pages must not wrap at the edges.
  let uv = clamp(pixel, vec2f(0.5), params.resolution - vec2f(0.5)) / params.resolution;
  return textureSampleLevel(source, sourceSampler, uv, 0);
}

@fragment fn fragment(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let radius = params.geometry.x;
  let direction = params.geometry.y;
  let normal = vec2f(-sin(direction), cos(direction));
  let distance = dot(position.xy - params.foldPosition, normal);
  let coverage = 1.0 - smoothstep(radius - max(fwidth(distance), 0.001), radius, distance);
  if (distance >= radius) { return vec4f(0); }

  var front = vec4f(0);
  var back = vec4f(0);
  var backDistance = 3.14159265359 * radius - distance;
  var backShade = 0.9;
  if (distance <= 0.0) {
    front = samplePage(position.xy);
  } else {
    let angle = asin(clamp(distance / radius, 0.0, 1.0));
    let frontDistance = radius * angle;
    backDistance = 3.14159265359 * radius - frontDistance;
    let light = params.geometry.z;
    let lightDot = normal.x * sin(light) - normal.y * cos(light);
    let shade = 1.0 - 0.4 * (angle / 1.57079632679) * (0.5 + 0.5 * lightDot);
    let color = samplePage(position.xy + normal * (frontDistance - distance));
    front = vec4f(color.rgb * shade, color.a);
    backShade = 0.6 + 0.4 * cos(angle);
  }
  let color = samplePage(position.xy + normal * (backDistance - distance));
  let tint = (1.0 - params.back.x) * params.paperColor.a;
  back = vec4f(mix(color.rgb, params.paperColor.rgb * color.a, tint) * backShade, color.a);
  if (params.geometry.w == 1.0) { return front * coverage; }
  if (params.geometry.w == 2.0) { return back * coverage; }
  // Premultiplied source-over: the curled back covers the front, which shows through its alpha.
  return (back + front * (1.0 - back.a)) * coverage;
}
`,s=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec4 uParams[4];
out vec4 fragColor;

vec4 samplePage(vec2 pixel) {
  vec2 resolution = uParams[0].xy;
  if (any(lessThan(pixel, vec2(0))) || any(greaterThanEqual(pixel, resolution))) { return vec4(0); }
  // The shared projection sampler wraps horizontally; pages must not wrap at the edges.
  vec2 uv = clamp(pixel, vec2(0.5), resolution - vec2(0.5)) / resolution;
  return textureLod(uSource, vec2(uv.x, 1.0 - uv.y), 0.0);
}

vec4 project(vec2 position) {
  float radius = uParams[1].x;
  float direction = uParams[1].y;
  vec2 normal = vec2(-sin(direction), cos(direction));
  float distance = dot(position - uParams[0].zw, normal);
  float coverage = 1.0 - smoothstep(radius - max(fwidth(distance), 0.001), radius, distance);
  if (distance >= radius) { return vec4(0); }

  vec4 front = vec4(0);
  vec4 back = vec4(0);
  float backDistance = 3.14159265359 * radius - distance;
  float backShade = 0.9;
  if (distance <= 0.0) {
    front = samplePage(position);
  } else {
    float angle = asin(clamp(distance / radius, 0.0, 1.0));
    float frontDistance = radius * angle;
    backDistance = 3.14159265359 * radius - frontDistance;
    float light = uParams[1].z;
    float lightDot = normal.x * sin(light) - normal.y * cos(light);
    float shade = 1.0 - 0.4 * (angle / 1.57079632679) * (0.5 + 0.5 * lightDot);
    vec4 color = samplePage(position + normal * (frontDistance - distance));
    front = vec4(color.rgb * shade, color.a);
    backShade = 0.6 + 0.4 * cos(angle);
  }
  vec4 color = samplePage(position + normal * (backDistance - distance));
  float tint = (1.0 - uParams[3].x) * uParams[2].a;
  back = vec4(mix(color.rgb, uParams[2].rgb * color.a, tint) * backShade, color.a);
  if (uParams[1].w == 1.0) { return front * coverage; }
  if (uParams[1].w == 2.0) { return back * coverage; }
  // Premultiplied source-over: the curled back covers the front, which shows through its alpha.
  return (back + front * (1.0 - back.a)) * coverage;
}

void main() { fragColor = project(vec2(gl_FragCoord.x, uParams[0].y - gl_FragCoord.y)); }
`,f=[.7,.7],x=315,w=60,o=-45,i="both",e=.25,c="#ffffff",v={foldPosition:{type:"uv-coordinate",default:f,description:"Fold position"},foldDirection:{type:"rotation-degrees",default:x,description:"Fold direction"},foldRadius:{type:"number",min:1,max:500,step:1,default:w,description:"Fold radius",hiddenFromList:!1},lightDirection:{type:"rotation-degrees",default:o,description:"Light direction"},render:{type:"enum",variants:{both:{},front:{},back:{}},default:i,description:"Faces"},backPageOpacity:{type:"number",min:0,max:1,step:.01,default:e,description:"Back image opacity",hiddenFromList:!1},paperColor:{type:"color",default:c,description:"Paper color"}},a=()=>{const t=document.createElement("canvas");t.width=1,t.height=1;const n=t.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("Could not create the page turn color context");return{colorCtx:n,cachedColor:null,cachedRgba:[255,255,255,255]}},r=t=>({foldPosition:t.foldPosition??f,foldDirection:t.foldDirection??x,foldRadius:t.foldRadius??w,lightDirection:t.lightDirection??o,render:t.render??i,backPageOpacity:t.backPageOpacity??e,paperColor:t.paperColor??c}),p=(t,n,l,g)=>{const u=r(t);n.cachedColor!==u.paperColor&&(n.cachedColor=u.paperColor,n.cachedRgba=(0,b.zp)(n.colorCtx,u.paperColor));const y=Math.PI/180;return new Float32Array([l,g,u.foldPosition[0]*l,u.foldPosition[1]*g,u.foldRadius,u.foldDirection%360*y,u.lightDirection%360*y,u.render==="front"?1:u.render==="back"?2:0,...n.cachedRgba.map(D=>D/255),u.backPageOpacity,0,0,0])},d=P.Internals.createEffect({type:"remotion/page-turn",label:"pageTurn()",documentationLink:"https://www.remotion.dev/docs/effects/page-turn",schema:v,validateParams:t=>{(0,E.db)(t,"Page turn");for(const l of["foldDirection","foldRadius","lightDirection","backPageOpacity"])(0,b.FC)(t[l],l);(0,E.gu)(t.paperColor,"paperColor");const n=r(t);if(n.foldRadius<=0)throw new TypeError('"foldRadius" must be greater than 0');if((0,b.yk)(n.backPageOpacity,"backPageOpacity"),t.foldPosition!==void 0&&(!Array.isArray(t.foldPosition)||t.foldPosition.length!==2||!Number.isFinite(t.foldPosition[0])||!Number.isFinite(t.foldPosition[1])))throw new TypeError('"foldPosition" must contain two finite numbers');if(t.render!==void 0&&t.render!=="both"&&t.render!=="front"&&t.render!=="back")throw new TypeError('"render" must be "both", "front", or "back"')},calculateKey:t=>{const n=r(t);return`page-turn-${n.foldPosition.join(",")}-${n.foldDirection}-${n.foldRadius}-${n.lightDirection}-${n.render}-${n.backPageOpacity}-${n.paperColor}`},implementations:{webgpu:P.Internals.createEffectImplementation({setup:t=>({...a(),...(0,h.vc)(t,"page turn")}),apply:({source:t,width:n,height:l,params:g,state:u,gpuDevice:y})=>{if(!y)throw new Error("A WebGPU device is required for the page turn effect");(0,h.Ms)({source:t,width:n,height:l,state:u,device:y,shader:_,uniformData:p(g,u,n,l)})},cleanup:h.o6}),webgl2:P.Internals.createEffectImplementation({setup:t=>({...a(),...(0,h.Ai)(t,s)}),apply:({source:t,width:n,height:l,params:g,state:u,flipSourceY:y})=>{(0,h.RA)({source:t,width:n,height:l,state:u,flipSourceY:y,uniformData:p(g,u,n,l)})},cleanup:h.VO})}})}}]);
