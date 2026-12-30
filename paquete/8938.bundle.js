"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8938],{4075(R,b,f){f.d(b,{b3:()=>p,c1:()=>m,db:()=>w,fX:()=>E,gu:()=>S});var w=(s,g)=>{if(s===null||typeof s!="object")throw new TypeError(`${g} effect requires a parameters object, but got ${JSON.stringify(s)}`)},m=(s,g)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${g}" must be a finite number, but got ${JSON.stringify(s)}`)},p=(s,g)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${g}" must be a non-empty string, but got ${JSON.stringify(s)}`)},S=(s,g)=>{s!==void 0&&p(s,g)},E=(s,g)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${g}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(R,b,f){f.d(b,{DS:()=>E,Gl:()=>s,JR:()=>p,UI:()=>g,fH:()=>S});var w=new WeakMap,m=new WeakSet,p=({device:a,key:o,create:u})=>{if(m.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let c=w.get(a);if(!c){c=new Map,w.set(a,c);const P=c;a.lost.then(()=>{m.add(a),P.clear(),w.delete(a)})}if(c.has(o))return c.get(o);const y=u();return c.set(o,y),y},S=`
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
`,E=(a,o)=>{const u=a.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${o} effect`);return{context:u,label:o,resources:null}},s=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},g=({state:a,source:o,device:u,shader:c,uniformData:y},P=null)=>{const A=P?.sourceFilter??"linear",r=P?.auxiliaryTexture??null,d="displayWidth"in o?o.displayWidth:"videoWidth"in o?o.videoWidth:"naturalWidth"in o?o.naturalWidth:typeof o.width=="number"?o.width:o.width.baseVal.value,_="displayHeight"in o?o.displayHeight:"videoHeight"in o?o.videoHeight:"naturalHeight"in o?o.naturalHeight:typeof o.height=="number"?o.height:o.height.baseVal.value,L=Math.max(16,Math.ceil(y.byteLength/16)*16);if(a.resources&&(a.resources.device!==u||a.resources.shader!==c||a.resources.uniformBufferSize!==L||a.resources.sourceFilter!==A||(a.resources.auxiliary?.width??null)!==(r?.width??null)||(a.resources.auxiliary?.height??null)!==(r?.height??null)||(a.resources.auxiliary?.format??null)!==(r?.format??null))&&s(a),!a.resources){const t=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:u,format:t,alphaMode:"premultiplied"});const l=p({device:u,key:JSON.stringify(["single-pass",c,t,A,r?.format??null]),create:()=>{const T=u.createShaderModule({code:c,label:a.label}),x=u.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),D=u.createRenderPipeline({label:a.label,layout:u.createPipelineLayout({bindGroupLayouts:[x]}),vertex:{module:T,entryPoint:"vertex"},fragment:{module:T,entryPoint:"fragment",targets:[{format:t}]},primitive:{topology:"triangle-list"}}),i=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:A,minFilter:A});return{pipeline:D,sampler:i,bindGroupLayout:x}}}),n=u.createBuffer({size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),v=r?{texture:u.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;a.resources={device:u,shader:c,uniformBufferSize:L,sourceFilter:A,auxiliary:v,pipeline:l.pipeline,uniforms:n,sampler:l.sampler,bindGroupLayout:l.bindGroupLayout,source:null}}const{resources:h}=a;if(h.source&&(h.source.width!==d||h.source.height!==_)&&(h.source.texture.destroy(),h.source=null),!h.source){const t=u.createTexture({size:[d,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),l=u.createBindGroup({layout:h.bindGroupLayout,entries:[...h.auxiliary?[{binding:3,resource:h.auxiliary.texture.createView()}]:[],{binding:0,resource:t.createView()},{binding:1,resource:h.sampler},{binding:2,resource:{buffer:h.uniforms}}]});h.source={texture:t,bindGroup:l,width:d,height:_}}r&&h.auxiliary&&h.auxiliary.uploadedData!==r.data&&(u.queue.writeTexture({texture:h.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),h.auxiliary.uploadedData=r.data),u.queue.copyExternalImageToTexture({source:o},{texture:h.source.texture,premultipliedAlpha:!0},[d,_]),u.queue.writeBuffer(h.uniforms,0,y);const G=u.createCommandEncoder(),e=G.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});e.setPipeline(h.pipeline),e.setBindGroup(0,h.source.bindGroup),e.draw(3),e.end(),u.queue.submit([G.finish()])}},22(R,b,f){f.d(b,{PN:()=>a,ZZ:()=>p,Zt:()=>s,cF:()=>S,eT:()=>g,h3:()=>E,kK:()=>m,q9:()=>w});var w=`
vec3 srgbToLinear(vec3 color) {
	vec3 lower = color / 12.92;
	vec3 upper = pow((color + 0.055) / 1.055, vec3(2.4));
	return mix(lower, upper, step(vec3(0.04045), color));
}

vec3 linearToSrgb(vec3 color) {
	vec3 nonNegative = max(color, vec3(0.0));
	vec3 lower = nonNegative * 12.92;
	vec3 upper = 1.055 * pow(nonNegative, vec3(1.0 / 2.4)) - 0.055;
	return mix(lower, upper, step(vec3(0.0031308), nonNegative));
}
`,m=`
vec3 applyWhiteBalanceLinear(vec3 linear, float temperature, float tint) {
	vec3 temperatureOffset = vec3(0.3, 0.0, -0.3) * temperature;
	vec3 tintOffset = vec3(0.15, -0.3, 0.15) * tint;
	vec3 gains = exp2(temperatureOffset + tintOffset);
	float luminanceGain = dot(gains, vec3(0.2126, 0.7152, 0.0722));
	return linear * gains / luminanceGain;
}
`,p=`
float getShadowsHighlightsStops(
	vec3 color,
	float shadows,
	float highlights
) {
	float luminance = dot(color, vec3(0.2126, 0.7152, 0.0722));
	float shadowWeight = 1.0 - smoothstep(0.0, 0.6, luminance);
	float highlightWeight = smoothstep(0.4, 1.0, luminance);
	shadowWeight *= shadowWeight;
	highlightWeight *= highlightWeight;
	return shadows * shadowWeight + highlights * highlightWeight;
}
`,S=`
vec3 applyVibrance(vec3 color, float amount) {
	float maximum = max(max(color.r, color.g), color.b);
	float minimum = min(min(color.r, color.g), color.b);
	float lightness = (maximum + minimum) * 0.5;
	float chroma = maximum - minimum;
	float saturationDenominator = 1.0 - abs(2.0 * lightness - 1.0);
	float saturation = saturationDenominator <= 0.0
		? 0.0
		: chroma / saturationDenominator;

	if (saturation <= 0.000001) {
		return color;
	}

	float targetSaturation = amount >= 0.0
		? saturation + amount * (1.0 - saturation)
		: saturation * (1.0 + amount);
	return clamp(
		vec3(lightness) +
			(color - vec3(lightness)) * (targetSaturation / saturation),
		0.0,
		1.0
	);
}
`,E=`
fn srgbToLinear(color: vec3f) -> vec3f {
	let lower = color / 12.92;
	let upper = pow((color + 0.055) / 1.055, vec3f(2.4));
	return mix(lower, upper, step(vec3f(0.04045), color));
}

fn linearToSrgb(color: vec3f) -> vec3f {
	let nonNegative = max(color, vec3f(0.0));
	let lower = nonNegative * 12.92;
	let upper = 1.055 * pow(nonNegative, vec3f(1.0 / 2.4)) - 0.055;
	return mix(lower, upper, step(vec3f(0.0031308), nonNegative));
}
`,s=`
fn applyWhiteBalanceLinear(linear: vec3f, temperature: f32, tint: f32) -> vec3f {
	let temperatureOffset = vec3f(0.3, 0.0, -0.3) * temperature;
	let tintOffset = vec3f(0.15, -0.3, 0.15) * tint;
	let gains = exp2(temperatureOffset + tintOffset);
	let luminanceGain = dot(gains, vec3f(0.2126, 0.7152, 0.0722));
	return linear * gains / luminanceGain;
}
`,g=`
fn getShadowsHighlightsStops(color: vec3f, shadows: f32, highlights: f32) -> f32 {
	let luminance = dot(color, vec3f(0.2126, 0.7152, 0.0722));
	let shadowWeight = 1.0 - smoothstep(0.0, 0.6, luminance);
	let highlightWeight = smoothstep(0.4, 1.0, luminance);
	return shadows * shadowWeight * shadowWeight + highlights * highlightWeight * highlightWeight;
}
`,a=`
fn applyVibrance(color: vec3f, amount: f32) -> vec3f {
	let maximum = max(max(color.r, color.g), color.b);
	let minimum = min(min(color.r, color.g), color.b);
	let lightness = (maximum + minimum) * 0.5;
	let chroma = maximum - minimum;
	let saturationDenominator = 1.0 - abs(2.0 * lightness - 1.0);
	var saturation = 0.0;
	if (saturationDenominator > 0.0) {
		saturation = chroma / saturationDenominator;
	}
	if (saturation <= 0.000001) {
		return color;
	}
	var targetSaturation = saturation * (1.0 + amount);
	if (amount >= 0.0) {
		targetSaturation = saturation + amount * (1.0 - saturation);
	}
	return clamp(vec3f(lightness) + (color - vec3f(lightness)) * (targetSaturation / saturation), vec3f(0.0), vec3f(1.0));
}
`},8197(R,b,f){f.d(b,{$j:()=>p,FC:()=>o,HQ:()=>E,J:()=>g,Oj:()=>P,PQ:()=>m,XP:()=>c,Xb:()=>a,cz:()=>y,n7:()=>S,y0:()=>s,yk:()=>u,zp:()=>A});var w=f(4075),m=1,p=0,S=0,E={type:"number",min:0,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:m,description:"Amount",hiddenFromList:!1},g={type:"number",min:-1,max:1,step:.01,default:p,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:S,description:"Degrees"},o=(r,d)=>{r!==void 0&&(0,w.c1)(r,d)},u=(r,d)=>{if(r<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(r)}`)},c=(r,d)=>{if(r<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(r)}`)},y=(r,d)=>{if(r<-1)throw new TypeError(`"${d}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(r)}`)},P=r=>Math.max(0,Math.min(255,r)),A=(r,d)=>{r.clearRect(0,0,1,1),r.fillStyle=d,r.fillRect(0,0,1,1);const{data:_}=r.getImageData(0,0,1,1);return[_[0],_[1],_[2],_[3]]}},8938(R,b,f){f.r(b),f.d(b,{shadowsHighlights:()=>G});var w=f(9728),m=f(22),p=f(8197),S=f(4075),E=f(3947),{createEffect:s,createWebGL2ContextError:g}=E.Internals,a=0,o=0,u={shadows:{type:"number",min:-1,max:1,step:.01,default:a,description:"Shadows",hiddenFromList:!1},highlights:{type:"number",min:-1,max:1,step:.01,default:o,description:"Highlights",hiddenFromList:!1}},c=e=>({shadows:e.shadows??a,highlights:e.highlights??o}),y=e=>{(0,S.db)(e,"Shadows and highlights"),(0,p.FC)(e.shadows,"shadows"),(0,p.FC)(e.highlights,"highlights");const{shadows:t,highlights:l}=c(e);(0,p.cz)(t,"shadows"),(0,p.cz)(l,"highlights")},P=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,A=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uShadows;
uniform float uHighlights;

${m.q9}
${m.ZZ}

void main() {
	vec4 sourceColor = texture(uSource, vUv);
	float alpha = sourceColor.a;

	if (alpha <= 0.0) {
		fragColor = vec4(0.0);
		return;
	}

	vec3 color = sourceColor.rgb / alpha;
	float stops = getShadowsHighlightsStops(color, uShadows, uHighlights);
	vec3 linear = srgbToLinear(color);
	vec3 adjusted = linear * exp2(stops);
	vec3 corrected = linearToSrgb(adjusted);

	fragColor = vec4(corrected * alpha, alpha);
}
`,r=`
${w.fH}
struct Params {
	shadows: f32,
	highlights: f32,
	padding0: f32,
	padding1: f32,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
${m.h3}
${m.eT}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let sourceColor = textureSampleLevel(source, sourceSampler, input.uv, 0.0);
	let alpha = sourceColor.a;
	if (alpha <= 0.0) {
		return vec4f(0.0);
	}
	let color = sourceColor.rgb / alpha;
	let stops = getShadowsHighlightsStops(color, params.shadows, params.highlights);
	let linear = srgbToLinear(color);
	let adjusted = linear * exp2(stops);
	let corrected = linearToSrgb(adjusted);
	return vec4f(corrected * alpha, alpha);
}
`,d=(e,t,l)=>{const n=e.createShader(t);if(!n)throw new Error("Failed to create shadows and highlights shader");if(e.shaderSource(n,l),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)){const v=e.getShaderInfoLog(n);throw e.deleteShader(n),new Error(`Shadows and highlights shader compile failed: ${v??"(no log)"}`)}return n},_=e=>{const t=d(e,e.VERTEX_SHADER,P),l=d(e,e.FRAGMENT_SHADER,A),n=e.createProgram();if(!n)throw new Error("Failed to create shadows and highlights shader program");if(e.attachShader(n,t),e.attachShader(n,l),e.linkProgram(n),e.deleteShader(t),e.deleteShader(l),!e.getProgramParameter(n,e.LINK_STATUS)){const v=e.getProgramInfoLog(n);throw e.deleteProgram(n),new Error(`Shadows and highlights shader link failed: ${v??"(no log)"}`)}return n},L=e=>{const t=e.createTexture();if(!t)throw new Error("Failed to create shadows and highlights texture");return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},h=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw g("shadows and highlights effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const l=_(t),n=t.createVertexArray();if(!n)throw new Error("Failed to create shadows and highlights vertex array");const v=t.createBuffer();if(!v)throw new Error("Failed to create shadows and highlights vertex buffer");t.bindVertexArray(n),t.bindBuffer(t.ARRAY_BUFFER,v),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t.STATIC_DRAW);const T=t.getAttribLocation(l,"aPos"),x=t.getAttribLocation(l,"aUv");return t.enableVertexAttribArray(T),t.vertexAttribPointer(T,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(x),t.vertexAttribPointer(x,2,t.FLOAT,!1,16,8),t.bindVertexArray(null),{gl:t,program:l,vao:n,vbo:v,textureSource:L(t),uniforms:{uSource:t.getUniformLocation(l,"uSource"),uShadows:t.getUniformLocation(l,"uShadows"),uHighlights:t.getUniformLocation(l,"uHighlights")}}},G=s({type:"remotion/shadows-highlights",label:"shadowsHighlights()",documentationLink:"https://www.remotion.dev/docs/effects/shadows-highlights",calculateKey:e=>{const{shadows:t,highlights:l}=c(e);return`shadows-highlights-${t}-${l}`},implementations:{webgpu:E.Internals.createEffectImplementation({setup:e=>(0,w.DS)(e,"shadows and highlights"),apply:({source:e,width:t,height:l,params:n,state:v,gpuDevice:T})=>{if(!T)throw new Error("A WebGPU device is required for the shadows and highlights effect");const x=c(n);(0,w.UI)({state:v,source:e,width:t,height:l,device:T,shader:r,uniformData:new Float32Array([x.shadows,x.highlights,0,0])})},cleanup:w.Gl}),webgl2:E.Internals.createEffectImplementation({setup:h,apply:({source:e,width:t,height:l,params:n,state:v,flipSourceY:T})=>{const{shadows:x,highlights:D}=c(n),{gl:i,program:O,textureSource:N,uniforms:U,vao:W}=v;i.viewport(0,0,t,l),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,N),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e),i.useProgram(O),U.uSource&&i.uniform1i(U.uSource,0),U.uShadows&&i.uniform1f(U.uShadows,x),U.uHighlights&&i.uniform1f(U.uHighlights,D),i.bindVertexArray(W),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:e,program:t,vao:l,vbo:n,textureSource:v})=>{e.deleteTexture(v),e.deleteBuffer(n),e.deleteProgram(t),e.deleteVertexArray(l)}})},schema:u,validateParams:y})}}]);
