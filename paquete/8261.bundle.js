"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8261],{4075(Y,B,M){M.d(B,{b3:()=>S,c1:()=>G,db:()=>F,fX:()=>W,gu:()=>I});var F=(c,f)=>{if(c===null||typeof c!="object")throw new TypeError(`${f} effect requires a parameters object, but got ${JSON.stringify(c)}`)},G=(c,f)=>{if(typeof c!="number"||!Number.isFinite(c))throw new TypeError(`"${f}" must be a finite number, but got ${JSON.stringify(c)}`)},S=(c,f)=>{if(typeof c!="string"||c.length===0)throw new TypeError(`"${f}" must be a non-empty string, but got ${JSON.stringify(c)}`)},I=(c,f)=>{c!==void 0&&S(c,f)},W=(c,f)=>{if(c!==void 0&&typeof c!="boolean")throw new TypeError(`"${f}" must be a boolean, but got ${JSON.stringify(c)}`)}},9728(Y,B,M){M.d(B,{DS:()=>W,Gl:()=>c,JR:()=>S,UI:()=>f,fH:()=>I});var F=new WeakMap,G=new WeakSet,S=({device:p,key:m,create:u})=>{if(G.has(p))throw new Error("Cannot create WebGPU resources with a lost device");let b=F.get(p);if(!b){b=new Map,F.set(p,b);const l=b;p.lost.then(()=>{G.add(p),l.clear(),F.delete(p)})}if(b.has(m))return b.get(m);const U=u();return b.set(m,U),U},I=`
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
`,W=(p,m)=>{const u=p.getContext("webgpu");if(!u)throw new Error(`WebGPU is not available for the ${m} effect`);return{context:u,label:m,resources:null}},c=p=>{p.resources?.source?.texture.destroy(),p.resources?.uniforms.destroy(),p.resources?.auxiliary?.texture.destroy(),p.resources=null,p.context.unconfigure()},f=({state:p,source:m,device:u,shader:b,uniformData:U},l=null)=>{const L=l?.sourceFilter??"linear",n=l?.auxiliaryTexture??null,_="displayWidth"in m?m.displayWidth:"videoWidth"in m?m.videoWidth:"naturalWidth"in m?m.naturalWidth:typeof m.width=="number"?m.width:m.width.baseVal.value,O="displayHeight"in m?m.displayHeight:"videoHeight"in m?m.videoHeight:"naturalHeight"in m?m.naturalHeight:typeof m.height=="number"?m.height:m.height.baseVal.value,k=Math.max(16,Math.ceil(U.byteLength/16)*16);if(p.resources&&(p.resources.device!==u||p.resources.shader!==b||p.resources.uniformBufferSize!==k||p.resources.sourceFilter!==L||(p.resources.auxiliary?.width??null)!==(n?.width??null)||(p.resources.auxiliary?.height??null)!==(n?.height??null)||(p.resources.auxiliary?.format??null)!==(n?.format??null))&&c(p),!p.resources){const w=navigator.gpu.getPreferredCanvasFormat();p.context.configure({device:u,format:w,alphaMode:"premultiplied"});const N=S({device:u,key:JSON.stringify(["single-pass",b,w,L,n?.format??null]),create:()=>{const $=u.createShaderModule({code:b,label:p.label}),z=u.createBindGroupLayout({entries:[...n?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:n.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),X=u.createRenderPipeline({label:p.label,layout:u.createPipelineLayout({bindGroupLayouts:[z]}),vertex:{module:$,entryPoint:"vertex"},fragment:{module:$,entryPoint:"fragment",targets:[{format:w}]},primitive:{topology:"triangle-list"}}),q=u.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:L,minFilter:L});return{pipeline:X,sampler:q,bindGroupLayout:z}}}),D=u.createBuffer({size:k,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),K=n?{texture:u.createTexture({size:[n.width,n.height],format:n.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:n.width,height:n.height,format:n.format,uploadedData:null}:null;p.resources={device:u,shader:b,uniformBufferSize:k,sourceFilter:L,auxiliary:K,pipeline:N.pipeline,uniforms:D,sampler:N.sampler,bindGroupLayout:N.bindGroupLayout,source:null}}const{resources:T}=p;if(T.source&&(T.source.width!==_||T.source.height!==O)&&(T.source.texture.destroy(),T.source=null),!T.source){const w=u.createTexture({size:[_,O],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),N=u.createBindGroup({layout:T.bindGroupLayout,entries:[...T.auxiliary?[{binding:3,resource:T.auxiliary.texture.createView()}]:[],{binding:0,resource:w.createView()},{binding:1,resource:T.sampler},{binding:2,resource:{buffer:T.uniforms}}]});T.source={texture:w,bindGroup:N,width:_,height:O}}n&&T.auxiliary&&T.auxiliary.uploadedData!==n.data&&(u.queue.writeTexture({texture:T.auxiliary.texture},n.data,{bytesPerRow:n.width*4*n.data.BYTES_PER_ELEMENT},[n.width,n.height]),T.auxiliary.uploadedData=n.data),u.queue.copyExternalImageToTexture({source:m},{texture:T.source.texture,premultipliedAlpha:!0},[_,O]),u.queue.writeBuffer(T.uniforms,0,U);const E=u.createCommandEncoder(),x=E.beginRenderPass({colorAttachments:[{view:p.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});x.setPipeline(T.pipeline),x.setBindGroup(0,T.source.bindGroup),x.draw(3),x.end(),u.queue.submit([E.finish()])}},113(Y,B,M){M.d(B,{$h:()=>I,JM:()=>W,NK:()=>G,SB:()=>S});var F=M(9728),G=`
${F.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var secondary: texture_2d<f32>;
`,S=(c,f)=>{const p=c.getContext("webgpu");if(!p)throw new Error(`WebGPU is not available for the ${f} effect`);return{context:p,label:f,resources:null}},I=c=>{c.resources?.source?.texture.destroy(),c.resources?.auxiliary?.texture.destroy(),c.resources?.textures.forEach(f=>f.destroy()),c.resources?.passes.forEach(f=>f.uniforms.destroy()),c.resources=null,c.context.unconfigure()},W=({state:c,source:f,width:p,height:m,device:u,passes:b,auxiliarySource:U})=>{if(c.resources&&c.resources.device!==u&&I(c),!c.resources){const E=navigator.gpu.getPreferredCanvasFormat();c.context.configure({device:u,format:E,alphaMode:"premultiplied"});const x=(0,F.JR)({device:u,key:"multipass-layout",create:()=>{const w=u.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}}]}),N=u.createSampler({magFilter:"linear",minFilter:"linear"});return{layout:w,sampler:N}}});c.resources={device:u,format:E,layout:x.layout,sampler:x.sampler,passes:[],textures:[],source:null,auxiliary:null,width:p,height:m}}const l=c.resources,L="displayWidth"in f?f.displayWidth:"videoWidth"in f?f.videoWidth:"naturalWidth"in f?f.naturalWidth:typeof f.width=="number"?f.width:f.width.baseVal.value,n="displayHeight"in f?f.displayHeight:"videoHeight"in f?f.videoHeight:"naturalHeight"in f?f.naturalHeight:typeof f.height=="number"?f.height:f.height.baseVal.value;l.source&&(l.source.width!==L||l.source.height!==n)&&(l.source.texture.destroy(),l.source=null),l.source||(l.source={width:L,height:n,texture:u.createTexture({size:[L,n],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),u.queue.copyExternalImageToTexture({source:f},{texture:l.source.texture,premultipliedAlpha:!0},[L,n]),l.auxiliary&&(!U||l.auxiliary.width!==U.width||l.auxiliary.height!==U.height)&&(l.auxiliary.texture.destroy(),l.auxiliary=null),U&&(l.auxiliary||(l.auxiliary={width:U.width,height:U.height,texture:u.createTexture({size:[U.width,U.height],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),u.queue.copyExternalImageToTexture({source:U},{texture:l.auxiliary.texture,premultipliedAlpha:!0},[U.width,U.height])),(l.width!==p||l.height!==m)&&(l.textures.forEach(E=>E.destroy()),l.textures.length=0,l.width=p,l.height=m);const _=b.map((E,x)=>x);for(let E=0;E<b.length;E++)for(const x of[b[E].source,b[E].secondary])x>=0&&(_[x]=E);const O=[],k=[];for(let E=0;E<b.length-1;E++){let x=k.findIndex(w=>w<E);x===-1&&(x=k.length),k[x]=_[E],O.push(x)}for(;l.textures.length<k.length;)l.textures.push(u.createTexture({size:[p,m],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}));for(;l.textures.length>k.length;)l.textures.pop()?.destroy();for(;l.passes.length>b.length;)l.passes.pop()?.uniforms.destroy();const T=u.createCommandEncoder();for(let E=0;E<b.length;E++){const x=b[E],w=E===b.length-1?l.format:"rgba8unorm",N=Math.max(16,Math.ceil(x.uniforms.byteLength/16)*16);let D=l.passes[E];if(!D||D.shader!==x.shader||D.size!==N||D.format!==w){D?.uniforms.destroy();const z=(0,F.JR)({device:u,key:JSON.stringify(["multipass-pipeline",x.shader,w]),create:()=>{const X=u.createShaderModule({code:x.shader,label:c.label});return u.createRenderPipeline({label:c.label,layout:u.createPipelineLayout({bindGroupLayouts:[l.layout]}),vertex:{module:X,entryPoint:"vertex"},fragment:{module:X,entryPoint:"fragment",targets:[{format:w}]},primitive:{topology:"triangle-list"}})}});D={shader:x.shader,size:N,format:w,pipeline:z,uniforms:u.createBuffer({size:N,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},l.passes[E]=D}u.queue.writeBuffer(D.uniforms,0,x.uniforms);const K=u.createBindGroup({layout:l.layout,entries:[{binding:0,resource:(x.source===-1?l.source.texture:l.textures[O[x.source]]).createView()},{binding:1,resource:l.sampler},{binding:2,resource:{buffer:D.uniforms}},{binding:3,resource:(x.secondary===-2&&l.auxiliary?l.auxiliary.texture:x.secondary===-1?l.source.texture:l.textures[O[x.secondary]]).createView()}]}),$=T.beginRenderPass({colorAttachments:[{view:(E===b.length-1?c.context.getCurrentTexture():l.textures[O[E]]).createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});$.setPipeline(D.pipeline),$.setBindGroup(0,K),$.draw(3),$.end()}u.queue.submit([T.finish()])}},8197(Y,B,M){M.d(B,{$j:()=>S,FC:()=>m,HQ:()=>W,J:()=>f,Oj:()=>l,PQ:()=>G,XP:()=>b,Xb:()=>p,cz:()=>U,n7:()=>I,y0:()=>c,yk:()=>u,zp:()=>L});var F=M(4075),G=1,S=0,I=0,W={type:"number",min:0,max:1,step:.01,default:G,description:"Amount",hiddenFromList:!1},c={type:"number",min:0,step:.01,default:G,description:"Amount",hiddenFromList:!1},f={type:"number",min:-1,max:1,step:.01,default:S,description:"Amount",hiddenFromList:!1},p={type:"rotation-degrees",step:1,default:I,description:"Degrees"},m=(n,_)=>{n!==void 0&&(0,F.c1)(n,_)},u=(n,_)=>{if(n<0)throw new TypeError(`"${_}" must be >= 0, but got ${JSON.stringify(n)}`);if(n>1)throw new TypeError(`"${_}" must be <= 1, but got ${JSON.stringify(n)}`)},b=(n,_)=>{if(n<0)throw new TypeError(`"${_}" must be >= 0, but got ${JSON.stringify(n)}`)},U=(n,_)=>{if(n<-1)throw new TypeError(`"${_}" must be >= -1, but got ${JSON.stringify(n)}`);if(n>1)throw new TypeError(`"${_}" must be <= 1, but got ${JSON.stringify(n)}`)},l=n=>Math.max(0,Math.min(255,n)),L=(n,_)=>{n.clearRect(0,0,1,1),n.fillStyle=_,n.fillRect(0,0,1,1);const{data:O}=n.getImageData(0,0,1,1);return[O[0],O[1],O[2],O[3]]}},8261(Y,B,M){M.r(B),M.d(B,{outline:()=>Z,outlineSchema:()=>x});var F=M(9728),G=M(113),S=M(8197),I=M(4075),W=M(3947),c=([e,t])=>`${e},${t}`,f=(e,t)=>e<t?`${e}|${t}`:`${t}|${e}`,p=(e,t)=>{const i=e[0]-t[0],s=e[1]-t[1];return i*i+s*s},m=(e,t,i)=>{let s=t[0],a=t[1],d=i[0]-s,o=i[1]-a;if(d!==0||o!==0){const r=((e[0]-s)*d+(e[1]-a)*o)/(d*d+o*o);r>1?(s=i[0],a=i[1]):r>0&&(s+=d*r,a+=o*r)}return d=e[0]-s,o=e[1]-a,d*d+o*o},u=(e,t)=>{if(e.length<=2)return[...e];const i=new Uint8Array(e.length);i[0]=1,i[e.length-1]=1;const s=[[0,e.length-1]];for(;s.length>0;){const a=s.pop();if(!a)break;const[d,o]=a;let r=-1,y=t;for(let v=d+1;v<o;v++){const g=m(e[v],e[d],e[o]);g>y&&(y=g,r=v)}r!==-1&&(i[r]=1,s.push([d,r],[r,o]))}return e.filter((a,d)=>i[d]===1)},b=(e,t)=>{if(e.length<=3||t<=0)return[...e];let i=1,s=0;for(let y=1;y<e.length;y++){const v=p(e[0],e[y]);v>s&&(s=v,i=y)}const a=e.slice(0,i+1),d=[...e.slice(i),e[0]],o=t*t,r=[...u(a,o).slice(0,-1),...u(d,o).slice(0,-1)];return r.length>=3?r:[...e]},U=({data:e,width:t,height:i,simplification:s})=>{const a=new Map,d=new Map,o=(g,h)=>{const R=c(g),P=c(h);d.set(R,g),d.set(P,h);const C=a.get(R);C?C.push(P):a.set(R,[P]);const A=a.get(P);A?A.push(R):a.set(P,[R])},r=(g,h)=>g>=0&&h>=0&&g<t&&h<i&&e[(h*t+g)*4+3]>0;for(let g=-1;g<i;g++)for(let h=-1;h<t;h++){const R=(r(h,g)?1:0)|(r(h+1,g)?2:0)|(r(h+1,g+1)?4:0)|(r(h,g+1)?8:0);if(R===0||R===15)continue;const P=[h*2+2,g*2+1],C=[h*2+3,g*2+2],A=[h*2+2,g*2+3],H=[h*2+1,g*2+2];switch(R){case 1:case 14:o(P,H);break;case 2:case 13:o(P,C);break;case 3:case 12:o(H,C);break;case 4:case 11:o(C,A);break;case 5:o(P,H),o(C,A);break;case 6:case 9:o(P,A);break;case 7:case 8:o(A,H);break;case 10:o(P,C),o(A,H);break;default:throw new Error(`Unexpected marching squares case: ${R}`)}}const y=new Set,v=[];for(const[g,h]of a)for(const R of h){if(y.has(f(g,R)))continue;const P=[g];let C=g,A=R;for(y.add(f(C,A));A!==g;){P.push(A);const J=(a.get(A)??[]).find(j=>j!==C&&!y.has(f(A,j)));if(!J)break;C=A,A=J,y.add(f(C,A))}if(A!==g||P.length<3)continue;const H=P.map(V=>{const J=d.get(V);if(!J)throw new Error(`Missing outline point: ${V}`);return[J[0]/2,J[1]/2]});v.push(b(H,s))}return v},l=`
${G.NK}
struct Params {color: vec4f, width: f32, opacity: f32, outlineOnly: f32, polygon: f32,}
const MIN_ALPHA=0.5/255.0;
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let color=textureSampleLevel(source,sourceSampler,input.uv,0);
 let only=params.outlineOnly!=0.0;
 if (params.opacity<=0.0 || params.color.a<=0.0) {return select(color,vec4f(0),only);}
 if (params.width<=0.0 && !only) {return color;}
 var mask=0.0;
 if (params.polygon!=0.0) {
  mask=step(MIN_ALPHA,textureSampleLevel(secondary,sourceSampler,input.uv,0).a);
 } else if (params.width>0.0) {
  let size=vec2i(textureDimensions(source));
  let position=clamp(vec2i(input.uv*vec2f(size)),vec2i(0),size-1);
  for (var ring=1;ring<=3;ring++) {
   let distance=params.width*f32(ring)/3.0;
   for (var direction=0;direction<32;direction++) {
    let angle=6.283185307179586*f32(direction)/32.0;
    let offset=vec2i(round(vec2f(cos(angle),-sin(angle))*distance));
    let samplePosition=clamp(position+offset,vec2i(0),size-1);
    mask=max(mask,step(MIN_ALPHA,textureLoad(source,samplePosition,0).a));
   }
  }
 }
 if (only) {
  let alpha=select(max(step(MIN_ALPHA,color.a),mask),mask,params.polygon!=0.0)*params.color.a*params.opacity;
  return vec4f(params.color.rgb*alpha,alpha);
 }
 let alpha=mask*params.color.a*params.opacity*(1.0-color.a);
 return vec4f(color.rgb+params.color.rgb*alpha,color.a+alpha);
}
`,{createEffect:L,createWebGL2ContextError:n}=W.Internals,_=8,O=0,k="#ffffff",T=1,E=!1,x={width:{type:"number",min:0,max:100,step:1,default:_,description:"Width",hiddenFromList:!1},edgeSimplification:{type:"number",min:0,max:100,step:1,default:O,description:"Edge simplification",hiddenFromList:!1},color:{type:"color",default:k,description:"Color"},opacity:{type:"number",min:0,max:1,step:.01,default:T,description:"Opacity",hiddenFromList:!1},outlineOnly:{type:"boolean",default:E,description:"Outline only"}},w=e=>({width:e.width??_,edgeSimplification:e.edgeSimplification??O,color:e.color??k,opacity:e.opacity??T,outlineOnly:e.outlineOnly??E}),N=e=>{(0,I.db)(e,"Outline"),(0,S.FC)(e.width,"width"),(0,S.FC)(e.edgeSimplification,"edgeSimplification"),(0,I.gu)(e.color,"color"),(0,S.FC)(e.opacity,"opacity"),(0,I.fX)(e.outlineOnly,"outlineOnly");const t=w(e);(0,S.XP)(t.width,"width"),(0,S.XP)(t.edgeSimplification,"edgeSimplification"),(0,S.yk)(t.opacity,"opacity")},D=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,K=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform sampler2D uPolygonMask;
uniform bool uUsePolygonMask;
uniform float uWidth;
uniform vec4 uColor;
uniform float uOpacity;
uniform bool uOutlineOnly;

const float TAU = 6.283185307179586;
const float MIN_ALPHA = 0.5 / 255.0;
const int SAMPLE_DIRECTIONS = 32;
const int SAMPLE_RINGS = 3;

void main() {
	vec4 source = texture(uSource, vUv);

	if (uOpacity <= 0.0 || uColor.a <= 0.0) {
		fragColor = uOutlineOnly ? vec4(0.0) : source;
		return;
	}

	if (uWidth <= 0.0 && !uOutlineOnly) {
		fragColor = source;
		return;
	}

	float outlineMaskAlpha = 0.0;
	if (uUsePolygonMask) {
		outlineMaskAlpha = step(MIN_ALPHA, texture(uPolygonMask, vUv).a);
	} else if (uWidth > 0.0) {
		ivec2 sourceSize = textureSize(uSource, 0);
		ivec2 sourcePosition = clamp(
			ivec2(vUv * vec2(sourceSize)),
			ivec2(0),
			sourceSize - ivec2(1)
		);
		for (int ring = 1; ring <= SAMPLE_RINGS; ring++) {
			float distancePx = uWidth * float(ring) / float(SAMPLE_RINGS);
			for (int direction = 0; direction < SAMPLE_DIRECTIONS; direction++) {
				float angle = TAU * float(direction) / float(SAMPLE_DIRECTIONS);
				ivec2 offset = ivec2(round(
					vec2(cos(angle), sin(angle)) * distancePx
				));
				ivec2 samplePosition = clamp(
					sourcePosition + offset,
					ivec2(0),
					sourceSize - ivec2(1)
				);
				outlineMaskAlpha = max(
					outlineMaskAlpha,
					step(MIN_ALPHA, texelFetch(uSource, samplePosition, 0).a)
				);
			}
		}
	}

	if (uOutlineOnly) {
		float filledAlpha = (
			uUsePolygonMask
				? outlineMaskAlpha
				: max(step(MIN_ALPHA, source.a), outlineMaskAlpha)
		) * uColor.a * uOpacity;
		fragColor = vec4(uColor.rgb * filledAlpha, filledAlpha);
		return;
	}

	float outlineAlpha = outlineMaskAlpha * uColor.a * uOpacity * (1.0 - source.a);
	vec3 outlineRgb = uColor.rgb * outlineAlpha;
	fragColor = vec4(source.rgb + outlineRgb, source.a + outlineAlpha);
}
`,$=(e,t,i)=>{const s=e.createShader(t);if(!s)throw new Error("Failed to create WebGL shader");if(e.shaderSource(s,i),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS)){const a=e.getShaderInfoLog(s);throw e.deleteShader(s),new Error(`Outline shader compile failed: ${a??"(no log)"}`)}return s},z=e=>{const t=$(e,e.VERTEX_SHADER,D),i=$(e,e.FRAGMENT_SHADER,K),s=e.createProgram();if(!s)throw new Error("Failed to create WebGL program");if(e.attachShader(s,t),e.attachShader(s,i),e.linkProgram(s),e.deleteShader(t),e.deleteShader(i),!e.getProgramParameter(s,e.LINK_STATUS)){const a=e.getProgramInfoLog(s);throw e.deleteProgram(s),new Error(`Outline program link failed: ${a??"(no log)"}`)}return s},X=e=>{const t=e.createTexture();if(!t)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},q=({source:e,width:t,height:i,simplification:s,outlineWidth:a,state:d})=>{(d.alphaCanvas.width!==t||d.alphaCanvas.height!==i||d.polygonMaskCanvas.width!==t||d.polygonMaskCanvas.height!==i)&&(d.alphaCanvas.width=t,d.alphaCanvas.height=i,d.polygonMaskCanvas.width=t,d.polygonMaskCanvas.height=i),d.alphaCtx.clearRect(0,0,t,i),d.alphaCtx.drawImage(e,0,0,t,i);const o=d.alphaCtx.getImageData(0,0,t,i),r=U({data:o.data,width:t,height:i,simplification:s}),{polygonMaskCtx:y}=d;y.clearRect(0,0,t,i),y.beginPath();for(const v of r)if(!(v.length<3)){y.moveTo(v[0][0],v[0][1]);for(let g=1;g<v.length;g++)y.lineTo(v[g][0],v[g][1]);y.closePath()}y.fillStyle="white",y.fill("evenodd"),a>0&&(y.strokeStyle="white",y.lineWidth=a*2,y.lineJoin="miter",y.miterLimit=4,y.stroke())},Q=e=>{const t=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!t)throw n("outline effect");t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const i=z(t),s=t.createVertexArray();if(!s)throw new Error("Failed to create WebGL vertex array");t.bindVertexArray(s);const a=t.createBuffer();if(!a)throw new Error("Failed to create WebGL buffer");t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t.STATIC_DRAW);const d=t.getAttribLocation(i,"aPos"),o=t.getAttribLocation(i,"aUv");t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,16,0),t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,16,8),t.bindVertexArray(null);const r=X(t),y=X(t);t.bindTexture(t.TEXTURE_2D,y),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),t.bindTexture(t.TEXTURE_2D,null);const v=e.ownerDocument.createElement("canvas");v.width=1,v.height=1;const g=v.getContext("2d",{willReadFrequently:!0});if(!g)throw new Error("Failed to acquire 2D context for color parsing");const h=e.ownerDocument.createElement("canvas"),R=h.getContext("2d",{willReadFrequently:!0});if(!R)throw new Error("Failed to acquire 2D context for outline extraction");const P=e.ownerDocument.createElement("canvas");P.width=1,P.height=1;const C=P.getContext("2d");if(!C)throw new Error("Failed to acquire 2D context for outline mask");return{gl:t,program:i,vao:s,vbo:a,textureSource:r,texturePolygonMask:y,uniforms:{uSource:t.getUniformLocation(i,"uSource"),uPolygonMask:t.getUniformLocation(i,"uPolygonMask"),uUsePolygonMask:t.getUniformLocation(i,"uUsePolygonMask"),uWidth:t.getUniformLocation(i,"uWidth"),uColor:t.getUniformLocation(i,"uColor"),uOpacity:t.getUniformLocation(i,"uOpacity"),uOutlineOnly:t.getUniformLocation(i,"uOutlineOnly")},alphaCanvas:h,alphaCtx:R,polygonMaskCanvas:P,polygonMaskCtx:C,colorCtx:g,cachedColor:"",cachedColorRgba:[255,255,255,255]}},Z=L({type:"remotion/outline",label:"outline()",documentationLink:"https://www.remotion.dev/docs/effects/outline",calculateKey:e=>{const t=w(e);return`outline-${t.width}-${t.edgeSimplification}-${t.color}-${t.opacity}-${t.outlineOnly}`},implementations:{webgpu:W.Internals.createEffectImplementation({setup:e=>{const t=document.createElement("canvas");t.width=1,t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Could not create color parser");const s=document.createElement("canvas"),a=s.getContext("2d",{willReadFrequently:!0}),d=document.createElement("canvas"),o=d.getContext("2d");if(!a||!o)throw new Error("Could not create outline mask");return{alphaCanvas:s,alphaCtx:a,polygonMaskCanvas:d,polygonMaskCtx:o,...(0,G.SB)(e,"outline"),colorCtx:i,cachedColor:null,cachedRgba:[0,0,0,0]}},apply:({source:e,width:t,height:i,params:s,state:a,gpuDevice:d})=>{if(!d)throw new Error("A WebGPU device is required for this effect");const o=w(s);a.cachedColor!==o.color&&(a.cachedColor=o.color,a.cachedRgba=(0,S.zp)(a.colorCtx,o.color));const r=a.cachedRgba.map(v=>v/255),y=o.edgeSimplification>0&&o.opacity>0&&r[3]>0&&(o.width>0||o.outlineOnly);y&&q({source:e,width:t,height:i,simplification:o.edgeSimplification,outlineWidth:o.width,state:a}),(0,G.JM)({state:a,source:e,width:t,height:i,device:d,auxiliarySource:y?a.polygonMaskCanvas:null,passes:[{shader:l,uniforms:new Float32Array([...r,o.width,o.opacity,o.outlineOnly?1:0,y?1:0]),source:-1,secondary:y?-2:-1}]})},cleanup:G.$h}),webgl2:W.Internals.createEffectImplementation({setup:Q,apply:({source:e,width:t,height:i,params:s,state:a,flipSourceY:d})=>{const o=w(s);a.cachedColor!==o.color&&(a.cachedColor=o.color,a.cachedColorRgba=(0,S.zp)(a.colorCtx,o.color));const{gl:r,program:y,textureSource:v,texturePolygonMask:g,uniforms:h,vao:R}=a,[P,C,A,H]=a.cachedColorRgba,V=o.edgeSimplification>0&&o.opacity>0&&H>0&&(o.width>0||o.outlineOnly);V&&q({source:e,width:t,height:i,simplification:o.edgeSimplification,outlineWidth:o.width,state:a}),r.viewport(0,0,t,i),r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,v),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,d),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,g),V&&(r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,a.polygonMaskCanvas)),r.useProgram(y),h.uSource&&r.uniform1i(h.uSource,0),h.uPolygonMask&&r.uniform1i(h.uPolygonMask,1),h.uUsePolygonMask&&r.uniform1i(h.uUsePolygonMask,V?1:0),h.uWidth&&r.uniform1f(h.uWidth,o.width),h.uColor&&r.uniform4f(h.uColor,P/255,C/255,A/255,H/255),h.uOpacity&&r.uniform1f(h.uOpacity,o.opacity),h.uOutlineOnly&&r.uniform1i(h.uOutlineOnly,o.outlineOnly?1:0),r.bindVertexArray(R),r.drawArrays(r.TRIANGLE_STRIP,0,4),r.bindVertexArray(null),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,null),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,null),r.useProgram(null)},cleanup:({gl:e,program:t,vao:i,vbo:s,textureSource:a,texturePolygonMask:d})=>{e.deleteTexture(a),e.deleteTexture(d),e.deleteBuffer(s),e.deleteProgram(t),e.deleteVertexArray(i)}})},schema:x,validateParams:N})}}]);
