"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[7891],{4075(G,b,m){m.d(b,{b3:()=>E,c1:()=>x,db:()=>g,fX:()=>S,gu:()=>P});var g=(r,a)=>{if(r===null||typeof r!="object")throw new TypeError(`${a} effect requires a parameters object, but got ${JSON.stringify(r)}`)},x=(r,a)=>{if(typeof r!="number"||!Number.isFinite(r))throw new TypeError(`"${a}" must be a finite number, but got ${JSON.stringify(r)}`)},E=(r,a)=>{if(typeof r!="string"||r.length===0)throw new TypeError(`"${a}" must be a non-empty string, but got ${JSON.stringify(r)}`)},P=(r,a)=>{r!==void 0&&E(r,a)},S=(r,a)=>{if(r!==void 0&&typeof r!="boolean")throw new TypeError(`"${a}" must be a boolean, but got ${JSON.stringify(r)}`)}},9728(G,b,m){m.d(b,{DS:()=>S,Gl:()=>r,JR:()=>E,UI:()=>a,fH:()=>P});var g=new WeakMap,x=new WeakSet,E=({device:i,key:u,create:t})=>{if(x.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let l=g.get(i);if(!l){l=new Map,g.set(i,l);const e=l;i.lost.then(()=>{x.add(i),e.clear(),g.delete(i)})}if(l.has(u))return l.get(u);const f=t();return l.set(u,f),f},P=`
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
`,S=(i,u)=>{const t=i.getContext("webgpu");if(!t)throw new Error(`WebGPU is not available for the ${u} effect`);return{context:t,label:u,resources:null}},r=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},a=({state:i,source:u,device:t,shader:l,uniformData:f},e=null)=>{const y=e?.sourceFilter??"linear",o=e?.auxiliaryTexture??null,T="displayWidth"in u?u.displayWidth:"videoWidth"in u?u.videoWidth:"naturalWidth"in u?u.naturalWidth:typeof u.width=="number"?u.width:u.width.baseVal.value,_="displayHeight"in u?u.displayHeight:"videoHeight"in u?u.videoHeight:"naturalHeight"in u?u.naturalHeight:typeof u.height=="number"?u.height:u.height.baseVal.value,w=Math.max(16,Math.ceil(f.byteLength/16)*16);if(i.resources&&(i.resources.device!==t||i.resources.shader!==l||i.resources.uniformBufferSize!==w||i.resources.sourceFilter!==y||(i.resources.auxiliary?.width??null)!==(o?.width??null)||(i.resources.auxiliary?.height??null)!==(o?.height??null)||(i.resources.auxiliary?.format??null)!==(o?.format??null))&&r(i),!i.resources){const p=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:t,format:p,alphaMode:"premultiplied"});const h=E({device:t,key:JSON.stringify(["single-pass",l,p,y,o?.format??null]),create:()=>{const v=t.createShaderModule({code:l,label:i.label}),U=t.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),R=t.createRenderPipeline({label:i.label,layout:t.createPipelineLayout({bindGroupLayouts:[U]}),vertex:{module:v,entryPoint:"vertex"},fragment:{module:v,entryPoint:"fragment",targets:[{format:p}]},primitive:{topology:"triangle-list"}}),A=t.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:y,minFilter:y});return{pipeline:R,sampler:A,bindGroupLayout:U}}}),c=t.createBuffer({size:w,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),N=o?{texture:t.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;i.resources={device:t,shader:l,uniformBufferSize:w,sourceFilter:y,auxiliary:N,pipeline:h.pipeline,uniforms:c,sampler:h.sampler,bindGroupLayout:h.bindGroupLayout,source:null}}const{resources:d}=i;if(d.source&&(d.source.width!==T||d.source.height!==_)&&(d.source.texture.destroy(),d.source=null),!d.source){const p=t.createTexture({size:[T,_],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),h=t.createBindGroup({layout:d.bindGroupLayout,entries:[...d.auxiliary?[{binding:3,resource:d.auxiliary.texture.createView()}]:[],{binding:0,resource:p.createView()},{binding:1,resource:d.sampler},{binding:2,resource:{buffer:d.uniforms}}]});d.source={texture:p,bindGroup:h,width:T,height:_}}o&&d.auxiliary&&d.auxiliary.uploadedData!==o.data&&(t.queue.writeTexture({texture:d.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),d.auxiliary.uploadedData=o.data),t.queue.copyExternalImageToTexture({source:u},{texture:d.source.texture,premultipliedAlpha:!0},[T,_]),t.queue.writeBuffer(d.uniforms,0,f);const n=t.createCommandEncoder(),s=n.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});s.setPipeline(d.pipeline),s.setBindGroup(0,d.source.bindGroup),s.draw(3),s.end(),t.queue.submit([n.finish()])}},113(G,b,m){m.d(b,{$h:()=>P,JM:()=>S,NK:()=>x,SB:()=>E});var g=m(9728),x=`
${g.fH}
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
@group(0) @binding(3) var secondary: texture_2d<f32>;
`,E=(r,a)=>{const i=r.getContext("webgpu");if(!i)throw new Error(`WebGPU is not available for the ${a} effect`);return{context:i,label:a,resources:null}},P=r=>{r.resources?.source?.texture.destroy(),r.resources?.auxiliary?.texture.destroy(),r.resources?.textures.forEach(a=>a.destroy()),r.resources?.passes.forEach(a=>a.uniforms.destroy()),r.resources=null,r.context.unconfigure()},S=({state:r,source:a,width:i,height:u,device:t,passes:l,auxiliarySource:f})=>{if(r.resources&&r.resources.device!==t&&P(r),!r.resources){const n=navigator.gpu.getPreferredCanvasFormat();r.context.configure({device:t,format:n,alphaMode:"premultiplied"});const s=(0,g.JR)({device:t,key:"multipass-layout",create:()=>{const p=t.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}}]}),h=t.createSampler({magFilter:"linear",minFilter:"linear"});return{layout:p,sampler:h}}});r.resources={device:t,format:n,layout:s.layout,sampler:s.sampler,passes:[],textures:[],source:null,auxiliary:null,width:i,height:u}}const e=r.resources,y="displayWidth"in a?a.displayWidth:"videoWidth"in a?a.videoWidth:"naturalWidth"in a?a.naturalWidth:typeof a.width=="number"?a.width:a.width.baseVal.value,o="displayHeight"in a?a.displayHeight:"videoHeight"in a?a.videoHeight:"naturalHeight"in a?a.naturalHeight:typeof a.height=="number"?a.height:a.height.baseVal.value;e.source&&(e.source.width!==y||e.source.height!==o)&&(e.source.texture.destroy(),e.source=null),e.source||(e.source={width:y,height:o,texture:t.createTexture({size:[y,o],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),t.queue.copyExternalImageToTexture({source:a},{texture:e.source.texture,premultipliedAlpha:!0},[y,o]),e.auxiliary&&(!f||e.auxiliary.width!==f.width||e.auxiliary.height!==f.height)&&(e.auxiliary.texture.destroy(),e.auxiliary=null),f&&(e.auxiliary||(e.auxiliary={width:f.width,height:f.height,texture:t.createTexture({size:[f.width,f.height],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})}),t.queue.copyExternalImageToTexture({source:f},{texture:e.auxiliary.texture,premultipliedAlpha:!0},[f.width,f.height])),(e.width!==i||e.height!==u)&&(e.textures.forEach(n=>n.destroy()),e.textures.length=0,e.width=i,e.height=u);const T=l.map((n,s)=>s);for(let n=0;n<l.length;n++)for(const s of[l[n].source,l[n].secondary])s>=0&&(T[s]=n);const _=[],w=[];for(let n=0;n<l.length-1;n++){let s=w.findIndex(p=>p<n);s===-1&&(s=w.length),w[s]=T[n],_.push(s)}for(;e.textures.length<w.length;)e.textures.push(t.createTexture({size:[i,u],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}));for(;e.textures.length>w.length;)e.textures.pop()?.destroy();for(;e.passes.length>l.length;)e.passes.pop()?.uniforms.destroy();const d=t.createCommandEncoder();for(let n=0;n<l.length;n++){const s=l[n],p=n===l.length-1?e.format:"rgba8unorm",h=Math.max(16,Math.ceil(s.uniforms.byteLength/16)*16);let c=e.passes[n];if(!c||c.shader!==s.shader||c.size!==h||c.format!==p){c?.uniforms.destroy();const U=(0,g.JR)({device:t,key:JSON.stringify(["multipass-pipeline",s.shader,p]),create:()=>{const R=t.createShaderModule({code:s.shader,label:r.label});return t.createRenderPipeline({label:r.label,layout:t.createPipelineLayout({bindGroupLayouts:[e.layout]}),vertex:{module:R,entryPoint:"vertex"},fragment:{module:R,entryPoint:"fragment",targets:[{format:p}]},primitive:{topology:"triangle-list"}})}});c={shader:s.shader,size:h,format:p,pipeline:U,uniforms:t.createBuffer({size:h,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},e.passes[n]=c}t.queue.writeBuffer(c.uniforms,0,s.uniforms);const N=t.createBindGroup({layout:e.layout,entries:[{binding:0,resource:(s.source===-1?e.source.texture:e.textures[_[s.source]]).createView()},{binding:1,resource:e.sampler},{binding:2,resource:{buffer:c.uniforms}},{binding:3,resource:(s.secondary===-2&&e.auxiliary?e.auxiliary.texture:s.secondary===-1?e.source.texture:e.textures[_[s.secondary]]).createView()}]}),v=d.beginRenderPass({colorAttachments:[{view:(n===l.length-1?r.context.getCurrentTexture():e.textures[_[n]]).createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});v.setPipeline(c.pipeline),v.setBindGroup(0,N),v.draw(3),v.end()}t.queue.submit([d.finish()])}},6064(G,b,m){m.d(b,{j:()=>x});var g=m(113),x=`
${g.NK}
struct Params { resolution: vec2f, direction: vec2f, values: vec4f, startEnd: vec4f, radial: vec4f, }
fn radiusAt(uv: vec2f) -> f32 {
 let mode = params.values.y;
 if (mode == 0.0) {return params.values.x;}
 if (mode == 1.0) {
  let gradient = params.startEnd.zw - params.startEnd.xy;
  let lengthSq = dot(gradient, gradient);
  if (lengthSq <= 0.0000001) {return max(0.0, params.values.z);}
  let progress = clamp(dot(uv - params.startEnd.xy, gradient) / lengthSq, 0.0, 1.0);
  return max(0.0, mix(params.values.z, params.values.w, progress));
 }
 let radii = params.startEnd.zw * params.resolution * 0.5;
 if (radii.x <= 0.0000001 || radii.y <= 0.0000001) {return max(0.0, params.values.z);}
 let delta = (uv - params.startEnd.xy) * params.resolution;
 let angle = radians(params.radial.x);
 let c = cos(angle); let s = sin(angle);
 let local = vec2f(c * delta.x + s * delta.y, -s * delta.x + c * delta.y);
 let ellipseProgress = clamp(length(local / radii), 0.0, 1.0);
 let distance = 1.0 - params.radial.y;
 var progress = step(params.radial.y, ellipseProgress);
 if (abs(distance) > 0.0000001) {progress = clamp((ellipseProgress - params.radial.y) / distance, 0.0, 1.0);}
 return max(0.0, mix(params.values.z, params.values.w, progress));
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let radius = radiusAt(input.uv);
 if (radius <= 0.0) {return textureSampleLevel(source, sourceSampler, input.uv, 0);}
 let halfKernel = i32(clamp(ceil(radius / 2.0), 4.0, 32.0));
 let stride = radius / f32(halfKernel);
 let sigma = select(max(radius / 3.0, 0.0001), radius / 3.0, params.values.y == 0.0);
 let twoSigmaSq = 2.0 * sigma * sigma;
 var sum = vec4f(0); var weightSum = 0.0;
 for (var i = -32; i <= 32; i++) {
  if (abs(i) > halfKernel) {continue;}
  let offset = f32(i) * stride;
  let weight = exp(-(offset * offset) / twoSigmaSq);
  let uv = input.uv + params.direction / params.resolution * offset;
  sum += textureSampleLevel(source, sourceSampler, uv, 0) * weight;
  weightSum += weight;
 }
 return sum / weightSum;
}
`},9028(G,b,m){m.d(b,{c:()=>g});var g=x=>`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform float uRadius;
uniform vec2 uTexelSize;

const int MIN_KERNEL_HALF = 4;
const int MAX_KERNEL_HALF = 32;
const float TARGET_SAMPLE_DISTANCE_PX = 2.0;
const vec2 DIRECTION = ${x==="horizontal"?"vec2(1.0, 0.0)":"vec2(0.0, 1.0)"};

void main() {
	if (uRadius <= 0.0) {
		fragColor = texture(uSource, vUv);
		return;
	}

	int kernelHalf = int(
		min(
			float(MAX_KERNEL_HALF),
			max(float(MIN_KERNEL_HALF), ceil(uRadius / TARGET_SAMPLE_DISTANCE_PX))
		)
	);
	float pixelStride = uRadius / float(kernelHalf);
	float sigma = uRadius / 3.0;
	float twoSigmaSq = 2.0 * sigma * sigma;

	vec4 sum = vec4(0.0);
	float weightSum = 0.0;

	for (int i = -MAX_KERNEL_HALF; i <= MAX_KERNEL_HALF; ++i) {
		if (abs(i) > kernelHalf) {
			continue;
		}

		float offsetPx = float(i) * pixelStride;
		float w = exp(-(offsetPx * offsetPx) / twoSigmaSq);
		vec2 uv = vUv + DIRECTION * uTexelSize * offsetPx;
		sum += texture(uSource, uv) * w;
		weightSum += w;
	}

	fragColor = sum / weightSum;
}
`}}]);
