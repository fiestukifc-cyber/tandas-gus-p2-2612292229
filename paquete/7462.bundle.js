"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[7462],{4075(F,P,E){E.d(P,{b3:()=>g,c1:()=>T,db:()=>x,fX:()=>W,gu:()=>G});var x=(s,m)=>{if(s===null||typeof s!="object")throw new TypeError(`${m} effect requires a parameters object, but got ${JSON.stringify(s)}`)},T=(s,m)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${m}" must be a finite number, but got ${JSON.stringify(s)}`)},g=(s,m)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${m}" must be a non-empty string, but got ${JSON.stringify(s)}`)},G=(s,m)=>{s!==void 0&&g(s,m)},W=(s,m)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${m}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(F,P,E){E.d(P,{DS:()=>W,Gl:()=>s,JR:()=>g,UI:()=>m,fH:()=>G});var x=new WeakMap,T=new WeakSet,g=({device:i,key:o,create:n})=>{if(T.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let h=x.get(i);if(!h){h=new Map,x.set(i,h);const _=h;i.lost.then(()=>{T.add(i),_.clear(),x.delete(i)})}if(h.has(o))return h.get(o);const w=n();return h.set(o,w),w},G=`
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
`,W=(i,o)=>{const n=i.getContext("webgpu");if(!n)throw new Error(`WebGPU is not available for the ${o} effect`);return{context:n,label:o,resources:null}},s=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},m=({state:i,source:o,device:n,shader:h,uniformData:w},_=null)=>{const y=_?.sourceFilter??"linear",l=_?.auxiliaryTexture??null,U="displayWidth"in o?o.displayWidth:"videoWidth"in o?o.videoWidth:"naturalWidth"in o?o.naturalWidth:typeof o.width=="number"?o.width:o.width.baseVal.value,A="displayHeight"in o?o.displayHeight:"videoHeight"in o?o.videoHeight:"naturalHeight"in o?o.naturalHeight:typeof o.height=="number"?o.height:o.height.baseVal.value,L=Math.max(16,Math.ceil(w.byteLength/16)*16);if(i.resources&&(i.resources.device!==n||i.resources.shader!==h||i.resources.uniformBufferSize!==L||i.resources.sourceFilter!==y||(i.resources.auxiliary?.width??null)!==(l?.width??null)||(i.resources.auxiliary?.height??null)!==(l?.height??null)||(i.resources.auxiliary?.format??null)!==(l?.format??null))&&s(i),!i.resources){const b=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:n,format:b,alphaMode:"premultiplied"});const e=g({device:n,key:JSON.stringify(["single-pass",h,b,y,l?.format??null]),create:()=>{const t=n.createShaderModule({code:h,label:i.label}),c=n.createBindGroupLayout({entries:[...l?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:l.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),f=n.createRenderPipeline({label:i.label,layout:n.createPipelineLayout({bindGroupLayouts:[c]}),vertex:{module:t,entryPoint:"vertex"},fragment:{module:t,entryPoint:"fragment",targets:[{format:b}]},primitive:{topology:"triangle-list"}}),p=n.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:f,sampler:p,bindGroupLayout:c}}}),r=n.createBuffer({size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),d=l?{texture:n.createTexture({size:[l.width,l.height],format:l.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:l.width,height:l.height,format:l.format,uploadedData:null}:null;i.resources={device:n,shader:h,uniformBufferSize:L,sourceFilter:y,auxiliary:d,pipeline:e.pipeline,uniforms:r,sampler:e.sampler,bindGroupLayout:e.bindGroupLayout,source:null}}const{resources:u}=i;if(u.source&&(u.source.width!==U||u.source.height!==A)&&(u.source.texture.destroy(),u.source=null),!u.source){const b=n.createTexture({size:[U,A],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),e=n.createBindGroup({layout:u.bindGroupLayout,entries:[...u.auxiliary?[{binding:3,resource:u.auxiliary.texture.createView()}]:[],{binding:0,resource:b.createView()},{binding:1,resource:u.sampler},{binding:2,resource:{buffer:u.uniforms}}]});u.source={texture:b,bindGroup:e,width:U,height:A}}l&&u.auxiliary&&u.auxiliary.uploadedData!==l.data&&(n.queue.writeTexture({texture:u.auxiliary.texture},l.data,{bytesPerRow:l.width*4*l.data.BYTES_PER_ELEMENT},[l.width,l.height]),u.auxiliary.uploadedData=l.data),n.queue.copyExternalImageToTexture({source:o},{texture:u.source.texture,premultipliedAlpha:!0},[U,A]),n.queue.writeBuffer(u.uniforms,0,w);const R=n.createCommandEncoder(),S=R.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});S.setPipeline(u.pipeline),S.setBindGroup(0,u.source.bindGroup),S.draw(3),S.end(),n.queue.submit([R.finish()])}},7462(F,P,E){E.r(P),E.d(P,{wave:()=>b});var x=E(9728),T=E(4075),g=E(3947),G=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,W=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uAmplitude;
uniform float uWavelength;
uniform float uPhase;
uniform int uDirection;

const float TWO_PI = 6.28318530718;

void main() {
	float wavelength = max(uWavelength, 0.001);
	vec2 srcUv = vUv;

	if (uDirection == 0) {
		float coordPx = vUv.x * uResolution.x;
		float offsetPx =
			sin((coordPx / wavelength) * TWO_PI + uPhase) * uAmplitude;
		srcUv.y -= offsetPx / uResolution.y;
	} else {
		float coordPx = vUv.y * uResolution.y;
		float offsetPx =
			sin((coordPx / wavelength) * TWO_PI + uPhase) * uAmplitude;
		srcUv.x -= offsetPx / uResolution.x;
	}

	fragColor = texture(uSource, srcUv);
}
`,{createWebGL2ContextError:s}=g.Internals,m=(e,r,d)=>{const t=e.createShader(r);if(!t)throw new Error("Failed to create WebGL shader");if(e.shaderSource(t,d),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS)){const c=e.getShaderInfoLog(t);throw e.deleteShader(t),new Error(`Shader compile failed: ${c??"(no log)"}`)}return t},i=(e,r,d)=>{const t=e.createProgram();if(!t)throw new Error("Failed to create WebGL program");if(e.attachShader(t,r),e.attachShader(t,d),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){const c=e.getProgramInfoLog(t);throw e.deleteProgram(t),new Error(`Program link failed: ${c??"(no log)"}`)}return t},o=(e,r,d)=>{const t=m(e,e.VERTEX_SHADER,r),c=m(e,e.FRAGMENT_SHADER,d),f=i(e,t,c);return e.deleteShader(t),e.deleteShader(c),f},n=(e,r)=>({uSource:e.getUniformLocation(r,"uSource"),uResolution:e.getUniformLocation(r,"uResolution"),uAmplitude:e.getUniformLocation(r,"uAmplitude"),uWavelength:e.getUniformLocation(r,"uWavelength"),uPhase:e.getUniformLocation(r,"uPhase"),uDirection:e.getUniformLocation(r,"uDirection")}),h=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},w=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw s("wave effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const d=o(r,G,W),t=r.createVertexArray();if(!t)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(t);const c=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),f=r.createBuffer();if(!f)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,f),r.bufferData(r.ARRAY_BUFFER,c,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const p=h(r);return{gl:r,program:d,vao:t,vbo:f,textureSource:p,uniforms:n(r,d)}},_=e=>{const{gl:r,program:d,vao:t,vbo:c,textureSource:f}=e;r.deleteTexture(f),r.deleteBuffer(c),r.deleteProgram(d),r.deleteVertexArray(t)},y=e=>{const{gl:r,vao:d}=e;r.bindVertexArray(d),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)},l=({state:e,source:r,width:d,height:t,flipSourceY:c,amplitude:f,wavelength:p,phase:D,direction:O})=>{const{gl:a,program:N,textureSource:I,uniforms:v}=e;a.viewport(0,0,d,t),a.activeTexture(a.TEXTURE0),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,c),a.bindTexture(a.TEXTURE_2D,I),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(N),v.uSource&&a.uniform1i(v.uSource,0),v.uResolution&&a.uniform2f(v.uResolution,d,t),v.uAmplitude&&a.uniform1f(v.uAmplitude,f),v.uWavelength&&a.uniform1f(v.uWavelength,p),v.uPhase&&a.uniform1f(v.uPhase,D),v.uDirection&&a.uniform1i(v.uDirection,O==="horizontal"?0:1),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,I),y(e),a.bindTexture(a.TEXTURE_2D,null),a.useProgram(null)},U=`
${x.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params { resolutionAndWave: vec4f, phaseAndDirection: vec4f, }
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let resolution = params.resolutionAndWave.xy;
  let amplitude = params.resolutionAndWave.z;
  let wavelength = max(params.resolutionAndWave.w, 0.001);
  let phase = params.phaseAndDirection.x;
  var uv = input.uv;
  if (params.phaseAndDirection.y == 0.0) {
    let coord = input.uv.x * resolution.x;
    let offset = sin((coord / wavelength) * 6.28318530718 + phase) * amplitude;
    uv.y += offset / resolution.y;
  } else {
    let coord = (1.0 - input.uv.y) * resolution.y;
    let offset = sin((coord / wavelength) * 6.28318530718 + phase) * amplitude;
    uv.x -= offset / resolution.x;
  }
  return textureSampleLevel(source, sourceSampler, uv, 0);
}
`,{createEffect:A}=g.Internals,L={phase:{type:"number",default:0,description:"Phase",hiddenFromList:!1},direction:{type:"enum",variants:{horizontal:{},vertical:{}},default:"horizontal",description:"Direction"},amplitude:{type:"number",min:0,max:500,step:1,default:60,description:"Amplitude",hiddenFromList:!1},wavelength:{type:"number",min:1,max:2e3,step:1,default:240,description:"Wavelength",hiddenFromList:!1}},u=e=>({phase:e.phase??0,direction:e.direction??"horizontal",amplitude:e.amplitude??60,wavelength:e.wavelength??240}),R=(e,r)=>{e!==void 0&&(0,T.c1)(e,r)},S=e=>{if((0,T.db)(e,"Wave"),R(e.phase,"phase"),R(e.amplitude,"amplitude"),R(e.wavelength,"wavelength"),e.direction!==void 0&&e.direction!=="horizontal"&&e.direction!=="vertical")throw new TypeError(`"direction" must be "horizontal" or "vertical", but got ${JSON.stringify(e.direction)}`);const r=u(e);if(r.amplitude<0)throw new TypeError(`"amplitude" must be >= 0, but got ${JSON.stringify(r.amplitude)}`);if(r.wavelength<=0)throw new TypeError(`"wavelength" must be > 0, but got ${JSON.stringify(r.wavelength)}`)},b=A({type:"dev.remotion.effects.wave",label:"wave()",documentationLink:"https://www.remotion.dev/docs/effects/wave",calculateKey:e=>{const r=u(e);return`wave-${r.phase}-${r.direction}-${r.amplitude}-${r.wavelength}`},implementations:{webgpu:g.Internals.createEffectImplementation({setup:e=>(0,x.DS)(e,"wave"),apply:({source:e,width:r,height:d,params:t,state:c,gpuDevice:f})=>{if(!f)throw new Error("A WebGPU device is required for the wave effect");const p=u(t),D=new Float32Array([r,d,p.amplitude,p.wavelength,p.phase,p.direction==="horizontal"?0:1,0,0]);(0,x.UI)({state:c,source:e,width:r,height:d,device:f,shader:U,uniformData:D})},cleanup:x.Gl}),webgl2:g.Internals.createEffectImplementation({setup:e=>w(e),apply:({source:e,width:r,height:d,params:t,state:c,flipSourceY:f})=>{const p=u(t);l({state:c,source:e,width:r,height:d,flipSourceY:f,amplitude:p.amplitude,wavelength:p.wavelength,phase:p.phase,direction:p.direction})},cleanup:e=>_(e)})},schema:L,validateParams:S})}}]);
