"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[1936],{4075(F,P,d){d.d(P,{b3:()=>S,c1:()=>b,db:()=>y,fX:()=>T,gu:()=>E});var y=(s,f)=>{if(s===null||typeof s!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(s)}`)},b=(s,f)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(s)}`)},S=(s,f)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(s)}`)},E=(s,f)=>{s!==void 0&&S(s,f)},T=(s,f)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(F,P,d){d.d(P,{DS:()=>T,Gl:()=>s,JR:()=>S,UI:()=>f,fH:()=>E});var y=new WeakMap,b=new WeakSet,S=({device:i,key:n,create:c})=>{if(b.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let x=y.get(i);if(!x){x=new Map,y.set(i,x);const w=x;i.lost.then(()=>{b.add(i),w.clear(),y.delete(i)})}if(x.has(n))return x.get(n);const A=c();return x.set(n,A),A},E=`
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
`,T=(i,n)=>{const c=i.getContext("webgpu");if(!c)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:c,label:n,resources:null}},s=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},f=({state:i,source:n,device:c,shader:x,uniformData:A},w=null)=>{const R=w?.sourceFilter??"linear",o=w?.auxiliaryTexture??null,g="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,_="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,D=Math.max(16,Math.ceil(A.byteLength/16)*16);if(i.resources&&(i.resources.device!==c||i.resources.shader!==x||i.resources.uniformBufferSize!==D||i.resources.sourceFilter!==R||(i.resources.auxiliary?.width??null)!==(o?.width??null)||(i.resources.auxiliary?.height??null)!==(o?.height??null)||(i.resources.auxiliary?.format??null)!==(o?.format??null))&&s(i),!i.resources){const C=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:c,format:C,alphaMode:"premultiplied"});const L=S({device:c,key:JSON.stringify(["single-pass",x,C,R,o?.format??null]),create:()=>{const k=c.createShaderModule({code:x,label:i.label}),I=c.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),M=c.createRenderPipeline({label:i.label,layout:c.createPipelineLayout({bindGroupLayouts:[I]}),vertex:{module:k,entryPoint:"vertex"},fragment:{module:k,entryPoint:"fragment",targets:[{format:C}]},primitive:{topology:"triangle-list"}}),W=c.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:R,minFilter:R});return{pipeline:M,sampler:W,bindGroupLayout:I}}}),$=c.createBuffer({size:D,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),O=o?{texture:c.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;i.resources={device:c,shader:x,uniformBufferSize:D,sourceFilter:R,auxiliary:O,pipeline:L.pipeline,uniforms:$,sampler:L.sampler,bindGroupLayout:L.bindGroupLayout,source:null}}const{resources:p}=i;if(p.source&&(p.source.width!==g||p.source.height!==_)&&(p.source.texture.destroy(),p.source=null),!p.source){const C=c.createTexture({size:[g,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),L=c.createBindGroup({layout:p.bindGroupLayout,entries:[...p.auxiliary?[{binding:3,resource:p.auxiliary.texture.createView()}]:[],{binding:0,resource:C.createView()},{binding:1,resource:p.sampler},{binding:2,resource:{buffer:p.uniforms}}]});p.source={texture:C,bindGroup:L,width:g,height:_}}o&&p.auxiliary&&p.auxiliary.uploadedData!==o.data&&(c.queue.writeTexture({texture:p.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),p.auxiliary.uploadedData=o.data),c.queue.copyExternalImageToTexture({source:n},{texture:p.source.texture,premultipliedAlpha:!0},[g,_]),c.queue.writeBuffer(p.uniforms,0,A);const N=c.createCommandEncoder(),G=N.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});G.setPipeline(p.pipeline),G.setBindGroup(0,p.source.bindGroup),G.draw(3),G.end(),c.queue.submit([N.finish()])}},7525(F,P,d){d.d(P,{B:()=>E,o:()=>S});var y=d(9728),b=d(8197),S=(T,s)=>{const f=document.createElement("canvas");f.width=1,f.height=1;const i=f.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,y.DS)(T,s),colorContext:i,colors:null}},E=(T,s)=>{const f=JSON.stringify(s);if(T.colors?.key===f)return T.colors.data;const i=new Uint8Array(s.length*4);for(let n=0;n<s.length;n++)i.set((0,b.zp)(T.colorContext,s[n]),n*4);return T.colors={key:f,data:i},i}},8060(F,P,d){d.d(P,{S:()=>y});var y=b=>[b[0],1-b[1]]},8197(F,P,d){d.d(P,{$j:()=>S,FC:()=>n,HQ:()=>T,J:()=>f,Oj:()=>w,PQ:()=>b,XP:()=>x,Xb:()=>i,cz:()=>A,n7:()=>E,y0:()=>s,yk:()=>c,zp:()=>R});var y=d(4075),b=1,S=0,E=0,T={type:"number",min:0,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:b,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:S,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:E,description:"Degrees"},n=(o,g)=>{o!==void 0&&(0,y.c1)(o,g)},c=(o,g)=>{if(o<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(o)}`)},x=(o,g)=>{if(o<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(o)}`)},A=(o,g)=>{if(o<-1)throw new TypeError(`"${g}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(o)}`)},w=o=>Math.max(0,Math.min(255,o)),R=(o,g)=>{o.clearRect(0,0,1,1),o.fillStyle=g,o.fillRect(0,0,1,1);const{data:_}=o.getImageData(0,0,1,1);return[_[0],_[1],_[2],_[3]]}},1936(F,P,d){d.r(P),d.d(P,{rings:()=>H,ringsSchema:()=>g});var y=d(9728),b=d(8060),S=d(7525),E=d(8197),T=d(4075),s=d(3947),f=`
${y.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var palette: texture_2d<f32>;
struct Params {
 geometry: vec4f,
 stripe: vec4f,
 center: vec4f,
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
 let pixelPosition = vec2f(input.position.x, params.geometry.y - input.position.y);
 let centerPosition = params.center.xy * params.geometry.xy;
 let radius = length(pixelPosition - centerPosition);
 var position = glslModulo(radius + params.stripe.w, cycle);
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
`,{createEffect:i,createWebGL2ContextError:n}=s.Internals,c=["#dff4ff","#7cc6ff"],x=[.5,.5],A=40,w=0,R=0,o=!1,g={colors:{type:"array",item:{type:"color"},default:c,minLength:2,newItemDefault:"#ff0000",description:"Colors",keyframable:!1},center:{type:"uv-coordinate",min:0,max:1,step:.01,default:x,description:"Center"},thickness:{type:"number",min:.1,max:400,step:.1,default:A,description:"Thickness",hiddenFromList:!1},gap:{type:"number",min:0,max:400,step:.1,default:w,description:"Gap",hiddenFromList:!1},offset:{type:"number",step:.1,default:R,description:"Offset",hiddenFromList:!1},maskToSourceAlpha:{type:"boolean",default:o,description:"Mask to source alpha"}},_=e=>{const r=e.thickness??A,a=e.gap??w;return{colors:e.colors??c,center:[...e.center??x],thickness:r,spacing:r+a,offset:e.offset??R,maskToSourceAlpha:e.maskToSourceAlpha??o}},D=(e,r)=>{if(e<=0)throw new TypeError(`"${r}" must be greater than 0, but got ${JSON.stringify(e)}`)},p=(e,r)=>{if(e<0)throw new TypeError(`"${r}" must be greater than or equal to 0, but got ${JSON.stringify(e)}`)},N=e=>{if(e!==void 0){if(!Array.isArray(e)||e.length<2)throw new TypeError(`"colors" must be an array with at least 2 colors, but got ${JSON.stringify(e)}`);for(let r=0;r<e.length;r++)(0,T.b3)(e[r],`colors[${r}]`)}},G=(e,r)=>{if(e!==void 0){if(!Array.isArray(e)||e.length!==2||e.some(a=>typeof a!="number"||!Number.isFinite(a)))throw new TypeError(`"${r}" must be a [number, number] tuple`);(0,E.yk)(e[0],`${r}[0]`),(0,E.yk)(e[1],`${r}[1]`)}},C=e=>{(0,T.db)(e,"Rings"),N(e.colors),G(e.center,"center"),(0,E.FC)(e.thickness,"thickness"),(0,E.FC)(e.gap,"gap"),(0,E.FC)(e.offset,"offset"),(0,T.fX)(e.maskToSourceAlpha,"maskToSourceAlpha");const r=e.thickness??A,a=e.gap??w;D(r,"thickness"),p(a,"gap")},L=`#version 300 es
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
uniform vec2 uCenter;
uniform float uThickness;
uniform float uSpacing;
uniform float uOffset;
uniform bool uMaskToSourceAlpha;

void main() {
	vec4 texColor = texture(uSource, vUv);
	float thickness = max(uThickness, 0.001);
	float spacing = max(uSpacing, 0.001);
	float cycle = spacing * uNumColors;
	vec2 pixelPosition = gl_FragCoord.xy;
	vec2 centerPosition = uCenter * uResolution;
	float radius = length(pixelPosition - centerPosition);
	float position = mod(radius + uOffset, cycle);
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
	vec4 ringColor = texture(uPalette, vec2(texCoord, 0.5));
	float ringAlpha = ringColor.a;
	vec3 premultipliedRing = ringColor.rgb * ringAlpha;

	if (uMaskToSourceAlpha) {
		fragColor = vec4(
			premultipliedRing * texColor.a + texColor.rgb * (1.0 - ringAlpha),
			texColor.a
		);
		return;
	}

	fragColor = vec4(
		premultipliedRing + texColor.rgb * (1.0 - ringAlpha),
		ringAlpha + texColor.a * (1.0 - ringAlpha)
	);
}
`,O=(e,r,a)=>{const u=e.createShader(r);if(!u)throw new Error("Failed to create WebGL shader");if(e.shaderSource(u,a),e.compileShader(u),!e.getShaderParameter(u,e.COMPILE_STATUS)){const m=e.getShaderInfoLog(u);throw e.deleteShader(u),new Error(`Rings shader compile failed: ${m??"(no log)"}`)}return u},k=(e,r,a)=>{const u=e.createProgram();if(!u)throw new Error("Failed to create WebGL program");if(e.attachShader(u,r),e.attachShader(u,a),e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)){const m=e.getProgramInfoLog(u);throw e.deleteProgram(u),new Error(`Rings program link failed: ${m??"(no log)"}`)}return u},I=(e,r,a)=>{const u=O(e,e.VERTEX_SHADER,r),m=O(e,e.FRAGMENT_SHADER,a),v=k(e,u,m);return e.deleteShader(u),e.deleteShader(m),v},M=(e,r)=>{const a=e.createTexture();if(!a)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),a},W=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw n("rings effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const a=I(r,L,$),u=r.createVertexArray();if(!u)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(u);const m=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),v=r.createBuffer();if(!v)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,v),r.bufferData(r.ARRAY_BUFFER,m,r.STATIC_DRAW);const l=r.getAttribLocation(a,"aPos"),U=r.getAttribLocation(a,"aUv");r.enableVertexAttribArray(l),r.vertexAttribPointer(l,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(U),r.vertexAttribPointer(U,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const t=document.createElement("canvas");t.width=1,t.height=1;const B=t.getContext("2d",{willReadFrequently:!0});if(!B)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,program:a,vao:u,vbo:v,sourceTexture:M(r,r.LINEAR),paletteTexture:M(r,r.NEAREST),colorCtx:B,uniforms:{uSource:r.getUniformLocation(a,"uSource"),uPalette:r.getUniformLocation(a,"uPalette"),uResolution:r.getUniformLocation(a,"uResolution"),uNumColors:r.getUniformLocation(a,"uNumColors"),uCenter:r.getUniformLocation(a,"uCenter"),uThickness:r.getUniformLocation(a,"uThickness"),uSpacing:r.getUniformLocation(a,"uSpacing"),uOffset:r.getUniformLocation(a,"uOffset"),uMaskToSourceAlpha:r.getUniformLocation(a,"uMaskToSourceAlpha")},cachedPaletteKey:"",palettePixelData:new Uint8Array(0)}},V=(e,r)=>{const a=r.join("|");if(!(e.cachedPaletteKey!==a))return!1;e.cachedPaletteKey=a;const m=r.length*4;e.palettePixelData.length!==m&&(e.palettePixelData=new Uint8Array(m));const{palettePixelData:v}=e;for(let l=0;l<r.length;l++){const U=(0,E.zp)(e.colorCtx,r[l]);v[l*4]=U[0],v[l*4+1]=U[1],v[l*4+2]=U[2],v[l*4+3]=U[3]}return!0},H=i({type:"dev.remotion.effects.rings",label:"rings()",documentationLink:"https://www.remotion.dev/docs/effects/rings",calculateKey:e=>{const r=_(e),a=r.maskToSourceAlpha?"-mask-to-source-alpha":"";return`rings-${r.colors.join("|")}-${r.center.join(":")}-${r.thickness}-${r.spacing}-${r.offset}${a}`},implementations:{webgpu:s.Internals.createEffectImplementation({setup:e=>(0,S.o)(e,"rings"),apply:({source:e,width:r,height:a,params:u,state:m,gpuDevice:v})=>{if(!v)throw new Error("A WebGPU device is required for the rings effect");const l=_(u),U=(0,S.B)(m,l.colors),t=new Float32Array([r,a,l.colors.length,0,l.thickness,l.spacing,0,l.offset,l.center[0],1-l.center[1],0,0,l.maskToSourceAlpha?1:0,0,0,0]);(0,y.UI)({state:m,source:e,width:r,height:a,device:v,shader:f,uniformData:t},{sourceFilter:null,auxiliaryTexture:{data:U,width:l.colors.length,height:1,format:"rgba8unorm"}})},cleanup:y.Gl}),webgl2:s.Internals.createEffectImplementation({setup:e=>W(e),apply:({source:e,width:r,height:a,params:u,state:m,flipSourceY:v})=>{const l=_(u),U=V(m,l.colors),{gl:t,program:B,sourceTexture:K,paletteTexture:J,uniforms:h,vao:Y}=m;if(t.viewport(0,0,r,a),t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,K),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,J),U&&(t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,l.colors.length,1,0,t.RGBA,t.UNSIGNED_BYTE,m.palettePixelData),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0)),t.useProgram(B),h.uSource&&t.uniform1i(h.uSource,0),h.uPalette&&t.uniform1i(h.uPalette,1),h.uResolution&&t.uniform2f(h.uResolution,r,a),h.uNumColors&&t.uniform1f(h.uNumColors,l.colors.length),h.uCenter){const X=(0,b.S)(l.center);t.uniform2f(h.uCenter,X[0],X[1])}h.uThickness&&t.uniform1f(h.uThickness,l.thickness),h.uSpacing&&t.uniform1f(h.uSpacing,l.spacing),h.uOffset&&t.uniform1f(h.uOffset,l.offset),h.uMaskToSourceAlpha&&t.uniform1i(h.uMaskToSourceAlpha,l.maskToSourceAlpha?1:0),t.bindVertexArray(Y),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(null)},cleanup:({gl:e,program:r,vao:a,vbo:u,sourceTexture:m,paletteTexture:v})=>{e.deleteTexture(m),e.deleteTexture(v),e.deleteBuffer(u),e.deleteProgram(r),e.deleteVertexArray(a)}})},schema:g,validateParams:C})}}]);
