"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5165],{7546($,P,E){E.r(P),E.d(P,{curves:()=>B,curvesSchema:()=>p});var T=E(9728),v=E(8197),b=E(4075),x=E(3947),{createEffect:C,createCurveSampler:s,createWebGL2ContextError:h}=x.Internals,o=[[0,0],[1,1]],a="rgb",u="smooth",d=1,y=32,m=1024,_=["rgb","red","green","blue"],n=["smooth","linear"],p={channel:{type:"enum",variants:{rgb:{},red:{},green:{},blue:{}},default:a,description:"Channel"},points:{type:"array",item:{type:"uv-coordinate",min:0,max:1,step:.001},default:o,minLength:2,maxLength:y,newItemDefault:[.5,.5],description:"Points",keyframable:!1},interpolation:{type:"enum",variants:{smooth:{},linear:{}},default:u,description:"Interpolation"},amount:v.HQ},g=r=>({points:r.points??o,channel:r.channel??a,interpolation:r.interpolation??u,amount:r.amount??d}),F=r=>{if((0,b.db)(r,"Curves"),(0,v.FC)(r.amount,"amount"),(0,v.yk)(r.amount??d,"amount"),r.channel!==void 0&&!_.includes(r.channel))throw new TypeError(`"channel" must be "rgb", "red", "green" or "blue", but got ${JSON.stringify(r.channel)}`);if(r.interpolation!==void 0&&!n.includes(r.interpolation))throw new TypeError(`"interpolation" must be "smooth" or "linear", but got ${JSON.stringify(r.interpolation)}`);if(r.points!==void 0){if(!Array.isArray(r.points)||r.points.length<2||r.points.length>y)throw new TypeError(`"points" must be an array of 2 to ${y} input/output pairs`);for(let e=0;e<r.points.length;e++){const l=r.points[e];if(!Array.isArray(l)||l.length!==2)throw new TypeError(`"points[${e}]" must be an [input, output] pair`);if((0,b.c1)(l[0],`points[${e}][0]`),(0,b.c1)(l[1],`points[${e}][1]`),(0,v.yk)(l[0],`points[${e}][0]`),(0,v.yk)(l[1],`points[${e}][1]`),e>0&&l[0]<=r.points[e-1][0])throw new TypeError('"points" must have strictly increasing input values')}}},c=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,I=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform highp sampler2D uCurve;
uniform int uChannel;
uniform float uAmount;

float sampleCurve(float inputValue) {
	float position = clamp(inputValue, 0.0, 1.0) * float(${m-1});
	int lower = int(floor(position));
	int upper = min(lower + 1, ${m-1});
	return mix(
		texelFetch(uCurve, ivec2(lower, 0), 0).r,
		texelFetch(uCurve, ivec2(upper, 0), 0).r,
		fract(position)
	);
}

void main() {
	vec4 sourceColor = texture(uSource, vUv);
	float alpha = sourceColor.a;
	if (alpha <= 0.0) {
		fragColor = vec4(0.0);
		return;
	}

	vec3 color = sourceColor.rgb / alpha;
	vec3 corrected = color;
	if (uChannel == 0 || uChannel == 1) corrected.r = sampleCurve(color.r);
	if (uChannel == 0 || uChannel == 2) corrected.g = sampleCurve(color.g);
	if (uChannel == 0 || uChannel == 3) corrected.b = sampleCurve(color.b);
	fragColor = vec4(mix(color, corrected, uAmount) * alpha, alpha);
}
`,L=(r,e,l)=>{const f=r.createShader(e);if(!f)throw new Error("Failed to create curves shader");if(r.shaderSource(f,l),r.compileShader(f),!r.getShaderParameter(f,r.COMPILE_STATUS)){const i=r.getShaderInfoLog(f);throw r.deleteShader(f),new Error(`Curves shader compile failed: ${i??"(no log)"}`)}return f},S=(r,e)=>{const l=r.createTexture();if(!l)throw new Error("Failed to create curves texture");return r.bindTexture(r.TEXTURE_2D,l),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.bindTexture(r.TEXTURE_2D,null),l},D=`
${T.fH}
struct Params {settings: vec4f, curve: array<vec4f, 256>,}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
fn sampleCurve(value: f32) -> f32 {
 let position = clamp(value, 0.0, 1.0) * 1023.0;
 let lower = u32(floor(position));
 let upper = min(lower + 1u, 1023u);
 return mix(params.curve[lower / 4u][lower % 4u], params.curve[upper / 4u][upper % 4u], fract(position));
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let sampled = textureSampleLevel(source, sourceSampler, input.uv, 0);
 if (sampled.a == 0.0) {return vec4f(0);}
 let color = sampled.rgb / sampled.a;
 var corrected = color;
 let channel = params.settings.x;
 if (channel == 0.0 || channel == 1.0) {corrected.r = sampleCurve(color.r);}
 if (channel == 0.0 || channel == 2.0) {corrected.g = sampleCurve(color.g);}
 if (channel == 0.0 || channel == 3.0) {corrected.b = sampleCurve(color.b);}
 return vec4f(mix(color, corrected, params.settings.y) * sampled.a, sampled.a);
}
`,B=C({type:"remotion/curves",label:"curves()",documentationLink:"https://www.remotion.dev/docs/effects/curves",calculateKey:r=>{const{points:e,channel:l,interpolation:f,amount:i}=g(r);return`curves-${JSON.stringify(e)}-${l}-${f}-${i}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:r=>({...(0,T.DS)(r,"curves"),cachedCurveKey:null,uniformData:new Float32Array(4+m)}),apply:({source:r,width:e,height:l,params:f,state:i,gpuDevice:A})=>{if(!A)throw new Error("A WebGPU device is required for the curves effect");const{points:w,channel:N,interpolation:U,amount:G}=g(f),t=`${U}-${JSON.stringify(w)}`;if(i.cachedCurveKey!==t){const W=s(w,U);for(let O=0;O<m;O++)i.uniformData[4+O]=W(O/(m-1));i.cachedCurveKey=t}i.uniformData[0]=_.indexOf(N),i.uniformData[1]=G,(0,T.UI)({state:i,source:r,width:e,height:l,device:A,shader:D,uniformData:i.uniformData})},cleanup:T.Gl}),webgl2:x.Internals.createEffectImplementation({setup:r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw h("curves effect");const l=L(e,e.VERTEX_SHADER,c),f=L(e,e.FRAGMENT_SHADER,I),i=e.createProgram();if(!i)throw new Error("Failed to create curves shader program");if(e.attachShader(i,l),e.attachShader(i,f),e.linkProgram(i),e.deleteShader(l),e.deleteShader(f),!e.getProgramParameter(i,e.LINK_STATUS)){const G=e.getProgramInfoLog(i);throw e.deleteProgram(i),new Error(`Curves shader link failed: ${G??"(no log)"}`)}const A=e.createVertexArray();if(!A)throw new Error("Failed to create curves vertex array");const w=e.createBuffer();if(!w)throw new Error("Failed to create curves vertex buffer");e.bindVertexArray(A),e.bindBuffer(e.ARRAY_BUFFER,w),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW);const N=e.getAttribLocation(i,"aPos"),U=e.getAttribLocation(i,"aUv");return e.enableVertexAttribArray(N),e.vertexAttribPointer(N,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(U),e.vertexAttribPointer(U,2,e.FLOAT,!1,16,8),e.bindVertexArray(null),{gl:e,program:i,vao:A,vbo:w,sourceTexture:S(e,e.LINEAR),curveTexture:S(e,e.NEAREST),uniforms:{uSource:e.getUniformLocation(i,"uSource"),uCurve:e.getUniformLocation(i,"uCurve"),uChannel:e.getUniformLocation(i,"uChannel"),uAmount:e.getUniformLocation(i,"uAmount")},cachedCurveKey:null}},apply:({source:r,width:e,height:l,params:f,state:i,flipSourceY:A})=>{const{points:w,channel:N,interpolation:U,amount:G}=g(f),{gl:t,program:W,sourceTexture:O,curveTexture:H,uniforms:R,vao:K}=i,V=`${U}-${JSON.stringify(w)}`;if(t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,H),i.cachedCurveKey!==V){const J=s(w,U),X=new Float32Array(m);for(let M=0;M<m;M++)X[M]=J(M/(m-1));t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.R32F,m,1,0,t.RED,t.FLOAT,X),i.cachedCurveKey=V}t.viewport(0,0,e,l),t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,O),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,r),t.useProgram(W),R.uSource&&t.uniform1i(R.uSource,0),R.uCurve&&t.uniform1i(R.uCurve,1),R.uChannel&&t.uniform1i(R.uChannel,_.indexOf(N)),R.uAmount&&t.uniform1f(R.uAmount,G),t.bindVertexArray(K),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(null)},cleanup:({gl:r,program:e,vao:l,vbo:f,sourceTexture:i,curveTexture:A})=>{r.deleteTexture(i),r.deleteTexture(A),r.deleteBuffer(f),r.deleteProgram(e),r.deleteVertexArray(l)}})},schema:p,validateParams:F})},4075($,P,E){E.d(P,{b3:()=>b,c1:()=>v,db:()=>T,fX:()=>C,gu:()=>x});var T=(s,h)=>{if(s===null||typeof s!="object")throw new TypeError(`${h} effect requires a parameters object, but got ${JSON.stringify(s)}`)},v=(s,h)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${h}" must be a finite number, but got ${JSON.stringify(s)}`)},b=(s,h)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${h}" must be a non-empty string, but got ${JSON.stringify(s)}`)},x=(s,h)=>{s!==void 0&&b(s,h)},C=(s,h)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${h}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728($,P,E){E.d(P,{DS:()=>C,Gl:()=>s,JR:()=>b,UI:()=>h,fH:()=>x});var T=new WeakMap,v=new WeakSet,b=({device:o,key:a,create:u})=>{if(v.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let d=T.get(o);if(!d){d=new Map,T.set(o,d);const m=d;o.lost.then(()=>{v.add(o),m.clear(),T.delete(o)})}if(d.has(a))return d.get(a);const y=u();return d.set(a,y),y},x=`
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
`,C=(o,a)=>{const u=o.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:u,label:a,resources:null}},s=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},h=({state:o,source:a,device:u,shader:d,uniformData:y},m=null)=>{const _=m?.sourceFilter??"linear",n=m?.auxiliaryTexture??null,p="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,g="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value,F=Math.max(16,Math.ceil(y.byteLength/16)*16);if(o.resources&&(o.resources.device!==u||o.resources.shader!==d||o.resources.uniformBufferSize!==F||o.resources.sourceFilter!==_||(o.resources.auxiliary?.width??null)!==(n?.width??null)||(o.resources.auxiliary?.height??null)!==(n?.height??null)||(o.resources.auxiliary?.format??null)!==(n?.format??null))&&s(o),!o.resources){const S=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:u,format:S,alphaMode:"premultiplied"});const D=b({device:u,key:JSON.stringify(["single-pass",d,S,_,n?.format??null]),create:()=>{const e=u.createShaderModule({code:d,label:o.label}),l=u.createBindGroupLayout({entries:[...n?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:n.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),f=u.createRenderPipeline({label:o.label,layout:u.createPipelineLayout({bindGroupLayouts:[l]}),vertex:{module:e,entryPoint:"vertex"},fragment:{module:e,entryPoint:"fragment",targets:[{format:S}]},primitive:{topology:"triangle-list"}}),i=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:_,minFilter:_});return{pipeline:f,sampler:i,bindGroupLayout:l}}}),B=u.createBuffer({size:F,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),r=n?{texture:u.createTexture({size:[n.width,n.height],format:n.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:n.width,height:n.height,format:n.format,uploadedData:null}:null;o.resources={device:u,shader:d,uniformBufferSize:F,sourceFilter:_,auxiliary:r,pipeline:D.pipeline,uniforms:B,sampler:D.sampler,bindGroupLayout:D.bindGroupLayout,source:null}}const{resources:c}=o;if(c.source&&(c.source.width!==p||c.source.height!==g)&&(c.source.texture.destroy(),c.source=null),!c.source){const S=u.createTexture({size:[p,g],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),D=u.createBindGroup({layout:c.bindGroupLayout,entries:[...c.auxiliary?[{binding:3,resource:c.auxiliary.texture.createView()}]:[],{binding:0,resource:S.createView()},{binding:1,resource:c.sampler},{binding:2,resource:{buffer:c.uniforms}}]});c.source={texture:S,bindGroup:D,width:p,height:g}}n&&c.auxiliary&&c.auxiliary.uploadedData!==n.data&&(u.queue.writeTexture({texture:c.auxiliary.texture},n.data,{bytesPerRow:n.width*4*n.data.BYTES_PER_ELEMENT},[n.width,n.height]),c.auxiliary.uploadedData=n.data),u.queue.copyExternalImageToTexture({source:a},{texture:c.source.texture,premultipliedAlpha:!0},[p,g]),u.queue.writeBuffer(c.uniforms,0,y);const I=u.createCommandEncoder(),L=I.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});L.setPipeline(c.pipeline),L.setBindGroup(0,c.source.bindGroup),L.draw(3),L.end(),u.queue.submit([I.finish()])}},8197($,P,E){E.d(P,{$j:()=>b,FC:()=>a,HQ:()=>C,J:()=>h,Oj:()=>m,PQ:()=>v,XP:()=>d,Xb:()=>o,cz:()=>y,n7:()=>x,y0:()=>s,yk:()=>u,zp:()=>_});var T=E(4075),v=1,b=0,x=0,C={type:"number",min:0,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:v,description:"Amount",hiddenFromList:!1},h={type:"number",min:-1,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:x,description:"Degrees"},a=(n,p)=>{n!==void 0&&(0,T.c1)(n,p)},u=(n,p)=>{if(n<0)throw new TypeError(`"${p}" must be >= 0, but got ${JSON.stringify(n)}`);if(n>1)throw new TypeError(`"${p}" must be <= 1, but got ${JSON.stringify(n)}`)},d=(n,p)=>{if(n<0)throw new TypeError(`"${p}" must be >= 0, but got ${JSON.stringify(n)}`)},y=(n,p)=>{if(n<-1)throw new TypeError(`"${p}" must be >= -1, but got ${JSON.stringify(n)}`);if(n>1)throw new TypeError(`"${p}" must be <= 1, but got ${JSON.stringify(n)}`)},m=n=>Math.max(0,Math.min(255,n)),_=(n,p)=>{n.clearRect(0,0,1,1),n.fillStyle=p,n.fillRect(0,0,1,1);const{data:g}=n.getImageData(0,0,1,1);return[g[0],g[1],g[2],g[3]]}}}]);
