"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[3313],{6654(g,T,m){m.d(T,{F7:()=>v,FG:()=>E,WV:()=>c});var R=m(9028),c=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;
void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,v=(0,R.c)("horizontal"),E=(0,R.c)("vertical")},8060(g,T,m){m.d(T,{S:()=>R});var R=c=>[c[0],1-c[1]]},8197(g,T,m){m.d(T,{$j:()=>v,FC:()=>D,HQ:()=>L,J:()=>F,Oj:()=>U,PQ:()=>c,XP:()=>A,Xb:()=>b,cz:()=>x,n7:()=>E,y0:()=>_,yk:()=>y,zp:()=>S});var R=m(4075),c=1,v=0,E=0,L={type:"number",min:0,max:1,step:.01,default:c,description:"Amount",hiddenFromList:!1},_={type:"number",min:0,step:.01,default:c,description:"Amount",hiddenFromList:!1},F={type:"number",min:-1,max:1,step:.01,default:v,description:"Amount",hiddenFromList:!1},b={type:"rotation-degrees",step:1,default:E,description:"Degrees"},D=(a,l)=>{a!==void 0&&(0,R.c1)(a,l)},y=(a,l)=>{if(a<0)throw new TypeError(`"${l}" must be >= 0, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${l}" must be <= 1, but got ${JSON.stringify(a)}`)},A=(a,l)=>{if(a<0)throw new TypeError(`"${l}" must be >= 0, but got ${JSON.stringify(a)}`)},x=(a,l)=>{if(a<-1)throw new TypeError(`"${l}" must be >= -1, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${l}" must be <= 1, but got ${JSON.stringify(a)}`)},U=a=>Math.max(0,Math.min(255,a)),S=(a,l)=>{a.clearRect(0,0,1,1),a.fillStyle=l,a.fillRect(0,0,1,1);const{data:p}=a.getImageData(0,0,1,1);return[p[0],p[1],p[2],p[3]]}},3313(g,T,m){m.r(T),m.d(T,{regionBlur:()=>j});var R=m(9728),c=m(113),v=m(6064),E=m(6654),L=m(8060),_=m(8197),F=m(4075),b=m(3947),{createWebGL2ContextError:D}=b.Internals,y=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform sampler2D uBlurred;
uniform vec2 uResolution;
uniform vec2 uTopLeft;
uniform vec2 uBottomRight;
uniform float uFeather;
uniform float uRoundness;

float roundedBoxDistance(vec2 point, vec2 center, vec2 halfSize, float radius) {
	vec2 offset = abs(point - center) - halfSize + vec2(radius);
	return length(max(offset, vec2(0.0))) + min(max(offset.x, offset.y), 0.0) - radius;
}

void main() {
	vec2 minimum = vec2(uTopLeft.x, uBottomRight.y) * uResolution;
	vec2 maximum = vec2(uBottomRight.x, uTopLeft.y) * uResolution;
	vec2 halfSize = (maximum - minimum) * 0.5;
	vec2 center = (minimum + maximum) * 0.5;
	float cornerRadius = min(halfSize.x, halfSize.y) * uRoundness;
	float distanceToRegion = roundedBoxDistance(
		vUv * uResolution,
		center,
		halfSize,
		cornerRadius
	);
	float mask = uFeather <= 0.0
		? (distanceToRegion <= 0.0 ? 1.0 : 0.0)
		: 1.0 - smoothstep(-uFeather * 0.5, uFeather * 0.5, distanceToRegion);

	fragColor = mix(texture(uSource, vUv), texture(uBlurred, vUv), mask);
}
`,A=(e,r,o)=>{const n=e.createShader(r);if(!n)throw new Error("Failed to create WebGL shader");if(e.shaderSource(n,o),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)){const i=e.getShaderInfoLog(n);throw e.deleteShader(n),new Error(`Shader compile failed: ${i??"(no log)"}`)}return n},x=(e,r,o)=>{const n=A(e,e.VERTEX_SHADER,r),i=A(e,e.FRAGMENT_SHADER,o),u=e.createProgram();if(!u)throw new Error("Failed to create WebGL program");if(e.attachShader(u,n),e.attachShader(u,i),e.linkProgram(u),e.deleteShader(n),e.deleteShader(i),!e.getProgramParameter(u,e.LINK_STATUS)){const f=e.getProgramInfoLog(u);throw e.deleteProgram(u),new Error(`Program link failed: ${f??"(no log)"}`)}return u},U=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},S=(e,r)=>({source:e.getUniformLocation(r,"uSource"),radius:e.getUniformLocation(r,"uRadius"),texelSize:e.getUniformLocation(r,"uTexelSize")}),a=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw D("region blur effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const o=x(r,E.WV,E.F7),n=x(r,E.WV,E.FG),i=x(r,E.WV,y),u=r.createVertexArray(),f=r.createBuffer(),h=r.createFramebuffer();if(!u||!f||!h)throw new Error("Failed to create region blur WebGL resources");return r.bindVertexArray(u),r.bindBuffer(r.ARRAY_BUFFER,f),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null),{gl:r,horizontalProgram:o,verticalProgram:n,compositeProgram:i,vao:u,vbo:f,sourceTexture:U(r),horizontalTexture:U(r),blurredTexture:U(r),framebuffer:h,horizontalUniforms:S(r,o),verticalUniforms:S(r,n),compositeUniforms:{source:r.getUniformLocation(i,"uSource"),blurred:r.getUniformLocation(i,"uBlurred"),resolution:r.getUniformLocation(i,"uResolution"),topLeft:r.getUniformLocation(i,"uTopLeft"),bottomRight:r.getUniformLocation(i,"uBottomRight"),feather:r.getUniformLocation(i,"uFeather"),roundness:r.getUniformLocation(i,"uRoundness")}}},l=e=>{e.gl.bindVertexArray(e.vao),e.gl.drawArrays(e.gl.TRIANGLE_STRIP,0,4),e.gl.bindVertexArray(null)},p=(e,r,o,n)=>{e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,o,n,0,e.RGBA,e.UNSIGNED_BYTE,null)},B=({state:e,program:r,uniforms:o,input:n,output:i,width:u,height:f,radius:h})=>{const{gl:s}=e;if(s.bindFramebuffer(s.FRAMEBUFFER,e.framebuffer),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,i,0),s.checkFramebufferStatus(s.FRAMEBUFFER)!==s.FRAMEBUFFER_COMPLETE)throw new Error("Region blur framebuffer is incomplete");s.clear(s.COLOR_BUFFER_BIT),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,n),s.useProgram(r),o.source&&s.uniform1i(o.source,0),o.radius&&s.uniform1f(o.radius,h),o.texelSize&&s.uniform2f(o.texelSize,1/u,1/f),l(e)},z=({state:e,source:r,width:o,height:n,flipSourceY:i,topLeft:u,bottomRight:f,blurRadius:h,feather:s,roundness:K})=>{const{gl:t}=e;t.viewport(0,0,o,n),t.clearColor(0,0,0,0),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,i),t.bindTexture(t.TEXTURE_2D,e.sourceTexture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,r),p(t,e.horizontalTexture,o,n),p(t,e.blurredTexture,o,n),B({state:e,program:e.horizontalProgram,uniforms:e.horizontalUniforms,input:e.sourceTexture,output:e.horizontalTexture,width:o,height:n,radius:h}),B({state:e,program:e.verticalProgram,uniforms:e.verticalUniforms,input:e.horizontalTexture,output:e.blurredTexture,width:o,height:n,radius:h}),t.bindFramebuffer(t.FRAMEBUFFER,null),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(e.compositeProgram),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,e.sourceTexture),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,e.blurredTexture);const C=(0,L.S)(u),N=(0,L.S)(f),d=e.compositeUniforms;d.source&&t.uniform1i(d.source,0),d.blurred&&t.uniform1i(d.blurred,1),d.resolution&&t.uniform2f(d.resolution,o,n),d.topLeft&&t.uniform2f(d.topLeft,C[0],C[1]),d.bottomRight&&t.uniform2f(d.bottomRight,N[0],N[1]),d.feather&&t.uniform1f(d.feather,s),d.roundness&&t.uniform1f(d.roundness,K),l(e),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(null)},X=e=>{const{gl:r}=e;r.deleteFramebuffer(e.framebuffer),r.deleteTexture(e.sourceTexture),r.deleteTexture(e.horizontalTexture),r.deleteTexture(e.blurredTexture),r.deleteBuffer(e.vbo),r.deleteVertexArray(e.vao),r.deleteProgram(e.horizontalProgram),r.deleteProgram(e.verticalProgram),r.deleteProgram(e.compositeProgram)},G=`
${c.NK}
struct Params {resolution: vec2f, feather: f32, roundness: f32, corners: vec4f,}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let minimum = params.corners.xy * params.resolution;
 let maximum = params.corners.zw * params.resolution;
 let halfSize = (maximum - minimum) * 0.5;
 let center = (minimum + maximum) * 0.5;
 let radius = min(halfSize.x, halfSize.y) * params.roundness;
 let offset = abs(input.uv * params.resolution - center) - halfSize + vec2f(radius);
 let distance = length(max(offset, vec2f(0))) + min(max(offset.x, offset.y), 0.0) - radius;
 var mask = select(0.0, 1.0, distance <= 0.0);
 if (params.feather > 0.0) {mask = 1.0 - smoothstep(-params.feather * 0.5, params.feather * 0.5, distance);}
 return mix(textureSampleLevel(source, sourceSampler, input.uv, 0), textureSampleLevel(secondary, sourceSampler, input.uv, 0), mask);
}
`,{createEffect:W}=b.Internals,O=40,I=0,M=0,$={topLeft:{type:"uv-coordinate",min:-1,max:2,step:.01,default:void 0,description:"Top left"},bottomRight:{type:"uv-coordinate",min:-1,max:2,step:.01,default:void 0,description:"Bottom right"},blurRadius:{type:"number",min:0,max:200,step:1,default:O,description:"Blur radius",hiddenFromList:!1},feather:{type:"number",min:0,max:200,step:1,default:I,description:"Feather",hiddenFromList:!1},roundness:{type:"number",min:0,max:1,step:.01,default:M,description:"Roundness",hiddenFromList:!1}},P=e=>({topLeft:[...e.topLeft],bottomRight:[...e.bottomRight],blurRadius:e.blurRadius??O,feather:e.feather??I,roundness:e.roundness??M}),w=(e,r)=>{if(!Array.isArray(e)||e.length!==2||e.some(o=>typeof o!="number"||!Number.isFinite(o)))throw new TypeError(`"${r}" must be a [number, number] tuple`)},V=e=>{(0,F.db)(e,"Region blur"),w(e.topLeft,"topLeft"),w(e.bottomRight,"bottomRight"),(0,_.FC)(e.blurRadius,"blurRadius"),(0,_.FC)(e.feather,"feather"),(0,_.FC)(e.roundness,"roundness");const r=P(e);if((0,_.XP)(r.blurRadius,"blurRadius"),(0,_.XP)(r.feather,"feather"),(0,_.yk)(r.roundness,"roundness"),r.topLeft[0]>=r.bottomRight[0]||r.topLeft[1]>=r.bottomRight[1])throw new TypeError('"topLeft" must be above and to the left of "bottomRight"')},j=W({type:"remotion/region-blur",label:"regionBlur()",documentationLink:"https://www.remotion.dev/docs/effects/region-blur",calculateKey:e=>{const r=P(e);return`region-blur-${r.topLeft.join(":")}-${r.bottomRight.join(":")}-${r.blurRadius}-${r.feather}-${r.roundness}`},implementations:{webgpu:b.Internals.createEffectImplementation({setup:e=>(0,c.SB)(e,"region-blur"),apply:({source:e,width:r,height:o,params:n,state:i,gpuDevice:u})=>{if(!u)throw new Error("A WebGPU device is required for this effect");const f=P(n);(0,c.JM)({auxiliarySource:null,state:i,source:e,width:r,height:o,device:u,passes:[{shader:v.j,uniforms:new Float32Array([r,o,1,0,f.blurRadius,0,0,0,0,0,0,0,0,0,0,0]),source:-1,secondary:-1},{shader:v.j,uniforms:new Float32Array([r,o,0,1,f.blurRadius,0,0,0,0,0,0,0,0,0,0,0]),source:0,secondary:-1},{shader:G,uniforms:new Float32Array([r,o,f.feather,f.roundness,...f.topLeft,...f.bottomRight]),source:-1,secondary:1}]})},cleanup:c.$h}),webgl2:b.Internals.createEffectImplementation({setup:e=>a(e),apply:({source:e,width:r,height:o,params:n,state:i,flipSourceY:u})=>{const f=P(n);z({state:i,source:e,width:r,height:o,flipSourceY:u,...f})},cleanup:e=>X(e)})},schema:$,validateParams:V})}}]);
