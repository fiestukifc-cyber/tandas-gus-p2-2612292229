"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5300],{5300(W,D,b){b.r(D),b.d(D,{bevelAlpha:()=>U});var w=b(9728),R=b(113),T=b(8197),S=b(4075),G=b(3947),n=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,u=`
// Store a 16-bit height in two 8-bit channels. This avoids banded normals
// without requiring floating-point render targets or WebGL extensions.
vec4 encodeHeight(float height) {
	float value = floor(clamp(height, 0.0, 1.0) * 65535.0 + 0.5);
	return vec4(floor(value / 256.0), mod(value, 256.0), 0.0, 255.0) / 255.0;
}
float decodeHeight(vec4 value) {
	return dot(value.rg, vec2(65280.0, 255.0)) / 65535.0;
}
`,l=t=>`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uRadius;
${u}
float readHeight(vec2 uv) {
	${t==="horizontal"?"return texture(uSource, uv).a;":`
	// Decode before interpolating: packed channel values cannot be filtered.
	vec2 pixel = uv * uResolution - 0.5;
	ivec2 lower = ivec2(int(gl_FragCoord.x), int(floor(pixel.y)));
	ivec2 maximum = ivec2(uResolution) - 1;
	float a = decodeHeight(texelFetch(uSource, clamp(lower, ivec2(0), maximum), 0));
	float b = decodeHeight(texelFetch(uSource, clamp(lower + ivec2(0, 1), ivec2(0), maximum), 0));
	return mix(a, b, fract(pixel.y));`}
}
void main() {
	float radius = max(uRadius, 0.0001);
	int halfKernel = int(clamp(ceil(radius), 4.0, 64.0));
	float sigma = radius / 3.0;
	float sum = 0.0;
	float total = 0.0;
	for (int i = -64; i <= 64; i++) {
		if (abs(i) > halfKernel) continue;
		float offset = float(i) * radius / float(halfKernel);
		float weight = exp(-0.5 * offset * offset / (sigma * sigma));
		vec2 uv = vUv + ${t==="horizontal"?"vec2(offset, 0.0)":"vec2(0.0, offset)"} / uResolution;
		sum += readHeight(uv) * weight;
		total += weight;
	}
	fragColor = encodeHeight(sum / total);
}
`,s=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSource;
uniform sampler2D uHeight;
uniform vec2 uResolution;
uniform float uEdgeThickness;
uniform vec3 uLightDirection;
uniform vec3 uLightColor;
uniform float uLightIntensity;
${u}
float heightAt(ivec2 pixel) {
	return decodeHeight(texelFetch(uHeight, clamp(pixel, ivec2(0), ivec2(uResolution) - 1), 0));
}
void main() {
	vec4 source = texelFetch(uSource, ivec2(gl_FragCoord.xy), 0);
	if (uEdgeThickness == 0.0 || uLightIntensity == 0.0 || source.a == 0.0) {
		fragColor = source;
		return;
	}
	ivec2 pixel = ivec2(gl_FragCoord.xy);
	float dx = (heightAt(pixel + ivec2(1, 0)) - heightAt(pixel - ivec2(1, 0))) * 0.5;
	// Screen-space Y points down; texture-space Y points up.
	float dy = (heightAt(pixel - ivec2(0, 1)) - heightAt(pixel + ivec2(0, 1))) * 0.5;
	vec3 normal = normalize(vec3(-dx * uEdgeThickness * 1.25, -dy * uEdgeThickness * 1.25, 1.0));
	float shade = (dot(normal, uLightDirection) - uLightDirection.z) * uLightIntensity * 2.0;
	vec3 color = source.rgb;
	if (shade > 0.0) {
		color += uLightColor * shade * source.a;
	} else {
		color *= max(1.0 + shade, 0.0);
	}
	fragColor = vec4(clamp(color, vec3(0.0), vec3(source.a)), source.a);
}
`,a=`
${R.NK}
// Alpha-derived normals adapted from EffectCraft (MIT); see ../../THIRD_PARTY_LICENSES.md.
struct Params {resolution: vec2f, radius: f32, vertical: f32,}
fn decodeHeight(color: vec4f) -> f32 {return dot(color.rg,vec2f(65280,255))/65535.0;}
fn readHeight(uv: vec2f, x: f32) -> f32 {
 if (params.vertical==0.0) {return textureSampleLevel(source,sourceSampler,uv,0).a;}
 let pixel=uv*params.resolution-0.5;
 let lower=vec2i(i32(x),i32(floor(pixel.y)));
 let maximum=vec2i(params.resolution)-1;
 let a=decodeHeight(textureLoad(source,clamp(lower,vec2i(0),maximum),0));
 let b=decodeHeight(textureLoad(source,clamp(lower+vec2i(0,1),vec2i(0),maximum),0));
 return mix(a,b,fract(pixel.y));
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let radius=max(params.radius,0.0001);
 let halfKernel=i32(clamp(ceil(radius),4.0,64.0));
 let sigma=radius/3.0;
 var sum=0.0;var total=0.0;
 for (var i=-64;i<=64;i++) {
  if (abs(i)>halfKernel) {continue;}
  let offset=f32(i)*radius/f32(halfKernel);
  let weight=exp(-0.5*offset*offset/(sigma*sigma));
  let direction=select(vec2f(offset,0),vec2f(0,offset),params.vertical!=0.0);
  sum+=readHeight(input.uv+direction/params.resolution,input.position.x)*weight;
  total+=weight;
 }
 let value=floor(clamp(sum/total,0.0,1.0)*65535.0+0.5);
 return vec4f(floor(value/256.0),value-floor(value/256.0)*256.0,0,255)/255.0;
}
`,p=`
${R.NK}
struct Params {resolution: vec2f, thickness: f32, intensity: f32, direction: vec4f, color: vec4f,}
fn heightAt(pixel: vec2i) -> f32 {
 return dot(textureLoad(secondary,clamp(pixel,vec2i(0),vec2i(params.resolution)-1),0).rg,vec2f(65280,255))/65535.0;
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let pixel=vec2i(input.position.xy);
 // The WebGL shading pass uses output pixel coordinates for texelFetch.
 // Retain that behavior for sources smaller than the output, with explicit
 // bounds because WebGPU robust texture access may clamp out-of-range loads.
 let size=vec2i(textureDimensions(source));
 let sourcePixel=vec2i(pixel.x,pixel.y+size.y-i32(params.resolution.y));
 if (any(sourcePixel<vec2i(0)) || any(sourcePixel>=size)) {return vec4f(0);}
 let color=textureLoad(source,sourcePixel,0);
 if (params.thickness==0.0 || params.intensity==0.0 || color.a==0.0) {return color;}
 let dx=(heightAt(pixel+vec2i(1,0))-heightAt(pixel-vec2i(1,0)))*0.5;
 let dy=(heightAt(pixel+vec2i(0,1))-heightAt(pixel-vec2i(0,1)))*0.5;
 let normal=normalize(vec3f(-dx*params.thickness*1.25,-dy*params.thickness*1.25,1));
 let shade=(dot(normal,params.direction.xyz)-params.direction.z)*params.intensity*2.0;
 var rgb=color.rgb;
 if (shade>0.0) {rgb+=params.color.rgb*shade*color.a;} else {rgb*=max(1.0+shade,0.0);}
 return vec4f(clamp(rgb,vec3f(0),vec3f(color.a)),color.a);
}`,{createEffect:E,createWebGL2ContextError:o}=G.Internals,A=2,i=-60,v="white",y=.4,C={edgeThickness:{type:"number",min:0,max:200,step:.1,default:A,description:"Edge thickness",hiddenFromList:!1},lightAngle:{type:"rotation-degrees",step:1,default:i,description:"Light angle"},lightColor:{type:"color",default:v,description:"Light color"},lightIntensity:{type:"number",min:0,max:1,step:.01,default:y,description:"Light intensity",hiddenFromList:!1}},g=t=>({edgeThickness:t.edgeThickness??A,lightAngle:t.lightAngle??i,lightColor:t.lightColor??v,lightIntensity:t.lightIntensity??y}),f=t=>{(0,S.db)(t,"Bevel alpha"),(0,T.FC)(t.edgeThickness,"edgeThickness"),(0,T.FC)(t.lightAngle,"lightAngle"),(0,S.gu)(t.lightColor,"lightColor"),(0,T.FC)(t.lightIntensity,"lightIntensity");const e=g(t);if((0,T.XP)(e.edgeThickness,"edgeThickness"),e.edgeThickness>200)throw new TypeError('"edgeThickness" must be at most 200');(0,T.yk)(e.lightIntensity,"lightIntensity")},h=(t,e,d)=>{const m=t.createShader(e);if(!m)throw new Error("Failed to create WebGL shader");if(t.shaderSource(m,d),t.compileShader(m),!t.getShaderParameter(m,t.COMPILE_STATUS)){const c=t.getShaderInfoLog(m);throw t.deleteShader(m),new Error(`BevelAlpha shader compile failed: ${c??"(no log)"}`)}return m},_=(t,e,d)=>{const m=t.createProgram();if(!m)throw new Error("Failed to create WebGL program");if(t.attachShader(m,e),t.attachShader(m,d),t.linkProgram(m),!t.getProgramParameter(m,t.LINK_STATUS)){const c=t.getProgramInfoLog(m);throw t.deleteProgram(m),new Error(`BevelAlpha program link failed: ${c??"(no log)"}`)}return m},P=t=>{const e=t.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw o("bevel alpha effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const d=h(e,e.VERTEX_SHADER,n),m=[l("horizontal"),l("vertical"),s].map(L=>{const M=h(e,e.FRAGMENT_SHADER,L),V=_(e,d,M);return e.deleteShader(M),V});e.deleteShader(d);const[c,N,x]=m,r=[c,N].map(L=>({program:L,uSource:e.getUniformLocation(L,"uSource"),uResolution:e.getUniformLocation(L,"uResolution"),uRadius:e.getUniformLocation(L,"uRadius")})),I=e.createVertexArray(),F=e.createBuffer(),B=e.createFramebuffer();if(!I||!F||!B)throw new Error("Could not allocate bevel alpha WebGL resources");e.bindVertexArray(I),e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const H=[e.LINEAR,e.NEAREST,e.NEAREST].map(L=>{const M=e.createTexture();if(!M)throw new Error("Could not allocate bevel alpha texture");return e.bindTexture(e.TEXTURE_2D,M),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,L),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,L),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),M});e.bindTexture(e.TEXTURE_2D,null);const O=document.createElement("canvas");O.width=1,O.height=1;const k=O.getContext("2d",{willReadFrequently:!0});if(!k)throw new Error("Failed to acquire 2D context for color parsing");return{gl:e,horizontal:r[0],vertical:r[1],program:x,vao:I,vbo:F,framebuffer:B,texture:H[0],intermediate:H[1],heightTexture:H[2],uSource:e.getUniformLocation(x,"uSource"),uHeight:e.getUniformLocation(x,"uHeight"),uResolution:e.getUniformLocation(x,"uResolution"),uEdgeThickness:e.getUniformLocation(x,"uEdgeThickness"),uLightDirection:e.getUniformLocation(x,"uLightDirection"),uLightColor:e.getUniformLocation(x,"uLightColor"),uLightIntensity:e.getUniformLocation(x,"uLightIntensity"),colorCtx:k,cachedColor:"",cachedColorRgba:[255,255,255,255],width:0,height:0}},U=E({type:"remotion/bevel-alpha",label:"bevelAlpha()",documentationLink:"https://www.remotion.dev/docs/effects/bevel-alpha",calculateKey:t=>`bevel-alpha-${JSON.stringify(g(t))}`,implementations:{webgpu:G.Internals.createEffectImplementation({setup:t=>{const e=document.createElement("canvas");e.width=1,e.height=1;const d=e.getContext("2d",{willReadFrequently:!0});if(!d)throw new Error("Could not create color parser");return{...(0,R.SB)(t,"bevel-alpha"),colorCtx:d,cachedColor:null,cachedRgba:[0,0,0,0]}},apply:({source:t,width:e,height:d,params:m,state:c,gpuDevice:N})=>{if(!N)throw new Error("A WebGPU device is required for this effect");const x=g(m);c.cachedColor!==x.lightColor&&(c.cachedColor=x.lightColor,c.cachedRgba=(0,T.zp)(c.colorCtx,x.lightColor));const r=c.cachedRgba.map(F=>F/255),I=x.lightAngle%360*Math.PI/180;(0,R.JM)({auxiliarySource:null,state:c,source:t,width:e,height:d,device:N,passes:[{shader:a,uniforms:new Float32Array([e,d,x.edgeThickness*1.5,0]),source:-1,secondary:-1},{shader:a,uniforms:new Float32Array([e,d,x.edgeThickness*1.5,1]),source:0,secondary:-1},{shader:p,uniforms:new Float32Array([e,d,x.edgeThickness,x.lightIntensity,Math.sin(I)*Math.SQRT1_2,-Math.cos(I)*Math.SQRT1_2,Math.SQRT1_2,0,r[0]*r[3],r[1]*r[3],r[2]*r[3],0]),source:-1,secondary:1}]})},cleanup:R.$h}),webgl2:G.Internals.createEffectImplementation({setup:P,apply:({source:t,width:e,height:d,params:m,state:c,flipSourceY:N})=>{const x=g(m),{gl:r,texture:I,intermediate:F,heightTexture:B,program:H,vao:O,framebuffer:k}=c;if(c.cachedColor!==x.lightColor&&(c.cachedColor=x.lightColor,c.cachedColorRgba=(0,T.zp)(c.colorCtx,x.lightColor)),r.viewport(0,0,e,d),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,I),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,N),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t),c.width!==e||c.height!==d){for(const z of[F,B])r.bindTexture(r.TEXTURE_2D,z),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e,d,0,r.RGBA,r.UNSIGNED_BYTE,null);c.width=e,c.height=d}if(r.bindVertexArray(O),x.edgeThickness>0&&x.lightIntensity>0){r.bindFramebuffer(r.FRAMEBUFFER,k);const z=r.isEnabled(r.DITHER);r.disable(r.DITHER);try{for(const[X,J,Y]of[[c.horizontal,I,F],[c.vertical,F,B]]){if(r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Y,0),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Bevel alpha framebuffer is incomplete");r.bindTexture(r.TEXTURE_2D,J),r.useProgram(X.program),r.uniform1i(X.uSource,0),r.uniform2f(X.uResolution,e,d),r.uniform1f(X.uRadius,x.edgeThickness*1.5),r.drawArrays(r.TRIANGLE_STRIP,0,4)}}finally{z&&r.enable(r.DITHER)}}r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindTexture(r.TEXTURE_2D,I),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,B),r.useProgram(H),r.uniform1i(c.uSource,0),r.uniform1i(c.uHeight,1),r.uniform2f(c.uResolution,e,d),r.uniform1f(c.uEdgeThickness,x.edgeThickness);const L=x.lightAngle%360*Math.PI/180;r.uniform3f(c.uLightDirection,Math.sin(L)*Math.SQRT1_2,-Math.cos(L)*Math.SQRT1_2,Math.SQRT1_2);const[M,V,K,$]=c.cachedColorRgba;r.uniform3f(c.uLightColor,M/255*$/255,V/255*$/255,K/255*$/255),r.uniform1f(c.uLightIntensity,x.lightIntensity),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null),r.bindTexture(r.TEXTURE_2D,null),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,null),r.useProgram(null)},cleanup:t=>{const{gl:e}=t;for(const d of[t.texture,t.intermediate,t.heightTexture])e.deleteTexture(d);for(const d of[t.horizontal.program,t.vertical.program,t.program])e.deleteProgram(d);e.deleteFramebuffer(t.framebuffer),e.deleteBuffer(t.vbo),e.deleteVertexArray(t.vao)}})},schema:C,validateParams:f})},4075(W,D,b){b.d(D,{b3:()=>T,c1:()=>R,db:()=>w,fX:()=>G,gu:()=>S});var w=(n,u)=>{if(n===null||typeof n!="object")throw new TypeError(`${u} effect requires a parameters object, but got ${JSON.stringify(n)}`)},R=(n,u)=>{if(typeof n!="number"||!Number.isFinite(n))throw new TypeError(`"${u}" must be a finite number, but got ${JSON.stringify(n)}`)},T=(n,u)=>{if(typeof n!="string"||n.length===0)throw new TypeError(`"${u}" must be a non-empty string, but got ${JSON.stringify(n)}`)},S=(n,u)=>{n!==void 0&&T(n,u)},G=(n,u)=>{if(n!==void 0&&typeof n!="boolean")throw new TypeError(`"${u}" must be a boolean, but got ${JSON.stringify(n)}`)}},9728(W,D,b){b.d(D,{DS:()=>G,Gl:()=>n,JR:()=>T,UI:()=>u,fH:()=>S});var w=new WeakMap,R=new WeakSet,T=({device:l,key:s,create:a})=>{if(R.has(l))throw new Error("Cannot create WebGPU resources with a lost device");let p=w.get(l);if(!p){p=new Map,w.set(l,p);const o=p;l.lost.then(()=>{R.add(l),o.clear(),w.delete(l)})}if(p.has(s))return p.get(s);const E=a();return p.set(s,E),E},S=`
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
`,G=(l,s)=>{const a=l.getContext("webgpu");if(!a)throw new Error(`WebGPU is not available for the ${s} effect`);return{context:a,label:s,resources:null}},n=l=>{l.resources?.source?.texture.destroy(),l.resources?.uniforms.destroy(),l.resources?.auxiliary?.texture.destroy(),l.resources=null,l.context.unconfigure()},u=({state:l,source:s,device:a,shader:p,uniformData:E},o=null)=>{const A=o?.sourceFilter??"linear",i=o?.auxiliaryTexture??null,v="displayWidth"in s?s.displayWidth:"videoWidth"in s?s.videoWidth:"naturalWidth"in s?s.naturalWidth:typeof s.width=="number"?s.width:s.width.baseVal.value,y="displayHeight"in s?s.displayHeight:"videoHeight"in s?s.videoHeight:"naturalHeight"in s?s.naturalHeight:typeof s.height=="number"?s.height:s.height.baseVal.value,C=Math.max(16,Math.ceil(E.byteLength/16)*16);if(l.resources&&(l.resources.device!==a||l.resources.shader!==p||l.resources.uniformBufferSize!==C||l.resources.sourceFilter!==A||(l.resources.auxiliary?.width??null)!==(i?.width??null)||(l.resources.auxiliary?.height??null)!==(i?.height??null)||(l.resources.auxiliary?.format??null)!==(i?.format??null))&&n(l),!l.resources){const _=navigator.gpu.getPreferredCanvasFormat();l.context.configure({device:a,format:_,alphaMode:"premultiplied"});const P=T({device:a,key:JSON.stringify(["single-pass",p,_,A,i?.format??null]),create:()=>{const e=a.createShaderModule({code:p,label:l.label}),d=a.createBindGroupLayout({entries:[...i?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:i.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),m=a.createRenderPipeline({label:l.label,layout:a.createPipelineLayout({bindGroupLayouts:[d]}),vertex:{module:e,entryPoint:"vertex"},fragment:{module:e,entryPoint:"fragment",targets:[{format:_}]},primitive:{topology:"triangle-list"}}),c=a.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:A,minFilter:A});return{pipeline:m,sampler:c,bindGroupLayout:d}}}),U=a.createBuffer({size:C,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),t=i?{texture:a.createTexture({size:[i.width,i.height],format:i.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:i.width,height:i.height,format:i.format,uploadedData:null}:null;l.resources={device:a,shader:p,uniformBufferSize:C,sourceFilter:A,auxiliary:t,pipeline:P.pipeline,uniforms:U,sampler:P.sampler,bindGroupLayout:P.bindGroupLayout,source:null}}const{resources:g}=l;if(g.source&&(g.source.width!==v||g.source.height!==y)&&(g.source.texture.destroy(),g.source=null),!g.source){const _=a.createTexture({size:[v,y],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),P=a.createBindGroup({layout:g.bindGroupLayout,entries:[...g.auxiliary?[{binding:3,resource:g.auxiliary.texture.createView()}]:[],{binding:0,resource:_.createView()},{binding:1,resource:g.sampler},{binding:2,resource:{buffer:g.uniforms}}]});g.source={texture:_,bindGroup:P,width:v,height:y}}i&&g.auxiliary&&g.auxiliary.uploadedData!==i.data&&(a.queue.writeTexture({texture:g.auxiliary.texture},i.data,{bytesPerRow:i.width*4*i.data.BYTES_PER_ELEMENT},[i.width,i.height]),g.auxiliary.uploadedData=i.data),a.queue.copyExternalImageToTexture({source:s},{texture:g.source.texture,premultipliedAlpha:!0},[v,y]),a.queue.writeBuffer(g.uniforms,0,E);const f=a.createCommandEncoder(),h=f.beginRenderPass({colorAttachments:[{view:l.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});h.setPipeline(g.pipeline),h.setBindGroup(0,g.source.bindGroup),h.draw(3),h.end(),a.queue.submit([f.finish()])}},113(W,D,b){b.d(D,{$h:()=>S,JM:()=>G,NK:()=>R,SB:()=>T});var w=b(9728),R=`
${w.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var secondary: texture_2d<f32>;
`,T=(n,u)=>{const l=n.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${u} effect`);return{context:l,label:u,resources:null}},S=n=>{n.resources?.source?.texture.destroy(),n.resources?.auxiliary?.texture.destroy(),n.resources?.textures.forEach(u=>u.destroy()),n.resources?.passes.forEach(u=>u.uniforms.destroy()),n.resources=null,n.context.unconfigure()},G=({state:n,source:u,width:l,height:s,device:a,passes:p,auxiliarySource:E})=>{if(n.resources&&n.resources.device!==a&&S(n),!n.resources){const f=navigator.gpu.getPreferredCanvasFormat();n.context.configure({device:a,format:f,alphaMode:"premultiplied"});const h=(0,w.JR)({device:a,key:"multipass-layout",create:()=>{const _=a.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}}]}),P=a.createSampler({magFilter:"linear",minFilter:"linear"});return{layout:_,sampler:P}}});n.resources={device:a,format:f,layout:h.layout,sampler:h.sampler,passes:[],textures:[],source:null,auxiliary:null,width:l,height:s}}const o=n.resources,A="displayWidth"in u?u.displayWidth:"videoWidth"in u?u.videoWidth:"naturalWidth"in u?u.naturalWidth:typeof u.width=="number"?u.width:u.width.baseVal.value,i="displayHeight"in u?u.displayHeight:"videoHeight"in u?u.videoHeight:"naturalHeight"in u?u.naturalHeight:typeof u.height=="number"?u.height:u.height.baseVal.value;o.source&&(o.source.width!==A||o.source.height!==i)&&(o.source.texture.destroy(),o.source=null),o.source||(o.source={width:A,height:i,texture:a.createTexture({size:[A,i],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),a.queue.copyExternalImageToTexture({source:u},{texture:o.source.texture,premultipliedAlpha:!0},[A,i]),o.auxiliary&&(!E||o.auxiliary.width!==E.width||o.auxiliary.height!==E.height)&&(o.auxiliary.texture.destroy(),o.auxiliary=null),E&&(o.auxiliary||(o.auxiliary={width:E.width,height:E.height,texture:a.createTexture({size:[E.width,E.height],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),a.queue.copyExternalImageToTexture({source:E},{texture:o.auxiliary.texture,premultipliedAlpha:!0},[E.width,E.height])),(o.width!==l||o.height!==s)&&(o.textures.forEach(f=>f.destroy()),o.textures.length=0,o.width=l,o.height=s);const v=p.map((f,h)=>h);for(let f=0;f<p.length;f++)for(const h of[p[f].source,p[f].secondary])h>=0&&(v[h]=f);const y=[],C=[];for(let f=0;f<p.length-1;f++){let h=C.findIndex(_=>_<f);h===-1&&(h=C.length),C[h]=v[f],y.push(h)}for(;o.textures.length<C.length;)o.textures.push(a.createTexture({size:[l,s],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}));for(;o.textures.length>C.length;)o.textures.pop()?.destroy();for(;o.passes.length>p.length;)o.passes.pop()?.uniforms.destroy();const g=a.createCommandEncoder();for(let f=0;f<p.length;f++){const h=p[f],_=f===p.length-1?o.format:"rgba8unorm",P=Math.max(16,Math.ceil(h.uniforms.byteLength/16)*16);let U=o.passes[f];if(!U||U.shader!==h.shader||U.size!==P||U.format!==_){U?.uniforms.destroy();const d=(0,w.JR)({device:a,key:JSON.stringify(["multipass-pipeline",h.shader,_]),create:()=>{const m=a.createShaderModule({code:h.shader,label:n.label});return a.createRenderPipeline({label:n.label,layout:a.createPipelineLayout({bindGroupLayouts:[o.layout]}),vertex:{module:m,entryPoint:"vertex"},fragment:{module:m,entryPoint:"fragment",targets:[{format:_}]},primitive:{topology:"triangle-list"}})}});U={shader:h.shader,size:P,format:_,pipeline:d,uniforms:a.createBuffer({size:P,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},o.passes[f]=U}a.queue.writeBuffer(U.uniforms,0,h.uniforms);const t=a.createBindGroup({layout:o.layout,entries:[{binding:0,resource:(h.source===-1?o.source.texture:o.textures[y[h.source]]).createView()},{binding:1,resource:o.sampler},{binding:2,resource:{buffer:U.uniforms}},{binding:3,resource:(h.secondary===-2&&o.auxiliary?o.auxiliary.texture:h.secondary===-1?o.source.texture:o.textures[y[h.secondary]]).createView()}]}),e=g.beginRenderPass({colorAttachments:[{view:(f===p.length-1?n.context.getCurrentTexture():o.textures[y[f]]).createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});e.setPipeline(U.pipeline),e.setBindGroup(0,t),e.draw(3),e.end()}a.queue.submit([g.finish()])}},8197(W,D,b){b.d(D,{$j:()=>T,FC:()=>s,HQ:()=>G,J:()=>u,Oj:()=>o,PQ:()=>R,XP:()=>p,Xb:()=>l,cz:()=>E,n7:()=>S,y0:()=>n,yk:()=>a,zp:()=>A});var w=b(4075),R=1,T=0,S=0,G={type:"number",min:0,max:1,step:.01,default:R,description:"Amount",hiddenFromList:!1},n={type:"number",min:0,step:.01,default:R,description:"Amount",hiddenFromList:!1},u={type:"number",min:-1,max:1,step:.01,default:T,description:"Amount",hiddenFromList:!1},l={type:"rotation-degrees",step:1,default:S,description:"Degrees"},s=(i,v)=>{i!==void 0&&(0,w.c1)(i,v)},a=(i,v)=>{if(i<0)throw new TypeError(`"${v}" must be >= 0, but got ${JSON.stringify(i)}`);if(i>1)throw new TypeError(`"${v}" must be <= 1, but got ${JSON.stringify(i)}`)},p=(i,v)=>{if(i<0)throw new TypeError(`"${v}" must be >= 0, but got ${JSON.stringify(i)}`)},E=(i,v)=>{if(i<-1)throw new TypeError(`"${v}" must be >= -1, but got ${JSON.stringify(i)}`);if(i>1)throw new TypeError(`"${v}" must be <= 1, but got ${JSON.stringify(i)}`)},o=i=>Math.max(0,Math.min(255,i)),A=(i,v)=>{i.clearRect(0,0,1,1),i.fillStyle=v,i.fillRect(0,0,1,1);const{data:y}=i.getImageData(0,0,1,1);return[y[0],y[1],y[2],y[3]]}}}]);
