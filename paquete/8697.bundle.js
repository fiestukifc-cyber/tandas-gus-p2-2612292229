"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8697],{4075(B,L,v){v.d(L,{b3:()=>b,c1:()=>g,db:()=>E,fX:()=>P,gu:()=>x});var E=(s,p)=>{if(s===null||typeof s!="object")throw new TypeError(`${p} effect requires a parameters object, but got ${JSON.stringify(s)}`)},g=(s,p)=>{if(typeof s!="number"||!Number.isFinite(s))throw new TypeError(`"${p}" must be a finite number, but got ${JSON.stringify(s)}`)},b=(s,p)=>{if(typeof s!="string"||s.length===0)throw new TypeError(`"${p}" must be a non-empty string, but got ${JSON.stringify(s)}`)},x=(s,p)=>{s!==void 0&&b(s,p)},P=(s,p)=>{if(s!==void 0&&typeof s!="boolean")throw new TypeError(`"${p}" must be a boolean, but got ${JSON.stringify(s)}`)}},9728(B,L,v){v.d(L,{DS:()=>P,Gl:()=>s,JR:()=>b,UI:()=>p,fH:()=>x});var E=new WeakMap,g=new WeakSet,b=({device:a,key:n,create:l})=>{if(g.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let d=E.get(a);if(!d){d=new Map,E.set(a,d);const _=d;a.lost.then(()=>{g.add(a),_.clear(),E.delete(a)})}if(d.has(n))return d.get(n);const T=l();return d.set(n,T),T},x=`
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
`,P=(a,n)=>{const l=a.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:l,label:n,resources:null}},s=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},p=({state:a,source:n,device:l,shader:d,uniformData:T},_=null)=>{const y=_?.sourceFilter??"linear",t=_?.auxiliaryTexture??null,f="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,S="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,I=Math.max(16,Math.ceil(T.byteLength/16)*16);if(a.resources&&(a.resources.device!==l||a.resources.shader!==d||a.resources.uniformBufferSize!==I||a.resources.sourceFilter!==y||(a.resources.auxiliary?.width??null)!==(t?.width??null)||(a.resources.auxiliary?.height??null)!==(t?.height??null)||(a.resources.auxiliary?.format??null)!==(t?.format??null))&&s(a),!a.resources){const R=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:l,format:R,alphaMode:"premultiplied"});const U=b({device:l,key:JSON.stringify(["single-pass",d,R,y,t?.format??null]),create:()=>{const N=l.createShaderModule({code:d,label:a.label}),O=l.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),W=l.createRenderPipeline({label:a.label,layout:l.createPipelineLayout({bindGroupLayouts:[O]}),vertex:{module:N,entryPoint:"vertex"},fragment:{module:N,entryPoint:"fragment",targets:[{format:R}]},primitive:{topology:"triangle-list"}}),r=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:W,sampler:r,bindGroupLayout:O}}}),M=l.createBuffer({size:I,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),D=t?{texture:l.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;a.resources={device:l,shader:d,uniformBufferSize:I,sourceFilter:y,auxiliary:D,pipeline:U.pipeline,uniforms:M,sampler:U.sampler,bindGroupLayout:U.bindGroupLayout,source:null}}const{resources:h}=a;if(h.source&&(h.source.width!==f||h.source.height!==S)&&(h.source.texture.destroy(),h.source=null),!h.source){const R=l.createTexture({size:[f,S],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),U=l.createBindGroup({layout:h.bindGroupLayout,entries:[...h.auxiliary?[{binding:3,resource:h.auxiliary.texture.createView()}]:[],{binding:0,resource:R.createView()},{binding:1,resource:h.sampler},{binding:2,resource:{buffer:h.uniforms}}]});h.source={texture:R,bindGroup:U,width:f,height:S}}t&&h.auxiliary&&h.auxiliary.uploadedData!==t.data&&(l.queue.writeTexture({texture:h.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),h.auxiliary.uploadedData=t.data),l.queue.copyExternalImageToTexture({source:n},{texture:h.source.texture,premultipliedAlpha:!0},[f,S]),l.queue.writeBuffer(h.uniforms,0,T);const w=l.createCommandEncoder(),G=w.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});G.setPipeline(h.pipeline),G.setBindGroup(0,h.source.bindGroup),G.draw(3),G.end(),l.queue.submit([w.finish()])}},8197(B,L,v){v.d(L,{$j:()=>b,FC:()=>n,HQ:()=>P,J:()=>p,Oj:()=>_,PQ:()=>g,XP:()=>d,Xb:()=>a,cz:()=>T,n7:()=>x,y0:()=>s,yk:()=>l,zp:()=>y});var E=v(4075),g=1,b=0,x=0,P={type:"number",min:0,max:1,step:.01,default:g,description:"Amount",hiddenFromList:!1},s={type:"number",min:0,step:.01,default:g,description:"Amount",hiddenFromList:!1},p={type:"number",min:-1,max:1,step:.01,default:b,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:x,description:"Degrees"},n=(t,f)=>{t!==void 0&&(0,E.c1)(t,f)},l=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},d=(t,f)=>{if(t<0)throw new TypeError(`"${f}" must be >= 0, but got ${JSON.stringify(t)}`)},T=(t,f)=>{if(t<-1)throw new TypeError(`"${f}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${f}" must be <= 1, but got ${JSON.stringify(t)}`)},_=t=>Math.max(0,Math.min(255,t)),y=(t,f)=>{t.clearRect(0,0,1,1),t.fillStyle=f,t.fillRect(0,0,1,1);const{data:S}=t.getImageData(0,0,1,1);return[S[0],S[1],S[2],S[3]]}},1078(B,L,v){v.r(L),v.d(L,{lensBlur:()=>W});var E=v(9728),g=v(8197),b=v(4075),x=v(3947),P=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uRadius;
uniform int uIrisShape;
uniform float uIrisRoundness;
uniform float uIrisRotation;
uniform float uIrisAspectRatio;
uniform float uHighlightGain;
uniform float uHighlightThreshold;
uniform float uHighlightSaturation;
uniform bool uRepeatEdgePixels;
uniform int uSamples;
uniform bool uLinearLight;

const float PI = 3.141592653589793;
const float GOLDEN_ANGLE = 2.399963229728653;

vec3 toLinear(vec3 color) {
	return mix(color / 12.92, pow((color + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), color));
}

vec3 toSrgb(vec3 color) {
	return mix(color * 12.92, 1.055 * pow(max(color, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), color));
}

vec4 readSource(vec2 uv) {
	vec4 sampleColor = texture(uSource, uv);
	if (sampleColor.a <= 0.0) return vec4(0.0);
	vec3 color = sampleColor.rgb / sampleColor.a;
	float luminance = dot(color, vec3(0.2126, 0.7152, 0.0722));
	if (uLinearLight) color = toLinear(color);
	if (luminance >= uHighlightThreshold) {
		float brightest = max(color.r, max(color.g, color.b));
		vec3 highlight = mix(vec3(brightest), color, uHighlightSaturation);
		color += highlight * (4.0 * uHighlightGain);
	}

	float coverage = 1.0;
	if (!uRepeatEdgePixels) {
		// The texture clamps to its edge texels. Fade their bilinear footprint
		// against transparent texels beyond the canvas instead of cutting it off.
		vec2 pixel = uv * uResolution;
		vec2 nearEdge = clamp(pixel + 0.5, 0.0, 1.0);
		vec2 farEdge = clamp(uResolution + 0.5 - pixel, 0.0, 1.0);
		coverage = nearEdge.x * nearEdge.y * farEdge.x * farEdge.y;
	}
	return vec4(color * sampleColor.a, sampleColor.a) * coverage;
}

void main() {
	// A zero radius must be an exact identity, including with highlight gain.
	if (uRadius == 0.0) {
		fragColor = texture(uSource, vUv);
		return;
	}

	vec4 sum = vec4(0.0);
	float totalWeight = 0.0;
	for (int i = 0; i < 2048; i++) {
		if (i >= uSamples) break;
		float angle = float(i) * GOLDEN_ANGLE;
		float boundary = 1.0;
		if (uIrisShape < 11) {
			float halfSector = PI / float(uIrisShape);
			float localAngle = mod(angle + PI / 2.0, 2.0 * halfSector) - halfSector;
			float polygon = cos(halfSector) / cos(localAngle);
			boundary = mix(polygon, 1.0, uIrisRoundness);
		}
		float distance = sqrt((float(i) + 0.5) / float(uSamples)) * boundary;
		float rotatedAngle = angle + uIrisRotation;
		vec2 offset = vec2(cos(rotatedAngle) * uIrisAspectRatio, -sin(rotatedAngle)) * distance * uRadius;
		// Radially mapping a disc onto a polygon changes area by boundary^2.
		// Weight by that Jacobian to keep the aperture uniformly illuminated.
		float weight = boundary * boundary;
		sum += readSource(vUv - offset / uResolution) * weight;
		totalWeight += weight;
	}

	vec4 color = sum / totalWeight;
	if (uLinearLight && color.a > 0.0) {
		color.rgb = toSrgb(color.rgb / color.a) * color.a;
	}
	// Keep the result premultiplied even when highlights exceed display white.
	fragColor = vec4(clamp(color.rgb, vec3(0.0), vec3(color.a)), color.a);
}
`,s=`
${E.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
// Aperture geometry and highlight controls adapted from EffectCraft's blur2.rs (MIT).
// See ../../THIRD_PARTY_LICENSES.md.
struct Params {resolution: vec2f, radius: f32, shape: f32, iris: vec4f, highlights: vec4f, options: vec4f,}
const PI=3.141592653589793;
const GOLDEN_ANGLE=2.399963229728653;
fn toLinear(color: vec3f) -> vec3f {
 return mix(color/12.92,pow((color+0.055)/1.055,vec3f(2.4)),step(vec3f(0.04045),color));
}
fn toSrgb(color: vec3f) -> vec3f {
 return mix(color*12.92,1.055*pow(max(color,vec3f(0)),vec3f(1.0/2.4))-0.055,step(vec3f(0.0031308),color));
}
fn readSource(uv: vec2f) -> vec4f {
 let sampled=textureSampleLevel(source,sourceSampler,uv,0);
 if (sampled.a<=0.0) {return vec4f(0);}
 var color=sampled.rgb/sampled.a;
 let luminance=dot(color,vec3f(0.2126,0.7152,0.0722));
 if (params.options.y!=0.0) {color=toLinear(color);}
 if (luminance>=params.highlights.y) {
  let brightest=max(color.r,max(color.g,color.b));
  let highlight=mix(vec3f(brightest),color,params.highlights.z);
  color+=highlight*(4.0*params.highlights.x);
 }
 var coverage=1.0;
 if (params.highlights.w==0.0) {
  let pixel=uv*params.resolution;
  let nearEdge=clamp(pixel+0.5,vec2f(0),vec2f(1));
  let farEdge=clamp(params.resolution+0.5-pixel,vec2f(0),vec2f(1));
  coverage=nearEdge.x*nearEdge.y*farEdge.x*farEdge.y;
 }
 return vec4f(color*sampled.a,sampled.a)*coverage;
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 if (params.radius==0.0) {return textureSampleLevel(source,sourceSampler,input.uv,0);}
 var sum=vec4f(0);var total=0.0;
 for (var i=0;i<2048;i++) {
  if (f32(i)>=params.options.x) {break;}
  let angle=f32(i)*GOLDEN_ANGLE;
  var boundary=1.0;
  if (params.shape<11.0) {
   let halfSector=PI/params.shape;
   let value=angle+PI/2.0;
   let localAngle=value-floor(value/(2.0*halfSector))*(2.0*halfSector)-halfSector;
   let polygon=cos(halfSector)/cos(localAngle);
   boundary=mix(polygon,1.0,params.iris.x);
  }
  let distance=sqrt((f32(i)+0.5)/params.options.x)*boundary;
  let rotatedAngle=angle+params.iris.y;
  let offset=vec2f(cos(rotatedAngle)*params.iris.z,sin(rotatedAngle))*distance*params.radius;
  let weight=boundary*boundary;
  sum+=readSource(input.uv-offset/params.resolution)*weight;
  total+=weight;
 }
 var color=sum/total;
 if (params.options.y!=0.0 && color.a>0.0) {color=vec4f(toSrgb(color.rgb/color.a)*color.a,color.a);}
 return vec4f(clamp(color.rgb,vec3f(0),vec3f(color.a)),color.a);
}
`,{createEffect:p,createWebGL2ContextError:a}=x.Internals,n=10,l="hexagon",d=0,T=0,_=1,y=0,t=1,f=1,S=!1,I=256,h=!1,w=["triangle","square","pentagon","hexagon","heptagon","octagon","nonagon","decagon","circle"],G={radius:{type:"number",default:n,description:"Blur radius in pixels",min:0,max:200,step:1,hiddenFromList:!1},irisShape:{type:"enum",default:l,description:"Iris shape",variants:{triangle:{},square:{},pentagon:{},hexagon:{},heptagon:{},octagon:{},nonagon:{},decagon:{},circle:{}}},irisRoundness:{type:"number",default:d,description:"Roundness of the iris, from 0 (polygon) to 1 (circle)",min:0,max:1,step:.01,hiddenFromList:!1},irisRotation:{type:"rotation-degrees",default:T,description:"Clockwise iris rotation in degrees",step:1},irisAspectRatio:{type:"number",default:_,description:"Horizontal stretch of the iris",min:.01,max:4,step:.01,hiddenFromList:!1},highlightGain:{type:"number",default:y,description:"Additional brightness of highlights, from 0 to 1",min:0,max:1,step:.01,hiddenFromList:!1},highlightThreshold:{type:"number",default:t,description:"Minimum luminance for highlight gain, from 0 to 1",min:0,max:1,step:.01,hiddenFromList:!1},highlightSaturation:{type:"number",default:f,description:"Saturation of added highlight brightness, from 0 to 1",min:0,max:1,step:.01,hiddenFromList:!1},repeatEdgePixels:{type:"boolean",default:S,description:"Repeat edge pixels outside the source instead of sampling transparency"},samples:{type:"number",default:I,description:"Number of aperture samples, from 16 to 2048",min:16,max:2048,step:1,hiddenFromList:!1,integer:!0},linearLight:{type:"boolean",default:h,description:"Average colors in linear light"}},R=r=>({radius:r.radius??n,irisShape:r.irisShape??l,irisRoundness:r.irisRoundness??d,irisRotation:r.irisRotation??T,irisAspectRatio:r.irisAspectRatio??_,highlightGain:r.highlightGain??y,highlightThreshold:r.highlightThreshold??t,highlightSaturation:r.highlightSaturation??f,repeatEdgePixels:r.repeatEdgePixels??S,samples:r.samples??I,linearLight:r.linearLight??h}),U=r=>{if((0,b.db)(r,"Lens blur"),(0,g.FC)(r.radius,"radius"),(0,g.FC)(r.irisRoundness,"irisRoundness"),(0,g.FC)(r.irisRotation,"irisRotation"),(0,g.FC)(r.irisAspectRatio,"irisAspectRatio"),(0,g.FC)(r.highlightGain,"highlightGain"),(0,g.FC)(r.highlightThreshold,"highlightThreshold"),(0,g.FC)(r.highlightSaturation,"highlightSaturation"),(0,b.fX)(r.repeatEdgePixels,"repeatEdgePixels"),(0,g.FC)(r.samples,"samples"),(0,b.fX)(r.linearLight,"linearLight"),r.irisShape!==void 0&&!w.includes(r.irisShape))throw new TypeError("Invalid irisShape: "+JSON.stringify(r.irisShape));const e=R(r);if((0,g.XP)(e.radius,"radius"),(0,g.yk)(e.irisRoundness,"irisRoundness"),(0,g.yk)(e.highlightGain,"highlightGain"),(0,g.yk)(e.highlightThreshold,"highlightThreshold"),(0,g.yk)(e.highlightSaturation,"highlightSaturation"),e.irisAspectRatio<=0)throw new TypeError('"irisAspectRatio" must be greater than zero');if(!Number.isInteger(e.samples)||e.samples<16||e.samples>2048)throw new TypeError('"samples" must be an integer between 16 and 2048')},M=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,D=(r,e,m)=>{const u=r.createShader(e);if(!u)throw new Error("Failed to create WebGL shader");if(r.shaderSource(u,m),r.compileShader(u),!r.getShaderParameter(u,r.COMPILE_STATUS)){const i=r.getShaderInfoLog(u);throw r.deleteShader(u),new Error(`LensBlur shader compile failed: ${i??"(no log)"}`)}return u},N=(r,e,m)=>{const u=r.createProgram();if(!u)throw new Error("Failed to create WebGL program");if(r.attachShader(u,e),r.attachShader(u,m),r.linkProgram(u),!r.getProgramParameter(u,r.LINK_STATUS)){const i=r.getProgramInfoLog(u);throw r.deleteProgram(u),new Error(`LensBlur program link failed: ${i??"(no log)"}`)}return u},O=r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw a("lens blur effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const m=D(e,e.VERTEX_SHADER,M),u=D(e,e.FRAGMENT_SHADER,P),i=N(e,m,u);e.deleteShader(m),e.deleteShader(u);const A=e.createVertexArray();if(!A)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(A);const c=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),o=e.createBuffer();if(!o)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,c,e.STATIC_DRAW);const C=e.getAttribLocation(i,"aPos"),H=e.getAttribLocation(i,"aUv");e.enableVertexAttribArray(C),e.vertexAttribPointer(C,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(H),e.vertexAttribPointer(H,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const F=e.createTexture();if(!F)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,F),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:i,vao:A,vbo:o,texture:F,uSource:e.getUniformLocation(i,"uSource"),uResolution:e.getUniformLocation(i,"uResolution"),uRadius:e.getUniformLocation(i,"uRadius"),uIrisShape:e.getUniformLocation(i,"uIrisShape"),uIrisRoundness:e.getUniformLocation(i,"uIrisRoundness"),uIrisRotation:e.getUniformLocation(i,"uIrisRotation"),uIrisAspectRatio:e.getUniformLocation(i,"uIrisAspectRatio"),uHighlightGain:e.getUniformLocation(i,"uHighlightGain"),uHighlightThreshold:e.getUniformLocation(i,"uHighlightThreshold"),uHighlightSaturation:e.getUniformLocation(i,"uHighlightSaturation"),uRepeatEdgePixels:e.getUniformLocation(i,"uRepeatEdgePixels"),uSamples:e.getUniformLocation(i,"uSamples"),uLinearLight:e.getUniformLocation(i,"uLinearLight")}},W=p({type:"remotion/lens-blur",label:"lensBlur()",documentationLink:"https://www.remotion.dev/docs/effects/lens-blur",calculateKey:r=>{const e=R(r);return`lens-blur-${JSON.stringify(e)}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:r=>(0,E.DS)(r,"lens-blur"),apply:({source:r,width:e,height:m,params:u,state:i,gpuDevice:A})=>{if(!A)throw new Error("A WebGPU device is required for this effect");const c=R(u);(0,E.UI)({state:i,source:r,width:e,height:m,device:A,shader:s,uniformData:new Float32Array([e,m,c.radius,w.indexOf(c.irisShape)+3,c.irisRoundness,c.irisRotation%360*Math.PI/180,c.irisAspectRatio,0,c.highlightGain,c.highlightThreshold,c.highlightSaturation,c.repeatEdgePixels?1:0,c.samples,c.linearLight?1:0,0,0])})},cleanup:E.Gl}),webgl2:x.Internals.createEffectImplementation({setup:r=>O(r),apply:({source:r,width:e,height:m,params:u,state:i,flipSourceY:A})=>{const c=R(u),{gl:o,program:C,texture:H,vao:F}=i;o.viewport(0,0,e,m),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,H),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r),o.useProgram(C),i.uSource&&o.uniform1i(i.uSource,0),i.uResolution&&o.uniform2f(i.uResolution,e,m),i.uRadius&&o.uniform1f(i.uRadius,c.radius),i.uIrisShape&&o.uniform1i(i.uIrisShape,w.indexOf(c.irisShape)+3),i.uIrisRoundness&&o.uniform1f(i.uIrisRoundness,c.irisRoundness),i.uIrisRotation&&o.uniform1f(i.uIrisRotation,c.irisRotation%360*Math.PI/180),i.uIrisAspectRatio&&o.uniform1f(i.uIrisAspectRatio,c.irisAspectRatio),i.uHighlightGain&&o.uniform1f(i.uHighlightGain,c.highlightGain),i.uHighlightThreshold&&o.uniform1f(i.uHighlightThreshold,c.highlightThreshold),i.uHighlightSaturation&&o.uniform1f(i.uHighlightSaturation,c.highlightSaturation),i.uRepeatEdgePixels&&o.uniform1i(i.uRepeatEdgePixels,c.repeatEdgePixels?1:0),i.uSamples&&o.uniform1i(i.uSamples,c.samples),i.uLinearLight&&o.uniform1i(i.uLinearLight,c.linearLight?1:0),o.bindVertexArray(F),o.drawArrays(o.TRIANGLE_STRIP,0,4),o.bindVertexArray(null),o.bindTexture(o.TEXTURE_2D,null),o.useProgram(null)},cleanup:({gl:r,program:e,vao:m,vbo:u,texture:i})=>{r.deleteTexture(i),r.deleteBuffer(u),r.deleteProgram(e),r.deleteVertexArray(m)}})},schema:G,validateParams:U})}}]);
