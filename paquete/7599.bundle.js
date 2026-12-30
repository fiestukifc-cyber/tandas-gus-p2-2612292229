"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[7599],{4075(B,O,y){y.d(O,{b3:()=>P,c1:()=>f,db:()=>h,fX:()=>_,gu:()=>w});var h=(s,x)=>{if(s===null||typeof s!="object")throw new TypeError(`${x} effect requires a parameters object, but got ${JSON.stringify(s)}`)},f=(s,x)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${x}" must be a finite number, but got ${JSON.stringify(s)}`)},P=(s,x)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${x}" must be a non-empty string, but got ${JSON.stringify(s)}`)},w=(s,x)=>{s!==void 0&&P(s,x)},_=(s,x)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${x}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(B,O,y){y.d(O,{DS:()=>_,Gl:()=>s,JR:()=>P,UI:()=>x,fH:()=>w});var h=new WeakMap,f=new WeakSet,P=({device:a,key:i,create:l})=>{if(f.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let c=h.get(a);if(!c){c=new Map,h.set(a,c);const S=c;a.lost.then(()=>{f.add(a),S.clear(),h.delete(a)})}if(c.has(i))return c.get(i);const E=l();return c.set(i,E),E},w=`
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
`,_=(a,i)=>{const l=a.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:l,label:i,resources:null}},s=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},x=({state:a,source:i,device:l,shader:c,uniformData:E},S=null)=>{const T=S?.sourceFilter??"linear",t=S?.auxiliaryTexture??null,g="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,b="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,L=Math.max(16,Math.ceil(E.byteLength/16)*16);if(a.resources&&(a.resources.device!==l||a.resources.shader!==c||a.resources.uniformBufferSize!==L||a.resources.sourceFilter!==T||(a.resources.auxiliary?.width??null)!==(t?.width??null)||(a.resources.auxiliary?.height??null)!==(t?.height??null)||(a.resources.auxiliary?.format??null)!==(t?.format??null))&&s(a),!a.resources){const U=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:l,format:U,alphaMode:"premultiplied"});const C=P({device:l,key:JSON.stringify(["single-pass",c,U,T,t?.format??null]),create:()=>{const D=l.createShaderModule({code:c,label:a.label}),r=l.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),e=l.createRenderPipeline({label:a.label,layout:l.createPipelineLayout({bindGroupLayouts:[r]}),vertex:{module:D,entryPoint:"vertex"},fragment:{module:D,entryPoint:"fragment",targets:[{format:U}]},primitive:{topology:"triangle-list"}}),d=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:T,minFilter:T});return{pipeline:e,sampler:d,bindGroupLayout:r}}}),N=l.createBuffer({size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),W=t?{texture:l.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;a.resources={device:l,shader:c,uniformBufferSize:L,sourceFilter:T,auxiliary:W,pipeline:C.pipeline,uniforms:N,sampler:C.sampler,bindGroupLayout:C.bindGroupLayout,source:null}}const{resources:m}=a;if(m.source&&(m.source.width!==g||m.source.height!==b)&&(m.source.texture.destroy(),m.source=null),!m.source){const U=l.createTexture({size:[g,b],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),C=l.createBindGroup({layout:m.bindGroupLayout,entries:[...m.auxiliary?[{binding:3,resource:m.auxiliary.texture.createView()}]:[],{binding:0,resource:U.createView()},{binding:1,resource:m.sampler},{binding:2,resource:{buffer:m.uniforms}}]});m.source={texture:U,bindGroup:C,width:g,height:b}}t&&m.auxiliary&&m.auxiliary.uploadedData!==t.data&&(l.queue.writeTexture({texture:m.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),m.auxiliary.uploadedData=t.data),l.queue.copyExternalImageToTexture({source:i},{texture:m.source.texture,premultipliedAlpha:!0},[g,b]),l.queue.writeBuffer(m.uniforms,0,E);const A=l.createCommandEncoder(),F=A.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});F.setPipeline(m.pipeline),F.setBindGroup(0,m.source.bindGroup),F.draw(3),F.end(),l.queue.submit([A.finish()])}},8197(B,O,y){y.d(O,{$j:()=>P,FC:()=>i,HQ:()=>_,J:()=>x,Oj:()=>S,PQ:()=>f,XP:()=>c,Xb:()=>a,cz:()=>E,n7:()=>w,y0:()=>s,yk:()=>l,zp:()=>T});var h=y(4075),f=1,P=0,w=0,_={type:"number",min:0,max:1,step:.01,default:f,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:f,description:"Amount",hiddenFromList:!1},x={type:"number",min:-1,max:1,step:.01,default:P,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:w,description:"Degrees"},i=(t,g)=>{t!==void 0&&(0,h.c1)(t,g)},l=(t,g)=>{if(t<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(t)}`)},c=(t,g)=>{if(t<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(t)}`)},E=(t,g)=>{if(t<-1)throw new TypeError(`"${g}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(t)}`)},S=t=>Math.max(0,Math.min(255,t)),T=(t,g)=>{t.clearRect(0,0,1,1),t.fillStyle=g,t.fillRect(0,0,1,1);const{data:b}=t.getImageData(0,0,1,1);return[b[0],b[1],b[2],b[3]]}},7599(B,O,y){y.r(O),y.d(O,{pattern:()=>D});var h=y(9728),f=y(8197),P=y(4075),w=y(3947),_=`
${h.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {
 geometry: vec4f,
 crop: vec4f,
 gapOffset: vec4f,
 stagger: vec4f,
 origin: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}
fn glslModulo(value: f32, divisor: f32) -> f32 { return value - divisor * floor(value / divisor); }

fn getPhase(index: f32, every: f32) -> f32 {
 if (every == 0.0) { return index; }
 return glslModulo(glslModulo(index, every) + every, every);
}
struct CellSample {valid: bool, color: vec4f,}
fn sampleCell(cell: vec2f, fragPx: vec2f, cropStart: vec2f, tileSize: vec2f, pitch: vec2f, originPx: vec2f) -> CellSample {
 if (params.geometry.w == 0.0 && (cell.x < 0.0 || cell.y < 0.0)) { return CellSample(false, vec4f(0)); }
 let rowPhase = getPhase(cell.y, params.stagger.y);
 let columnPhase = getPhase(cell.x, params.stagger.w);
 let stagger = vec2f(rowPhase * params.stagger.x, columnPhase * params.stagger.z);
 let localPx = fragPx - originPx - stagger - cell * pitch;
 if (localPx.x < 0.0 || localPx.y < 0.0 || localPx.x >= tileSize.x || localPx.y >= tileSize.y) { return CellSample(false, vec4f(0)); }
 let sourcePx = cropStart + localPx / params.geometry.z;
 let sourceUv = vec2f(sourcePx.x / params.geometry.x, 1.0 - sourcePx.y / params.geometry.y);
 if (sourceUv.x < 0.0 || sourceUv.y < 0.0 || sourceUv.x > 1.0 || sourceUv.y > 1.0) { return CellSample(false, vec4f(0)); }
 return CellSample(true, sampleSource(sourceUv));
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let cropStart = params.crop.xy;
 let cropEnd = params.geometry.xy - params.crop.zw;
 let cropSize = max(cropEnd - cropStart, vec2f(0.001));
 let tileSize = max(cropSize * params.geometry.z, vec2f(0.001));
 let pitch = max(tileSize + params.gapOffset.xy, vec2f(0.001));
 let originPx = (params.origin.xy + params.gapOffset.zw) * params.geometry.xy;
 let fragPx = input.position.xy;
 var cell = floor((fragPx - originPx) / pitch);
 for (var i = 0; i < 4; i++) {
  let rowPhase = getPhase(cell.y, params.stagger.y);
  let columnPhase = getPhase(cell.x, params.stagger.w);
  let stagger = vec2f(rowPhase * params.stagger.x, columnPhase * params.stagger.z);
  let nextCell = floor((fragPx - originPx - stagger) / pitch);
  if (all(nextCell == cell)) { break; }
  cell = nextCell;
 }
 for (var y = -4; y <= 4; y++) {
  for (var x = -4; x <= 4; x++) {
   let result = sampleCell(cell + vec2f(f32(x), f32(y)), fragPx, cropStart, tileSize, pitch, originPx);
   if (result.valid) { return result.color; }
  }
 }
 return vec4f(0);

}
`,{createEffect:s,createWebGL2ContextError:x}=w.Internals,a=.1,i=0,l=0,c=0,E=0,S=[0,0],T=!0,t={scale:{type:"number",min:.001,max:2,step:.01,default:a,description:"Scale",hiddenFromList:!1},cropLeft:{type:"number",step:1,default:i,description:"Crop left",hiddenFromList:!1},cropTop:{type:"number",step:1,default:i,description:"Crop top",hiddenFromList:!1},cropRight:{type:"number",step:1,default:i,description:"Crop right",hiddenFromList:!1},cropBottom:{type:"number",step:1,default:i,description:"Crop bottom",hiddenFromList:!1},gapX:{type:"number",step:1,default:l,description:"Gap X",hiddenFromList:!1},gapY:{type:"number",step:1,default:l,description:"Gap Y",hiddenFromList:!1},offsetU:{type:"number",step:.01,default:c,description:"Offset U",hiddenFromList:!1},offsetV:{type:"number",step:.01,default:c,description:"Offset V",hiddenFromList:!1},rowOffset:{type:"number",step:1,default:c,description:"Row offset",hiddenFromList:!1},rowOffsetEvery:{type:"number",min:0,step:1,integer:!0,default:E,description:"Row offset every",hiddenFromList:!1},columnOffset:{type:"number",step:1,default:c,description:"Column offset",hiddenFromList:!1},columnOffsetEvery:{type:"number",min:0,step:1,integer:!0,default:E,description:"Column offset every",hiddenFromList:!1},origin:{type:"uv-coordinate",min:0,max:1,step:.01,default:S,description:"Origin"},wrap:{type:"boolean",default:T,description:"Wrap"}},g=r=>({scale:r.scale??a,cropLeft:r.cropLeft??i,cropTop:r.cropTop??i,cropRight:r.cropRight??i,cropBottom:r.cropBottom??i,gapX:r.gapX??l,gapY:r.gapY??l,offsetU:r.offsetU??c,offsetV:r.offsetV??c,rowOffset:r.rowOffset??c,rowOffsetEvery:r.rowOffsetEvery??E,columnOffset:r.columnOffset??c,columnOffsetEvery:r.columnOffsetEvery??E,origin:[...r.origin??S],wrap:r.wrap??T}),b=(r,e)=>{if(r!==void 0&&(!Array.isArray(r)||r.length!==2||r.some(d=>typeof d!="number"||!Number.isFinite(d))))throw new TypeError(`"${e}" must be a [number, number] tuple`)},L=(r,e)=>{if(r!==void 0&&!Number.isInteger(r))throw new TypeError(`"${e}" must be an integer, but got ${JSON.stringify(r)}`)},m=(r,e)=>{if(r<=0)throw new TypeError(`"${e}" must be > 0`)},A=(r,e,d)=>{if(r<e)throw new TypeError(`"${d}" must be >= ${e}, but got ${JSON.stringify(r)}`)},F=r=>{(0,P.db)(r,"Pattern"),(0,f.FC)(r.scale,"scale"),(0,f.FC)(r.cropLeft,"cropLeft"),(0,f.FC)(r.cropTop,"cropTop"),(0,f.FC)(r.cropRight,"cropRight"),(0,f.FC)(r.cropBottom,"cropBottom"),(0,f.FC)(r.gapX,"gapX"),(0,f.FC)(r.gapY,"gapY"),(0,f.FC)(r.offsetU,"offsetU"),(0,f.FC)(r.offsetV,"offsetV"),(0,f.FC)(r.rowOffset,"rowOffset"),(0,f.FC)(r.rowOffsetEvery,"rowOffsetEvery"),(0,f.FC)(r.columnOffset,"columnOffset"),(0,f.FC)(r.columnOffsetEvery,"columnOffsetEvery"),b(r.origin,"origin"),(0,P.fX)(r.wrap,"wrap"),L(r.rowOffsetEvery,"rowOffsetEvery"),L(r.columnOffsetEvery,"columnOffsetEvery");const e=g(r);m(e.scale,"scale"),A(e.rowOffsetEvery,0,"rowOffsetEvery"),A(e.columnOffsetEvery,0,"columnOffsetEvery"),(0,f.yk)(e.origin[0],"origin[0]"),(0,f.yk)(e.origin[1],"origin[1]")},U=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,C=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uScale;
uniform vec4 uCrop;
uniform vec2 uGap;
uniform vec2 uOffset;
uniform vec2 uRowOffset;
uniform vec2 uColumnOffset;
uniform vec2 uOrigin;
uniform bool uWrap;

float positiveModulo(float value, float modulo) {
	return mod(mod(value, modulo) + modulo, modulo);
}

float getPhase(float index, float every) {
	if (every == 0.0) {
		return index;
	}

	return positiveModulo(index, every);
}

bool sampleCell(vec2 cell, vec2 fragPx, vec2 cropStart, vec2 tileSize, vec2 pitch, vec2 originPx, out vec4 color) {
	if (!uWrap && (cell.x < 0.0 || cell.y < 0.0)) {
		return false;
	}

	float rowPhase = getPhase(cell.y, uRowOffset.y);
	float columnPhase = getPhase(cell.x, uColumnOffset.y);
	vec2 stagger = vec2(rowPhase * uRowOffset.x, columnPhase * uColumnOffset.x);
	vec2 localPx = fragPx - originPx - stagger - cell * pitch;

	if (localPx.x < 0.0 || localPx.y < 0.0 || localPx.x >= tileSize.x || localPx.y >= tileSize.y) {
		return false;
	}

	vec2 sourcePx = cropStart + localPx / uScale;
	vec2 sourceUv = vec2(sourcePx.x / uResolution.x, 1.0 - sourcePx.y / uResolution.y);

	if (sourceUv.x < 0.0 || sourceUv.y < 0.0 || sourceUv.x > 1.0 || sourceUv.y > 1.0) {
		return false;
	}

	color = texture(uSource, sourceUv);
	return true;
}

void main() {
	vec2 cropStart = uCrop.xy;
	vec2 cropEnd = uResolution - uCrop.zw;
	vec2 cropSize = max(cropEnd - cropStart, vec2(0.001));
	vec2 tileSize = max(cropSize * uScale, vec2(0.001));
	vec2 pitch = max(tileSize + uGap, vec2(0.001));
	vec2 originPx = (uOrigin + uOffset) * uResolution;
	vec2 fragPx = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y);

	vec2 gridPx = fragPx - originPx;
	vec2 cell = floor(gridPx / pitch);

	for (int i = 0; i < 4; i++) {
		float rowPhase = getPhase(cell.y, uRowOffset.y);
		float columnPhase = getPhase(cell.x, uColumnOffset.y);
		vec2 stagger = vec2(rowPhase * uRowOffset.x, columnPhase * uColumnOffset.x);
		vec2 adjustedGridPx = fragPx - originPx - stagger;
		vec2 nextCell = floor(adjustedGridPx / pitch);

		if (all(equal(nextCell, cell))) {
			break;
		}

		cell = nextCell;
	}

	vec4 color = vec4(0.0);
	for (int y = -4; y <= 4; y++) {
		for (int x = -4; x <= 4; x++) {
			if (sampleCell(cell + vec2(float(x), float(y)), fragPx, cropStart, tileSize, pitch, originPx, color)) {
				fragColor = color;
				return;
			}
		}
	}

	fragColor = vec4(0.0);
}
`,N=(r,e,d)=>{const u=r.createShader(e);if(!u)throw new Error("Failed to create WebGL shader");if(r.shaderSource(u,d),r.compileShader(u),!r.getShaderParameter(u,r.COMPILE_STATUS)){const p=r.getShaderInfoLog(u);throw r.deleteShader(u),new Error(`Pattern shader compile failed: ${p??"(no log)"}`)}return u},W=(r,e,d)=>{const u=r.createProgram();if(!u)throw new Error("Failed to create WebGL program");if(r.attachShader(u,e),r.attachShader(u,d),r.linkProgram(u),!r.getProgramParameter(u,r.LINK_STATUS)){const p=r.getProgramInfoLog(u);throw r.deleteProgram(u),new Error(`Pattern program link failed: ${p??"(no log)"}`)}return u},D=s({type:"dev.remotion.effects.pattern",label:"pattern()",documentationLink:"https://www.remotion.dev/docs/effects/pattern",calculateKey:r=>{const e=g(r);return`pattern-${e.scale}-${e.cropLeft}-${e.cropTop}-${e.cropRight}-${e.cropBottom}-${e.gapX}-${e.gapY}-${e.offsetU}-${e.offsetV}-${e.rowOffset}-${e.rowOffsetEvery}-${e.columnOffset}-${e.columnOffsetEvery}-${e.origin[0]}-${e.origin[1]}-${e.wrap?1:0}`},implementations:{webgpu:w.Internals.createEffectImplementation({setup:r=>(0,h.DS)(r,"pattern"),apply:({source:r,width:e,height:d,params:u,state:p,gpuDevice:R})=>{if(!R)throw new Error("A WebGPU device is required for the pattern effect");const n=g(u),o=new Float32Array([e,d,n.scale,n.wrap?1:0,n.cropLeft,n.cropTop,n.cropRight,n.cropBottom,n.gapX,n.gapY,n.offsetU,n.offsetV,n.rowOffset,n.rowOffsetEvery,n.columnOffset,n.columnOffsetEvery,n.origin[0],n.origin[1],0,0]);(0,h.UI)({state:p,source:r,width:e,height:d,device:R,shader:_,uniformData:o})},cleanup:h.Gl}),webgl2:w.Internals.createEffectImplementation({setup:r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw x("pattern effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const d=N(e,e.VERTEX_SHADER,U),u=N(e,e.FRAGMENT_SHADER,C),p=W(e,d,u);e.deleteShader(d),e.deleteShader(u);const R=e.createVertexArray();if(!R)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(R);const n=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),o=e.createBuffer();if(!o)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW);const $=e.getAttribLocation(p,"aPos"),I=e.getAttribLocation(p,"aUv");e.enableVertexAttribArray($),e.vertexAttribPointer($,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(I),e.vertexAttribPointer(I,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const G=e.createTexture();if(!G)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,G),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:p,vao:R,vbo:o,texture:G,uniforms:{uSource:e.getUniformLocation(p,"uSource"),uResolution:e.getUniformLocation(p,"uResolution"),uScale:e.getUniformLocation(p,"uScale"),uCrop:e.getUniformLocation(p,"uCrop"),uGap:e.getUniformLocation(p,"uGap"),uOffset:e.getUniformLocation(p,"uOffset"),uRowOffset:e.getUniformLocation(p,"uRowOffset"),uColumnOffset:e.getUniformLocation(p,"uColumnOffset"),uOrigin:e.getUniformLocation(p,"uOrigin"),uWrap:e.getUniformLocation(p,"uWrap")}}},apply:({source:r,width:e,height:d,params:u,state:p,flipSourceY:R})=>{const n=g(u),{gl:o,program:$,vao:I,texture:G,uniforms:v}=p;o.viewport(0,0,e,d),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.useProgram($),o.bindVertexArray(I),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,G),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r),v.uSource&&o.uniform1i(v.uSource,0),v.uResolution&&o.uniform2f(v.uResolution,e,d),v.uScale&&o.uniform1f(v.uScale,n.scale),v.uCrop&&o.uniform4f(v.uCrop,n.cropLeft,n.cropTop,n.cropRight,n.cropBottom),v.uGap&&o.uniform2f(v.uGap,n.gapX,n.gapY),v.uOffset&&o.uniform2f(v.uOffset,n.offsetU,n.offsetV),v.uRowOffset&&o.uniform2f(v.uRowOffset,n.rowOffset,n.rowOffsetEvery),v.uColumnOffset&&o.uniform2f(v.uColumnOffset,n.columnOffset,n.columnOffsetEvery),v.uOrigin&&o.uniform2f(v.uOrigin,n.origin[0],n.origin[1]),v.uWrap&&o.uniform1i(v.uWrap,n.wrap?1:0),o.drawArrays(o.TRIANGLE_STRIP,0,4),o.bindVertexArray(null),o.bindTexture(o.TEXTURE_2D,null),o.useProgram(null)},cleanup:({gl:r,program:e,vao:d,vbo:u,texture:p})=>{r.deleteBuffer(u),r.deleteProgram(e),r.deleteVertexArray(d),r.deleteTexture(p)}})},schema:t,validateParams:F})}}]);
