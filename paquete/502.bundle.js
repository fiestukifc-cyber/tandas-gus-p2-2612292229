"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[502],{4075(F,P,h){h.d(P,{b3:()=>x,c1:()=>E,db:()=>b,fX:()=>T,gu:()=>S});var b=(u,d)=>{if(u===null||typeof u!="object")throw new TypeError(`${d} effect requires a parameters object, but got ${JSON.stringify(u)}`)},E=(u,d)=>{if(typeof u!="number"||!Number.isFinite(u))throw new TypeError(`"${d}" must be a finite number, but got ${JSON.stringify(u)}`)},x=(u,d)=>{if(typeof u!="string"||u.length===0)throw new TypeError(`"${d}" must be a non-empty string, but got ${JSON.stringify(u)}`)},S=(u,d)=>{u!==void 0&&x(u,d)},T=(u,d)=>{if(u!==void 0&&typeof u!="boolean")throw new TypeError(`"${d}" must be a boolean, but got ${JSON.stringify(u)}`)}},9728(F,P,h){h.d(P,{DS:()=>T,Gl:()=>u,JR:()=>x,UI:()=>d,fH:()=>S});var b=new WeakMap,E=new WeakSet,x=({device:a,key:n,create:c})=>{if(E.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let v=b.get(a);if(!v){v=new Map,b.set(a,v);const U=v;a.lost.then(()=>{E.add(a),U.clear(),b.delete(a)})}if(v.has(n))return v.get(n);const _=c();return v.set(n,_),_},S=`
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
`,T=(a,n)=>{const c=a.getContext("webgpu");if(!c)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:c,label:n,resources:null}},u=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},d=({state:a,source:n,device:c,shader:v,uniformData:_},U=null)=>{const L=U?.sourceFilter??"linear",o=U?.auxiliaryTexture??null,m="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,A="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,D=Math.max(16,Math.ceil(_.byteLength/16)*16);if(a.resources&&(a.resources.device!==c||a.resources.shader!==v||a.resources.uniformBufferSize!==D||a.resources.sourceFilter!==L||(a.resources.auxiliary?.width??null)!==(o?.width??null)||(a.resources.auxiliary?.height??null)!==(o?.height??null)||(a.resources.auxiliary?.format??null)!==(o?.format??null))&&u(a),!a.resources){const C=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:c,format:C,alphaMode:"premultiplied"});const R=x({device:c,key:JSON.stringify(["single-pass",v,C,L,o?.format??null]),create:()=>{const N=c.createShaderModule({code:v,label:a.label}),O=c.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),$=c.createRenderPipeline({label:a.label,layout:c.createPipelineLayout({bindGroupLayouts:[O]}),vertex:{module:N,entryPoint:"vertex"},fragment:{module:N,entryPoint:"fragment",targets:[{format:C}]},primitive:{topology:"triangle-list"}}),z=c.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:L,minFilter:L});return{pipeline:$,sampler:z,bindGroupLayout:O}}}),M=c.createBuffer({size:D,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),W=o?{texture:c.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;a.resources={device:c,shader:v,uniformBufferSize:D,sourceFilter:L,auxiliary:W,pipeline:R.pipeline,uniforms:M,sampler:R.sampler,bindGroupLayout:R.bindGroupLayout,source:null}}const{resources:p}=a;if(p.source&&(p.source.width!==m||p.source.height!==A)&&(p.source.texture.destroy(),p.source=null),!p.source){const C=c.createTexture({size:[m,A],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),R=c.createBindGroup({layout:p.bindGroupLayout,entries:[...p.auxiliary?[{binding:3,resource:p.auxiliary.texture.createView()}]:[],{binding:0,resource:C.createView()},{binding:1,resource:p.sampler},{binding:2,resource:{buffer:p.uniforms}}]});p.source={texture:C,bindGroup:R,width:m,height:A}}o&&p.auxiliary&&p.auxiliary.uploadedData!==o.data&&(c.queue.writeTexture({texture:p.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),p.auxiliary.uploadedData=o.data),c.queue.copyExternalImageToTexture({source:n},{texture:p.source.texture,premultipliedAlpha:!0},[m,A]),c.queue.writeBuffer(p.uniforms,0,_);const G=c.createCommandEncoder(),I=G.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});I.setPipeline(p.pipeline),I.setBindGroup(0,p.source.bindGroup),I.draw(3),I.end(),c.queue.submit([G.finish()])}},7525(F,P,h){h.d(P,{B:()=>S,o:()=>x});var b=h(9728),E=h(8197),x=(T,u)=>{const d=document.createElement("canvas");d.width=1,d.height=1;const a=d.getContext("2d",{willReadFrequently:!0});if(!a)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,b.DS)(T,u),colorContext:a,colors:null}},S=(T,u)=>{const d=JSON.stringify(u);if(T.colors?.key===d)return T.colors.data;const a=new Uint8Array(u.length*4);for(let n=0;n<u.length;n++)a.set((0,E.zp)(T.colorContext,u[n]),n*4);return T.colors={key:d,data:a},a}},8197(F,P,h){h.d(P,{$j:()=>x,FC:()=>n,HQ:()=>T,J:()=>d,Oj:()=>U,PQ:()=>E,XP:()=>v,Xb:()=>a,cz:()=>_,n7:()=>S,y0:()=>u,yk:()=>c,zp:()=>L});var b=h(4075),E=1,x=0,S=0,T={type:"number",min:0,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},u={type:"number",min:0,step:.01,default:E,description:"Amount",hiddenFromList:!1},d={type:"number",min:-1,max:1,step:.01,default:x,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:S,description:"Degrees"},n=(o,m)=>{o!==void 0&&(0,b.c1)(o,m)},c=(o,m)=>{if(o<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(o)}`)},v=(o,m)=>{if(o<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(o)}`)},_=(o,m)=>{if(o<-1)throw new TypeError(`"${m}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(o)}`)},U=o=>Math.max(0,Math.min(255,o)),L=(o,m)=>{o.clearRect(0,0,1,1),o.fillStyle=m,o.fillRect(0,0,1,1);const{data:A}=o.getImageData(0,0,1,1);return[A[0],A[1],A[2],A[3]]}},502(F,P,h){h.r(P),h.d(P,{zigzag:()=>K,zigzagSchema:()=>p});var b=h(9728),E=h(7525),x=h(8197),S=h(4075),T=h(3947),u=`
${b.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var palette: texture_2d<f32>;
struct Params {
 geometry: vec4f,
 stripe: vec4f,
 flags: vec4f,
 wave: vec4f,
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
 let waveAxis = select(rotated.y, rotated.x, params.geometry.w == 0.0);
let phase = fract(waveAxis / max(params.wave.y, 0.001));
 axis += (1.0 - abs(phase * 2.0 - 1.0) * 2.0) * params.wave.x;

 var position = glslModulo(axis + params.stripe.w, cycle);
 if (position < 0.0) { position += cycle; }
 // Snap rounding noise at exact band boundaries before choosing the palette entry.
 var stripeIndex = position / spacing;
 let nearestIndex = floor(stripeIndex + 0.5);
 if (abs(stripeIndex - nearestIndex) < 0.00001) { stripeIndex = nearestIndex; }
 let colorIndex = glslModulo(floor(stripeIndex), params.geometry.z);
 let inStripe = glslModulo(position, spacing);
 if (inStripe > thickness) { return texColor; }

 let overlay = paletteColor(colorIndex);
 let premultiplied = overlay.rgb * overlay.a;
 if (params.flags.x != 0.0) {
  return vec4f(premultiplied * texColor.a + texColor.rgb * (1.0 - overlay.a), texColor.a);
 }
 return vec4f(premultiplied + texColor.rgb * (1.0 - overlay.a), overlay.a + texColor.a * (1.0 - overlay.a));

}
`,{createEffect:d,createWebGL2ContextError:a}=T.Internals,n=["horizontal","vertical"],c=["#dff4ff","#7cc6ff"],v="horizontal",_=40,U=0,L=0,o=0,m=40,A=160,D=!1,p={colors:{type:"array",item:{type:"color"},default:c,minLength:2,newItemDefault:"#ff0000",description:"Colors",keyframable:!1},direction:{type:"enum",variants:{horizontal:{},vertical:{}},default:v,description:"Direction"},thickness:{type:"number",min:.1,max:400,step:.1,default:_,description:"Thickness",hiddenFromList:!1},gap:{type:"number",min:0,max:400,step:.1,default:U,description:"Gap",hiddenFromList:!1},angle:{type:"rotation-degrees",step:1,default:L,description:"Angle"},offset:{type:"number",step:.1,default:o,description:"Offset",hiddenFromList:!1},amplitude:{type:"number",min:0,max:500,step:.1,default:m,description:"Amplitude",hiddenFromList:!1},wavelength:{type:"number",min:1,max:2e3,step:1,default:A,description:"Wavelength",hiddenFromList:!1},maskToSourceAlpha:{type:"boolean",default:D,description:"Mask to source alpha"}},G=e=>{const t=e.thickness??_,i=e.gap??U;return{colors:e.colors??c,direction:e.direction??v,thickness:t,spacing:t+i,angle:e.angle??L,offset:e.offset??o,amplitude:e.amplitude??m,wavelength:e.wavelength??A,maskToSourceAlpha:e.maskToSourceAlpha??D}},I=e=>e.length===2?`"${e[0]}" or "${e[1]}"`:`${e.slice(0,-1).map(t=>`"${t}"`).join(", ")} or "${e[e.length-1]}"`,C=(e,t)=>{if(e<=0)throw new TypeError(`"${t}" must be greater than 0, but got ${JSON.stringify(e)}`)},R=(e,t)=>{if(e<0)throw new TypeError(`"${t}" must be greater than or equal to 0, but got ${JSON.stringify(e)}`)},M=e=>{if(e!==void 0){if(!Array.isArray(e)||e.length<2)throw new TypeError(`"colors" must be an array with at least 2 colors, but got ${JSON.stringify(e)}`);for(let t=0;t<e.length;t++)(0,S.b3)(e[t],`colors[${t}]`)}},W=e=>{if(e!==void 0&&(typeof e!="string"||!n.includes(e)))throw new TypeError(`"direction" must be ${I(n)}, but got ${JSON.stringify(e)}`)},N=e=>{(0,S.db)(e,"Zigzag"),M(e.colors),W(e.direction),(0,x.FC)(e.thickness,"thickness"),(0,x.FC)(e.gap,"gap"),(0,x.FC)(e.angle,"angle"),(0,x.FC)(e.offset,"offset"),(0,x.FC)(e.amplitude,"amplitude"),(0,x.FC)(e.wavelength,"wavelength"),(0,S.fX)(e.maskToSourceAlpha,"maskToSourceAlpha");const t=e.thickness??_,i=e.gap??U,s=e.amplitude??m,g=e.wavelength??A;C(t,"thickness"),R(i,"gap"),R(s,"amplitude"),C(g,"wavelength")},O=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,$=`#version 300 es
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
uniform float uAmplitude;
uniform float uWavelength;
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
	float baseAxis = uDirection == 0 ? rotated.y : rotated.x;
	float zigzagAxis = uDirection == 0 ? rotated.x : rotated.y;
	float wavePhase = fract(zigzagAxis / max(uWavelength, 0.001));
	float zigzagOffset = (1.0 - abs(wavePhase * 2.0 - 1.0) * 2.0) * uAmplitude;
	float position = mod(baseAxis + zigzagOffset + uOffset, cycle);
	if (position < 0.0) {
		position += cycle;
	}

	// Snap rounding noise at exact band boundaries before choosing the palette entry.
	float stripeIndex = position / spacing;
	float nearestIndex = floor(stripeIndex + 0.5);
	if (abs(stripeIndex - nearestIndex) < 0.00001) stripeIndex = nearestIndex;
	float colorIndex = mod(floor(stripeIndex), uNumColors);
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
`,z=(e,t,i)=>{const s=e.createShader(t);if(!s)throw new Error("Failed to create WebGL shader");if(e.shaderSource(s,i),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS)){const g=e.getShaderInfoLog(s);throw e.deleteShader(s),new Error(`Zigzag shader compile failed: ${g??"(no log)"}`)}return s},X=(e,t,i)=>{const s=e.createProgram();if(!s)throw new Error("Failed to create WebGL program");if(e.attachShader(s,t),e.attachShader(s,i),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){const g=e.getProgramInfoLog(s);throw e.deleteProgram(s),new Error(`Zigzag program link failed: ${g??"(no log)"}`)}return s},V=(e,t,i)=>{const s=z(e,e.VERTEX_SHADER,t),g=z(e,e.FRAGMENT_SHADER,i),y=X(e,s,g);return e.deleteShader(s),e.deleteShader(g),y},B=(e,t)=>{const i=e.createTexture();if(!i)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),i},H=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw a("zigzag effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const i=V(t,O,$),s=t.createVertexArray();if(!s)throw new Error("Failed to create WebGL vertex array");t.bindVertexArray(s);const g=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),y=t.createBuffer();if(!y)throw new Error("Failed to create WebGL buffer");t.bindBuffer(t.ARRAY_BUFFER,y),t.bufferData(t.ARRAY_BUFFER,g,t.STATIC_DRAW);const l=t.getAttribLocation(i,"aPos"),w=t.getAttribLocation(i,"aUv");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(w),t.vertexAttribPointer(w,2,t.FLOAT,!1,16,8),t.bindVertexArray(null);const r=document.createElement("canvas");r.width=1,r.height=1;const k=r.getContext("2d",{willReadFrequently:!0});if(!k)throw new Error("Failed to acquire 2D context for color parsing");return{gl:t,program:i,vao:s,vbo:y,sourceTexture:B(t,t.LINEAR),paletteTexture:B(t,t.NEAREST),colorCtx:k,uniforms:{uSource:t.getUniformLocation(i,"uSource"),uPalette:t.getUniformLocation(i,"uPalette"),uResolution:t.getUniformLocation(i,"uResolution"),uNumColors:t.getUniformLocation(i,"uNumColors"),uDirection:t.getUniformLocation(i,"uDirection"),uThickness:t.getUniformLocation(i,"uThickness"),uSpacing:t.getUniformLocation(i,"uSpacing"),uAngle:t.getUniformLocation(i,"uAngle"),uOffset:t.getUniformLocation(i,"uOffset"),uAmplitude:t.getUniformLocation(i,"uAmplitude"),uWavelength:t.getUniformLocation(i,"uWavelength"),uMaskToSourceAlpha:t.getUniformLocation(i,"uMaskToSourceAlpha")},cachedPaletteKey:"",palettePixelData:new Uint8Array(0)}},J=(e,t)=>{const i=t.join("|");if(!(e.cachedPaletteKey!==i))return!1;e.cachedPaletteKey=i;const g=t.length*4;e.palettePixelData.length!==g&&(e.palettePixelData=new Uint8Array(g));const{palettePixelData:y}=e;for(let l=0;l<t.length;l++){const w=(0,x.zp)(e.colorCtx,t[l]);y[l*4]=w[0],y[l*4+1]=w[1],y[l*4+2]=w[2],y[l*4+3]=w[3]}return!0},K=d({type:"dev.remotion.effects.zigzag",label:"zigzag()",documentationLink:"https://www.remotion.dev/docs/effects/zigzag",calculateKey:e=>{const t=G(e),i=t.maskToSourceAlpha?"-mask-to-source-alpha":"";return`zigzag-${t.colors.join("|")}-${t.direction}-${t.thickness}-${t.spacing}-${t.angle}-${t.offset}-${t.amplitude}-${t.wavelength}${i}`},implementations:{webgpu:T.Internals.createEffectImplementation({setup:e=>(0,E.o)(e,"zigzag"),apply:({source:e,width:t,height:i,params:s,state:g,gpuDevice:y})=>{if(!y)throw new Error("A WebGPU device is required for the zigzag effect");const l=G(s),w=(0,E.B)(g,l.colors),r=new Float32Array([t,i,l.colors.length,l.direction==="horizontal"?0:1,l.thickness,l.spacing,l.angle*Math.PI/180,l.offset,l.maskToSourceAlpha?1:0,0,0,0,l.amplitude,l.wavelength,0,0]);(0,b.UI)({state:g,source:e,width:t,height:i,device:y,shader:u,uniformData:r},{sourceFilter:null,auxiliaryTexture:{data:w,width:l.colors.length,height:1,format:"rgba8unorm"}})},cleanup:b.Gl}),webgl2:T.Internals.createEffectImplementation({setup:e=>H(e),apply:({source:e,width:t,height:i,params:s,state:g,flipSourceY:y})=>{const l=G(s),w=J(g,l.colors),{gl:r,program:k,sourceTexture:Y,paletteTexture:Z,uniforms:f,vao:j}=g;r.viewport(0,0,t,i),r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,Y),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,Z),w&&(r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,l.colors.length,1,0,r.RGBA,r.UNSIGNED_BYTE,g.palettePixelData),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)),r.useProgram(k),f.uSource&&r.uniform1i(f.uSource,0),f.uPalette&&r.uniform1i(f.uPalette,1),f.uResolution&&r.uniform2f(f.uResolution,t,i),f.uNumColors&&r.uniform1f(f.uNumColors,l.colors.length),f.uDirection&&r.uniform1i(f.uDirection,l.direction==="horizontal"?0:1),f.uThickness&&r.uniform1f(f.uThickness,l.thickness),f.uSpacing&&r.uniform1f(f.uSpacing,l.spacing),f.uAngle&&r.uniform1f(f.uAngle,l.angle*Math.PI/180),f.uOffset&&r.uniform1f(f.uOffset,l.offset),f.uAmplitude&&r.uniform1f(f.uAmplitude,l.amplitude),f.uWavelength&&r.uniform1f(f.uWavelength,l.wavelength),f.uMaskToSourceAlpha&&r.uniform1i(f.uMaskToSourceAlpha,l.maskToSourceAlpha?1:0),r.bindVertexArray(j),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null),r.bindTexture(r.TEXTURE_2D,null),r.useProgram(null)},cleanup:({gl:e,program:t,vao:i,vbo:s,sourceTexture:g,paletteTexture:y})=>{e.deleteTexture(g),e.deleteTexture(y),e.deleteBuffer(s),e.deleteProgram(t),e.deleteVertexArray(i)}})},schema:p,validateParams:N})}}]);
