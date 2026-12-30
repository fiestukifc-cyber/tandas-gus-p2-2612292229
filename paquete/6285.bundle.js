"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[6285],{6285(N,T,h){h.r(T),h.d(T,{cornerPin:()=>W});var b=h(9728),g=h(8060),R=h(4075),E=h(3947),F=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,p=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uTopLeft;
uniform vec2 uTopRight;
uniform vec2 uBottomRight;
uniform vec2 uBottomLeft;

bool solveProjectiveInverse(vec2 p, out vec2 uv) {
	vec2 p0 = uBottomLeft;
	vec2 p1 = uBottomRight;
	vec2 p2 = uTopRight;
	vec2 p3 = uTopLeft;

	vec2 dx1 = p1 - p2;
	vec2 dx2 = p3 - p2;
	vec2 dx3 = p0 - p1 + p2 - p3;

	float g = 0.0;
	float h = 0.0;

	if (abs(dx3.x) > 0.000001 || abs(dx3.y) > 0.000001) {
		float denominator = dx1.x * dx2.y - dx2.x * dx1.y;
		if (abs(denominator) < 0.000001) {
			return false;
		}

		g = (dx3.x * dx2.y - dx2.x * dx3.y) / denominator;
		h = (dx1.x * dx3.y - dx3.x * dx1.y) / denominator;
	}

	float a = p1.x - p0.x + g * p1.x;
	float b = p3.x - p0.x + h * p3.x;
	float c = p0.x;
	float d = p1.y - p0.y + g * p1.y;
	float e = p3.y - p0.y + h * p3.y;
	float f = p0.y;

	float inverseX =
		(e - f * h) * p.x +
		(c * h - b) * p.y +
		(b * f - c * e);
	float inverseY =
		(f * g - d) * p.x +
		(a - c * g) * p.y +
		(c * d - a * f);
	float inverseW =
		(d * h - e * g) * p.x +
		(b * g - a * h) * p.y +
		(a * e - b * d);

	if (abs(inverseW) < 0.000001) {
		return false;
	}

	uv = vec2(inverseX / inverseW, inverseY / inverseW);
	return true;
}

void main() {
	vec2 sourceUv;
	if (!solveProjectiveInverse(vUv, sourceUv)) {
		fragColor = vec4(0.0);
		return;
	}

	if (
		sourceUv.x < 0.0 ||
		sourceUv.x > 1.0 ||
		sourceUv.y < 0.0 ||
		sourceUv.y > 1.0
	) {
		fragColor = vec4(0.0);
		return;
	}

	fragColor = texture(uSource, sourceUv);
}
`,{createWebGL2ContextError:m}=E.Internals,r=(e,t,n)=>{const o=e.createShader(t);if(!o)throw new Error("Failed to create WebGL shader");if(e.shaderSource(o,n),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){const f=e.getShaderInfoLog(o);throw e.deleteShader(o),new Error(`Shader compile failed: ${f??"(no log)"}`)}return o},i=(e,t,n)=>{const o=e.createProgram();if(!o)throw new Error("Failed to create WebGL program");if(e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){const f=e.getProgramInfoLog(o);throw e.deleteProgram(o),new Error(`Program link failed: ${f??"(no log)"}`)}return o},s=(e,t,n)=>{const o=r(e,e.VERTEX_SHADER,t),f=r(e,e.FRAGMENT_SHADER,n),d=i(e,o,f);return e.deleteShader(o),e.deleteShader(f),d},c=e=>{const t=e.createTexture();if(!t)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},P=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw m("corner pin effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const n=s(t,F,p),o=t.createVertexArray();if(!o)throw new Error("Failed to create WebGL vertex array");t.bindVertexArray(o);const f=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),d=t.createBuffer();if(!d)throw new Error("Failed to create WebGL buffer");t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferData(t.ARRAY_BUFFER,f,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,16,8),t.bindVertexArray(null);const x=c(t);return{gl:t,program:n,vao:o,vbo:d,textureSource:x,uniforms:{uSource:t.getUniformLocation(n,"uSource"),uTopLeft:t.getUniformLocation(n,"uTopLeft"),uTopRight:t.getUniformLocation(n,"uTopRight"),uBottomRight:t.getUniformLocation(n,"uBottomRight"),uBottomLeft:t.getUniformLocation(n,"uBottomLeft")}}},L=e=>{const{gl:t,program:n,vao:o,vbo:f,textureSource:d}=e;t.deleteTexture(d),t.deleteBuffer(f),t.deleteProgram(n),t.deleteVertexArray(o)},U=e=>{const{gl:t,vao:n}=e;t.bindVertexArray(n),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null)},u=(e,t,n)=>{if(!t)return;const o=(0,g.S)(n);e.uniform2f(t,o[0],o[1])},S=({state:e,source:t,width:n,height:o,topLeft:f,topRight:d,bottomRight:x,bottomLeft:X,flipSourceY:V})=>{const{gl:a,program:$,textureSource:M,uniforms:G}=e;a.viewport(0,0,n,o),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,V),a.bindTexture(a.TEXTURE_2D,M),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t),a.bindTexture(a.TEXTURE_2D,null),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram($),G.uSource&&a.uniform1i(G.uSource,0),u(a,G.uTopLeft,f),u(a,G.uTopRight,d),u(a,G.uBottomRight,x),u(a,G.uBottomLeft,X),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,M),U(e),a.bindTexture(a.TEXTURE_2D,null),a.useProgram(null)},A=`
${b.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {top: vec4f, bottom: vec4f,}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let p0 = params.bottom.zw; let p1 = params.bottom.xy;
 let p2 = params.top.zw; let p3 = params.top.xy;
 let dx1 = p1 - p2; let dx2 = p3 - p2; let dx3 = p0 - p1 + p2 - p3;
 var g = 0.0; var h = 0.0;
 if (abs(dx3.x) > 0.000001 || abs(dx3.y) > 0.000001) {
  let denominator = dx1.x * dx2.y - dx2.x * dx1.y;
  if (abs(denominator) < 0.000001) {return vec4f(0);}
  g = (dx3.x * dx2.y - dx2.x * dx3.y) / denominator;
  h = (dx1.x * dx3.y - dx3.x * dx1.y) / denominator;
 }
 let a = p1.x - p0.x + g * p1.x; let b = p3.x - p0.x + h * p3.x; let c = p0.x;
 let d = p1.y - p0.y + g * p1.y; let e = p3.y - p0.y + h * p3.y; let f = p0.y;
 let p = input.uv;
 let x = (e-f*h)*p.x + (c*h-b)*p.y + (b*f-c*e);
 let y = (f*g-d)*p.x + (a-c*g)*p.y + (c*d-a*f);
 let w = (d*h-e*g)*p.x + (b*g-a*h)*p.y + (a*e-b*d);
 if (abs(w) < 0.000001) {return vec4f(0);}
 let uv = vec2f(x/w, 1.0-y/w);
 if (any(uv < vec2f(0)) || any(uv > vec2f(1))) {return vec4f(0);}
 return textureSampleLevel(source, sourceSampler, uv, 0);
}
`,{createEffect:B}=E.Internals,l=[0,0],I=[1,0],_=[1,1],y=[0,1],v=e=>({type:"uv-coordinate",min:-1,max:2,step:.01,default:e,description:"Corner"}),O={topLeft:{...v(l),description:"Top left"},topRight:{...v(I),description:"Top right"},bottomRight:{...v(_),description:"Bottom right"},bottomLeft:{...v(y),description:"Bottom left"}},C=e=>({topLeft:[...e.topLeft??l],topRight:[...e.topRight??I],bottomRight:[...e.bottomRight??_],bottomLeft:[...e.bottomLeft??y]}),w=(e,t)=>{if(e!==void 0&&(!Array.isArray(e)||e.length!==2||e.some(n=>typeof n!="number"||!Number.isFinite(n))))throw new TypeError(`"${t}" must be a [number, number] tuple`)},D=e=>{(0,R.db)(e,"Corner pin"),w(e.topLeft,"topLeft"),w(e.topRight,"topRight"),w(e.bottomRight,"bottomRight"),w(e.bottomLeft,"bottomLeft")},W=B({type:"dev.remotion.effects.cornerPin",label:"cornerPin()",documentationLink:"https://www.remotion.dev/docs/effects/corner-pin",calculateKey:e=>{const t=C(e);return`corner-pin-${t.topLeft.join(":")}-${t.topRight.join(":")}-${t.bottomRight.join(":")}-${t.bottomLeft.join(":")}`},implementations:{webgpu:E.Internals.createEffectImplementation({setup:e=>(0,b.DS)(e,"corner-pin"),apply:({source:e,width:t,height:n,params:o,state:f,gpuDevice:d})=>{if(!d)throw new Error("A WebGPU device is required for this effect");const x=C(o);(0,b.UI)({state:f,source:e,width:t,height:n,device:d,shader:A,uniformData:new Float32Array([...x.topLeft,...x.topRight,...x.bottomRight,...x.bottomLeft])})},cleanup:b.Gl}),webgl2:E.Internals.createEffectImplementation({setup:e=>P(e),apply:({source:e,width:t,height:n,params:o,state:f,flipSourceY:d})=>{const x=C(o);S({state:f,source:e,width:t,height:n,topLeft:x.topLeft,topRight:x.topRight,bottomRight:x.bottomRight,bottomLeft:x.bottomLeft,flipSourceY:d})},cleanup:e=>L(e)})},schema:O,validateParams:D})},4075(N,T,h){h.d(T,{b3:()=>R,c1:()=>g,db:()=>b,fX:()=>F,gu:()=>E});var b=(p,m)=>{if(p===null||typeof p!="object")throw new TypeError(`${m} effect requires a parameters object, but got ${JSON.stringify(p)}`)},g=(p,m)=>{if(typeof p!="number"||!Number.isFinite(p))throw new TypeError(`"${m}" must be a finite number, but got ${JSON.stringify(p)}`)},R=(p,m)=>{if(typeof p!="string"||p.length===0)throw new TypeError(`"${m}" must be a non-empty string, but got ${JSON.stringify(p)}`)},E=(p,m)=>{p!==void 0&&R(p,m)},F=(p,m)=>{if(p!==void 0&&typeof p!="boolean")throw new TypeError(`"${m}" must be a boolean, but got ${JSON.stringify(p)}`)}},9728(N,T,h){h.d(T,{DS:()=>F,Gl:()=>p,JR:()=>R,UI:()=>m,fH:()=>E});var b=new WeakMap,g=new WeakSet,R=({device:r,key:i,create:s})=>{if(g.has(r))throw new Error("Cannot create WebGPU resources with a lost device");let c=b.get(r);if(!c){c=new Map,b.set(r,c);const L=c;r.lost.then(()=>{g.add(r),L.clear(),b.delete(r)})}if(c.has(i))return c.get(i);const P=s();return c.set(i,P),P},E=`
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
`,F=(r,i)=>{const s=r.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:s,label:i,resources:null}},p=r=>{r.resources?.source?.texture.destroy(),r.resources?.uniforms.destroy(),r.resources?.auxiliary?.texture.destroy(),r.resources=null,r.context.unconfigure()},m=({state:r,source:i,device:s,shader:c,uniformData:P},L=null)=>{const U=L?.sourceFilter??"linear",u=L?.auxiliaryTexture??null,S="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,A="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,B=Math.max(16,Math.ceil(P.byteLength/16)*16);if(r.resources&&(r.resources.device!==s||r.resources.shader!==c||r.resources.uniformBufferSize!==B||r.resources.sourceFilter!==U||(r.resources.auxiliary?.width??null)!==(u?.width??null)||(r.resources.auxiliary?.height??null)!==(u?.height??null)||(r.resources.auxiliary?.format??null)!==(u?.format??null))&&p(r),!r.resources){const y=navigator.gpu.getPreferredCanvasFormat();r.context.configure({device:s,format:y,alphaMode:"premultiplied"});const v=R({device:s,key:JSON.stringify(["single-pass",c,y,U,u?.format??null]),create:()=>{const w=s.createShaderModule({code:c,label:r.label}),D=s.createBindGroupLayout({entries:[...u?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:u.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),W=s.createRenderPipeline({label:r.label,layout:s.createPipelineLayout({bindGroupLayouts:[D]}),vertex:{module:w,entryPoint:"vertex"},fragment:{module:w,entryPoint:"fragment",targets:[{format:y}]},primitive:{topology:"triangle-list"}}),e=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:U,minFilter:U});return{pipeline:W,sampler:e,bindGroupLayout:D}}}),O=s.createBuffer({size:B,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),C=u?{texture:s.createTexture({size:[u.width,u.height],format:u.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:u.width,height:u.height,format:u.format,uploadedData:null}:null;r.resources={device:s,shader:c,uniformBufferSize:B,sourceFilter:U,auxiliary:C,pipeline:v.pipeline,uniforms:O,sampler:v.sampler,bindGroupLayout:v.bindGroupLayout,source:null}}const{resources:l}=r;if(l.source&&(l.source.width!==S||l.source.height!==A)&&(l.source.texture.destroy(),l.source=null),!l.source){const y=s.createTexture({size:[S,A],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),v=s.createBindGroup({layout:l.bindGroupLayout,entries:[...l.auxiliary?[{binding:3,resource:l.auxiliary.texture.createView()}]:[],{binding:0,resource:y.createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:l.uniforms}}]});l.source={texture:y,bindGroup:v,width:S,height:A}}u&&l.auxiliary&&l.auxiliary.uploadedData!==u.data&&(s.queue.writeTexture({texture:l.auxiliary.texture},u.data,{bytesPerRow:u.width*4*u.data.BYTES_PER_ELEMENT},[u.width,u.height]),l.auxiliary.uploadedData=u.data),s.queue.copyExternalImageToTexture({source:i},{texture:l.source.texture,premultipliedAlpha:!0},[S,A]),s.queue.writeBuffer(l.uniforms,0,P);const I=s.createCommandEncoder(),_=I.beginRenderPass({colorAttachments:[{view:r.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});_.setPipeline(l.pipeline),_.setBindGroup(0,l.source.bindGroup),_.draw(3),_.end(),s.queue.submit([I.finish()])}},8060(N,T,h){h.d(T,{S:()=>b});var b=g=>[g[0],1-g[1]]}}]);
