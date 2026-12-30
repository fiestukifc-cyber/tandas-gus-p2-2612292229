"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5551],{5551(R,x,f){f.r(x),f.d(x,{cylinder:()=>o});var v=f(8840),y=f(8197),b=f(4075),h=f(3947),E=`
struct Params {
  resolution: vec2f,
  center: vec2f,
  radius: f32,
  spin: f32,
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

fn sampleFace(point: vec3f, inverse: mat3x3f, rotation: mat3x3f) -> vec4f {
  let local = inverse * point;
  let uv = vec2f(fract((atan2(local.x, local.z) + params.spin) / 6.28318530718 + 0.5), local.y / params.resolution.y + 0.5);
  let color = textureSampleLevel(source, sourceSampler, uv, 0);
  if (uv.y < 0 || uv.y > 1) { return vec4f(0); }
  let normal = rotation * vec3f(local.x / params.radius, 0, local.z / params.radius);
  let shade = mix(1.0, abs(normal.z), params.shading);
  return vec4f(color.rgb * shade, color.a);
}

@fragment fn fragment(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let s = sin(params.rotation.xyz);
  let c = cos(params.rotation.xyz);
  let rx = mat3x3f(vec3f(1, 0, 0), vec3f(0, c.x, s.x), vec3f(0, -s.x, c.x));
  let ry = mat3x3f(vec3f(c.y, 0, -s.y), vec3f(0, 1, 0), vec3f(s.y, 0, c.y));
  let rz = mat3x3f(vec3f(c.z, s.z, 0), vec3f(-s.z, c.z, 0), vec3f(0, 0, 1));
  let rotation = rz * ry * rx;
  let axis = rotation[1];
  let p = position.xy - params.center;
  // Orthographic viewing ray intersecting the rotated, open cylinder wall.
  let a = 1.0 - axis.z * axis.z;
  let da = dot(p, axis.xy);
  let b = -da * axis.z;
  let discriminant = b * b - a * (dot(p, p) - da * da - params.radius * params.radius);
  if (a < 0.000001 || discriminant <= 0) { return vec4f(0); }
  let root = sqrt(discriminant);
  let inverse = transpose(rotation);
  let front = sampleFace(vec3f(p, (-b + root) / a), inverse, rotation);
  let back = sampleFace(vec3f(p, (-b - root) / a), inverse, rotation);
  if (params.faces == 1) { return front; }
  if (params.faces == 2) { return back; }
  // Both the texture and output use premultiplied alpha.
  return front + back * (1.0 - front.a);
}
`,s=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec4 uParams[3];
out vec4 fragColor;
vec4 sampleFace(vec3 point, mat3 inverseRotation, mat3 rotation) {
  vec3 local = inverseRotation * point;
  vec2 uv = vec2(fract((atan(local.x, local.z) + uParams[1].y) / 6.28318530718 + 0.5), local.y / uParams[0].xy.y + 0.5);
  vec4 color = textureLod(uSource, vec2(uv.x, 1.0 - uv.y), 0.0);
  if (uv.y < 0.0 || uv.y > 1.0) { return vec4(0); }
  vec3 normal = rotation * vec3(local.x / uParams[1].x, 0, local.z / uParams[1].x);
  float shade = mix(1.0, abs(normal.z), uParams[1].z);
  return vec4(color.rgb * shade, color.a);
}

vec4 project(vec2 position) {
  vec3 s = sin(uParams[2].xyz);
  vec3 c = cos(uParams[2].xyz);
  mat3 rx = mat3(vec3(1, 0, 0), vec3(0, c.x, s.x), vec3(0, -s.x, c.x));
  mat3 ry = mat3(vec3(c.y, 0, -s.y), vec3(0, 1, 0), vec3(s.y, 0, c.y));
  mat3 rz = mat3(vec3(c.z, s.z, 0), vec3(-s.z, c.z, 0), vec3(0, 0, 1));
  mat3 rotation = rz * ry * rx;
  vec3 axis = rotation[1];
  vec2 p = position - uParams[0].zw;
  // Orthographic viewing ray intersecting the rotated, open cylinder wall.
  float a = 1.0 - axis.z * axis.z;
  float da = dot(p, axis.xy);
  float b = -da * axis.z;
  float discriminant = b * b - a * (dot(p, p) - da * da - uParams[1].x * uParams[1].x);
  if (a < 0.000001 || discriminant <= 0.0) { return vec4(0); }
  float root = sqrt(discriminant);
  mat3 inverseRotation = transpose(rotation);
  vec4 front = sampleFace(vec3(p, (-b + root) / a), inverseRotation, rotation);
  vec4 back = sampleFace(vec3(p, (-b - root) / a), inverseRotation, rotation);
  if (uParams[1].w == 1.0) { return front; }
  if (uParams[1].w == 2.0) { return back; }
  // Both the texture and output use premultiplied alpha.
  return front + back * (1.0 - front.a);
}

void main() { fragColor = project(vec2(gl_FragCoord.x, uParams[0].y - gl_FragCoord.y)); }
`,l=250,g=0,T=[.5,.5],t="both",i=.35,r={radius:{type:"number",min:1,max:1e3,step:1,default:l,description:"Radius",hiddenFromList:!1},rotation:{type:"rotation-degrees",default:g,description:"Texture rotation"},rotationX:{type:"rotation-degrees",default:g,description:"X rotation"},rotationY:{type:"rotation-degrees",default:g,description:"Y rotation"},rotationZ:{type:"rotation-degrees",default:g,description:"Z rotation"},position:{type:"uv-coordinate",default:T,description:"Position"},render:{type:"enum",variants:{both:{},front:{},back:{}},default:t,description:"Faces"},shading:{type:"number",min:0,max:1,step:.01,default:i,description:"Shading",hiddenFromList:!1}},c=e=>({radius:e.radius??l,rotation:e.rotation??g,rotationX:e.rotationX??g,rotationY:e.rotationY??g,rotationZ:e.rotationZ??g,position:e.position??T,render:e.render??t,shading:e.shading??i}),p=(e,a,n)=>{const u=c(e),m=Math.PI/180;return new Float32Array([a,n,u.position[0]*a,u.position[1]*n,u.radius,u.rotation%360*m,u.shading,u.render==="front"?1:u.render==="back"?2:0,u.rotationX%360*m,u.rotationY%360*m,u.rotationZ%360*m,0])},o=h.Internals.createEffect({type:"remotion/cylinder",label:"cylinder()",documentationLink:"https://www.remotion.dev/docs/effects/cylinder",schema:r,validateParams:e=>{(0,b.db)(e,"Cylinder");for(const n of["radius","rotation","rotationX","rotationY","rotationZ","shading"])(0,y.FC)(e[n],n);const a=c(e);if(a.radius<=0)throw new TypeError('"radius" must be greater than 0');if((0,y.yk)(a.shading,"shading"),e.position!==void 0&&(!Array.isArray(e.position)||e.position.length!==2||!Number.isFinite(e.position[0])||!Number.isFinite(e.position[1])))throw new TypeError('"position" must contain two finite numbers');if(e.render!==void 0&&e.render!=="both"&&e.render!=="front"&&e.render!=="back")throw new TypeError('"render" must be "both", "front", or "back"')},calculateKey:e=>{const a=c(e);return`cylinder-${a.radius}-${a.rotation}-${a.rotationX}-${a.rotationY}-${a.rotationZ}-${a.position.join(",")}-${a.render}-${a.shading}`},implementations:{webgpu:h.Internals.createEffectImplementation({setup:e=>(0,v.vc)(e,"cylinder"),apply:({source:e,width:a,height:n,params:u,state:m,gpuDevice:d})=>{if(!d)throw new Error("A WebGPU device is required for the cylinder effect");(0,v.Ms)({source:e,width:a,height:n,state:m,device:d,shader:E,uniformData:p(u,a,n)})},cleanup:v.o6}),webgl2:h.Internals.createEffectImplementation({setup:e=>(0,v.Ai)(e,s),apply:({source:e,width:a,height:n,params:u,state:m,flipSourceY:d})=>(0,v.RA)({source:e,width:a,height:n,state:m,flipSourceY:d,uniformData:p(u,a,n)}),cleanup:v.VO})}})},4075(R,x,f){f.d(x,{b3:()=>b,c1:()=>y,db:()=>v,fX:()=>E,gu:()=>h});var v=(s,l)=>{if(s===null||typeof s!="object")throw new TypeError(`${l} effect requires a parameters object, but got ${JSON.stringify(s)}`)},y=(s,l)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${l}" must be a finite number, but got ${JSON.stringify(s)}`)},b=(s,l)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${l}" must be a non-empty string, but got ${JSON.stringify(s)}`)},h=(s,l)=>{s!==void 0&&b(s,l)},E=(s,l)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${l}" must be a boolean, but got ${JSON.stringify(s)}`)}},8840(R,x,f){f.d(x,{Ai:()=>y,Ms:()=>T,RA:()=>b,VO:()=>h,o6:()=>l,vc:()=>g});var v=f(3947),y=(t,i)=>{const r=t.getContext("webgl2");if(!r)throw v.Internals.createWebGL2ContextError("projection effect");const c=r.createProgram(),p=[];try{for(const[e,a]of[[r.VERTEX_SHADER,`#version 300 es
void main() {
 vec2 positions[3] = vec2[3](vec2(-1, -1), vec2(3, -1), vec2(-1, 3));
 gl_Position = vec4(positions[gl_VertexID], 0, 1);
}`],[r.FRAGMENT_SHADER,i]]){const n=r.createShader(e);if(p.push(n),r.shaderSource(n,a),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS))throw new Error(r.getShaderInfoLog(n)??"Projection shader compilation failed");r.attachShader(c,n)}if(r.linkProgram(c),!r.getProgramParameter(c,r.LINK_STATUS))throw new Error(r.getProgramInfoLog(c)??"Projection program linking failed")}catch(e){throw r.deleteProgram(c),e}finally{for(const e of p)r.deleteShader(e)}const o=r.createTexture();return r.bindTexture(r.TEXTURE_2D,o),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.REPEAT),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),{gl:r,program:c,texture:o,vao:r.createVertexArray(),uniforms:r.getUniformLocation(c,"uParams"),source:r.getUniformLocation(c,"uSource")}},b=({state:t,source:i,width:r,height:c,flipSourceY:p,uniformData:o})=>{const{gl:e}=t;e.viewport(0,0,r,c),e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.useProgram(t.program),e.bindVertexArray(t.vao),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,t.texture),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,p),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),e.uniform1i(t.source,0),e.uniform4fv(t.uniforms,o),e.drawArrays(e.TRIANGLES,0,3)},h=({gl:t,program:i,texture:r,vao:c})=>{t.deleteTexture(r),t.deleteProgram(i),t.deleteVertexArray(c)},E=new WeakMap,s=new WeakSet,l=t=>{t.resources?.source?.texture.destroy(),t.resources?.uniforms.destroy(),t.resources=null,t.context.unconfigure()},g=(t,i)=>{const r=t.getContext("webgpu");if(!r)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:r,resources:null}},T=({state:t,source:i,device:r,shader:c,uniformData:p})=>{if(s.has(r))throw new Error("Cannot apply a WebGPU projection with a lost device");const o="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,e="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,a=navigator.gpu.getPreferredCanvasFormat();if(t.resources&&(t.resources.device!==r||t.resources.shader!==c||t.resources.format!==a||t.resources.uniforms.size!==p.byteLength)&&l(t),!t.resources){let d=E.get(r);if(!d){const P=new Map;d={pipelines:P,sampler:r.createSampler({addressModeU:"repeat",magFilter:"linear",minFilter:"linear"})},E.set(r,d),r.lost.then(()=>{s.add(r),P.clear(),E.delete(r)})}let _=d.pipelines.get(c);_||(_=new Map,d.pipelines.set(c,_));let w=_.get(a);if(!w){const P=r.createShaderModule({code:c});w=r.createRenderPipeline({layout:"auto",vertex:{module:P,entryPoint:"vertex"},fragment:{module:P,entryPoint:"fragment",targets:[{format:a}]},primitive:{topology:"triangle-list"}}),_.set(a,w)}t.context.configure({device:r,format:a,alphaMode:"premultiplied"});const A=r.createBuffer({size:p.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});t.resources={device:r,shader:c,format:a,pipeline:w,uniforms:A,sampler:d.sampler,source:null}}const{resources:n}=t;if(!n.source||n.source.width!==o||n.source.height!==e){const d=r.createTexture({size:[o,e],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});try{const _=r.createBindGroup({layout:n.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:d.createView()},{binding:1,resource:n.sampler},{binding:2,resource:{buffer:n.uniforms}}]});n.source?.texture.destroy(),n.source={texture:d,bindGroup:_,width:o,height:e}}catch(_){throw d.destroy(),_}}r.queue.copyExternalImageToTexture({source:i},{texture:n.source.texture,premultipliedAlpha:!0},[o,e]),r.queue.writeBuffer(n.uniforms,0,p);const u=r.createCommandEncoder(),m=u.beginRenderPass({colorAttachments:[{view:t.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});m.setPipeline(n.pipeline),m.setBindGroup(0,n.source.bindGroup),m.draw(3),m.end(),r.queue.submit([u.finish()])}},8197(R,x,f){f.d(x,{$j:()=>b,FC:()=>T,HQ:()=>E,J:()=>l,Oj:()=>c,PQ:()=>y,XP:()=>i,Xb:()=>g,cz:()=>r,n7:()=>h,y0:()=>s,yk:()=>t,zp:()=>p});var v=f(4075),y=1,b=0,h=0,E={type:"number",min:0,max:1,step:.01,default:y,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:y,description:"Amount",hiddenFromList:!1},l={type:"number",min:-1,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},g={type:"rotation-degrees",step:1,default:h,description:"Degrees"},T=(o,e)=>{o!==void 0&&(0,v.c1)(o,e)},t=(o,e)=>{if(o<0)throw new TypeError(`"${e}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${e}" must be <= 1, but got ${JSON.stringify(o)}`)},i=(o,e)=>{if(o<0)throw new TypeError(`"${e}" must be >= 0, but got ${JSON.stringify(o)}`)},r=(o,e)=>{if(o<-1)throw new TypeError(`"${e}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${e}" must be <= 1, but got ${JSON.stringify(o)}`)},c=o=>Math.max(0,Math.min(255,o)),p=(o,e)=>{o.clearRect(0,0,1,1),o.fillStyle=e,o.fillRect(0,0,1,1);const{data:a}=o.getImageData(0,0,1,1);return[a[0],a[1],a[2],a[3]]}}}]);
