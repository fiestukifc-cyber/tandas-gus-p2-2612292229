"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[7750],{4075(O,U,h){h.d(U,{b3:()=>v,c1:()=>y,db:()=>_,fX:()=>T,gu:()=>b});var _=(s,f)=>{if(s===null||typeof s!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(s)}`)},y=(s,f)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(s)}`)},v=(s,f)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(s)}`)},b=(s,f)=>{s!==void 0&&v(s,f)},T=(s,f)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(O,U,h){h.d(U,{DS:()=>T,Gl:()=>s,JR:()=>v,UI:()=>f,fH:()=>b});var _=new WeakMap,y=new WeakSet,v=({device:i,key:n,create:c})=>{if(y.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let x=_.get(i);if(!x){x=new Map,_.set(i,x);const L=x;i.lost.then(()=>{y.add(i),L.clear(),_.delete(i)})}if(x.has(n))return x.get(n);const S=c();return x.set(n,S),S},b=`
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
`,T=(i,n)=>{const c=i.getContext("webgpu");if(!c)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:c,label:n,resources:null}},s=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},f=({state:i,source:n,device:c,shader:x,uniformData:S},L=null)=>{const w=L?.sourceFilter??"linear",o=L?.auxiliaryTexture??null,g="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,A="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,C=Math.max(16,Math.ceil(S.byteLength/16)*16);if(i.resources&&(i.resources.device!==c||i.resources.shader!==x||i.resources.uniformBufferSize!==C||i.resources.sourceFilter!==w||(i.resources.auxiliary?.width??null)!==(o?.width??null)||(i.resources.auxiliary?.height??null)!==(o?.height??null)||(i.resources.auxiliary?.format??null)!==(o?.format??null))&&s(i),!i.resources){const R=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:c,format:R,alphaMode:"premultiplied"});const D=v({device:c,key:JSON.stringify(["single-pass",x,R,w,o?.format??null]),create:()=>{const I=c.createShaderModule({code:x,label:i.label}),N=c.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),$=c.createRenderPipeline({label:i.label,layout:c.createPipelineLayout({bindGroupLayouts:[N]}),vertex:{module:I,entryPoint:"vertex"},fragment:{module:I,entryPoint:"fragment",targets:[{format:R}]},primitive:{topology:"triangle-list"}}),W=c.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:w,minFilter:w});return{pipeline:$,sampler:W,bindGroupLayout:N}}}),k=c.createBuffer({size:C,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),B=o?{texture:c.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;i.resources={device:c,shader:x,uniformBufferSize:C,sourceFilter:w,auxiliary:B,pipeline:D.pipeline,uniforms:k,sampler:D.sampler,bindGroupLayout:D.bindGroupLayout,source:null}}const{resources:p}=i;if(p.source&&(p.source.width!==g||p.source.height!==A)&&(p.source.texture.destroy(),p.source=null),!p.source){const R=c.createTexture({size:[g,A],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),D=c.createBindGroup({layout:p.bindGroupLayout,entries:[...p.auxiliary?[{binding:3,resource:p.auxiliary.texture.createView()}]:[],{binding:0,resource:R.createView()},{binding:1,resource:p.sampler},{binding:2,resource:{buffer:p.uniforms}}]});p.source={texture:R,bindGroup:D,width:g,height:A}}o&&p.auxiliary&&p.auxiliary.uploadedData!==o.data&&(c.queue.writeTexture({texture:p.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),p.auxiliary.uploadedData=o.data),c.queue.copyExternalImageToTexture({source:n},{texture:p.source.texture,premultipliedAlpha:!0},[g,A]),c.queue.writeBuffer(p.uniforms,0,S);const F=c.createCommandEncoder(),G=F.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});G.setPipeline(p.pipeline),G.setBindGroup(0,p.source.bindGroup),G.draw(3),G.end(),c.queue.submit([F.finish()])}},7525(O,U,h){h.d(U,{B:()=>b,o:()=>v});var _=h(9728),y=h(8197),v=(T,s)=>{const f=document.createElement("canvas");f.width=1,f.height=1;const i=f.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,_.DS)(T,s),colorContext:i,colors:null}},b=(T,s)=>{const f=JSON.stringify(s);if(T.colors?.key===f)return T.colors.data;const i=new Uint8Array(s.length*4);for(let n=0;n<s.length;n++)i.set((0,y.zp)(T.colorContext,s[n]),n*4);return T.colors={key:f,data:i},i}},8197(O,U,h){h.d(U,{$j:()=>v,FC:()=>n,HQ:()=>T,J:()=>f,Oj:()=>L,PQ:()=>y,XP:()=>x,Xb:()=>i,cz:()=>S,n7:()=>b,y0:()=>s,yk:()=>c,zp:()=>w});var _=h(4075),y=1,v=0,b=0,T={type:"number",min:0,max:1,step:.01,default:y,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:y,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:b,description:"Degrees"},n=(o,g)=>{o!==void 0&&(0,_.c1)(o,g)},c=(o,g)=>{if(o<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(o)}`)},x=(o,g)=>{if(o<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(o)}`)},S=(o,g)=>{if(o<-1)throw new TypeError(`"${g}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(o)}`)},L=o=>Math.max(0,Math.min(255,o)),w=(o,g)=>{o.clearRect(0,0,1,1),o.fillStyle=g,o.fillRect(0,0,1,1);const{data:A}=o.getImageData(0,0,1,1);return[A[0],A[1],A[2],A[3]]}},7750(O,U,h){h.r(U),h.d(U,{lines:()=>H,linesSchema:()=>A});var _=h(9728),y=h(7525),v=h(8197),b=h(4075),T=h(3947),s=`
${_.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var palette: texture_2d<f32>;
struct Params {
 geometry: vec4f,
 stripe: vec4f,
 flags: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}
fn glslModulo(value: f32, divisor: f32) -> f32 { return value - divisor * floor(value / divisor); }
fn paletteColor(index: f32) -> vec4f { return textureLoad(palette, vec2i(i32(index), 0), 0); }

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let texColor = sampleSource(vUv);
 let thickness = max(params.stripe.x, 0.001);
 let spacing = max(params.stripe.y, 0.001);
 let cycle = spacing * params.geometry.z;
 let centered = vec2f(input.position.x, params.geometry.y - input.position.y) - params.geometry.xy * 0.5;
 let s = sin(params.stripe.z);
 let c = cos(params.stripe.z);
 let rotated = vec2f(centered.x * c - centered.y * s, centered.x * s + centered.y * c);
 var axis = select(rotated.x, rotated.y, params.geometry.w == 0.0);

 var position = glslModulo(axis + params.stripe.w, cycle);
 if (position < 0.0) { position += cycle; }
 let colorIndex = floor(position / spacing);
 let inStripe = glslModulo(position, spacing);
 if (inStripe > thickness) { return texColor; }

 let overlay = paletteColor(colorIndex);
 let premultiplied = overlay.rgb * overlay.a;
 if (params.flags.x != 0.0) {
  return vec4f(premultiplied * texColor.a + texColor.rgb * (1.0 - overlay.a), texColor.a);
 }
 return vec4f(premultiplied + texColor.rgb * (1.0 - overlay.a), overlay.a + texColor.a * (1.0 - overlay.a));

}
`,{createEffect:f,createWebGL2ContextError:i}=T.Internals,n=["horizontal","vertical"],c=["#dff4ff","#7cc6ff"],x="horizontal",S=40,L=0,w=0,o=0,g=!1,A={colors:{type:"array",item:{type:"color"},default:c,minLength:2,newItemDefault:"#ff0000",description:"Colors",keyframable:!1},direction:{type:"enum",variants:{horizontal:{},vertical:{}},default:x,description:"Direction"},thickness:{type:"number",min:.1,max:400,step:.1,default:S,description:"Thickness",hiddenFromList:!1},gap:{type:"number",min:0,max:400,step:.1,default:L,description:"Gap",hiddenFromList:!1},angle:{type:"rotation-degrees",step:1,default:w,description:"Angle"},offset:{type:"number",step:.1,default:o,description:"Offset",hiddenFromList:!1},maskToSourceAlpha:{type:"boolean",default:g,description:"Mask to source alpha"}},C=e=>{const r=e.thickness??S,a=e.gap??L;return{colors:e.colors??c,direction:e.direction??x,thickness:r,spacing:r+a,angle:e.angle??w,offset:e.offset??o,maskToSourceAlpha:e.maskToSourceAlpha??g}},p=e=>e.length===2?`"${e[0]}" or "${e[1]}"`:`${e.slice(0,-1).map(r=>`"${r}"`).join(", ")} or "${e[e.length-1]}"`,F=(e,r)=>{if(e<=0)throw new TypeError(`"${r}" must be greater than 0, but got ${JSON.stringify(e)}`)},G=(e,r)=>{if(e<0)throw new TypeError(`"${r}" must be greater than or equal to 0, but got ${JSON.stringify(e)}`)},R=e=>{if(e!==void 0){if(!Array.isArray(e)||e.length<2)throw new TypeError(`"colors" must be an array with at least 2 colors, but got ${JSON.stringify(e)}`);for(let r=0;r<e.length;r++)(0,b.b3)(e[r],`colors[${r}]`)}},D=e=>{if(e!==void 0&&(typeof e!="string"||!n.includes(e)))throw new TypeError(`"direction" must be ${p(n)}, but got ${JSON.stringify(e)}`)},k=e=>{(0,b.db)(e,"Lines"),R(e.colors),D(e.direction),(0,v.FC)(e.thickness,"thickness"),(0,v.FC)(e.gap,"gap"),(0,v.FC)(e.angle,"angle"),(0,v.FC)(e.offset,"offset"),(0,b.fX)(e.maskToSourceAlpha,"maskToSourceAlpha");const r=e.thickness??S,a=e.gap??L;F(r,"thickness"),G(a,"gap")},B=`#version 300 es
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
uniform sampler2D uPalette;
uniform vec2 uResolution;
uniform float uNumColors;
uniform int uDirection;
uniform float uThickness;
uniform float uSpacing;
uniform float uAngle;
uniform float uOffset;
uniform bool uMaskToSourceAlpha;

void main() {
	vec4 texColor = texture(uSource, vUv);
	float thickness = max(uThickness, 0.001);
float spacing = max(uSpacing, 0.001);
float cycle = spacing * uNumColors;
vec2 centered = gl_FragCoord.xy - uResolution * 0.5;
float s = sin(uAngle);
float c = cos(uAngle);
	vec2 rotated = vec2(
		centered.x * c - centered.y * s,
		centered.x * s + centered.y * c
	);
	float axis = uDirection == 0 ? rotated.y : rotated.x;
	float position = mod(axis + uOffset, cycle);
	if (position < 0.0) {
		position += cycle;
	}

	float colorIndex = floor(position / spacing);
	float inStripe = mod(position, spacing);
	if (inStripe > thickness) {
		fragColor = texColor;
		return;
	}

	float texCoord = (colorIndex + 0.5) / uNumColors;
	vec4 lineColor = texture(uPalette, vec2(texCoord, 0.5));
	float lineAlpha = lineColor.a;
	vec3 premultipliedLine = lineColor.rgb * lineAlpha;

	if (uMaskToSourceAlpha) {
		fragColor = vec4(
			premultipliedLine * texColor.a + texColor.rgb * (1.0 - lineAlpha),
			texColor.a
		);
		return;
	}

	fragColor = vec4(
		premultipliedLine + texColor.rgb * (1.0 - lineAlpha),
		lineAlpha + texColor.a * (1.0 - lineAlpha)
	);
}
`,N=(e,r,a)=>{const l=e.createShader(r);if(!l)throw new Error("Failed to create WebGL shader");if(e.shaderSource(l,a),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)){const d=e.getShaderInfoLog(l);throw e.deleteShader(l),new Error(`Lines shader compile failed: ${d??"(no log)"}`)}return l},$=(e,r,a)=>{const l=e.createProgram();if(!l)throw new Error("Failed to create WebGL program");if(e.attachShader(l,r),e.attachShader(l,a),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){const d=e.getProgramInfoLog(l);throw e.deleteProgram(l),new Error(`Lines program link failed: ${d??"(no log)"}`)}return l},W=(e,r,a)=>{const l=N(e,e.VERTEX_SHADER,r),d=N(e,e.FRAGMENT_SHADER,a),E=$(e,l,d);return e.deleteShader(l),e.deleteShader(d),E},X=(e,r)=>{const a=e.createTexture();if(!a)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),a},K=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw i("lines effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const a=W(r,B,I),l=r.createVertexArray();if(!l)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(l);const d=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),E=r.createBuffer();if(!E)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,E),r.bufferData(r.ARRAY_BUFFER,d,r.STATIC_DRAW);const u=r.getAttribLocation(a,"aPos"),P=r.getAttribLocation(a,"aUv");r.enableVertexAttribArray(u),r.vertexAttribPointer(u,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(P),r.vertexAttribPointer(P,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const t=document.createElement("canvas");t.width=1,t.height=1;const M=t.getContext("2d",{willReadFrequently:!0});if(!M)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,program:a,vao:l,vbo:E,sourceTexture:X(r,r.LINEAR),paletteTexture:X(r,r.NEAREST),colorCtx:M,uniforms:{uSource:r.getUniformLocation(a,"uSource"),uPalette:r.getUniformLocation(a,"uPalette"),uResolution:r.getUniformLocation(a,"uResolution"),uNumColors:r.getUniformLocation(a,"uNumColors"),uDirection:r.getUniformLocation(a,"uDirection"),uThickness:r.getUniformLocation(a,"uThickness"),uSpacing:r.getUniformLocation(a,"uSpacing"),uAngle:r.getUniformLocation(a,"uAngle"),uOffset:r.getUniformLocation(a,"uOffset"),uMaskToSourceAlpha:r.getUniformLocation(a,"uMaskToSourceAlpha")},cachedPaletteKey:"",palettePixelData:new Uint8Array(0)}},V=(e,r)=>{const a=r.join("|");if(!(e.cachedPaletteKey!==a))return!1;e.cachedPaletteKey=a;const d=r.length*4;e.palettePixelData.length!==d&&(e.palettePixelData=new Uint8Array(d));const{palettePixelData:E}=e;for(let u=0;u<r.length;u++){const P=(0,v.zp)(e.colorCtx,r[u]);E[u*4]=P[0],E[u*4+1]=P[1],E[u*4+2]=P[2],E[u*4+3]=P[3]}return!0},H=f({type:"dev.remotion.effects.lines",label:"lines()",documentationLink:"https://www.remotion.dev/docs/effects/lines",calculateKey:e=>{const r=C(e),a=r.maskToSourceAlpha?"-mask-to-source-alpha":"";return`lines-${r.colors.join("|")}-${r.direction}-${r.thickness}-${r.spacing}-${r.angle}-${r.offset}${a}`},implementations:{webgpu:T.Internals.createEffectImplementation({setup:e=>(0,y.o)(e,"lines"),apply:({source:e,width:r,height:a,params:l,state:d,gpuDevice:E})=>{if(!E)throw new Error("A WebGPU device is required for the lines effect");const u=C(l),P=(0,y.B)(d,u.colors),t=new Float32Array([r,a,u.colors.length,u.direction==="horizontal"?0:1,u.thickness,u.spacing,u.angle*Math.PI/180,u.offset,u.maskToSourceAlpha?1:0,0,0,0]);(0,_.UI)({state:d,source:e,width:r,height:a,device:E,shader:s,uniformData:t},{sourceFilter:null,auxiliaryTexture:{data:P,width:u.colors.length,height:1,format:"rgba8unorm"}})},cleanup:_.Gl}),webgl2:T.Internals.createEffectImplementation({setup:e=>K(e),apply:({source:e,width:r,height:a,params:l,state:d,flipSourceY:E})=>{const u=C(l),P=V(d,u.colors),{gl:t,program:M,sourceTexture:z,paletteTexture:J,uniforms:m,vao:j}=d;t.viewport(0,0,r,a),t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,z),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,J),P&&(t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,u.colors.length,1,0,t.RGBA,t.UNSIGNED_BYTE,d.palettePixelData),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)),t.useProgram(M),m.uSource&&t.uniform1i(m.uSource,0),m.uPalette&&t.uniform1i(m.uPalette,1),m.uResolution&&t.uniform2f(m.uResolution,r,a),m.uNumColors&&t.uniform1f(m.uNumColors,u.colors.length),m.uDirection&&t.uniform1i(m.uDirection,u.direction==="horizontal"?0:1),m.uThickness&&t.uniform1f(m.uThickness,u.thickness),m.uSpacing&&t.uniform1f(m.uSpacing,u.spacing),m.uAngle&&t.uniform1f(m.uAngle,u.angle*Math.PI/180),m.uOffset&&t.uniform1f(m.uOffset,u.offset),m.uMaskToSourceAlpha&&t.uniform1i(m.uMaskToSourceAlpha,u.maskToSourceAlpha?1:0),t.bindVertexArray(j),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(null)},cleanup:({gl:e,program:r,vao:a,vbo:l,sourceTexture:d,paletteTexture:E})=>{e.deleteTexture(d),e.deleteTexture(E),e.deleteBuffer(l),e.deleteProgram(r),e.deleteVertexArray(a)}})},schema:A,validateParams:k})}}]);
