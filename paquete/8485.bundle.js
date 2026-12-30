"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8485],{4075(G,S,v){v.d(S,{b3:()=>g,c1:()=>_,db:()=>y,fX:()=>T,gu:()=>b});var y=(s,d)=>{if(s===null||typeof s!="object")throw new TypeError(`${d} effect requires a parameters object, but got ${JSON.stringify(s)}`)},_=(s,d)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${d}" must be a finite number, but got ${JSON.stringify(s)}`)},g=(s,d)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${d}" must be a non-empty string, but got ${JSON.stringify(s)}`)},b=(s,d)=>{s!==void 0&&g(s,d)},T=(s,d)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${d}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(G,S,v){v.d(S,{DS:()=>T,Gl:()=>s,JR:()=>g,UI:()=>d,fH:()=>b});var y=new WeakMap,_=new WeakSet,g=({device:i,key:n,create:c})=>{if(_.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let x=y.get(i);if(!x){x=new Map,y.set(i,x);const U=x;i.lost.then(()=>{_.add(i),U.clear(),y.delete(i)})}if(x.has(n))return x.get(n);const P=c();return x.set(n,P),P},b=`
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
`,T=(i,n)=>{const c=i.getContext("webgpu");if(!c)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:c,label:n,resources:null}},s=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},d=({state:i,source:n,device:c,shader:x,uniformData:P},U=null)=>{const L=U?.sourceFilter??"linear",o=U?.auxiliaryTexture??null,h="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,A="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,F=Math.max(16,Math.ceil(P.byteLength/16)*16);if(i.resources&&(i.resources.device!==c||i.resources.shader!==x||i.resources.uniformBufferSize!==F||i.resources.sourceFilter!==L||(i.resources.auxiliary?.width??null)!==(o?.width??null)||(i.resources.auxiliary?.height??null)!==(o?.height??null)||(i.resources.auxiliary?.format??null)!==(o?.format??null))&&s(i),!i.resources){const R=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:c,format:R,alphaMode:"premultiplied"});const D=g({device:c,key:JSON.stringify(["single-pass",x,R,L,o?.format??null]),create:()=>{const I=c.createShaderModule({code:x,label:i.label}),M=c.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),B=c.createRenderPipeline({label:i.label,layout:c.createPipelineLayout({bindGroupLayouts:[M]}),vertex:{module:I,entryPoint:"vertex"},fragment:{module:I,entryPoint:"fragment",targets:[{format:R}]},primitive:{topology:"triangle-list"}}),$=c.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:L,minFilter:L});return{pipeline:B,sampler:$,bindGroupLayout:M}}}),N=c.createBuffer({size:F,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),k=o?{texture:c.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;i.resources={device:c,shader:x,uniformBufferSize:F,sourceFilter:L,auxiliary:k,pipeline:D.pipeline,uniforms:N,sampler:D.sampler,bindGroupLayout:D.bindGroupLayout,source:null}}const{resources:p}=i;if(p.source&&(p.source.width!==h||p.source.height!==A)&&(p.source.texture.destroy(),p.source=null),!p.source){const R=c.createTexture({size:[h,A],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),D=c.createBindGroup({layout:p.bindGroupLayout,entries:[...p.auxiliary?[{binding:3,resource:p.auxiliary.texture.createView()}]:[],{binding:0,resource:R.createView()},{binding:1,resource:p.sampler},{binding:2,resource:{buffer:p.uniforms}}]});p.source={texture:R,bindGroup:D,width:h,height:A}}o&&p.auxiliary&&p.auxiliary.uploadedData!==o.data&&(c.queue.writeTexture({texture:p.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),p.auxiliary.uploadedData=o.data),c.queue.copyExternalImageToTexture({source:n},{texture:p.source.texture,premultipliedAlpha:!0},[h,A]),c.queue.writeBuffer(p.uniforms,0,P);const O=c.createCommandEncoder(),C=O.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});C.setPipeline(p.pipeline),C.setBindGroup(0,p.source.bindGroup),C.draw(3),C.end(),c.queue.submit([O.finish()])}},7525(G,S,v){v.d(S,{B:()=>b,o:()=>g});var y=v(9728),_=v(8197),g=(T,s)=>{const d=document.createElement("canvas");d.width=1,d.height=1;const i=d.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,y.DS)(T,s),colorContext:i,colors:null}},b=(T,s)=>{const d=JSON.stringify(s);if(T.colors?.key===d)return T.colors.data;const i=new Uint8Array(s.length*4);for(let n=0;n<s.length;n++)i.set((0,_.zp)(T.colorContext,s[n]),n*4);return T.colors={key:d,data:i},i}},8197(G,S,v){v.d(S,{$j:()=>g,FC:()=>n,HQ:()=>T,J:()=>d,Oj:()=>U,PQ:()=>_,XP:()=>x,Xb:()=>i,cz:()=>P,n7:()=>b,y0:()=>s,yk:()=>c,zp:()=>L});var y=v(4075),_=1,g=0,b=0,T={type:"number",min:0,max:1,step:.01,default:_,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:_,description:"Amount",hiddenFromList:!1},d={type:"number",min:-1,max:1,step:.01,default:g,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:b,description:"Degrees"},n=(o,h)=>{o!==void 0&&(0,y.c1)(o,h)},c=(o,h)=>{if(o<0)throw new TypeError(`"${h}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${h}" must be <= 1, but got ${JSON.stringify(o)}`)},x=(o,h)=>{if(o<0)throw new TypeError(`"${h}" must be >= 0, but got ${JSON.stringify(o)}`)},P=(o,h)=>{if(o<-1)throw new TypeError(`"${h}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${h}" must be <= 1, but got ${JSON.stringify(o)}`)},U=o=>Math.max(0,Math.min(255,o)),L=(o,h)=>{o.clearRect(0,0,1,1),o.fillStyle=h,o.fillRect(0,0,1,1);const{data:A}=o.getImageData(0,0,1,1);return[A[0],A[1],A[2],A[3]]}},8485(G,S,v){v.r(S),v.d(S,{waves:()=>j,wavesSchema:()=>O});var y=v(9728),_=v(7525),g=v(8197),b=v(4075),T=v(3947),s=`
${y.fH}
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
axis += sin((waveAxis / max(params.wave.y, 0.001)) * 6.283185307179586 + params.wave.z) * params.wave.x;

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
`,{createEffect:d,createWebGL2ContextError:i}=T.Internals,n=["horizontal","vertical"],c=["#dff4ff","#7cc6ff"],x="horizontal",P=40,U=0,L=0,o=0,h=24,A=160,F=0,p=!1,O={colors:{type:"array",item:{type:"color"},default:c,minLength:2,newItemDefault:"#ff0000",description:"Colors",keyframable:!1},direction:{type:"enum",variants:{horizontal:{},vertical:{}},default:x,description:"Direction"},thickness:{type:"number",min:.1,max:400,step:.1,default:P,description:"Thickness",hiddenFromList:!1},gap:{type:"number",min:0,max:400,step:.1,default:U,description:"Gap",hiddenFromList:!1},angle:{type:"rotation-degrees",step:1,default:L,description:"Angle"},offset:{type:"number",step:.1,default:o,description:"Offset",hiddenFromList:!1},amplitude:{type:"number",min:0,max:500,step:.1,default:h,description:"Amplitude",hiddenFromList:!1},wavelength:{type:"number",min:1,max:2e3,step:1,default:A,description:"Wavelength",hiddenFromList:!1},phase:{type:"number",min:-360,max:360,step:1,default:F,description:"Phase",hiddenFromList:!1},maskToSourceAlpha:{type:"boolean",default:p,description:"Mask to source alpha"}},C=e=>{const t=e.thickness??P,a=e.gap??U;return{colors:e.colors??c,direction:e.direction??x,thickness:t,spacing:t+a,angle:e.angle??L,offset:e.offset??o,amplitude:e.amplitude??h,wavelength:e.wavelength??A,phase:e.phase??F,maskToSourceAlpha:e.maskToSourceAlpha??p}},R=e=>e.length===2?`"${e[0]}" or "${e[1]}"`:`${e.slice(0,-1).map(t=>`"${t}"`).join(", ")} or "${e[e.length-1]}"`,D=(e,t)=>{if(e<=0)throw new TypeError(`"${t}" must be greater than 0, but got ${JSON.stringify(e)}`)},N=(e,t)=>{if(e<0)throw new TypeError(`"${t}" must be greater than or equal to 0, but got ${JSON.stringify(e)}`)},k=e=>{if(e!==void 0){if(!Array.isArray(e)||e.length<2)throw new TypeError(`"colors" must be an array with at least 2 colors, but got ${JSON.stringify(e)}`);for(let t=0;t<e.length;t++)(0,b.b3)(e[t],`colors[${t}]`)}},I=e=>{if(e!==void 0&&(typeof e!="string"||!n.includes(e)))throw new TypeError(`"direction" must be ${R(n)}, but got ${JSON.stringify(e)}`)},M=e=>{(0,b.db)(e,"Waves"),k(e.colors),I(e.direction),(0,g.FC)(e.thickness,"thickness"),(0,g.FC)(e.gap,"gap"),(0,g.FC)(e.angle,"angle"),(0,g.FC)(e.offset,"offset"),(0,g.FC)(e.amplitude,"amplitude"),(0,g.FC)(e.wavelength,"wavelength"),(0,g.FC)(e.phase,"phase"),(0,b.fX)(e.maskToSourceAlpha,"maskToSourceAlpha");const t=e.thickness??P,a=e.gap??U,l=e.amplitude??h,m=e.wavelength??A;D(t,"thickness"),N(a,"gap"),N(l,"amplitude"),D(m,"wavelength")},B=`#version 300 es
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
uniform float uPhase;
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
	float waveAxis = uDirection == 0 ? rotated.x : rotated.y;
	float waveOffset =
		sin((waveAxis / max(uWavelength, 0.001)) * 6.283185307179586 + uPhase) *
		uAmplitude;
	float position = mod(baseAxis + waveOffset + uOffset, cycle);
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
`,V=(e,t,a)=>{const l=e.createShader(t);if(!l)throw new Error("Failed to create WebGL shader");if(e.shaderSource(l,a),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)){const m=e.getShaderInfoLog(l);throw e.deleteShader(l),new Error(`Waves shader compile failed: ${m??"(no log)"}`)}return l},H=(e,t,a)=>{const l=e.createProgram();if(!l)throw new Error("Failed to create WebGL program");if(e.attachShader(l,t),e.attachShader(l,a),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){const m=e.getProgramInfoLog(l);throw e.deleteProgram(l),new Error(`Waves program link failed: ${m??"(no log)"}`)}return l},K=(e,t,a)=>{const l=V(e,e.VERTEX_SHADER,t),m=V(e,e.FRAGMENT_SHADER,a),E=H(e,l,m);return e.deleteShader(l),e.deleteShader(m),E},X=(e,t)=>{const a=e.createTexture();if(!a)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),a},z=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw i("waves effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const a=K(t,B,$),l=t.createVertexArray();if(!l)throw new Error("Failed to create WebGL vertex array");t.bindVertexArray(l);const m=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),E=t.createBuffer();if(!E)throw new Error("Failed to create WebGL buffer");t.bindBuffer(t.ARRAY_BUFFER,E),t.bufferData(t.ARRAY_BUFFER,m,t.STATIC_DRAW);const u=t.getAttribLocation(a,"aPos"),w=t.getAttribLocation(a,"aUv");t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(w),t.vertexAttribPointer(w,2,t.FLOAT,!1,16,8),t.bindVertexArray(null);const r=document.createElement("canvas");r.width=1,r.height=1;const W=r.getContext("2d",{willReadFrequently:!0});if(!W)throw new Error("Failed to acquire 2D context for color parsing");return{gl:t,program:a,vao:l,vbo:E,sourceTexture:X(t,t.LINEAR),paletteTexture:X(t,t.NEAREST),colorCtx:W,uniforms:{uSource:t.getUniformLocation(a,"uSource"),uPalette:t.getUniformLocation(a,"uPalette"),uResolution:t.getUniformLocation(a,"uResolution"),uNumColors:t.getUniformLocation(a,"uNumColors"),uDirection:t.getUniformLocation(a,"uDirection"),uThickness:t.getUniformLocation(a,"uThickness"),uSpacing:t.getUniformLocation(a,"uSpacing"),uAngle:t.getUniformLocation(a,"uAngle"),uOffset:t.getUniformLocation(a,"uOffset"),uAmplitude:t.getUniformLocation(a,"uAmplitude"),uWavelength:t.getUniformLocation(a,"uWavelength"),uPhase:t.getUniformLocation(a,"uPhase"),uMaskToSourceAlpha:t.getUniformLocation(a,"uMaskToSourceAlpha")},cachedPaletteKey:"",palettePixelData:new Uint8Array(0)}},J=(e,t)=>{const a=t.join("|");if(!(e.cachedPaletteKey!==a))return!1;e.cachedPaletteKey=a;const m=t.length*4;e.palettePixelData.length!==m&&(e.palettePixelData=new Uint8Array(m));const{palettePixelData:E}=e;for(let u=0;u<t.length;u++){const w=(0,g.zp)(e.colorCtx,t[u]);E[u*4]=w[0],E[u*4+1]=w[1],E[u*4+2]=w[2],E[u*4+3]=w[3]}return!0},j=d({type:"dev.remotion.effects.waves",label:"waves()",documentationLink:"https://www.remotion.dev/docs/effects/waves",calculateKey:e=>{const t=C(e),a=t.maskToSourceAlpha?"-mask-to-source-alpha":"";return`waves-${t.colors.join("|")}-${t.direction}-${t.thickness}-${t.spacing}-${t.angle}-${t.offset}-${t.amplitude}-${t.wavelength}-${t.phase}${a}`},implementations:{webgpu:T.Internals.createEffectImplementation({setup:e=>(0,_.o)(e,"waves"),apply:({source:e,width:t,height:a,params:l,state:m,gpuDevice:E})=>{if(!E)throw new Error("A WebGPU device is required for the waves effect");const u=C(l),w=(0,_.B)(m,u.colors),r=new Float32Array([t,a,u.colors.length,u.direction==="horizontal"?0:1,u.thickness,u.spacing,u.angle*Math.PI/180,u.offset,u.maskToSourceAlpha?1:0,0,0,0,u.amplitude,u.wavelength,u.phase*Math.PI/180,0]);(0,y.UI)({state:m,source:e,width:t,height:a,device:E,shader:s,uniformData:r},{sourceFilter:null,auxiliaryTexture:{data:w,width:u.colors.length,height:1,format:"rgba8unorm"}})},cleanup:y.Gl}),webgl2:T.Internals.createEffectImplementation({setup:e=>z(e),apply:({source:e,width:t,height:a,params:l,state:m,flipSourceY:E})=>{const u=C(l),w=J(m,u.colors),{gl:r,program:W,sourceTexture:Y,paletteTexture:q,uniforms:f,vao:Q}=m;r.viewport(0,0,t,a),r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,Y),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,q),w&&(r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,u.colors.length,1,0,r.RGBA,r.UNSIGNED_BYTE,m.palettePixelData),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)),r.useProgram(W),f.uSource&&r.uniform1i(f.uSource,0),f.uPalette&&r.uniform1i(f.uPalette,1),f.uResolution&&r.uniform2f(f.uResolution,t,a),f.uNumColors&&r.uniform1f(f.uNumColors,u.colors.length),f.uDirection&&r.uniform1i(f.uDirection,u.direction==="horizontal"?0:1),f.uThickness&&r.uniform1f(f.uThickness,u.thickness),f.uSpacing&&r.uniform1f(f.uSpacing,u.spacing),f.uAngle&&r.uniform1f(f.uAngle,u.angle*Math.PI/180),f.uOffset&&r.uniform1f(f.uOffset,u.offset),f.uAmplitude&&r.uniform1f(f.uAmplitude,u.amplitude),f.uWavelength&&r.uniform1f(f.uWavelength,u.wavelength),f.uPhase&&r.uniform1f(f.uPhase,u.phase*Math.PI/180),f.uMaskToSourceAlpha&&r.uniform1i(f.uMaskToSourceAlpha,u.maskToSourceAlpha?1:0),r.bindVertexArray(Q),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null),r.bindTexture(r.TEXTURE_2D,null),r.useProgram(null)},cleanup:({gl:e,program:t,vao:a,vbo:l,sourceTexture:m,paletteTexture:E})=>{e.deleteTexture(m),e.deleteTexture(E),e.deleteBuffer(l),e.deleteProgram(t),e.deleteVertexArray(a)}})},schema:O,validateParams:M})}}]);
