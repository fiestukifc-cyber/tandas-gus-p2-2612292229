"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[3240],{4075(I,E,g){g.d(E,{b3:()=>p,c1:()=>x,db:()=>y,fX:()=>b,gu:()=>T});var y=(l,f)=>{if(l===null||typeof l!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(l)}`)},x=(l,f)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(l)}`)},p=(l,f)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(l)}`)},T=(l,f)=>{l!==void 0&&p(l,f)},b=(l,f)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(I,E,g){g.d(E,{DS:()=>b,Gl:()=>l,JR:()=>p,UI:()=>f,fH:()=>T});var y=new WeakMap,x=new WeakSet,p=({device:a,key:s,create:u})=>{if(x.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let m=y.get(a);if(!m){m=new Map,y.set(a,m);const U=m;a.lost.then(()=>{x.add(a),U.clear(),y.delete(a)})}if(m.has(s))return m.get(s);const S=u();return m.set(s,S),S},T=`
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
`,b=(a,s)=>{const u=a.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${s} effect`);return{context:u,label:s,resources:null}},l=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},f=({state:a,source:s,device:u,shader:m,uniformData:S},U=null)=>{const _=U?.sourceFilter??"linear",o=U?.auxiliaryTexture??null,d="displayWidth"in s?s.displayWidth:"videoWidth"in s?s.videoWidth:"naturalWidth"in s?s.naturalWidth:typeof s.width=="number"?s.width:s.width.baseVal.value,v="displayHeight"in s?s.displayHeight:"videoHeight"in s?s.videoHeight:"naturalHeight"in s?s.naturalHeight:typeof s.height=="number"?s.height:s.height.baseVal.value,r=Math.max(16,Math.ceil(S.byteLength/16)*16);if(a.resources&&(a.resources.device!==u||a.resources.shader!==m||a.resources.uniformBufferSize!==r||a.resources.sourceFilter!==_||(a.resources.auxiliary?.width??null)!==(o?.width??null)||(a.resources.auxiliary?.height??null)!==(o?.height??null)||(a.resources.auxiliary?.format??null)!==(o?.format??null))&&l(a),!a.resources){const n=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:u,format:n,alphaMode:"premultiplied"});const i=p({device:u,key:JSON.stringify(["single-pass",m,n,_,o?.format??null]),create:()=>{const R=u.createShaderModule({code:m,label:a.label}),w=u.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),A=u.createRenderPipeline({label:a.label,layout:u.createPipelineLayout({bindGroupLayouts:[w]}),vertex:{module:R,entryPoint:"vertex"},fragment:{module:R,entryPoint:"fragment",targets:[{format:n}]},primitive:{topology:"triangle-list"}}),G=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:_,minFilter:_});return{pipeline:A,sampler:G,bindGroupLayout:w}}}),h=u.createBuffer({size:r,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),P=o?{texture:u.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;a.resources={device:u,shader:m,uniformBufferSize:r,sourceFilter:_,auxiliary:P,pipeline:i.pipeline,uniforms:h,sampler:i.sampler,bindGroupLayout:i.bindGroupLayout,source:null}}const{resources:e}=a;if(e.source&&(e.source.width!==d||e.source.height!==v)&&(e.source.texture.destroy(),e.source=null),!e.source){const n=u.createTexture({size:[d,v],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),i=u.createBindGroup({layout:e.bindGroupLayout,entries:[...e.auxiliary?[{binding:3,resource:e.auxiliary.texture.createView()}]:[],{binding:0,resource:n.createView()},{binding:1,resource:e.sampler},{binding:2,resource:{buffer:e.uniforms}}]});e.source={texture:n,bindGroup:i,width:d,height:v}}o&&e.auxiliary&&e.auxiliary.uploadedData!==o.data&&(u.queue.writeTexture({texture:e.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),e.auxiliary.uploadedData=o.data),u.queue.copyExternalImageToTexture({source:s},{texture:e.source.texture,premultipliedAlpha:!0},[d,v]),u.queue.writeBuffer(e.uniforms,0,S);const c=u.createCommandEncoder(),t=c.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});t.setPipeline(e.pipeline),t.setBindGroup(0,e.source.bindGroup),t.draw(3),t.end(),u.queue.submit([c.finish()])}},7525(I,E,g){g.d(E,{B:()=>T,o:()=>p});var y=g(9728),x=g(8197),p=(b,l)=>{const f=document.createElement("canvas");f.width=1,f.height=1;const a=f.getContext("2d",{willReadFrequently:!0});if(!a)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,y.DS)(b,l),colorContext:a,colors:null}},T=(b,l)=>{const f=JSON.stringify(l);if(b.colors?.key===f)return b.colors.data;const a=new Uint8Array(l.length*4);for(let s=0;s<l.length;s++)a.set((0,x.zp)(b.colorContext,l[s]),s*4);return b.colors={key:f,data:a},a}},8197(I,E,g){g.d(E,{$j:()=>p,FC:()=>s,HQ:()=>b,J:()=>f,Oj:()=>U,PQ:()=>x,XP:()=>m,Xb:()=>a,cz:()=>S,n7:()=>T,y0:()=>l,yk:()=>u,zp:()=>_});var y=g(4075),x=1,p=0,T=0,b={type:"number",min:0,max:1,step:.01,default:x,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:x,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:p,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:T,description:"Degrees"},s=(o,d)=>{o!==void 0&&(0,y.c1)(o,d)},u=(o,d)=>{if(o<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(o)}`)},m=(o,d)=>{if(o<0)throw new TypeError(`"${d}" must be >= 0, but got ${JSON.stringify(o)}`)},S=(o,d)=>{if(o<-1)throw new TypeError(`"${d}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${d}" must be <= 1, but got ${JSON.stringify(o)}`)},U=o=>Math.max(0,Math.min(255,o)),_=(o,d)=>{o.clearRect(0,0,1,1),o.fillStyle=d,o.fillRect(0,0,1,1);const{data:v}=o.getImageData(0,0,1,1);return[v[0],v[1],v[2],v[3]]}},3240(I,E,g){g.r(E),g.d(E,{starburst:()=>v,starburstEffectSchema:()=>u});var y=g(9728),x=g(7525),p=g(3947),T=g(9382),b=`
${y.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var palette: texture_2d<f32>;
struct Params {
 geometry: vec4f,
 values: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}
fn glslModulo(value: f32, divisor: f32) -> f32 { return value - divisor * floor(value / divisor); }
fn paletteColor(index: f32) -> vec4f { return textureLoad(palette, vec2i(i32(index), 0), 0); }

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 var center = vec2f(input.position.x, params.geometry.y - input.position.y) / params.geometry.xy - params.values.zw;
 center.x *= params.geometry.x / params.geometry.y;
 let angle = atan2(center.y, center.x) + params.values.x;
 let normalizedAngle = (angle + 3.14159265359) / (2.0 * 3.14159265359);
 let sector = normalizedAngle * params.geometry.z;
 let rayIndex = glslModulo(floor(sector), params.geometry.z);
 let colorIndex = glslModulo(rayIndex, params.geometry.w);
 var col = paletteColor(colorIndex).rgb;
 let fractSector = fract(sector);
 let edgeSmooth = params.values.y * 0.5;
 let nextColorIndex = glslModulo(rayIndex + 1.0, params.geometry.w);
 let nextCol = paletteColor(nextColorIndex).rgb;
 let blend = smoothstep(1.0 - edgeSmooth, 1.0, fractSector);
 col = mix(col, nextCol, blend);
 let blendStart = smoothstep(edgeSmooth, 0.0, fractSector);
 let prevColorIndex = glslModulo(rayIndex - 1.0 + params.geometry.w, params.geometry.w);
 let prevCol = paletteColor(prevColorIndex).rgb;
 col = mix(col, prevCol, blendStart);
 return vec4f(col, 1.0);

}
`,{createEffect:l,createWebGL2ContextError:f}=p.Internals,a=r=>{const e=T.JC.processColor(r);return[e>>>16&255,e>>>8&255,e&255]},s=[.5,.5],u={rays:{type:"number",min:2,max:100,step:1,default:void 0,description:"Number of Rays",hiddenFromList:!1},colors:{type:"array",item:{type:"color"},default:void 0,minLength:2,newItemDefault:"#ff0000",description:"Colors",keyframable:!1},rotation:{type:"number",min:0,max:360,step:1,default:0,description:"Rotation",hiddenFromList:!1},smoothness:{type:"number",min:0,max:1,step:.01,default:0,description:"Edge Smoothness",hiddenFromList:!1},origin:{type:"uv-coordinate",min:0,max:1,step:.01,default:s,description:"Origin"}},m=r=>({rays:r.rays,colors:r.colors,rotation:r.rotation??0,smoothness:r.smoothness??0,origin:r.origin??s}),S=r=>{if(r===null||typeof r!="object")throw new TypeError(`Starburst effect requires a parameters object, but got ${JSON.stringify(r)}`);const{rays:e,colors:c}=r;if(typeof e!="number"||!Number.isFinite(e))throw new TypeError(`"rays" must be a finite number, but got ${JSON.stringify(e)}`);if(e<2||e>100)throw new RangeError(`"rays" must be between 2 and 100, but got ${e}`);if(!Array.isArray(c)||c.length<2)throw new TypeError(`"colors" must be an array with at least 2 colors, but got ${JSON.stringify(c)}`);const t=m(r);if(typeof t.rotation!="number"||!Number.isFinite(t.rotation))throw new TypeError(`"rotation" must be a finite number, but got ${JSON.stringify(r.rotation)}`);if(typeof t.smoothness!="number"||!Number.isFinite(t.smoothness))throw new TypeError(`"smoothness" must be a finite number, but got ${JSON.stringify(r.smoothness)}`);if(t.smoothness<0||t.smoothness>1)throw new RangeError(`"smoothness" must be between 0 and 1, but got ${t.smoothness}`);if(!Array.isArray(t.origin)||t.origin.length!==2||t.origin.some(n=>typeof n!="number"||!Number.isFinite(n)))throw new TypeError('"origin" must be a [number, number] tuple');if(t.origin.some(n=>n<0||n>1))throw new RangeError(`"origin" must contain coordinates between 0 and 1, but got ${JSON.stringify(t.origin)}`);for(const n of t.colors)a(n)},U=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,_=`#version 300 es
precision highp float;

uniform sampler2D colorPalette;
uniform float numRays;
uniform float rotationOffset;
uniform float smoothEdge;
uniform vec2 resolution;
uniform float numColors;
uniform vec2 origin;

in vec2 vUv;
out vec4 fragColor;

const float Pi = 3.14159265359;

void main() {
	vec2 uv = gl_FragCoord.xy / resolution;
	vec2 center = uv - origin;
	center.x *= resolution.x / resolution.y;

	float angle = atan(center.y, center.x) + rotationOffset;
	float normalizedAngle = (angle + Pi) / (2.0 * Pi);
	float sector = normalizedAngle * numRays;
	float rayIndex = mod(floor(sector), numRays);

	float colorIndex = mod(rayIndex, numColors);
	float texCoord = (colorIndex + 0.5) / numColors;
	vec3 col = texture(colorPalette, vec2(texCoord, 0.5)).rgb;

	float fractSector = fract(sector);
	float edgeSmooth = smoothEdge * 0.5;
	float nextColorIndex = mod(rayIndex + 1.0, numColors);
	float nextTexCoord = (nextColorIndex + 0.5) / numColors;
	vec3 nextCol = texture(colorPalette, vec2(nextTexCoord, 0.5)).rgb;

	float blend = smoothstep(1.0 - edgeSmooth, 1.0, fractSector);
	col = mix(col, nextCol, blend);
	float blendStart = smoothstep(edgeSmooth, 0.0, fractSector);
	float prevColorIndex = mod(rayIndex - 1.0 + numColors, numColors);
	float prevTexCoord = (prevColorIndex + 0.5) / numColors;
	vec3 prevCol = texture(colorPalette, vec2(prevTexCoord, 0.5)).rgb;
	col = mix(col, prevCol, blendStart);

	fragColor = vec4(col, 1.0);
}
`,o=(r,e,c)=>{const t=r.createShader(e);if(!t)throw new Error("Failed to create WebGL shader");if(r.shaderSource(t,c),r.compileShader(t),!r.getShaderParameter(t,r.COMPILE_STATUS)){const n=r.getShaderInfoLog(t);throw r.deleteShader(t),new Error(`Starburst shader compile failed: ${n??"(no log)"}`)}return t},d=(r,e,c)=>{const t=r.createProgram();if(!t)throw new Error("Failed to create WebGL program");if(r.attachShader(t,e),r.attachShader(t,c),r.linkProgram(t),!r.getProgramParameter(t,r.LINK_STATUS)){const n=r.getProgramInfoLog(t);throw r.deleteProgram(t),new Error(`Starburst program link failed: ${n??"(no log)"}`)}return t},v=l({type:"remotion/starburst",label:"starburst()",documentationLink:"https://www.remotion.dev/docs/effects/starburst",calculateKey:r=>{const e=m(r);return`starburst-${e.rays}-${e.colors.join("|")}-${e.rotation}-${e.smoothness}-${e.origin.join(":")}`},implementations:{webgpu:p.Internals.createEffectImplementation({setup:r=>(0,x.o)(r,"starburst"),apply:({source:r,width:e,height:c,params:t,state:n,gpuDevice:i})=>{if(!i)throw new Error("A WebGPU device is required for the starburst effect");const h=m(t),P=new Uint8Array(h.colors.flatMap(w=>[...a(w),255])),R=new Float32Array([e,c,h.rays,h.colors.length,h.rotation*Math.PI/180,h.smoothness,h.origin[0],1-h.origin[1]]);(0,y.UI)({state:n,source:r,width:e,height:c,device:i,shader:b,uniformData:R},{sourceFilter:null,auxiliaryTexture:{data:P,width:h.colors.length,height:1,format:"rgba8unorm"}})},cleanup:y.Gl}),webgl2:p.Internals.createEffectImplementation({setup:r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw f("starburst effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const c=o(e,e.VERTEX_SHADER,U),t=o(e,e.FRAGMENT_SHADER,_),n=d(e,c,t);e.deleteShader(c),e.deleteShader(t);const i=e.createVertexArray();if(!i)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(i);const h=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),P=e.createBuffer();if(!P)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,P),e.bufferData(e.ARRAY_BUFFER,h,e.STATIC_DRAW);const R=e.getAttribLocation(n,"aPos"),w=e.getAttribLocation(n,"aUv");e.enableVertexAttribArray(R),e.vertexAttribPointer(R,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(w),e.vertexAttribPointer(w,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const A=e.createTexture();if(!A)throw new Error("Failed to create WebGL palette texture");return e.bindTexture(e.TEXTURE_2D,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:n,vao:i,vbo:P,paletteTexture:A,uColorPalette:e.getUniformLocation(n,"colorPalette"),uNumRays:e.getUniformLocation(n,"numRays"),uRotationOffset:e.getUniformLocation(n,"rotationOffset"),uSmoothEdge:e.getUniformLocation(n,"smoothEdge"),uResolution:e.getUniformLocation(n,"resolution"),uNumColors:e.getUniformLocation(n,"numColors"),uOrigin:e.getUniformLocation(n,"origin"),cachedPaletteKey:"",palettePixelData:new Uint8Array(0)}},apply:({width:r,height:e,params:c,state:t})=>{const n=m(c),{gl:i,program:h,vao:P,paletteTexture:R,uColorPalette:w,uNumRays:A,uRotationOffset:G,uSmoothEdge:F,uResolution:O,uNumColors:D,uOrigin:M}=t,V=n.rotation*Math.PI/180,B=n.colors.join("|"),$=t.cachedPaletteKey!==B;if($){t.cachedPaletteKey=B;const W=n.colors.length*4;t.palettePixelData.length!==W&&(t.palettePixelData=new Uint8Array(W));const{palettePixelData:L}=t;for(let C=0;C<n.colors.length;C++){const N=a(n.colors[C]);L[C*4]=N[0],L[C*4+1]=N[1],L[C*4+2]=N[2],L[C*4+3]=255}}i.viewport(0,0,r,e),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(h),i.bindVertexArray(P),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,R),$&&i.texImage2D(i.TEXTURE_2D,0,i.RGBA,n.colors.length,1,0,i.RGBA,i.UNSIGNED_BYTE,t.palettePixelData),w&&i.uniform1i(w,0),A&&i.uniform1f(A,n.rays),D&&i.uniform1f(D,n.colors.length),G&&i.uniform1f(G,V),F&&i.uniform1f(F,n.smoothness),M&&i.uniform2f(M,n.origin[0],1-n.origin[1]),O&&i.uniform2f(O,r,e),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:r,program:e,vao:c,vbo:t,paletteTexture:n})=>{r.deleteBuffer(t),r.deleteProgram(e),r.deleteVertexArray(c),r.deleteTexture(n)}})},schema:u,validateParams:S})}}]);
