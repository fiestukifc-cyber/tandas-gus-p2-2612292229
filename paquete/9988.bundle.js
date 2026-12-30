"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[9988],{4075(I,S,h){h.d(S,{b3:()=>y,c1:()=>g,db:()=>E,fX:()=>R,gu:()=>T});var E=(s,v)=>{if(s===null||typeof s!="object")throw new TypeError(`${v} effect requires a parameters object, but got ${JSON.stringify(s)}`)},g=(s,v)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${v}" must be a finite number, but got ${JSON.stringify(s)}`)},y=(s,v)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${v}" must be a non-empty string, but got ${JSON.stringify(s)}`)},T=(s,v)=>{s!==void 0&&y(s,v)},R=(s,v)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${v}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(I,S,h){h.d(S,{DS:()=>R,Gl:()=>s,JR:()=>y,UI:()=>v,fH:()=>T});var E=new WeakMap,g=new WeakSet,y=({device:i,key:n,create:u})=>{if(g.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let m=E.get(i);if(!m){m=new Map,E.set(i,m);const w=m;i.lost.then(()=>{g.add(i),w.clear(),E.delete(i)})}if(m.has(n))return m.get(n);const x=u();return m.set(n,x),x},T=`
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
`,R=(i,n)=>{const u=i.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:u,label:n,resources:null}},s=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},v=({state:i,source:n,device:u,shader:m,uniformData:x},w=null)=>{const P=w?.sourceFilter??"linear",t=w?.auxiliaryTexture??null,f="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,_="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,D=Math.max(16,Math.ceil(x.byteLength/16)*16);if(i.resources&&(i.resources.device!==u||i.resources.shader!==m||i.resources.uniformBufferSize!==D||i.resources.sourceFilter!==P||(i.resources.auxiliary?.width??null)!==(t?.width??null)||(i.resources.auxiliary?.height??null)!==(t?.height??null)||(i.resources.auxiliary?.format??null)!==(t?.format??null))&&s(i),!i.resources){const e=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:u,format:e,alphaMode:"premultiplied"});const r=y({device:u,key:JSON.stringify(["single-pass",m,e,P,t?.format??null]),create:()=>{const d=u.createShaderModule({code:m,label:i.label}),p=u.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),b=u.createRenderPipeline({label:i.label,layout:u.createPipelineLayout({bindGroupLayouts:[p]}),vertex:{module:d,entryPoint:"vertex"},fragment:{module:d,entryPoint:"fragment",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),G=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:P,minFilter:P});return{pipeline:b,sampler:G,bindGroupLayout:p}}}),c=u.createBuffer({size:D,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),o=t?{texture:u.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;i.resources={device:u,shader:m,uniformBufferSize:D,sourceFilter:P,auxiliary:o,pipeline:r.pipeline,uniforms:c,sampler:r.sampler,bindGroupLayout:r.bindGroupLayout,source:null}}const{resources:l}=i;if(l.source&&(l.source.width!==f||l.source.height!==_)&&(l.source.texture.destroy(),l.source=null),!l.source){const e=u.createTexture({size:[f,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),r=u.createBindGroup({layout:l.bindGroupLayout,entries:[...l.auxiliary?[{binding:3,resource:l.auxiliary.texture.createView()}]:[],{binding:0,resource:e.createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:l.uniforms}}]});l.source={texture:e,bindGroup:r,width:f,height:_}}t&&l.auxiliary&&l.auxiliary.uploadedData!==t.data&&(u.queue.writeTexture({texture:l.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),l.auxiliary.uploadedData=t.data),u.queue.copyExternalImageToTexture({source:n},{texture:l.source.texture,premultipliedAlpha:!0},[f,_]),u.queue.writeBuffer(l.uniforms,0,x);const L=u.createCommandEncoder(),A=L.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});A.setPipeline(l.pipeline),A.setBindGroup(0,l.source.bindGroup),A.draw(3),A.end(),u.queue.submit([L.finish()])}},8197(I,S,h){h.d(S,{$j:()=>y,FC:()=>n,HQ:()=>R,J:()=>v,Oj:()=>w,PQ:()=>g,XP:()=>m,Xb:()=>i,cz:()=>x,n7:()=>T,y0:()=>s,yk:()=>u,zp:()=>P});var E=h(4075),g=1,y=0,T=0,R={type:"number",min:0,max:1,step:.01,default:g,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:g,description:"Amount",hiddenFromList:!1},v={type:"number",min:-1,max:1,step:.01,default:y,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:T,description:"Degrees"},n=(t,f)=>{t!==void 0&&(0,E.c1)(t,f)},u=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},m=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`)},x=(t,f)=>{if(t<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},w=t=>Math.max(0,Math.min(255,t)),P=(t,f)=>{t.clearRect(0,0,1,1),t.fillStyle=f,t.fillRect(0,0,1,1);const{data:_}=t.getImageData(0,0,1,1);return[_[0],_[1],_[2],_[3]]}},9988(I,S,h){h.r(S),h.d(S,{mirror:()=>A});var E=h(9728),g=h(8197),y=h(4075),T=h(3947),R=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,s=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uPosition;
uniform int uDirection;
uniform bool uInvert;

void main() {
	vec2 srcUv = vUv;
	float coord = uDirection == 0 ? vUv.x : vUv.y;
	bool shouldMirror = uInvert ? coord < uPosition : coord > uPosition;

	if (shouldMirror) {
		float mirrored = 2.0 * uPosition - coord;
		if (uDirection == 0) {
			srcUv.x = mirrored;
		} else {
			srcUv.y = mirrored;
		}
	}

	fragColor = texture(uSource, clamp(srcUv, vec2(0.0), vec2(1.0)));
}
`,{createWebGL2ContextError:v}=T.Internals,i=(e,r,c)=>{const o=e.createShader(r);if(!o)throw new Error("Failed to create WebGL shader");if(e.shaderSource(o,c),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){const d=e.getShaderInfoLog(o);throw e.deleteShader(o),new Error(`Shader compile failed: ${d??"(no log)"}`)}return o},n=(e,r,c)=>{const o=e.createProgram();if(!o)throw new Error("Failed to create WebGL program");if(e.attachShader(o,r),e.attachShader(o,c),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){const d=e.getProgramInfoLog(o);throw e.deleteProgram(o),new Error(`Program link failed: ${d??"(no log)"}`)}return o},u=(e,r,c)=>{const o=i(e,e.VERTEX_SHADER,r),d=i(e,e.FRAGMENT_SHADER,c),p=n(e,o,d);return e.deleteShader(o),e.deleteShader(d),p},m=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},x=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw v("mirror effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const c=u(r,R,s),o=r.createVertexArray();if(!o)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(o);const d=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),p=r.createBuffer();if(!p)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,p),r.bufferData(r.ARRAY_BUFFER,d,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const b=m(r);return{gl:r,program:c,vao:o,vbo:p,textureSource:b,uniforms:{uSource:r.getUniformLocation(c,"uSource"),uPosition:r.getUniformLocation(c,"uPosition"),uDirection:r.getUniformLocation(c,"uDirection"),uInvert:r.getUniformLocation(c,"uInvert")}}},w=e=>{const{gl:r,program:c,vao:o,vbo:d,textureSource:p}=e;r.deleteTexture(p),r.deleteBuffer(d),r.deleteProgram(c),r.deleteVertexArray(o)},P=e=>{const{gl:r,vao:c}=e;r.bindVertexArray(c),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)},t=({state:e,source:r,width:c,height:o,position:d,direction:p,invert:b,flipSourceY:G})=>{const{gl:a,program:O,textureSource:M,uniforms:U}=e;a.viewport(0,0,c,o),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,G),a.bindTexture(a.TEXTURE_2D,M),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(O),U.uSource&&a.uniform1i(U.uSource,0),U.uPosition&&a.uniform1f(U.uPosition,d),U.uDirection&&a.uniform1i(U.uDirection,p==="horizontal"?0:1),U.uInvert&&a.uniform1i(U.uInvert,b?1:0),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,M),P(e),a.bindTexture(a.TEXTURE_2D,null),a.useProgram(null)},f=`
${E.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params { values: vec4f, }
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  var uv = vec2f(input.uv.x, 1.0 - input.uv.y);
  let vertical = params.values.y != 0.0;
  let coord = select(uv.x, uv.y, vertical);
  let position = params.values.x;
  let shouldMirror = select(coord > position, coord < position, params.values.z != 0.0);
  if (shouldMirror) {
    let mirrored = 2.0 * position - coord;
    if (vertical) { uv.y = mirrored; } else { uv.x = mirrored; }
  }
  return textureSampleLevel(source, sourceSampler, clamp(vec2f(uv.x, 1.0 - uv.y), vec2f(0), vec2f(1)), 0);
}
`,{createEffect:_}=T.Internals,D={direction:{type:"enum",variants:{horizontal:{},vertical:{}},default:"horizontal",description:"Direction"},position:{type:"number",min:0,max:1,step:.01,default:.5,description:"Position",hiddenFromList:!1},invert:{type:"boolean",default:!1,description:"Invert"}},l=e=>({direction:e.direction??"horizontal",position:e.position??.5,invert:e.invert??!1}),L=e=>{if((0,y.db)(e,"Mirror"),(0,g.FC)(e.position,"position"),e.direction!==void 0&&e.direction!=="horizontal"&&e.direction!=="vertical")throw new TypeError(`"direction" must be "horizontal" or "vertical", but got ${JSON.stringify(e.direction)}`);if(e.invert!==void 0&&typeof e.invert!="boolean")throw new TypeError(`"invert" must be a boolean, but got ${JSON.stringify(e.invert)}`);const{position:r}=l(e);(0,g.yk)(r,"position")},A=_({type:"dev.remotion.effects.mirror",label:"mirror()",documentationLink:"https://www.remotion.dev/docs/effects/mirror",calculateKey:e=>{const r=l(e);return`mirror-${r.direction}-${r.position}-${r.invert?1:0}`},implementations:{webgpu:T.Internals.createEffectImplementation({setup:e=>(0,E.DS)(e,"mirror"),apply:({source:e,width:r,height:c,params:o,state:d,gpuDevice:p})=>{if(!p)throw new Error("A WebGPU device is required for the mirror effect");const b=l(o),G=new Float32Array([b.position,b.direction==="horizontal"?0:1,b.invert?1:0,0]);(0,E.UI)({state:d,source:e,width:r,height:c,device:p,shader:f,uniformData:G})},cleanup:E.Gl}),webgl2:T.Internals.createEffectImplementation({setup:e=>x(e),apply:({source:e,width:r,height:c,params:o,state:d,flipSourceY:p})=>{const b=l(o);t({state:d,source:e,width:r,height:c,position:b.position,direction:b.direction,invert:b.invert,flipSourceY:p})},cleanup:e=>w(e)})},schema:D,validateParams:L})}}]);
