"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5889],{4075(X,w,g){g.d(w,{b3:()=>E,c1:()=>u,db:()=>b,fX:()=>A,gu:()=>R});var b=(d,x)=>{if(d===null||typeof d!="object")throw new TypeError(`${x} effect requires a parameters object, but got ${JSON.stringify(d)}`)},u=(d,x)=>{if(typeof d!="number"||!Number.isFinite(d))throw new TypeError(`"${x}" must be a finite number, but got ${JSON.stringify(d)}`)},E=(d,x)=>{if(typeof d!="string"||d.length===0)throw new TypeError(`"${x}" must be a non-empty string, but got ${JSON.stringify(d)}`)},R=(d,x)=>{d!==void 0&&E(d,x)},A=(d,x)=>{if(d!==void 0&&typeof d!="boolean")throw new TypeError(`"${x}" must be a boolean, but got ${JSON.stringify(d)}`)}},9728(X,w,g){g.d(w,{DS:()=>A,Gl:()=>d,JR:()=>E,UI:()=>x,fH:()=>R});var b=new WeakMap,u=new WeakSet,E=({device:s,key:c,create:l})=>{if(u.has(s))throw new Error("Cannot create WebGPU resources with a lost device");let v=b.get(s);if(!v){v=new Map,b.set(s,v);const _=v;s.lost.then(()=>{u.add(s),_.clear(),b.delete(s)})}if(v.has(c))return v.get(c);const S=l();return v.set(c,S),S},R=`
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
`,A=(s,c)=>{const l=s.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${c} effect`);return{context:l,label:c,resources:null}},d=s=>{s.resources?.source?.texture.destroy(),s.resources?.uniforms.destroy(),s.resources?.auxiliary?.texture.destroy(),s.resources=null,s.context.unconfigure()},x=({state:s,source:c,device:l,shader:v,uniformData:S},_=null)=>{const y=_?.sourceFilter??"linear",a=_?.auxiliaryTexture??null,m="displayWidth"in c?c.displayWidth:"videoWidth"in c?c.videoWidth:"naturalWidth"in c?c.naturalWidth:typeof c.width=="number"?c.width:c.width.baseVal.value,U="displayHeight"in c?c.displayHeight:"videoHeight"in c?c.videoHeight:"naturalHeight"in c?c.naturalHeight:typeof c.height=="number"?c.height:c.height.baseVal.value,L=Math.max(16,Math.ceil(S.byteLength/16)*16);if(s.resources&&(s.resources.device!==l||s.resources.shader!==v||s.resources.uniformBufferSize!==L||s.resources.sourceFilter!==y||(s.resources.auxiliary?.width??null)!==(a?.width??null)||(s.resources.auxiliary?.height??null)!==(a?.height??null)||(s.resources.auxiliary?.format??null)!==(a?.format??null))&&d(s),!s.resources){const T=navigator.gpu.getPreferredCanvasFormat();s.context.configure({device:l,format:T,alphaMode:"premultiplied"});const P=E({device:l,key:JSON.stringify(["single-pass",v,T,y,a?.format??null]),create:()=>{const F=l.createShaderModule({code:v,label:s.label}),z=l.createBindGroupLayout({entries:[...a?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:a.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),D=l.createRenderPipeline({label:s.label,layout:l.createPipelineLayout({bindGroupLayouts:[z]}),vertex:{module:F,entryPoint:"vertex"},fragment:{module:F,entryPoint:"fragment",targets:[{format:T}]},primitive:{topology:"triangle-list"}}),N=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:D,sampler:N,bindGroupLayout:z}}}),B=l.createBuffer({size:L,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),V=a?{texture:l.createTexture({size:[a.width,a.height],format:a.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:a.width,height:a.height,format:a.format,uploadedData:null}:null;s.resources={device:l,shader:v,uniformBufferSize:L,sourceFilter:y,auxiliary:V,pipeline:P.pipeline,uniforms:B,sampler:P.sampler,bindGroupLayout:P.bindGroupLayout,source:null}}const{resources:p}=s;if(p.source&&(p.source.width!==m||p.source.height!==U)&&(p.source.texture.destroy(),p.source=null),!p.source){const T=l.createTexture({size:[m,U],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),P=l.createBindGroup({layout:p.bindGroupLayout,entries:[...p.auxiliary?[{binding:3,resource:p.auxiliary.texture.createView()}]:[],{binding:0,resource:T.createView()},{binding:1,resource:p.sampler},{binding:2,resource:{buffer:p.uniforms}}]});p.source={texture:T,bindGroup:P,width:m,height:U}}a&&p.auxiliary&&p.auxiliary.uploadedData!==a.data&&(l.queue.writeTexture({texture:p.auxiliary.texture},a.data,{bytesPerRow:a.width*4*a.data.BYTES_PER_ELEMENT},[a.width,a.height]),p.auxiliary.uploadedData=a.data),l.queue.copyExternalImageToTexture({source:c},{texture:p.source.texture,premultipliedAlpha:!0},[m,U]),l.queue.writeBuffer(p.uniforms,0,S);const G=l.createCommandEncoder(),C=G.beginRenderPass({colorAttachments:[{view:s.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});C.setPipeline(p.pipeline),C.setBindGroup(0,p.source.bindGroup),C.draw(3),C.end(),l.queue.submit([G.finish()])}},8197(X,w,g){g.d(w,{$j:()=>E,FC:()=>c,HQ:()=>A,J:()=>x,Oj:()=>_,PQ:()=>u,XP:()=>v,Xb:()=>s,cz:()=>S,n7:()=>R,y0:()=>d,yk:()=>l,zp:()=>y});var b=g(4075),u=1,E=0,R=0,A={type:"number",min:0,max:1,step:.01,default:u,description:"Amount",hiddenFromList:!1},d={type:"number",min:0,step:.01,default:u,description:"Amount",hiddenFromList:!1},x={type:"number",min:-1,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},s={type:"rotation-degrees",step:1,default:R,description:"Degrees"},c=(a,m)=>{a!==void 0&&(0,b.c1)(a,m)},l=(a,m)=>{if(a<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(a)}`)},v=(a,m)=>{if(a<0)throw new TypeError(`"${m}" must be >= 0, but got ${JSON.stringify(a)}`)},S=(a,m)=>{if(a<-1)throw new TypeError(`"${m}" must be >= -1, but got ${JSON.stringify(a)}`);if(a>1)throw new TypeError(`"${m}" must be <= 1, but got ${JSON.stringify(a)}`)},_=a=>Math.max(0,Math.min(255,a)),y=(a,m)=>{a.clearRect(0,0,1,1),a.fillStyle=m,a.fillRect(0,0,1,1);const{data:U}=a.getImageData(0,0,1,1);return[U[0],U[1],U[2],U[3]]}},5889(X,w,g){g.r(w),g.d(w,{paper:()=>ne});var b=g(9728),u=g(8197),E=g(4075),R=g(3947),A=`
diagnostic(off, derivative_uniformity);
${b.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params { size: vec2f, aspectRatio: f32, amount: f32, colorFront: vec4f, colorBack: vec4f, contrast: f32, roughness: f32, fiber: f32, fiberSize: f32, crumples: f32, crumpleSize: f32, folds: f32, foldCount: f32, drops: f32, fade: f32, seed: f32, scale: f32, offsetY: f32, }
@group(0) @binding(3) var noiseTexture: texture_2d<f32>;
const TWO_PI=6.28318530718;
const PI=3.14159265358979323846;
fn getUvFrame(uv: vec2f) -> f32 {

	var aax: f32 = 2.0 * fwidth(uv.x);
	var aay: f32 = 2.0 * fwidth(uv.y);

	var left: f32 = smoothstep(0.0, aax, uv.x);
	var right: f32 = 1.0 - smoothstep(1.0 - aax, 1.0, uv.x);
	var bottom: f32 = smoothstep(0.0, aay, uv.y);
	var top: f32 = 1.0 - smoothstep(1.0 - aay, 1.0, uv.y);

	return left * right * bottom * top;
}

fn rotate(uv: vec2f, th: f32) -> vec2f {

	return mat2x2f(vec2f(cos(th), sin(th)),vec2f(-sin(th), cos(th))) * uv;
}

fn seedOffset(salt: f32) -> vec2f {

	var seeded: f32 = params.seed + salt;
	return fract(
		sin(
			vec2f(
				seeded * 12.9898 + 78.233,
				seeded * 39.3468 + 11.135
			)
		) * 43758.5453
	);
}

fn randomR(p: vec2f) -> f32 {

	var uv: vec2f = floor(p) / 100.0 + vec2f(0.5);
	return textureLoad(noiseTexture,vec2i(floor(fract(uv)*vec2f(textureDimensions(noiseTexture)))),0).r;
}

fn valueNoise(st: vec2f) -> f32 {

	var i: vec2f = floor(st);
	var f: vec2f = fract(st);
	var a: f32 = randomR(i);
	var b: f32 = randomR(i + vec2f(1.0, 0.0));
	var c: f32 = randomR(i + vec2f(0.0, 1.0));
	var d: f32 = randomR(i + vec2f(1.0, 1.0));
	var u: vec2f = f * f * (vec2f(3.0) - 2.0 * f);
	var x1: f32 = mix(a, b, u.x);
	var x2: f32 = mix(c, d, u.x);
	return mix(x1, x2, u.y);
}

fn fbm(nInput: vec2f) -> f32 {
var n=nInput;
	var total: f32 = 0.0;
	var amplitude: f32 = 0.4;
	for (var i: i32 = 0; i < 3; i++) {
		total += valueNoise(n) * amplitude;
		n *= 1.99;
		amplitude *= 0.65;
	}
	return total;
}

fn randomG(p: vec2f) -> f32 {

	var uv: vec2f = floor(p) / 50.0 + vec2f(0.5);
	return textureLoad(noiseTexture,vec2i(floor(fract(uv)*vec2f(textureDimensions(noiseTexture)))),0).g;
}

fn roughnessNoise(pInput: vec2f) -> f32 {
var p=pInput;
	p *= 0.1;
	var o: f32 = 0.0;
	for (var i: f32 = 1.0; i < 4.0; i += 1.0) {
		var w: vec4f = vec4f(floor(p), ceil(p));
		var f: vec2f = fract(p);
		o += mix(
			mix(randomG(w.xy), randomG(w.xw), f.y),
			mix(randomG(w.zy), randomG(w.zw), f.y),
			f.x
		);
		o += 0.2 / exp(2.0 * abs(sin(0.2 * p.x + 0.5 * p.y)));
 p *= 2.1;
	}
	return o / 3.0;
}

fn fiberRandom(p: vec2f) -> f32 {

	var uv: vec2f = floor(p) / 100.0;
	return textureLoad(noiseTexture,vec2i(floor(fract(uv)*vec2f(textureDimensions(noiseTexture)))),0).b;
}

fn fiberValueNoise(st: vec2f) -> f32 {

	var i: vec2f = floor(st);
	var f: vec2f = fract(st);
	var a: f32 = fiberRandom(i);
	var b: f32 = fiberRandom(i + vec2f(1.0, 0.0));
	var c: f32 = fiberRandom(i + vec2f(0.0, 1.0));
	var d: f32 = fiberRandom(i + vec2f(1.0, 1.0));
	var u: vec2f = f * f * (vec2f(3.0) - 2.0 * f);
	var x1: f32 = mix(a, b, u.x);
	var x2: f32 = mix(c, d, u.x);
	return mix(x1, x2, u.y);
}

fn fiberNoiseFbm(nInput: vec2f, seedOffset: vec2f) -> f32 {
var n=nInput;
	var total: f32 = 0.0;
	var amplitude: f32 = 1.0;
	for (var i: i32 = 0; i < 4; i++) {
		n = rotate(n, 0.7);
		total += fiberValueNoise(n + seedOffset) * amplitude;
		n *= 2.0;
		amplitude *= 0.6;
	}
	return total;
}

fn fiberNoise(uv: vec2f, seedOffset: vec2f) -> f32 {

	var epsilon: f32 = 0.001;
	var n1: f32 = fiberNoiseFbm(uv + vec2f(epsilon, 0.0), seedOffset);
	var n2: f32 = fiberNoiseFbm(uv - vec2f(epsilon, 0.0), seedOffset);
	var n3: f32 = fiberNoiseFbm(uv + vec2f(0.0, epsilon), seedOffset);
	var n4: f32 = fiberNoiseFbm(uv - vec2f(0.0, epsilon), seedOffset);
	return length(vec2f(n1 - n2, n3 - n4)) / (2.0 * epsilon);
}

fn randomGB(p: vec2f) -> vec2f {

	var uv: vec2f = floor(p) / 50.0 + vec2f(0.5);
	return textureLoad(noiseTexture,vec2i(floor(fract(uv)*vec2f(textureDimensions(noiseTexture)))),0).gb;
}

fn crumpledNoise(t: vec2f, pw: f32) -> f32 {

	var p: vec2f = floor(t);
	var wsum: f32 = 0.0;
	var cl: f32 = 0.0;
	for (var y: i32 = -1; y < 2; y += 1) {
		for (var x: i32 = -1; x < 2; x += 1) {
			var b: vec2f = vec2f(f32(x), f32(y));
			var q: vec2f = b + p;
			var q2: vec2f = q - floor(q / 8.0) * 8.0;
			var c: vec2f = q + randomGB(q2);
			var r: vec2f = c - t;
			var w: f32 =
				pow(smoothstep(0.0, 1.0, 1.0 - abs(r.x)), pw) *
				pow(smoothstep(0.0, 1.0, 1.0 - abs(r.y)), pw);
			cl += (0.5 + 0.5 * sin((q2.x + q2.y * 5.0) * 8.0)) * w;
			wsum += w;
		}
	}
	return pow(select(0.0, cl / select(1.0, wsum, wsum != 0.0), wsum != 0.0), 0.5) * 2.0;
}

fn crumplesShape(uv: vec2f) -> f32 {

	return crumpledNoise(uv * 0.25, 16.0) * crumpledNoise(uv * 0.5, 2.0);
}

fn folds(uv: vec2f) -> vec2f {

	var pp: vec3f = vec3f(0.0);
	var l: f32 = 9.0;
	for (var i: f32 = 0.0; i < 15.0; i += 1.0) {
		if (i >= params.foldCount) {
			break;
		}
		var rand: vec2f = randomGB(vec2f(i, i * params.seed));
		var an: f32 = rand.x * TWO_PI;
		var p: vec2f = vec2f(cos(an), sin(an)) * rand.y;
		var dist: f32 = distance(uv, p);
		l = min(l, dist);

		if (l == dist) {
			pp = vec3f(uv-p,pp.z);
			pp.z = dist;
		}
	}
	return mix(pp.xy, vec2f(0.0), pow(pp.z, 0.25));
}

fn drops(uv: vec2f) -> f32 {

	var iDropsUV: vec2f = floor(uv);
	var fDropsUV: vec2f = fract(uv);
	var dropsMinDist: f32 = 1.0;
	for (var j: i32 = -1; j <= 1; j++) {
		for (var i: i32 = -1; i <= 1; i++) {
			var neighbor: vec2f = vec2f(f32(i), f32(j));
			var offset: vec2f = randomGB(iDropsUV + neighbor);
			offset = vec2f(0.5) + 0.5 * sin(vec2f(10.0 * params.seed) + TWO_PI * offset);
			var pos: vec2f = neighbor + offset - fDropsUV;
			var dist: f32 = length(pos);
			dropsMinDist = min(dropsMinDist, dropsMinDist * dist);
		}
	}
	return 1.0 - smoothstep(0.05, 0.09, pow(dropsMinDist, 0.5));
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let pixel=vec2f(input.position.x,params.size.y+params.offsetY-input.position.y);
 let vUv=pixel/params.size;
	var color: vec4f = textureSampleLevel(source,sourceSampler,vec2f(vUv.x,1.0-vUv.y),0);
	var sourceAlpha: f32 = color.a;

	if (sourceAlpha <= 0.001 || params.amount <= 0.0) {
		return color;
	}

	var sourceRgb: vec3f = color.rgb / sourceAlpha;
	var imageUV: vec2f = vUv;
	var patternUV: vec2f = vUv - vec2f(0.5);
	patternUV /= max(params.scale, 0.001);
	patternUV = 5.0 * (patternUV * vec2f(params.aspectRatio, 1.0));

	var roughnessUv: vec2f =
		1.5 * (pixel - 0.5 * params.size) +
		128.0 * seedOffset(1.0);
	var roughness: f32 =
		roughnessNoise(roughnessUv + vec2f(1.0, 0.0)) -
		roughnessNoise(roughnessUv - vec2f(1.0, 0.0));

	var crumplesUV: vec2f =
		fract(patternUV * 0.02 / max(params.crumpleSize, 0.001) - vec2f(params.seed)) * 32.0;
	var crumples: f32 =
		params.crumples *
		(crumplesShape(crumplesUV + vec2f(0.05, 0.0)) -
			crumplesShape(crumplesUV));

	var fiberUV: vec2f = 2.0 / max(params.fiberSize, 0.001) * patternUV;
	var fiber: f32 = fiberNoise(fiberUV, 64.0 * seedOffset(2.0));
	fiber = 0.5 * params.fiber * (fiber - 1.0);

	var normal: vec2f = vec2f(0.0);
	var normalImage: vec2f = vec2f(0.0);

	var foldsUV: vec2f = patternUV * 0.12;
	foldsUV = rotate(foldsUV, 4.0 * params.seed);
	var w: vec2f = folds(foldsUV);
	foldsUV = rotate(foldsUV + vec2f(0.007 * cos(params.seed)), 0.01 * sin(params.seed));
	var w2: vec2f = folds(foldsUV);

	var dropPattern: f32 = params.drops * drops(patternUV * 2.0);

	var fade: f32 = params.fade * fbm(0.17 * patternUV + vec2f(10.0 * params.seed));
	fade = clamp(8.0 * fade * fade * fade, 0.0, 1.0);

	w = mix(w, vec2f(0.0), fade);
	w2 = mix(w2, vec2f(0.0), fade);
	crumples = mix(crumples, 0.0, fade);
	dropPattern = mix(dropPattern, 0.0, fade);
	fiber *= mix(1.0, 0.5, fade);
	roughness *= mix(1.0, 0.5, fade);

	normal += params.folds * min(5.0 * params.contrast, 1.0) * 4.0 * max(vec2f(0.0), w + w2);
	normalImage += params.folds * 2.0 * w;
	normal += vec2f(crumples);
	normalImage += vec2f(1.5 * crumples);
	normal += vec2f(3.0 * dropPattern);
	normalImage += vec2f(0.2 * dropPattern);
	normal += vec2f(params.roughness * 1.5 * roughness);
	normal += vec2f(fiber);
	normalImage += vec2f(params.roughness * 0.75 * roughness);
	normalImage += vec2f(0.2 * fiber);

	var lightPos: vec3f = vec3f(1.0, 2.0, 1.0);
	var res: f32 = dot(
		normalize(vec3f(normal, 9.5 - 9.0 * pow(params.contrast, 0.1))),
		normalize(lightPos)
	);

	imageUV += 0.02 * normalImage;
	var frame: f32 = getUvFrame(imageUV);
	var displacedSource: vec4f = textureSampleLevel(source,sourceSampler,clamp(vec2f(imageUV.x,1.0-imageUV.y),vec2f(0),vec2f(1)),0);
	var displacedRgb: vec3f = select(sourceRgb,displacedSource.rgb / max(displacedSource.a,0.001),displacedSource.a > 0.001);
	displacedRgb += vec3f(0.6 * pow(params.contrast, 0.4) * (res - 0.7));

	var frontRgb: vec3f = mix(vec3f(1.0), params.colorFront.rgb, params.colorFront.a);
	var backRgb: vec3f = mix(vec3f(1.0), params.colorBack.rgb, params.colorBack.a);
	var paperTone: vec3f = mix(backRgb, frontRgb, clamp(res, 0.0, 1.0));
	var texturedRgb: vec3f = displacedRgb * (0.72 + 0.42 * res);
	texturedRgb = mix(texturedRgb, texturedRgb * paperTone, 0.65);
	texturedRgb -= vec3f(0.007 * dropPattern);
	texturedRgb = mix(sourceRgb, texturedRgb, frame);

	var finalRgb: vec3f = mix(sourceRgb, clamp(texturedRgb, vec3f(0.0), vec3f(1.0)), params.amount);
	return vec4f(finalRgb * sourceAlpha, sourceAlpha);
}

`,d=`
${b.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: vec4f;
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
  return textureLoad(source,vec2i(input.position.xy)+vec2i(0,1),0);
}
`,{createEffect:x,createWebGL2ContextError:s}=R.Internals,c=1,l="#9fadbc",v="#ffffff",S=.3,_=.4,y=.3,a=.2,m=.3,U=.35,L=.65,p=5,G=.2,C=0,T=6,P=.6,B=15,V=1e3,F=256,z={amount:{type:"number",min:0,max:1,step:.01,default:c,description:"Amount",hiddenFromList:!1},colorFront:{type:"color",default:l,description:"Front color"},colorBack:{type:"color",default:v,description:"Back color"},contrast:{type:"number",min:0,max:1,step:.01,default:S,description:"Contrast",hiddenFromList:!1},roughness:{type:"number",min:0,max:1,step:.01,default:_,description:"Roughness",hiddenFromList:!1},fiber:{type:"number",min:0,max:1,step:.01,default:y,description:"Fiber",hiddenFromList:!1},fiberSize:{type:"number",min:.01,max:1,step:.01,default:a,description:"Fiber size",hiddenFromList:!1},crumples:{type:"number",min:0,max:1,step:.01,default:m,description:"Crumples",hiddenFromList:!1},crumpleSize:{type:"number",min:.01,max:1,step:.01,default:U,description:"Crumple size",hiddenFromList:!1},folds:{type:"number",min:0,max:1,step:.01,default:L,description:"Folds",hiddenFromList:!1},foldCount:{type:"number",min:0,max:B,step:1,default:p,description:"Fold count",hiddenFromList:!1},drops:{type:"number",min:0,max:1,step:.01,default:G,description:"Drops",hiddenFromList:!1},fade:{type:"number",min:0,max:1,step:.01,default:C,description:"Fade",hiddenFromList:!1},seed:{type:"number",min:0,max:V,step:.01,default:T,description:"Seed",hiddenFromList:!1},scale:{type:"number",min:.01,max:4,step:.01,default:P,description:"Scale",hiddenFromList:!1}},D=e=>({amount:e.amount??c,colorFront:e.colorFront??l,colorBack:e.colorBack??v,contrast:e.contrast??S,roughness:e.roughness??_,fiber:e.fiber??y,fiberSize:e.fiberSize??a,crumples:e.crumples??m,crumpleSize:e.crumpleSize??U,folds:e.folds??L,foldCount:e.foldCount??p,drops:e.drops??G,fade:e.fade??C,seed:e.seed??T,scale:e.scale??P}),N=(e,r,n)=>{if(e>r)throw new TypeError(`"${n}" must be <= ${r}, but got ${JSON.stringify(e)}`)},Y=(e,r)=>{if(e<=0)throw new TypeError(`"${r}" must be greater than 0, but got ${JSON.stringify(e)}`);N(e,1,r)},Z=e=>{(0,E.db)(e,"Paper"),(0,u.FC)(e.amount,"amount"),(0,E.gu)(e.colorFront,"colorFront"),(0,E.gu)(e.colorBack,"colorBack"),(0,u.FC)(e.contrast,"contrast"),(0,u.FC)(e.roughness,"roughness"),(0,u.FC)(e.fiber,"fiber"),(0,u.FC)(e.fiberSize,"fiberSize"),(0,u.FC)(e.crumples,"crumples"),(0,u.FC)(e.crumpleSize,"crumpleSize"),(0,u.FC)(e.folds,"folds"),(0,u.FC)(e.foldCount,"foldCount"),(0,u.FC)(e.drops,"drops"),(0,u.FC)(e.fade,"fade"),(0,u.FC)(e.seed,"seed"),(0,u.FC)(e.scale,"scale");const r=D(e);if((0,u.yk)(r.amount,"amount"),(0,u.yk)(r.contrast,"contrast"),(0,u.yk)(r.roughness,"roughness"),(0,u.yk)(r.fiber,"fiber"),Y(r.fiberSize,"fiberSize"),(0,u.yk)(r.crumples,"crumples"),Y(r.crumpleSize,"crumpleSize"),(0,u.yk)(r.folds,"folds"),(0,u.XP)(r.foldCount,"foldCount"),N(r.foldCount,B,"foldCount"),(0,u.yk)(r.drops,"drops"),(0,u.yk)(r.fade,"fade"),(0,u.XP)(r.seed,"seed"),N(r.seed,V,"seed"),r.scale<=0)throw new TypeError(`"scale" must be greater than 0, but got ${JSON.stringify(r.scale)}`);N(r.scale,4,"scale")},Q=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,ee=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uImageAspectRatio;

uniform vec4 uColorFront;
uniform vec4 uColorBack;
uniform float uAmount;
uniform float uContrast;
uniform float uRoughness;
uniform float uFiber;
uniform float uFiberSize;
uniform float uCrumples;
uniform float uCrumpleSize;
uniform float uFolds;
uniform float uFoldCount;
uniform float uDrops;
uniform float uFade;
uniform float uSeed;
uniform float uScale;
uniform sampler2D uNoiseTexture;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

float getUvFrame(vec2 uv) {
	float aax = 2.0 * fwidth(uv.x);
	float aay = 2.0 * fwidth(uv.y);

	float left = smoothstep(0.0, aax, uv.x);
	float right = 1.0 - smoothstep(1.0 - aax, 1.0, uv.x);
	float bottom = smoothstep(0.0, aay, uv.y);
	float top = 1.0 - smoothstep(1.0 - aay, 1.0, uv.y);

	return left * right * bottom * top;
}

vec2 rotate(vec2 uv, float th) {
	return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}

vec2 seedOffset(float salt) {
	float seeded = uSeed + salt;
	return fract(
		sin(
			vec2(
				seeded * 12.9898 + 78.233,
				seeded * 39.3468 + 11.135
			)
		) * 43758.5453
	);
}

float randomR(vec2 p) {
	vec2 uv = floor(p) / 100.0 + 0.5;
	return texture(uNoiseTexture, fract(uv)).r;
}

float valueNoise(vec2 st) {
	vec2 i = floor(st);
	vec2 f = fract(st);
	float a = randomR(i);
	float b = randomR(i + vec2(1.0, 0.0));
	float c = randomR(i + vec2(0.0, 1.0));
	float d = randomR(i + vec2(1.0, 1.0));
	vec2 u = f * f * (3.0 - 2.0 * f);
	float x1 = mix(a, b, u.x);
	float x2 = mix(c, d, u.x);
	return mix(x1, x2, u.y);
}

float fbm(vec2 n) {
	float total = 0.0;
	float amplitude = 0.4;
	for (int i = 0; i < 3; i++) {
		total += valueNoise(n) * amplitude;
		n *= 1.99;
		amplitude *= 0.65;
	}
	return total;
}

float randomG(vec2 p) {
	vec2 uv = floor(p) / 50.0 + 0.5;
	return texture(uNoiseTexture, fract(uv)).g;
}

float roughnessNoise(vec2 p) {
	p *= 0.1;
	float o = 0.0;
	for (float i = 0.0; ++i < 4.0; p *= 2.1) {
		vec4 w = vec4(floor(p), ceil(p));
		vec2 f = fract(p);
		o += mix(
			mix(randomG(w.xy), randomG(w.xw), f.y),
			mix(randomG(w.zy), randomG(w.zw), f.y),
			f.x
		);
		o += 0.2 / exp(2.0 * abs(sin(0.2 * p.x + 0.5 * p.y)));
	}
	return o / 3.0;
}

float fiberRandom(vec2 p) {
	vec2 uv = floor(p) / 100.0;
	return texture(uNoiseTexture, fract(uv)).b;
}

float fiberValueNoise(vec2 st) {
	vec2 i = floor(st);
	vec2 f = fract(st);
	float a = fiberRandom(i);
	float b = fiberRandom(i + vec2(1.0, 0.0));
	float c = fiberRandom(i + vec2(0.0, 1.0));
	float d = fiberRandom(i + vec2(1.0, 1.0));
	vec2 u = f * f * (3.0 - 2.0 * f);
	float x1 = mix(a, b, u.x);
	float x2 = mix(c, d, u.x);
	return mix(x1, x2, u.y);
}

float fiberNoiseFbm(in vec2 n, vec2 seedOffset) {
	float total = 0.0;
	float amplitude = 1.0;
	for (int i = 0; i < 4; i++) {
		n = rotate(n, 0.7);
		total += fiberValueNoise(n + seedOffset) * amplitude;
		n *= 2.0;
		amplitude *= 0.6;
	}
	return total;
}

float fiberNoise(vec2 uv, vec2 seedOffset) {
	float epsilon = 0.001;
	float n1 = fiberNoiseFbm(uv + vec2(epsilon, 0.0), seedOffset);
	float n2 = fiberNoiseFbm(uv - vec2(epsilon, 0.0), seedOffset);
	float n3 = fiberNoiseFbm(uv + vec2(0.0, epsilon), seedOffset);
	float n4 = fiberNoiseFbm(uv - vec2(0.0, epsilon), seedOffset);
	return length(vec2(n1 - n2, n3 - n4)) / (2.0 * epsilon);
}

vec2 randomGB(vec2 p) {
	vec2 uv = floor(p) / 50.0 + 0.5;
	return texture(uNoiseTexture, fract(uv)).gb;
}

float crumpledNoise(vec2 t, float pw) {
	vec2 p = floor(t);
	float wsum = 0.0;
	float cl = 0.0;
	for (int y = -1; y < 2; y += 1) {
		for (int x = -1; x < 2; x += 1) {
			vec2 b = vec2(float(x), float(y));
			vec2 q = b + p;
			vec2 q2 = q - floor(q / 8.0) * 8.0;
			vec2 c = q + randomGB(q2);
			vec2 r = c - t;
			float w =
				pow(smoothstep(0.0, 1.0, 1.0 - abs(r.x)), pw) *
				pow(smoothstep(0.0, 1.0, 1.0 - abs(r.y)), pw);
			cl += (0.5 + 0.5 * sin((q2.x + q2.y * 5.0) * 8.0)) * w;
			wsum += w;
		}
	}
	return pow(wsum != 0.0 ? cl / wsum : 0.0, 0.5) * 2.0;
}

float crumplesShape(vec2 uv) {
	return crumpledNoise(uv * 0.25, 16.0) * crumpledNoise(uv * 0.5, 2.0);
}

vec2 folds(vec2 uv) {
	vec3 pp = vec3(0.0);
	float l = 9.0;
	for (float i = 0.0; i < 15.0; i++) {
		if (i >= uFoldCount) {
			break;
		}
		vec2 rand = randomGB(vec2(i, i * uSeed));
		float an = rand.x * TWO_PI;
		vec2 p = vec2(cos(an), sin(an)) * rand.y;
		float dist = distance(uv, p);
		l = min(l, dist);

		if (l == dist) {
			pp.xy = uv - p.xy;
			pp.z = dist;
		}
	}
	return mix(pp.xy, vec2(0.0), pow(pp.z, 0.25));
}

float drops(vec2 uv) {
	vec2 iDropsUV = floor(uv);
	vec2 fDropsUV = fract(uv);
	float dropsMinDist = 1.0;
	for (int j = -1; j <= 1; j++) {
		for (int i = -1; i <= 1; i++) {
			vec2 neighbor = vec2(float(i), float(j));
			vec2 offset = randomGB(iDropsUV + neighbor);
			offset = 0.5 + 0.5 * sin(10.0 * uSeed + TWO_PI * offset);
			vec2 pos = neighbor + offset - fDropsUV;
			float dist = length(pos);
			dropsMinDist = min(dropsMinDist, dropsMinDist * dist);
		}
	}
	return 1.0 - smoothstep(0.05, 0.09, pow(dropsMinDist, 0.5));
}

void main() {
	vec2 paperUv = gl_FragCoord.xy / uResolution;
	vec4 source = texture(uSource, paperUv);
	float sourceAlpha = source.a;

	if (sourceAlpha <= 0.001 || uAmount <= 0.0) {
		fragColor = source;
		return;
	}

	vec3 sourceRgb = source.rgb / sourceAlpha;
	vec2 imageUV = paperUv;
	vec2 patternUV = paperUv - 0.5;
	patternUV /= max(uScale, 0.001);
	patternUV = 5.0 * (patternUV * vec2(uImageAspectRatio, 1.0));

	vec2 roughnessUv =
		1.5 * (gl_FragCoord.xy - 0.5 * uResolution) +
		128.0 * seedOffset(1.0);
	float roughness =
		roughnessNoise(roughnessUv + vec2(1.0, 0.0)) -
		roughnessNoise(roughnessUv - vec2(1.0, 0.0));

	vec2 crumplesUV =
		fract(patternUV * 0.02 / max(uCrumpleSize, 0.001) - uSeed) * 32.0;
	float crumples =
		uCrumples *
		(crumplesShape(crumplesUV + vec2(0.05, 0.0)) -
			crumplesShape(crumplesUV));

	vec2 fiberUV = 2.0 / max(uFiberSize, 0.001) * patternUV;
	float fiber = fiberNoise(fiberUV, 64.0 * seedOffset(2.0));
	fiber = 0.5 * uFiber * (fiber - 1.0);

	vec2 normal = vec2(0.0);
	vec2 normalImage = vec2(0.0);

	vec2 foldsUV = patternUV * 0.12;
	foldsUV = rotate(foldsUV, 4.0 * uSeed);
	vec2 w = folds(foldsUV);
	foldsUV = rotate(foldsUV + 0.007 * cos(uSeed), 0.01 * sin(uSeed));
	vec2 w2 = folds(foldsUV);

	float dropPattern = uDrops * drops(patternUV * 2.0);

	float fade = uFade * fbm(0.17 * patternUV + 10.0 * uSeed);
	fade = clamp(8.0 * fade * fade * fade, 0.0, 1.0);

	w = mix(w, vec2(0.0), fade);
	w2 = mix(w2, vec2(0.0), fade);
	crumples = mix(crumples, 0.0, fade);
	dropPattern = mix(dropPattern, 0.0, fade);
	fiber *= mix(1.0, 0.5, fade);
	roughness *= mix(1.0, 0.5, fade);

	normal.xy += uFolds * min(5.0 * uContrast, 1.0) * 4.0 * max(vec2(0.0), w + w2);
	normalImage.xy += uFolds * 2.0 * w;
	normal.xy += crumples;
	normalImage.xy += 1.5 * crumples;
	normal.xy += 3.0 * dropPattern;
	normalImage.xy += 0.2 * dropPattern;
	normal.xy += uRoughness * 1.5 * roughness;
	normal.xy += fiber;
	normalImage += uRoughness * 0.75 * roughness;
	normalImage += 0.2 * fiber;

	vec3 lightPos = vec3(1.0, 2.0, 1.0);
	float res = dot(
		normalize(vec3(normal, 9.5 - 9.0 * pow(uContrast, 0.1))),
		normalize(lightPos)
	);

	imageUV += 0.02 * normalImage;
	float frame = getUvFrame(imageUV);
	vec4 displacedSource = texture(uSource, clamp(imageUV, vec2(0.0), vec2(1.0)));
	vec3 displacedRgb = displacedSource.a > 0.001
		? displacedSource.rgb / displacedSource.a
		: sourceRgb;
	displacedRgb += 0.6 * pow(uContrast, 0.4) * (res - 0.7);

	vec3 frontRgb = mix(vec3(1.0), uColorFront.rgb, uColorFront.a);
	vec3 backRgb = mix(vec3(1.0), uColorBack.rgb, uColorBack.a);
	vec3 paperTone = mix(backRgb, frontRgb, clamp(res, 0.0, 1.0));
	vec3 texturedRgb = displacedRgb * (0.72 + 0.42 * res);
	texturedRgb = mix(texturedRgb, texturedRgb * paperTone, 0.65);
	texturedRgb -= 0.007 * dropPattern;
	texturedRgb = mix(sourceRgb, texturedRgb, frame);

	vec3 finalRgb = mix(sourceRgb, clamp(texturedRgb, 0.0, 1.0), uAmount);
	fragColor = vec4(finalRgb * sourceAlpha, sourceAlpha);
}
`,j=(e,r,n)=>{const f=e.createShader(r);if(!f)throw new Error("Failed to create WebGL shader");if(e.shaderSource(f,n),e.compileShader(f),!e.getShaderParameter(f,e.COMPILE_STATUS)){const o=e.getShaderInfoLog(f);throw e.deleteShader(f),new Error(`Paper shader compile failed: ${o??"(no log)"}`)}return f},re=(e,r,n)=>{const f=e.createProgram();if(!f)throw new Error("Failed to create WebGL program");if(e.attachShader(f,r),e.attachShader(f,n),e.linkProgram(f),!e.getProgramParameter(f,e.LINK_STATUS)){const o=e.getProgramInfoLog(f);throw e.deleteProgram(f),new Error(`Paper program link failed: ${o??"(no log)"}`)}return f},oe=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL texture");return e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),r},te=e=>{const r=Math.round(e*1e3),n=(2654435769^Math.imul(r,2246822507))>>>0;return n===0?2654435769:n},H=e=>{let r=e;return r^=r<<13,r^=r>>>17,r^=r<<5,r>>>0},K=e=>{const r=new Uint8Array(F*F*4);let n=te(e);for(let f=0;f<r.length;f+=4)n=H(n),r[f]=n&255,n=H(n),r[f+1]=n&255,n=H(n),r[f+2]=n&255,r[f+3]=255;return r},J=(e,r,n)=>{const f=K(n),o=e.getParameter(e.UNPACK_FLIP_Y_WEBGL),h=e.getParameter(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL);e.bindTexture(e.TEXTURE_2D,r),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);try{e.texImage2D(e.TEXTURE_2D,0,e.RGBA,F,F,0,e.RGBA,e.UNSIGNED_BYTE,f)}finally{e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h)}},ae=e=>{const r=e.createTexture();if(!r)throw new Error("Failed to create WebGL noise texture");return J(e,r,T),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT),e.bindTexture(e.TEXTURE_2D,null),r},ie=e=>{const r=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!r)throw s("paper effect");const n=j(r,r.VERTEX_SHADER,Q),f=j(r,r.FRAGMENT_SHADER,ee),o=re(r,n,f);r.deleteShader(n),r.deleteShader(f);const h=r.createVertexArray();if(!h)throw new Error("Failed to create WebGL vertex array");r.bindVertexArray(h);const i=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t=r.createBuffer();if(!t)throw new Error("Failed to create WebGL buffer");r.bindBuffer(r.ARRAY_BUFFER,t),r.bufferData(r.ARRAY_BUFFER,i,r.STATIC_DRAW);const I=r.getAttribLocation(o,"aPos"),k=r.getAttribLocation(o,"aUv");r.enableVertexAttribArray(I),r.vertexAttribPointer(I,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(k),r.vertexAttribPointer(k,2,r.FLOAT,!1,16,8),r.bindVertexArray(null);const q=oe(r),W=ae(r);r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const O=document.createElement("canvas");O.width=1,O.height=1;const $=O.getContext("2d",{willReadFrequently:!0});if(!$)throw new Error("Failed to acquire 2D context for color parsing");return{gl:r,program:o,vao:h,vbo:t,sourceTexture:q,noiseTexture:W,uSource:r.getUniformLocation(o,"uSource"),uResolution:r.getUniformLocation(o,"uResolution"),uImageAspectRatio:r.getUniformLocation(o,"uImageAspectRatio"),uColorFront:r.getUniformLocation(o,"uColorFront"),uColorBack:r.getUniformLocation(o,"uColorBack"),uAmount:r.getUniformLocation(o,"uAmount"),uContrast:r.getUniformLocation(o,"uContrast"),uRoughness:r.getUniformLocation(o,"uRoughness"),uFiber:r.getUniformLocation(o,"uFiber"),uFiberSize:r.getUniformLocation(o,"uFiberSize"),uCrumples:r.getUniformLocation(o,"uCrumples"),uCrumpleSize:r.getUniformLocation(o,"uCrumpleSize"),uFolds:r.getUniformLocation(o,"uFolds"),uFoldCount:r.getUniformLocation(o,"uFoldCount"),uDrops:r.getUniformLocation(o,"uDrops"),uFade:r.getUniformLocation(o,"uFade"),uSeed:r.getUniformLocation(o,"uSeed"),uScale:r.getUniformLocation(o,"uScale"),uNoiseTexture:r.getUniformLocation(o,"uNoiseTexture"),colorCtx:$,cachedColorFront:"",cachedColorFrontRgba:[159,173,188,255],cachedColorBack:"",cachedColorBackRgba:[255,255,255,255],cachedNoiseSeed:T}},M=e=>[e[0]/255,e[1]/255,e[2]/255,e[3]/255],ne=x({type:"dev.remotion.effects.paper",label:"paper()",documentationLink:"https://www.remotion.dev/docs/effects/paper",calculateKey:e=>{const r=D(e);return`paper-${r.amount}-${r.colorFront}-${r.colorBack}-${r.contrast}-${r.roughness}-${r.fiber}-${r.fiberSize}-${r.crumples}-${r.crumpleSize}-${r.folds}-${r.foldCount}-${r.drops}-${r.fade}-${r.seed}-${r.scale}`},implementations:{webgpu:R.Internals.createEffectImplementation({setup:e=>{const r=document.createElement("canvas");r.width=1,r.height=1;const n=r.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("Could not create paper color parsing context");const f=document.createElement("canvas");return{...(0,b.DS)(e,"paper"),colorCtx:n,noiseData:new Uint8Array(0),noiseSeed:null,paddedCanvas:f,paddedState:(0,b.DS)(f,"paper")}},apply:({source:e,width:r,height:n,params:f,state:o,gpuDevice:h})=>{if(!h)throw new Error("A WebGPU device is required for the paper effect");const i=D(f),t=n%2;t&&(o.paddedCanvas.width!==r||o.paddedCanvas.height!==n+1)&&(o.paddedCanvas.width=r,o.paddedCanvas.height=n+1);const I=new Float32Array([r,n,r/n,i.amount,...M((0,u.zp)(o.colorCtx,i.colorFront)),...M((0,u.zp)(o.colorCtx,i.colorBack)),i.contrast,i.roughness,i.fiber,i.fiberSize,i.crumples,i.crumpleSize,i.folds,i.foldCount,i.drops,i.fade,i.seed,i.scale,t,0,0,0]);o.noiseSeed!==i.seed&&(o.noiseData=K(i.seed),o.noiseSeed=i.seed),(0,b.UI)({state:t?o.paddedState:o,source:e,width:r,height:n,device:h,shader:A,uniformData:I},{sourceFilter:null,auxiliaryTexture:{data:o.noiseData,width:F,height:F,format:"rgba8unorm"}}),t&&(0,b.UI)({state:o,source:o.paddedCanvas,width:r,height:n,device:h,shader:d,uniformData:new Float32Array([r,n,0,0])})},cleanup:e=>{(0,b.Gl)(e.paddedState),(0,b.Gl)(e)}}),webgl2:R.Internals.createEffectImplementation({setup:e=>ie(e),apply:({source:e,width:r,height:n,params:f,state:o,flipSourceY:h})=>{const i=D(f),{gl:t,program:I,vao:k,sourceTexture:q,noiseTexture:W}=o;o.cachedColorFront!==i.colorFront&&(o.cachedColorFront=i.colorFront,o.cachedColorFrontRgba=(0,u.zp)(o.colorCtx,i.colorFront)),o.cachedColorBack!==i.colorBack&&(o.cachedColorBack=i.colorBack,o.cachedColorBackRgba=(0,u.zp)(o.colorCtx,i.colorBack));const[O,$,fe,ue]=M(o.cachedColorFrontRgba),[se,ce,le,de]=M(o.cachedColorBackRgba);t.viewport(0,0,r,n),t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(I),t.bindVertexArray(k),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,q),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,h),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,W),o.cachedNoiseSeed!==i.seed&&(J(t,W,i.seed),o.cachedNoiseSeed=i.seed),o.uSource&&t.uniform1i(o.uSource,0),o.uResolution&&t.uniform2f(o.uResolution,r,n),o.uImageAspectRatio&&t.uniform1f(o.uImageAspectRatio,r/n),o.uColorFront&&t.uniform4f(o.uColorFront,O,$,fe,ue),o.uColorBack&&t.uniform4f(o.uColorBack,se,ce,le,de),o.uAmount&&t.uniform1f(o.uAmount,i.amount),o.uContrast&&t.uniform1f(o.uContrast,i.contrast),o.uRoughness&&t.uniform1f(o.uRoughness,i.roughness),o.uFiber&&t.uniform1f(o.uFiber,i.fiber),o.uFiberSize&&t.uniform1f(o.uFiberSize,i.fiberSize),o.uCrumples&&t.uniform1f(o.uCrumples,i.crumples),o.uCrumpleSize&&t.uniform1f(o.uCrumpleSize,i.crumpleSize),o.uFolds&&t.uniform1f(o.uFolds,i.folds),o.uFoldCount&&t.uniform1f(o.uFoldCount,i.foldCount),o.uDrops&&t.uniform1f(o.uDrops,i.drops),o.uFade&&t.uniform1f(o.uFade,i.fade),o.uSeed&&t.uniform1f(o.uSeed,i.seed),o.uScale&&t.uniform1f(o.uScale,i.scale),o.uNoiseTexture&&t.uniform1i(o.uNoiseTexture,1),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(null)},cleanup:({gl:e,program:r,vao:n,vbo:f,sourceTexture:o,noiseTexture:h})=>{e.deleteTexture(o),e.deleteTexture(h),e.deleteBuffer(f),e.deleteProgram(r),e.deleteVertexArray(n)}})},schema:z,validateParams:Z})}}]);
