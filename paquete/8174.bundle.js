"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[8174],{4075(G,F,g){g.d(F,{b3:()=>y,c1:()=>d,db:()=>x,fX:()=>P,gu:()=>w});var x=(l,v)=>{if(l===null||typeof l!="object")throw new TypeError(`${v} effect requires a parameters object, but got ${JSON.stringify(l)}`)},d=(l,v)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${v}" must be a finite number, but got ${JSON.stringify(l)}`)},y=(l,v)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${v}" must be a non-empty string, but got ${JSON.stringify(l)}`)},w=(l,v)=>{l!==void 0&&y(l,v)},P=(l,v)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${v}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(G,F,g){g.d(F,{DS:()=>P,Gl:()=>l,JR:()=>y,UI:()=>v,fH:()=>w});var x=new WeakMap,d=new WeakSet,y=({device:n,key:o,create:s})=>{if(d.has(n))throw new Error("Cannot create WebGPU resources with a lost device");let m=x.get(n);if(!m){m=new Map,x.set(n,m);const _=m;n.lost.then(()=>{d.add(n),_.clear(),x.delete(n)})}if(m.has(o))return m.get(o);const E=s();return m.set(o,E),E},w=`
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
`,P=(n,o)=>{const s=n.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${o} effect`);return{context:s,label:o,resources:null}},l=n=>{n.resources?.source?.texture.destroy(),n.resources?.uniforms.destroy(),n.resources?.auxiliary?.texture.destroy(),n.resources=null,n.context.unconfigure()},v=({state:n,source:o,device:s,shader:m,uniformData:E},_=null)=>{const S=_?.sourceFilter??"linear",t=_?.auxiliaryTexture??null,u="displayWidth"in o?o.displayWidth:"videoWidth"in o?o.videoWidth:"naturalWidth"in o?o.naturalWidth:typeof o.width=="number"?o.width:o.width.baseVal.value,b="displayHeight"in o?o.displayHeight:"videoHeight"in o?o.videoHeight:"naturalHeight"in o?o.naturalHeight:typeof o.height=="number"?o.height:o.height.baseVal.value,R=Math.max(16,Math.ceil(E.byteLength/16)*16);if(n.resources&&(n.resources.device!==s||n.resources.shader!==m||n.resources.uniformBufferSize!==R||n.resources.sourceFilter!==S||(n.resources.auxiliary?.width??null)!==(t?.width??null)||(n.resources.auxiliary?.height??null)!==(t?.height??null)||(n.resources.auxiliary?.format??null)!==(t?.format??null))&&l(n),!n.resources){const U=navigator.gpu.getPreferredCanvasFormat();n.context.configure({device:s,format:U,alphaMode:"premultiplied"});const r=y({device:s,key:JSON.stringify(["single-pass",m,U,S,t?.format??null]),create:()=>{const f=s.createShaderModule({code:m,label:n.label}),a=s.createBindGroupLayout({entries:[...t?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),T=s.createRenderPipeline({label:n.label,layout:s.createPipelineLayout({bindGroupLayouts:[a]}),vertex:{module:f,entryPoint:"vertex"},fragment:{module:f,entryPoint:"fragment",targets:[{format:U}]},primitive:{topology:"triangle-list"}}),p=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:S,minFilter:S});return{pipeline:T,sampler:p,bindGroupLayout:a}}}),e=s.createBuffer({size:R,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),h=t?{texture:s.createTexture({size:[t.width,t.height],format:t.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:t.width,height:t.height,format:t.format,uploadedData:null}:null;n.resources={device:s,shader:m,uniformBufferSize:R,sourceFilter:S,auxiliary:h,pipeline:r.pipeline,uniforms:e,sampler:r.sampler,bindGroupLayout:r.bindGroupLayout,source:null}}const{resources:c}=n;if(c.source&&(c.source.width!==u||c.source.height!==b)&&(c.source.texture.destroy(),c.source=null),!c.source){const U=s.createTexture({size:[u,b],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),r=s.createBindGroup({layout:c.bindGroupLayout,entries:[...c.auxiliary?[{binding:3,resource:c.auxiliary.texture.createView()}]:[],{binding:0,resource:U.createView()},{binding:1,resource:c.sampler},{binding:2,resource:{buffer:c.uniforms}}]});c.source={texture:U,bindGroup:r,width:u,height:b}}t&&c.auxiliary&&c.auxiliary.uploadedData!==t.data&&(s.queue.writeTexture({texture:c.auxiliary.texture},t.data,{bytesPerRow:t.width*4*t.data.BYTES_PER_ELEMENT},[t.width,t.height]),c.auxiliary.uploadedData=t.data),s.queue.copyExternalImageToTexture({source:o},{texture:c.source.texture,premultipliedAlpha:!0},[u,b]),s.queue.writeBuffer(c.uniforms,0,E);const D=s.createCommandEncoder(),A=D.beginRenderPass({colorAttachments:[{view:n.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});A.setPipeline(c.pipeline),A.setBindGroup(0,c.source.bindGroup),A.draw(3),A.end(),s.queue.submit([D.finish()])}},8197(G,F,g){g.d(F,{$j:()=>y,FC:()=>o,HQ:()=>P,J:()=>v,Oj:()=>_,PQ:()=>d,XP:()=>m,Xb:()=>n,cz:()=>E,n7:()=>w,y0:()=>l,yk:()=>s,zp:()=>S});var x=g(4075),d=1,y=0,w=0,P={type:"number",min:0,max:1,step:.01,default:d,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:d,description:"Amount",hiddenFromList:!1},v={type:"number",min:-1,max:1,step:.01,default:y,description:"Amount",hiddenFromList:!1},n={type:"rotation-degrees",step:1,default:w,description:"Degrees"},o=(t,u)=>{t!==void 0&&(0,x.c1)(t,u)},s=(t,u)=>{if(t<0)throw new TypeError(`"${u}" must be >= 0, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${u}" must be <= 1, but got ${JSON.stringify(t)}`)},m=(t,u)=>{if(t<0)throw new TypeError(`"${u}" must be >= 0, but got ${JSON.stringify(t)}`)},E=(t,u)=>{if(t<-1)throw new TypeError(`"${u}" must be >= -1, but got ${JSON.stringify(t)}`);if(t>1)throw new TypeError(`"${u}" must be <= 1, but got ${JSON.stringify(t)}`)},_=t=>Math.max(0,Math.min(255,t)),S=(t,u)=>{t.clearRect(0,0,1,1),t.fillStyle=u,t.fillRect(0,0,1,1);const{data:b}=t.getImageData(0,0,1,1);return[b[0],b[1],b[2],b[3]]}},8174(G,F,g){g.r(F),g.d(F,{shrinkwrap:()=>U});var x=g(9728),d=g(8197),y=g(4075),w=g(3947),P=`
${x.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params { size: vec2f, amount: f32, displacement: f32, highlightIntensity: f32, wrinkleDensity: f32, edgeTension: f32, phase: f32, seed: f32, }
fn hash21(p: vec2f) -> f32 {
	var p3: vec3f = fract(vec3f(p.xyx) * vec3f(443.8975, 397.2973, 491.1871));
	p3 += vec3f(dot(p3, p3.yzx + vec3f(19.19) + vec3f(params.seed * 0.131)));
	return fract((p3.x + p3.y) * p3.z);
}

fn valueNoise(p: vec2f) -> f32 {
	var i: vec2f = floor(p);
	var f: vec2f = fract(p);
	f = f * f * (vec2f(3.0) - 2.0 * f);

	var a: f32 = hash21(i);
	var b: f32 = hash21(i + vec2f(1.0, 0.0));
	var c: f32 = hash21(i + vec2f(0.0, 1.0));
	var d: f32 = hash21(i + vec2f(1.0, 1.0));

	return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

fn fbm(point: vec2f) -> f32 {
 var p=point;
	var value: f32 = 0.0;
	var amplitude: f32 = 0.5;

	for (var i: i32 = 0; i < 4; i++) {
		value += valueNoise(p) * amplitude;
		p = p * 2.03 + vec2f(17.1, 31.7);
		amplitude *= 0.5;
	}

	return value;
}

fn rotate2d(angle: f32) -> mat2x2f {
	var c: f32 = cos(angle);
	var s: f32 = sin(angle);
	return mat2x2f(vec2f(c,-s),vec2f(s,c));
}

fn phaseVec(xFactor: f32, yFactor: f32) -> vec2f {
	return vec2f(params.phase * xFactor, params.phase * yFactor);
}

fn warpVec(p: vec2f, scale: f32, amount: f32, seedOffset: f32) -> vec2f {
	return vec2f(
		fbm(p / scale + phaseVec(0.21, 0.13) + vec2f(seedOffset, 1.7)) - 0.5,
		fbm(p / scale + phaseVec(-0.17, 0.29) + vec2f(seedOffset + 9.1, 6.4))
			- 0.5
	) * amount;
}

fn bandField(coord: f32, spacing: f32, width: f32) -> f32 {
	var centered: f32 = abs(fract(coord / spacing) - 0.5) * spacing;
	return 1.0 - smoothstep(width, width * 3.8, centered);
}

fn curvedFoldField(px: vec2f, baseAngle: f32, spacing: f32, width: f32, seedOffset: f32) -> f32 {
	var angleNoise: f32 =
		(fbm(px / (spacing * 5.8) + phaseVec(0.08, -0.11) + vec2f(seedOffset, 3.1))
			- 0.5) * 1.35;
	var warped: vec2f = px + warpVec(
		px + vec2f(seedOffset * 13.0, seedOffset * 7.0),
		spacing * 5.4,
		spacing * 0.95,
		seedOffset
	);
	var q: vec2f = rotate2d(baseAngle + angleNoise) * warped;
	var phase: f32 =
		(fbm(q / (spacing * 3.4) + phaseVec(-0.14, 0.19) + vec2f(seedOffset, 8.6))
			- 0.5) * spacing * 1.3;
	var band: f32 = bandField(q.y + phase, spacing, width);
	var breakup: f32 = smoothstep(
		0.24,
		0.88,
		fbm(
			vec2f(q.x / (spacing * 2.6), q.y / (spacing * 7.5)) +
				phaseVec(0.12, 0.07) +
				vec2f(seedOffset)
		)
	);
	var softness: f32 =
		0.65 +
		fbm(q / (spacing * 8.2) + phaseVec(-0.05, 0.16) + vec2f(seedOffset, 2.3)) *
			0.35;

	return band * breakup * softness;
}

fn edgeMask(uv: vec2f) -> f32 {
	var pxFromEdge: vec2f = min(uv, vec2f(1.0) - uv) * params.size;
	var minSide: f32 = min(params.size.x, params.size.y);
	var side: f32 = 1.0 - smoothstep(0.0, minSide * 0.16, min(pxFromEdge.x, pxFromEdge.y));
	var corner: f32 = 1.0 - smoothstep(
		0.0,
		minSide * 0.23,
		length(pxFromEdge)
	);

	return clamp(side * 0.55 + corner * 0.85, 0.0, 1.0);
}

fn heightMap(uv: vec2f) -> f32 {
	var px: vec2f = uv * params.size;
	var minSide: f32 = min(params.size.x, params.size.y);
	var density: f32 = clamp(params.wrinkleDensity, 0.0, 1.0);
	var spacing: f32 = mix(minSide * 0.31, minSide * 0.13, density);
	var width: f32 = mix(minSide * 0.03, minSide * 0.013, density);

	var broadWarp: vec2f = warpVec(px, minSide * 0.42, minSide * 0.06, params.seed + 1.0);
	var detailWarp: vec2f = warpVec(px, minSide * 0.17, minSide * 0.018, params.seed + 6.0);
	var warpedPx: vec2f = px + broadWarp + detailWarp;

	var h: f32 =
		(fbm(warpedPx / (minSide * 0.26) + phaseVec(0.11, -0.09) + vec2f(params.seed * 0.17))
			- 0.5) * 0.08;
	var broadFold: f32 = curvedFoldField(warpedPx, -0.74, spacing * 1.0, width, 3.1);
	var crossFold: f32 = curvedFoldField(
		warpedPx + broadWarp * 0.7,
		0.31,
		spacing * 1.9,
		width * 1.55,
		9.7
	);
	var microFold: f32 = curvedFoldField(
		warpedPx - detailWarp * 0.6,
		1.04,
		spacing * 0.66,
		width * 0.62,
		15.3
	);
	h += broadFold * 0.22;
	h += crossFold * 0.11;
	h += microFold * 0.045;
	h +=
		(1.0 -
			abs(
				fbm(
					warpedPx / (minSide * 0.11) +
						phaseVec(-0.23, 0.27) +
						vec2f(params.seed * 0.3)
				) *
					2.0 -
					1.0
			)) * 0.018;

	var edge: f32 = edgeMask(uv) * clamp(params.edgeTension, 0.0, 1.0);
	var edgeNoise: f32 =
		fbm(warpedPx / (minSide * 0.18) + phaseVec(0.18, 0.21) + vec2f(params.seed * 0.41, 8.0));
	h += edge * (0.16 + edgeNoise * 0.11);

	return h;
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv=vec2f(input.uv.x,1.0-input.uv.y);
	if (params.amount <= 0.0) {
		return textureSampleLevel(source, sourceSampler, vec2f(vUv.x,1.0-vUv.y), 0);
	}

	var texel: vec2f = vec2f(1.0) / params.size;
	var left: f32 = heightMap(vUv - vec2f(texel.x, 0.0));
	var right: f32 = heightMap(vUv + vec2f(texel.x, 0.0));
	var down: f32 = heightMap(vUv - vec2f(0.0, texel.y));
	var up: f32 = heightMap(vUv + vec2f(0.0, texel.y));
	var gradient: vec2f = vec2f(right - left, up - down);
	var reliefScale: f32 = mix(42.0, 115.0, params.wrinkleDensity);
	var warpStrength: f32 = reliefScale * 0.32;

	var sampleOffset: vec2f = gradient * warpStrength * params.displacement * params.amount;
	var sampleUv: vec2f = clamp(vUv - sampleOffset * texel, vec2f(0.0), vec2f(1.0));
	var color: vec4f = textureSampleLevel(source, sourceSampler, vec2f(sampleUv.x,1.0-sampleUv.y), 0);

	var alpha: f32 = color.a;
	if (alpha <= 0.001) {
		return vec4f(0.0);
	}

	var rgb: vec3f = color.rgb / alpha;
	var normal: vec3f = normalize(vec3f(-gradient * reliefScale, 1.0));
	var light: vec3f = normalize(vec3f(-0.42, 0.58, 0.72));
	var halfVector: vec3f = normalize(light + vec3f(0.0, 0.0, 1.0));
	var specular: f32 = pow(max(dot(normal, halfVector), 0.0), 24.0);
	var directional: f32 = dot(gradient, normalize(vec2f(-0.45, 0.72)));
	var creaseHighlight: f32 = smoothstep(0.02, 0.07, directional);
	var creaseShadow: f32 = smoothstep(0.02, 0.07, -directional);
	var edge: f32 = edgeMask(vUv) * params.edgeTension;
	var edgeGlint: f32 = edge * smoothstep(
		0.35,
		0.95,
		fbm(vUv * params.size / 90.0 + phaseVec(0.31, -0.24) + vec2f(params.seed))
	);

	var highlight: f32 = clamp(
		(specular * 0.55 + creaseHighlight * 0.4 + edgeGlint * 0.18)
			* params.highlightIntensity
			* params.amount,
		0.0,
		1.15
	);
	var shadow: f32 = clamp((creaseShadow * 0.1 + edge * 0.06) * params.amount, 0.0, 0.25);

	rgb *= 1.0 - shadow;
	rgb += (vec3f(1.0) - rgb) * min(highlight, 1.0);
	rgb += vec3f(max(highlight - 1.0, 0.0)) * 0.35;

	return vec4f(clamp(rgb, vec3f(0.0), vec3f(1.0)) * alpha, alpha);
}

`,{createEffect:l,createWebGL2ContextError:v}=w.Internals,n=1,o=5,s=.75,m=.42,E=.45,_=0,S=0,t={amount:{type:"number",min:0,max:1,step:.01,default:n,description:"Amount",hiddenFromList:!1},displacement:{type:"number",min:0,max:30,step:.1,default:o,description:"Displacement",hiddenFromList:!1},highlightIntensity:{type:"number",min:0,max:2,step:.01,default:s,description:"Highlight intensity",hiddenFromList:!1},wrinkleDensity:{type:"number",min:0,max:1,step:.01,default:m,description:"Wrinkle density",hiddenFromList:!1},edgeTension:{type:"number",min:0,max:1,step:.01,default:E,description:"Edge tension",hiddenFromList:!1},phase:{type:"number",step:.01,default:_,description:"Phase",hiddenFromList:!1},seed:{type:"number",step:1,default:S,description:"Seed",hiddenFromList:!1}},u=r=>({amount:r.amount??n,displacement:r.displacement??o,highlightIntensity:r.highlightIntensity??s,wrinkleDensity:r.wrinkleDensity??m,edgeTension:r.edgeTension??E,phase:r.phase??_,seed:r.seed??S}),b=r=>{(0,y.db)(r,"Shrinkwrap"),(0,d.FC)(r.amount,"amount"),(0,d.FC)(r.displacement,"displacement"),(0,d.FC)(r.highlightIntensity,"highlightIntensity"),(0,d.FC)(r.wrinkleDensity,"wrinkleDensity"),(0,d.FC)(r.edgeTension,"edgeTension"),(0,d.FC)(r.phase,"phase"),(0,d.FC)(r.seed,"seed");const e=u(r);(0,d.yk)(e.amount,"amount"),(0,d.XP)(e.displacement,"displacement"),(0,d.XP)(e.highlightIntensity,"highlightIntensity"),(0,d.yk)(e.wrinkleDensity,"wrinkleDensity"),(0,d.yk)(e.edgeTension,"edgeTension")},R=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,c=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uAmount;
uniform float uDisplacement;
uniform float uHighlightIntensity;
uniform float uWrinkleDensity;
uniform float uEdgeTension;
uniform float uPhase;
uniform float uSeed;

float hash21(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * vec3(443.8975, 397.2973, 491.1871));
	p3 += dot(p3, p3.yzx + 19.19 + uSeed * 0.131);
	return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);

	float a = hash21(i);
	float b = hash21(i + vec2(1.0, 0.0));
	float c = hash21(i + vec2(0.0, 1.0));
	float d = hash21(i + vec2(1.0, 1.0));

	return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
	float value = 0.0;
	float amplitude = 0.5;

	for (int i = 0; i < 4; i++) {
		value += valueNoise(p) * amplitude;
		p = p * 2.03 + vec2(17.1, 31.7);
		amplitude *= 0.5;
	}

	return value;
}

mat2 rotate2d(float angle) {
	float c = cos(angle);
	float s = sin(angle);
	return mat2(c, -s, s, c);
}

vec2 phaseVec(float xFactor, float yFactor) {
	return vec2(uPhase * xFactor, uPhase * yFactor);
}

vec2 warpVec(vec2 p, float scale, float amount, float seedOffset) {
	return vec2(
		fbm(p / scale + phaseVec(0.21, 0.13) + vec2(seedOffset, 1.7)) - 0.5,
		fbm(p / scale + phaseVec(-0.17, 0.29) + vec2(seedOffset + 9.1, 6.4))
			- 0.5
	) * amount;
}

float bandField(float coord, float spacing, float width) {
	float centered = abs(fract(coord / spacing) - 0.5) * spacing;
	return 1.0 - smoothstep(width, width * 3.8, centered);
}

float curvedFoldField(
	vec2 px,
	float baseAngle,
	float spacing,
	float width,
	float seedOffset
) {
	float angleNoise =
		(fbm(px / (spacing * 5.8) + phaseVec(0.08, -0.11) + vec2(seedOffset, 3.1))
			- 0.5) * 1.35;
	vec2 warped = px + warpVec(
		px + vec2(seedOffset * 13.0, seedOffset * 7.0),
		spacing * 5.4,
		spacing * 0.95,
		seedOffset
	);
	vec2 q = rotate2d(baseAngle + angleNoise) * warped;
	float phase =
		(fbm(q / (spacing * 3.4) + phaseVec(-0.14, 0.19) + vec2(seedOffset, 8.6))
			- 0.5) * spacing * 1.3;
	float band = bandField(q.y + phase, spacing, width);
	float breakup = smoothstep(
		0.24,
		0.88,
		fbm(
			vec2(q.x / (spacing * 2.6), q.y / (spacing * 7.5)) +
				phaseVec(0.12, 0.07) +
				vec2(seedOffset)
		)
	);
	float softness =
		0.65 +
		fbm(q / (spacing * 8.2) + phaseVec(-0.05, 0.16) + vec2(seedOffset, 2.3)) *
			0.35;

	return band * breakup * softness;
}

float edgeMask(vec2 uv) {
	vec2 pxFromEdge = min(uv, 1.0 - uv) * uResolution;
	float minSide = min(uResolution.x, uResolution.y);
	float side = 1.0 - smoothstep(0.0, minSide * 0.16, min(pxFromEdge.x, pxFromEdge.y));
	float corner = 1.0 - smoothstep(
		0.0,
		minSide * 0.23,
		length(pxFromEdge)
	);

	return clamp(side * 0.55 + corner * 0.85, 0.0, 1.0);
}

float heightMap(vec2 uv) {
	vec2 px = uv * uResolution;
	float minSide = min(uResolution.x, uResolution.y);
	float density = clamp(uWrinkleDensity, 0.0, 1.0);
	float spacing = mix(minSide * 0.31, minSide * 0.13, density);
	float width = mix(minSide * 0.03, minSide * 0.013, density);

	vec2 broadWarp = warpVec(px, minSide * 0.42, minSide * 0.06, uSeed + 1.0);
	vec2 detailWarp = warpVec(px, minSide * 0.17, minSide * 0.018, uSeed + 6.0);
	vec2 warpedPx = px + broadWarp + detailWarp;

	float h =
		(fbm(warpedPx / (minSide * 0.26) + phaseVec(0.11, -0.09) + vec2(uSeed * 0.17))
			- 0.5) * 0.08;
	float broadFold = curvedFoldField(warpedPx, -0.74, spacing * 1.0, width, 3.1);
	float crossFold = curvedFoldField(
		warpedPx + broadWarp * 0.7,
		0.31,
		spacing * 1.9,
		width * 1.55,
		9.7
	);
	float microFold = curvedFoldField(
		warpedPx - detailWarp * 0.6,
		1.04,
		spacing * 0.66,
		width * 0.62,
		15.3
	);
	h += broadFold * 0.22;
	h += crossFold * 0.11;
	h += microFold * 0.045;
	h +=
		(1.0 -
			abs(
				fbm(
					warpedPx / (minSide * 0.11) +
						phaseVec(-0.23, 0.27) +
						vec2(uSeed * 0.3)
				) *
					2.0 -
					1.0
			)) * 0.018;

	float edge = edgeMask(uv) * clamp(uEdgeTension, 0.0, 1.0);
	float edgeNoise =
		fbm(warpedPx / (minSide * 0.18) + phaseVec(0.18, 0.21) + vec2(uSeed * 0.41, 8.0));
	h += edge * (0.16 + edgeNoise * 0.11);

	return h;
}

void main() {
	if (uAmount <= 0.0) {
		fragColor = texture(uSource, vUv);
		return;
	}

	vec2 texel = 1.0 / uResolution;
	float left = heightMap(vUv - vec2(texel.x, 0.0));
	float right = heightMap(vUv + vec2(texel.x, 0.0));
	float down = heightMap(vUv - vec2(0.0, texel.y));
	float up = heightMap(vUv + vec2(0.0, texel.y));
	vec2 gradient = vec2(right - left, up - down);
	float reliefScale = mix(42.0, 115.0, uWrinkleDensity);
	float warpStrength = reliefScale * 0.32;

	vec2 sampleOffset = gradient * warpStrength * uDisplacement * uAmount;
	vec2 sampleUv = clamp(vUv - sampleOffset * texel, vec2(0.0), vec2(1.0));
	vec4 source = texture(uSource, sampleUv);

	float alpha = source.a;
	if (alpha <= 0.001) {
		fragColor = vec4(0.0);
		return;
	}

	vec3 rgb = source.rgb / alpha;
	vec3 normal = normalize(vec3(-gradient * reliefScale, 1.0));
	vec3 light = normalize(vec3(-0.42, 0.58, 0.72));
	vec3 halfVector = normalize(light + vec3(0.0, 0.0, 1.0));
	float specular = pow(max(dot(normal, halfVector), 0.0), 24.0);
	float directional = dot(gradient, normalize(vec2(-0.45, 0.72)));
	float creaseHighlight = smoothstep(0.02, 0.07, directional);
	float creaseShadow = smoothstep(0.02, 0.07, -directional);
	float edge = edgeMask(vUv) * uEdgeTension;
	float edgeGlint = edge * smoothstep(
		0.35,
		0.95,
		fbm(vUv * uResolution / 90.0 + phaseVec(0.31, -0.24) + vec2(uSeed))
	);

	float highlight = clamp(
		(specular * 0.55 + creaseHighlight * 0.4 + edgeGlint * 0.18)
			* uHighlightIntensity
			* uAmount,
		0.0,
		1.15
	);
	float shadow = clamp((creaseShadow * 0.1 + edge * 0.06) * uAmount, 0.0, 0.25);

	rgb *= 1.0 - shadow;
	rgb += (1.0 - rgb) * min(highlight, 1.0);
	rgb += vec3(max(highlight - 1.0, 0.0)) * 0.35;

	fragColor = vec4(clamp(rgb, 0.0, 1.0) * alpha, alpha);
}
`,D=(r,e,h)=>{const f=r.createShader(e);if(!f)throw new Error("Failed to create WebGL shader");if(r.shaderSource(f,h),r.compileShader(f),!r.getShaderParameter(f,r.COMPILE_STATUS)){const a=r.getShaderInfoLog(f);throw r.deleteShader(f),new Error(`Shrinkwrap shader compile failed: ${a??"(no log)"}`)}return f},A=(r,e,h)=>{const f=r.createProgram();if(!f)throw new Error("Failed to create WebGL program");if(r.attachShader(f,e),r.attachShader(f,h),r.linkProgram(f),!r.getProgramParameter(f,r.LINK_STATUS)){const a=r.getProgramInfoLog(f);throw r.deleteProgram(f),new Error(`Shrinkwrap program link failed: ${a??"(no log)"}`)}return f},U=l({type:"dev.remotion.effects.shrinkwrap",label:"shrinkwrap()",documentationLink:"https://www.remotion.dev/docs/effects/shrinkwrap",calculateKey:r=>{const e=u(r);return`shrinkwrap-${e.amount}-${e.displacement}-${e.highlightIntensity}-${e.wrinkleDensity}-${e.edgeTension}-${e.phase}-${e.seed}`},implementations:{webgpu:w.Internals.createEffectImplementation({setup:r=>(0,x.DS)(r,"shrinkwrap"),apply:({source:r,width:e,height:h,params:f,state:a,gpuDevice:T})=>{if(!T)throw new Error("A WebGPU device is required for the shrinkwrap effect");const p=u(f),i=new Float32Array([e,h,p.amount,p.displacement,p.highlightIntensity,p.wrinkleDensity,p.edgeTension,p.phase,p.seed,0,0,0]);(0,x.UI)({state:a,source:r,width:e,height:h,device:T,shader:P,uniformData:i})},cleanup:x.Gl}),webgl2:w.Internals.createEffectImplementation({setup:r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw v("shrinkwrap effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const h=D(e,e.VERTEX_SHADER,R),f=D(e,e.FRAGMENT_SHADER,c),a=A(e,h,f);e.deleteShader(h),e.deleteShader(f);const T=e.createVertexArray();if(!T)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(T);const p=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),i=e.createBuffer();if(!i)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,p,e.STATIC_DRAW);const O=e.getAttribLocation(a,"aPos"),I=e.getAttribLocation(a,"aUv");e.enableVertexAttribArray(O),e.vertexAttribPointer(O,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(I),e.vertexAttribPointer(I,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const L=e.createTexture();if(!L)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,L),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),{gl:e,program:a,vao:T,vbo:i,texture:L,uSource:e.getUniformLocation(a,"uSource"),uResolution:e.getUniformLocation(a,"uResolution"),uAmount:e.getUniformLocation(a,"uAmount"),uDisplacement:e.getUniformLocation(a,"uDisplacement"),uHighlightIntensity:e.getUniformLocation(a,"uHighlightIntensity"),uWrinkleDensity:e.getUniformLocation(a,"uWrinkleDensity"),uEdgeTension:e.getUniformLocation(a,"uEdgeTension"),uPhase:e.getUniformLocation(a,"uPhase"),uSeed:e.getUniformLocation(a,"uSeed")}},apply:({source:r,width:e,height:h,params:f,state:a,flipSourceY:T})=>{const p=u(f),{gl:i,program:O,vao:I,texture:L}=a;i.viewport(0,0,e,h),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.useProgram(O),i.bindVertexArray(I),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,L),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,r),a.uSource&&i.uniform1i(a.uSource,0),a.uResolution&&i.uniform2f(a.uResolution,e,h),a.uAmount&&i.uniform1f(a.uAmount,p.amount),a.uDisplacement&&i.uniform1f(a.uDisplacement,p.displacement),a.uHighlightIntensity&&i.uniform1f(a.uHighlightIntensity,p.highlightIntensity),a.uWrinkleDensity&&i.uniform1f(a.uWrinkleDensity,p.wrinkleDensity),a.uEdgeTension&&i.uniform1f(a.uEdgeTension,p.edgeTension),a.uPhase&&i.uniform1f(a.uPhase,p.phase),a.uSeed&&i.uniform1f(a.uSeed,p.seed),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),i.bindTexture(i.TEXTURE_2D,null),i.useProgram(null)},cleanup:({gl:r,program:e,vao:h,vbo:f,texture:a})=>{r.deleteBuffer(f),r.deleteProgram(e),r.deleteVertexArray(h),r.deleteTexture(a)}})},schema:t,validateParams:b})}}]);
