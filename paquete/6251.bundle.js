"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[6251],{6251(L,S,E){E.r(S),E.d(S,{barrelDistortion:()=>R});var h=E(9728),v=E(8197),g=E(4075),T=E(3947),A=`#version 300 es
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
uniform float uAmount;

void main() {
	vec2 centered = vUv * 2.0 - 1.0;
	vec2 warped = centered;
	warped.x *= 1.0 + uAmount * centered.y * centered.y;
	warped.y *= 1.0 + uAmount * centered.x * centered.x;

	vec2 srcUv = warped * 0.5 + 0.5;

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
`,{createWebGL2ContextError:b}=T.Internals,a=(e,r,d)=>{const o=e.createShader(r);if(!o)throw new Error("Failed to create WebGL shader");if(e.shaderSource(o,d),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){const c=e.getShaderInfoLog(o);throw e.deleteShader(o),new Error(`Shader compile failed: ${c??"(no log)"}`)}return o},n=(e,r,d)=>{const o=e.createProgram();if(!o)throw new Error("Failed to create WebGL program");if(e.attachShader(o,r),e.attachShader(o,d),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){const c=e.getProgramInfoLog(o);throw e.deleteProgram(o),new Error(`Program link failed: ${c??"(no log)"}`)}return o},u=(e,r,d)=>{const o=a(e,e.VERTEX_SHADER,r),c=a(e,e.FRAGMENT_SHADER,d),m=n(e,o,c);return e.deleteShader(o),e.deleteShader(c),m},p=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},x=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw b("barrel distortion effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const d=u(r,A,s),o=r.createVertexArray();if(!o)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(o);const c=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),m=r.createBuffer();if(!m)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,m),r.bufferData(r.ARRAY_BUFFER,c,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const i=p(r);return{gl:r,program:d,vao:o,vbo:m,textureSource:i,uniforms:{uSource:r.getUniformLocation(d,"uSource"),uAmount:r.getUniformLocation(d,"uAmount")}}},w=e=>{const{gl:r,program:d,vao:o,vbo:c,textureSource:m}=e;r.deleteTexture(m),r.deleteBuffer(c),r.deleteProgram(d),r.deleteVertexArray(o)},y=e=>{const{gl:r,vao:d}=e;r.bindVertexArray(d),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)},t=({state:e,source:r,width:d,height:o,amount:c,flipSourceY:m})=>{const{gl:i,program:F,textureSource:O,uniforms:G}=e;i.viewport(0,0,d,o),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m),i.bindTexture(i.TEXTURE_2D,O),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,r),i.bindTexture(i.TEXTURE_2D,null),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(F),G.uSource&&i.uniform1i(G.uSource,0),G.uAmount&&i.uniform1f(G.uAmount,c),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,O),y(e),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},f=`
${h.fH}
struct Params { amount: vec4f, }
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let centered = input.uv * 2.0 - 1.0;
  var warped = centered;
  warped.x *= 1.0 + params.amount.x * centered.y * centered.y;
  warped.y *= 1.0 + params.amount.x * centered.x * centered.x;
  let uv = warped * 0.5 + 0.5;
  if (any(uv < vec2f(0)) || any(uv > vec2f(1))) { return vec4f(0); }
  return textureSampleLevel(source, sourceSampler, uv, 0);
}
`,{createEffect:_}=T.Internals,P=.25,l={amount:{type:"number",min:0,max:1,step:.01,default:P,description:"Amount",hiddenFromList:!1}},U=e=>({amount:e.amount??P}),D=e=>{(0,g.db)(e,"Barrel distortion"),(0,v.FC)(e.amount,"amount");const r=U(e);(0,v.yk)(r.amount,"amount")},R=_({type:"dev.remotion.effects.barrelDistortion",label:"barrelDistortion()",documentationLink:"https://www.remotion.dev/docs/effects/barrel-distortion",calculateKey:e=>`barrel-distortion-${U(e).amount}`,implementations:{webgpu:T.Internals.createEffectImplementation({setup:e=>(0,h.DS)(e,"barrel-distortion"),apply:({source:e,width:r,height:d,params:o,state:c,gpuDevice:m})=>{if(!m)throw new Error("A WebGPU device is required for the barrel-distortion effect");(0,h.UI)({state:c,source:e,width:r,height:d,device:m,shader:f,uniformData:new Float32Array([U(o).amount,0,0,0])})},cleanup:h.Gl}),webgl2:T.Internals.createEffectImplementation({setup:e=>x(e),apply:({source:e,width:r,height:d,params:o,state:c,flipSourceY:m})=>{const i=U(o);t({state:c,source:e,width:r,height:d,amount:i.amount,flipSourceY:m})},cleanup:e=>w(e)})},schema:l,validateParams:D})},4075(L,S,E){E.d(S,{b3:()=>g,c1:()=>v,db:()=>h,fX:()=>A,gu:()=>T});var h=(s,b)=>{if(s===null||typeof s!="object")throw new TypeError(`${b} effect requires a parameters object, but got ${JSON.stringify(s)}`)},v=(s,b)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${b}" must be a finite number, but got ${JSON.stringify(s)}`)},g=(s,b)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${b}" must be a non-empty string, but got ${JSON.stringify(s)}`)},T=(s,b)=>{s!==void 0&&g(s,b)},A=(s,b)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${b}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(L,S,E){E.d(S,{DS:()=>A,Gl:()=>s,JR:()=>g,UI:()=>b,fH:()=>T});var h=new WeakMap,v=new WeakSet,g=({device:a,key:n,create:u})=>{if(v.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let p=h.get(a);if(!p){p=new Map,h.set(a,p);const w=p;a.lost.then(()=>{v.add(a),w.clear(),h.delete(a)})}if(p.has(n))return p.get(n);const x=u();return p.set(n,x),x},T=`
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
`,A=(a,n)=>{const u=a.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:u,label:n,resources:null}},s=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},b=({state:a,source:n,device:u,shader:p,uniformData:x},w=null)=>{const y=w?.sourceFilter??"linear",t=w?.auxiliaryTexture??null,f="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,_="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,P=Math.max(16,Math.ceil(x.byteLength/16)*16);if(a.resources&&(a.resources.device!==u||a.resources.shader!==p||a.resources.uniformBufferSize!==P||a.resources.sourceFilter!==y||(a.resources.auxiliary?.width??null)!==(t?.width??null)||(a.resources.auxiliary?.height??null)!==(t?.height??null)||(a.resources.auxiliary?.format??null)!==(t?.format??null))&&s(a),!a.resources){const R=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:u,format:R,alphaMode:"premultiplied"});const e=g({device:u,key:JSON.stringify(["single-pass",p,R,y,t?.format??null]),create:()=>{const o=u.createShaderModule({code:p,label:a.label}),c=u.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),m=u.createRenderPipeline({label:a.label,layout:u.createPipelineLayout({bindGroupLayouts:[c]}),vertex:{module:o,entryPoint:"vertex"},fragment:{module:o,entryPoint:"fragment",targets:[{format:R}]},primitive:{topology:"triangle-list"}}),i=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:m,sampler:i,bindGroupLayout:c}}}),r=u.createBuffer({size:P,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),d=t?{texture:u.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;a.resources={device:u,shader:p,uniformBufferSize:P,sourceFilter:y,auxiliary:d,pipeline:e.pipeline,uniforms:r,sampler:e.sampler,bindGroupLayout:e.bindGroupLayout,source:null}}const{resources:l}=a;if(l.source&&(l.source.width!==f||l.source.height!==_)&&(l.source.texture.destroy(),l.source=null),!l.source){const R=u.createTexture({size:[f,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),e=u.createBindGroup({layout:l.bindGroupLayout,entries:[...l.auxiliary?[{binding:3,resource:l.auxiliary.texture.createView()}]:[],{binding:0,resource:R.createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:l.uniforms}}]});l.source={texture:R,bindGroup:e,width:f,height:_}}t&&l.auxiliary&&l.auxiliary.uploadedData!==t.data&&(u.queue.writeTexture({texture:l.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),l.auxiliary.uploadedData=t.data),u.queue.copyExternalImageToTexture({source:n},{texture:l.source.texture,premultipliedAlpha:!0},[f,_]),u.queue.writeBuffer(l.uniforms,0,x);const U=u.createCommandEncoder(),D=U.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});D.setPipeline(l.pipeline),D.setBindGroup(0,l.source.bindGroup),D.draw(3),D.end(),u.queue.submit([U.finish()])}},8197(L,S,E){E.d(S,{$j:()=>g,FC:()=>n,HQ:()=>A,J:()=>b,Oj:()=>w,PQ:()=>v,XP:()=>p,Xb:()=>a,cz:()=>x,n7:()=>T,y0:()=>s,yk:()=>u,zp:()=>y});var h=E(4075),v=1,g=0,T=0,A={type:"number",min:0,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:v,description:"Amount",hiddenFromList:!1},b={type:"number",min:-1,max:1,step:.01,default:g,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:T,description:"Degrees"},n=(t,f)=>{t!==void 0&&(0,h.c1)(t,f)},u=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},p=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`)},x=(t,f)=>{if(t<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},w=t=>Math.max(0,Math.min(255,t)),y=(t,f)=>{t.clearRect(0,0,1,1),t.fillStyle=f,t.fillRect(0,0,1,1);const{data:_}=t.getImageData(0,0,1,1);return[_[0],_[1],_[2],_[3]]}}}]);
