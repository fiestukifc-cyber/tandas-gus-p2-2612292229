"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[338],{338(L,S,m){m.r(S),m.d(S,{exposure:()=>R});var g=m(9728),v=m(22),E=m(8197),T=m(4075),b=m(3947),{createEffect:u,createWebGL2ContextError:f}=b.Internals,o=0,a=-5,i=5,h={stops:{type:"number",min:a,max:i,step:.1,default:o,description:"Stops",hiddenFromList:!1}},x=e=>({stops:e.stops??o}),P=e=>{(0,T.db)(e,"Exposure"),(0,E.FC)(e.stops,"stops");const{stops:r}=x(e);if(r<a)throw new TypeError(`"stops" must be >= ${a}, but got ${JSON.stringify(r)}`);if(r>i)throw new TypeError(`"stops" must be <= ${i}, but got ${JSON.stringify(r)}`)},y=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,t=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uStops;

${v.q9}

void main() {
	vec4 sourceColor = texture(uSource, vUv);
	float alpha = sourceColor.a;

	if (alpha <= 0.0) {
		fragColor = vec4(0.0);
		return;
	}

	vec3 unpremultiplied = sourceColor.rgb / alpha;
	vec3 linear = srgbToLinear(unpremultiplied);
	vec3 exposed = linear * exp2(uStops);
	vec3 corrected = linearToSrgb(exposed);

	fragColor = vec4(corrected * alpha, alpha);
}
`,c=`
${g.fH}
struct Params {
	stops: f32,
	padding0: f32,
	padding1: f32,
	padding2: f32,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
${v.h3}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let sourceColor = textureSampleLevel(source, sourceSampler, input.uv, 0.0);
	let alpha = sourceColor.a;
	if (alpha <= 0.0) {
		return vec4f(0.0);
	}
	let linear = srgbToLinear(sourceColor.rgb / alpha);
	let exposed = linear * exp2(params.stops);
	let corrected = linearToSrgb(exposed);
	return vec4f(corrected * alpha, alpha);
}
`,_=(e,r,p)=>{const s=e.createShader(r);if(!s)throw new Error("Failed to create exposure shader");if(e.shaderSource(s,p),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS)){const d=e.getShaderInfoLog(s);throw e.deleteShader(s),new Error(`Exposure shader compile failed: ${d??"(no log)"}`)}return s},U=e=>{const r=_(e,e.VERTEX_SHADER,y),p=_(e,e.FRAGMENT_SHADER,t),s=e.createProgram();if(!s)throw new Error("Failed to create exposure shader program");if(e.attachShader(s,r),e.attachShader(s,p),e.linkProgram(s),e.deleteShader(r),e.deleteShader(p),!e.getProgramParameter(s,e.LINK_STATUS)){const d=e.getProgramInfoLog(s);throw e.deleteProgram(s),new Error(`Exposure shader link failed: ${d??"(no log)"}`)}return s},l=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create exposure texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},G=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw f("exposure effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const p=U(r),s=r.createVertexArray();if(!s)throw new Error("Failed to create exposure vertex array");const d=r.createBuffer();if(!d)throw new Error("Failed to create exposure vertex buffer");r.bindVertexArray(s),r.bindBuffer(r.ARRAY_BUFFER,d),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),r.STATIC_DRAW);const w=r.getAttribLocation(p,"aPos"),A=r.getAttribLocation(p,"aUv");return r.enableVertexAttribArray(w),r.vertexAttribPointer(w,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(A),r.vertexAttribPointer(A,2,r.FLOAT,!1,16,8),r.bindVertexArray(null),{gl:r,program:p,vao:s,vbo:d,textureSource:l(r),uniforms:{uSource:r.getUniformLocation(p,"uSource"),uStops:r.getUniformLocation(p,"uStops")}}},R=u({type:"remotion/exposure",label:"exposure()",documentationLink:"https://www.remotion.dev/docs/effects/exposure",calculateKey:e=>{const{stops:r}=x(e);return`exposure-${r}`},implementations:{webgpu:b.Internals.createEffectImplementation({setup:e=>(0,g.DS)(e,"exposure"),apply:({source:e,width:r,height:p,params:s,state:d,gpuDevice:w})=>{if(!w)throw new Error("A WebGPU device is required for the exposure effect");const A=x(s);(0,g.UI)({state:d,source:e,width:r,height:p,device:w,shader:c,uniformData:new Float32Array([A.stops,0,0,0])})},cleanup:g.Gl}),webgl2:b.Internals.createEffectImplementation({setup:G,apply:({source:e,width:r,height:p,params:s,state:d,flipSourceY:w})=>{const{stops:A}=x(s),{gl:n,program:D,textureSource:N,uniforms:O,vao:W}=d;n.viewport(0,0,r,p),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,N),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),n.useProgram(D),O.uSource&&n.uniform1i(O.uSource,0),O.uStops&&n.uniform1f(O.uStops,A),n.bindVertexArray(W),n.drawArrays(n.TRIANGLE_STRIP,0,4),n.bindVertexArray(null),n.bindTexture(n.TEXTURE_2D,null),n.useProgram(null)},cleanup:({gl:e,program:r,vao:p,vbo:s,textureSource:d})=>{e.deleteTexture(d),e.deleteBuffer(s),e.deleteProgram(r),e.deleteVertexArray(p)}})},schema:h,validateParams:P})},4075(L,S,m){m.d(S,{b3:()=>E,c1:()=>v,db:()=>g,fX:()=>b,gu:()=>T});var g=(u,f)=>{if(u===null||typeof u!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(u)}`)},v=(u,f)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(u)}`)},E=(u,f)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(u)}`)},T=(u,f)=>{u!==void 0&&E(u,f)},b=(u,f)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(L,S,m){m.d(S,{DS:()=>b,Gl:()=>u,JR:()=>E,UI:()=>f,fH:()=>T});var g=new WeakMap,v=new WeakSet,E=({device:o,key:a,create:i})=>{if(v.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let h=g.get(o);if(!h){h=new Map,g.set(o,h);const P=h;o.lost.then(()=>{v.add(o),P.clear(),g.delete(o)})}if(h.has(a))return h.get(a);const x=i();return h.set(a,x),x},T=`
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
`,b=(o,a)=>{const i=o.getContext("webgpu");if(!i)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:i,label:a,resources:null}},u=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},f=({state:o,source:a,device:i,shader:h,uniformData:x},P=null)=>{const y=P?.sourceFilter??"linear",t=P?.auxiliaryTexture??null,c="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,_="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value,U=Math.max(16,Math.ceil(x.byteLength/16)*16);if(o.resources&&(o.resources.device!==i||o.resources.shader!==h||o.resources.uniformBufferSize!==U||o.resources.sourceFilter!==y||(o.resources.auxiliary?.width??null)!==(t?.width??null)||(o.resources.auxiliary?.height??null)!==(t?.height??null)||(o.resources.auxiliary?.format??null)!==(t?.format??null))&&u(o),!o.resources){const e=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:i,format:e,alphaMode:"premultiplied"});const r=E({device:i,key:JSON.stringify(["single-pass",h,e,y,t?.format??null]),create:()=>{const d=i.createShaderModule({code:h,label:o.label}),w=i.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),A=i.createRenderPipeline({label:o.label,layout:i.createPipelineLayout({bindGroupLayouts:[w]}),vertex:{module:d,entryPoint:"vertex"},fragment:{module:d,entryPoint:"fragment",targets:[{format:e}]},primitive:{topology:"triangle-list"}}),n=i.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:A,sampler:n,bindGroupLayout:w}}}),p=i.createBuffer({size:U,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),s=t?{texture:i.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;o.resources={device:i,shader:h,uniformBufferSize:U,sourceFilter:y,auxiliary:s,pipeline:r.pipeline,uniforms:p,sampler:r.sampler,bindGroupLayout:r.bindGroupLayout,source:null}}const{resources:l}=o;if(l.source&&(l.source.width!==c||l.source.height!==_)&&(l.source.texture.destroy(),l.source=null),!l.source){const e=i.createTexture({size:[c,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),r=i.createBindGroup({layout:l.bindGroupLayout,entries:[...l.auxiliary?[{binding:3,resource:l.auxiliary.texture.createView()}]:[],{binding:0,resource:e.createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:l.uniforms}}]});l.source={texture:e,bindGroup:r,width:c,height:_}}t&&l.auxiliary&&l.auxiliary.uploadedData!==t.data&&(i.queue.writeTexture({texture:l.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),l.auxiliary.uploadedData=t.data),i.queue.copyExternalImageToTexture({source:a},{texture:l.source.texture,premultipliedAlpha:!0},[c,_]),i.queue.writeBuffer(l.uniforms,0,x);const G=i.createCommandEncoder(),R=G.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});R.setPipeline(l.pipeline),R.setBindGroup(0,l.source.bindGroup),R.draw(3),R.end(),i.queue.submit([G.finish()])}},22(L,S,m){m.d(S,{PN:()=>o,ZZ:()=>E,Zt:()=>u,cF:()=>T,eT:()=>f,h3:()=>b,kK:()=>v,q9:()=>g});var g=`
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
`,v=`
vec3 applyWhiteBalanceLinear(vec3 linear, float temperature, float tint) {
	vec3 temperatureOffset = vec3(0.3, 0.0, -0.3) * temperature;
	vec3 tintOffset = vec3(0.15, -0.3, 0.15) * tint;
	vec3 gains = exp2(temperatureOffset + tintOffset);
	float luminanceGain = dot(gains, vec3(0.2126, 0.7152, 0.0722));
	return linear * gains / luminanceGain;
}
`,E=`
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
`,T=`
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
`,b=`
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
`,u=`
fn applyWhiteBalanceLinear(linear: vec3f, temperature: f32, tint: f32) -> vec3f {
	let temperatureOffset = vec3f(0.3, 0.0, -0.3) * temperature;
	let tintOffset = vec3f(0.15, -0.3, 0.15) * tint;
	let gains = exp2(temperatureOffset + tintOffset);
	let luminanceGain = dot(gains, vec3f(0.2126, 0.7152, 0.0722));
	return linear * gains / luminanceGain;
}
`,f=`
fn getShadowsHighlightsStops(color: vec3f, shadows: f32, highlights: f32) -> f32 {
	let luminance = dot(color, vec3f(0.2126, 0.7152, 0.0722));
	let shadowWeight = 1.0 - smoothstep(0.0, 0.6, luminance);
	let highlightWeight = smoothstep(0.4, 1.0, luminance);
	return shadows * shadowWeight * shadowWeight + highlights * highlightWeight * highlightWeight;
}
`,o=`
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
`},8197(L,S,m){m.d(S,{$j:()=>E,FC:()=>a,HQ:()=>b,J:()=>f,Oj:()=>P,PQ:()=>v,XP:()=>h,Xb:()=>o,cz:()=>x,n7:()=>T,y0:()=>u,yk:()=>i,zp:()=>y});var g=m(4075),v=1,E=0,T=0,b={type:"number",min:0,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:v,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:T,description:"Degrees"},a=(t,c)=>{t!==void 0&&(0,g.c1)(t,c)},i=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},h=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`)},x=(t,c)=>{if(t<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},P=t=>Math.max(0,Math.min(255,t)),y=(t,c)=>{t.clearRect(0,0,1,1),t.fillStyle=c,t.fillRect(0,0,1,1);const{data:_}=t.getImageData(0,0,1,1);return[_[0],_[1],_[2],_[3]]}}}]);
