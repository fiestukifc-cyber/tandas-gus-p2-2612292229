"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[9901],{9901(N,_,g){g.r(_),g.d(_,{checkerboard:()=>$,checkerboardSchema:()=>m});var E=g(9728),T=g(7525),x=g(8197),A=g(4075),y=g(3947),l=`
${E.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var palette: texture_2d<f32>;
struct Params {
 geometry: vec4f,
 grid: vec4f,
 flags: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}
fn glslModulo(value: f32, divisor: f32) -> f32 { return value - divisor * floor(value / divisor); }
fn glslModulo2(value: vec2f, divisor: f32) -> vec2f { return value - divisor * floor(value / divisor); }
fn paletteColor(index: f32) -> vec4f { return textureLoad(palette, vec2i(i32(index), 0), 0); }

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let texColor = sampleSource(vUv);
 let cellSize = max(params.geometry.w, 0.001);
 let spacing = max(params.grid.x, 0.001);
 let centered = vec2f(input.position.x, params.geometry.y - input.position.y) - params.geometry.xy * 0.5;
 let s = sin(params.grid.y);
 let c = cos(params.grid.y);
 let rotated = vec2f(centered.x * c - centered.y * s, centered.x * s + centered.y * c);
 let position = rotated + params.grid.zw;
 var localPosition = glslModulo2(position, spacing);
 if (localPosition.x < 0.0) { localPosition.x += spacing; }
 if (localPosition.y < 0.0) { localPosition.y += spacing; }
 if (localPosition.x > cellSize || localPosition.y > cellSize) { return texColor; }
 let cell = floor(position / spacing);
 var colorIndex = glslModulo(cell.x + cell.y, params.geometry.z);
 if (colorIndex < 0.0) { colorIndex += params.geometry.z; }

 let overlay = paletteColor(colorIndex);
 let premultiplied = overlay.rgb * overlay.a;
 if (params.flags.x != 0.0) {
  return vec4f(premultiplied * texColor.a + texColor.rgb * (1.0 - overlay.a), texColor.a);
 }
 return vec4f(premultiplied + texColor.rgb * (1.0 - overlay.a), overlay.a + texColor.a * (1.0 - overlay.a));

}
`,{createEffect:f,createWebGL2ContextError:a}=y.Internals,n=["#dff4ff","#7cc6ff"],c=80,h=0,C=0,w=0,U=0,o=!1,m={colors:{type:"array",item:{type:"color"},default:n,minLength:2,newItemDefault:"#ff0000",description:"Colors",keyframable:!1},cellSize:{type:"number",min:.1,max:800,step:.1,default:c,description:"Cell size",hiddenFromList:!1},gap:{type:"number",min:0,max:400,step:.1,default:h,description:"Gap",hiddenFromList:!1},angle:{type:"rotation-degrees",step:1,default:C,description:"Angle"},offsetX:{type:"number",step:.1,default:w,description:"Offset X",hiddenFromList:!1},offsetY:{type:"number",step:.1,default:U,description:"Offset Y",hiddenFromList:!1},maskToSourceAlpha:{type:"boolean",default:o,description:"Mask to source alpha"}},S=e=>{const r=e.cellSize??c,i=e.gap??h;return{colors:e.colors??n,cellSize:r,spacing:r+i,angle:e.angle??C,offsetX:e.offsetX??w,offsetY:e.offsetY??U,maskToSourceAlpha:e.maskToSourceAlpha??o}},D=(e,r)=>{if(e<=0)throw new TypeError(`"${r}" must be greater than 0, but got ${JSON.stringify(e)}`)},d=(e,r)=>{if(e<0)throw new TypeError(`"${r}" must be greater than or equal to 0, but got ${JSON.stringify(e)}`)},O=e=>{if(e!==void 0){if(!Array.isArray(e)||e.length<2)throw new TypeError(`"colors" must be an array with at least 2 colors, but got ${JSON.stringify(e)}`);for(let r=0;r<e.length;r++)(0,A.b3)(e[r],`colors[${r}]`)}},F=e=>{(0,A.db)(e,"Checkerboard"),O(e.colors),(0,x.FC)(e.cellSize,"cellSize"),(0,x.FC)(e.gap,"gap"),(0,x.FC)(e.angle,"angle"),(0,x.FC)(e.offsetX,"offsetX"),(0,x.FC)(e.offsetY,"offsetY"),(0,A.fX)(e.maskToSourceAlpha,"maskToSourceAlpha");const r=e.cellSize??c,i=e.gap??h;D(r,"cellSize"),d(i,"gap")},R=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,L=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform sampler2D uPalette;
uniform vec2 uResolution;
uniform float uNumColors;
uniform float uCellSize;
uniform float uSpacing;
uniform float uAngle;
uniform vec2 uOffset;
uniform bool uMaskToSourceAlpha;

void main() {
	vec4 texColor = texture(uSource, vUv);
	float cellSize = max(uCellSize, 0.001);
	float spacing = max(uSpacing, 0.001);
	vec2 centered = gl_FragCoord.xy - uResolution * 0.5;
	float s = sin(uAngle);
	float c = cos(uAngle);
	vec2 rotated = vec2(
		centered.x * c - centered.y * s,
		centered.x * s + centered.y * c
	);
	vec2 position = rotated + uOffset;
	vec2 localPosition = mod(position, spacing);
	if (localPosition.x < 0.0) {
		localPosition.x += spacing;
	}
	if (localPosition.y < 0.0) {
		localPosition.y += spacing;
	}

	if (localPosition.x > cellSize || localPosition.y > cellSize) {
		fragColor = texColor;
		return;
	}

	vec2 cell = floor(position / spacing);
	float colorIndex = mod(cell.x + cell.y, uNumColors);
	if (colorIndex < 0.0) {
		colorIndex += uNumColors;
	}

	float texCoord = (colorIndex + 0.5) / uNumColors;
	vec4 checkerColor = texture(uPalette, vec2(texCoord, 0.5));
	float checkerAlpha = checkerColor.a;
	vec3 premultipliedChecker = checkerColor.rgb * checkerAlpha;

	if (uMaskToSourceAlpha) {
		fragColor = vec4(
			premultipliedChecker * texColor.a + texColor.rgb * (1.0 - checkerAlpha),
			texColor.a
		);
		return;
	}

	fragColor = vec4(
		premultipliedChecker + texColor.rgb * (1.0 - checkerAlpha),
		checkerAlpha + texColor.a * (1.0 - checkerAlpha)
	);
}
`,k=(e,r,i)=>{const u=e.createShader(r);if(!u)throw new Error("Failed to create WebGL shader");if(e.shaderSource(u,i),e.compileShader(u),!e.getShaderParameter(u,e.COMPILE_STATUS)){const p=e.getShaderInfoLog(u);throw e.deleteShader(u),new Error(`Checkerboard shader compile failed: ${p??"(no log)"}`)}return u},B=(e,r,i)=>{const u=e.createProgram();if(!u)throw new Error("Failed to create WebGL program");if(e.attachShader(u,r),e.attachShader(u,i),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){const p=e.getProgramInfoLog(u);throw e.deleteProgram(u),new Error(`Checkerboard program link failed: ${p??"(no log)"}`)}return u},I=(e,r,i)=>{const u=k(e,e.VERTEX_SHADER,r),p=k(e,e.FRAGMENT_SHADER,i),b=B(e,u,p);return e.deleteShader(u),e.deleteShader(p),b},G=(e,r)=>{const i=e.createTexture();if(!i)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),i},z=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw a("checkerboard effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const i=I(r,R,L),u=r.createVertexArray();if(!u)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(u);const p=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),b=r.createBuffer();if(!b)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,b),r.bufferData(r.ARRAY_BUFFER,p,r.STATIC_DRAW);const s=r.getAttribLocation(i,"aPos"),P=r.getAttribLocation(i,"aUv");r.enableVertexAttribArray(s),r.vertexAttribPointer(s,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(P),r.vertexAttribPointer(P,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const t=document.createElement("canvas");t.width=1,t.height=1;const M=t.getContext("2d",{willReadFrequently:!0});if(!M)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,program:i,vao:u,vbo:b,sourceTexture:G(r,r.LINEAR),paletteTexture:G(r,r.NEAREST),colorCtx:M,uniforms:{uSource:r.getUniformLocation(i,"uSource"),uPalette:r.getUniformLocation(i,"uPalette"),uResolution:r.getUniformLocation(i,"uResolution"),uNumColors:r.getUniformLocation(i,"uNumColors"),uCellSize:r.getUniformLocation(i,"uCellSize"),uSpacing:r.getUniformLocation(i,"uSpacing"),uAngle:r.getUniformLocation(i,"uAngle"),uOffset:r.getUniformLocation(i,"uOffset"),uMaskToSourceAlpha:r.getUniformLocation(i,"uMaskToSourceAlpha")},cachedPaletteKey:"",palettePixelData:new Uint8Array(0)}},W=(e,r)=>{const i=r.join("|");if(!(e.cachedPaletteKey!==i))return!1;e.cachedPaletteKey=i;const p=r.length*4;e.palettePixelData.length!==p&&(e.palettePixelData=new Uint8Array(p));const{palettePixelData:b}=e;for(let s=0;s<r.length;s++){const P=(0,x.zp)(e.colorCtx,r[s]);b[s*4]=P[0],b[s*4+1]=P[1],b[s*4+2]=P[2],b[s*4+3]=P[3]}return!0},$=f({type:"remotion/checkerboard",label:"checkerboard()",documentationLink:"https://www.remotion.dev/docs/effects/checkerboard",calculateKey:e=>{const r=S(e),i=r.maskToSourceAlpha?"-mask-to-source-alpha":"";return`checkerboard-${r.colors.join("|")}-${r.cellSize}-${r.spacing}-${r.angle}-${r.offsetX}-${r.offsetY}${i}`},implementations:{webgpu:y.Internals.createEffectImplementation({setup:e=>(0,T.o)(e,"checkerboard"),apply:({source:e,width:r,height:i,params:u,state:p,gpuDevice:b})=>{if(!b)throw new Error("A WebGPU device is required for the checkerboard effect");const s=S(u),P=(0,T.B)(p,s.colors),t=new Float32Array([r,i,s.colors.length,s.cellSize,s.spacing,s.angle*Math.PI/180,s.offsetX,s.offsetY,s.maskToSourceAlpha?1:0,0,0,0]);(0,E.UI)({state:p,source:e,width:r,height:i,device:b,shader:l,uniformData:t},{sourceFilter:null,auxiliaryTexture:{data:P,width:s.colors.length,height:1,format:"rgba8unorm"}})},cleanup:E.Gl}),webgl2:y.Internals.createEffectImplementation({setup:e=>z(e),apply:({source:e,width:r,height:i,params:u,state:p,flipSourceY:b})=>{const s=S(u),P=W(p,s.colors),{gl:t,program:M,sourceTexture:X,paletteTexture:Y,uniforms:v,vao:H}=p;t.viewport(0,0,r,i),t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,X),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Y),P&&(t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,s.colors.length,1,0,t.RGBA,t.UNSIGNED_BYTE,p.palettePixelData),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)),t.useProgram(M),v.uSource&&t.uniform1i(v.uSource,0),v.uPalette&&t.uniform1i(v.uPalette,1),v.uResolution&&t.uniform2f(v.uResolution,r,i),v.uNumColors&&t.uniform1f(v.uNumColors,s.colors.length),v.uCellSize&&t.uniform1f(v.uCellSize,s.cellSize),v.uSpacing&&t.uniform1f(v.uSpacing,s.spacing),v.uAngle&&t.uniform1f(v.uAngle,s.angle*Math.PI/180),v.uOffset&&t.uniform2f(v.uOffset,s.offsetX,s.offsetY),v.uMaskToSourceAlpha&&t.uniform1i(v.uMaskToSourceAlpha,s.maskToSourceAlpha?1:0),t.bindVertexArray(H),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(null)},cleanup:({gl:e,program:r,vao:i,vbo:u,sourceTexture:p,paletteTexture:b})=>{e.deleteTexture(p),e.deleteTexture(b),e.deleteBuffer(u),e.deleteProgram(r),e.deleteVertexArray(i)}})},schema:m,validateParams:F})},4075(N,_,g){g.d(_,{b3:()=>x,c1:()=>T,db:()=>E,fX:()=>y,gu:()=>A});var E=(l,f)=>{if(l===null||typeof l!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(l)}`)},T=(l,f)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(l)}`)},x=(l,f)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(l)}`)},A=(l,f)=>{l!==void 0&&x(l,f)},y=(l,f)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(N,_,g){g.d(_,{DS:()=>y,Gl:()=>l,JR:()=>x,UI:()=>f,fH:()=>A});var E=new WeakMap,T=new WeakSet,x=({device:a,key:n,create:c})=>{if(T.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let h=E.get(a);if(!h){h=new Map,E.set(a,h);const w=h;a.lost.then(()=>{T.add(a),w.clear(),E.delete(a)})}if(h.has(n))return h.get(n);const C=c();return h.set(n,C),C},A=`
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
`,y=(a,n)=>{const c=a.getContext("webgpu");if(!c)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:c,label:n,resources:null}},l=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},f=({state:a,source:n,device:c,shader:h,uniformData:C},w=null)=>{const U=w?.sourceFilter??"linear",o=w?.auxiliaryTexture??null,m="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,S="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,D=Math.max(16,Math.ceil(C.byteLength/16)*16);if(a.resources&&(a.resources.device!==c||a.resources.shader!==h||a.resources.uniformBufferSize!==D||a.resources.sourceFilter!==U||(a.resources.auxiliary?.width??null)!==(o?.width??null)||(a.resources.auxiliary?.height??null)!==(o?.height??null)||(a.resources.auxiliary?.format??null)!==(o?.format??null))&&l(a),!a.resources){const R=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:c,format:R,alphaMode:"premultiplied"});const L=x({device:c,key:JSON.stringify(["single-pass",h,R,U,o?.format??null]),create:()=>{const I=c.createShaderModule({code:h,label:a.label}),G=c.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),z=c.createRenderPipeline({label:a.label,layout:c.createPipelineLayout({bindGroupLayouts:[G]}),vertex:{module:I,entryPoint:"vertex"},fragment:{module:I,entryPoint:"fragment",targets:[{format:R}]},primitive:{topology:"triangle-list"}}),W=c.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:U,minFilter:U});return{pipeline:z,sampler:W,bindGroupLayout:G}}}),k=c.createBuffer({size:D,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),B=o?{texture:c.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;a.resources={device:c,shader:h,uniformBufferSize:D,sourceFilter:U,auxiliary:B,pipeline:L.pipeline,uniforms:k,sampler:L.sampler,bindGroupLayout:L.bindGroupLayout,source:null}}const{resources:d}=a;if(d.source&&(d.source.width!==m||d.source.height!==S)&&(d.source.texture.destroy(),d.source=null),!d.source){const R=c.createTexture({size:[m,S],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),L=c.createBindGroup({layout:d.bindGroupLayout,entries:[...d.auxiliary?[{binding:3,resource:d.auxiliary.texture.createView()}]:[],{binding:0,resource:R.createView()},{binding:1,resource:d.sampler},{binding:2,resource:{buffer:d.uniforms}}]});d.source={texture:R,bindGroup:L,width:m,height:S}}o&&d.auxiliary&&d.auxiliary.uploadedData!==o.data&&(c.queue.writeTexture({texture:d.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),d.auxiliary.uploadedData=o.data),c.queue.copyExternalImageToTexture({source:n},{texture:d.source.texture,premultipliedAlpha:!0},[m,S]),c.queue.writeBuffer(d.uniforms,0,C);const O=c.createCommandEncoder(),F=O.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});F.setPipeline(d.pipeline),F.setBindGroup(0,d.source.bindGroup),F.draw(3),F.end(),c.queue.submit([O.finish()])}},7525(N,_,g){g.d(_,{B:()=>A,o:()=>x});var E=g(9728),T=g(8197),x=(y,l)=>{const f=document.createElement("canvas");f.width=1,f.height=1;const a=f.getContext("2d",{willReadFrequently:!0});if(!a)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,E.DS)(y,l),colorContext:a,colors:null}},A=(y,l)=>{const f=JSON.stringify(l);if(y.colors?.key===f)return y.colors.data;const a=new Uint8Array(l.length*4);for(let n=0;n<l.length;n++)a.set((0,T.zp)(y.colorContext,l[n]),n*4);return y.colors={key:f,data:a},a}},8197(N,_,g){g.d(_,{$j:()=>x,FC:()=>n,HQ:()=>y,J:()=>f,Oj:()=>w,PQ:()=>T,XP:()=>h,Xb:()=>a,cz:()=>C,n7:()=>A,y0:()=>l,yk:()=>c,zp:()=>U});var E=g(4075),T=1,x=0,A=0,y={type:"number",min:0,max:1,step:.01,default:T,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:T,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:x,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:A,description:"Degrees"},n=(o,m)=>{o!==void 0&&(0,E.c1)(o,m)},c=(o,m)=>{if(o<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(o)}`)},h=(o,m)=>{if(o<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(o)}`)},C=(o,m)=>{if(o<-1)throw new TypeError(`"${m}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(o)}`)},w=o=>Math.max(0,Math.min(255,o)),U=(o,m)=>{o.clearRect(0,0,1,1),o.fillStyle=m,o.fillRect(0,0,1,1);const{data:S}=o.getImageData(0,0,1,1);return[S[0],S[1],S[2],S[3]]}}}]);
