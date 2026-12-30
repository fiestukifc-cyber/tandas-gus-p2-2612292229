"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[1023],{4075(U,T,p){p.d(T,{b3:()=>b,c1:()=>v,db:()=>g,fX:()=>E,gu:()=>x});var g=(s,f)=>{if(s===null||typeof s!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(s)}`)},v=(s,f)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(s)}`)},b=(s,f)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(s)}`)},x=(s,f)=>{s!==void 0&&b(s,f)},E=(s,f)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(U,T,p){p.d(T,{DS:()=>E,Gl:()=>s,JR:()=>b,UI:()=>f,fH:()=>x});var g=new WeakMap,v=new WeakSet,b=({device:a,key:i,create:n})=>{if(v.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let h=g.get(a);if(!h){h=new Map,g.set(a,h);const P=h;a.lost.then(()=>{v.add(a),P.clear(),g.delete(a)})}if(h.has(i))return h.get(i);const S=n();return h.set(i,S),S},x=`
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
`,E=(a,i)=>{const n=a.getContext("webgpu");if(!n)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:n,label:i,resources:null}},s=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},f=({state:a,source:i,device:n,shader:h,uniformData:S},P=null)=>{const w=P?.sourceFilter??"linear",t=P?.auxiliaryTexture??null,m="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,_="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,R=Math.max(16,Math.ceil(S.byteLength/16)*16);if(a.resources&&(a.resources.device!==n||a.resources.shader!==h||a.resources.uniformBufferSize!==R||a.resources.sourceFilter!==w||(a.resources.auxiliary?.width??null)!==(t?.width??null)||(a.resources.auxiliary?.height??null)!==(t?.height??null)||(a.resources.auxiliary?.format??null)!==(t?.format??null))&&s(a),!a.resources){const l=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:n,format:l,alphaMode:"premultiplied"});const o=b({device:n,key:JSON.stringify(["single-pass",h,l,w,t?.format??null]),create:()=>{const A=n.createShaderModule({code:h,label:a.label}),u=n.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),G=n.createRenderPipeline({label:a.label,layout:n.createPipelineLayout({bindGroupLayouts:[u]}),vertex:{module:A,entryPoint:"vertex"},fragment:{module:A,entryPoint:"fragment",targets:[{format:l}]},primitive:{topology:"triangle-list"}}),D=n.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:w,minFilter:w});return{pipeline:G,sampler:D,bindGroupLayout:u}}}),d=n.createBuffer({size:R,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),y=t?{texture:n.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;a.resources={device:n,shader:h,uniformBufferSize:R,sourceFilter:w,auxiliary:y,pipeline:o.pipeline,uniforms:d,sampler:o.sampler,bindGroupLayout:o.bindGroupLayout,source:null}}const{resources:c}=a;if(c.source&&(c.source.width!==m||c.source.height!==_)&&(c.source.texture.destroy(),c.source=null),!c.source){const l=n.createTexture({size:[m,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),o=n.createBindGroup({layout:c.bindGroupLayout,entries:[...c.auxiliary?[{binding:3,resource:c.auxiliary.texture.createView()}]:[],{binding:0,resource:l.createView()},{binding:1,resource:c.sampler},{binding:2,resource:{buffer:c.uniforms}}]});c.source={texture:l,bindGroup:o,width:m,height:_}}t&&c.auxiliary&&c.auxiliary.uploadedData!==t.data&&(n.queue.writeTexture({texture:c.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),c.auxiliary.uploadedData=t.data),n.queue.copyExternalImageToTexture({source:i},{texture:c.source.texture,premultipliedAlpha:!0},[m,_]),n.queue.writeBuffer(c.uniforms,0,S);const e=n.createCommandEncoder(),r=e.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});r.setPipeline(c.pipeline),r.setBindGroup(0,c.source.bindGroup),r.draw(3),r.end(),n.queue.submit([e.finish()])}},22(U,T,p){p.d(T,{PN:()=>a,ZZ:()=>b,Zt:()=>s,cF:()=>x,eT:()=>f,h3:()=>E,kK:()=>v,q9:()=>g});var g=`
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
`,b=`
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
`,x=`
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
`,f=`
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
`},8197(U,T,p){p.d(T,{$j:()=>b,FC:()=>i,HQ:()=>E,J:()=>f,Oj:()=>P,PQ:()=>v,XP:()=>h,Xb:()=>a,cz:()=>S,n7:()=>x,y0:()=>s,yk:()=>n,zp:()=>w});var g=p(4075),v=1,b=0,x=0,E={type:"number",min:0,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:v,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:x,description:"Degrees"},i=(t,m)=>{t!==void 0&&(0,g.c1)(t,m)},n=(t,m)=>{if(t<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(t)}`)},h=(t,m)=>{if(t<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(t)}`)},S=(t,m)=>{if(t<-1)throw new TypeError(`"${m}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(t)}`)},P=t=>Math.max(0,Math.min(255,t)),w=(t,m)=>{t.clearRect(0,0,1,1),t.fillStyle=m,t.fillRect(0,0,1,1);const{data:_}=t.getImageData(0,0,1,1);return[_[0],_[1],_[2],_[3]]}},1023(U,T,p){p.r(T),p.d(T,{vibrance:()=>c});var g=p(9728),v=p(22),b=p(8197),x=p(4075),E=p(3947),{createEffect:s,createWebGL2ContextError:f}=E.Internals,a=0,i={amount:{type:"number",min:-1,max:1,step:.01,default:a,description:"Amount",hiddenFromList:!1}},n=e=>({amount:e.amount??a}),h=e=>{(0,x.db)(e,"Vibrance"),(0,b.FC)(e.amount,"amount");const{amount:r}=n(e);(0,b.cz)(r,"amount")},S=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,P=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uAmount;

${v.cF}

void main() {
	vec4 sourceColor = texture(uSource, vUv);
	float alpha = sourceColor.a;

	if (alpha <= 0.0) {
		fragColor = vec4(0.0);
		return;
	}

	vec3 color = sourceColor.rgb / alpha;
	vec3 adjusted = applyVibrance(color, uAmount);

	fragColor = vec4(adjusted * alpha, alpha);
}
`,w=`
${g.fH}
struct Params {
	amount: f32,
	padding0: f32,
	padding1: f32,
	padding2: f32,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
${v.PN}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let sourceColor = textureSampleLevel(source, sourceSampler, input.uv, 0.0);
	let alpha = sourceColor.a;
	if (alpha <= 0.0) {
		return vec4f(0.0);
	}
	let adjusted = applyVibrance(sourceColor.rgb / alpha, params.amount);
	return vec4f(adjusted * alpha, alpha);
}
`,t=(e,r,l)=>{const o=e.createShader(r);if(!o)throw new Error("Failed to create vibrance shader");if(e.shaderSource(o,l),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){const d=e.getShaderInfoLog(o);throw e.deleteShader(o),new Error(`Vibrance shader compile failed: ${d??"(no log)"}`)}return o},m=e=>{const r=t(e,e.VERTEX_SHADER,S),l=t(e,e.FRAGMENT_SHADER,P),o=e.createProgram();if(!o)throw new Error("Failed to create vibrance shader program");if(e.attachShader(o,r),e.attachShader(o,l),e.linkProgram(o),e.deleteShader(r),e.deleteShader(l),!e.getProgramParameter(o,e.LINK_STATUS)){const d=e.getProgramInfoLog(o);throw e.deleteProgram(o),new Error(`Vibrance shader link failed: ${d??"(no log)"}`)}return o},_=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create vibrance texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},R=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw f("vibrance effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const l=m(r),o=r.createVertexArray();if(!o)throw new Error("Failed to create vibrance vertex array");const d=r.createBuffer();if(!d)throw new Error("Failed to create vibrance vertex buffer");r.bindVertexArray(o),r.bindBuffer(r.ARRAY_BUFFER,d),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),r.STATIC_DRAW);const y=r.getAttribLocation(l,"aPos"),A=r.getAttribLocation(l,"aUv");return r.enableVertexAttribArray(y),r.vertexAttribPointer(y,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(A),r.vertexAttribPointer(A,2,r.FLOAT,!1,16,8),r.bindVertexArray(null),{gl:r,program:l,vao:o,vbo:d,textureSource:_(r),uniforms:{uSource:r.getUniformLocation(l,"uSource"),uAmount:r.getUniformLocation(l,"uAmount")}}},c=s({type:"remotion/vibrance",label:"vibrance()",documentationLink:"https://www.remotion.dev/docs/effects/vibrance",calculateKey:e=>{const{amount:r}=n(e);return`vibrance-${r}`},implementations:{webgpu:E.Internals.createEffectImplementation({setup:e=>(0,g.DS)(e,"vibrance"),apply:({source:e,width:r,height:l,params:o,state:d,gpuDevice:y})=>{if(!y)throw new Error("A WebGPU device is required for the vibrance effect");const A=n(o);(0,g.UI)({state:d,source:e,width:r,height:l,device:y,shader:w,uniformData:new Float32Array([A.amount,0,0,0])})},cleanup:g.Gl}),webgl2:E.Internals.createEffectImplementation({setup:R,apply:({source:e,width:r,height:l,params:o,state:d,flipSourceY:y})=>{const{amount:A}=n(o),{gl:u,program:G,textureSource:D,uniforms:L,vao:O}=d;u.viewport(0,0,r,l),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,D),u.pixelStorei(u.UNPACK_FLIP_Y_WEBGL,y),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,e),u.useProgram(G),L.uSource&&u.uniform1i(L.uSource,0),L.uAmount&&u.uniform1f(L.uAmount,A),u.bindVertexArray(O),u.drawArrays(u.TRIANGLE_STRIP,0,4),u.bindVertexArray(null),u.bindTexture(u.TEXTURE_2D,null),u.useProgram(null)},cleanup:({gl:e,program:r,vao:l,vbo:o,textureSource:d})=>{e.deleteTexture(d),e.deleteBuffer(o),e.deleteProgram(r),e.deleteVertexArray(l)}})},schema:i,validateParams:h})}}]);
