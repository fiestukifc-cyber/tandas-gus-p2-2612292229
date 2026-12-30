"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[7463],{4075(L,_,h){h.d(_,{b3:()=>g,c1:()=>d,db:()=>b,fX:()=>E,gu:()=>w});var b=(u,p)=>{if(u===null||typeof u!="object")throw new TypeError(`${p} effect requires a parameters object, but got ${JSON.stringify(u)}`)},d=(u,p)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${p}" must be a finite number, but got ${JSON.stringify(u)}`)},g=(u,p)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${p}" must be a non-empty string, but got ${JSON.stringify(u)}`)},w=(u,p)=>{u!==void 0&&g(u,p)},E=(u,p)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${p}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(L,_,h){h.d(_,{DS:()=>E,Gl:()=>u,JR:()=>g,UI:()=>p,fH:()=>w});var b=new WeakMap,d=new WeakSet,g=({device:a,key:i,create:l})=>{if(d.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let m=b.get(a);if(!m){m=new Map,b.set(a,m);const P=m;a.lost.then(()=>{d.add(a),P.clear(),b.delete(a)})}if(m.has(i))return m.get(i);const y=l();return m.set(i,y),y},w=`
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
`,E=(a,i)=>{const l=a.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:l,label:i,resources:null}},u=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},p=({state:a,source:i,device:l,shader:m,uniformData:y},P=null)=>{const A=P?.sourceFilter??"linear",r=P?.auxiliaryTexture??null,f="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,T="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,U=Math.max(16,Math.ceil(y.byteLength/16)*16);if(a.resources&&(a.resources.device!==l||a.resources.shader!==m||a.resources.uniformBufferSize!==U||a.resources.sourceFilter!==A||(a.resources.auxiliary?.width??null)!==(r?.width??null)||(a.resources.auxiliary?.height??null)!==(r?.height??null)||(a.resources.auxiliary?.format??null)!==(r?.format??null))&&u(a),!a.resources){const t=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:l,format:t,alphaMode:"premultiplied"});const s=g({device:l,key:JSON.stringify(["single-pass",m,t,A,r?.format??null]),create:()=>{const x=l.createShaderModule({code:m,label:a.label}),S=l.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),D=l.createRenderPipeline({label:a.label,layout:l.createPipelineLayout({bindGroupLayouts:[S]}),vertex:{module:x,entryPoint:"vertex"},fragment:{module:x,entryPoint:"fragment",targets:[{format:t}]},primitive:{topology:"triangle-list"}}),o=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:A,minFilter:A});return{pipeline:D,sampler:o,bindGroupLayout:S}}}),n=l.createBuffer({size:U,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),v=r?{texture:l.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;a.resources={device:l,shader:m,uniformBufferSize:U,sourceFilter:A,auxiliary:v,pipeline:s.pipeline,uniforms:n,sampler:s.sampler,bindGroupLayout:s.bindGroupLayout,source:null}}const{resources:c}=a;if(c.source&&(c.source.width!==f||c.source.height!==T)&&(c.source.texture.destroy(),c.source=null),!c.source){const t=l.createTexture({size:[f,T],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),s=l.createBindGroup({layout:c.bindGroupLayout,entries:[...c.auxiliary?[{binding:3,resource:c.auxiliary.texture.createView()}]:[],{binding:0,resource:t.createView()},{binding:1,resource:c.sampler},{binding:2,resource:{buffer:c.uniforms}}]});c.source={texture:t,bindGroup:s,width:f,height:T}}r&&c.auxiliary&&c.auxiliary.uploadedData!==r.data&&(l.queue.writeTexture({texture:c.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),c.auxiliary.uploadedData=r.data),l.queue.copyExternalImageToTexture({source:i},{texture:c.source.texture,premultipliedAlpha:!0},[f,T]),l.queue.writeBuffer(c.uniforms,0,y);const G=l.createCommandEncoder(),e=G.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});e.setPipeline(c.pipeline),e.setBindGroup(0,c.source.bindGroup),e.draw(3),e.end(),l.queue.submit([G.finish()])}},22(L,_,h){h.d(_,{PN:()=>a,ZZ:()=>g,Zt:()=>u,cF:()=>w,eT:()=>p,h3:()=>E,kK:()=>d,q9:()=>b});var b=`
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
`,d=`
vec3 applyWhiteBalanceLinear(vec3 linear, float temperature, float tint) {
	vec3 temperatureOffset = vec3(0.3, 0.0, -0.3) * temperature;
	vec3 tintOffset = vec3(0.15, -0.3, 0.15) * tint;
	vec3 gains = exp2(temperatureOffset + tintOffset);
	float luminanceGain = dot(gains, vec3(0.2126, 0.7152, 0.0722));
	return linear * gains / luminanceGain;
}
`,g=`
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
`,w=`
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
`,u=`
fn applyWhiteBalanceLinear(linear: vec3f, temperature: f32, tint: f32) -> vec3f {
	let temperatureOffset = vec3f(0.3, 0.0, -0.3) * temperature;
	let tintOffset = vec3f(0.15, -0.3, 0.15) * tint;
	let gains = exp2(temperatureOffset + tintOffset);
	let luminanceGain = dot(gains, vec3f(0.2126, 0.7152, 0.0722));
	return linear * gains / luminanceGain;
}
`,p=`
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
`},8197(L,_,h){h.d(_,{$j:()=>g,FC:()=>i,HQ:()=>E,J:()=>p,Oj:()=>P,PQ:()=>d,XP:()=>m,Xb:()=>a,cz:()=>y,n7:()=>w,y0:()=>u,yk:()=>l,zp:()=>A});var b=h(4075),d=1,g=0,w=0,E={type:"number",min:0,max:1,step:.01,default:d,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:d,description:"Amount",hiddenFromList:!1},p={type:"number",min:-1,max:1,step:.01,default:g,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:w,description:"Degrees"},i=(r,f)=>{r!==void 0&&(0,b.c1)(r,f)},l=(r,f)=>{if(r<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(r)}`)},m=(r,f)=>{if(r<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(r)}`)},y=(r,f)=>{if(r<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(r)}`)},P=r=>Math.max(0,Math.min(255,r)),A=(r,f)=>{r.clearRect(0,0,1,1),r.fillStyle=f,r.fillRect(0,0,1,1);const{data:T}=r.getImageData(0,0,1,1);return[T[0],T[1],T[2],T[3]]}},7463(L,_,h){h.r(_),h.d(_,{whiteBalance:()=>G});var b=h(9728),d=h(22),g=h(8197),w=h(4075),E=h(3947),{createEffect:u,createWebGL2ContextError:p}=E.Internals,a=0,i=0,l={temperature:{type:"number",min:-1,max:1,step:.01,default:a,description:"Temperature",hiddenFromList:!1},tint:{type:"number",min:-1,max:1,step:.01,default:i,description:"Tint",hiddenFromList:!1}},m=e=>({temperature:e.temperature??a,tint:e.tint??i}),y=e=>{(0,w.db)(e,"White balance"),(0,g.FC)(e.temperature,"temperature"),(0,g.FC)(e.tint,"tint");const{temperature:t,tint:s}=m(e);(0,g.cz)(t,"temperature"),(0,g.cz)(s,"tint")},P=`#version 300 es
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
uniform float uTemperature;
uniform float uTint;

${d.q9}
${d.kK}

void main() {
	vec4 sourceColor = texture(uSource, vUv);
	float alpha = sourceColor.a;

	if (alpha <= 0.0) {
		fragColor = vec4(0.0);
		return;
	}

	vec3 unpremultiplied = sourceColor.rgb / alpha;
	vec3 linear = srgbToLinear(unpremultiplied);
	vec3 balanced = applyWhiteBalanceLinear(linear, uTemperature, uTint);
	vec3 corrected = linearToSrgb(balanced);

	fragColor = vec4(corrected * alpha, alpha);
}
`,r=`
${b.fH}
struct Params {
	temperature: f32,
	tint: f32,
	padding0: f32,
	padding1: f32,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
${d.h3}
${d.Zt}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let sourceColor = textureSampleLevel(source, sourceSampler, input.uv, 0.0);
	let alpha = sourceColor.a;
	if (alpha <= 0.0) {
		return vec4f(0.0);
	}
	let linear = srgbToLinear(sourceColor.rgb / alpha);
	let balanced = applyWhiteBalanceLinear(linear, params.temperature, params.tint);
	let corrected = linearToSrgb(balanced);
	return vec4f(corrected * alpha, alpha);
}
`,f=(e,t,s)=>{const n=e.createShader(t);if(!n)throw new Error("Failed to create white balance shader");if(e.shaderSource(n,s),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)){const v=e.getShaderInfoLog(n);throw e.deleteShader(n),new Error(`White balance shader compile failed: ${v??"(no log)"}`)}return n},T=e=>{const t=f(e,e.VERTEX_SHADER,P),s=f(e,e.FRAGMENT_SHADER,A),n=e.createProgram();if(!n)throw new Error("Failed to create white balance shader program");if(e.attachShader(n,t),e.attachShader(n,s),e.linkProgram(n),e.deleteShader(t),e.deleteShader(s),!e.getProgramParameter(n,e.LINK_STATUS)){const v=e.getProgramInfoLog(n);throw e.deleteProgram(n),new Error(`White balance shader link failed: ${v??"(no log)"}`)}return n},U=e=>{const t=e.createTexture();if(!t)throw new Error("Failed to create white balance texture");return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},c=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw p("white balance effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const s=T(t),n=t.createVertexArray();if(!n)throw new Error("Failed to create white balance vertex array");const v=t.createBuffer();if(!v)throw new Error("Failed to create white balance vertex buffer");t.bindVertexArray(n),t.bindBuffer(t.ARRAY_BUFFER,v),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t.STATIC_DRAW);const x=t.getAttribLocation(s,"aPos"),S=t.getAttribLocation(s,"aUv");return t.enableVertexAttribArray(x),t.vertexAttribPointer(x,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(S),t.vertexAttribPointer(S,2,t.FLOAT,!1,16,8),t.bindVertexArray(null),{gl:t,program:s,vao:n,vbo:v,textureSource:U(t),uniforms:{uSource:t.getUniformLocation(s,"uSource"),uTemperature:t.getUniformLocation(s,"uTemperature"),uTint:t.getUniformLocation(s,"uTint")}}},G=u({type:"remotion/white-balance",label:"whiteBalance()",documentationLink:"https://www.remotion.dev/docs/effects/white-balance",calculateKey:e=>{const{temperature:t,tint:s}=m(e);return`white-balance-${t}-${s}`},implementations:{webgpu:E.Internals.createEffectImplementation({setup:e=>(0,b.DS)(e,"white balance"),apply:({source:e,width:t,height:s,params:n,state:v,gpuDevice:x})=>{if(!x)throw new Error("A WebGPU device is required for the white balance effect");const S=m(n);(0,b.UI)({state:v,source:e,width:t,height:s,device:x,shader:r,uniformData:new Float32Array([S.temperature,S.tint,0,0])})},cleanup:b.Gl}),webgl2:E.Internals.createEffectImplementation({setup:c,apply:({source:e,width:t,height:s,params:n,state:v,flipSourceY:x})=>{const{temperature:S,tint:D}=m(n),{gl:o,program:O,textureSource:W,uniforms:R,vao:N}=v;o.viewport(0,0,t,s),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,W),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,x),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,e),o.useProgram(O),R.uSource&&o.uniform1i(R.uSource,0),R.uTemperature&&o.uniform1f(R.uTemperature,S),R.uTint&&o.uniform1f(R.uTint,D),o.bindVertexArray(N),o.drawArrays(o.TRIANGLE_STRIP,0,4),o.bindVertexArray(null),o.bindTexture(o.TEXTURE_2D,null),o.useProgram(null)},cleanup:({gl:e,program:t,vao:s,vbo:n,textureSource:v})=>{e.deleteTexture(v),e.deleteBuffer(n),e.deleteProgram(t),e.deleteVertexArray(s)}})},schema:l,validateParams:y})}}]);
