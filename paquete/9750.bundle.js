"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[9750],{9750(V,S,s){s.r(S),s.d(S,{glow:()=>ee});var G=s(9728),m=s(113),U=s(6064),A=s(9028),d=s(8197),b=s(4075),p=s(3947),R=`#version 300 es
layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,y=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec4 uColor;
uniform float uThreshold;

void main() {
	vec4 source = texture(uSource, vUv);
	float alpha = source.a;

	if (alpha <= 0.001) {
		fragColor = vec4(0.0);
		return;
	}

	vec3 rgb = source.rgb / alpha;
	float luminance = dot(rgb, vec3(0.299, 0.587, 0.114));
	float threshold = clamp(uThreshold, 0.0, 1.0);
	float contribution = threshold >= 1.0
		? step(1.0, luminance)
		: clamp((luminance - threshold) / max(1.0 - threshold, 0.0001), 0.0, 1.0);
	float glowAlpha = alpha * contribution * uColor.a;

	fragColor = vec4(uColor.rgb * glowAlpha, glowAlpha);
}
`,P=(0,A.c)("horizontal"),D=(0,A.c)("vertical"),O=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform sampler2D uGlow;
uniform float uIntensity;

void main() {
	vec4 source = texture(uSource, vUv);
	vec4 glow = texture(uGlow, vUv) * max(uIntensity, 0.0);
	vec4 outColor = source + glow;

	fragColor = vec4(min(outColor.rgb, vec3(1.0)), min(outColor.a, 1.0));
}
`,{createWebGL2ContextError:I}=p.Internals,L=(e,r,a)=>{const t=e.createShader(r);if(!t)throw new Error("Failed to create WebGL shader");if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS)){const n=e.getShaderInfoLog(t);throw e.deleteShader(t),new Error(`Glow shader compile failed: ${n??"(no log)"}`)}return t},i=(e,r,a)=>{const t=e.createProgram();if(!t)throw new Error("Failed to create WebGL program");if(e.attachShader(t,r),e.attachShader(t,a),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){const n=e.getProgramInfoLog(t);throw e.deleteProgram(t),new Error(`Glow program link failed: ${n??"(no log)"}`)}return t},c=(e,r,a)=>{const t=L(e,e.VERTEX_SHADER,r),n=L(e,e.FRAGMENT_SHADER,a),l=i(e,t,n);return e.deleteShader(t),e.deleteShader(n),l},E=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},B=(e,r)=>({uRadius:e.getUniformLocation(r,"uRadius"),uTexelSize:e.getUniformLocation(r,"uTexelSize"),uSource:e.getUniformLocation(r,"uSource")}),H=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw I("glow effect");r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const a=c(r,R,y),t=c(r,R,P),n=c(r,R,D),l=c(r,R,O),u=r.createVertexArray();if(!u)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(u);const T=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),f=r.createBuffer();if(!f)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,f),r.bufferData(r.ARRAY_BUFFER,T,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const o=E(r),v=E(r),h=E(r),x=r.createFramebuffer();if(!x)throw new Error("Failed to create WebGL framebuffer");const _=document.createElement("canvas");_.width=1,_.height=1;const C=_.getContext("2d",{willReadFrequently:!0});if(!C)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,programExtract:a,programHorizontal:t,programVertical:n,programComposite:l,vao:u,vbo:f,textureSource:o,textureGlowA:v,textureGlowB:h,framebuffer:x,extract:{uSource:r.getUniformLocation(a,"uSource"),uColor:r.getUniformLocation(a,"uColor"),uThreshold:r.getUniformLocation(a,"uThreshold")},horizontal:B(r,t),vertical:B(r,n),composite:{uSource:r.getUniformLocation(l,"uSource"),uGlow:r.getUniformLocation(l,"uGlow"),uIntensity:r.getUniformLocation(l,"uIntensity")},colorCtx:C,cachedColorStr:"",cachedColorRgba:[255,255,255,255]}},K=({gl:e,programExtract:r,programHorizontal:a,programVertical:t,programComposite:n,vao:l,vbo:u,textureSource:T,textureGlowA:f,textureGlowB:o,framebuffer:v})=>{e.deleteFramebuffer(v),e.deleteTexture(T),e.deleteTexture(f),e.deleteTexture(o),e.deleteBuffer(u),e.deleteProgram(r),e.deleteProgram(a),e.deleteProgram(t),e.deleteProgram(n),e.deleteVertexArray(l)},w=e=>{const{gl:r,vao:a}=e;r.bindVertexArray(a),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null)},M=(e,r,a,t)=>{e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,a,t,0,e.RGBA,e.UNSIGNED_BYTE,null)},g=(e,r,a)=>{e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0);const t=e.checkFramebufferStatus(e.FRAMEBUFFER);if(t!==e.FRAMEBUFFER_COMPLETE)throw new Error(`Glow framebuffer incomplete: 0x${t.toString(16)}`)},X=({gl:e,uniforms:r,radius:a,width:t,height:n})=>{r.uSource&&e.uniform1i(r.uSource,0),r.uRadius&&e.uniform1f(r.uRadius,a),r.uTexelSize&&e.uniform2f(r.uTexelSize,1/t,1/n)},j=e=>[e[0]/255,e[1]/255,e[2]/255,e[3]/255],J=({state:e,source:r,width:a,height:t,radius:n,intensity:l,threshold:u,color:T,flipSourceY:f})=>{const{gl:o,textureSource:v,textureGlowA:h,textureGlowB:x,framebuffer:_,programExtract:C,programHorizontal:re,programVertical:oe,programComposite:te}=e;o.viewport(0,0,a,t),o.clearColor(0,0,0,0),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,v),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,f),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r),M(o,h,a,t),M(o,x,a,t);const[ae,ne,ie,ue]=j(T);g(o,_,h),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(C),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,v),e.extract.uSource&&o.uniform1i(e.extract.uSource,0),e.extract.uColor&&o.uniform4f(e.extract.uColor,ae,ne,ie,ue),e.extract.uThreshold&&o.uniform1f(e.extract.uThreshold,u),w(e),g(o,_,x),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(re),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,h),X({gl:o,uniforms:e.horizontal,radius:n,width:a,height:t}),w(e),g(o,_,h),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(oe),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,x),X({gl:o,uniforms:e.vertical,radius:n,width:a,height:t}),w(e),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(te),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,v),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,h),e.composite.uSource&&o.uniform1i(e.composite.uSource,0),e.composite.uGlow&&o.uniform1i(e.composite.uGlow,1),e.composite.uIntensity&&o.uniform1f(e.composite.uIntensity,l),w(e),o.bindTexture(o.TEXTURE_2D,null),o.useProgram(null)},Y=`
${m.NK}
struct Params {color: vec4f, values: vec4f,}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let color = textureSampleLevel(source, sourceSampler, input.uv, 0);
 if (color.a <= 0.001) {return vec4f(0);}
 let luminance = dot(color.rgb/color.a, vec3f(0.299,0.587,0.114));
 let threshold = clamp(params.values.x,0.0,1.0);
 var contribution = step(1.0,luminance);
 if (threshold < 1.0) {contribution=clamp((luminance-threshold)/max(1.0-threshold,0.0001),0.0,1.0);}
 let alpha=color.a*contribution*params.color.a;
 return vec4f(params.color.rgb*alpha,alpha);
}
`,k=`
${m.NK}
struct Params {values: vec4f,}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let color=textureSampleLevel(source,sourceSampler,input.uv,0)+textureSampleLevel(secondary,sourceSampler,input.uv,0)*max(params.values.x,0.0);
 return min(color,vec4f(1));
}`,{createEffect:Q}=p.Internals,W=20,N=1,$=0,z="#ffffff",Z={radius:{type:"number",min:0,max:100,step:1,default:W,description:"Radius",hiddenFromList:!1},intensity:{type:"number",min:0,max:5,step:.1,default:N,description:"Intensity",hiddenFromList:!1},threshold:{type:"number",min:0,max:1,step:.01,default:$,description:"Threshold",hiddenFromList:!1},color:{type:"color",default:z,description:"Color"}},F=e=>({radius:e.radius??W,intensity:e.intensity??N,threshold:e.threshold??$,color:e.color??z}),q=e=>{(0,b.db)(e,"Glow"),(0,d.FC)(e.radius,"radius"),(0,d.FC)(e.intensity,"intensity"),(0,d.FC)(e.threshold,"threshold"),(0,b.gu)(e.color,"color");const r=F(e);(0,d.XP)(r.radius,"radius"),(0,d.XP)(r.intensity,"intensity"),(0,d.yk)(r.threshold,"threshold")},ee=Q({type:"dev.remotion.effects.glow",label:"glow()",documentationLink:"https://www.remotion.dev/docs/effects/glow",calculateKey:e=>{const r=F(e);return`glow-${r.radius}-${r.intensity}-${r.threshold}-${r.color}`},implementations:{webgpu:p.Internals.createEffectImplementation({setup:e=>{const r=document.createElement("canvas");r.width=1,r.height=1;const a=r.getContext("2d",{willReadFrequently:!0});if(!a)throw new Error("Could not create color parser");return{...(0,m.SB)(e,"glow"),colorCtx:a,cachedColor:null,cachedRgba:[0,0,0,0]}},apply:({source:e,width:r,height:a,params:t,state:n,gpuDevice:l})=>{if(!l)throw new Error("A WebGPU device is required for this effect");const u=F(t);n.cachedColor!==u.color&&(n.cachedColor=u.color,n.cachedRgba=(0,d.zp)(n.colorCtx,u.color));const T=n.cachedRgba.map(f=>f/255);(0,m.JM)({auxiliarySource:null,state:n,source:e,width:r,height:a,device:l,passes:[{shader:Y,uniforms:new Float32Array([...T,u.threshold,0,0,0]),source:-1,secondary:-1},{shader:U.j,uniforms:new Float32Array([r,a,1,0,u.radius,0,0,0,0,0,0,0,0,0,0,0]),source:0,secondary:-1},{shader:U.j,uniforms:new Float32Array([r,a,0,1,u.radius,0,0,0,0,0,0,0,0,0,0,0]),source:1,secondary:-1},{shader:k,uniforms:new Float32Array([u.intensity,0,0,0]),source:-1,secondary:2}]})},cleanup:m.$h}),webgl2:p.Internals.createEffectImplementation({setup:e=>H(e),apply:({source:e,width:r,height:a,params:t,state:n,flipSourceY:l})=>{const u=F(t);n.cachedColorStr!==u.color&&(n.cachedColorStr=u.color,n.cachedColorRgba=(0,d.zp)(n.colorCtx,u.color)),J({state:n,source:e,width:r,height:a,radius:u.radius,intensity:u.intensity,threshold:u.threshold,color:n.cachedColorRgba,flipSourceY:l})},cleanup:e=>K(e)})},schema:Z,validateParams:q})},8197(V,S,s){s.d(S,{$j:()=>U,FC:()=>y,HQ:()=>d,J:()=>p,Oj:()=>I,PQ:()=>m,XP:()=>D,Xb:()=>R,cz:()=>O,n7:()=>A,y0:()=>b,yk:()=>P,zp:()=>L});var G=s(4075),m=1,U=0,A=0,d={type:"number",min:0,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},b={type:"number",min:0,step:.01,default:m,description:"Amount",hiddenFromList:!1},p={type:"number",min:-1,max:1,step:.01,default:U,description:"Amount",hiddenFromList:!1},R={type:"rotation-degrees",step:1,default:A,description:"Degrees"},y=(i,c)=>{i!==void 0&&(0,G.c1)(i,c)},P=(i,c)=>{if(i<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(i)}`);if(i>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(i)}`)},D=(i,c)=>{if(i<0)throw new TypeError(`"${c}" must be >= 0, but got ${JSON.stringify(i)}`)},O=(i,c)=>{if(i<-1)throw new TypeError(`"${c}" must be >= -1, but got ${JSON.stringify(i)}`);if(i>1)throw new TypeError(`"${c}" must be <= 1, but got ${JSON.stringify(i)}`)},I=i=>Math.max(0,Math.min(255,i)),L=(i,c)=>{i.clearRect(0,0,1,1),i.fillStyle=c,i.fillRect(0,0,1,1);const{data:E}=i.getImageData(0,0,1,1);return[E[0],E[1],E[2],E[3]]}}}]);
