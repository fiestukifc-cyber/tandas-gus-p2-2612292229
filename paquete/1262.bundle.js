"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[1262],{4075(D,S,h){h.d(S,{b3:()=>b,c1:()=>p,db:()=>g,fX:()=>R,gu:()=>x});var g=(l,m)=>{if(l===null||typeof l!="object")throw new TypeError(`${m} effect requires a parameters object, but got ${JSON.stringify(l)}`)},p=(l,m)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${m}" must be a finite number, but got ${JSON.stringify(l)}`)},b=(l,m)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${m}" must be a non-empty string, but got ${JSON.stringify(l)}`)},x=(l,m)=>{l!==void 0&&b(l,m)},R=(l,m)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${m}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(D,S,h){h.d(S,{DS:()=>R,Gl:()=>l,JR:()=>b,UI:()=>m,fH:()=>x});var g=new WeakMap,p=new WeakSet,b=({device:i,key:s,create:u})=>{if(p.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let d=g.get(i);if(!d){d=new Map,g.set(i,d);const P=d;i.lost.then(()=>{p.add(i),P.clear(),g.delete(i)})}if(d.has(s))return d.get(s);const v=u();return d.set(s,v),v},x=`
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
`,R=(i,s)=>{const u=i.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${s} effect`);return{context:u,label:s,resources:null}},l=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},m=({state:i,source:s,device:u,shader:d,uniformData:v},P=null)=>{const T=P?.sourceFilter??"linear",t=P?.auxiliaryTexture??null,c="displayWidth"in s?s.displayWidth:"videoWidth"in s?s.videoWidth:"naturalWidth"in s?s.naturalWidth:typeof s.width=="number"?s.width:s.width.baseVal.value,E="displayHeight"in s?s.displayHeight:"videoHeight"in s?s.videoHeight:"naturalHeight"in s?s.naturalHeight:typeof s.height=="number"?s.height:s.height.baseVal.value,L=Math.max(16,Math.ceil(v.byteLength/16)*16);if(i.resources&&(i.resources.device!==u||i.resources.shader!==d||i.resources.uniformBufferSize!==L||i.resources.sourceFilter!==T||(i.resources.auxiliary?.width??null)!==(t?.width??null)||(i.resources.auxiliary?.height??null)!==(t?.height??null)||(i.resources.auxiliary?.format??null)!==(t?.format??null))&&l(i),!i.resources){const n=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:u,format:n,alphaMode:"premultiplied"});const o=b({device:u,key:JSON.stringify(["single-pass",d,n,T,t?.format??null]),create:()=>{const a=u.createShaderModule({code:d,label:i.label}),U=u.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),A=u.createRenderPipeline({label:i.label,layout:u.createPipelineLayout({bindGroupLayouts:[U]}),vertex:{module:a,entryPoint:"vertex"},fragment:{module:a,entryPoint:"fragment",targets:[{format:n}]},primitive:{topology:"triangle-list"}}),w=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:T,minFilter:T});return{pipeline:A,sampler:w,bindGroupLayout:U}}}),_=u.createBuffer({size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),y=t?{texture:u.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;i.resources={device:u,shader:d,uniformBufferSize:L,sourceFilter:T,auxiliary:y,pipeline:o.pipeline,uniforms:_,sampler:o.sampler,bindGroupLayout:o.bindGroupLayout,source:null}}const{resources:r}=i;if(r.source&&(r.source.width!==c||r.source.height!==E)&&(r.source.texture.destroy(),r.source=null),!r.source){const n=u.createTexture({size:[c,E],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),o=u.createBindGroup({layout:r.bindGroupLayout,entries:[...r.auxiliary?[{binding:3,resource:r.auxiliary.texture.createView()}]:[],{binding:0,resource:n.createView()},{binding:1,resource:r.sampler},{binding:2,resource:{buffer:r.uniforms}}]});r.source={texture:n,bindGroup:o,width:c,height:E}}t&&r.auxiliary&&r.auxiliary.uploadedData!==t.data&&(u.queue.writeTexture({texture:r.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),r.auxiliary.uploadedData=t.data),u.queue.copyExternalImageToTexture({source:s},{texture:r.source.texture,premultipliedAlpha:!0},[c,E]),u.queue.writeBuffer(r.uniforms,0,v);const e=u.createCommandEncoder(),f=e.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});f.setPipeline(r.pipeline),f.setBindGroup(0,r.source.bindGroup),f.draw(3),f.end(),u.queue.submit([e.finish()])}},8197(D,S,h){h.d(S,{$j:()=>b,FC:()=>s,HQ:()=>R,J:()=>m,Oj:()=>P,PQ:()=>p,XP:()=>d,Xb:()=>i,cz:()=>v,n7:()=>x,y0:()=>l,yk:()=>u,zp:()=>T});var g=h(4075),p=1,b=0,x=0,R={type:"number",min:0,max:1,step:.01,default:p,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:p,description:"Amount",hiddenFromList:!1},m={type:"number",min:-1,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:x,description:"Degrees"},s=(t,c)=>{t!==void 0&&(0,g.c1)(t,c)},u=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},d=(t,c)=>{if(t<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(t)}`)},v=(t,c)=>{if(t<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(t)}`)},P=t=>Math.max(0,Math.min(255,t)),T=(t,c)=>{t.clearRect(0,0,1,1),t.fillStyle=c,t.fillRect(0,0,1,1);const{data:E}=t.getImageData(0,0,1,1);return[E[0],E[1],E[2],E[3]]}},1262(D,S,h){h.r(S),h.d(S,{speckle:()=>L});var g=h(9728),p=h(8197),b=h(4075),x=h(3947),R=`
${g.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { size: vec2f, density: f32, radius: f32, randomness: f32, }

fn hash21(p: vec2f) -> f32 {
  var p3 = fract(p.xyx * vec3f(443.8975, 397.2973, 491.1871));
  p3 += vec3f(dot(p3, p3.yzx + vec3f(19.19)));
  return fract((p3.x + p3.y) * p3.z);
}

fn hash22(p: vec2f) -> vec2f { return vec2f(hash21(p + vec2f(17.13)), hash21(p + vec2f(83.71))); }
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
  if (params.density <= 0.0 || params.radius <= 0.0) { return color; }
  let fragPos = vec2f(input.uv.x, 1.0 - input.uv.y) * params.size;
  let cellSize = max(params.radius * 2.5, 1.0);
  let baseCell = floor(fragPos / cellSize);
  var hole = 0.0;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let cell = baseCell + vec2f(f32(x), f32(y));
      if (hash21(cell) <= params.density) {
        let randomOffset = (hash22(cell + vec2f(11.7)) - vec2f(0.5)) * params.randomness;
        let center = (cell + vec2f(0.5) + randomOffset) * cellSize;
        let variation = mix(1.0, 0.35 + hash21(cell + vec2f(29.43)) * 0.65, params.randomness);
        let radius = params.radius * 0.5 * variation;
        let edge = min(1.0, max(radius * 0.5, 0.35));
        hole = max(hole, 1.0 - smoothstep(radius - edge, radius + edge, length(fragPos - center)));
      }
    }
  }
  return color * (1.0 - clamp(hole, 0.0, 1.0));
}

`,{createEffect:l,createWebGL2ContextError:m}=x.Internals,i=.08,s=4,u=1,d={density:{type:"number",min:0,max:1,step:.01,default:i,description:"Density",hiddenFromList:!1},size:{type:"number",min:0,max:50,step:.1,default:s,description:"Size",hiddenFromList:!1},randomness:{type:"number",min:0,max:1,step:.01,default:u,description:"Randomness",hiddenFromList:!1}},v=r=>({density:r.density??i,size:r.size??s,randomness:r.randomness??u}),P=r=>{(0,b.db)(r,"Speckle"),(0,p.FC)(r.density,"density"),(0,p.FC)(r.size,"size"),(0,p.FC)(r.randomness,"randomness");const e=v(r);(0,p.yk)(e.density,"density"),(0,p.XP)(e.size,"size"),(0,p.yk)(e.randomness,"randomness")},T=`#version 300 es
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
uniform vec2 uResolution;
uniform float uDensity;
uniform float uSize;
uniform float uRandomness;

float hash21(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * vec3(443.8975, 397.2973, 491.1871));
	p3 += dot(p3, p3.yzx + 19.19);
	return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
	return vec2(hash21(p + 17.13), hash21(p + 83.71));
}

void main() {
	vec4 color = texture(uSource, vUv);

	if (uDensity <= 0.0 || uSize <= 0.0) {
		fragColor = color;
		return;
	}

	vec2 fragPos = vUv * uResolution;
	float cellSize = max(uSize * 2.5, 1.0);
	vec2 baseCell = floor(fragPos / cellSize);
	float hole = 0.0;

	for (int y = -1; y <= 1; y++) {
		for (int x = -1; x <= 1; x++) {
			vec2 cell = baseCell + vec2(float(x), float(y));
			float chance = hash21(cell);

			if (chance <= uDensity) {
				vec2 randomOffset = (hash22(cell + 11.7) - 0.5) * uRandomness;
				vec2 center = (cell + 0.5 + randomOffset) * cellSize;
				float sizeVariation = mix(1.0, 0.35 + hash21(cell + 29.43) * 0.65, uRandomness);
				float radius = uSize * 0.5 * sizeVariation;
				float edge = min(1.0, max(radius * 0.5, 0.35));
				float coverage = 1.0 - smoothstep(radius - edge, radius + edge, length(fragPos - center));
				hole = max(hole, coverage);
			}
		}
	}

	fragColor = color * (1.0 - clamp(hole, 0.0, 1.0));
}
`,c=(r,e,f)=>{const n=r.createShader(e);if(!n)throw new Error("Failed to create WebGL shader");if(r.shaderSource(n,f),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS)){const o=r.getShaderInfoLog(n);throw r.deleteShader(n),new Error(`Speckle shader compile failed: ${o??"(no log)"}`)}return n},E=(r,e,f)=>{const n=r.createProgram();if(!n)throw new Error("Failed to create WebGL program");if(r.attachShader(n,e),r.attachShader(n,f),r.linkProgram(n),!r.getProgramParameter(n,r.LINK_STATUS)){const o=r.getProgramInfoLog(n);throw r.deleteProgram(n),new Error(`Speckle program link failed: ${o??"(no log)"}`)}return n},L=l({type:"dev.remotion.effects.speckle",label:"speckle()",documentationLink:"https://www.remotion.dev/docs/effects/speckle",calculateKey:r=>{const e=v(r);return`speckle-${e.density}-${e.size}-${e.randomness}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:r=>(0,g.DS)(r,"speckle"),apply:({source:r,width:e,height:f,params:n,state:o,gpuDevice:_})=>{if(!_)throw new Error("A WebGPU device is required for the speckle effect");const y=v(n),a=new Float32Array([e,f,y.density,y.size,y.randomness,0,0,0]);(0,g.UI)({state:o,source:r,width:e,height:f,device:_,shader:R,uniformData:a})},cleanup:g.Gl}),webgl2:x.Internals.createEffectImplementation({setup:r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw m("speckle effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const f=c(e,e.VERTEX_SHADER,T),n=c(e,e.FRAGMENT_SHADER,t),o=E(e,f,n);e.deleteShader(f),e.deleteShader(n);const _=e.createVertexArray();if(!_)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(_);const y=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),a=e.createBuffer();if(!a)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,y,e.STATIC_DRAW);const U=e.getAttribLocation(o,"aPos"),A=e.getAttribLocation(o,"aUv");e.enableVertexAttribArray(U),e.vertexAttribPointer(U,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(A),e.vertexAttribPointer(A,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const w=e.createTexture();if(!w)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:o,vao:_,vbo:a,texture:w,uSource:e.getUniformLocation(o,"uSource"),uResolution:e.getUniformLocation(o,"uResolution"),uDensity:e.getUniformLocation(o,"uDensity"),uSize:e.getUniformLocation(o,"uSize"),uRandomness:e.getUniformLocation(o,"uRandomness")}},apply:({source:r,width:e,height:f,params:n,state:o,flipSourceY:_})=>{const y=v(n),{gl:a,program:U,vao:A,texture:w}=o;a.viewport(0,0,e,f),a.bindFramebuffer(a.FRAMEBUFFER,null),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(U),a.bindVertexArray(A),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,w),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,_),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r),o.uSource&&a.uniform1i(o.uSource,0),o.uResolution&&a.uniform2f(o.uResolution,e,f),o.uDensity&&a.uniform1f(o.uDensity,y.density),o.uSize&&a.uniform1f(o.uSize,y.size),o.uRandomness&&a.uniform1f(o.uRandomness,y.randomness),a.drawArrays(a.TRIANGLE_STRIP,0,4),a.bindVertexArray(null),a.bindTexture(a.TEXTURE_2D,null),a.useProgram(null)},cleanup:({gl:r,program:e,vao:f,vbo:n,texture:o})=>{r.deleteBuffer(n),r.deleteProgram(e),r.deleteVertexArray(f),r.deleteTexture(o)}})},schema:d,validateParams:P})}}]);
