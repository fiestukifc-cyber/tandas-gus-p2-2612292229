"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[1868],{9728(K,C,S){S.d(C,{DS:()=>V,Gl:()=>F,JR:()=>X,UI:()=>H,fH:()=>$});var y=new WeakMap,R=new WeakSet,X=({device:n,key:u,create:l})=>{if(R.has(n))throw new Error("Cannot create WebGPU resources with a lost device");let m=y.get(n);if(!m){m=new Map,y.set(n,m);const g=m;n.lost.then(()=>{R.add(n),g.clear(),y.delete(n)})}if(m.has(u))return m.get(u);const D=l();return m.set(u,D),D},$=`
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
`,V=(n,u)=>{const l=n.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${u} effect`);return{context:l,label:u,resources:null}},F=n=>{n.resources?.source?.texture.destroy(),n.resources?.uniforms.destroy(),n.resources?.auxiliary?.texture.destroy(),n.resources=null,n.context.unconfigure()},H=({state:n,source:u,device:l,shader:m,uniformData:D},g=null)=>{const _=g?.sourceFilter??"linear",s=g?.auxiliaryTexture??null,P="displayWidth"in u?u.displayWidth:"videoWidth"in u?u.videoWidth:"naturalWidth"in u?u.naturalWidth:typeof u.width=="number"?u.width:u.width.baseVal.value,I="displayHeight"in u?u.displayHeight:"videoHeight"in u?u.videoHeight:"naturalHeight"in u?u.naturalHeight:typeof u.height=="number"?u.height:u.height.baseVal.value,z=Math.max(16,Math.ceil(D.byteLength/16)*16);if(n.resources&&(n.resources.device!==l||n.resources.shader!==m||n.resources.uniformBufferSize!==z||n.resources.sourceFilter!==_||(n.resources.auxiliary?.width??null)!==(s?.width??null)||(n.resources.auxiliary?.height??null)!==(s?.height??null)||(n.resources.auxiliary?.format??null)!==(s?.format??null))&&F(n),!n.resources){const E=navigator.gpu.getPreferredCanvasFormat();n.context.configure({device:l,format:E,alphaMode:"premultiplied"});const w=X({device:l,key:JSON.stringify(["single-pass",m,E,_,s?.format??null]),create:()=>{const e=l.createShaderModule({code:m,label:n.label}),t=l.createBindGroupLayout({entries:[...s?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:s.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),i=l.createRenderPipeline({label:n.label,layout:l.createPipelineLayout({bindGroupLayouts:[t]}),vertex:{module:e,entryPoint:"vertex"},fragment:{module:e,entryPoint:"fragment",targets:[{format:E}]},primitive:{topology:"triangle-list"}}),o=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:_,minFilter:_});return{pipeline:i,sampler:o,bindGroupLayout:t}}}),k=l.createBuffer({size:z,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Z=s?{texture:l.createTexture({size:[s.width,s.height],format:s.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:s.width,height:s.height,format:s.format,uploadedData:null}:null;n.resources={device:l,shader:m,uniformBufferSize:z,sourceFilter:_,auxiliary:Z,pipeline:w.pipeline,uniforms:k,sampler:w.sampler,bindGroupLayout:w.bindGroupLayout,source:null}}const{resources:d}=n;if(d.source&&(d.source.width!==P||d.source.height!==I)&&(d.source.texture.destroy(),d.source=null),!d.source){const E=l.createTexture({size:[P,I],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),w=l.createBindGroup({layout:d.bindGroupLayout,entries:[...d.auxiliary?[{binding:3,resource:d.auxiliary.texture.createView()}]:[],{binding:0,resource:E.createView()},{binding:1,resource:d.sampler},{binding:2,resource:{buffer:d.uniforms}}]});d.source={texture:E,bindGroup:w,width:P,height:I}}s&&d.auxiliary&&d.auxiliary.uploadedData!==s.data&&(l.queue.writeTexture({texture:d.auxiliary.texture},s.data,{bytesPerRow:s.width*4*s.data.BYTES_PER_ELEMENT},[s.width,s.height]),d.auxiliary.uploadedData=s.data),l.queue.copyExternalImageToTexture({source:u},{texture:d.source.texture,premultipliedAlpha:!0},[P,I]),l.queue.writeBuffer(d.uniforms,0,D);const N=l.createCommandEncoder(),M=N.beginRenderPass({colorAttachments:[{view:n.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});M.setPipeline(d.pipeline),M.setBindGroup(0,d.source.bindGroup),M.draw(3),M.end(),l.queue.submit([N.finish()])}},1868(K,C,S){S.r(C),S.d(C,{lut:()=>Z,lutSchema:()=>N});var y=S(9728),R=S(3947),X=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,$=`#version 300 es
precision highp float;
precision highp sampler3D;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform sampler3D uLut;
uniform int uLutSize;
uniform vec3 uDomainMin;
uniform vec3 uDomainMax;

vec3 sampleLut(vec3 color) {
	vec3 normalizedColor = clamp(
		(color - uDomainMin) / (uDomainMax - uDomainMin),
		vec3(0.0),
		vec3(1.0)
	);
	vec3 position = normalizedColor * float(uLutSize - 1);
	ivec3 lower = ivec3(floor(position));
	ivec3 upper = min(lower + ivec3(1), ivec3(uLutSize - 1));
	vec3 fraction = fract(position);

	vec3 c000 = texelFetch(uLut, ivec3(lower.x, lower.y, lower.z), 0).rgb;
	vec3 c100 = texelFetch(uLut, ivec3(upper.x, lower.y, lower.z), 0).rgb;
	vec3 c010 = texelFetch(uLut, ivec3(lower.x, upper.y, lower.z), 0).rgb;
	vec3 c110 = texelFetch(uLut, ivec3(upper.x, upper.y, lower.z), 0).rgb;
	vec3 c001 = texelFetch(uLut, ivec3(lower.x, lower.y, upper.z), 0).rgb;
	vec3 c101 = texelFetch(uLut, ivec3(upper.x, lower.y, upper.z), 0).rgb;
	vec3 c011 = texelFetch(uLut, ivec3(lower.x, upper.y, upper.z), 0).rgb;
	vec3 c111 = texelFetch(uLut, ivec3(upper.x, upper.y, upper.z), 0).rgb;

	vec3 c00 = mix(c000, c100, fraction.x);
	vec3 c10 = mix(c010, c110, fraction.x);
	vec3 c01 = mix(c001, c101, fraction.x);
	vec3 c11 = mix(c011, c111, fraction.x);
	vec3 c0 = mix(c00, c10, fraction.y);
	vec3 c1 = mix(c01, c11, fraction.y);
	return mix(c0, c1, fraction.z);
}

void main() {
	vec4 sourceColor = texture(uSource, vUv);
	float alpha = sourceColor.a;

	if (alpha <= 0.0) {
		fragColor = vec4(0.0);
		return;
	}

	vec3 straightColor = sourceColor.rgb / alpha;
	vec3 transformedColor = sampleLut(straightColor);
	fragColor = vec4(transformedColor * alpha, alpha);
}
`,{createWebGL2ContextError:V}=R.Internals,F=(e,t,i)=>{const o=e.createShader(t);if(!o)throw new Error("Failed to create LUT shader");if(e.shaderSource(o,i),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){const a=e.getShaderInfoLog(o);throw e.deleteShader(o),new Error(`LUT shader compile failed: ${a??"(no log)"}`)}return o},H=e=>{const t=F(e,e.VERTEX_SHADER,X),i=F(e,e.FRAGMENT_SHADER,$),o=e.createProgram();if(!o)throw new Error("Failed to create LUT shader program");if(e.attachShader(o,t),e.attachShader(o,i),e.linkProgram(o),e.deleteShader(t),e.deleteShader(i),!e.getProgramParameter(o,e.LINK_STATUS)){const a=e.getProgramInfoLog(o);throw e.deleteProgram(o),new Error(`LUT shader link failed: ${a??"(no log)"}`)}return o},n=e=>{const t=e.createTexture();if(!t)throw new Error("Failed to create LUT source texture");return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},u=e=>{const t=e.createTexture();if(!t)throw new Error("Failed to create LUT texture");return e.bindTexture(e.TEXTURE_3D,t),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_3D,null),t},l=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw V("LUT effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const i=H(t),o=t.createVertexArray();if(!o)throw new Error("Failed to create LUT vertex array");const a=t.createBuffer();if(!a)throw new Error("Failed to create LUT vertex buffer");return t.bindVertexArray(o),t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,2,t.FLOAT,!1,16,8),t.bindVertexArray(null),{gl:t,program:i,vao:o,vbo:a,sourceTexture:n(t),lutTexture:u(t),uniforms:{uSource:t.getUniformLocation(i,"uSource"),uLut:t.getUniformLocation(i,"uLut"),uLutSize:t.getUniformLocation(i,"uLutSize"),uDomainMin:t.getUniformLocation(i,"uDomainMin"),uDomainMax:t.getUniformLocation(i,"uDomainMax")},cachedContent:null}},m=({state:e,source:t,width:i,height:o,content:a,parsed:c,flipSourceY:x})=>{const{gl:r,program:h,sourceTexture:L,lutTexture:U,uniforms:T,vao:O}=e;if(e.cachedContent!==a){const p=r.getParameter(r.MAX_3D_TEXTURE_SIZE);if(c.size>p)throw new Error(`LUT_3D_SIZE ${c.size} exceeds this browser's maximum 3D texture size of ${p}`);const f=r.getError();if(f!==r.NO_ERROR)throw new Error(`WebGL error ${f} was present before uploading the 3D LUT texture`);try{r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_3D,U),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage3D(r.TEXTURE_3D,0,r.RGBA16F,c.size,c.size,c.size,0,r.RGBA,r.FLOAT,c.data);const b=r.getError();if(b!==r.NO_ERROR)throw new Error(`Failed to upload the 3D LUT texture (WebGL error ${b})`);e.cachedContent=a}finally{r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x),r.bindTexture(r.TEXTURE_3D,null),r.activeTexture(r.TEXTURE0)}}r.viewport(0,0,i,o),r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,L),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,x),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_3D,U),r.useProgram(h),T.uSource&&r.uniform1i(T.uSource,0),T.uLut&&r.uniform1i(T.uLut,1),T.uLutSize&&r.uniform1i(T.uLutSize,c.size),T.uDomainMin&&r.uniform3f(T.uDomainMin,...c.domainMin),T.uDomainMax&&r.uniform3f(T.uDomainMax,...c.domainMax),r.bindVertexArray(O),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null),r.bindTexture(r.TEXTURE_3D,null),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,null),r.useProgram(null)},D=({gl:e,program:t,vao:i,vbo:o,sourceTexture:a,lutTexture:c})=>{e.deleteTexture(a),e.deleteTexture(c),e.deleteBuffer(o),e.deleteProgram(t),e.deleteVertexArray(i)},g=e=>{let t=!1;for(let i=0;i<e.length;i++){const o=e[i];if(o==='"')t=!t;else if(o==="#"&&!t)return e.slice(0,i)}return e},_=({values:e,lineNumber:t,label:i})=>{if(e.length!==3)throw new TypeError(`Invalid LUT content on line ${t}: ${i} must contain exactly 3 numbers`);const o=e.map(a=>Number(a));if(o.some(a=>!Number.isFinite(a)))throw new TypeError(`Invalid LUT content on line ${t}: ${i} must contain only finite numbers`);return[o[0],o[1],o[2]]},s=new Set(["TITLE","LUT_3D_SIZE","DOMAIN_MIN","DOMAIN_MAX"]),P=e=>{const t=e.replace(/^\uFEFF/,"").split(/\r?\n/);let i=null,o=[0,0,0],a=[1,1,1],c=!1,x=!1,r=!1,h=0,L=!1;for(let p=0;p<t.length;p++){const f=p+1,b=g(t[p]).trim();if(b.length===0)continue;const[v,...A]=b.split(/\s+/);if(v==="LUT_1D_SIZE")throw new TypeError(`Invalid LUT content on line ${f}: 1D LUTs are not supported`);if(s.has(v)){if(L)throw new TypeError(`Invalid LUT content on line ${f}: ${v} must appear before the color data`);if(v==="TITLE"){if(r)throw new TypeError(`Invalid LUT content on line ${f}: TITLE may only be declared once`);r=!0;continue}if(v==="LUT_3D_SIZE"){if(i!==null)throw new TypeError(`Invalid LUT content on line ${f}: LUT_3D_SIZE may only be declared once`);if(A.length!==1)throw new TypeError(`Invalid LUT content on line ${f}: LUT_3D_SIZE must contain exactly one integer`);const G=Number(A[0]);if(!Number.isInteger(G)||G<2||G>256)throw new TypeError(`Invalid LUT content on line ${f}: LUT_3D_SIZE must be an integer from 2 to 256`);i=G;continue}if(v==="DOMAIN_MIN"){if(c)throw new TypeError(`Invalid LUT content on line ${f}: DOMAIN_MIN may only be declared once`);o=_({values:A,lineNumber:f,label:"DOMAIN_MIN"}),c=!0;continue}if(x)throw new TypeError(`Invalid LUT content on line ${f}: DOMAIN_MAX may only be declared once`);a=_({values:A,lineNumber:f,label:"DOMAIN_MAX"}),x=!0;continue}if(/^[A-Z_]/i.test(v))throw new TypeError(`Invalid LUT content on line ${f}: unsupported directive "${v}"`);if(i===null)throw new TypeError(`Invalid LUT content on line ${f}: LUT_3D_SIZE must be declared before the color data`);_({values:[v,...A],lineNumber:f,label:"color row"}),L=!0,h++;const B=i**3;if(h>B)throw new TypeError(`Invalid LUT content: expected ${B} color rows for LUT_3D_SIZE ${i}, but got more`)}if(i===null)throw new TypeError("Invalid LUT content: LUT_3D_SIZE is missing");for(let p=0;p<3;p++)if(o[p]>=a[p])throw new TypeError("Invalid LUT content: DOMAIN_MIN must be smaller than DOMAIN_MAX for every channel");const U=i**3;if(h!==U)throw new TypeError(`Invalid LUT content: expected ${U} color rows for LUT_3D_SIZE ${i}, but got ${h}`);const T=new Float32Array(U*4);let O=0;for(let p=0;p<t.length;p++){const f=g(t[p]).trim();if(f.length===0)continue;const[b,...v]=f.split(/\s+/);if(s.has(b))continue;const[A,B,G]=_({values:[b,...v],lineNumber:p+1,label:"color row"}),W=O*4;T[W]=A,T[W+1]=B,T[W+2]=G,T[W+3]=1,O++}return{size:i,domainMin:o,domainMax:a,data:T}},I=`
${y.fH}
struct Params {domainMin: vec4f, domainMax: vec4f,}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var lut: texture_2d<f32>;
fn lookup(p: vec3u) -> vec3f {
 let size = u32(params.domainMin.w);
 let index = p.x + size * (p.y + size * p.z);
 let width = textureDimensions(lut).x;
 // The WebGL LUT is RGBA16F. Preserve its rounding before interpolation.
 return quantizeToF16(textureLoad(lut, vec2u(index % width, index / width), 0).rgb);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
 if (color.a <= 0.0) { return vec4f(0); }
 let normalized = clamp((color.rgb / color.a - params.domainMin.xyz) / (params.domainMax.xyz - params.domainMin.xyz), vec3f(0), vec3f(1));
 let position = normalized * (params.domainMin.w - 1.0);
 let lower = vec3u(floor(position));
 let upper = min(lower + vec3u(1), vec3u(u32(params.domainMin.w) - 1u));
 let fraction = fract(position);
 let c00 = mix(lookup(lower), lookup(vec3u(upper.x, lower.yz)), fraction.x);
 let c10 = mix(lookup(vec3u(lower.x, upper.y, lower.z)), lookup(vec3u(upper.xy, lower.z)), fraction.x);
 let c01 = mix(lookup(vec3u(lower.xy, upper.z)), lookup(vec3u(upper.x, lower.y, upper.z)), fraction.x);
 let c11 = mix(lookup(vec3u(lower.x, upper.yz)), lookup(upper), fraction.x);
 return vec4f(mix(mix(c00, c10, fraction.y), mix(c01, c11, fraction.y), fraction.z) * color.a, color.a);
}
`,{createEffect:z}=R.Internals,d=`TITLE "Identity"
LUT_3D_SIZE 2

0 0 0
1 0 0
0 1 0
1 1 0
0 0 1
1 0 1
0 1 1
1 1 1`,N={content:{type:"string",default:d,description:"Cube LUT content",keyframable:!1}},M=4,E=new Map,w=e=>{const t=E.get(e);if(t)return E.delete(e),E.set(e,t),t;let i=2166136261,o=5381;for(let c=0;c<e.length;c++){const x=e.charCodeAt(c);i^=x,i=Math.imul(i,16777619),o=Math.imul(o,33)^x}const a={parsed:P(e),effectKey:`lut-${e.length}-${i>>>0}-${o>>>0}`};if(E.set(e,a),E.size>M){const c=E.keys().next().value;c!==void 0&&E.delete(c)}return a},k=e=>{if(e===null||typeof e!="object")throw new TypeError(`LUT effect requires a parameters object, but got ${JSON.stringify(e)}`);if(typeof e.content!="string"||e.content.trim().length===0)throw new TypeError(`"content" must be a non-empty string, but got ${JSON.stringify(e.content)}`);w(e.content)},Z=z({type:"remotion/lut",label:"lut()",documentationLink:"https://www.remotion.dev/docs/effects/lut",calculateKey:e=>w(e.content).effectKey,implementations:{webgpu:R.Internals.createEffectImplementation({setup:e=>({...(0,y.DS)(e,"lut"),cached:null}),apply:({source:e,width:t,height:i,params:o,state:a,gpuDevice:c})=>{if(!c)throw new Error("A WebGPU device is required for the LUT effect");const x=c,{parsed:r}=w(o.content),h=Math.min(r.size*r.size,x.limits.maxTextureDimension2D),L=Math.ceil(r.size**3/h);if(L>x.limits.maxTextureDimension2D)throw new Error(`LUT_3D_SIZE ${r.size} exceeds this browser's maximum LUT texture size`);if(a.cached?.content!==o.content||a.cached.width!==h){const U=new Float32Array(h*L*4);U.set(r.data),a.cached={content:o.content,data:U,width:h,height:L}}(0,y.UI)({state:a,source:e,width:t,height:i,device:x,shader:I,uniformData:new Float32Array([...r.domainMin,r.size,...r.domainMax,0])},{sourceFilter:null,auxiliaryTexture:{data:a.cached.data,width:h,height:L,format:"rgba32float"}})},cleanup:y.Gl}),webgl2:R.Internals.createEffectImplementation({setup:l,apply:({source:e,width:t,height:i,params:o,state:a,flipSourceY:c})=>{m({state:a,source:e,width:t,height:i,content:o.content,parsed:w(o.content).parsed,flipSourceY:c})},cleanup:D})},schema:N,validateParams:k})}}]);
