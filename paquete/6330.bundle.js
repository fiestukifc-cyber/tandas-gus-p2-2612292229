"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[6330],{4075(M,w,v){v.d(w,{b3:()=>h,c1:()=>x,db:()=>b,fX:()=>_,gu:()=>E});var b=(c,n)=>{if(c===null||typeof c!="object")throw new TypeError(`${n} effect requires a parameters object, but got ${JSON.stringify(c)}`)},x=(c,n)=>{if(typeof c!="number"||!Number.isFinite(c))throw new TypeError(`"${n}" must be a finite number, but got ${JSON.stringify(c)}`)},h=(c,n)=>{if(typeof c!="string"||c.length===0)throw new TypeError(`"${n}" must be a non-empty string, but got ${JSON.stringify(c)}`)},E=(c,n)=>{c!==void 0&&h(c,n)},_=(c,n)=>{if(c!==void 0&&typeof c!="boolean")throw new TypeError(`"${n}" must be a boolean, but got ${JSON.stringify(c)}`)}},9728(M,w,v){v.d(w,{DS:()=>_,Gl:()=>c,JR:()=>h,UI:()=>n,fH:()=>E});var b=new WeakMap,x=new WeakSet,h=({device:r,key:i,create:a})=>{if(x.has(r))throw new Error("Cannot create WebGPU resources with a lost device");let e=b.get(r);if(!e){e=new Map,b.set(r,e);const m=e;r.lost.then(()=>{x.add(r),m.clear(),b.delete(r)})}if(e.has(i))return e.get(i);const o=a();return e.set(i,o),o},E=`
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
`,_=(r,i)=>{const a=r.getContext("webgpu");if(!a)throw new Error(`WebGPU is not available for the ${i} effect`);return{context:a,label:i,resources:null}},c=r=>{r.resources?.source?.texture.destroy(),r.resources?.uniforms.destroy(),r.resources?.auxiliary?.texture.destroy(),r.resources=null,r.context.unconfigure()},n=({state:r,source:i,device:a,shader:e,uniformData:o},m=null)=>{const y=m?.sourceFilter??"linear",t=m?.auxiliaryTexture??null,f="displayWidth"in i?i.displayWidth:"videoWidth"in i?i.videoWidth:"naturalWidth"in i?i.naturalWidth:typeof i.width=="number"?i.width:i.width.baseVal.value,p="displayHeight"in i?i.displayHeight:"videoHeight"in i?i.videoHeight:"naturalHeight"in i?i.naturalHeight:typeof i.height=="number"?i.height:i.height.baseVal.value,S=Math.max(16,Math.ceil(o.byteLength/16)*16);if(r.resources&&(r.resources.device!==a||r.resources.shader!==e||r.resources.uniformBufferSize!==S||r.resources.sourceFilter!==y||(r.resources.auxiliary?.width??null)!==(t?.width??null)||(r.resources.auxiliary?.height??null)!==(t?.height??null)||(r.resources.auxiliary?.format??null)!==(t?.format??null))&&c(r),!r.resources){const g=navigator.gpu.getPreferredCanvasFormat();r.context.configure({device:a,format:g,alphaMode:"premultiplied"});const U=h({device:a,key:JSON.stringify(["single-pass",e,g,y,t?.format??null]),create:()=>{const d=a.createShaderModule({code:e,label:r.label}),P=a.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),T=a.createRenderPipeline({label:r.label,layout:a.createPipelineLayout({bindGroupLayouts:[P]}),vertex:{module:d,entryPoint:"vertex"},fragment:{module:d,entryPoint:"fragment",targets:[{format:g}]},primitive:{topology:"triangle-list"}}),A=a.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:T,sampler:A,bindGroupLayout:P}}}),R=a.createBuffer({size:S,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),D=t?{texture:a.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;r.resources={device:a,shader:e,uniformBufferSize:S,sourceFilter:y,auxiliary:D,pipeline:U.pipeline,uniforms:R,sampler:U.sampler,bindGroupLayout:U.bindGroupLayout,source:null}}const{resources:s}=r;if(s.source&&(s.source.width!==f||s.source.height!==p)&&(s.source.texture.destroy(),s.source=null),!s.source){const g=a.createTexture({size:[f,p],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),U=a.createBindGroup({layout:s.bindGroupLayout,entries:[...s.auxiliary?[{binding:3,resource:s.auxiliary.texture.createView()}]:[],{binding:0,resource:g.createView()},{binding:1,resource:s.sampler},{binding:2,resource:{buffer:s.uniforms}}]});s.source={texture:g,bindGroup:U,width:f,height:p}}t&&s.auxiliary&&s.auxiliary.uploadedData!==t.data&&(a.queue.writeTexture({texture:s.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),s.auxiliary.uploadedData=t.data),a.queue.copyExternalImageToTexture({source:i},{texture:s.source.texture,premultipliedAlpha:!0},[f,p]),a.queue.writeBuffer(s.uniforms,0,o);const u=a.createCommandEncoder(),l=u.beginRenderPass({colorAttachments:[{view:r.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});l.setPipeline(s.pipeline),l.setBindGroup(0,s.source.bindGroup),l.draw(3),l.end(),a.queue.submit([u.finish()])}},6359(M,w,v){v.d(w,{CT:()=>_,ww:()=>c,yc:()=>E,zE:()=>h});var b=v(3947),x=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,h=(n,r,i,a)=>{const e=n.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw b.Internals.createWebGL2ContextError(`${i} effect`);e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const o=[],m=e.createProgram(),y=e.createVertexArray(),t=e.createBuffer(),f=e.createTexture();try{if(!m||!y||!t||!f)throw new Error(`Could not allocate ${i} WebGL resources`);for(const[p,S]of[[e.VERTEX_SHADER,x],[e.FRAGMENT_SHADER,r]]){const s=e.createShader(p);if(!s)throw new Error(`Could not create ${i} shader`);if(o.push(s),e.shaderSource(s,S),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS))throw new Error(`${i} shader compile failed: ${e.getShaderInfoLog(s)}`);e.attachShader(m,s)}if(e.linkProgram(m),!e.getProgramParameter(m,e.LINK_STATUS))throw new Error(`${i} program link failed: ${e.getProgramInfoLog(m)}`);return e.bindVertexArray(y),e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,16,8),e.bindVertexArray(null),e.bindTexture(e.TEXTURE_2D,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:m,vao:y,vbo:t,texture:f,uniforms:Object.fromEntries(["uSource",...a].map(p=>[p,e.getUniformLocation(m,p)]))}}catch(p){throw e.deleteTexture(f),e.deleteBuffer(t),e.deleteVertexArray(y),e.deleteProgram(m),p}finally{for(const p of o)e.deleteShader(p)}},E=({state:n,source:r,width:i,height:a,flipSourceY:e})=>{const{gl:o,program:m,texture:y,vao:t,uniforms:f}=n;o.viewport(0,0,i,a),o.bindFramebuffer(o.FRAMEBUFFER,null),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,y),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,e),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r),o.useProgram(m),o.uniform1i(f.uSource,0),o.bindVertexArray(t)},_=({gl:n})=>{n.drawArrays(n.TRIANGLE_STRIP,0,4),n.bindVertexArray(null),n.bindTexture(n.TEXTURE_2D,null),n.useProgram(null)},c=({gl:n,program:r,vao:i,vbo:a,texture:e})=>{n.deleteTexture(e),n.deleteBuffer(a),n.deleteProgram(r),n.deleteVertexArray(i)}},8197(M,w,v){v.d(w,{$j:()=>h,FC:()=>i,HQ:()=>_,J:()=>n,Oj:()=>m,PQ:()=>x,XP:()=>e,Xb:()=>r,cz:()=>o,n7:()=>E,y0:()=>c,yk:()=>a,zp:()=>y});var b=v(4075),x=1,h=0,E=0,_={type:"number",min:0,max:1,step:.01,default:x,description:"Amount",hiddenFromList:!1},c={type:"number",min:0,step:.01,default:x,description:"Amount",hiddenFromList:!1},n={type:"number",min:-1,max:1,step:.01,default:h,description:"Amount",hiddenFromList:!1},r={type:"rotation-degrees",step:1,default:E,description:"Degrees"},i=(t,f)=>{t!==void 0&&(0,b.c1)(t,f)},a=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},e=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`)},o=(t,f)=>{if(t<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},m=t=>Math.max(0,Math.min(255,t)),y=(t,f)=>{t.clearRect(0,0,1,1),t.fillStyle=f,t.fillRect(0,0,1,1);const{data:p}=t.getImageData(0,0,1,1);return[p[0],p[1],p[2],p[3]]}},6330(M,w,v){v.r(w),v.d(w,{magnify:()=>s});var b=v(9728),x=v(6359),h=v(8197),E=v(4075),_=v(3947),c=`#version 300 es
precision highp float;
precision highp int;

in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform vec2 uResolution;
uniform vec2 uCenter;
uniform float uMagnification;
uniform float uSize;
uniform float uFeather;
uniform float uOpacity;
uniform bool uSquare;
uniform int uScaling;
uniform bool uIsolated;

vec4 pixelAt(ivec2 p) {
	if (any(lessThan(p, ivec2(0))) || any(greaterThanEqual(p, textureSize(uSource, 0)))) {
		return vec4(0.0);
	}
	return texelFetch(uSource, p, 0);
}

vec4 cubicWeights(float t) {
	float t2 = t * t;
	float t3 = t2 * t;
	return vec4(-0.5 * t3 + t2 - 0.5 * t,
		1.5 * t3 - 2.5 * t2 + 1.0,
		-1.5 * t3 + 2.0 * t2 + 0.5 * t,
		0.5 * t3 - 0.5 * t2);
}

vec4 sampleMagnified(vec2 uv, vec2 position) {
	vec2 dimensions = vec2(textureSize(uSource, 0));
	vec2 p = uv * dimensions;
	if (uScaling == 0) return pixelAt(ivec2(floor(p)));
	if (uScaling == 2) {
		uvec2 xy = uvec2(floor(position));
		uvec2 h = (xy.x ^ (xy.y + uvec2(1048576u, 2097152u))) * 1664525u + 1013904223u;
		h = (h ^ (h >> 16u)) * 2246822519u;
		vec2 jitter = (vec2(h ^ (h >> 13u)) / 4294967295.0 - 0.5) * max(1.0 - 1.0 / uMagnification, 0.0);
		jitter.y = -jitter.y;
		vec2 q = floor(p) + jitter;
		ivec2 base = ivec2(floor(q));
		vec2 f = fract(q);
		return mix(mix(pixelAt(base), pixelAt(base + ivec2(1, 0)), f.x),
			mix(pixelAt(base + ivec2(0, 1)), pixelAt(base + ivec2(1, 1)), f.x), f.y);
	}
	vec2 q = p - 0.5;
	ivec2 base = ivec2(floor(q));
	vec4 wx = cubicWeights(fract(q.x));
	vec4 wy = cubicWeights(fract(q.y));
	vec4 color = vec4(0.0);
	for (int y = 0; y < 4; y++) {
		for (int x = 0; x < 4; x++) {
			color += pixelAt(base + ivec2(x - 1, y - 1)) * wx[x] * wy[y];
		}
	}
	float alpha = clamp(color.a, 0.0, 1.0);
	return vec4(clamp(color.rgb, vec3(0.0), vec3(alpha)), alpha);
}

void main() {
	vec4 original = texture(uSource, vUv);
	vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
	vec2 offset = (uv - uCenter) * uResolution;
	float distance = uSquare ? max(abs(offset.x), abs(offset.y)) : length(offset);
	float weight = 0.0;
	if (uSize > 0.0) {
		weight = uFeather > 0.0
			? 1.0 - smoothstep(uSize - uFeather, uSize, distance)
			: clamp(uSize - distance + 0.5, 0.0, 1.0);
	}
	weight *= uOpacity;
	if (weight <= 0.0) {
		fragColor = uIsolated ? vec4(0.0) : original;
		return;
	}
	vec2 sourceUv = uCenter + offset / (uResolution * uMagnification);
	vec4 magnified = uMagnification == 1.0 ? original
		: sampleMagnified(vec2(sourceUv.x, 1.0 - sourceUv.y), uv * uResolution);
	fragColor = uIsolated ? magnified * weight : mix(original, magnified, weight);
}
`,n=`
${b.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {
	resolutionAndCenter: vec4f,
	lens: vec4f,
	modes: vec4f,
}

fn pixelAt(p: vec2i) -> vec4f {
	if (any(p < vec2i(0)) || any(p >= vec2i(textureDimensions(source)))) {
		return vec4f(0);
	}
	return textureLoad(source, p, 0);
}

fn cubicWeights(t: f32) -> vec4f {
	let t2 = t * t;
	let t3 = t2 * t;
	return vec4f(-0.5 * t3 + t2 - 0.5 * t,
		1.5 * t3 - 2.5 * t2 + 1.0,
		-1.5 * t3 + 2.0 * t2 + 0.5 * t,
		0.5 * t3 - 0.5 * t2);
}

fn sampleMagnified(uv: vec2f, position: vec2f) -> vec4f {
	let p = uv * vec2f(textureDimensions(source));
	if (params.modes.y == 0) { return pixelAt(vec2i(floor(p))); }
	if (params.modes.y == 2) {
		let xy = vec2u(floor(position));
		var h = (vec2u(xy.x) ^ (vec2u(xy.y) + vec2u(1048576u, 2097152u))) * 1664525u + 1013904223u;
		h = (h ^ (h >> vec2u(16u))) * 2246822519u;
		let jitter = (vec2f(h ^ (h >> vec2u(13u))) / 4294967295.0 - 0.5) * max(1.0 - 1.0 / params.lens.x, 0.0);
		let q = floor(p) + jitter;
		let base = vec2i(floor(q));
		let f = fract(q);
		return mix(mix(pixelAt(base), pixelAt(base + vec2i(1, 0)), f.x),
			mix(pixelAt(base + vec2i(0, 1)), pixelAt(base + vec2i(1, 1)), f.x), f.y);
	}
	let q = p - 0.5;
	let base = vec2i(floor(q));
	let wx = cubicWeights(fract(q.x));
	let wy = cubicWeights(fract(q.y));
	var color = vec4f(0);
	for (var y = 0; y < 4; y++) {
		for (var x = 0; x < 4; x++) {
			color += pixelAt(base + vec2i(x - 1, y - 1)) * wx[x] * wy[y];
		}
	}
	let alpha = clamp(color.a, 0.0, 1.0);
	return vec4f(clamp(color.rgb, vec3f(0), vec3f(alpha)), alpha);
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
	let original = textureSampleLevel(source, sourceSampler, input.uv, 0);
	let resolution = params.resolutionAndCenter.xy;
	let center = params.resolutionAndCenter.zw;
	let offset = (input.uv - center) * resolution;
	let distance = select(length(offset), max(abs(offset.x), abs(offset.y)), params.modes.x == 1);
	let size = params.lens.y;
	let feather = params.lens.z;
	var weight = 0.0;
	if (size > 0) {
		if (feather > 0) {
			weight = 1.0 - smoothstep(size - feather, size, distance);
		} else {
			weight = clamp(size - distance + 0.5, 0.0, 1.0);
		}
	}
	weight *= params.lens.w;
	if (weight <= 0) {
		return select(original, vec4f(0), params.modes.z == 1);
	}
	var magnified = original;
	if (params.lens.x != 1) {
		magnified = sampleMagnified(center + offset / (resolution * params.lens.x), input.uv * resolution);
	}
	return select(mix(original, magnified, weight), magnified * weight, params.modes.z == 1);
}
`,r="circle",i=[.5,.5],a=200,e="none",o=100,m=0,y=1,t="standard",f="normal",p={shape:{type:"enum",variants:{circle:{},square:{}},default:r,description:"Shape"},center:{type:"uv-coordinate",min:0,max:1,step:.01,default:i,description:"Center"},magnification:{type:"number",min:1,max:1e4,step:1,default:a,description:"Magnification (%)",hiddenFromList:!1},link:{type:"enum",variants:{none:{},size:{},"size-and-feather":{}},default:e,description:"Link"},size:{type:"number",min:0,max:4e3,step:1,default:o,description:"Size",hiddenFromList:!1},feather:{type:"number",min:0,max:4e3,step:1,default:m,description:"Feather",hiddenFromList:!1},opacity:{type:"number",min:0,max:1,step:.01,default:y,description:"Opacity",hiddenFromList:!1},scaling:{type:"enum",variants:{standard:{},soft:{},scatter:{}},default:t,description:"Scaling"},blendingMode:{type:"enum",variants:{normal:{},none:{}},default:f,description:"Blending mode"}},S=u=>({shape:u.shape??r,center:u.center??i,magnification:u.magnification??a,link:u.link??e,size:u.size??o,feather:u.feather??m,opacity:u.opacity??y,scaling:u.scaling??t,blendingMode:u.blendingMode??f}),s=_.Internals.createEffect({type:"dev.remotion.effects.magnify",label:"magnify()",documentationLink:"https://www.remotion.dev/docs/effects/magnify",calculateKey:u=>{const l=S(u);return`magnify-${l.shape}-${l.center.join(":")}-${l.magnification}-${l.link}-${l.size}-${l.feather}-${l.opacity}-${l.scaling}-${l.blendingMode}`},implementations:{webgl2:_.Internals.createEffectImplementation({setup:u=>(0,x.zE)(u,c,"magnify",["uResolution","uCenter","uMagnification","uSize","uFeather","uOpacity","uSquare","uScaling","uIsolated"]),apply:({source:u,width:l,height:g,params:U,state:R,flipSourceY:D})=>{const d=S(U),P=d.magnification/100,{gl:T,uniforms:A}=R;(0,x.yc)({state:R,source:u,width:l,height:g,flipSourceY:D}),T.uniform2f(A.uResolution,l,g),T.uniform2f(A.uCenter,d.center[0],d.center[1]),T.uniform1f(A.uMagnification,P),T.uniform1f(A.uSize,d.size*(d.link==="none"?1:P)),T.uniform1f(A.uFeather,d.feather*(d.link==="size-and-feather"?P:1)),T.uniform1f(A.uOpacity,d.opacity),T.uniform1i(A.uSquare,d.shape==="square"?1:0),T.uniform1i(A.uScaling,["standard","soft","scatter"].indexOf(d.scaling)),T.uniform1i(A.uIsolated,d.blendingMode==="none"?1:0),(0,x.CT)(R)},cleanup:x.ww}),webgpu:_.Internals.createEffectImplementation({setup:u=>(0,b.DS)(u,"magnify"),apply:({source:u,width:l,height:g,params:U,state:R,gpuDevice:D})=>{if(!D)throw new Error("A WebGPU device is required for the magnify effect");const d=S(U),P=d.magnification/100;(0,b.UI)({state:R,source:u,width:l,height:g,device:D,shader:n,uniformData:new Float32Array([l,g,d.center[0],d.center[1],P,d.size*(d.link==="none"?1:P),d.feather*(d.link==="size-and-feather"?P:1),d.opacity,d.shape==="square"?1:0,["standard","soft","scatter"].indexOf(d.scaling),d.blendingMode==="none"?1:0,0])})},cleanup:b.Gl})},schema:p,validateParams:u=>{(0,E.db)(u,"Magnify");for(const g of["magnification","size","feather","opacity"])(0,h.FC)(u[g],g);if(u.center!==void 0){if(!Array.isArray(u.center)||u.center.length!==2)throw new TypeError('"center" must be a [number, number] tuple');(0,E.c1)(u.center[0],"center[0]"),(0,E.c1)(u.center[1],"center[1]")}const l=S(u);if((0,h.yk)(l.center[0],"center[0]"),(0,h.yk)(l.center[1],"center[1]"),l.magnification<1||l.magnification>1e4)throw new TypeError('"magnification" must be between 1 and 10000');(0,h.XP)(l.size,"size"),(0,h.XP)(l.feather,"feather"),(0,h.yk)(l.opacity,"opacity");for(const g of["shape","link","scaling","blendingMode"])if(!Object.hasOwn(p[g].variants,l[g]))throw new TypeError(`Invalid "${g}": ${JSON.stringify(l[g])}`)}})}}]);
