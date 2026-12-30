"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5639],{5639(I,W,T){T.d(W,{H9:()=>g,I_:()=>D,Kf:()=>N,Sl:()=>a,Tf:()=>z,Tv:()=>p,UX:()=>d,r8:()=>v,tY:()=>n,yB:()=>A,zC:()=>s});var S=T(9728),E=T(8197),y=T(4075),U=T(3947),D={time:0,sceneDepth:5e3,spread:0,compositeWithOriginal:!0,offset:[.5,.5],seed:0},d=(r,t,i)=>({time:{type:"number",min:0,max:10,step:.01,default:r.time,description:"Time",hiddenFromList:!1},size:{type:"number",min:0,max:50,step:.01,default:r.size,description:"Size",hiddenFromList:!1},sceneDepth:{type:"number",min:0,max:2e4,step:1,default:r.sceneDepth,description:"Scene depth",hiddenFromList:!1},speed:{type:"number",min:0,max:t,step:1,default:r.speed,description:"Speed",hiddenFromList:!1},wind:{type:"number",min:-i,max:i,step:1,default:r.wind,description:"Wind",hiddenFromList:!1},windVariation:{type:"number",min:0,max:1,step:.01,default:r.windVariation,description:"Wind variation",hiddenFromList:!1},spread:{type:"number",min:0,max:1e3,step:1,default:r.spread,description:"Spread",hiddenFromList:!1},opacity:{type:"number",min:0,max:1,step:.01,default:r.opacity,description:"Opacity",hiddenFromList:!1},color:{type:"color",default:r.color,description:"Color"},transferMode:{type:"enum",variants:{composite:{},lighten:{}},default:r.transferMode,description:"Transfer mode"},compositeWithOriginal:{type:"boolean",default:r.compositeWithOriginal,description:"Composite with original"},offset:{type:"uv-coordinate",step:.01,default:r.offset,description:"Offset"},seed:{type:"number",min:0,max:4294967295,step:1,integer:!0,default:r.seed,description:"Seed",hiddenFromList:!1}}),v=(r,t)=>({time:r.time??t.time,size:r.size??t.size,sceneDepth:r.sceneDepth??t.sceneDepth,speed:r.speed??t.speed,wind:r.wind??t.wind,windVariation:r.windVariation??t.windVariation,spread:r.spread??t.spread,color:r.color??t.color,opacity:r.opacity??t.opacity,transferMode:r.transferMode??t.transferMode,compositeWithOriginal:r.compositeWithOriginal??t.compositeWithOriginal,offset:r.offset??t.offset,seed:r.seed??t.seed}),a=(r,t,i,c)=>{if((0,E.FC)(r,t),r!==void 0&&(r<i||c!==null&&r>c))throw new TypeError(`"${t}" must be ${c===null?`at least ${i}`:`between ${i} and ${c}`}, but got ${r}`)},s=(r,t,i,c)=>{if((0,y.db)(r,t),a(r.time,"time",0,null),a(r.size,"size",0,50),a(r.sceneDepth,"sceneDepth",0,2e4),a(r.speed,"speed",0,i),a(r.wind,"wind",-c,c),a(r.windVariation,"windVariation",0,1),a(r.spread,"spread",0,1e3),a(r.opacity,"opacity",0,1),(0,y.gu)(r.color,"color"),(0,y.fX)(r.compositeWithOriginal,"compositeWithOriginal"),(0,E.FC)(r.seed,"seed"),r.seed!==void 0&&(!Number.isInteger(r.seed)||r.seed<0||r.seed>4294967295))throw new TypeError('"seed" must be an unsigned 32-bit integer');if(r.transferMode!==void 0&&r.transferMode!=="composite"&&r.transferMode!=="lighten")throw new TypeError('"transferMode" must be "composite" or "lighten"');if(r.offset!==void 0){if(!Array.isArray(r.offset)||r.offset.length!==2)throw new TypeError('"offset" must be a [number, number] tuple');(0,y.c1)(r.offset[0],"offset[0]"),(0,y.c1)(r.offset[1],"offset[1]")}},l=`#version 300 es
precision highp float;
precision highp int;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform int uSnow;
uniform float uTime;
uniform uint uSeed;
uniform vec2 uOffset;
uniform float uSize;
uniform float uSizeVariation;
uniform float uSceneDepth;
uniform float uSpeed;
uniform float uSpeedVariation;
uniform float uWind;
uniform float uWindVariation;
uniform float uSpread;
uniform float uWiggleAmount;
uniform float uWiggleAmountVariation;
uniform float uWiggleFrequency;
uniform float uWiggleFrequencyVariation;
uniform vec4 uColor;
uniform float uOpacity;
uniform int uRefract;

flat out vec2 vPosition;
flat out vec2 vLine;
flat out float vRadius;
flat out vec4 vColor;

float noise(uint i, uint key) {
	uint h = i * 0x8da6b343u ^ key * 0xd8163841u ^ uSeed * 0xcb1ab31fu;
	h ^= h >> 13;
	h *= 0x5bd1e995u;
	h ^= h >> 15;
	return float(h & 0x00ffffffu) / 16777216.0;
}

float signedNoise(uint i, uint key) {
	return noise(i, key) * 2.0 - 1.0;
}

float wrap(float value, float margin, float size) {
	return -margin + mod(value + margin, size + 2.0 * margin);
}

vec4 sourcePixel(ivec2 p) {
	ivec2 size = textureSize(uSource, 0);
	if (p.x < 0 || p.y < 0 || p.x >= size.x || p.y >= size.y) {
		return vec4(0.0);
	}
	return texelFetch(uSource, ivec2(p.x, size.y - 1 - p.y), 0);
}

// Bilinear sampling with transparent borders, at pixel centers of +0.5.
vec4 sourceAt(vec2 position) {
	vec2 p = position - 0.5;
	ivec2 base = ivec2(floor(p));
	vec2 f = fract(p);
	return mix(
		mix(sourcePixel(base), sourcePixel(base + ivec2(1, 0)), f.x),
		mix(sourcePixel(base + ivec2(0, 1)), sourcePixel(base + ivec2(1, 1)), f.x),
		f.y
	);
}

void main() {
	uint i = uint(gl_InstanceID);
	float depth = 1.0 / (1.0 + noise(i, 1u) * uSceneDepth / 2500.0);
	vec2 offset = (uOffset - 0.5) * uResolution;
	vec2 position;
	vec2 line = vec2(0.0);
	float radius;
	float alpha;
	if (uSnow == 1) {
		radius = max(uSize * 0.5 * depth * (1.0 + uSizeVariation * signedNoise(i, 2u)), 0.05);
		float speed = uSpeed * (uResolution.y / 600.0) * depth * (1.0 + uSpeedVariation * signedNoise(i, 3u));
		float wind = uWind * (uResolution.y / 1200.0) * depth * (1.0 + uWindVariation * signedNoise(i, 4u))
			+ uSpread * signedNoise(i, 8u) * depth;
		float amplitude = uWiggleAmount * 2.0 * depth * (1.0 + uWiggleAmountVariation * signedNoise(i, 5u));
		float frequency = uWiggleFrequency * (1.0 + uWiggleFrequencyVariation * signedNoise(i, 6u));
		float phase = noise(i, 9u) * 6.283185307179586;
		float margin = radius + abs(amplitude) + 2.0;
		position.y = wrap(noise(i, 10u) * (uResolution.y + 2.0 * margin) + speed * uTime + offset.y, margin, uResolution.y);
		position.x = wrap(noise(i, 11u) * (uResolution.x + 2.0 * margin) + wind * uTime + offset.x, margin, uResolution.x)
			+ amplitude * sin(frequency * uTime * 6.283185307179586 + phase);
		alpha = uOpacity * (0.4 + 0.6 * depth);
	} else {
		float speed = uSpeed / 4000.0 * uResolution.y * 2.2 * depth;
		float wind = uWind / 1000.0 * uResolution.y * (1.0 + uWindVariation * signedNoise(i, 2u)) * depth
			+ uSpread * signedNoise(i, 7u) * depth;
		float length = max(speed * 0.04 * max(uSize, 0.2), 1.0);
		float horizontalLength = wind * 0.04 * max(uSize, 0.2);
		float margin = length + abs(horizontalLength) + 4.0;
		position.y = wrap(noise(i, 3u) * (uResolution.y + 2.0 * margin) + speed * uTime + offset.y, margin, uResolution.y);
		position.x = wrap(noise(i, 4u) * (uResolution.x + 2.0 * margin) + wind * uTime + offset.x, margin, uResolution.x);
		line = vec2(-horizontalLength, -length);
		radius = max(uSize * 0.6 * depth, 0.25);
		alpha = uOpacity * (0.35 + 0.65 * depth);
	}

	vec3 color = uColor.rgb;
	if (uSnow == 0 && uRefract == 1) {
		vec4 sampleColor = sourceAt(position + vec2(2.0, 0.0));
		if (sampleColor.a > 0.0) {
			vec3 straight = sampleColor.a > 0.000001 ? sampleColor.rgb / sampleColor.a : vec3(0.0);
			color *= straight * 0.6 + 0.5;
		}
	}

	vPosition = position;
	vLine = line;
	vRadius = radius;
	vColor = vec4(color, alpha * uColor.a);
	float padding = max(radius, 0.5) + 1.0;
	vec2 minimum = min(position, position + line) - padding;
	vec2 maximum = max(position, position + line) + padding;
	vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
	vec2 pixel = mix(minimum, maximum, corner);
	gl_Position = vec4(pixel.x / uResolution.x * 2.0 - 1.0, 1.0 - pixel.y / uResolution.y * 2.0, 0.0, 1.0);
}
`,h=`#version 300 es
precision highp float;
precision highp int;

uniform vec2 uResolution;
uniform int uSnow;

flat in vec2 vPosition;
flat in vec2 vLine;
flat in float vRadius;
flat in vec4 vColor;
out vec4 fragColor;

void main() {
	if (vColor.a <= 0.00001) discard;
	vec2 delta = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) - vPosition;
	float radius = max(vRadius, 0.5);
	float fade = min(vRadius / 0.5, 1.0);
	float coverage;
	if (uSnow == 1) {
		float distanceSquared = dot(delta, delta) / (radius * radius);
		if (distanceSquared >= 1.0) discard;
		float q = 1.0 - distanceSquared;
		coverage = q * q;
	} else {
		float lengthSquared = dot(vLine, vLine);
		float along = lengthSquared > 0.0 ? clamp(dot(delta, vLine) / lengthSquared, 0.0, 1.0) : 0.0;
		coverage = clamp(radius - length(delta - vLine * along) + 0.5, 0.0, 1.0);
	}
	float alpha = coverage * vColor.a * fade;
	if (alpha <= 0.000001) discard;
	fragColor = vec4(vColor.rgb * alpha, alpha);
}
`,P=`#version 300 es
out vec2 vUv;

void main() {
	vUv = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
	gl_Position = vec4(vUv * 2.0 - 1.0, 0.0, 1.0);
}
`,F=`#version 300 es
precision highp float;

uniform sampler2D uSource;
uniform sampler2D uWeather;
uniform int uCompositeWithOriginal;
uniform int uLighten;

in vec2 vUv;
out vec4 fragColor;

void main() {
	vec4 weather = texture(uWeather, vUv);
	if (uCompositeWithOriginal == 0) {
		fragColor = weather;
		return;
	}
	vec4 source = texture(uSource, vUv);
	if (uLighten == 1) {
		fragColor = vec4(max(source.rgb, weather.rgb), source.a + weather.a - source.a * weather.a);
	} else {
		fragColor = weather + source * (1.0 - weather.a);
	}
}
`,A=(r,t)=>{const i=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!i)throw U.Internals.createWebGL2ContextError(`${t} effect`);const c=[],f=i.createProgram(),o=i.createProgram(),R=i.createVertexArray(),e=i.createTexture(),u=i.createTexture(),w=i.createFramebuffer();try{if(!f||!o||!R||!e||!u||!w)throw new Error(`Could not allocate ${t} WebGL resources`);for(const[x,M,L]of[[f,l,h],[o,P,F]]){for(const[V,C]of[[i.VERTEX_SHADER,M],[i.FRAGMENT_SHADER,L]]){const b=i.createShader(V);if(!b)throw new Error(`Could not create ${t} shader`);if(c.push(b),i.shaderSource(b,C),i.compileShader(b),!i.getShaderParameter(b,i.COMPILE_STATUS))throw new Error(`${t} shader compile failed: ${i.getShaderInfoLog(b)}`);i.attachShader(x,b)}if(i.linkProgram(x),!i.getProgramParameter(x,i.LINK_STATUS))throw new Error(`${t} program link failed: ${i.getProgramInfoLog(x)}`)}for(const x of[e,u])i.bindTexture(i.TEXTURE_2D,x),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);i.bindTexture(i.TEXTURE_2D,null);const m=document.createElement("canvas");m.width=1,m.height=1;const O=m.getContext("2d",{willReadFrequently:!0});if(!O)throw new Error(`Could not create ${t} color parsing context`);return{gl:i,program:f,compositeProgram:o,vao:R,sourceTexture:e,weatherTexture:u,framebuffer:w,uniforms:Object.fromEntries(["uSource","uResolution","uSnow","uTime","uSeed","uOffset","uSize","uSizeVariation","uSceneDepth","uSpeed","uSpeedVariation","uWind","uWindVariation","uSpread","uWiggleAmount","uWiggleAmountVariation","uWiggleFrequency","uWiggleFrequencyVariation","uColor","uOpacity","uRefract"].map(x=>[x,i.getUniformLocation(f,x)])),compositeUniforms:Object.fromEntries(["uSource","uWeather","uCompositeWithOriginal","uLighten"].map(x=>[x,i.getUniformLocation(o,x)])),colorCtx:O,floatingPoint:i.getExtension("EXT_color_buffer_float")!==null,cachedColor:null,cachedColorRgba:[0,0,0,0],width:0,height:0}}catch(m){throw i.deleteFramebuffer(w),i.deleteTexture(u),i.deleteTexture(e),i.deleteVertexArray(R),i.deleteProgram(o),i.deleteProgram(f),m}finally{for(const m of c)i.deleteShader(m)}},n=({state:r,source:t,width:i,height:c,flipSourceY:f,params:o,type:R})=>{const{gl:e,uniforms:u,compositeUniforms:w}=r;r.cachedColor!==o.color&&(r.cachedColorRgba=(0,E.zp)(r.colorCtx,o.color),r.cachedColor=o.color);const m=r.cachedColorRgba;if(e.viewport(0,0,i,c),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,r.sourceTexture),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,r.weatherTexture),e.bindFramebuffer(e.FRAMEBUFFER,r.framebuffer),r.width!==i||r.height!==c){if(e.texImage2D(e.TEXTURE_2D,0,r.floatingPoint?e.RGBA16F:e.RGBA8,i,c,0,e.RGBA,r.floatingPoint?e.HALF_FLOAT:e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r.weatherTexture,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw e.bindFramebuffer(e.FRAMEBUFFER,null),new Error("Could not allocate weather effect render target");r.width=i,r.height=c}e.bindTexture(e.TEXTURE_2D,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(r.program),e.bindVertexArray(r.vao),e.uniform1i(u.uSource,0),e.uniform2f(u.uResolution,i,c),e.uniform1i(u.uSnow,R==="snow"?1:0),e.uniform1f(u.uTime,o.time),e.uniform1ui(u.uSeed,o.seed),e.uniform2f(u.uOffset,o.offset[0],o.offset[1]),e.uniform1f(u.uSize,o.size),e.uniform1f(u.uSizeVariation,o.sizeVariation),e.uniform1f(u.uSceneDepth,o.sceneDepth),e.uniform1f(u.uSpeed,o.speed),e.uniform1f(u.uSpeedVariation,o.speedVariation),e.uniform1f(u.uWind,o.wind),e.uniform1f(u.uWindVariation,o.windVariation),e.uniform1f(u.uSpread,o.spread),e.uniform1f(u.uWiggleAmount,o.wiggleAmount),e.uniform1f(u.uWiggleAmountVariation,o.wiggleAmountVariation),e.uniform1f(u.uWiggleFrequency,o.wiggleFrequency),e.uniform1f(u.uWiggleFrequencyVariation,o.wiggleFrequencyVariation),e.uniform4f(u.uColor,m[0]/255,m[1]/255,m[2]/255,m[3]/255),e.uniform1f(u.uOpacity,o.opacity),e.uniform1i(u.uRefract,o.appearance==="refracting"?1:0),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,o.count),e.disable(e.BLEND),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,r.weatherTexture),e.useProgram(r.compositeProgram),e.uniform1i(w.uSource,0),e.uniform1i(w.uWeather,1),e.uniform1i(w.uCompositeWithOriginal,o.compositeWithOriginal?1:0),e.uniform1i(w.uLighten,o.transferMode==="lighten"?1:0),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.useProgram(null)},g=r=>{const{gl:t}=r;t.deleteFramebuffer(r.framebuffer),t.deleteTexture(r.weatherTexture),t.deleteTexture(r.sourceTexture),t.deleteVertexArray(r.vao),t.deleteProgram(r.compositeProgram),t.deleteProgram(r.program)},_=`
${S.fH}
struct Params {
 resolution: vec2f, offset: vec2f, color: vec4f,
 snow: f32, time: f32, seed: u32, size: f32,
 sizeVariation: f32, sceneDepth: f32, speed: f32, speedVariation: f32,
 wind: f32, windVariation: f32, spread: f32, wiggleAmount: f32,
 wiggleAmountVariation: f32, wiggleFrequency: f32, wiggleFrequencyVariation: f32, opacity: f32,
 refract: f32, composite: f32, lighten: f32, padding: f32,
}
struct ParticleOutput {
 @builtin(position) position: vec4f,
 @location(0) @interpolate(flat) particlePosition: vec2f,
 @location(1) @interpolate(flat) line: vec2f,
 @location(2) @interpolate(flat) radius: f32,
 @location(3) @interpolate(flat) color: vec4f,
}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var weather: texture_2d<f32>;
fn noise(i: u32, key: u32) -> f32 {
	var h: u32 = (i * 0x8da6b343u) ^ (key * 0xd8163841u) ^ (params.seed * 0xcb1ab31fu);
	h ^= h >> 13u;
	h *= 0x5bd1e995u;
	h ^= h >> 15u;
	return f32(h & 0x00ffffffu) / 16777216.0;
}

fn signedNoise(i: u32, key: u32) -> f32 {
	return noise(i, key) * 2.0 - 1.0;
}

fn wrap(value: f32, margin: f32, size: f32) -> f32 {
	return -margin + (value + margin - floor((value + margin)/(size + 2.0*margin))*(size+2.0*margin));
}

fn sourcePixel(p: vec2i) -> vec4f {
	var size: vec2i = vec2i(textureDimensions(source));
	if (p.x < 0 || p.y < 0 || p.x >= size.x || p.y >= size.y) {
		return vec4f(0.0);
	}
	return textureLoad(source,p,0);
}

// Bilinear sampling with transparent borders, at pixel centers of +0.5.
fn sourceAt(position: vec2f) -> vec4f {
	var p: vec2f = position - vec2f(0.5);
	var base: vec2i = vec2i(floor(p));
	var f: vec2f = fract(p);
	return mix(
		mix(sourcePixel(base), sourcePixel(base + vec2i(1, 0)), f.x),
		mix(sourcePixel(base + vec2i(0, 1)), sourcePixel(base + vec2i(1, 1)), f.x),
		f.y
	);
}

@vertex fn particleVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> ParticleOutput {
 var output: ParticleOutput;
	var i: u32 = instanceIndex;
	var depth: f32 = 1.0 / (1.0 + noise(i, 1u) * params.sceneDepth / 2500.0);
	var offset: vec2f = (params.offset - vec2f(0.5)) * params.resolution;
	var position: vec2f ;
	var line: vec2f = vec2f(0.0);
	var radius: f32 ;
	var alpha: f32 ;
	if (params.snow == 1) {
		radius = max(params.size * 0.5 * depth * (1.0 + params.sizeVariation * signedNoise(i, 2u)), 0.05);
		var speed: f32 = params.speed * (params.resolution.y / 600.0) * depth * (1.0 + params.speedVariation * signedNoise(i, 3u));
		var wind: f32 = params.wind * (params.resolution.y / 1200.0) * depth * (1.0 + params.windVariation * signedNoise(i, 4u))
			+ params.spread * signedNoise(i, 8u) * depth;
		var amplitude: f32 = params.wiggleAmount * 2.0 * depth * (1.0 + params.wiggleAmountVariation * signedNoise(i, 5u));
		var frequency: f32 = params.wiggleFrequency * (1.0 + params.wiggleFrequencyVariation * signedNoise(i, 6u));
		var phase: f32 = noise(i, 9u) * 6.283185307179586;
		var margin: f32 = radius + abs(amplitude) + 2.0;
		position.y = wrap(noise(i, 10u) * (params.resolution.y + 2.0 * margin) + speed * params.time + offset.y, margin, params.resolution.y);
		position.x = wrap(noise(i, 11u) * (params.resolution.x + 2.0 * margin) + wind * params.time + offset.x, margin, params.resolution.x)
			+ amplitude * sin(frequency * params.time * 6.283185307179586 + phase);
		alpha = params.opacity * (0.4 + 0.6 * depth);
	} else {
		var speed: f32 = params.speed / 4000.0 * params.resolution.y * 2.2 * depth;
		var wind: f32 = params.wind / 1000.0 * params.resolution.y * (1.0 + params.windVariation * signedNoise(i, 2u)) * depth
			+ params.spread * signedNoise(i, 7u) * depth;
		var length: f32 = max(speed * 0.04 * max(params.size, 0.2), 1.0);
		var horizontalLength: f32 = wind * 0.04 * max(params.size, 0.2);
		var margin: f32 = length + abs(horizontalLength) + 4.0;
		position.y = wrap(noise(i, 3u) * (params.resolution.y + 2.0 * margin) + speed * params.time + offset.y, margin, params.resolution.y);
		position.x = wrap(noise(i, 4u) * (params.resolution.x + 2.0 * margin) + wind * params.time + offset.x, margin, params.resolution.x);
		line = vec2f(-horizontalLength, -length);
		radius = max(params.size * 0.6 * depth, 0.25);
		alpha = params.opacity * (0.35 + 0.65 * depth);
	}

	var color: vec3f = params.color.rgb;
	if (params.snow == 0 && params.refract == 1) {
		var sampleColor: vec4f = sourceAt(position + vec2f(2.0, 0.0));
		if (sampleColor.a > 0.0) {
			var straight: vec3f = select(vec3f(0),sampleColor.rgb/max(sampleColor.a,0.000001),sampleColor.a>0.000001);
			color *= straight * 0.6 + vec3f(0.5);
		}
	}

	output.particlePosition = position;
	output.line = line;
	output.radius = radius;
	output.color = vec4f(color, alpha * params.color.a);
	var padding: f32 = max(radius, 0.5) + 1.0;
	var minimum: vec2f = min(position, position + line) - vec2f(padding);
	var maximum: vec2f = max(position, position + line) + vec2f(padding);
	var corner: vec2f = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));
	var pixel: vec2f = mix(minimum, maximum, corner);
	output.position = vec4f(pixel.x / params.resolution.x * 2.0 - 1.0, 1.0 - pixel.y / params.resolution.y * 2.0, 0.0, 1.0);
return output;
}
@fragment fn particleFragment(input: ParticleOutput) -> @location(0) vec4f {
	if (input.color.a <= 0.00001) { discard; }
	var delta: vec2f = input.position.xy - input.particlePosition;
	var radius: f32 = max(input.radius, 0.5);
	var fade: f32 = min(input.radius / 0.5, 1.0);
	var coverage: f32 ;
	if (params.snow == 1) {
		var distanceSquared: f32 = dot(delta, delta) / (radius * radius);
		if (distanceSquared >= 1.0) { discard; }
		var q: f32 = 1.0 - distanceSquared;
		coverage = q * q;
	} else {
		var lengthSquared: f32 = dot(input.line, input.line);
		var along: f32 = select(0.0,clamp(dot(delta, input.line)/max(lengthSquared,0.00000001),0.0,1.0),lengthSquared>0.0);
		coverage = clamp(radius - length(delta - input.line * along) + 0.5, 0.0, 1.0);
	}
	var alpha: f32 = coverage * input.color.a * fade;
	if (alpha <= 0.000001) { discard; }
	return vec4f(input.color.rgb * alpha, alpha);
}

@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let result=textureSampleLevel(weather,sourceSampler,input.uv,0);
 if(params.composite==0.0) { return result; }
 let original=textureSampleLevel(source,sourceSampler,input.uv,0);
 if(params.lighten==1.0) { return vec4f(max(original.rgb,result.rgb),original.a+result.a-original.a*result.a); }
 return result+original*(1.0-result.a);
}
`,N=r=>{const t=r.getContext("webgpu");if(!t)throw new Error("WebGPU is not available for weather effects");const i=document.createElement("canvas");i.width=1,i.height=1;const c=i.getContext("2d",{willReadFrequently:!0});if(!c)throw new Error("Could not create weather color parsing context");return{context:t,colorCtx:c,cachedColor:null,cachedColorRgba:[0,0,0,0],resources:null}},p=r=>{r.resources?.textures?.source.destroy(),r.resources?.textures?.weather.destroy(),r.resources?.uniforms.destroy(),r.resources=null,r.context.unconfigure()},z=({state:r,source:t,width:i,height:c,device:f,params:o,type:R})=>{if(r.cachedColor!==o.color&&(r.cachedColorRgba=(0,E.zp)(r.colorCtx,o.color),r.cachedColor=o.color),r.resources&&r.resources.device!==f&&p(r),!r.resources){const C=navigator.gpu.getPreferredCanvasFormat();r.context.configure({device:f,format:C,alphaMode:"premultiplied"});const b=(0,S.JR)({device:f,key:JSON.stringify(["weather",C]),create:()=>{const G=f.createShaderModule({code:_,label:"weather"}),q=f.createRenderPipeline({layout:"auto",vertex:{module:G,entryPoint:"particleVertex"},fragment:{module:G,entryPoint:"particleFragment",targets:[{format:"rgba16float",blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}}}]},primitive:{topology:"triangle-strip"}}),H=f.createRenderPipeline({layout:"auto",vertex:{module:G,entryPoint:"vertex"},fragment:{module:G,entryPoint:"fragment",targets:[{format:C}]},primitive:{topology:"triangle-list"}}),X=f.createSampler({minFilter:"linear",magFilter:"linear"});return{particles:q,composite:H,sampler:X}}}),B=f.createBuffer({size:112,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});r.resources={device:f,particles:b.particles,composite:b.composite,uniforms:B,sampler:b.sampler,textures:null}}const{resources:e}=r,u="displayWidth"in t?t.displayWidth:"videoWidth"in t?t.videoWidth:"naturalWidth"in t?t.naturalWidth:typeof t.width=="number"?t.width:t.width.baseVal.value,w="displayHeight"in t?t.displayHeight:"videoHeight"in t?t.videoHeight:"naturalHeight"in t?t.naturalHeight:typeof t.height=="number"?t.height:t.height.baseVal.value;if(e.textures&&(e.textures.width!==i||e.textures.height!==c||e.textures.sourceWidth!==u||e.textures.sourceHeight!==w)&&(e.textures.source.destroy(),e.textures.weather.destroy(),e.textures=null),!e.textures){const C=f.createTexture({size:[u,w],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),b=f.createTexture({size:[i,c],format:"rgba16float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),B=f.createBindGroup({layout:e.particles.getBindGroupLayout(0),entries:[{binding:0,resource:C.createView()},{binding:2,resource:{buffer:e.uniforms}}]}),G=f.createBindGroup({layout:e.composite.getBindGroupLayout(0),entries:[{binding:0,resource:C.createView()},{binding:1,resource:e.sampler},{binding:2,resource:{buffer:e.uniforms}},{binding:3,resource:b.createView()}]});e.textures={source:C,weather:b,particleGroup:B,compositeGroup:G,width:i,height:c,sourceWidth:u,sourceHeight:w}}const{textures:m}=e,O=r.cachedColorRgba,x=new Float32Array([i,c,o.offset[0],o.offset[1],O[0]/255,O[1]/255,O[2]/255,O[3]/255,R==="snow"?1:0,o.time,0,o.size,o.sizeVariation,o.sceneDepth,o.speed,o.speedVariation,o.wind,o.windVariation,o.spread,o.wiggleAmount,o.wiggleAmountVariation,o.wiggleFrequency,o.wiggleFrequencyVariation,o.opacity,o.appearance==="refracting"?1:0,o.compositeWithOriginal?1:0,o.transferMode==="lighten"?1:0,0]);new Uint32Array(x.buffer)[10]=o.seed,f.queue.writeBuffer(e.uniforms,0,x),f.queue.copyExternalImageToTexture({source:t},{texture:m.source,premultipliedAlpha:!0},[u,w]);const M=f.createCommandEncoder(),L=M.beginRenderPass({colorAttachments:[{view:m.weather.createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});L.setPipeline(e.particles),L.setBindGroup(0,m.particleGroup),L.draw(4,o.count),L.end();const V=M.beginRenderPass({colorAttachments:[{view:r.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});V.setPipeline(e.composite),V.setBindGroup(0,m.compositeGroup),V.draw(3),V.end(),f.queue.submit([M.finish()])}},4075(I,W,T){T.d(W,{b3:()=>y,c1:()=>E,db:()=>S,fX:()=>D,gu:()=>U});var S=(d,v)=>{if(d===null||typeof d!="object")throw new TypeError(`${v} effect requires a parameters object, but got ${JSON.stringify(d)}`)},E=(d,v)=>{if(typeof d!="number"||!Number.isFinite(d))throw new TypeError(`"${v}" must be a finite number, but got ${JSON.stringify(d)}`)},y=(d,v)=>{if(typeof d!="string"||d.length===0)throw new TypeError(`"${v}" must be a non-empty string, but got ${JSON.stringify(d)}`)},U=(d,v)=>{d!==void 0&&y(d,v)},D=(d,v)=>{if(d!==void 0&&typeof d!="boolean")throw new TypeError(`"${v}" must be a boolean, but got ${JSON.stringify(d)}`)}},9728(I,W,T){T.d(W,{DS:()=>D,Gl:()=>d,JR:()=>y,UI:()=>v,fH:()=>U});var S=new WeakMap,E=new WeakSet,y=({device:a,key:s,create:l})=>{if(E.has(a))throw new Error("Cannot create WebGPU resources with a lost device");let h=S.get(a);if(!h){h=new Map,S.set(a,h);const F=h;a.lost.then(()=>{E.add(a),F.clear(),S.delete(a)})}if(h.has(s))return h.get(s);const P=l();return h.set(s,P),P},U=`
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
`,D=(a,s)=>{const l=a.getContext("webgpu");if(!l)throw new Error(`WebGPU is not available for the ${s} effect`);return{context:l,label:s,resources:null}},d=a=>{a.resources?.source?.texture.destroy(),a.resources?.uniforms.destroy(),a.resources?.auxiliary?.texture.destroy(),a.resources=null,a.context.unconfigure()},v=({state:a,source:s,device:l,shader:h,uniformData:P},F=null)=>{const A=F?.sourceFilter??"linear",n=F?.auxiliaryTexture??null,g="displayWidth"in s?s.displayWidth:"videoWidth"in s?s.videoWidth:"naturalWidth"in s?s.naturalWidth:typeof s.width=="number"?s.width:s.width.baseVal.value,_="displayHeight"in s?s.displayHeight:"videoHeight"in s?s.videoHeight:"naturalHeight"in s?s.naturalHeight:typeof s.height=="number"?s.height:s.height.baseVal.value,N=Math.max(16,Math.ceil(P.byteLength/16)*16);if(a.resources&&(a.resources.device!==l||a.resources.shader!==h||a.resources.uniformBufferSize!==N||a.resources.sourceFilter!==A||(a.resources.auxiliary?.width??null)!==(n?.width??null)||(a.resources.auxiliary?.height??null)!==(n?.height??null)||(a.resources.auxiliary?.format??null)!==(n?.format??null))&&d(a),!a.resources){const t=navigator.gpu.getPreferredCanvasFormat();a.context.configure({device:l,format:t,alphaMode:"premultiplied"});const i=y({device:l,key:JSON.stringify(["single-pass",h,t,A,n?.format??null]),create:()=>{const o=l.createShaderModule({code:h,label:a.label}),R=l.createBindGroupLayout({entries:[...n?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:n.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),e=l.createRenderPipeline({label:a.label,layout:l.createPipelineLayout({bindGroupLayouts:[R]}),vertex:{module:o,entryPoint:"vertex"},fragment:{module:o,entryPoint:"fragment",targets:[{format:t}]},primitive:{topology:"triangle-list"}}),u=l.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:A,minFilter:A});return{pipeline:e,sampler:u,bindGroupLayout:R}}}),c=l.createBuffer({size:N,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),f=n?{texture:l.createTexture({size:[n.width,n.height],format:n.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:n.width,height:n.height,format:n.format,uploadedData:null}:null;a.resources={device:l,shader:h,uniformBufferSize:N,sourceFilter:A,auxiliary:f,pipeline:i.pipeline,uniforms:c,sampler:i.sampler,bindGroupLayout:i.bindGroupLayout,source:null}}const{resources:p}=a;if(p.source&&(p.source.width!==g||p.source.height!==_)&&(p.source.texture.destroy(),p.source=null),!p.source){const t=l.createTexture({size:[g,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),i=l.createBindGroup({layout:p.bindGroupLayout,entries:[...p.auxiliary?[{binding:3,resource:p.auxiliary.texture.createView()}]:[],{binding:0,resource:t.createView()},{binding:1,resource:p.sampler},{binding:2,resource:{buffer:p.uniforms}}]});p.source={texture:t,bindGroup:i,width:g,height:_}}n&&p.auxiliary&&p.auxiliary.uploadedData!==n.data&&(l.queue.writeTexture({texture:p.auxiliary.texture},n.data,{bytesPerRow:n.width*4*n.data.BYTES_PER_ELEMENT},[n.width,n.height]),p.auxiliary.uploadedData=n.data),l.queue.copyExternalImageToTexture({source:s},{texture:p.source.texture,premultipliedAlpha:!0},[g,_]),l.queue.writeBuffer(p.uniforms,0,P);const z=l.createCommandEncoder(),r=z.beginRenderPass({colorAttachments:[{view:a.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});r.setPipeline(p.pipeline),r.setBindGroup(0,p.source.bindGroup),r.draw(3),r.end(),l.queue.submit([z.finish()])}},8197(I,W,T){T.d(W,{$j:()=>y,FC:()=>s,HQ:()=>D,J:()=>v,Oj:()=>F,PQ:()=>E,XP:()=>h,Xb:()=>a,cz:()=>P,n7:()=>U,y0:()=>d,yk:()=>l,zp:()=>A});var S=T(4075),E=1,y=0,U=0,D={type:"number",min:0,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},d={type:"number",min:0,step:.01,default:E,description:"Amount",hiddenFromList:!1},v={type:"number",min:-1,max:1,step:.01,default:y,description:"Amount",hiddenFromList:!1},a={type:"rotation-degrees",step:1,default:U,description:"Degrees"},s=(n,g)=>{n!==void 0&&(0,S.c1)(n,g)},l=(n,g)=>{if(n<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(n)}`);if(n>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(n)}`)},h=(n,g)=>{if(n<0)throw new TypeError(`"${g}" must be >= 0, but got ${JSON.stringify(n)}`)},P=(n,g)=>{if(n<-1)throw new TypeError(`"${g}" must be >= -1, but got ${JSON.stringify(n)}`);if(n>1)throw new TypeError(`"${g}" must be <= 1, but got ${JSON.stringify(n)}`)},F=n=>Math.max(0,Math.min(255,n)),A=(n,g)=>{n.clearRect(0,0,1,1),n.fillStyle=g,n.fillRect(0,0,1,1);const{data:_}=n.getImageData(0,0,1,1);return[_[0],_[1],_[2],_[3]]}}}]);
