"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[4851],{4851(Y,w,f){f.r(w),f.d(w,{dropShadow:()=>re});var X=f(9728),l=f(113),R=f(6064),x=f(9028),d=f(8197),D=f(4075),_=f(3947),S=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,b=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec4 uColor;
uniform float uOpacity;

void main() {
	vec4 source = texture(uSource, vUv);
	float shadowAlpha = source.a * uColor.a * clamp(uOpacity, 0.0, 1.0);

	fragColor = vec4(uColor.rgb * shadowAlpha, shadowAlpha);
}
`,P=(0,x.c)("horizontal"),L=(0,x.c)("vertical"),C=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform sampler2D uShadow;
uniform vec2 uOffset;
uniform vec2 uTexelSize;

void main() {
	vec4 source = texture(uSource, vUv);
	vec2 shadowUv = vUv - vec2(uOffset.x, -uOffset.y) * uTexelSize;
	vec4 shadow = vec4(0.0);

	if (
		shadowUv.x >= 0.0 &&
		shadowUv.x <= 1.0 &&
		shadowUv.y >= 0.0 &&
		shadowUv.y <= 1.0
	) {
		shadow = texture(uShadow, shadowUv);
	}

	fragColor = source + shadow * (1.0 - source.a);
}
`,{createWebGL2ContextError:I}=_.Internals,O=(e,r,a)=>{const t=e.createShader(r);if(!t)throw new Error("Failed to create WebGL shader");if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS)){const i=e.getShaderInfoLog(t);throw e.deleteShader(t),new Error(`Drop shadow shader compile failed: ${i??"(no log)"}`)}return t},c=(e,r,a)=>{const t=e.createProgram();if(!t)throw new Error("Failed to create WebGL program");if(e.attachShader(t,r),e.attachShader(t,a),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){const i=e.getProgramInfoLog(t);throw e.deleteProgram(t),new Error(`Drop shadow program link failed: ${i??"(no log)"}`)}return t},u=(e,r,a)=>{const t=O(e,e.VERTEX_SHADER,r),i=O(e,e.FRAGMENT_SHADER,a),s=c(e,t,i);return e.deleteShader(t),e.deleteShader(i),s},E=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},M=(e,r)=>({uRadius:e.getUniformLocation(r,"uRadius"),uTexelSize:e.getUniformLocation(r,"uTexelSize"),uSource:e.getUniformLocation(r,"uSource")}),V=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw I("drop shadow effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const a=u(r,S,b),t=u(r,S,P),i=u(r,S,L),s=u(r,S,C),n=r.createVertexArray();if(!n)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(n);const p=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),m=r.createBuffer();if(!m)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,m),r.bufferData(r.ARRAY_BUFFER,p,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const A=E(r),o=E(r),U=E(r),v=r.createFramebuffer();if(!v)throw new Error("Failed to create WebGL framebuffer");const T=document.createElement("canvas");T.width=1,T.height=1;const h=T.getContext("2d",{willReadFrequently:!0});if(!h)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,programExtract:a,programHorizontal:t,programVertical:i,programComposite:s,vao:n,vbo:m,textureSource:A,textureShadowA:o,textureShadowB:U,framebuffer:v,extract:{uSource:r.getUniformLocation(a,"uSource"),uColor:r.getUniformLocation(a,"uColor"),uOpacity:r.getUniformLocation(a,"uOpacity")},horizontal:M(r,t),vertical:M(r,i),composite:{uSource:r.getUniformLocation(s,"uSource"),uShadow:r.getUniformLocation(s,"uShadow"),uOffset:r.getUniformLocation(s,"uOffset"),uTexelSize:r.getUniformLocation(s,"uTexelSize")},colorCtx:h,cachedColorStr:"",cachedColorRgba:[0,0,0,255]}},K=({gl:e,programExtract:r,programHorizontal:a,programVertical:t,programComposite:i,vao:s,vbo:n,textureSource:p,textureShadowA:m,textureShadowB:A,framebuffer:o})=>{e.deleteFramebuffer(o),e.deleteTexture(p),e.deleteTexture(m),e.deleteTexture(A),e.deleteBuffer(n),e.deleteProgram(r),e.deleteProgram(a),e.deleteProgram(t),e.deleteProgram(i),e.deleteVertexArray(s)},F=e=>{const{gl:r,vao:a}=e;r.bindVertexArray(a),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)},g=(e,r,a,t)=>{e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,a,t,0,e.RGBA,e.UNSIGNED_BYTE,null)},B=(e,r,a)=>{e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0);const t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE)throw new Error(`Drop shadow framebuffer incomplete: 0x${t.toString(16)}`)},W=({gl:e,uniforms:r,radius:a,width:t,height:i})=>{r.uSource&&e.uniform1i(r.uSource,0),r.uRadius&&e.uniform1f(r.uRadius,a),r.uTexelSize&&e.uniform2f(r.uTexelSize,1/t,1/i)},j=e=>[e[0]/255,e[1]/255,e[2]/255,e[3]/255],J=({state:e,source:r,width:a,height:t,radius:i,offsetX:s,offsetY:n,opacity:p,color:m,flipSourceY:A})=>{const{gl:o,textureSource:U,textureShadowA:v,textureShadowB:T,framebuffer:h,programExtract:oe,programHorizontal:te,programVertical:ae,programComposite:ie}=e;o.viewport(0,0,a,t),o.clearColor(0,0,0,0),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,U),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r),g(o,v,a,t),g(o,T,a,t);const[ce,ne,ue,se]=j(m);B(o,h,v),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(oe),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,U),e.extract.uSource&&o.uniform1i(e.extract.uSource,0),e.extract.uColor&&o.uniform4f(e.extract.uColor,ce,ne,ue,se),e.extract.uOpacity&&o.uniform1f(e.extract.uOpacity,p),F(e),B(o,h,T),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(te),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,v),W({gl:o,uniforms:e.horizontal,radius:i,width:a,height:t}),F(e),B(o,h,v),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(ae),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,T),W({gl:o,uniforms:e.vertical,radius:i,width:a,height:t}),F(e),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(ie),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,U),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,v),e.composite.uSource&&o.uniform1i(e.composite.uSource,0),e.composite.uShadow&&o.uniform1i(e.composite.uShadow,1),e.composite.uOffset&&o.uniform2f(e.composite.uOffset,s,n),e.composite.uTexelSize&&o.uniform2f(e.composite.uTexelSize,1/a,1/t),F(e),o.bindTexture(o.TEXTURE_2D,null),o.useProgram(null)},k=`
${l.NK}
struct Params {color: vec4f, values: vec4f,}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let alpha=textureSampleLevel(source,sourceSampler,input.uv,0).a*params.color.a*clamp(params.values.x,0.0,1.0);
 return vec4f(params.color.rgb*alpha,alpha);
}
`,Q=`
${l.NK}
struct Params {resolution: vec2f, offset: vec2f,}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let color=textureSampleLevel(source,sourceSampler,input.uv,0);
 let uv=input.uv-params.offset/params.resolution;
 var shadow=vec4f(0);
 if (all(uv >= vec2f(0)) && all(uv <= vec2f(1))) {shadow=textureSampleLevel(secondary,sourceSampler,uv,0);}
 return color+shadow*(1.0-color.a);
}`,{createEffect:Z}=_.Internals,N=12,G=8,z=8,$=.5,H="#000000",q={radius:{type:"number",min:0,max:100,step:1,default:N,description:"Radius",hiddenFromList:!1},offsetX:{type:"number",step:1,default:G,description:"Offset X",hiddenFromList:!1},offsetY:{type:"number",step:1,default:z,description:"Offset Y",hiddenFromList:!1},opacity:{type:"number",min:0,max:1,step:.01,default:$,description:"Opacity",hiddenFromList:!1},color:{type:"color",default:H,description:"Color"}},y=e=>({radius:e.radius??N,offsetX:e.offsetX??G,offsetY:e.offsetY??z,opacity:e.opacity??$,color:e.color??H}),ee=e=>{(0,D.db)(e,"Drop shadow"),(0,d.FC)(e.radius,"radius"),(0,d.FC)(e.offsetX,"offsetX"),(0,d.FC)(e.offsetY,"offsetY"),(0,d.FC)(e.opacity,"opacity"),(0,D.gu)(e.color,"color");const r=y(e);(0,d.XP)(r.radius,"radius"),(0,d.yk)(r.opacity,"opacity")},re=Z({type:"dev.remotion.effects.dropShadow",label:"dropShadow()",documentationLink:"https://www.remotion.dev/docs/effects/drop-shadow",calculateKey:e=>{const r=y(e);return`drop-shadow-${r.radius}-${r.offsetX}-${r.offsetY}-${r.opacity}-${r.color}`},implementations:{webgpu:_.Internals.createEffectImplementation({setup:e=>{const r=document.createElement("canvas");r.width=1,r.height=1;const a=r.getContext("2d",{willReadFrequently:!0});if(!a)throw new Error("Could not create color parser");return{...(0,l.SB)(e,"drop-shadow"),colorCtx:a,cachedColor:null,cachedRgba:[0,0,0,0]}},apply:({source:e,width:r,height:a,params:t,state:i,gpuDevice:s})=>{if(!s)throw new Error("A WebGPU device is required for this effect");const n=y(t);i.cachedColor!==n.color&&(i.cachedColor=n.color,i.cachedRgba=(0,d.zp)(i.colorCtx,n.color));const p=i.cachedRgba.map(m=>m/255);(0,l.JM)({auxiliarySource:null,state:i,source:e,width:r,height:a,device:s,passes:[{shader:k,uniforms:new Float32Array([...p,n.opacity,0,0,0]),source:-1,secondary:-1},{shader:R.j,uniforms:new Float32Array([r,a,1,0,n.radius,0,0,0,0,0,0,0,0,0,0,0]),source:0,secondary:-1},{shader:R.j,uniforms:new Float32Array([r,a,0,1,n.radius,0,0,0,0,0,0,0,0,0,0,0]),source:1,secondary:-1},{shader:Q,uniforms:new Float32Array([r,a,n.offsetX,n.offsetY]),source:-1,secondary:2}]})},cleanup:l.$h}),webgl2:_.Internals.createEffectImplementation({setup:e=>V(e),apply:({source:e,width:r,height:a,params:t,state:i,flipSourceY:s})=>{const n=y(t);i.cachedColorStr!==n.color&&(i.cachedColorStr=n.color,i.cachedColorRgba=(0,d.zp)(i.colorCtx,n.color)),J({state:i,source:e,width:r,height:a,radius:n.radius,offsetX:n.offsetX,offsetY:n.offsetY,opacity:n.opacity,color:i.cachedColorRgba,flipSourceY:s})},cleanup:e=>K(e)})},schema:q,validateParams:ee})},8197(Y,w,f){f.d(w,{$j:()=>R,FC:()=>b,HQ:()=>d,J:()=>_,Oj:()=>I,PQ:()=>l,XP:()=>L,Xb:()=>S,cz:()=>C,n7:()=>x,y0:()=>D,yk:()=>P,zp:()=>O});var X=f(4075),l=1,R=0,x=0,d={type:"number",min:0,max:1,step:.01,default:l,description:"Amount",hiddenFromList:!1},D={type:"number",min:0,step:.01,default:l,description:"Amount",hiddenFromList:!1},_={type:"number",min:-1,max:1,step:.01,default:R,description:"Amount",hiddenFromList:!1},S={type:"rotation-degrees",step:1,default:x,description:"Degrees"},b=(c,u)=>{c!==void 0&&(0,X.c1)(c,u)},P=(c,u)=>{if(c<0)throw new TypeError(`"${u}" must be >= 0, but got ${JSON.stringify(c)}`);if(c>1)throw new TypeError(`"${u}" must be <= 1, but got ${JSON.stringify(c)}`)},L=(c,u)=>{if(c<0)throw new TypeError(`"${u}" must be >= 0, but got ${JSON.stringify(c)}`)},C=(c,u)=>{if(c<-1)throw new TypeError(`"${u}" must be >= -1, but got ${JSON.stringify(c)}`);if(c>1)throw new TypeError(`"${u}" must be <= 1, but got ${JSON.stringify(c)}`)},I=c=>Math.max(0,Math.min(255,c)),O=(c,u)=>{c.clearRect(0,0,1,1),c.fillStyle=u,c.fillRect(0,0,1,1);const{data:E}=c.getImageData(0,0,1,1);return[E[0],E[1],E[2],E[3]]}}}]);
