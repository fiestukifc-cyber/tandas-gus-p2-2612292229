"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[3710],{3710(G,T,g){g.r(T),g.d(T,{halftone:()=>w,halftoneSchema:()=>R});var b=g(9728),x=g(7525),h=g(8197),E=g(4075),v=g(3947),l=`
${b.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {
 geometry: vec4f,
 grid: vec4f,
 flags: vec4f,
 color: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let center = params.geometry.xy * 0.5;
 let d = vec2f(input.position.x, params.geometry.y - input.position.y) - center;
 let cosR = cos(params.grid.x);
 let sinR = sin(params.grid.x);
 let gridPos = vec2f(d.x * cosR + d.y * sinR, -d.x * sinR + d.y * cosR);
 let spacing = max(params.geometry.w, 0.001);
 let cellIndex = floor((gridPos + params.grid.yz) / spacing + vec2f(0.5));
 let gridCenter = cellIndex * spacing - params.grid.yz;
 let canvasPos = center + vec2f(gridCenter.x * cosR - gridCenter.y * sinR, gridCenter.x * sinR + gridCenter.y * cosR);
 let sampleUv = clamp(canvasPos / params.geometry.xy, vec2f(0), vec2f(1));
 let texColor = sampleSource(sampleUv);
 let alpha = texColor.a;
 var rgb = vec3f(0);
 if (alpha > 0.001) { rgb = texColor.rgb / alpha; }
 let lum = dot(rgb, vec3f(0.299, 0.587, 0.114));
 let lumDefault = lum * alpha + (1.0 - alpha);
 let dotScale = select(1.0 - lumDefault, lumDefault, params.flags.x != 0.0);
 if (dotScale <= 0.01) { return vec4f(0); }
 let diff = gridPos - gridCenter;
 let halfSize = params.geometry.z * 0.5;
 var coverage = 0.0;
 if (params.grid.w == 0.0) {
  let radius = halfSize * dotScale;
  coverage = 1.0 - smoothstep(radius - 0.75, radius + 0.75, length(diff));
 } else if (params.grid.w == 1.0) {
  let s = params.geometry.z * dotScale * 0.5;
  coverage = (1.0 - smoothstep(s - 0.5, s + 0.5, abs(diff.x))) * (1.0 - smoothstep(s - 0.5, s + 0.5, abs(diff.y)));
 } else {
  let localTexColor = sampleSource(vUv);
  let localAlpha = localTexColor.a;
  var localRgb = vec3f(0);
  if (localAlpha > 0.001) { localRgb = localTexColor.rgb / localAlpha; }
  let localLum = dot(localRgb, vec3f(0.299, 0.587, 0.114));
  let localLumDefault = localLum * localAlpha + (1.0 - localAlpha);
  let localDotScale = select(1.0 - localLumDefault, localLumDefault, params.flags.x != 0.0);
  if (localDotScale <= 0.12) { return vec4f(0); }
  let lineHalf = params.geometry.z * dotScale * 0.5;
  if (lineHalf <= 1.0) { return vec4f(0); }
  coverage = (1.0 - smoothstep(halfSize - 0.5, halfSize + 0.5, abs(diff.x))) * (1.0 - smoothstep(lineHalf - 0.5, lineHalf + 0.5, abs(diff.y)));
 }
 return select(params.color, texColor, params.flags.y != 0.0) * coverage;

}
`,{createEffect:d,createWebGL2ContextError:i}=v.Internals,n=["circle","square","line"],s=["bilinear","nearest"],S=["solid","source"],R={dotSize:{type:"number",min:1,max:200,step:1,default:20,description:"Dot size",hiddenFromList:!1},dotSpacing:{type:"number",min:1,max:200,step:1,default:20,description:"Dot spacing",hiddenFromList:!1},rotation:{type:"rotation-degrees",step:1,default:0,description:"Rotation"},offsetX:{type:"number",step:1,default:0,description:"Offset X",hiddenFromList:!1},offsetY:{type:"number",step:1,default:0,description:"Offset Y",hiddenFromList:!1},shape:{type:"enum",variants:{circle:{},square:{},line:{}},default:"circle",description:"Shape"},invert:{type:"boolean",default:!1,description:"Invert"},colorMode:{type:"enum",default:"solid",description:"Color mode",variants:{solid:{dotColor:{type:"color",default:"red",description:"Dot color"}},source:{}}}},P=e=>e.length===2?`"${e[0]}" or "${e[1]}"`:`${e.slice(0,-1).map(o=>`"${o}"`).join(", ")} or "${e[e.length-1]}"`,y=(e,o,p)=>{if(e!==void 0&&(typeof e!="string"||!p.includes(e)))throw new TypeError(`"${o}" must be ${P(p)}`)},a=e=>({shape:e.shape??"circle",dotSize:e.dotSize??20,dotSpacing:e.dotSpacing??e.dotSize??20,rotation:e.rotation??0,offsetX:e.offsetX??0,offsetY:e.offsetY??0,sampling:e.sampling??"bilinear",colorMode:e.colorMode??"solid",dotColor:"dotColor"in e?e.dotColor??"red":"red",invert:e.invert??!1}),m=e=>{if((0,E.db)(e,"Halftone"),(0,h.FC)(e.dotSize,"dotSize"),(0,h.FC)(e.dotSpacing,"dotSpacing"),(0,h.FC)(e.rotation,"rotation"),(0,h.FC)(e.offsetX,"offsetX"),(0,h.FC)(e.offsetY,"offsetY"),y(e.shape,"shape",n),y(e.sampling,"sampling",s),y(e.colorMode,"colorMode",S),"color"in e&&e.color!==void 0)throw new TypeError('"color" has been renamed to "dotColor"');if(e.colorMode==="source"&&"dotColor"in e)throw new TypeError('"dotColor" can only be set when "colorMode" is "solid"');if((0,E.gu)("dotColor"in e?e.dotColor:void 0,"dotColor"),(0,E.fX)(e.invert,"invert"),e.dotSize!==void 0&&e.dotSize<1)throw new TypeError(`"dotSize" must be >= 1, but got ${JSON.stringify(e.dotSize)}`);if(e.dotSpacing!==void 0&&e.dotSpacing<1)throw new TypeError(`"dotSpacing" must be >= 1, but got ${JSON.stringify(e.dotSpacing)}`)},_=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,D=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uDotSize;
uniform float uDotSpacing;
uniform float uRotation;
uniform vec2 uOffset;
uniform vec4 uColor;
uniform int uShape;
uniform bool uShadeOutside;
uniform bool uUseSourceColor;

void main() {
	vec2 fragPos = gl_FragCoord.xy;
	vec2 center = uResolution * 0.5;

	vec2 d = fragPos - center;
	float cosR = cos(uRotation);
	float sinR = sin(uRotation);

	vec2 gridPos = vec2(
		d.x * cosR + d.y * sinR,
		-d.x * sinR + d.y * cosR
	);

	float spacing = max(uDotSpacing, 0.001);
	vec2 cellIndex = floor((gridPos + uOffset) / spacing + 0.5);
	vec2 gridCenter = cellIndex * spacing - uOffset;

	vec2 canvasPos = center + vec2(
		gridCenter.x * cosR - gridCenter.y * sinR,
		gridCenter.x * sinR + gridCenter.y * cosR
	);

	vec2 sampleUv = clamp(canvasPos / uResolution, vec2(0.0), vec2(1.0));
	vec4 texColor = texture(uSource, sampleUv);

	float alpha = texColor.a;
	vec3 rgb = alpha > 0.001 ? texColor.rgb / alpha : vec3(0.0);
	float lum = dot(rgb, vec3(0.299, 0.587, 0.114));

	float lumDefault = lum * alpha + (1.0 - alpha);
	float dotScale = uShadeOutside
		? lumDefault
		: 1.0 - lumDefault;

	if (dotScale <= 0.01) {
		fragColor = vec4(0.0);
		return;
	}

	vec2 diff = gridPos - gridCenter;
	float halfSize = uDotSize * 0.5;
	float coverage = 0.0;

	if (uShape == 0) {
		float radius = halfSize * dotScale;
		float dist = length(diff);
		coverage = 1.0 - smoothstep(radius - 0.75, radius + 0.75, dist);
	} else if (uShape == 1) {
		float s = uDotSize * dotScale * 0.5;
		coverage = (1.0 - smoothstep(s - 0.5, s + 0.5, abs(diff.x)))
				 * (1.0 - smoothstep(s - 0.5, s + 0.5, abs(diff.y)));
	} else {
		vec4 localTexColor = texture(uSource, vUv);
		float localAlpha = localTexColor.a;
		vec3 localRgb = localAlpha > 0.001 ? localTexColor.rgb / localAlpha : vec3(0.0);
		float localLum = dot(localRgb, vec3(0.299, 0.587, 0.114));
		float localLumDefault = localLum * localAlpha + (1.0 - localAlpha);
		float localDotScale = uShadeOutside
			? localLumDefault
			: 1.0 - localLumDefault;

		if (localDotScale <= 0.12) {
			fragColor = vec4(0.0);
			return;
		}

		float lineHalf = uDotSize * dotScale * 0.5;
		if (lineHalf <= 1.0) {
			fragColor = vec4(0.0);
			return;
		}

		coverage = (1.0 - smoothstep(halfSize - 0.5, halfSize + 0.5, abs(diff.x)))
				 * (1.0 - smoothstep(lineHalf - 0.5, lineHalf + 0.5, abs(diff.y)));
	}

	fragColor = (uUseSourceColor ? texColor : uColor) * coverage;
}
`,f={circle:0,square:1,line:2},L=(e,o,p)=>{const u=e.createShader(o);if(!u)throw new Error("Failed to create WebGL shader");if(e.shaderSource(u,p),e.compileShader(u),!e.getShaderParameter(u,e.COMPILE_STATUS)){const t=e.getShaderInfoLog(u);throw e.deleteShader(u),new Error(`Halftone shader compile failed: ${t??"(no log)"}`)}return u},U=(e,o,p)=>{const u=e.createProgram();if(!u)throw new Error("Failed to create WebGL program");if(e.attachShader(u,o),e.attachShader(u,p),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){const t=e.getProgramInfoLog(u);throw e.deleteProgram(u),new Error(`Halftone program link failed: ${t??"(no log)"}`)}return u},w=d({type:"dev.remotion.effects.halftone",label:"halftone()",documentationLink:"https://www.remotion.dev/docs/effects/halftone",calculateKey:e=>{const o=a(e);return`halftone-${o.shape}-${o.dotSize}-${o.dotSpacing}-${o.rotation}-${o.offsetX}-${o.offsetY}-${o.sampling}-${o.colorMode}-${o.dotColor}-${o.invert?1:0}`},implementations:{webgpu:v.Internals.createEffectImplementation({setup:e=>(0,x.o)(e,"halftone"),apply:({source:e,width:o,height:p,params:u,state:t,gpuDevice:C})=>{if(!C)throw new Error("A WebGPU device is required for the halftone effect");const c=a(u),r=(0,x.B)(t,[c.dotColor]),A=new Float32Array([o,p,c.dotSize,c.dotSpacing,c.rotation*Math.PI/180,c.offsetX,c.offsetY,f[c.shape],c.invert?1:0,c.colorMode==="source"?1:0,0,0,r[0]/255*(r[3]/255),r[1]/255*(r[3]/255),r[2]/255*(r[3]/255),r[3]/255]);(0,b.UI)({state:t,source:e,width:o,height:p,device:C,shader:l,uniformData:A},{sourceFilter:c.sampling==="nearest"?"nearest":"linear",auxiliaryTexture:null})},cleanup:b.Gl}),webgl2:v.Internals.createEffectImplementation({setup:e=>{const o=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!o)throw i("halftone effect");o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const p=L(o,o.VERTEX_SHADER,_),u=L(o,o.FRAGMENT_SHADER,D),t=U(o,p,u);o.deleteShader(p),o.deleteShader(u);const C=o.createVertexArray();if(!C)throw new Error("Failed to create WebGL vertex array");o.bindVertexArray(C);const c=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),r=o.createBuffer();if(!r)throw new Error("Failed to create WebGL buffer");o.bindBuffer(o.ARRAY_BUFFER,r),o.bufferData(o.ARRAY_BUFFER,c,o.STATIC_DRAW);const A=o.getAttribLocation(t,"aPos"),M=o.getAttribLocation(t,"aUv");o.enableVertexAttribArray(A),o.vertexAttribPointer(A,2,o.FLOAT,!1,16,0),o.enableVertexAttribArray(M),o.vertexAttribPointer(M,2,o.FLOAT,!1,16,8),o.bindVertexArray(null);const O=o.createTexture();if(!O)throw new Error("Failed to create WebGL texture");o.bindTexture(o.TEXTURE_2D,O),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.bindTexture(o.TEXTURE_2D,null);const F=document.createElement("canvas");F.width=1,F.height=1;const N=F.getContext("2d",{willReadFrequently:!0});if(!N)throw new Error("Failed to acquire 2D context for color parsing");return{gl:o,program:t,vao:C,vbo:r,texture:O,uSource:o.getUniformLocation(t,"uSource"),uResolution:o.getUniformLocation(t,"uResolution"),uDotSize:o.getUniformLocation(t,"uDotSize"),uDotSpacing:o.getUniformLocation(t,"uDotSpacing"),uRotation:o.getUniformLocation(t,"uRotation"),uOffset:o.getUniformLocation(t,"uOffset"),uColor:o.getUniformLocation(t,"uColor"),uShape:o.getUniformLocation(t,"uShape"),uShadeOutside:o.getUniformLocation(t,"uShadeOutside"),uUseSourceColor:o.getUniformLocation(t,"uUseSourceColor"),colorCtx:N,cachedColorStr:"",cachedColorRgba:[0,0,0,255]}},apply:({source:e,width:o,height:p,params:u,state:t,flipSourceY:C})=>{const c=a(u),{gl:r,program:A,vao:M,texture:O}=t;t.cachedColorStr!==c.dotColor&&(t.cachedColorStr=c.dotColor,t.cachedColorRgba=(0,h.zp)(t.colorCtx,c.dotColor));const[F,N,$,B]=t.cachedColorRgba,I=B/255,z=c.sampling==="nearest"?r.NEAREST:r.LINEAR;r.viewport(0,0,o,p),r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.useProgram(A),r.bindVertexArray(M),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,O),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,z),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,z),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e),t.uSource&&r.uniform1i(t.uSource,0),t.uResolution&&r.uniform2f(t.uResolution,o,p),t.uDotSize&&r.uniform1f(t.uDotSize,c.dotSize),t.uDotSpacing&&r.uniform1f(t.uDotSpacing,c.dotSpacing),t.uRotation&&r.uniform1f(t.uRotation,c.rotation*Math.PI/180),t.uOffset&&r.uniform2f(t.uOffset,c.offsetX,c.offsetY),t.uColor&&r.uniform4f(t.uColor,F/255*I,N/255*I,$/255*I,I),t.uShape&&r.uniform1i(t.uShape,f[c.shape]),t.uShadeOutside&&r.uniform1i(t.uShadeOutside,c.invert?1:0),t.uUseSourceColor&&r.uniform1i(t.uUseSourceColor,c.colorMode==="source"?1:0),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null),r.bindTexture(r.TEXTURE_2D,null),r.useProgram(null)},cleanup:({gl:e,program:o,vao:p,vbo:u,texture:t})=>{e.deleteBuffer(u),e.deleteProgram(o),e.deleteVertexArray(p),e.deleteTexture(t)}})},schema:R,validateParams:m})},4075(G,T,g){g.d(T,{b3:()=>h,c1:()=>x,db:()=>b,fX:()=>v,gu:()=>E});var b=(l,d)=>{if(l===null||typeof l!="object")throw new TypeError(`${d} effect requires a parameters object, but got ${JSON.stringify(l)}`)},x=(l,d)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${d}" must be a finite number, but got ${JSON.stringify(l)}`)},h=(l,d)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${d}" must be a non-empty string, but got ${JSON.stringify(l)}`)},E=(l,d)=>{l!==void 0&&h(l,d)},v=(l,d)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${d}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(G,T,g){g.d(T,{DS:()=>v,Gl:()=>l,JR:()=>h,UI:()=>d,fH:()=>E});var b=new WeakMap,x=new WeakSet,h=({device:i,key:n,create:s})=>{if(x.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let S=b.get(i);if(!S){S=new Map,b.set(i,S);const P=S;i.lost.then(()=>{x.add(i),P.clear(),b.delete(i)})}if(S.has(n))return S.get(n);const R=s();return S.set(n,R),R},E=`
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
`,v=(i,n)=>{const s=i.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:s,label:n,resources:null}},l=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},d=({state:i,source:n,device:s,shader:S,uniformData:R},P=null)=>{const y=P?.sourceFilter??"linear",a=P?.auxiliaryTexture??null,m="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,_="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,D=Math.max(16,Math.ceil(R.byteLength/16)*16);if(i.resources&&(i.resources.device!==s||i.resources.shader!==S||i.resources.uniformBufferSize!==D||i.resources.sourceFilter!==y||(i.resources.auxiliary?.width??null)!==(a?.width??null)||(i.resources.auxiliary?.height??null)!==(a?.height??null)||(i.resources.auxiliary?.format??null)!==(a?.format??null))&&l(i),!i.resources){const w=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:s,format:w,alphaMode:"premultiplied"});const e=h({device:s,key:JSON.stringify(["single-pass",S,w,y,a?.format??null]),create:()=>{const u=s.createShaderModule({code:S,label:i.label}),t=s.createBindGroupLayout({entries:[...a?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:a.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),C=s.createRenderPipeline({label:i.label,layout:s.createPipelineLayout({bindGroupLayouts:[t]}),vertex:{module:u,entryPoint:"vertex"},fragment:{module:u,entryPoint:"fragment",targets:[{format:w}]},primitive:{topology:"triangle-list"}}),c=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:C,sampler:c,bindGroupLayout:t}}}),o=s.createBuffer({size:D,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),p=a?{texture:s.createTexture({size:[a.width,a.height],format:a.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:a.width,height:a.height,format:a.format,uploadedData:null}:null;i.resources={device:s,shader:S,uniformBufferSize:D,sourceFilter:y,auxiliary:p,pipeline:e.pipeline,uniforms:o,sampler:e.sampler,bindGroupLayout:e.bindGroupLayout,source:null}}const{resources:f}=i;if(f.source&&(f.source.width!==m||f.source.height!==_)&&(f.source.texture.destroy(),f.source=null),!f.source){const w=s.createTexture({size:[m,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),e=s.createBindGroup({layout:f.bindGroupLayout,entries:[...f.auxiliary?[{binding:3,resource:f.auxiliary.texture.createView()}]:[],{binding:0,resource:w.createView()},{binding:1,resource:f.sampler},{binding:2,resource:{buffer:f.uniforms}}]});f.source={texture:w,bindGroup:e,width:m,height:_}}a&&f.auxiliary&&f.auxiliary.uploadedData!==a.data&&(s.queue.writeTexture({texture:f.auxiliary.texture},a.data,{bytesPerRow:a.width*4*a.data.BYTES_PER_ELEMENT},[a.width,a.height]),f.auxiliary.uploadedData=a.data),s.queue.copyExternalImageToTexture({source:n},{texture:f.source.texture,premultipliedAlpha:!0},[m,_]),s.queue.writeBuffer(f.uniforms,0,R);const L=s.createCommandEncoder(),U=L.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});U.setPipeline(f.pipeline),U.setBindGroup(0,f.source.bindGroup),U.draw(3),U.end(),s.queue.submit([L.finish()])}},7525(G,T,g){g.d(T,{B:()=>E,o:()=>h});var b=g(9728),x=g(8197),h=(v,l)=>{const d=document.createElement("canvas");d.width=1,d.height=1;const i=d.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,b.DS)(v,l),colorContext:i,colors:null}},E=(v,l)=>{const d=JSON.stringify(l);if(v.colors?.key===d)return v.colors.data;const i=new Uint8Array(l.length*4);for(let n=0;n<l.length;n++)i.set((0,x.zp)(v.colorContext,l[n]),n*4);return v.colors={key:d,data:i},i}},8197(G,T,g){g.d(T,{$j:()=>h,FC:()=>n,HQ:()=>v,J:()=>d,Oj:()=>P,PQ:()=>x,XP:()=>S,Xb:()=>i,cz:()=>R,n7:()=>E,y0:()=>l,yk:()=>s,zp:()=>y});var b=g(4075),x=1,h=0,E=0,v={type:"number",min:0,max:1,step:.01,default:x,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:x,description:"Amount",hiddenFromList:!1},d={type:"number",min:-1,max:1,step:.01,default:h,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:E,description:"Degrees"},n=(a,m)=>{a!==void 0&&(0,b.c1)(a,m)},s=(a,m)=>{if(a<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(a)}`)},S=(a,m)=>{if(a<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(a)}`)},R=(a,m)=>{if(a<-1)throw new TypeError(`"${m}" must be >= -1, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(a)}`)},P=a=>Math.max(0,Math.min(255,a)),y=(a,m)=>{a.clearRect(0,0,1,1),a.fillStyle=m,a.fillRect(0,0,1,1);const{data:_}=a.getImageData(0,0,1,1);return[_[0],_[1],_[2],_[3]]}}}]);
