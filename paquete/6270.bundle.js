"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[6270],{4075(O,P,g){g.d(P,{b3:()=>_,c1:()=>b,db:()=>h,fX:()=>R,gu:()=>x});var h=(u,m)=>{if(u===null||typeof u!="object")throw new TypeError(`${m} effect requires a parameters object, but got ${JSON.stringify(u)}`)},b=(u,m)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${m}" must be a finite number, but got ${JSON.stringify(u)}`)},_=(u,m)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${m}" must be a non-empty string, but got ${JSON.stringify(u)}`)},x=(u,m)=>{u!==void 0&&_(u,m)},R=(u,m)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${m}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(O,P,g){g.d(P,{DS:()=>R,Gl:()=>u,JR:()=>_,UI:()=>m,fH:()=>x});var h=new WeakMap,b=new WeakSet,_=({device:i,key:o,create:n})=>{if(b.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let p=h.get(i);if(!p){p=new Map,h.set(i,p);const w=p;i.lost.then(()=>{b.add(i),w.clear(),h.delete(i)})}if(p.has(o))return p.get(o);const y=n();return p.set(o,y),y},x=`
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
`,R=(i,o)=>{const n=i.getContext("webgpu");if(!n)throw new Error(`WebGPU is not available for the ${o} effect`);return{context:n,label:o,resources:null}},u=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},m=({state:i,source:o,device:n,shader:p,uniformData:y},w=null)=>{const E=w?.sourceFilter??"linear",t=w?.auxiliaryTexture??null,d="displayWidth"in o?o.displayWidth:"videoWidth"in o?o.videoWidth:"naturalWidth"in o?o.naturalWidth:typeof o.width=="number"?o.width:o.width.baseVal.value,v="displayHeight"in o?o.displayHeight:"videoHeight"in o?o.videoHeight:"naturalHeight"in o?o.naturalHeight:typeof o.height=="number"?o.height:o.height.baseVal.value,G=Math.max(16,Math.ceil(y.byteLength/16)*16);if(i.resources&&(i.resources.device!==n||i.resources.shader!==p||i.resources.uniformBufferSize!==G||i.resources.sourceFilter!==E||(i.resources.auxiliary?.width??null)!==(t?.width??null)||(i.resources.auxiliary?.height??null)!==(t?.height??null)||(i.resources.auxiliary?.format??null)!==(t?.format??null))&&u(i),!i.resources){const U=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:n,format:U,alphaMode:"premultiplied"});const L=_({device:n,key:JSON.stringify(["single-pass",p,U,E,t?.format??null]),create:()=>{const e=n.createShaderModule({code:p,label:i.label}),f=n.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),s=n.createRenderPipeline({label:i.label,layout:n.createPipelineLayout({bindGroupLayouts:[f]}),vertex:{module:e,entryPoint:"vertex"},fragment:{module:e,entryPoint:"fragment",targets:[{format:U}]},primitive:{topology:"triangle-list"}}),c=n.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:E,minFilter:E});return{pipeline:s,sampler:c,bindGroupLayout:f}}}),B=n.createBuffer({size:G,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),r=t?{texture:n.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;i.resources={device:n,shader:p,uniformBufferSize:G,sourceFilter:E,auxiliary:r,pipeline:L.pipeline,uniforms:B,sampler:L.sampler,bindGroupLayout:L.bindGroupLayout,source:null}}const{resources:l}=i;if(l.source&&(l.source.width!==d||l.source.height!==v)&&(l.source.texture.destroy(),l.source=null),!l.source){const U=n.createTexture({size:[d,v],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),L=n.createBindGroup({layout:l.bindGroupLayout,entries:[...l.auxiliary?[{binding:3,resource:l.auxiliary.texture.createView()}]:[],{binding:0,resource:U.createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:l.uniforms}}]});l.source={texture:U,bindGroup:L,width:d,height:v}}t&&l.auxiliary&&l.auxiliary.uploadedData!==t.data&&(n.queue.writeTexture({texture:l.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),l.auxiliary.uploadedData=t.data),n.queue.copyExternalImageToTexture({source:o},{texture:l.source.texture,premultipliedAlpha:!0},[d,v]),n.queue.writeBuffer(l.uniforms,0,y);const N=n.createCommandEncoder(),D=N.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});D.setPipeline(l.pipeline),D.setBindGroup(0,l.source.bindGroup),D.draw(3),D.end(),n.queue.submit([N.finish()])}},8197(O,P,g){g.d(P,{$j:()=>_,FC:()=>o,HQ:()=>R,J:()=>m,Oj:()=>w,PQ:()=>b,XP:()=>p,Xb:()=>i,cz:()=>y,n7:()=>x,y0:()=>u,yk:()=>n,zp:()=>E});var h=g(4075),b=1,_=0,x=0,R={type:"number",min:0,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:b,description:"Amount",hiddenFromList:!1},m={type:"number",min:-1,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:x,description:"Degrees"},o=(t,d)=>{t!==void 0&&(0,h.c1)(t,d)},n=(t,d)=>{if(t<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(t)}`)},p=(t,d)=>{if(t<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(t)}`)},y=(t,d)=>{if(t<-1)throw new TypeError(`"${d}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(t)}`)},w=t=>Math.max(0,Math.min(255,t)),E=(t,d)=>{t.clearRect(0,0,1,1),t.fillStyle=d,t.fillRect(0,0,1,1);const{data:v}=t.getImageData(0,0,1,1);return[v[0],v[1],v[2],v[3]]}},6270(O,P,g){g.r(P),g.d(P,{venetianBlinds:()=>B,venetianBlindsSchema:()=>p});var h=g(9728),b=g(8197),_=g(4075),x=g(3947),{createEffect:R,createWebGL2ContextError:u}=x.Internals,m=["vertical","horizontal"],i=.5,o="vertical",n=12,p={progress:{type:"number",min:0,max:1,step:.01,default:i,description:"Progress",hiddenFromList:!1},direction:{type:"enum",variants:{vertical:{},horizontal:{}},default:o,description:"Direction"},slats:{type:"number",min:1,max:100,step:1,integer:!0,default:n,description:"Slats",hiddenFromList:!1}},y=r=>r.length===2?`"${r[0]}" or "${r[1]}"`:`${r.slice(0,-1).map(e=>`"${e}"`).join(", ")} or "${r[r.length-1]}"`,w=(r,e,f)=>{if(r!==void 0&&!f.includes(r))throw new TypeError(`"${e}" must be ${y(f)}, but got ${JSON.stringify(r)}`)},E=r=>({progress:r.progress??i,direction:r.direction??o,slats:r.slats??n}),t=(r,e)=>{if(!Number.isInteger(r))throw new TypeError(`"${e}" must be an integer, but got ${JSON.stringify(r)}`);if(r<1)throw new TypeError(`"${e}" must be >= 1, but got ${JSON.stringify(r)}`)},d=r=>{(0,_.db)(r,"Venetian blinds"),(0,b.FC)(r.progress,"progress"),(0,b.FC)(r.slats,"slats"),w(r.direction,"direction",m);const e=E(r);(0,b.yk)(e.progress,"progress"),t(e.slats,"slats")},v=`#version 300 es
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
uniform float uProgress;
uniform int uDirection;
uniform float uSlats;

float maskValue(float distanceToCenter, float progress) {
	float p = clamp(progress, 0.0, 1.0);

	if (p <= 0.000001) {
		return 0.0;
	}

	if (p >= 0.999999) {
		return 1.0;
	}

	return step(distanceToCenter, p);
}

void main() {
	vec4 source = texture(uSource, vUv);
	float axis = uDirection == 0 ? vUv.x : vUv.y;
	float local = fract(axis * max(uSlats, 1.0));
	float distanceToCenter = abs(local - 0.5) * 2.0;
	float mask = maskValue(distanceToCenter, uProgress);

	fragColor = vec4(source.rgb * mask, source.a * mask);
}
`,l=(r,e,f)=>{const s=r.createShader(e);if(!s)throw new Error("Failed to create WebGL shader");if(r.shaderSource(s,f),r.compileShader(s),!r.getShaderParameter(s,r.COMPILE_STATUS)){const c=r.getShaderInfoLog(s);throw r.deleteShader(s),new Error(`Venetian blinds shader compile failed: ${c??"(no log)"}`)}return s},N=(r,e,f)=>{const s=r.createProgram();if(!s)throw new Error("Failed to create WebGL program");if(r.attachShader(s,e),r.attachShader(s,f),r.linkProgram(s),!r.getProgramParameter(s,r.LINK_STATUS)){const c=r.getProgramInfoLog(s);throw r.deleteProgram(s),new Error(`Venetian blinds program link failed: ${c??"(no log)"}`)}return s},D=r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw u("venetian blinds effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const f=l(e,e.VERTEX_SHADER,v),s=l(e,e.FRAGMENT_SHADER,G),c=N(e,f,s);e.deleteShader(f),e.deleteShader(s);const A=e.createVertexArray();if(!A)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(A);const S=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),a=e.createBuffer();if(!a)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,S,e.STATIC_DRAW);const I=e.getAttribLocation(c,"aPos"),F=e.getAttribLocation(c,"aUv");e.enableVertexAttribArray(I),e.vertexAttribPointer(I,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(F),e.vertexAttribPointer(F,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const T=e.createTexture();if(!T)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,T),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:c,vao:A,vbo:a,texture:T,uniforms:{uSource:e.getUniformLocation(c,"uSource"),uProgress:e.getUniformLocation(c,"uProgress"),uDirection:e.getUniformLocation(c,"uDirection"),uSlats:e.getUniformLocation(c,"uSlats")}}},U=r=>{switch(r){case"vertical":return 0;case"horizontal":return 1;default:return r}},L=`
${h.fH}
struct Params { controls: vec4f, }
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
	let axis = select(input.uv.x, 1.0 - input.uv.y, params.controls.y != 0.0);
	let local = fract(axis * max(params.controls.z, 1.0));
	let distanceToCenter = abs(local - 0.5) * 2.0;
	let progress = clamp(params.controls.x, 0.0, 1.0);
	if (progress <= 0.000001) { return vec4f(0); }
	if (progress >= 0.999999) { return color; }
	return color * step(distanceToCenter, progress);
}
`,B=R({type:"dev.remotion.effects.venetianBlinds",label:"venetianBlinds()",documentationLink:"https://www.remotion.dev/docs/effects/venetian-blinds",calculateKey:r=>{const e=E(r);return`venetian-blinds-${e.progress}-${e.direction}-${e.slats}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:r=>(0,h.DS)(r,"venetian-blinds"),apply:({source:r,width:e,height:f,params:s,state:c,gpuDevice:A})=>{if(!A)throw new Error("A WebGPU device is required for the venetian-blinds effect");const S=E(s);(0,h.UI)({source:r,width:e,height:f,state:c,device:A,shader:L,uniformData:new Float32Array([S.progress,S.direction==="vertical"?0:1,S.slats,0])})},cleanup:h.Gl}),webgl2:x.Internals.createEffectImplementation({setup:r=>D(r),apply:({source:r,width:e,height:f,params:s,state:c,flipSourceY:A})=>{const S=E(s),{gl:a,program:I,texture:F,uniforms:T,vao:C}=c;a.viewport(0,0,e,f),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,F),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,A),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r),a.useProgram(I),T.uSource&&a.uniform1i(T.uSource,0),T.uProgress&&a.uniform1f(T.uProgress,S.progress),T.uDirection&&a.uniform1i(T.uDirection,U(S.direction)),T.uSlats&&a.uniform1f(T.uSlats,S.slats),a.bindVertexArray(C),a.drawArrays(a.TRIANGLE_STRIP,0,4),a.bindVertexArray(null),a.bindTexture(a.TEXTURE_2D,null),a.useProgram(null)},cleanup:({gl:r,program:e,vao:f,vbo:s,texture:c})=>{r.deleteTexture(c),r.deleteBuffer(s),r.deleteProgram(e),r.deleteVertexArray(f)}})},schema:p,validateParams:d})}}]);
