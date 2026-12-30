"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8139],{4075(I,w,E){E.d(w,{b3:()=>T,c1:()=>b,db:()=>x,fX:()=>R,gu:()=>P});var x=(s,g)=>{if(s===null||typeof s!="object")throw new TypeError(`${g} effect requires a parameters object, but got ${JSON.stringify(s)}`)},b=(s,g)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${g}" must be a finite number, but got ${JSON.stringify(s)}`)},T=(s,g)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${g}" must be a non-empty string, but got ${JSON.stringify(s)}`)},P=(s,g)=>{s!==void 0&&T(s,g)},R=(s,g)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${g}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(I,w,E){E.d(w,{DS:()=>R,Gl:()=>s,JR:()=>T,UI:()=>g,fH:()=>P});var x=new WeakMap,b=new WeakSet,T=({device:o,key:n,create:l})=>{if(b.has(o))throw new Error("Cannot create WebGPU resources with a lost device");let d=x.get(o);if(!d){d=new Map,x.set(o,d);const U=d;o.lost.then(()=>{b.add(o),U.clear(),x.delete(o)})}if(d.has(n))return d.get(n);const y=l();return d.set(n,y),y},P=`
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
`,R=(o,n)=>{const l=o.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:l,label:n,resources:null}},s=o=>{o.resources?.source?.texture.destroy(),o.resources?.uniforms.destroy(),o.resources?.auxiliary?.texture.destroy(),o.resources=null,o.context.unconfigure()},g=({state:o,source:n,device:l,shader:d,uniformData:y},U=null)=>{const A=U?.sourceFilter??"linear",a=U?.auxiliaryTexture??null,p="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,_="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,G=Math.max(16,Math.ceil(y.byteLength/16)*16);if(o.resources&&(o.resources.device!==l||o.resources.shader!==d||o.resources.uniformBufferSize!==G||o.resources.sourceFilter!==A||(o.resources.auxiliary?.width??null)!==(a?.width??null)||(o.resources.auxiliary?.height??null)!==(a?.height??null)||(o.resources.auxiliary?.format??null)!==(a?.format??null))&&s(o),!o.resources){const S=navigator.gpu.getPreferredCanvasFormat();o.context.configure({device:l,format:S,alphaMode:"premultiplied"});const e=T({device:l,key:JSON.stringify(["single-pass",d,S,A,a?.format??null]),create:()=>{const i=l.createShaderModule({code:d,label:o.label}),f=l.createBindGroupLayout({entries:[...a?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:a.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),h=l.createRenderPipeline({label:o.label,layout:l.createPipelineLayout({bindGroupLayouts:[f]}),vertex:{module:i,entryPoint:"vertex"},fragment:{module:i,entryPoint:"fragment",targets:[{format:S}]},primitive:{topology:"triangle-list"}}),m=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:A,minFilter:A});return{pipeline:h,sampler:m,bindGroupLayout:f}}}),t=l.createBuffer({size:G,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),u=a?{texture:l.createTexture({size:[a.width,a.height],format:a.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:a.width,height:a.height,format:a.format,uploadedData:null}:null;o.resources={device:l,shader:d,uniformBufferSize:G,sourceFilter:A,auxiliary:u,pipeline:e.pipeline,uniforms:t,sampler:e.sampler,bindGroupLayout:e.bindGroupLayout,source:null}}const{resources:c}=o;if(c.source&&(c.source.width!==p||c.source.height!==_)&&(c.source.texture.destroy(),c.source=null),!c.source){const S=l.createTexture({size:[p,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),e=l.createBindGroup({layout:c.bindGroupLayout,entries:[...c.auxiliary?[{binding:3,resource:c.auxiliary.texture.createView()}]:[],{binding:0,resource:S.createView()},{binding:1,resource:c.sampler},{binding:2,resource:{buffer:c.uniforms}}]});c.source={texture:S,bindGroup:e,width:p,height:_}}a&&c.auxiliary&&c.auxiliary.uploadedData!==a.data&&(l.queue.writeTexture({texture:c.auxiliary.texture},a.data,{bytesPerRow:a.width*4*a.data.BYTES_PER_ELEMENT},[a.width,a.height]),c.auxiliary.uploadedData=a.data),l.queue.copyExternalImageToTexture({source:n},{texture:c.source.texture,premultipliedAlpha:!0},[p,_]),l.queue.writeBuffer(c.uniforms,0,y);const F=l.createCommandEncoder(),D=F.beginRenderPass({colorAttachments:[{view:o.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});D.setPipeline(c.pipeline),D.setBindGroup(0,c.source.bindGroup),D.draw(3),D.end(),l.queue.submit([F.finish()])}},8197(I,w,E){E.d(w,{$j:()=>T,FC:()=>n,HQ:()=>R,J:()=>g,Oj:()=>U,PQ:()=>b,XP:()=>d,Xb:()=>o,cz:()=>y,n7:()=>P,y0:()=>s,yk:()=>l,zp:()=>A});var x=E(4075),b=1,T=0,P=0,R={type:"number",min:0,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:b,description:"Amount",hiddenFromList:!1},g={type:"number",min:-1,max:1,step:.01,default:T,description:"Amount",hiddenFromList:!1},o={type:"rotation-degrees",step:1,default:P,description:"Degrees"},n=(a,p)=>{a!==void 0&&(0,x.c1)(a,p)},l=(a,p)=>{if(a<0)throw new TypeError(`"${p}" must be >= 0, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${p}" must be <= 1, but got ${JSON.stringify(a)}`)},d=(a,p)=>{if(a<0)throw new TypeError(`"${p}" must be >= 0, but got ${JSON.stringify(a)}`)},y=(a,p)=>{if(a<-1)throw new TypeError(`"${p}" must be >= -1, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${p}" must be <= 1, but got ${JSON.stringify(a)}`)},U=a=>Math.max(0,Math.min(255,a)),A=(a,p)=>{a.clearRect(0,0,1,1),a.fillStyle=p,a.fillRect(0,0,1,1);const{data:_}=a.getImageData(0,0,1,1);return[_[0],_[1],_[2],_[3]]}},8139(I,w,E){E.r(w),E.d(w,{thermalVision:()=>S,thermalVisionSchema:()=>l});var x=E(9728),b=E(8197),T=E(4075),P=E(3947),R=`
${x.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;

struct Params { amount: f32, paletteLength: f32, }
@group(0) @binding(3) var palette: texture_2d<f32>;
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  let color=textureSampleLevel(source,sourceSampler,input.uv,0);
  if(color.a<=0.001) { return vec4f(0); }
  let rgb=color.rgb/color.a;
  let luminance=dot(rgb,vec3f(0.299,0.587,0.114));
  let position=clamp(luminance,0.0,1.0)*(max(params.paletteLength,2.0)-1.0);
  let index=i32(floor(position));
  let first=textureLoad(palette,vec2i(index,0),0).rgb;
  let last=textureLoad(palette,vec2i(min(index+1,i32(params.paletteLength)-1),0),0).rgb;
  let thermal=mix(first,last,fract(position));
  return vec4f(mix(rgb,thermal,clamp(params.amount,0.0,1.0))*color.a,color.a);
}

`,{createEffect:s,createWebGL2ContextError:g}=P.Internals,o=1,n=["#020617","#1238ff","#00a6ff","#00c853","#d6f542","#ffb000","#ff2f00","#ffffff"],l={amount:b.HQ,palette:{type:"array",item:{type:"color"},default:n,minLength:2,newItemDefault:"#00c853",description:"Palette",keyframable:!1}},d=e=>({amount:e.amount??o,palette:e.palette??n}),y=e=>{if(e!==void 0){if(!Array.isArray(e)||e.length<2)throw new TypeError(`"palette" must be an array with at least 2 colors, but got ${JSON.stringify(e)}`);for(let t=0;t<e.length;t++)(0,T.b3)(e[t],`palette[${t}]`)}},U=e=>{(0,T.db)(e,"Thermal vision"),(0,b.FC)(e.amount,"amount"),y(e.palette);const{amount:t}=d(e);(0,b.yk)(t,"amount")},A=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,a=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform sampler2D uPalette;
uniform float uPaletteLength;
uniform float uAmount;

vec3 paletteColor(float luminance) {
	float length = max(uPaletteLength, 2.0);
	float texCoord = (clamp(luminance, 0.0, 1.0) * (length - 1.0) + 0.5) / length;
	return texture(uPalette, vec2(texCoord, 0.5)).rgb;
}

void main() {
	vec4 texColor = texture(uSource, vUv);
	float alpha = texColor.a;

	if (alpha <= 0.001) {
		fragColor = vec4(0.0);
		return;
	}

	vec3 rgb = texColor.rgb / alpha;
	float luminance = dot(rgb, vec3(0.299, 0.587, 0.114));
	vec3 thermalRgb = paletteColor(luminance);
	vec3 mixedRgb = mix(rgb, thermalRgb, clamp(uAmount, 0.0, 1.0));

	fragColor = vec4(mixedRgb * alpha, alpha);
}
`,p=(e,t,u)=>{const i=e.createShader(t);if(!i)throw new Error("Failed to create WebGL shader");if(e.shaderSource(i,u),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){const f=e.getShaderInfoLog(i);throw e.deleteShader(i),new Error(`Thermal vision shader compile failed: ${f??"(no log)"}`)}return i},_=(e,t,u)=>{const i=e.createProgram();if(!i)throw new Error("Failed to create WebGL program");if(e.attachShader(i,t),e.attachShader(i,u),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){const f=e.getProgramInfoLog(i);throw e.deleteProgram(i),new Error(`Thermal vision program link failed: ${f??"(no log)"}`)}return i},G=(e,t,u)=>{const i=p(e,e.VERTEX_SHADER,t),f=p(e,e.FRAGMENT_SHADER,u),h=_(e,i,f);return e.deleteShader(i),e.deleteShader(f),h},c=(e,t)=>{const u=e.createTexture();if(!u)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,u),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),u},F=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw g("thermal vision effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const u=G(t,A,a),i=t.createVertexArray();if(!i)throw new Error("Failed to create WebGL vertex array");t.bindVertexArray(i);const f=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),h=t.createBuffer();if(!h)throw new Error("Failed to create WebGL buffer");t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferData(t.ARRAY_BUFFER,f,t.STATIC_DRAW);const m=t.getAttribLocation(u,"aPos"),v=t.getAttribLocation(u,"aUv");t.enableVertexAttribArray(m),t.vertexAttribPointer(m,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(v),t.vertexAttribPointer(v,2,t.FLOAT,!1,16,8),t.bindVertexArray(null);const r=document.createElement("canvas");r.width=1,r.height=1;const C=r.getContext("2d",{willReadFrequently:!0});if(!C)throw new Error("Failed to acquire 2D context for color parsing");return{gl:t,program:u,vao:i,vbo:h,sourceTexture:c(t,t.LINEAR),paletteTexture:c(t,t.LINEAR),colorCtx:C,uniforms:{uSource:t.getUniformLocation(u,"uSource"),uPalette:t.getUniformLocation(u,"uPalette"),uPaletteLength:t.getUniformLocation(u,"uPaletteLength"),uAmount:t.getUniformLocation(u,"uAmount")},cachedPaletteKey:"",palettePixelData:new Uint8Array(0)}},D=(e,t)=>{const u=t.join("|");if(!(e.cachedPaletteKey!==u))return!1;e.cachedPaletteKey=u;const f=t.length*4;e.palettePixelData=new Uint8Array(f);const{palettePixelData:h}=e;for(let m=0;m<t.length;m++){const v=(0,b.zp)(e.colorCtx,t[m]);h[m*4]=v[0],h[m*4+1]=v[1],h[m*4+2]=v[2],h[m*4+3]=v[3]}return!0},S=s({type:"remotion/thermal-vision",label:"thermalVision()",documentationLink:"https://www.remotion.dev/docs/effects/thermal-vision",calculateKey:e=>{const t=d(e);return`thermal-vision-${t.amount}-${t.palette.join("|")}`},implementations:{webgpu:P.Internals.createEffectImplementation({setup:e=>{const t=document.createElement("canvas");t.width=1,t.height=1;const u=t.getContext("2d",{willReadFrequently:!0});if(!u)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,x.DS)(e,"thermal-vision"),colorCtx:u,cachedPaletteKey:"",palettePixelData:new Uint8Array(0)}},apply:({source:e,width:t,height:u,params:i,state:f,gpuDevice:h})=>{if(!h)throw new Error("A WebGPU device is required for the thermal-vision effect");const m=d(i),v=new Float32Array([m.amount,m.palette.length,0,0]);D(f,m.palette),(0,x.UI)({state:f,source:e,width:t,height:u,device:h,shader:R,uniformData:v},{sourceFilter:null,auxiliaryTexture:{data:f.palettePixelData,width:m.palette.length,height:1,format:"rgba8unorm"}})},cleanup:x.Gl}),webgl2:P.Internals.createEffectImplementation({setup:e=>F(e),apply:({source:e,width:t,height:u,params:i,state:f,flipSourceY:h})=>{const m=d(i),v=D(f,m.palette),{gl:r,program:C,sourceTexture:N,paletteTexture:O,uniforms:L,vao:M}=f;r.viewport(0,0,t,u),r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,N),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,h),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,O),v&&(r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,m.palette.length,1,0,r.RGBA,r.UNSIGNED_BYTE,f.palettePixelData),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)),r.useProgram(C),L.uSource&&r.uniform1i(L.uSource,0),L.uPalette&&r.uniform1i(L.uPalette,1),L.uPaletteLength&&r.uniform1f(L.uPaletteLength,m.palette.length),L.uAmount&&r.uniform1f(L.uAmount,m.amount),r.bindVertexArray(M),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null),r.bindTexture(r.TEXTURE_2D,null),r.useProgram(null)},cleanup:({gl:e,program:t,vao:u,vbo:i,sourceTexture:f,paletteTexture:h})=>{e.deleteTexture(f),e.deleteTexture(h),e.deleteBuffer(i),e.deleteProgram(t),e.deleteVertexArray(u)}})},schema:l,validateParams:U})}}]);
