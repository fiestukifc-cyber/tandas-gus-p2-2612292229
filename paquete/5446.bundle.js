"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5446],{3065(I,T,c){c.r(T),c.d(T,{fisheye:()=>B});var h=c(9728),b=c(8060),y=c(8197),F=c(4075),x=c(3947),f=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,E=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uCenter;
uniform float uFieldOfView;
uniform float uRadius;
uniform float uZoom;
uniform float uAspect;

void main() {
	vec2 toCenter = vUv - uCenter;
	vec2 aspectCorrected = vec2(toCenter.x * uAspect, toCenter.y);

	float dist = length(aspectCorrected);
	float r = dist / max(uRadius, 0.0001);

	if (r > 1.0 || uFieldOfView <= 0.0001) {
		fragColor = texture(uSource, vUv);
		return;
	}

	float halfFov = uFieldOfView * 0.5;
	float warped = tan(r * halfFov) / tan(halfFov);

	float scale = (dist > 0.00001) ? (warped * uRadius / dist) : 0.0;
	vec2 warpedAspect = aspectCorrected * scale;
	vec2 warpedOffset = vec2(warpedAspect.x / uAspect, warpedAspect.y);
	warpedOffset /= max(uZoom, 0.0001);

	vec2 srcUv = uCenter + warpedOffset;

	if (
		srcUv.x < 0.0 ||
		srcUv.x > 1.0 ||
		srcUv.y < 0.0 ||
		srcUv.y > 1.0
	) {
		fragColor = vec4(0.0);
		return;
	}

	fragColor = texture(uSource, srcUv);
}
`,{createWebGL2ContextError:i}=x.Internals,o=(e,r,u)=>{const a=e.createShader(r);if(!a)throw new Error("Failed to create WebGL shader");if(e.shaderSource(a,u),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)){const m=e.getShaderInfoLog(a);throw e.deleteShader(a),new Error(`Shader compile failed: ${m??"(no log)"}`)}return a},s=(e,r,u)=>{const a=e.createProgram();if(!a)throw new Error("Failed to create WebGL program");if(e.attachShader(a,r),e.attachShader(a,u),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS)){const m=e.getProgramInfoLog(a);throw e.deleteProgram(a),new Error(`Program link failed: ${m??"(no log)"}`)}return a},p=(e,r,u)=>{const a=o(e,e.VERTEX_SHADER,r),m=o(e,e.FRAGMENT_SHADER,u),v=s(e,a,m);return e.deleteShader(a),e.deleteShader(m),v},A=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},R=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw i("fisheye effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const u=p(r,f,E),a=r.createVertexArray();if(!a)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(a);const m=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),v=r.createBuffer();if(!v)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,v),r.bufferData(r.ARRAY_BUFFER,m,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const _=A(r);return{gl:r,program:u,vao:a,vbo:v,textureSource:_,uniforms:{uSource:r.getUniformLocation(u,"uSource"),uCenter:r.getUniformLocation(u,"uCenter"),uFieldOfView:r.getUniformLocation(u,"uFieldOfView"),uRadius:r.getUniformLocation(u,"uRadius"),uZoom:r.getUniformLocation(u,"uZoom"),uAspect:r.getUniformLocation(u,"uAspect")}}},S=e=>{const{gl:r,program:u,vao:a,vbo:m,textureSource:v}=e;r.deleteTexture(v),r.deleteBuffer(m),r.deleteProgram(u),r.deleteVertexArray(a)},t=e=>{const{gl:r,vao:u}=e;r.bindVertexArray(u),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)},d=({state:e,source:r,width:u,height:a,center:m,fieldOfView:v,radius:_,zoom:W,flipSourceY:X})=>{const{gl:n,program:H,textureSource:$,uniforms:g}=e;if(n.viewport(0,0,u,a),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,X),n.bindTexture(n.TEXTURE_2D,$),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r),n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.useProgram(H),g.uSource&&n.uniform1i(g.uSource,0),g.uCenter){const z=(0,b.S)(m);n.uniform2f(g.uCenter,z[0],z[1])}g.uFieldOfView&&n.uniform1f(g.uFieldOfView,v),g.uRadius&&n.uniform1f(g.uRadius,_),g.uZoom&&n.uniform1f(g.uZoom,W),g.uAspect&&n.uniform1f(g.uAspect,u/a),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,$),t(e),n.bindTexture(n.TEXTURE_2D,null),n.useProgram(null)},w=`
${h.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params { centerAndLens: vec4f, zoomAndAspect: vec4f, }
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let center = params.centerAndLens.xy;
  let fieldOfView = params.centerAndLens.z;
  let radius = params.centerAndLens.w;
  let zoom = params.zoomAndAspect.x;
  let aspect = params.zoomAndAspect.y;
  let toCenter = input.uv - center;
  let corrected = vec2f(toCenter.x * aspect, toCenter.y);
  let dist = length(corrected);
  let r = dist / max(radius, 0.0001);
  if (r > 1.0 || fieldOfView <= 0.0001) {
    return textureSampleLevel(source, sourceSampler, input.uv, 0);
  }
  let halfFov = fieldOfView * 0.5;
  let warped = tan(r * halfFov) / tan(halfFov);
  var scale = 0.0;
  if (dist > 0.00001) { scale = warped * radius / dist; }
  let warpedAspect = corrected * scale;
  let offset = vec2f(warpedAspect.x / aspect, warpedAspect.y) / max(zoom, 0.0001);
  let uv = center + offset;
  if (any(uv < vec2f(0)) || any(uv > vec2f(1))) { return vec4f(0); }
  return textureSampleLevel(source, sourceSampler, uv, 0);
}
`,{createEffect:C}=x.Internals,l=2.5,D=[.5,.5],O=1,U=1,P=Math.PI,N={fieldOfView:{type:"number",min:0,max:P,step:.01,default:l,description:"Field of view",hiddenFromList:!1},center:{type:"uv-coordinate",min:0,max:1,step:.01,default:D,description:"Center"},radius:{type:"number",min:.01,max:3,step:.01,default:O,description:"Radius",hiddenFromList:!1},zoom:{type:"number",min:.1,max:5,step:.01,default:U,description:"Zoom",hiddenFromList:!1}},L=e=>({fieldOfView:e.fieldOfView??l,center:[...e.center??D],radius:e.radius??O,zoom:e.zoom??U}),V=(e,r)=>{if(e!==void 0&&(!Array.isArray(e)||e.length!==2||e.some(u=>typeof u!="number"||!Number.isFinite(u))))throw new TypeError(`"${r}" must be a [number, number] tuple`)},G=(e,r)=>{if(e<=0)throw new TypeError(`"${r}" must be greater than 0, but got ${JSON.stringify(e)}`)},M=e=>{(0,F.db)(e,"Fisheye"),(0,y.FC)(e.fieldOfView,"fieldOfView"),V(e.center,"center"),(0,y.FC)(e.radius,"radius"),(0,y.FC)(e.zoom,"zoom");const r=L(e);if((0,y.XP)(r.fieldOfView,"fieldOfView"),r.fieldOfView>P)throw new TypeError(`"fieldOfView" must be <= ${P}, but got ${JSON.stringify(r.fieldOfView)}`);G(r.radius,"radius"),G(r.zoom,"zoom")},B=C({type:"dev.remotion.effects.fisheye",label:"fisheye()",documentationLink:"https://www.remotion.dev/docs/effects/fisheye",calculateKey:e=>{const r=L(e);return`fisheye-${r.fieldOfView}-${r.center.join(":")}-${r.radius}-${r.zoom}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:e=>(0,h.DS)(e,"fisheye"),apply:({source:e,width:r,height:u,params:a,state:m,gpuDevice:v})=>{if(!v)throw new Error("A WebGPU device is required for the fisheye effect");const _=L(a),W=new Float32Array([_.center[0],_.center[1],_.fieldOfView,_.radius,_.zoom,r/u,0,0]);(0,h.UI)({state:m,source:e,width:r,height:u,device:v,shader:w,uniformData:W})},cleanup:h.Gl}),webgl2:x.Internals.createEffectImplementation({setup:e=>R(e),apply:({source:e,width:r,height:u,params:a,state:m,flipSourceY:v})=>{const _=L(a);d({state:m,source:e,width:r,height:u,center:_.center,fieldOfView:_.fieldOfView,radius:_.radius,zoom:_.zoom,flipSourceY:v})},cleanup:e=>S(e)})},schema:N,validateParams:M})},4075(I,T,c){c.d(T,{b3:()=>y,c1:()=>b,db:()=>h,fX:()=>x,gu:()=>F});var h=(f,E)=>{if(f===null||typeof f!="object")throw new TypeError(`${E} effect requires a parameters object, but got ${JSON.stringify(f)}`)},b=(f,E)=>{if(typeof f!="number"||!Number.isFinite(f))throw new TypeError(`"${E}" must be a finite number, but got ${JSON.stringify(f)}`)},y=(f,E)=>{if(typeof f!="string"||f.length===0)throw new TypeError(`"${E}" must be a non-empty string, but got ${JSON.stringify(f)}`)},F=(f,E)=>{f!==void 0&&y(f,E)},x=(f,E)=>{if(f!==void 0&&typeof f!="boolean")throw new TypeError(`"${E}" must be a boolean, but got ${JSON.stringify(f)}`)}},9728(I,T,c){c.d(T,{DS:()=>x,Gl:()=>f,JR:()=>y,UI:()=>E,fH:()=>F});var h=new WeakMap,b=new WeakSet,y=({device:i,key:o,create:s})=>{if(b.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let p=h.get(i);if(!p){p=new Map,h.set(i,p);const R=p;i.lost.then(()=>{b.add(i),R.clear(),h.delete(i)})}if(p.has(o))return p.get(o);const A=s();return p.set(o,A),A},F=`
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
`,x=(i,o)=>{const s=i.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${o} effect`);return{context:s,label:o,resources:null}},f=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},E=({state:i,source:o,device:s,shader:p,uniformData:A},R=null)=>{const S=R?.sourceFilter??"linear",t=R?.auxiliaryTexture??null,d="displayWidth"in o?o.displayWidth:"videoWidth"in o?o.videoWidth:"naturalWidth"in o?o.naturalWidth:typeof o.width=="number"?o.width:o.width.baseVal.value,w="displayHeight"in o?o.displayHeight:"videoHeight"in o?o.videoHeight:"naturalHeight"in o?o.naturalHeight:typeof o.height=="number"?o.height:o.height.baseVal.value,C=Math.max(16,Math.ceil(A.byteLength/16)*16);if(i.resources&&(i.resources.device!==s||i.resources.shader!==p||i.resources.uniformBufferSize!==C||i.resources.sourceFilter!==S||(i.resources.auxiliary?.width??null)!==(t?.width??null)||(i.resources.auxiliary?.height??null)!==(t?.height??null)||(i.resources.auxiliary?.format??null)!==(t?.format??null))&&f(i),!i.resources){const U=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:s,format:U,alphaMode:"premultiplied"});const P=y({device:s,key:JSON.stringify(["single-pass",p,U,S,t?.format??null]),create:()=>{const V=s.createShaderModule({code:p,label:i.label}),G=s.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),M=s.createRenderPipeline({label:i.label,layout:s.createPipelineLayout({bindGroupLayouts:[G]}),vertex:{module:V,entryPoint:"vertex"},fragment:{module:V,entryPoint:"fragment",targets:[{format:U}]},primitive:{topology:"triangle-list"}}),B=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:S,minFilter:S});return{pipeline:M,sampler:B,bindGroupLayout:G}}}),N=s.createBuffer({size:C,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),L=t?{texture:s.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;i.resources={device:s,shader:p,uniformBufferSize:C,sourceFilter:S,auxiliary:L,pipeline:P.pipeline,uniforms:N,sampler:P.sampler,bindGroupLayout:P.bindGroupLayout,source:null}}const{resources:l}=i;if(l.source&&(l.source.width!==d||l.source.height!==w)&&(l.source.texture.destroy(),l.source=null),!l.source){const U=s.createTexture({size:[d,w],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),P=s.createBindGroup({layout:l.bindGroupLayout,entries:[...l.auxiliary?[{binding:3,resource:l.auxiliary.texture.createView()}]:[],{binding:0,resource:U.createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:l.uniforms}}]});l.source={texture:U,bindGroup:P,width:d,height:w}}t&&l.auxiliary&&l.auxiliary.uploadedData!==t.data&&(s.queue.writeTexture({texture:l.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),l.auxiliary.uploadedData=t.data),s.queue.copyExternalImageToTexture({source:o},{texture:l.source.texture,premultipliedAlpha:!0},[d,w]),s.queue.writeBuffer(l.uniforms,0,A);const D=s.createCommandEncoder(),O=D.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});O.setPipeline(l.pipeline),O.setBindGroup(0,l.source.bindGroup),O.draw(3),O.end(),s.queue.submit([D.finish()])}},8060(I,T,c){c.d(T,{S:()=>h});var h=b=>[b[0],1-b[1]]},8197(I,T,c){c.d(T,{$j:()=>y,FC:()=>o,HQ:()=>x,J:()=>E,Oj:()=>R,PQ:()=>b,XP:()=>p,Xb:()=>i,cz:()=>A,n7:()=>F,y0:()=>f,yk:()=>s,zp:()=>S});var h=c(4075),b=1,y=0,F=0,x={type:"number",min:0,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},f={type:"number",min:0,step:.01,default:b,description:"Amount",hiddenFromList:!1},E={type:"number",min:-1,max:1,step:.01,default:y,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:F,description:"Degrees"},o=(t,d)=>{t!==void 0&&(0,h.c1)(t,d)},s=(t,d)=>{if(t<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(t)}`)},p=(t,d)=>{if(t<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(t)}`)},A=(t,d)=>{if(t<-1)throw new TypeError(`"${d}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(t)}`)},R=t=>Math.max(0,Math.min(255,t)),S=(t,d)=>{t.clearRect(0,0,1,1),t.fillStyle=d,t.fillRect(0,0,1,1);const{data:w}=t.getImageData(0,0,1,1);return[w[0],w[1],w[2],w[3]]}}}]);
