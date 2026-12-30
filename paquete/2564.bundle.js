"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[2564],{4075(F,U,v){v.d(U,{b3:()=>y,c1:()=>p,db:()=>P,fX:()=>L,gu:()=>x});var P=(s,h)=>{if(s===null||typeof s!="object")throw new TypeError(`${h} effect requires a parameters object, but got ${JSON.stringify(s)}`)},p=(s,h)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${h}" must be a finite number, but got ${JSON.stringify(s)}`)},y=(s,h)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${h}" must be a non-empty string, but got ${JSON.stringify(s)}`)},x=(s,h)=>{s!==void 0&&y(s,h)},L=(s,h)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${h}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(F,U,v){v.d(U,{DS:()=>L,Gl:()=>s,JR:()=>y,UI:()=>h,fH:()=>x});var P=new WeakMap,p=new WeakSet,y=({device:o,key:n,create:l})=>{if(p.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let m=P.get(o);if(!m){m=new Map,P.set(o,m);const S=m;o.lost.then(()=>{p.add(o),S.clear(),P.delete(o)})}if(m.has(n))return m.get(n);const w=l();return m.set(n,w),w},x=`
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
`,L=(o,n)=>{const l=o.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:l,label:n,resources:null}},s=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},h=({state:o,source:n,device:l,shader:m,uniformData:w},S=null)=>{const T=S?.sourceFilter??"linear",r=S?.auxiliaryTexture??null,f="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,b="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,O=Math.max(16,Math.ceil(w.byteLength/16)*16);if(o.resources&&(o.resources.device!==l||o.resources.shader!==m||o.resources.uniformBufferSize!==O||o.resources.sourceFilter!==T||(o.resources.auxiliary?.width??null)!==(r?.width??null)||(o.resources.auxiliary?.height??null)!==(r?.height??null)||(o.resources.auxiliary?.format??null)!==(r?.format??null))&&s(o),!o.resources){const A=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:l,format:A,alphaMode:"premultiplied"});const R=y({device:l,key:JSON.stringify(["single-pass",m,A,T,r?.format??null]),create:()=>{const B=l.createShaderModule({code:m,label:o.label}),e=l.createBindGroupLayout({entries:[...r?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:r.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),t=l.createRenderPipeline({label:o.label,layout:l.createPipelineLayout({bindGroupLayouts:[e]}),vertex:{module:B,entryPoint:"vertex"},fragment:{module:B,entryPoint:"fragment",targets:[{format:A}]},primitive:{topology:"triangle-list"}}),u=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:T,minFilter:T});return{pipeline:t,sampler:u,bindGroupLayout:e}}}),D=l.createBuffer({size:O,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),k=r?{texture:l.createTexture({size:[r.width,r.height],format:r.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:r.width,height:r.height,format:r.format,uploadedData:null}:null;o.resources={device:l,shader:m,uniformBufferSize:O,sourceFilter:T,auxiliary:k,pipeline:R.pipeline,uniforms:D,sampler:R.sampler,bindGroupLayout:R.bindGroupLayout,source:null}}const{resources:c}=o;if(c.source&&(c.source.width!==f||c.source.height!==b)&&(c.source.texture.destroy(),c.source=null),!c.source){const A=l.createTexture({size:[f,b],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),R=l.createBindGroup({layout:c.bindGroupLayout,entries:[...c.auxiliary?[{binding:3,resource:c.auxiliary.texture.createView()}]:[],{binding:0,resource:A.createView()},{binding:1,resource:c.sampler},{binding:2,resource:{buffer:c.uniforms}}]});c.source={texture:A,bindGroup:R,width:f,height:b}}r&&c.auxiliary&&c.auxiliary.uploadedData!==r.data&&(l.queue.writeTexture({texture:c.auxiliary.texture},r.data,{bytesPerRow:r.width*4*r.data.BYTES_PER_ELEMENT},[r.width,r.height]),c.auxiliary.uploadedData=r.data),l.queue.copyExternalImageToTexture({source:n},{texture:c.source.texture,premultipliedAlpha:!0},[f,b]),l.queue.writeBuffer(c.uniforms,0,w);const G=l.createCommandEncoder(),C=G.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});C.setPipeline(c.pipeline),C.setBindGroup(0,c.source.bindGroup),C.draw(3),C.end(),l.queue.submit([G.finish()])}},8197(F,U,v){v.d(U,{$j:()=>y,FC:()=>n,HQ:()=>L,J:()=>h,Oj:()=>S,PQ:()=>p,XP:()=>m,Xb:()=>o,cz:()=>w,n7:()=>x,y0:()=>s,yk:()=>l,zp:()=>T});var P=v(4075),p=1,y=0,x=0,L={type:"number",min:0,max:1,step:.01,default:p,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:p,description:"Amount",hiddenFromList:!1},h={type:"number",min:-1,max:1,step:.01,default:y,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:x,description:"Degrees"},n=(r,f)=>{r!==void 0&&(0,P.c1)(r,f)},l=(r,f)=>{if(r<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(r)}`)},m=(r,f)=>{if(r<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(r)}`)},w=(r,f)=>{if(r<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(r)}`);if(r>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(r)}`)},S=r=>Math.max(0,Math.min(255,r)),T=(r,f)=>{r.clearRect(0,0,1,1),r.fillStyle=f,r.fillRect(0,0,1,1);const{data:b}=r.getImageData(0,0,1,1);return[b[0],b[1],b[2],b[3]]}},2564(F,U,v){v.r(U),v.d(U,{levels:()=>B,levelsSchema:()=>f});var P=v(9728),p=v(8197),y=v(4075),x=v(3947),{createEffect:L,createWebGL2ContextError:s}=x.Internals,h=0,o=1,n=1,l=0,m=1,w="rgb",S=["rgb","red","green","blue"],T=.01,r=10,f={channel:{type:"enum",variants:{rgb:{},red:{},green:{},blue:{}},default:w,description:"Channel"},blackPoint:{type:"number",min:0,max:1,step:.01,default:h,description:"Input black",hiddenFromList:!1},whitePoint:{type:"number",min:0,max:1,step:.01,default:o,description:"Input white",hiddenFromList:!1},gamma:{type:"number",min:T,max:r,step:.01,default:n,description:"Gamma",hiddenFromList:!1},outputBlack:{type:"number",min:0,max:1,step:.01,default:l,description:"Output black",hiddenFromList:!1},outputWhite:{type:"number",min:0,max:1,step:.01,default:m,description:"Output white",hiddenFromList:!1}},b=e=>({channel:e.channel??w,blackPoint:e.blackPoint??h,whitePoint:e.whitePoint??o,gamma:e.gamma??n,outputBlack:e.outputBlack??l,outputWhite:e.outputWhite??m}),O=e=>{if((0,y.db)(e,"Levels"),(0,p.FC)(e.blackPoint,"blackPoint"),(0,p.FC)(e.whitePoint,"whitePoint"),(0,p.FC)(e.gamma,"gamma"),(0,p.FC)(e.outputBlack,"outputBlack"),(0,p.FC)(e.outputWhite,"outputWhite"),e.channel!==void 0&&!S.includes(e.channel))throw new TypeError(`"channel" must be "rgb", "red", "green" or "blue", but got ${JSON.stringify(e.channel)}`);const{blackPoint:t,whitePoint:u,gamma:a,outputBlack:d,outputWhite:_}=b(e);if((0,p.yk)(t,"blackPoint"),(0,p.yk)(u,"whitePoint"),(0,p.yk)(d,"outputBlack"),(0,p.yk)(_,"outputWhite"),t>=u)throw new TypeError(`"blackPoint" must be less than "whitePoint", but got ${JSON.stringify(t)} and ${JSON.stringify(u)}`);if(a<T)throw new TypeError(`"gamma" must be >= ${T}, but got ${JSON.stringify(a)}`);if(a>r)throw new TypeError(`"gamma" must be <= ${r}, but got ${JSON.stringify(a)}`)},c=`#version 300 es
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
uniform float uBlackPoint;
uniform float uWhitePoint;
uniform float uGamma;
uniform float uOutputBlack;
uniform float uOutputWhite;
uniform int uChannel;

void main() {
	vec4 sourceColor = texture(uSource, vUv);
	float alpha = sourceColor.a;

	if (alpha <= 0.0) {
		fragColor = vec4(0.0);
		return;
	}

	vec3 color = sourceColor.rgb / alpha;
	vec3 normalized = clamp(
		(color - vec3(uBlackPoint)) / (uWhitePoint - uBlackPoint),
		0.0,
		1.0
	);
	vec3 corrected = pow(normalized, vec3(1.0 / uGamma));
	vec3 outputColor = mix(vec3(uOutputBlack), vec3(uOutputWhite), corrected);

	if (uChannel == 1) {
		color.r = outputColor.r;
	} else if (uChannel == 2) {
		color.g = outputColor.g;
	} else if (uChannel == 3) {
		color.b = outputColor.b;
	} else {
		color = outputColor;
	}

	fragColor = vec4(color * alpha, alpha);
}
`,C=`
${P.fH}
struct Params {
	blackPoint: f32,
	whitePoint: f32,
	gamma: f32,
	outputBlack: f32,
	outputWhite: f32,
	channel: f32,
	padding0: f32,
	padding1: f32,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let sourceColor = textureSampleLevel(source, sourceSampler, input.uv, 0.0);
	let alpha = sourceColor.a;
	if (alpha <= 0.0) {
		return vec4f(0.0);
	}
	var color = sourceColor.rgb / alpha;
	let normalized = clamp((color - vec3f(params.blackPoint)) / (params.whitePoint - params.blackPoint), vec3f(0.0), vec3f(1.0));
	let corrected = pow(normalized, vec3f(1.0 / params.gamma));
	let outputColor = mix(vec3f(params.outputBlack), vec3f(params.outputWhite), corrected);
	if (params.channel == 1.0) {
		color.r = outputColor.r;
	} else if (params.channel == 2.0) {
		color.g = outputColor.g;
	} else if (params.channel == 3.0) {
		color.b = outputColor.b;
	} else {
		color = outputColor;
	}
	return vec4f(color * alpha, alpha);
}
`,A=(e,t,u)=>{const a=e.createShader(t);if(!a)throw new Error("Failed to create levels shader");if(e.shaderSource(a,u),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)){const d=e.getShaderInfoLog(a);throw e.deleteShader(a),new Error(`Levels shader compile failed: ${d??"(no log)"}`)}return a},R=e=>{const t=A(e,e.VERTEX_SHADER,c),u=A(e,e.FRAGMENT_SHADER,G),a=e.createProgram();if(!a)throw new Error("Failed to create levels shader program");if(e.attachShader(a,t),e.attachShader(a,u),e.linkProgram(a),e.deleteShader(t),e.deleteShader(u),!e.getProgramParameter(a,e.LINK_STATUS)){const d=e.getProgramInfoLog(a);throw e.deleteProgram(a),new Error(`Levels shader link failed: ${d??"(no log)"}`)}return a},D=e=>{const t=e.createTexture();if(!t)throw new Error("Failed to create levels texture");return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},k=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw s("levels effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const u=R(t),a=t.createVertexArray();if(!a)throw new Error("Failed to create levels vertex array");const d=t.createBuffer();if(!d)throw new Error("Failed to create levels vertex buffer");t.bindVertexArray(a),t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t.STATIC_DRAW);const _=t.getAttribLocation(u,"aPos"),E=t.getAttribLocation(u,"aUv");return t.enableVertexAttribArray(_),t.vertexAttribPointer(_,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(E),t.vertexAttribPointer(E,2,t.FLOAT,!1,16,8),t.bindVertexArray(null),{gl:t,program:u,vao:a,vbo:d,textureSource:D(t),uniforms:{uSource:t.getUniformLocation(u,"uSource"),uBlackPoint:t.getUniformLocation(u,"uBlackPoint"),uWhitePoint:t.getUniformLocation(u,"uWhitePoint"),uGamma:t.getUniformLocation(u,"uGamma"),uOutputBlack:t.getUniformLocation(u,"uOutputBlack"),uOutputWhite:t.getUniformLocation(u,"uOutputWhite"),uChannel:t.getUniformLocation(u,"uChannel")}}},B=L({type:"remotion/levels",label:"levels()",documentationLink:"https://www.remotion.dev/docs/effects/levels",calculateKey:e=>{const{channel:t,blackPoint:u,whitePoint:a,gamma:d,outputBlack:_,outputWhite:E}=b(e);return`levels-${t}-${u}-${a}-${d}-${_}-${E}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:e=>(0,P.DS)(e,"levels"),apply:({source:e,width:t,height:u,params:a,state:d,gpuDevice:_})=>{if(!_)throw new Error("A WebGPU device is required for the levels effect");const E=b(a);(0,P.UI)({state:d,source:e,width:t,height:u,device:_,shader:C,uniformData:new Float32Array([E.blackPoint,E.whitePoint,E.gamma,E.outputBlack,E.outputWhite,S.indexOf(E.channel),0,0])})},cleanup:P.Gl}),webgl2:x.Internals.createEffectImplementation({setup:k,apply:({source:e,width:t,height:u,params:a,state:d,flipSourceY:_})=>{const{channel:E,blackPoint:N,whitePoint:W,gamma:I,outputBlack:M,outputWhite:$}=b(a),{gl:i,program:V,textureSource:X,uniforms:g,vao:H}=d;i.viewport(0,0,t,u),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,X),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e),i.useProgram(V),g.uSource&&i.uniform1i(g.uSource,0),g.uBlackPoint&&i.uniform1f(g.uBlackPoint,N),g.uWhitePoint&&i.uniform1f(g.uWhitePoint,W),g.uGamma&&i.uniform1f(g.uGamma,I),g.uOutputBlack&&i.uniform1f(g.uOutputBlack,M),g.uOutputWhite&&i.uniform1f(g.uOutputWhite,$),g.uChannel&&i.uniform1i(g.uChannel,S.indexOf(E)),i.bindVertexArray(H),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:e,program:t,vao:u,vbo:a,textureSource:d})=>{e.deleteTexture(d),e.deleteBuffer(a),e.deleteProgram(t),e.deleteVertexArray(u)}})},schema:f,validateParams:O})}}]);
