"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[305],{305(I,y,g){g.r(y),g.d(y,{halftoneLinearGradient:()=>H,halftoneLinearGradientSchema:()=>b});var E=g(9728),_=g(7525),h=g(8197),T=g(4075),v=g(3947),s=`
${E.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {
 geometry: vec4f,
 stops: vec4f,
 flags: vec4f,
 color: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let center = params.geometry.xy * 0.5;
 let gridPos = vec2f(input.position.x, params.geometry.y - input.position.y) - center;
 let gridSize = max(params.flags.x, 0.001);
 let cellIndex = floor(gridPos / gridSize + vec2f(0.5));
 let gridCenter = cellIndex * gridSize;
 let canvasCenter = center + gridCenter;
 let centerUv = canvasCenter / params.geometry.xy;
 let gradientUv = vec2f(centerUv.x, 1.0 - centerUv.y);
 let stopVector = params.stops.zw - params.stops.xy;
 let stopDistance = dot(stopVector, stopVector);
 var progress = 0.0;
 if (stopDistance > 0.0) { progress = clamp(dot(gradientUv - params.stops.xy, stopVector) / stopDistance, 0.0, 1.0); }
 let dotSize = mix(params.geometry.z, params.geometry.w, progress);
 if (dotSize <= 0.01) { return vec4f(0); }
 let radius = dotSize * 0.5;
 let coverage = 1.0 - smoothstep(radius - 0.75, radius + 0.75, length(gridPos - gridCenter));
 let texColor = sampleSource(clamp(centerUv, vec2f(0), vec2f(1)));
 let dotColor = select(params.color, texColor, params.flags.y != 0.0) * coverage;
 if (params.flags.y != 0.0) { return dotColor; }
 if (params.flags.z != 0.0) { return vec4f(dotColor.rgb * texColor.a + texColor.rgb * (1.0 - dotColor.a), texColor.a); }
 return dotColor + texColor * (1.0 - dotColor.a);

}
`,{createEffect:d,createWebGL2ContextError:n}=v.Internals,a=["solid","source"],u=0,m=40,x=[0,.5],C=[1,.5],P=24,t="black",S=!1,b={firstStopDotSize:{type:"number",min:0,max:400,step:1,default:u,description:"First stop dot size",hiddenFromList:!1},secondStopDotSize:{type:"number",min:0,max:400,step:1,default:m,description:"Second stop dot size",hiddenFromList:!1},firstStopPosition:{type:"uv-coordinate",min:-1,max:2,step:.01,default:x,description:"First stop position",visual:{type:"line",to:"secondStopPosition"}},secondStopPosition:{type:"uv-coordinate",min:-1,max:2,step:.01,default:C,description:"Second stop position"},gridSize:{type:"number",min:1,max:400,step:1,default:P,description:"Grid size",hiddenFromList:!1},colorMode:{type:"enum",default:"solid",description:"Color mode",variants:{solid:{dotColor:{type:"color",default:t,description:"Dot color"}},source:{}}},maskToSourceAlpha:{type:"boolean",default:S,description:"Mask to source alpha"}},F=o=>o.length===2?`"${o[0]}" or "${o[1]}"`:`${o.slice(0,-1).map(e=>`"${e}"`).join(", ")} or "${o[o.length-1]}"`,f=(o,e,p)=>{if(o!==void 0&&(typeof o!="string"||!p.includes(o)))throw new TypeError(`"${e}" must be ${F(p)}`)},R=o=>({firstStopDotSize:o.firstStopDotSize??u,secondStopDotSize:o.secondStopDotSize??m,firstStopPosition:[...o.firstStopPosition??x],secondStopPosition:[...o.secondStopPosition??C],gridSize:o.gridSize??P,colorMode:o.colorMode??"solid",dotColor:"dotColor"in o?o.dotColor??t:t,maskToSourceAlpha:o.maskToSourceAlpha??S}),w=(o,e)=>{if(o<0)throw new TypeError(`"${e}" must be >= 0, but got ${JSON.stringify(o)}`)},U=(o,e)=>{if(o<=0)throw new TypeError(`"${e}" must be greater than 0, but got ${JSON.stringify(o)}`)},A=(o,e)=>{if(o!==void 0&&(!Array.isArray(o)||o.length!==2||o.some(p=>typeof p!="number"||!Number.isFinite(p))))throw new TypeError(`"${e}" must be a [number, number] tuple`)},W=o=>{if((0,T.db)(o,"Halftone linear gradient"),(0,h.FC)(o.firstStopDotSize,"firstStopDotSize"),(0,h.FC)(o.secondStopDotSize,"secondStopDotSize"),A(o.firstStopPosition,"firstStopPosition"),A(o.secondStopPosition,"secondStopPosition"),(0,h.FC)(o.gridSize,"gridSize"),(0,T.fX)(o.maskToSourceAlpha,"maskToSourceAlpha"),f(o.colorMode,"colorMode",a),o.colorMode==="source"&&"dotColor"in o)throw new TypeError('"dotColor" can only be set when "colorMode" is "solid"');(0,T.gu)("dotColor"in o?o.dotColor:void 0,"dotColor"),o.firstStopDotSize!==void 0&&w(o.firstStopDotSize,"firstStopDotSize"),o.secondStopDotSize!==void 0&&w(o.secondStopDotSize,"secondStopDotSize"),o.gridSize!==void 0&&U(o.gridSize,"gridSize")},k=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,N=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uFirstStopDotSize;
uniform float uSecondStopDotSize;
uniform vec2 uFirstStopPosition;
uniform vec2 uSecondStopPosition;
uniform float uGridSize;
uniform vec4 uColor;
uniform bool uUseSourceColor;
uniform bool uMaskToSourceAlpha;

float gradientProgress(vec2 uv) {
	vec2 stopVector = uSecondStopPosition - uFirstStopPosition;
	float stopDistance = dot(stopVector, stopVector);
	if (stopDistance <= 0.0) {
		return 0.0;
	}

	return clamp(dot(uv - uFirstStopPosition, stopVector) / stopDistance, 0.0, 1.0);
}

vec4 sourceOver(vec4 backdrop, vec4 overlay) {
	return overlay + backdrop * (1.0 - overlay.a);
}

vec4 sourceAtop(vec4 backdrop, vec4 overlay) {
	return vec4(
		overlay.rgb * backdrop.a + backdrop.rgb * (1.0 - overlay.a),
		backdrop.a
	);
}

void main() {
	vec2 fragPos = gl_FragCoord.xy;
	vec2 center = uResolution * 0.5;
	vec2 gridPos = fragPos - center;

	float gridSize = max(uGridSize, 0.001);
	vec2 cellIndex = floor(gridPos / gridSize + 0.5);
	vec2 gridCenter = cellIndex * gridSize;
	vec2 canvasCenter = center + gridCenter;

	vec2 centerUv = canvasCenter / uResolution;
	// Flip Y so that (0,0) is top-left, matching CSS/canvas coordinate conventions.
	vec2 gradientUv = vec2(centerUv.x, 1.0 - centerUv.y);
	float progress = gradientProgress(gradientUv);
	float dotSize = mix(uFirstStopDotSize, uSecondStopDotSize, progress);

	if (dotSize <= 0.01) {
		fragColor = vec4(0.0);
		return;
	}

	vec2 diff = gridPos - gridCenter;
	float radius = dotSize * 0.5;
	float coverage = 1.0 - smoothstep(radius - 0.75, radius + 0.75, length(diff));

	vec2 sampleUv = clamp(centerUv, vec2(0.0), vec2(1.0));
	vec4 texColor = texture(uSource, sampleUv);
	vec4 dotColor = (uUseSourceColor ? texColor : uColor) * coverage;
	fragColor = uUseSourceColor
		? dotColor
		: uMaskToSourceAlpha
			? sourceAtop(texColor, dotColor)
			: sourceOver(texColor, dotColor);
}
`,z=(o,e,p)=>{const l=o.createShader(e);if(!l)throw new Error("Failed to create WebGL shader");if(o.shaderSource(l,p),o.compileShader(l),!o.getShaderParameter(l,o.COMPILE_STATUS)){const r=o.getShaderInfoLog(l);throw o.deleteShader(l),new Error(`Halftone linear gradient shader compile failed: ${r??"(no log)"}`)}return l},V=(o,e,p)=>{const l=o.createProgram();if(!l)throw new Error("Failed to create WebGL program");if(o.attachShader(l,e),o.attachShader(l,p),o.linkProgram(l),!o.getProgramParameter(l,o.LINK_STATUS)){const r=o.getProgramInfoLog(l);throw o.deleteProgram(l),new Error(`Halftone linear gradient program link failed: ${r??"(no log)"}`)}return l},H=d({type:"dev.remotion.effects.halftoneLinearGradient",label:"halftoneLinearGradient()",documentationLink:"https://www.remotion.dev/docs/effects/halftone-linear-gradient",calculateKey:o=>{const e=R(o),p=e.maskToSourceAlpha?"-mask-to-source-alpha":"";return`halftone-linear-gradient-${e.firstStopDotSize}-${e.secondStopDotSize}-${e.firstStopPosition.join(":")}-${e.secondStopPosition.join(":")}-${e.gridSize}-${e.colorMode}-${e.dotColor}${p}`},implementations:{webgpu:v.Internals.createEffectImplementation({setup:o=>(0,_.o)(o,"halftone-linear-gradient"),apply:({source:o,width:e,height:p,params:l,state:r,gpuDevice:D})=>{if(!D)throw new Error("A WebGPU device is required for the halftone-linear-gradient effect");const c=R(l),i=(0,_.B)(r,[c.dotColor]),L=new Float32Array([e,p,c.firstStopDotSize,c.secondStopDotSize,c.firstStopPosition[0],c.firstStopPosition[1],c.secondStopPosition[0],c.secondStopPosition[1],c.gridSize,c.colorMode==="source"?1:0,c.maskToSourceAlpha?1:0,0,i[0]/255*(i[3]/255),i[1]/255*(i[3]/255),i[2]/255*(i[3]/255),i[3]/255]);(0,E.UI)({state:r,source:o,width:e,height:p,device:D,shader:s,uniformData:L})},cleanup:E.Gl}),webgl2:v.Internals.createEffectImplementation({setup:o=>{const e=o.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw n("halftone linear gradient effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const p=z(e,e.VERTEX_SHADER,k),l=z(e,e.FRAGMENT_SHADER,N),r=V(e,p,l);e.deleteShader(p),e.deleteShader(l);const D=e.createVertexArray();if(!D)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(D);const c=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),i=e.createBuffer();if(!i)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,c,e.STATIC_DRAW);const L=e.getAttribLocation(r,"aPos"),M=e.getAttribLocation(r,"aUv");e.enableVertexAttribArray(L),e.vertexAttribPointer(L,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(M),e.vertexAttribPointer(M,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const O=e.createTexture();if(!O)throw new Error("Failed to create WebGL texture");e.bindTexture(e.TEXTURE_2D,O),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null);const G=document.createElement("canvas");G.width=1,G.height=1;const $=G.getContext("2d",{willReadFrequently:!0});if(!$)throw new Error("Failed to acquire 2D context for color parsing");return{gl:e,program:r,vao:D,vbo:i,texture:O,uSource:e.getUniformLocation(r,"uSource"),uResolution:e.getUniformLocation(r,"uResolution"),uFirstStopDotSize:e.getUniformLocation(r,"uFirstStopDotSize"),uSecondStopDotSize:e.getUniformLocation(r,"uSecondStopDotSize"),uFirstStopPosition:e.getUniformLocation(r,"uFirstStopPosition"),uSecondStopPosition:e.getUniformLocation(r,"uSecondStopPosition"),uGridSize:e.getUniformLocation(r,"uGridSize"),uColor:e.getUniformLocation(r,"uColor"),uUseSourceColor:e.getUniformLocation(r,"uUseSourceColor"),uMaskToSourceAlpha:e.getUniformLocation(r,"uMaskToSourceAlpha"),colorCtx:$,cachedColorStr:"",cachedColorRgba:[0,0,0,255]}},apply:({source:o,width:e,height:p,params:l,state:r,flipSourceY:D})=>{const c=R(l),{gl:i,program:L,vao:M,texture:O}=r;r.cachedColorStr!==c.dotColor&&(r.cachedColorStr=c.dotColor,r.cachedColorRgba=(0,h.zp)(r.colorCtx,c.dotColor));const[G,$,X,j]=r.cachedColorRgba,B=j/255;i.viewport(0,0,e,p),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(L),i.bindVertexArray(M),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,O),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,o),r.uSource&&i.uniform1i(r.uSource,0),r.uResolution&&i.uniform2f(r.uResolution,e,p),r.uFirstStopDotSize&&i.uniform1f(r.uFirstStopDotSize,c.firstStopDotSize),r.uSecondStopDotSize&&i.uniform1f(r.uSecondStopDotSize,c.secondStopDotSize),r.uFirstStopPosition&&i.uniform2f(r.uFirstStopPosition,c.firstStopPosition[0],c.firstStopPosition[1]),r.uSecondStopPosition&&i.uniform2f(r.uSecondStopPosition,c.secondStopPosition[0],c.secondStopPosition[1]),r.uGridSize&&i.uniform1f(r.uGridSize,c.gridSize),r.uColor&&i.uniform4f(r.uColor,G/255*B,$/255*B,X/255*B,B),r.uUseSourceColor&&i.uniform1i(r.uUseSourceColor,c.colorMode==="source"?1:0),r.uMaskToSourceAlpha&&i.uniform1i(r.uMaskToSourceAlpha,c.maskToSourceAlpha?1:0),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:o,program:e,vao:p,vbo:l,texture:r})=>{o.deleteBuffer(l),o.deleteProgram(e),o.deleteVertexArray(p),o.deleteTexture(r)}})},schema:b,validateParams:W})},4075(I,y,g){g.d(y,{b3:()=>h,c1:()=>_,db:()=>E,fX:()=>v,gu:()=>T});var E=(s,d)=>{if(s===null||typeof s!="object")throw new TypeError(`${d} effect requires a parameters object, but got ${JSON.stringify(s)}`)},_=(s,d)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${d}" must be a finite number, but got ${JSON.stringify(s)}`)},h=(s,d)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${d}" must be a non-empty string, but got ${JSON.stringify(s)}`)},T=(s,d)=>{s!==void 0&&h(s,d)},v=(s,d)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${d}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(I,y,g){g.d(y,{DS:()=>v,Gl:()=>s,JR:()=>h,UI:()=>d,fH:()=>T});var E=new WeakMap,_=new WeakSet,h=({device:n,key:a,create:u})=>{if(_.has(n))throw new Error("Cannot create WebGPU resources with a lost device");let m=E.get(n);if(!m){m=new Map,E.set(n,m);const C=m;n.lost.then(()=>{_.add(n),C.clear(),E.delete(n)})}if(m.has(a))return m.get(a);const x=u();return m.set(a,x),x},T=`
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
`,v=(n,a)=>{const u=n.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:u,label:a,resources:null}},s=n=>{n.resources?.source?.texture.destroy(),n.resources?.uniforms.destroy(),n.resources?.auxiliary?.texture.destroy(),n.resources=null,n.context.unconfigure()},d=({state:n,source:a,device:u,shader:m,uniformData:x},C=null)=>{const P=C?.sourceFilter??"linear",t=C?.auxiliaryTexture??null,S="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,b="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value,F=Math.max(16,Math.ceil(x.byteLength/16)*16);if(n.resources&&(n.resources.device!==u||n.resources.shader!==m||n.resources.uniformBufferSize!==F||n.resources.sourceFilter!==P||(n.resources.auxiliary?.width??null)!==(t?.width??null)||(n.resources.auxiliary?.height??null)!==(t?.height??null)||(n.resources.auxiliary?.format??null)!==(t?.format??null))&&s(n),!n.resources){const U=navigator.gpu.getPreferredCanvasFormat();n.context.configure({device:u,format:U,alphaMode:"premultiplied"});const A=h({device:u,key:JSON.stringify(["single-pass",m,U,P,t?.format??null]),create:()=>{const N=u.createShaderModule({code:m,label:n.label}),z=u.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),V=u.createRenderPipeline({label:n.label,layout:u.createPipelineLayout({bindGroupLayouts:[z]}),vertex:{module:N,entryPoint:"vertex"},fragment:{module:N,entryPoint:"fragment",targets:[{format:U}]},primitive:{topology:"triangle-list"}}),H=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:P,minFilter:P});return{pipeline:V,sampler:H,bindGroupLayout:z}}}),W=u.createBuffer({size:F,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),k=t?{texture:u.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;n.resources={device:u,shader:m,uniformBufferSize:F,sourceFilter:P,auxiliary:k,pipeline:A.pipeline,uniforms:W,sampler:A.sampler,bindGroupLayout:A.bindGroupLayout,source:null}}const{resources:f}=n;if(f.source&&(f.source.width!==S||f.source.height!==b)&&(f.source.texture.destroy(),f.source=null),!f.source){const U=u.createTexture({size:[S,b],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),A=u.createBindGroup({layout:f.bindGroupLayout,entries:[...f.auxiliary?[{binding:3,resource:f.auxiliary.texture.createView()}]:[],{binding:0,resource:U.createView()},{binding:1,resource:f.sampler},{binding:2,resource:{buffer:f.uniforms}}]});f.source={texture:U,bindGroup:A,width:S,height:b}}t&&f.auxiliary&&f.auxiliary.uploadedData!==t.data&&(u.queue.writeTexture({texture:f.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),f.auxiliary.uploadedData=t.data),u.queue.copyExternalImageToTexture({source:a},{texture:f.source.texture,premultipliedAlpha:!0},[S,b]),u.queue.writeBuffer(f.uniforms,0,x);const R=u.createCommandEncoder(),w=R.beginRenderPass({colorAttachments:[{view:n.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});w.setPipeline(f.pipeline),w.setBindGroup(0,f.source.bindGroup),w.draw(3),w.end(),u.queue.submit([R.finish()])}},7525(I,y,g){g.d(y,{B:()=>T,o:()=>h});var E=g(9728),_=g(8197),h=(v,s)=>{const d=document.createElement("canvas");d.width=1,d.height=1;const n=d.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,E.DS)(v,s),colorContext:n,colors:null}},T=(v,s)=>{const d=JSON.stringify(s);if(v.colors?.key===d)return v.colors.data;const n=new Uint8Array(s.length*4);for(let a=0;a<s.length;a++)n.set((0,_.zp)(v.colorContext,s[a]),a*4);return v.colors={key:d,data:n},n}},8197(I,y,g){g.d(y,{$j:()=>h,FC:()=>a,HQ:()=>v,J:()=>d,Oj:()=>C,PQ:()=>_,XP:()=>m,Xb:()=>n,cz:()=>x,n7:()=>T,y0:()=>s,yk:()=>u,zp:()=>P});var E=g(4075),_=1,h=0,T=0,v={type:"number",min:0,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:_,description:"Amount",hiddenFromList:!1},d={type:"number",min:-1,max:1,step:.01,default:h,description:"Amount",hiddenFromList:!1},n={type:"rotation-degrees",step:1,default:T,description:"Degrees"},a=(t,S)=>{t!==void 0&&(0,E.c1)(t,S)},u=(t,S)=>{if(t<0)throw new TypeError(`"${S}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${S}" must be <= 1, but got ${JSON.stringify(t)}`)},m=(t,S)=>{if(t<0)throw new TypeError(`"${S}" must be >= 0, but got ${JSON.stringify(t)}`)},x=(t,S)=>{if(t<-1)throw new TypeError(`"${S}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${S}" must be <= 1, but got ${JSON.stringify(t)}`)},C=t=>Math.max(0,Math.min(255,t)),P=(t,S)=>{t.clearRect(0,0,1,1),t.fillStyle=S,t.fillRect(0,0,1,1);const{data:b}=t.getImageData(0,0,1,1);return[b[0],b[1],b[2],b[3]]}}}]);
