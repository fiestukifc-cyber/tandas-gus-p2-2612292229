"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8439],{4075(F,x,g){g.d(x,{b3:()=>_,c1:()=>v,db:()=>h,fX:()=>S,gu:()=>U});var h=(s,m)=>{if(s===null||typeof s!="object")throw new TypeError(`${m} effect requires a parameters object, but got ${JSON.stringify(s)}`)},v=(s,m)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${m}" must be a finite number, but got ${JSON.stringify(s)}`)},_=(s,m)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${m}" must be a non-empty string, but got ${JSON.stringify(s)}`)},U=(s,m)=>{s!==void 0&&_(s,m)},S=(s,m)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${m}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(F,x,g){g.d(x,{DS:()=>S,Gl:()=>s,JR:()=>_,UI:()=>m,fH:()=>U});var h=new WeakMap,v=new WeakSet,_=({device:i,key:a,create:u})=>{if(v.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let p=h.get(i);if(!p){p=new Map,h.set(i,p);const P=p;i.lost.then(()=>{v.add(i),P.clear(),h.delete(i)})}if(p.has(a))return p.get(a);const y=u();return p.set(a,y),y},U=`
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
`,S=(i,a)=>{const u=i.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:u,label:a,resources:null}},s=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},m=({state:i,source:a,device:u,shader:p,uniformData:y},P=null)=>{const E=P?.sourceFilter??"linear",r=P?.auxiliaryTexture??null,c="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,b="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value,O=Math.max(16,Math.ceil(y.byteLength/16)*16);if(i.resources&&(i.resources.device!==u||i.resources.shader!==p||i.resources.uniformBufferSize!==O||i.resources.sourceFilter!==E||(i.resources.auxiliary?.width??null)!==(r?.width??null)||(i.resources.auxiliary?.height??null)!==(r?.height??null)||(i.resources.auxiliary?.format??null)!==(r?.format??null))&&s(i),!i.resources){const A=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:u,format:A,alphaMode:"premultiplied"});const L=_({device:u,key:JSON.stringify(["single-pass",p,A,E,r?.format??null]),create:()=>{const f=u.createShaderModule({code:p,label:i.label}),d=u.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),o=u.createRenderPipeline({label:i.label,layout:u.createPipelineLayout({bindGroupLayouts:[d]}),vertex:{module:f,entryPoint:"vertex"},fragment:{module:f,entryPoint:"fragment",targets:[{format:A}]},primitive:{topology:"triangle-list"}}),w=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:E,minFilter:E});return{pipeline:o,sampler:w,bindGroupLayout:d}}}),t=u.createBuffer({size:O,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),e=r?{texture:u.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;i.resources={device:u,shader:p,uniformBufferSize:O,sourceFilter:E,auxiliary:e,pipeline:L.pipeline,uniforms:t,sampler:L.sampler,bindGroupLayout:L.bindGroupLayout,source:null}}const{resources:l}=i;if(l.source&&(l.source.width!==c||l.source.height!==b)&&(l.source.texture.destroy(),l.source=null),!l.source){const A=u.createTexture({size:[c,b],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),L=u.createBindGroup({layout:l.bindGroupLayout,entries:[...l.auxiliary?[{binding:3,resource:l.auxiliary.texture.createView()}]:[],{binding:0,resource:A.createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:l.uniforms}}]});l.source={texture:A,bindGroup:L,width:c,height:b}}r&&l.auxiliary&&l.auxiliary.uploadedData!==r.data&&(u.queue.writeTexture({texture:l.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),l.auxiliary.uploadedData=r.data),u.queue.copyExternalImageToTexture({source:a},{texture:l.source.texture,premultipliedAlpha:!0},[c,b]),u.queue.writeBuffer(l.uniforms,0,y);const M=u.createCommandEncoder(),R=M.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});R.setPipeline(l.pipeline),R.setBindGroup(0,l.source.bindGroup),R.draw(3),R.end(),u.queue.submit([M.finish()])}},8060(F,x,g){g.d(x,{S:()=>h});var h=v=>[v[0],1-v[1]]},8197(F,x,g){g.d(x,{$j:()=>_,FC:()=>a,HQ:()=>S,J:()=>m,Oj:()=>P,PQ:()=>v,XP:()=>p,Xb:()=>i,cz:()=>y,n7:()=>U,y0:()=>s,yk:()=>u,zp:()=>E});var h=g(4075),v=1,_=0,U=0,S={type:"number",min:0,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:v,description:"Amount",hiddenFromList:!1},m={type:"number",min:-1,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:U,description:"Degrees"},a=(r,c)=>{r!==void 0&&(0,h.c1)(r,c)},u=(r,c)=>{if(r<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(r)}`)},p=(r,c)=>{if(r<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(r)}`)},y=(r,c)=>{if(r<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(r)}`)},P=r=>Math.max(0,Math.min(255,r)),E=(r,c)=>{r.clearRect(0,0,1,1),r.fillStyle=c,r.fillRect(0,0,1,1);const{data:b}=r.getImageData(0,0,1,1);return[b[0],b[1],b[2],b[3]]}},8439(F,x,g){g.r(x),g.d(x,{skew:()=>L});var h=g(9728),v=g(8060),_=g(8197),U=g(4075),S=g(3947),s=`
${h.fH}
struct Params { resolution: vec2f, skew: vec2f, origin: vec2f, padding: vec2f }
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let uv = vec2f(input.uv.x, 1.0 - input.uv.y);
  let destination = (uv - params.origin) * params.resolution;
  let sourceY = destination.y - params.skew.y * destination.x;
  let sourceX = destination.x - params.skew.x * sourceY;
  let sourceUv = vec2f(sourceX, sourceY) / params.resolution + params.origin;
  if (any(sourceUv < vec2f(0.0)) || any(sourceUv > vec2f(1.0))) { return vec4f(0.0); }
  return textureSampleLevel(source, sourceSampler, vec2f(sourceUv.x, 1.0 - sourceUv.y), 0.0);
}
`,{createEffect:m,createWebGL2ContextError:i}=S.Internals,a=20,u=0,p=[.5,.5],y=89,P={x:{type:"rotation-degrees",min:-80,max:80,step:1,default:a,description:"X angle"},y:{type:"rotation-degrees",min:-80,max:80,step:1,default:u,description:"Y angle"},origin:{type:"uv-coordinate",min:0,max:1,step:.01,default:p,description:"Origin"}},E=t=>({x:t.x??a,y:t.y??u,origin:[...t.origin??p]}),r=(t,e)=>{if(t!==void 0&&(!Array.isArray(t)||t.length!==2||t.some(f=>typeof f!="number"||!Number.isFinite(f))))throw new TypeError(`"${e}" must be a [number, number] tuple`)},c=(t,e)=>{if(t<0||t>1)throw new TypeError(`"${e}" must be between 0 and 1, but got ${JSON.stringify(t)}`)},b=(t,e)=>{if(Math.abs(t)>=y)throw new TypeError(`"${e}" must be greater than -${y} and less than ${y}, but got ${JSON.stringify(t)}`)},O=t=>{(0,U.db)(t,"Skew"),(0,_.FC)(t.x,"x"),(0,_.FC)(t.y,"y"),r(t.origin,"origin");const e=E(t);b(e.x,"x"),b(e.y,"y"),c(e.origin[0],"origin[0]"),c(e.origin[1],"origin[1]")},l=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,M=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform vec2 uSkew;
uniform vec2 uOrigin;

void main() {
	vec2 destination = (vUv - uOrigin) * uResolution;

	// Invert a horizontal skew followed by a vertical skew.
	float sourceY = destination.y - uSkew.y * destination.x;
	float sourceX = destination.x - uSkew.x * sourceY;
	vec2 sourceUv = vec2(sourceX, sourceY) / uResolution + uOrigin;

	if (any(lessThan(sourceUv, vec2(0.0))) || any(greaterThan(sourceUv, vec2(1.0)))) {
		fragColor = vec4(0.0);
		return;
	}

	fragColor = texture(uSource, sourceUv);
}
`,R=(t,e,f)=>{const d=t.createShader(e);if(!d)throw new Error("Failed to create WebGL shader");if(t.shaderSource(d,f),t.compileShader(d),!t.getShaderParameter(d,t.COMPILE_STATUS)){const o=t.getShaderInfoLog(d);throw t.deleteShader(d),new Error(`Skew shader compile failed: ${o??"(no log)"}`)}return d},A=t=>{const e=t.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw i("skew effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const f=R(e,e.VERTEX_SHADER,l),d=R(e,e.FRAGMENT_SHADER,M),o=e.createProgram();if(!o)throw new Error("Failed to create WebGL program");if(e.attachShader(o,f),e.attachShader(o,d),e.linkProgram(o),e.deleteShader(f),e.deleteShader(d),!e.getProgramParameter(o,e.LINK_STATUS)){const I=e.getProgramInfoLog(o);throw e.deleteProgram(o),new Error(`Skew program link failed: ${I??"(no log)"}`)}const w=e.createVertexArray(),T=e.createBuffer();if(!w||!T)throw new Error("Failed to create WebGL geometry");e.bindVertexArray(w),e.bindBuffer(e.ARRAY_BUFFER,T),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW);const G=e.getAttribLocation(o,"aPos"),n=e.getAttribLocation(o,"aUv");e.enableVertexAttribArray(G),e.vertexAttribPointer(G,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const D=e.createTexture();if(!D)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:o,vao:w,vbo:T,texture:D,uSource:e.getUniformLocation(o,"uSource"),uResolution:e.getUniformLocation(o,"uResolution"),uSkew:e.getUniformLocation(o,"uSkew"),uOrigin:e.getUniformLocation(o,"uOrigin")}},L=m({type:"dev.remotion.effects.skew",label:"skew()",documentationLink:"https://www.remotion.dev/docs/effects/skew",calculateKey:t=>{const e=E(t);return`skew-${e.x}-${e.y}-${e.origin[0]}-${e.origin[1]}`},implementations:{webgl2:S.Internals.createEffectImplementation({setup:A,apply:({source:t,width:e,height:f,params:d,state:o,flipSourceY:w})=>{const T=E(d),G=Math.PI/180,{gl:n}=o;if(n.viewport(0,0,e,f),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.useProgram(o.program),n.bindVertexArray(o.vao),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,o.texture),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),o.uSource&&n.uniform1i(o.uSource,0),o.uResolution&&n.uniform2f(o.uResolution,e,f),o.uSkew&&n.uniform2f(o.uSkew,Math.tan(T.x*G),Math.tan(T.y*G)),o.uOrigin){const[D,I]=(0,v.S)(T.origin);n.uniform2f(o.uOrigin,D,I)}n.drawArrays(n.TRIANGLE_STRIP,0,4),n.bindVertexArray(null),n.bindTexture(n.TEXTURE_2D,null),n.useProgram(null)},cleanup:({gl:t,program:e,vao:f,vbo:d,texture:o})=>{t.deleteTexture(o),t.deleteBuffer(d),t.deleteProgram(e),t.deleteVertexArray(f)}}),webgpu:S.Internals.createEffectImplementation({setup:t=>(0,h.DS)(t,"skew"),apply:({source:t,width:e,height:f,params:d,state:o,gpuDevice:w})=>{if(!w)throw new Error("A WebGPU device is required for the skew effect");const T=E(d);(0,h.UI)({state:o,source:t,width:e,height:f,device:w,shader:s,uniformData:new Float32Array([e,f,Math.tan(T.x*Math.PI/180),Math.tan(T.y*Math.PI/180),...(0,v.S)(T.origin),0,0])})},cleanup:h.Gl})},schema:P,validateParams:O})}}]);
