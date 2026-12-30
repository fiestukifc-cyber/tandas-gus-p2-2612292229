"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[2287],{2287(G,S,x){x.r(S),x.d(S,{contourLines:()=>Y,contourLinesSchema:()=>W});var b=x(9728),E=x(7525),f=x(8197),_=x(4075),y=x(3947),n=`
${b.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {
 geometry: vec4f,
 noise: vec4f,
 offset: vec4f,
 lineColor: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}

fn hash(p: vec2f) -> f32 {
 var p3 = fract(p.xyx * 0.1031);
 p3 += vec3f(dot(p3, p3.yzx + vec3f(33.33) + vec3f(params.noise.z * 0.013)));
 return fract((p3.x + p3.y) * p3.z);
}
fn valueNoise(p: vec2f) -> f32 {
 let i = floor(p);
 let f = fract(p);
 let u = f * f * f * (f * (f * 6.0 - vec2f(15.0)) + vec2f(10.0));
 return mix(mix(hash(i), hash(i + vec2f(1, 0)), u.x), mix(hash(i + vec2f(0, 1)), hash(i + vec2f(1)), u.x), u.y);
}

fn fbm(position: vec2f) -> f32 {
 var p = position;
 var value = 0.0;
 var amplitude = 0.5;
 var totalAmplitude = 0.0;
 let persistence = mix(0.18, 0.58, clamp(params.noise.x, 0.0, 1.0));
 let smoothness = clamp(params.noise.y, 0.0, 1.0);
 let rotate = mat2x2f(0.80, 0.60, -0.60, 0.80);
 for (var i = 0; i < 5; i++) {
  let octave = f32(i) / 4.0;
  let detailWeight = mix(1.0, 1.0 - smoothstep(0.15, 1.0, octave), smoothness);
  value += amplitude * detailWeight * valueNoise(p);
  totalAmplitude += amplitude * detailWeight;
  p = rotate * p * 2.04 + vec2f(13.17, 7.31);
  amplitude *= persistence;
 }
 return value / totalAmplitude;
}

fn contourAt(pixel: vec2f) -> f32 {
 let pixelPosition = pixel + params.offset.xy;
 let scale = max(params.geometry.w, 0.001);
 let p = pixelPosition / scale + vec2f(params.noise.z * 0.137, params.noise.z * 0.193);
 let complexity = clamp(params.noise.x, 0.0, 1.0);
 let smoothness = clamp(params.noise.y, 0.0, 1.0);
 let warp = vec2f(fbm(p + vec2f(5.2, 1.3)), fbm(p + vec2f(1.7, 9.2))) - vec2f(0.5);
 let terrain = fbm(p + warp * complexity * mix(2.8, 1.2, smoothness));
 let levels = max(max(params.geometry.x, params.geometry.y) / (max(params.geometry.z, 0.001) * 2.0), 1.0);
 return terrain * levels;

}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let texColor = sampleSource(vUv);
 let pixel = vec2f(input.position.x, params.geometry.y - input.position.y);
 let contourPosition = contourAt(pixel);
 let contourFraction = fract(contourPosition);
 let distanceToContour = min(contourFraction, 1.0 - contourFraction);
 var derivative = fwidth(contourPosition);
 if (i32(params.geometry.y) % 2 != 0) {
  // WebGL derivative quads start at the bottom edge. Odd-height targets shift
  // WebGPU's top-origin Y pairs, so evaluate the matching vertical neighbor.
  let neighborY = select(-1.0, 1.0, i32(pixel.y) % 2 == 0);
  derivative = abs(dpdx(contourPosition)) + abs(contourAt(pixel + vec2f(0, neighborY)) - contourPosition);
 }
 derivative = max(derivative, 0.0001);
 let halfLineWidth = max(params.noise.w, 0.001) * 0.5 * derivative;
 let coverage = 1.0 - smoothstep(halfLineWidth, halfLineWidth + derivative, distanceToContour);
 let lineAlpha = params.lineColor.a * params.offset.z * coverage;
 let premultipliedLine = params.lineColor.rgb * lineAlpha;
 if (params.offset.w != 0.0) { return vec4f(premultipliedLine * texColor.a + texColor.rgb * (1.0 - lineAlpha), texColor.a); }
 return vec4f(premultipliedLine + texColor.rgb * (1.0 - lineAlpha), lineAlpha + texColor.a * (1.0 - lineAlpha));

}
`,{createEffect:d,createWebGL2ContextError:i}=y.Internals,a="#ffffff",u=1.5,g=36,L=220,U=.65,A=.55,r=0,v=0,T=0,O=1,m=!1,W={lineColor:{type:"color",default:a,description:"Line color"},lineWidth:{type:"number",min:.1,max:20,step:.1,default:u,description:"Line width",hiddenFromList:!1},spacing:{type:"number",min:1,max:200,step:1,default:g,description:"Spacing",hiddenFromList:!1},scale:{type:"number",min:20,max:1e3,step:1,default:L,description:"Scale",hiddenFromList:!1},complexity:{type:"number",min:0,max:1,step:.01,default:U,description:"Complexity",hiddenFromList:!1},smoothness:{type:"number",min:0,max:1,step:.01,default:A,description:"Smoothness",hiddenFromList:!1},seed:{type:"number",step:1,default:r,description:"Seed",hiddenFromList:!1},offsetX:{type:"number",step:.1,default:v,description:"Offset X",hiddenFromList:!1},offsetY:{type:"number",step:.1,default:T,description:"Offset Y",hiddenFromList:!1},opacity:{type:"number",min:0,max:1,step:.01,default:O,description:"Opacity",hiddenFromList:!1},maskToSourceAlpha:{type:"boolean",default:m,description:"Mask to source alpha"}},w=e=>({lineColor:e.lineColor??a,lineWidth:e.lineWidth??u,spacing:e.spacing??g,scale:e.scale??L,complexity:e.complexity??U,smoothness:e.smoothness??A,seed:e.seed??r,offsetX:e.offsetX??v,offsetY:e.offsetY??T,opacity:e.opacity??O,maskToSourceAlpha:e.maskToSourceAlpha??m}),C=(e,t)=>{if(e<=0)throw new TypeError(`"${t}" must be greater than 0, but got ${JSON.stringify(e)}`)},R=e=>{(0,_.db)(e,"Contour lines"),(0,_.gu)(e.lineColor,"lineColor"),(0,f.FC)(e.lineWidth,"lineWidth"),(0,f.FC)(e.spacing,"spacing"),(0,f.FC)(e.scale,"scale"),(0,f.FC)(e.complexity,"complexity"),(0,f.FC)(e.smoothness,"smoothness"),(0,f.FC)(e.seed,"seed"),(0,f.FC)(e.offsetX,"offsetX"),(0,f.FC)(e.offsetY,"offsetY"),(0,f.FC)(e.opacity,"opacity"),(0,_.fX)(e.maskToSourceAlpha,"maskToSourceAlpha");const t=w(e);C(t.lineWidth,"lineWidth"),C(t.spacing,"spacing"),C(t.scale,"scale"),(0,f.yk)(t.complexity,"complexity"),(0,f.yk)(t.smoothness,"smoothness"),(0,f.yk)(t.opacity,"opacity")},I=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,B=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform vec4 uLineColor;
uniform float uLineWidth;
uniform float uSpacing;
uniform float uScale;
uniform float uComplexity;
uniform float uSmoothness;
uniform float uSeed;
uniform vec2 uOffset;
uniform float uOpacity;
uniform bool uMaskToSourceAlpha;

float hash(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33 + uSeed * 0.013);
	return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

	float a = hash(i);
	float b = hash(i + vec2(1.0, 0.0));
	float c = hash(i + vec2(0.0, 1.0));
	float d = hash(i + vec2(1.0, 1.0));

	return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
	float value = 0.0;
	float amplitude = 0.5;
	float totalAmplitude = 0.0;
	float persistence = mix(0.18, 0.58, clamp(uComplexity, 0.0, 1.0));
	float smoothness = clamp(uSmoothness, 0.0, 1.0);
	mat2 rotate = mat2(0.80, 0.60, -0.60, 0.80);

	for (int i = 0; i < 5; i++) {
		float octave = float(i) / 4.0;
		float detailWeight = mix(
			1.0,
			1.0 - smoothstep(0.15, 1.0, octave),
			smoothness
		);
		value += amplitude * detailWeight * valueNoise(p);
		totalAmplitude += amplitude * detailWeight;
		p = rotate * p * 2.04 + vec2(13.17, 7.31);
		amplitude *= persistence;
	}

	return value / totalAmplitude;
}

void main() {
	vec4 texColor = texture(uSource, vUv);
	vec2 pixelPosition = gl_FragCoord.xy + uOffset;
	float scale = max(uScale, 0.001);
	vec2 p = pixelPosition / scale + vec2(uSeed * 0.137, uSeed * 0.193);

	float complexity = clamp(uComplexity, 0.0, 1.0);
	float smoothness = clamp(uSmoothness, 0.0, 1.0);
	vec2 warp = vec2(
		fbm(p + vec2(5.2, 1.3)),
		fbm(p + vec2(1.7, 9.2))
	) - 0.5;
	float terrain = fbm(p + warp * complexity * mix(2.8, 1.2, smoothness));

	float levels = max(
		max(uResolution.x, uResolution.y) / (max(uSpacing, 0.001) * 2.0),
		1.0
	);
	float contourPosition = terrain * levels;
	float contourFraction = fract(contourPosition);
	float distanceToContour = min(contourFraction, 1.0 - contourFraction);
	float derivative = max(fwidth(contourPosition), 0.0001);
	float halfLineWidth = max(uLineWidth, 0.001) * 0.5 * derivative;
	float coverage = 1.0 - smoothstep(
		halfLineWidth,
		halfLineWidth + derivative,
		distanceToContour
	);

	float lineAlpha = uLineColor.a * uOpacity * coverage;
	vec3 premultipliedLine = uLineColor.rgb * lineAlpha;

	if (uMaskToSourceAlpha) {
		fragColor = vec4(
			premultipliedLine * texColor.a + texColor.rgb * (1.0 - lineAlpha),
			texColor.a
		);
		return;
	}

	fragColor = vec4(
		premultipliedLine + texColor.rgb * (1.0 - lineAlpha),
		lineAlpha + texColor.a * (1.0 - lineAlpha)
	);
}
`,D=(e,t,s)=>{const l=e.createShader(t);if(!l)throw new Error("Failed to create WebGL shader");if(e.shaderSource(l,s),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)){const h=e.getShaderInfoLog(l);throw e.deleteShader(l),new Error(`Contour lines shader compile failed: ${h??"(no log)"}`)}return l},N=(e,t,s)=>{const l=e.createProgram();if(!l)throw new Error("Failed to create WebGL program");if(e.attachShader(l,t),e.attachShader(l,s),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){const h=e.getProgramInfoLog(l);throw e.deleteProgram(l),new Error(`Contour lines program link failed: ${h??"(no log)"}`)}return l},$=(e,t,s)=>{const l=D(e,e.VERTEX_SHADER,t),h=D(e,e.FRAGMENT_SHADER,s),P=N(e,l,h);return e.deleteShader(l),e.deleteShader(h),P},X=e=>{const t=e.createTexture();if(!t)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},k=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw i("contour lines effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const s=$(t,I,B),l=t.createVertexArray();if(!l)throw new Error("Failed to create WebGL vertex array");t.bindVertexArray(l);const h=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),P=t.createBuffer();if(!P)throw new Error("Failed to create WebGL buffer");t.bindBuffer(t.ARRAY_BUFFER,P),t.bufferData(t.ARRAY_BUFFER,h,t.STATIC_DRAW);const c=t.getAttribLocation(s,"aPos"),o=t.getAttribLocation(s,"aUv");t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,16,8),t.bindVertexArray(null);const F=document.createElement("canvas");F.width=1,F.height=1;const M=F.getContext("2d",{willReadFrequently:!0});if(!M)throw new Error("Failed to acquire 2D context for color parsing");return{gl:t,program:s,vao:l,vbo:P,sourceTexture:X(t),colorCtx:M,uniforms:{uSource:t.getUniformLocation(s,"uSource"),uResolution:t.getUniformLocation(s,"uResolution"),uLineColor:t.getUniformLocation(s,"uLineColor"),uLineWidth:t.getUniformLocation(s,"uLineWidth"),uSpacing:t.getUniformLocation(s,"uSpacing"),uScale:t.getUniformLocation(s,"uScale"),uComplexity:t.getUniformLocation(s,"uComplexity"),uSmoothness:t.getUniformLocation(s,"uSmoothness"),uSeed:t.getUniformLocation(s,"uSeed"),uOffset:t.getUniformLocation(s,"uOffset"),uOpacity:t.getUniformLocation(s,"uOpacity"),uMaskToSourceAlpha:t.getUniformLocation(s,"uMaskToSourceAlpha")},cachedLineColor:"",cachedLineColorRgba:[255,255,255,255]}},Y=d({type:"dev.remotion.effects.contourLines",label:"contourLines()",documentationLink:"https://www.remotion.dev/docs/effects/contour-lines",calculateKey:e=>{const t=w(e),s=t.maskToSourceAlpha?"-mask-to-source-alpha":"";return`contour-lines-${t.lineColor}-${t.lineWidth}-${t.spacing}-${t.scale}-${t.complexity}-${t.smoothness}-${t.seed}-${t.offsetX}-${t.offsetY}-${t.opacity}${s}`},implementations:{webgpu:y.Internals.createEffectImplementation({setup:e=>(0,E.o)(e,"contour-lines"),apply:({source:e,width:t,height:s,params:l,state:h,gpuDevice:P})=>{if(!P)throw new Error("A WebGPU device is required for the contour-lines effect");const c=w(l),o=(0,E.B)(h,[c.lineColor]),F=new Float32Array([t,s,c.spacing,c.scale,c.complexity,c.smoothness,c.seed,c.lineWidth,c.offsetX,c.offsetY,c.opacity,c.maskToSourceAlpha?1:0,o[0]/255,o[1]/255,o[2]/255,o[3]/255]);(0,b.UI)({state:h,source:e,width:t,height:s,device:P,shader:n,uniformData:F})},cleanup:b.Gl}),webgl2:y.Internals.createEffectImplementation({setup:e=>k(e),apply:({source:e,width:t,height:s,params:l,state:h,flipSourceY:P})=>{const c=w(l),{gl:o,program:F,sourceTexture:M,uniforms:p,vao:V}=h;h.cachedLineColor!==c.lineColor&&(h.cachedLineColor=c.lineColor,h.cachedLineColorRgba=(0,f.zp)(h.colorCtx,c.lineColor));const[z,H,J,K]=h.cachedLineColorRgba;o.viewport(0,0,t,s),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,M),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,P),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,e),o.useProgram(F),p.uSource&&o.uniform1i(p.uSource,0),p.uResolution&&o.uniform2f(p.uResolution,t,s),p.uLineColor&&o.uniform4f(p.uLineColor,z/255,H/255,J/255,K/255),p.uLineWidth&&o.uniform1f(p.uLineWidth,c.lineWidth),p.uSpacing&&o.uniform1f(p.uSpacing,c.spacing),p.uScale&&o.uniform1f(p.uScale,c.scale),p.uComplexity&&o.uniform1f(p.uComplexity,c.complexity),p.uSmoothness&&o.uniform1f(p.uSmoothness,c.smoothness),p.uSeed&&o.uniform1f(p.uSeed,c.seed),p.uOffset&&o.uniform2f(p.uOffset,c.offsetX,c.offsetY),p.uOpacity&&o.uniform1f(p.uOpacity,c.opacity),p.uMaskToSourceAlpha&&o.uniform1i(p.uMaskToSourceAlpha,c.maskToSourceAlpha?1:0),o.bindVertexArray(V),o.drawArrays(o.TRIANGLE_STRIP,0,4),o.bindVertexArray(null),o.bindTexture(o.TEXTURE_2D,null),o.useProgram(null)},cleanup:({gl:e,program:t,vao:s,vbo:l,sourceTexture:h})=>{e.deleteTexture(h),e.deleteBuffer(l),e.deleteProgram(t),e.deleteVertexArray(s)}})},schema:W,validateParams:R})},4075(G,S,x){x.d(S,{b3:()=>f,c1:()=>E,db:()=>b,fX:()=>y,gu:()=>_});var b=(n,d)=>{if(n===null||typeof n!="object")throw new TypeError(`${d} effect requires a parameters object, but got ${JSON.stringify(n)}`)},E=(n,d)=>{if(typeof n!="number"||!Number.isFinite(n))throw new TypeError(`"${d}" must be a finite number, but got ${JSON.stringify(n)}`)},f=(n,d)=>{if(typeof n!="string"||n.length===0)throw new TypeError(`"${d}" must be a non-empty string, but got ${JSON.stringify(n)}`)},_=(n,d)=>{n!==void 0&&f(n,d)},y=(n,d)=>{if(n!==void 0&&typeof n!="boolean")throw new TypeError(`"${d}" must be a boolean, but got ${JSON.stringify(n)}`)}},9728(G,S,x){x.d(S,{DS:()=>y,Gl:()=>n,JR:()=>f,UI:()=>d,fH:()=>_});var b=new WeakMap,E=new WeakSet,f=({device:i,key:a,create:u})=>{if(E.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let g=b.get(i);if(!g){g=new Map,b.set(i,g);const U=g;i.lost.then(()=>{E.add(i),U.clear(),b.delete(i)})}if(g.has(a))return g.get(a);const L=u();return g.set(a,L),L},_=`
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
`,y=(i,a)=>{const u=i.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:u,label:a,resources:null}},n=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},d=({state:i,source:a,device:u,shader:g,uniformData:L},U=null)=>{const A=U?.sourceFilter??"linear",r=U?.auxiliaryTexture??null,v="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,T="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value,O=Math.max(16,Math.ceil(L.byteLength/16)*16);if(i.resources&&(i.resources.device!==u||i.resources.shader!==g||i.resources.uniformBufferSize!==O||i.resources.sourceFilter!==A||(i.resources.auxiliary?.width??null)!==(r?.width??null)||(i.resources.auxiliary?.height??null)!==(r?.height??null)||(i.resources.auxiliary?.format??null)!==(r?.format??null))&&n(i),!i.resources){const C=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:u,format:C,alphaMode:"premultiplied"});const R=f({device:u,key:JSON.stringify(["single-pass",g,C,A,r?.format??null]),create:()=>{const D=u.createShaderModule({code:g,label:i.label}),N=u.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),$=u.createRenderPipeline({label:i.label,layout:u.createPipelineLayout({bindGroupLayouts:[N]}),vertex:{module:D,entryPoint:"vertex"},fragment:{module:D,entryPoint:"fragment",targets:[{format:C}]},primitive:{topology:"triangle-list"}}),X=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:A,minFilter:A});return{pipeline:$,sampler:X,bindGroupLayout:N}}}),I=u.createBuffer({size:O,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),B=r?{texture:u.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;i.resources={device:u,shader:g,uniformBufferSize:O,sourceFilter:A,auxiliary:B,pipeline:R.pipeline,uniforms:I,sampler:R.sampler,bindGroupLayout:R.bindGroupLayout,source:null}}const{resources:m}=i;if(m.source&&(m.source.width!==v||m.source.height!==T)&&(m.source.texture.destroy(),m.source=null),!m.source){const C=u.createTexture({size:[v,T],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),R=u.createBindGroup({layout:m.bindGroupLayout,entries:[...m.auxiliary?[{binding:3,resource:m.auxiliary.texture.createView()}]:[],{binding:0,resource:C.createView()},{binding:1,resource:m.sampler},{binding:2,resource:{buffer:m.uniforms}}]});m.source={texture:C,bindGroup:R,width:v,height:T}}r&&m.auxiliary&&m.auxiliary.uploadedData!==r.data&&(u.queue.writeTexture({texture:m.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),m.auxiliary.uploadedData=r.data),u.queue.copyExternalImageToTexture({source:a},{texture:m.source.texture,premultipliedAlpha:!0},[v,T]),u.queue.writeBuffer(m.uniforms,0,L);const W=u.createCommandEncoder(),w=W.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});w.setPipeline(m.pipeline),w.setBindGroup(0,m.source.bindGroup),w.draw(3),w.end(),u.queue.submit([W.finish()])}},7525(G,S,x){x.d(S,{B:()=>_,o:()=>f});var b=x(9728),E=x(8197),f=(y,n)=>{const d=document.createElement("canvas");d.width=1,d.height=1;const i=d.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,b.DS)(y,n),colorContext:i,colors:null}},_=(y,n)=>{const d=JSON.stringify(n);if(y.colors?.key===d)return y.colors.data;const i=new Uint8Array(n.length*4);for(let a=0;a<n.length;a++)i.set((0,E.zp)(y.colorContext,n[a]),a*4);return y.colors={key:d,data:i},i}},8197(G,S,x){x.d(S,{$j:()=>f,FC:()=>a,HQ:()=>y,J:()=>d,Oj:()=>U,PQ:()=>E,XP:()=>g,Xb:()=>i,cz:()=>L,n7:()=>_,y0:()=>n,yk:()=>u,zp:()=>A});var b=x(4075),E=1,f=0,_=0,y={type:"number",min:0,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},n={type:"number",min:0,step:.01,default:E,description:"Amount",hiddenFromList:!1},d={type:"number",min:-1,max:1,step:.01,default:f,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:_,description:"Degrees"},a=(r,v)=>{r!==void 0&&(0,b.c1)(r,v)},u=(r,v)=>{if(r<0)throw new TypeError(`"${v}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${v}" must be <= 1, but got ${JSON.stringify(r)}`)},g=(r,v)=>{if(r<0)throw new TypeError(`"${v}" must be >= 0, but got ${JSON.stringify(r)}`)},L=(r,v)=>{if(r<-1)throw new TypeError(`"${v}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${v}" must be <= 1, but got ${JSON.stringify(r)}`)},U=r=>Math.max(0,Math.min(255,r)),A=(r,v)=>{r.clearRect(0,0,1,1),r.fillStyle=v,r.fillRect(0,0,1,1);const{data:T}=r.getImageData(0,0,1,1);return[T[0],T[1],T[2],T[3]]}}}]);
