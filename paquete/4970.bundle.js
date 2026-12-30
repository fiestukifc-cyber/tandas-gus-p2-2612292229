"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[4970],{4075(w,T,f){f.d(T,{b3:()=>b,c1:()=>g,db:()=>m,fX:()=>_,gu:()=>h});var m=(s,u)=>{if(s===null||typeof s!="object")throw new TypeError(`${u} effect requires a parameters object, but got ${JSON.stringify(s)}`)},g=(s,u)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${u}" must be a finite number, but got ${JSON.stringify(s)}`)},b=(s,u)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${u}" must be a non-empty string, but got ${JSON.stringify(s)}`)},h=(s,u)=>{s!==void 0&&b(s,u)},_=(s,u)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${u}" must be a boolean, but got ${JSON.stringify(s)}`)}},8840(w,T,f){f.d(T,{Ai:()=>g,Ms:()=>P,RA:()=>b,VO:()=>h,o6:()=>u,vc:()=>E});var m=f(3947),g=(t,n)=>{const r=t.getContext("webgl2");if(!r)throw m.Internals.createWebGL2ContextError("projection effect");const c=r.createProgram(),p=[];try{for(const[e,a]of[[r.VERTEX_SHADER,`#version 300 es
void main() {
 vec2 positions[3] = vec2[3](vec2(-1, -1), vec2(3, -1), vec2(-1, 3));
 gl_Position = vec4(positions[gl_VertexID], 0, 1);
}`],[r.FRAGMENT_SHADER,n]]){const i=r.createShader(e);if(p.push(i),r.shaderSource(i,a),r.compileShader(i),!r.getShaderParameter(i,r.COMPILE_STATUS))throw new Error(r.getShaderInfoLog(i)??"Projection shader compilation failed");r.attachShader(c,i)}if(r.linkProgram(c),!r.getProgramParameter(c,r.LINK_STATUS))throw new Error(r.getProgramInfoLog(c)??"Projection program linking failed")}catch(e){throw r.deleteProgram(c),e}finally{for(const e of p)r.deleteShader(e)}const o=r.createTexture();return r.bindTexture(r.TEXTURE_2D,o),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.REPEAT),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),{gl:r,program:c,texture:o,vao:r.createVertexArray(),uniforms:r.getUniformLocation(c,"uParams"),source:r.getUniformLocation(c,"uSource")}},b=({state:t,source:n,width:r,height:c,flipSourceY:p,uniformData:o})=>{const{gl:e}=t;e.viewport(0,0,r,c),e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.useProgram(t.program),e.bindVertexArray(t.vao),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t.texture),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,p),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),e.uniform1i(t.source,0),e.uniform4fv(t.uniforms,o),e.drawArrays(e.TRIANGLES,0,3)},h=({gl:t,program:n,texture:r,vao:c})=>{t.deleteTexture(r),t.deleteProgram(n),t.deleteVertexArray(c)},_=new WeakMap,s=new WeakSet,u=t=>{t.resources?.source?.texture.destroy(),t.resources?.uniforms.destroy(),t.resources=null,t.context.unconfigure()},E=(t,n)=>{const r=t.getContext("webgpu");if(!r)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:r,resources:null}},P=({state:t,source:n,device:r,shader:c,uniformData:p})=>{if(s.has(r))throw new Error("Cannot apply a WebGPU projection with a lost device");const o="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,e="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,a=navigator.gpu.getPreferredCanvasFormat();if(t.resources&&(t.resources.device!==r||t.resources.shader!==c||t.resources.format!==a||t.resources.uniforms.size!==p.byteLength)&&u(t),!t.resources){let d=_.get(r);if(!d){const x=new Map;d={pipelines:x,sampler:r.createSampler({addressModeU:"repeat",magFilter:"linear",minFilter:"linear"})},_.set(r,d),r.lost.then(()=>{s.add(r),x.clear(),_.delete(r)})}let y=d.pipelines.get(c);y||(y=new Map,d.pipelines.set(c,y));let S=y.get(a);if(!S){const x=r.createShaderModule({code:c});S=r.createRenderPipeline({layout:"auto",vertex:{module:x,entryPoint:"vertex"},fragment:{module:x,entryPoint:"fragment",targets:[{format:a}]},primitive:{topology:"triangle-list"}}),y.set(a,S)}t.context.configure({device:r,format:a,alphaMode:"premultiplied"});const R=r.createBuffer({size:p.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});t.resources={device:r,shader:c,format:a,pipeline:S,uniforms:R,sampler:d.sampler,source:null}}const{resources:i}=t;if(!i.source||i.source.width!==o||i.source.height!==e){const d=r.createTexture({size:[o,e],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});try{const y=r.createBindGroup({layout:i.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:d.createView()},{binding:1,resource:i.sampler},{binding:2,resource:{buffer:i.uniforms}}]});i.source?.texture.destroy(),i.source={texture:d,bindGroup:y,width:o,height:e}}catch(y){throw d.destroy(),y}}r.queue.copyExternalImageToTexture({source:n},{texture:i.source.texture,premultipliedAlpha:!0},[o,e]),r.queue.writeBuffer(i.uniforms,0,p);const l=r.createCommandEncoder(),v=l.beginRenderPass({colorAttachments:[{view:t.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});v.setPipeline(i.pipeline),v.setBindGroup(0,i.source.bindGroup),v.draw(3),v.end(),r.queue.submit([l.finish()])}},8197(w,T,f){f.d(T,{$j:()=>b,FC:()=>P,HQ:()=>_,J:()=>u,Oj:()=>c,PQ:()=>g,XP:()=>n,Xb:()=>E,cz:()=>r,n7:()=>h,y0:()=>s,yk:()=>t,zp:()=>p});var m=f(4075),g=1,b=0,h=0,_={type:"number",min:0,max:1,step:.01,default:g,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:g,description:"Amount",hiddenFromList:!1},u={type:"number",min:-1,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},E={type:"rotation-degrees",step:1,default:h,description:"Degrees"},P=(o,e)=>{o!==void 0&&(0,m.c1)(o,e)},t=(o,e)=>{if(o<0)throw new TypeError(`"${e}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${e}" must be <= 1, but got ${JSON.stringify(o)}`)},n=(o,e)=>{if(o<0)throw new TypeError(`"${e}" must be >= 0, but got ${JSON.stringify(o)}`)},r=(o,e)=>{if(o<-1)throw new TypeError(`"${e}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${e}" must be <= 1, but got ${JSON.stringify(o)}`)},c=o=>Math.max(0,Math.min(255,o)),p=(o,e)=>{o.clearRect(0,0,1,1),o.fillStyle=e,o.fillRect(0,0,1,1);const{data:a}=o.getImageData(0,0,1,1);return[a[0],a[1],a[2],a[3]]}},4970(w,T,f){f.r(T),f.d(T,{sphere:()=>o});var m=f(8840),g=f(8197),b=f(4075),h=f(3947),_=`
struct Params {
  resolution: vec2f,
  center: vec2f,
  radius: f32,
  padding: f32,
  shading: f32,
  faces: f32,
  rotation: vec4f,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

@vertex fn vertex(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let positions = array<vec2f, 3>(vec2f(-1, -1), vec2f(3, -1), vec2f(-1, 3));
  return vec4f(positions[index], 0, 1);
}

fn sampleFace(normal: vec3f, inverse: mat3x3f) -> vec4f {
  let local = inverse * normal;
  // Longitude wraps at the seam; latitude spans the complete image height.
  let uv = vec2f(fract(atan2(local.x, local.z) / 6.28318530718 + 0.5), asin(clamp(local.y, -1.0, 1.0)) / 3.14159265359 + 0.5);
  let color = textureSampleLevel(source, sourceSampler, uv, 0);
  let shade = mix(1.0, abs(normal.z), params.shading);
  return vec4f(color.rgb * shade, color.a);
}

@fragment fn fragment(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let p = (position.xy - params.center) / params.radius;
  let distanceSquared = dot(p, p);
  let coverage = 1.0 - smoothstep(1.0 - fwidth(distanceSquared), 1.0, distanceSquared);
  if (distanceSquared >= 1.0) { return vec4f(0); }
  let z = sqrt(1.0 - distanceSquared);
  let s = sin(params.rotation.xyz);
  let c = cos(params.rotation.xyz);
  let rx = mat3x3f(vec3f(1, 0, 0), vec3f(0, c.x, s.x), vec3f(0, -s.x, c.x));
  let ry = mat3x3f(vec3f(c.y, 0, -s.y), vec3f(0, 1, 0), vec3f(s.y, 0, c.y));
  let rz = mat3x3f(vec3f(c.z, s.z, 0), vec3f(-s.z, c.z, 0), vec3f(0, 0, 1));
  let inverse = transpose(rz * ry * rx);
  let front = sampleFace(vec3f(p, z), inverse);
  let back = sampleFace(vec3f(p, -z), inverse);
  if (params.faces == 1) { return front * coverage; }
  if (params.faces == 2) { return back * coverage; }
  return (front + back * (1.0 - front.a)) * coverage;
}
`,s=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec4 uParams[3];
out vec4 fragColor;
vec4 sampleFace(vec3 normal, mat3 inverseRotation) {
  vec3 local = inverseRotation * normal;
  // Longitude wraps at the seam; latitude spans the complete image height.
  vec2 uv = vec2(fract(atan(local.x, local.z) / 6.28318530718 + 0.5), asin(clamp(local.y, -1.0, 1.0)) / 3.14159265359 + 0.5);
  vec4 color = textureLod(uSource, vec2(uv.x, 1.0 - uv.y), 0.0);
  float shade = mix(1.0, abs(normal.z), uParams[1].z);
  return vec4(color.rgb * shade, color.a);
}

vec4 project(vec2 position) {
  vec2 p = (position - uParams[0].zw) / uParams[1].x;
  float distanceSquared = dot(p, p);
  float coverage = 1.0 - smoothstep(1.0 - fwidth(distanceSquared), 1.0, distanceSquared);
  if (distanceSquared >= 1.0) { return vec4(0); }
  float z = sqrt(1.0 - distanceSquared);
  vec3 s = sin(uParams[2].xyz);
  vec3 c = cos(uParams[2].xyz);
  mat3 rx = mat3(vec3(1, 0, 0), vec3(0, c.x, s.x), vec3(0, -s.x, c.x));
  mat3 ry = mat3(vec3(c.y, 0, -s.y), vec3(0, 1, 0), vec3(s.y, 0, c.y));
  mat3 rz = mat3(vec3(c.z, s.z, 0), vec3(-s.z, c.z, 0), vec3(0, 0, 1));
  mat3 inverseRotation = transpose(rz * ry * rx);
  vec4 front = sampleFace(vec3(p, z), inverseRotation);
  vec4 back = sampleFace(vec3(p, -z), inverseRotation);
  if (uParams[1].w == 1.0) { return front * coverage; }
  if (uParams[1].w == 2.0) { return back * coverage; }
  return (front + back * (1.0 - front.a)) * coverage;
}

void main() { fragColor = project(vec2(gl_FragCoord.x, uParams[0].y - gl_FragCoord.y)); }
`,u=250,E=0,P=[.5,.5],t="both",n=.35,r={radius:{type:"number",min:1,max:1e3,step:1,default:u,description:"Radius",hiddenFromList:!1},rotationX:{type:"rotation-degrees",default:E,description:"X rotation"},rotationY:{type:"rotation-degrees",default:E,description:"Y rotation"},rotationZ:{type:"rotation-degrees",default:E,description:"Z rotation"},position:{type:"uv-coordinate",default:P,description:"Position"},render:{type:"enum",variants:{both:{},front:{},back:{}},default:t,description:"Faces"},shading:{type:"number",min:0,max:1,step:.01,default:n,description:"Shading",hiddenFromList:!1}},c=e=>({radius:e.radius??u,rotationX:e.rotationX??E,rotationY:e.rotationY??E,rotationZ:e.rotationZ??E,position:e.position??P,render:e.render??t,shading:e.shading??n}),p=(e,a,i)=>{const l=c(e),v=Math.PI/180;return new Float32Array([a,i,l.position[0]*a,l.position[1]*i,l.radius,0,l.shading,l.render==="front"?1:l.render==="back"?2:0,l.rotationX%360*v,l.rotationY%360*v,l.rotationZ%360*v,0])},o=h.Internals.createEffect({type:"remotion/sphere",label:"sphere()",documentationLink:"https://www.remotion.dev/docs/effects/sphere",schema:r,validateParams:e=>{(0,b.db)(e,"Sphere");for(const i of["radius","rotationX","rotationY","rotationZ","shading"])(0,g.FC)(e[i],i);const a=c(e);if(a.radius<=0)throw new TypeError('"radius" must be greater than 0');if((0,g.yk)(a.shading,"shading"),e.position!==void 0&&(!Array.isArray(e.position)||e.position.length!==2||!Number.isFinite(e.position[0])||!Number.isFinite(e.position[1])))throw new TypeError('"position" must contain two finite numbers');if(e.render!==void 0&&e.render!=="both"&&e.render!=="front"&&e.render!=="back")throw new TypeError('"render" must be "both", "front", or "back"')},calculateKey:e=>{const a=c(e);return`sphere-${a.radius}-${a.rotationX}-${a.rotationY}-${a.rotationZ}-${a.position.join(",")}-${a.render}-${a.shading}`},implementations:{webgpu:h.Internals.createEffectImplementation({setup:e=>(0,m.vc)(e,"sphere"),apply:({source:e,width:a,height:i,params:l,state:v,gpuDevice:d})=>{if(!d)throw new Error("A WebGPU device is required for the sphere effect");(0,m.Ms)({source:e,width:a,height:i,state:v,device:d,shader:_,uniformData:p(l,a,i)})},cleanup:m.o6}),webgl2:h.Internals.createEffectImplementation({setup:e=>(0,m.Ai)(e,s),apply:({source:e,width:a,height:i,params:l,state:v,flipSourceY:d})=>(0,m.RA)({source:e,width:a,height:i,state:v,flipSourceY:d,uniformData:p(l,a,i)}),cleanup:m.VO})}})}}]);
