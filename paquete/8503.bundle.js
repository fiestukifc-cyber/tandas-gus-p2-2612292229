"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8503],{8503(D,x,v){v.r(x),v.d(x,{colorCorrection:()=>H});var E=v(9728),m=v(22),i=v(8197),y=v(4075),_=v(3947),{createEffect:u,createWebGL2ContextError:d}=_.Internals,o=0,n=1,s=.5,b=0,L=0,U=0,P=0,r=0,g=0,w=1,F=0,f=-5,W=5,S=e=>({type:"number",min:-1,max:1,step:.01,default:0,description:e,hiddenFromList:!1}),C={exposure:{type:"number",min:f,max:W,step:.1,default:o,description:"Exposure",hiddenFromList:!1},contrast:{type:"number",min:0,max:3,step:.01,default:n,description:"Contrast",hiddenFromList:!1},pivot:{type:"number",min:0,max:1,step:.01,default:s,description:"Contrast pivot",hiddenFromList:!1},shadows:S("Shadows"),highlights:S("Highlights"),whites:S("Whites"),blacks:S("Blacks"),temperature:S("Temperature"),tint:S("Tint"),saturation:{type:"number",min:0,max:3,step:.01,default:w,description:"Saturation",hiddenFromList:!1},vibrance:S("Vibrance")},A=e=>({exposure:e.exposure??o,contrast:e.contrast??n,pivot:e.pivot??s,shadows:e.shadows??b,highlights:e.highlights??L,whites:e.whites??U,blacks:e.blacks??P,temperature:e.temperature??r,tint:e.tint??g,saturation:e.saturation??w,vibrance:e.vibrance??F}),I=e=>{(0,y.db)(e,"Color correction"),(0,i.FC)(e.exposure,"exposure"),(0,i.FC)(e.contrast,"contrast"),(0,i.FC)(e.pivot,"pivot"),(0,i.FC)(e.shadows,"shadows"),(0,i.FC)(e.highlights,"highlights"),(0,i.FC)(e.whites,"whites"),(0,i.FC)(e.blacks,"blacks"),(0,i.FC)(e.temperature,"temperature"),(0,i.FC)(e.tint,"tint"),(0,i.FC)(e.saturation,"saturation"),(0,i.FC)(e.vibrance,"vibrance");const t=A(e);if(t.exposure<f)throw new TypeError(`"exposure" must be >= ${f}, but got ${JSON.stringify(t.exposure)}`);if(t.exposure>W)throw new TypeError(`"exposure" must be <= ${W}, but got ${JSON.stringify(t.exposure)}`);(0,i.XP)(t.contrast,"contrast"),(0,i.yk)(t.pivot,"pivot"),(0,i.cz)(t.shadows,"shadows"),(0,i.cz)(t.highlights,"highlights"),(0,i.cz)(t.whites,"whites"),(0,i.cz)(t.blacks,"blacks"),(0,i.cz)(t.temperature,"temperature"),(0,i.cz)(t.tint,"tint"),(0,i.XP)(t.saturation,"saturation"),(0,i.cz)(t.vibrance,"vibrance")},k=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,G=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uExposure;
uniform float uContrast;
uniform float uPivot;
uniform float uShadows;
uniform float uHighlights;
uniform float uWhites;
uniform float uBlacks;
uniform float uTemperature;
uniform float uTint;
uniform float uSaturation;
uniform float uVibrance;

${m.q9}
${m.kK}
${m.ZZ}
${m.cF}

vec3 applyEndpointTones(vec3 color, float blacks, float whites) {
	float luminance = dot(color, vec3(0.2126, 0.7152, 0.0722));
	float blackWeight = 1.0 - smoothstep(0.0, 0.35, luminance);
	float whiteWeight = smoothstep(0.65, 1.0, luminance);
	blackWeight *= blackWeight;
	whiteWeight *= whiteWeight;

	// Moving tones toward their named endpoint uses the full adjustment.
	// Moving them away is damped to avoid flattening the image too aggressively.
	if (blacks >= 0.0) {
		color += (vec3(1.0) - color) * blacks * blackWeight * 0.2;
	} else {
		color *= 1.0 + blacks * blackWeight;
	}

	if (whites >= 0.0) {
		color += (vec3(1.0) - color) * whites * whiteWeight;
	} else {
		color *= 1.0 + whites * whiteWeight * 0.2;
	}

	return clamp(color, 0.0, 1.0);
}

void main() {
	vec4 sourceColor = texture(uSource, vUv);
	float alpha = sourceColor.a;

	if (alpha <= 0.0) {
		fragColor = vec4(0.0);
		return;
	}

	if (
		uExposure == 0.0 &&
		uContrast == 1.0 &&
		uPivot == 0.5 &&
		uShadows == 0.0 &&
		uHighlights == 0.0 &&
		uWhites == 0.0 &&
		uBlacks == 0.0 &&
		uTemperature == 0.0 &&
		uTint == 0.0 &&
		uSaturation == 1.0 &&
		uVibrance == 0.0
	) {
		fragColor = sourceColor;
		return;
	}

	vec3 color = sourceColor.rgb / alpha;
	vec3 linear = srgbToLinear(color) * exp2(uExposure);
	linear = applyWhiteBalanceLinear(linear, uTemperature, uTint);
	color = linearToSrgb(linear);

	float tonalStops = getShadowsHighlightsStops(
		color,
		uShadows,
		uHighlights
	);
	linear = srgbToLinear(color) * exp2(tonalStops);
	color = linearToSrgb(linear);
	color = applyEndpointTones(color, uBlacks, uWhites);
	color = clamp((color - vec3(uPivot)) * uContrast + vec3(uPivot), 0.0, 1.0);

	float luminance = dot(color, vec3(0.213, 0.715, 0.072));
	color = clamp(
		vec3(luminance) + (color - vec3(luminance)) * uSaturation,
		0.0,
		1.0
	);
	color = applyVibrance(color, uVibrance);

	fragColor = vec4(color * alpha, alpha);
}
`,O=`
${E.fH}
struct Params {
	exposure: f32,
	contrast: f32,
	pivot: f32,
	shadows: f32,
	highlights: f32,
	whites: f32,
	blacks: f32,
	temperature: f32,
	tint: f32,
	saturation: f32,
	vibrance: f32,
	padding0: f32,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
${m.h3}
${m.Zt}
${m.eT}
${m.PN}

fn applyEndpointTones(inputColor: vec3f, blacks: f32, whites: f32) -> vec3f {
	var color = inputColor;
	let luminance = dot(color, vec3f(0.2126, 0.7152, 0.0722));
	var blackWeight = 1.0 - smoothstep(0.0, 0.35, luminance);
	var whiteWeight = smoothstep(0.65, 1.0, luminance);
	blackWeight *= blackWeight;
	whiteWeight *= whiteWeight;
	if (blacks >= 0.0) {
		color += (vec3f(1.0) - color) * blacks * blackWeight * 0.2;
	} else {
		color *= 1.0 + blacks * blackWeight;
	}
	if (whites >= 0.0) {
		color += (vec3f(1.0) - color) * whites * whiteWeight;
	} else {
		color *= 1.0 + whites * whiteWeight * 0.2;
	}
	return clamp(color, vec3f(0.0), vec3f(1.0));
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let sourceColor = textureSampleLevel(source, sourceSampler, input.uv, 0.0);
	let alpha = sourceColor.a;
	if (alpha <= 0.0) {
		return vec4f(0.0);
	}
	if (
		params.exposure == 0.0 && params.contrast == 1.0 && params.pivot == 0.5 &&
		params.shadows == 0.0 && params.highlights == 0.0 && params.whites == 0.0 &&
		params.blacks == 0.0 && params.temperature == 0.0 && params.tint == 0.0 &&
		params.saturation == 1.0 && params.vibrance == 0.0
	) {
		return sourceColor;
	}
	var color = sourceColor.rgb / alpha;
	var linear = srgbToLinear(color) * exp2(params.exposure);
	linear = applyWhiteBalanceLinear(linear, params.temperature, params.tint);
	color = linearToSrgb(linear);
	let tonalStops = getShadowsHighlightsStops(color, params.shadows, params.highlights);
	linear = srgbToLinear(color) * exp2(tonalStops);
	color = linearToSrgb(linear);
	color = applyEndpointTones(color, params.blacks, params.whites);
	color = clamp((color - vec3f(params.pivot)) * params.contrast + vec3f(params.pivot), vec3f(0.0), vec3f(1.0));
	let luminance = dot(color, vec3f(0.213, 0.715, 0.072));
	color = clamp(vec3f(luminance) + (color - vec3f(luminance)) * params.saturation, vec3f(0.0), vec3f(1.0));
	color = applyVibrance(color, params.vibrance);
	return vec4f(color * alpha, alpha);
}
`,N=(e,t,l)=>{const c=e.createShader(t);if(!c)throw new Error("Failed to create color correction shader");if(e.shaderSource(c,l),e.compileShader(c),!e.getShaderParameter(c,e.COMPILE_STATUS)){const T=e.getShaderInfoLog(c);throw e.deleteShader(c),new Error(`Color correction shader compile failed: ${T??"(no log)"}`)}return c},B=e=>{const t=N(e,e.VERTEX_SHADER,k),l=N(e,e.FRAGMENT_SHADER,G),c=e.createProgram();if(!c)throw new Error("Failed to create color correction shader program");if(e.attachShader(c,t),e.attachShader(c,l),e.linkProgram(c),e.deleteShader(t),e.deleteShader(l),!e.getProgramParameter(c,e.LINK_STATUS)){const T=e.getProgramInfoLog(c);throw e.deleteProgram(c),new Error(`Color correction shader link failed: ${T??"(no log)"}`)}return c},M=e=>{const t=e.createTexture();if(!t)throw new Error("Failed to create color correction texture");return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},$=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw d("color correction effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const l=B(t),c=t.createVertexArray();if(!c)throw new Error("Failed to create color correction vertex array");const T=t.createBuffer();if(!T)throw new Error("Failed to create color correction vertex buffer");t.bindVertexArray(c),t.bindBuffer(t.ARRAY_BUFFER,T),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t.STATIC_DRAW);const R=t.getAttribLocation(l,"aPos"),h=t.getAttribLocation(l,"aUv");return t.enableVertexAttribArray(R),t.vertexAttribPointer(R,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(h),t.vertexAttribPointer(h,2,t.FLOAT,!1,16,8),t.bindVertexArray(null),{gl:t,program:l,vao:c,vbo:T,textureSource:M(t),uniforms:{uSource:t.getUniformLocation(l,"uSource"),uExposure:t.getUniformLocation(l,"uExposure"),uContrast:t.getUniformLocation(l,"uContrast"),uPivot:t.getUniformLocation(l,"uPivot"),uShadows:t.getUniformLocation(l,"uShadows"),uHighlights:t.getUniformLocation(l,"uHighlights"),uWhites:t.getUniformLocation(l,"uWhites"),uBlacks:t.getUniformLocation(l,"uBlacks"),uTemperature:t.getUniformLocation(l,"uTemperature"),uTint:t.getUniformLocation(l,"uTint"),uSaturation:t.getUniformLocation(l,"uSaturation"),uVibrance:t.getUniformLocation(l,"uVibrance")}}},H=u({type:"remotion/color-correction",label:"colorCorrection()",documentationLink:"https://www.remotion.dev/docs/effects/color-correction",calculateKey:e=>{const t=A(e);return`color-correction-${t.exposure}-${t.contrast}-${t.pivot}-${t.shadows}-${t.highlights}-${t.whites}-${t.blacks}-${t.temperature}-${t.tint}-${t.saturation}-${t.vibrance}`},implementations:{webgpu:_.Internals.createEffectImplementation({setup:e=>(0,E.DS)(e,"color correction"),apply:({source:e,width:t,height:l,params:c,state:T,gpuDevice:R})=>{if(!R)throw new Error("A WebGPU device is required for the color correction effect");const h=A(c);(0,E.UI)({state:T,source:e,width:t,height:l,device:R,shader:O,uniformData:new Float32Array([h.exposure,h.contrast,h.pivot,h.shadows,h.highlights,h.whites,h.blacks,h.temperature,h.tint,h.saturation,h.vibrance,0])})},cleanup:E.Gl}),webgl2:_.Internals.createEffectImplementation({setup:$,apply:({source:e,width:t,height:l,params:c,state:T,flipSourceY:R})=>{const h=A(c),{gl:a,program:V,textureSource:X,uniforms:p,vao:z}=T;a.viewport(0,0,t,l),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,X),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,R),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,e),a.useProgram(V),p.uSource&&a.uniform1i(p.uSource,0),p.uExposure&&a.uniform1f(p.uExposure,h.exposure),p.uContrast&&a.uniform1f(p.uContrast,h.contrast),p.uPivot&&a.uniform1f(p.uPivot,h.pivot),p.uShadows&&a.uniform1f(p.uShadows,h.shadows),p.uHighlights&&a.uniform1f(p.uHighlights,h.highlights),p.uWhites&&a.uniform1f(p.uWhites,h.whites),p.uBlacks&&a.uniform1f(p.uBlacks,h.blacks),p.uTemperature&&a.uniform1f(p.uTemperature,h.temperature),p.uTint&&a.uniform1f(p.uTint,h.tint),p.uSaturation&&a.uniform1f(p.uSaturation,h.saturation),p.uVibrance&&a.uniform1f(p.uVibrance,h.vibrance),a.bindVertexArray(z),a.drawArrays(a.TRIANGLE_STRIP,0,4),a.bindVertexArray(null),a.bindTexture(a.TEXTURE_2D,null),a.useProgram(null)},cleanup:({gl:e,program:t,vao:l,vbo:c,textureSource:T})=>{e.deleteTexture(T),e.deleteBuffer(c),e.deleteProgram(t),e.deleteVertexArray(l)}})},schema:C,validateParams:I})},4075(D,x,v){v.d(x,{b3:()=>i,c1:()=>m,db:()=>E,fX:()=>_,gu:()=>y});var E=(u,d)=>{if(u===null||typeof u!="object")throw new TypeError(`${d} effect requires a parameters object, but got ${JSON.stringify(u)}`)},m=(u,d)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${d}" must be a finite number, but got ${JSON.stringify(u)}`)},i=(u,d)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${d}" must be a non-empty string, but got ${JSON.stringify(u)}`)},y=(u,d)=>{u!==void 0&&i(u,d)},_=(u,d)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${d}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(D,x,v){v.d(x,{DS:()=>_,Gl:()=>u,JR:()=>i,UI:()=>d,fH:()=>y});var E=new WeakMap,m=new WeakSet,i=({device:o,key:n,create:s})=>{if(m.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let b=E.get(o);if(!b){b=new Map,E.set(o,b);const U=b;o.lost.then(()=>{m.add(o),U.clear(),E.delete(o)})}if(b.has(n))return b.get(n);const L=s();return b.set(n,L),L},y=`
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
`,_=(o,n)=>{const s=o.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:s,label:n,resources:null}},u=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},d=({state:o,source:n,device:s,shader:b,uniformData:L},U=null)=>{const P=U?.sourceFilter??"linear",r=U?.auxiliaryTexture??null,g="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,w="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,F=Math.max(16,Math.ceil(L.byteLength/16)*16);if(o.resources&&(o.resources.device!==s||o.resources.shader!==b||o.resources.uniformBufferSize!==F||o.resources.sourceFilter!==P||(o.resources.auxiliary?.width??null)!==(r?.width??null)||(o.resources.auxiliary?.height??null)!==(r?.height??null)||(o.resources.auxiliary?.format??null)!==(r?.format??null))&&u(o),!o.resources){const C=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:s,format:C,alphaMode:"premultiplied"});const A=i({device:s,key:JSON.stringify(["single-pass",b,C,P,r?.format??null]),create:()=>{const G=s.createShaderModule({code:b,label:o.label}),O=s.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),N=s.createRenderPipeline({label:o.label,layout:s.createPipelineLayout({bindGroupLayouts:[O]}),vertex:{module:G,entryPoint:"vertex"},fragment:{module:G,entryPoint:"fragment",targets:[{format:C}]},primitive:{topology:"triangle-list"}}),B=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:P,minFilter:P});return{pipeline:N,sampler:B,bindGroupLayout:O}}}),I=s.createBuffer({size:F,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),k=r?{texture:s.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;o.resources={device:s,shader:b,uniformBufferSize:F,sourceFilter:P,auxiliary:k,pipeline:A.pipeline,uniforms:I,sampler:A.sampler,bindGroupLayout:A.bindGroupLayout,source:null}}const{resources:f}=o;if(f.source&&(f.source.width!==g||f.source.height!==w)&&(f.source.texture.destroy(),f.source=null),!f.source){const C=s.createTexture({size:[g,w],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),A=s.createBindGroup({layout:f.bindGroupLayout,entries:[...f.auxiliary?[{binding:3,resource:f.auxiliary.texture.createView()}]:[],{binding:0,resource:C.createView()},{binding:1,resource:f.sampler},{binding:2,resource:{buffer:f.uniforms}}]});f.source={texture:C,bindGroup:A,width:g,height:w}}r&&f.auxiliary&&f.auxiliary.uploadedData!==r.data&&(s.queue.writeTexture({texture:f.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),f.auxiliary.uploadedData=r.data),s.queue.copyExternalImageToTexture({source:n},{texture:f.source.texture,premultipliedAlpha:!0},[g,w]),s.queue.writeBuffer(f.uniforms,0,L);const W=s.createCommandEncoder(),S=W.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});S.setPipeline(f.pipeline),S.setBindGroup(0,f.source.bindGroup),S.draw(3),S.end(),s.queue.submit([W.finish()])}},22(D,x,v){v.d(x,{PN:()=>o,ZZ:()=>i,Zt:()=>u,cF:()=>y,eT:()=>d,h3:()=>_,kK:()=>m,q9:()=>E});var E=`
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
`,i=`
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
`,y=`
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
`,_=`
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
`,d=`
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
`},8197(D,x,v){v.d(x,{$j:()=>i,FC:()=>n,HQ:()=>_,J:()=>d,Oj:()=>U,PQ:()=>m,XP:()=>b,Xb:()=>o,cz:()=>L,n7:()=>y,y0:()=>u,yk:()=>s,zp:()=>P});var E=v(4075),m=1,i=0,y=0,_={type:"number",min:0,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:m,description:"Amount",hiddenFromList:!1},d={type:"number",min:-1,max:1,step:.01,default:i,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:y,description:"Degrees"},n=(r,g)=>{r!==void 0&&(0,E.c1)(r,g)},s=(r,g)=>{if(r<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(r)}`)},b=(r,g)=>{if(r<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(r)}`)},L=(r,g)=>{if(r<-1)throw new TypeError(`"${g}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(r)}`)},U=r=>Math.max(0,Math.min(255,r)),P=(r,g)=>{r.clearRect(0,0,1,1),r.fillStyle=g,r.fillRect(0,0,1,1);const{data:w}=r.getImageData(0,0,1,1);return[w[0],w[1],w[2],w[3]]}}}]);
