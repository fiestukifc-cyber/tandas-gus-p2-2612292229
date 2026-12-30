"use strict";(self.webpackChunkvideos_ia_claude=self.webpackChunkvideos_ia_claude||[]).push([[5953],{5953(W,P,v){v.r(P),v.d(P,{gridlines:()=>$,gridlinesSchema:()=>O});var y=v(9728),E=v(7525),m=v(8197),S=v(4075),x=v(3947),l=`
diagnostic(off, derivative_uniformity);
${y.fH}
@group(0) @binding(0) var sourceTexture: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;
@group(0) @binding(2) var<uniform> params: Params;
struct Params {
 geometry: vec4f,
 rotation: vec4f,
 offset: vec4f,
 lineColor: vec4f,
 backgroundColor: vec4f,
}
fn sampleSource(uv: vec2f) -> vec4f {
 return textureSampleLevel(sourceTexture, sourceSampler, vec2f(uv.x, 1.0 - uv.y), 0);
}

fn sourceOver(backdrop: vec4f, overlay: vec4f) -> vec4f { return overlay + backdrop * (1.0 - overlay.a); }
fn sourceAtop(backdrop: vec4f, overlay: vec4f) -> vec4f { return vec4f(overlay.rgb * backdrop.a + backdrop.rgb * (1.0 - overlay.a), backdrop.a); }
fn rotationMatrix(rotationX: f32, rotationY: f32, rotationZ: f32) -> mat3x3f {
 let sx = sin(rotationX); let cx = cos(rotationX);
 let sy = sin(rotationY); let cy = cos(rotationY);
 let sz = sin(rotationZ); let cz = cos(rotationZ);
 let rx = mat3x3f(1, 0, 0, 0, cx, sx, 0, -sx, cx);
 let ry = mat3x3f(cy, 0, -sy, 0, 1, 0, sy, 0, cy);
 let rz = mat3x3f(cz, sz, 0, -sz, cz, 0, 0, 0, 1);
 return rz * ry * rx;
}
struct GridPoint {coordinate: vec2f, valid: bool,}
fn gridAt(centered: vec2f, rotation: mat3x3f) -> GridPoint {
 var gridCoord = vec2f(0);
 if (params.rotation.w <= 0.0) {
  let rotated = rotation * vec3f(centered, 0);
  gridCoord = rotated.xy + params.offset.xy;
 } else {
  let camera = vec3f(0, 0, params.rotation.w);
  let ray = normalize(vec3f(centered, -params.rotation.w));
  let normal = rotation * vec3f(0, 0, 1);
  let denominator = dot(ray, normal);
  let t = -dot(camera, normal) / denominator;
  if (abs(denominator) < 0.0001 || t <= 0.0) { return GridPoint(vec2f(0), false); }
  let worldPosition = camera + ray * t;
  let localPosition = transpose(rotation) * worldPosition;
  gridCoord = localPosition.xy + params.offset.xy;
 }
 return GridPoint(gridCoord, true);
}
@fragment fn fragment(input: VertexOutput) -> @location(0) vec4f {
 let vUv = vec2f(input.uv.x, 1.0 - input.uv.y);

 let texColor = sampleSource(vUv);
 let centered = vec2f(input.position.x, params.geometry.y - input.position.y) - params.geometry.xy * 0.5;
 let rotation = rotationMatrix(params.rotation.y, params.rotation.z, params.rotation.x);
 let gridPoint = gridAt(centered, rotation);
 if (!gridPoint.valid) { return sourceOver(texColor, params.backgroundColor); }
 let gridCoord = gridPoint.coordinate;
 let gridSize = max(params.geometry.z, 0.001);
 let cell = abs(fract(gridCoord / gridSize + vec2f(0.5)) - vec2f(0.5)) * gridSize;
 let halfLineWidth = params.geometry.w * 0.5;
 var derivatives = fwidth(gridCoord);
 if (i32(params.geometry.y) % 2 != 0) {
  // Match WebGL's bottom-origin derivative quads on odd-height targets.
  let neighborY = select(-1.0, 1.0, i32(params.geometry.y - input.position.y) % 2 == 0);
  let neighbor = gridAt(centered + vec2f(0, neighborY), rotation);
  derivatives = abs(dpdx(gridCoord)) + abs(neighbor.coordinate - gridCoord);
 }
 let gridUnitsPerPixel = max(derivatives, vec2f(0.001));
 let halfWidthInGridUnits = halfLineWidth * gridUnitsPerPixel;
 let projectedCellSize = gridSize / gridUnitsPerPixel;
 let densityFade = smoothstep(vec2f(max(params.geometry.w * 1.5, 1.0)), vec2f(max(params.geometry.w * 4.0, 2.0)), projectedCellSize);
 var lineCoverage = vec2f(0);
 if (halfLineWidth > 0.001) { lineCoverage = vec2f(1) - smoothstep(halfWidthInGridUnits - gridUnitsPerPixel, halfWidthInGridUnits + gridUnitsPerPixel, cell); }
 lineCoverage *= densityFade;
 let coverage = max(lineCoverage.x, lineCoverage.y);
 let line = params.lineColor * coverage;
 if (params.offset.z != 0.0) { return sourceAtop(sourceAtop(texColor, params.backgroundColor), line); }
 return sourceOver(sourceOver(texColor, params.backgroundColor), line);

}
`,{createEffect:g,createWebGL2ContextError:i}=x.Internals,n=64,s=2,b="#ffffff",U="transparent",R=0,_=0,o=0,p=0,C=0,G=0,f=!1,O={gridSize:{type:"number",min:1,max:400,step:1,default:n,description:"Grid size",hiddenFromList:!1},lineWidth:{type:"number",min:0,max:100,step:.1,default:s,description:"Line width",hiddenFromList:!1},lineColor:{type:"color",default:b,description:"Line color"},backgroundColor:{type:"color",default:U,description:"Background color"},rotation:{type:"rotation-degrees",min:-180,max:180,step:1,default:R,description:"Rotation"},rotationX:{type:"rotation-degrees",min:-180,max:180,step:.1,default:_,description:"Rotation X"},rotationY:{type:"rotation-degrees",min:-180,max:180,step:.1,default:o,description:"Rotation Y"},perspective:{type:"number",min:0,max:4e3,step:1,default:p,description:"Perspective",hiddenFromList:!1},offsetX:{type:"number",min:-400,max:400,step:.1,default:C,description:"Offset X",hiddenFromList:!1},offsetY:{type:"number",min:-400,max:400,step:.1,default:G,description:"Offset Y",hiddenFromList:!1},maskToSourceAlpha:{type:"boolean",default:f,description:"Mask to source alpha"}},A=r=>({gridSize:r.gridSize??n,lineWidth:r.lineWidth??s,lineColor:r.lineColor??b,backgroundColor:r.backgroundColor??U,rotation:r.rotation??R,rotationX:r.rotationX??_,rotationY:r.rotationY??o,perspective:r.perspective??p,offsetX:r.offsetX??C,offsetY:r.offsetY??G,maskToSourceAlpha:r.maskToSourceAlpha??f}),L=(r,e)=>{if(r<=0)throw new TypeError(`"${e}" must be greater than 0, but got ${JSON.stringify(r)}`)},w=(r,e)=>{if(r<0)throw new TypeError(`"${e}" must be greater than or equal to 0, but got ${JSON.stringify(r)}`)},M=r=>{(0,S.db)(r,"Gridlines"),(0,m.FC)(r.gridSize,"gridSize"),(0,m.FC)(r.lineWidth,"lineWidth"),(0,m.FC)(r.rotation,"rotation"),(0,m.FC)(r.rotationX,"rotationX"),(0,m.FC)(r.rotationY,"rotationY"),(0,m.FC)(r.perspective,"perspective"),(0,m.FC)(r.offsetX,"offsetX"),(0,m.FC)(r.offsetY,"offsetY"),(0,S.gu)(r.lineColor,"lineColor"),(0,S.gu)(r.backgroundColor,"backgroundColor"),(0,S.fX)(r.maskToSourceAlpha,"maskToSourceAlpha"),L(r.gridSize??n,"gridSize"),w(r.lineWidth??s,"lineWidth"),w(r.perspective??p,"perspective")},B=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;

void main() {
	vUv = aUv;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`,D=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSource;
uniform vec2 uResolution;
uniform float uGridSize;
uniform float uLineWidth;
uniform vec4 uLineColor;
uniform vec4 uBackgroundColor;
uniform float uRotation;
uniform float uRotationX;
uniform float uRotationY;
uniform float uPerspective;
uniform vec2 uOffset;
uniform bool uMaskToSourceAlpha;

vec4 sourceOver(vec4 backdrop, vec4 overlay) {
	return overlay + backdrop * (1.0 - overlay.a);
}

vec4 sourceAtop(vec4 backdrop, vec4 overlay) {
	return vec4(
		overlay.rgb * backdrop.a + backdrop.rgb * (1.0 - overlay.a),
		backdrop.a
	);
}

mat3 rotationMatrix(float rotationX, float rotationY, float rotationZ) {
	float sx = sin(rotationX);
	float cx = cos(rotationX);
	float sy = sin(rotationY);
	float cy = cos(rotationY);
	float sz = sin(rotationZ);
	float cz = cos(rotationZ);

	mat3 rx = mat3(
		1.0, 0.0, 0.0,
		0.0, cx, sx,
		0.0, -sx, cx
	);
	mat3 ry = mat3(
		cy, 0.0, -sy,
		0.0, 1.0, 0.0,
		sy, 0.0, cy
	);
	mat3 rz = mat3(
		cz, sz, 0.0,
		-sz, cz, 0.0,
		0.0, 0.0, 1.0
	);

	return rz * ry * rx;
}

void main() {
	vec4 texColor = texture(uSource, vUv);
	vec2 centered = gl_FragCoord.xy - uResolution * 0.5;
	mat3 rotation = rotationMatrix(uRotationX, uRotationY, uRotation);
	vec2 gridCoord;

	if (uPerspective <= 0.0) {
		vec3 rotated = rotation * vec3(centered, 0.0);
		gridCoord = rotated.xy + uOffset;
	} else {
		vec3 camera = vec3(0.0, 0.0, uPerspective);
		vec3 ray = normalize(vec3(centered, -uPerspective));
		vec3 normal = rotation * vec3(0.0, 0.0, 1.0);
		float denominator = dot(ray, normal);
		float t = -dot(camera, normal) / denominator;

		if (abs(denominator) < 0.0001 || t <= 0.0) {
			fragColor = sourceOver(texColor, uBackgroundColor);
			return;
		}

		vec3 worldPosition = camera + ray * t;
		vec3 localPosition = transpose(rotation) * worldPosition;
		gridCoord = localPosition.xy + uOffset;
	}

	float gridSize = max(uGridSize, 0.001);
	vec2 cell = abs(fract(gridCoord / gridSize + 0.5) - 0.5) * gridSize;
	float halfLineWidth = uLineWidth * 0.5;
	vec2 gridUnitsPerPixel = max(fwidth(gridCoord), vec2(0.001));
	vec2 halfWidthInGridUnits = halfLineWidth * gridUnitsPerPixel;
	vec2 antialiasInGridUnits = gridUnitsPerPixel;
	vec2 projectedCellSize = gridSize / gridUnitsPerPixel;
	vec2 densityFade = smoothstep(
		vec2(max(uLineWidth * 1.5, 1.0)),
		vec2(max(uLineWidth * 4.0, 2.0)),
		projectedCellSize
	);
	vec2 lineCoverage = halfLineWidth <= 0.001
		? vec2(0.0)
		: 1.0 - smoothstep(
			halfWidthInGridUnits - antialiasInGridUnits,
			halfWidthInGridUnits + antialiasInGridUnits,
			cell
		);
	lineCoverage *= densityFade;
	float coverage = max(lineCoverage.x, lineCoverage.y);

	vec4 background = uBackgroundColor;
	vec4 line = uLineColor * coverage;

	if (uMaskToSourceAlpha) {
		fragColor = sourceAtop(sourceAtop(texColor, background), line);
		return;
	}

	fragColor = sourceOver(sourceOver(texColor, background), line);
}
`,k=(r,e,h)=>{const d=r.createShader(e);if(!d)throw new Error("Failed to create WebGL shader");if(r.shaderSource(d,h),r.compileShader(d),!r.getShaderParameter(d,r.COMPILE_STATUS)){const a=r.getShaderInfoLog(d);throw r.deleteShader(d),new Error(`Gridlines shader compile failed: ${a??"(no log)"}`)}return d},Y=(r,e,h)=>{const d=r.createProgram();if(!d)throw new Error("Failed to create WebGL program");if(r.attachShader(d,e),r.attachShader(d,h),r.linkProgram(d),!r.getProgramParameter(d,r.LINK_STATUS)){const a=r.getProgramInfoLog(d);throw r.deleteProgram(d),new Error(`Gridlines program link failed: ${a??"(no log)"}`)}return d},z=r=>{const[e,h,d,a]=r,T=a/255;return[e/255*T,h/255*T,d/255*T,T]},$=g({type:"remotion/gridlines",label:"gridlines()",documentationLink:"https://www.remotion.dev/docs/effects/gridlines",calculateKey:r=>{const e=A(r),h=e.maskToSourceAlpha?"-mask-to-source-alpha":"";return`gridlines-${e.gridSize}-${e.lineWidth}-${e.lineColor}-${e.backgroundColor}-${e.rotation}-${e.rotationX}-${e.rotationY}-${e.perspective}-${e.offsetX}-${e.offsetY}${h}`},implementations:{webgpu:x.Internals.createEffectImplementation({setup:r=>(0,E.o)(r,"gridlines"),apply:({source:r,width:e,height:h,params:d,state:a,gpuDevice:T})=>{if(!T)throw new Error("A WebGPU device is required for the gridlines effect");const u=A(d),t=(0,E.B)(a,[u.lineColor,u.backgroundColor]),F=new Float32Array([e,h,u.gridSize,u.lineWidth,u.rotation*Math.PI/180,u.rotationX*Math.PI/180,u.rotationY*Math.PI/180,u.perspective,u.offsetX,u.offsetY,u.maskToSourceAlpha?1:0,0,t[0]/255*(t[3]/255),t[1]/255*(t[3]/255),t[2]/255*(t[3]/255),t[3]/255,t[4]/255*(t[7]/255),t[5]/255*(t[7]/255),t[6]/255*(t[7]/255),t[7]/255]);(0,y.UI)({state:a,source:r,width:e,height:h,device:T,shader:l,uniformData:F})},cleanup:y.Gl}),webgl2:x.Internals.createEffectImplementation({setup:r=>{const e=r.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,preserveDrawingBuffer:!0});if(!e)throw i("gridlines effect");e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);const h=k(e,e.VERTEX_SHADER,B),d=k(e,e.FRAGMENT_SHADER,D),a=Y(e,h,d);e.deleteShader(h),e.deleteShader(d);const T=e.createVertexArray();if(!T)throw new Error("Failed to create WebGL vertex array");e.bindVertexArray(T);const u=new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),t=e.createBuffer();if(!t)throw new Error("Failed to create WebGL buffer");e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,u,e.STATIC_DRAW);const F=e.getAttribLocation(a,"aPos"),N=e.getAttribLocation(a,"aUv");e.enableVertexAttribArray(F),e.vertexAttribPointer(F,2,e.FLOAT,!1,16,0),e.enableVertexAttribArray(N),e.vertexAttribPointer(N,2,e.FLOAT,!1,16,8),e.bindVertexArray(null);const I=e.createTexture();if(!I)throw new Error("Failed to create WebGL texture");e.bindTexture(e.TEXTURE_2D,I),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.bindTexture(e.TEXTURE_2D,null);const c=document.createElement("canvas");c.width=1,c.height=1;const X=c.getContext("2d",{willReadFrequently:!0});if(!X)throw new Error("Failed to acquire 2D context for color parsing");return{gl:e,program:a,vao:T,vbo:t,texture:I,uniforms:{uSource:e.getUniformLocation(a,"uSource"),uResolution:e.getUniformLocation(a,"uResolution"),uGridSize:e.getUniformLocation(a,"uGridSize"),uLineWidth:e.getUniformLocation(a,"uLineWidth"),uLineColor:e.getUniformLocation(a,"uLineColor"),uBackgroundColor:e.getUniformLocation(a,"uBackgroundColor"),uRotation:e.getUniformLocation(a,"uRotation"),uRotationX:e.getUniformLocation(a,"uRotationX"),uRotationY:e.getUniformLocation(a,"uRotationY"),uPerspective:e.getUniformLocation(a,"uPerspective"),uOffset:e.getUniformLocation(a,"uOffset"),uMaskToSourceAlpha:e.getUniformLocation(a,"uMaskToSourceAlpha")},colorCtx:X,cachedLineColorStr:"",cachedLineColorRgba:[255,255,255,255],cachedBackgroundColorStr:"",cachedBackgroundColorRgba:[0,0,0,0]}},apply:({source:r,width:e,height:h,params:d,state:a,flipSourceY:T})=>{const u=A(d),{gl:t,program:F,vao:N,texture:I,uniforms:c}=a;a.cachedLineColorStr!==u.lineColor&&(a.cachedLineColorStr=u.lineColor,a.cachedLineColorRgba=(0,m.zp)(a.colorCtx,u.lineColor)),a.cachedBackgroundColorStr!==u.backgroundColor&&(a.cachedBackgroundColorStr=u.backgroundColor,a.cachedBackgroundColorRgba=(0,m.zp)(a.colorCtx,u.backgroundColor));const[X,V,H,J]=z(a.cachedLineColorRgba),[j,K,Z,q]=z(a.cachedBackgroundColorRgba);t.viewport(0,0,e,h),t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(F),t.bindVertexArray(N),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,I),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,r),c.uSource&&t.uniform1i(c.uSource,0),c.uResolution&&t.uniform2f(c.uResolution,e,h),c.uGridSize&&t.uniform1f(c.uGridSize,u.gridSize),c.uLineWidth&&t.uniform1f(c.uLineWidth,u.lineWidth),c.uLineColor&&t.uniform4f(c.uLineColor,X,V,H,J),c.uBackgroundColor&&t.uniform4f(c.uBackgroundColor,j,K,Z,q),c.uRotation&&t.uniform1f(c.uRotation,u.rotation*Math.PI/180),c.uRotationX&&t.uniform1f(c.uRotationX,u.rotationX*Math.PI/180),c.uRotationY&&t.uniform1f(c.uRotationY,u.rotationY*Math.PI/180),c.uPerspective&&t.uniform1f(c.uPerspective,u.perspective),c.uOffset&&t.uniform2f(c.uOffset,u.offsetX,u.offsetY),c.uMaskToSourceAlpha&&t.uniform1i(c.uMaskToSourceAlpha,u.maskToSourceAlpha?1:0),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindVertexArray(null),t.bindTexture(t.TEXTURE_2D,null),t.useProgram(null)},cleanup:({gl:r,program:e,vao:h,vbo:d,texture:a})=>{r.deleteBuffer(d),r.deleteProgram(e),r.deleteVertexArray(h),r.deleteTexture(a)}})},schema:O,validateParams:M})},4075(W,P,v){v.d(P,{b3:()=>m,c1:()=>E,db:()=>y,fX:()=>x,gu:()=>S});var y=(l,g)=>{if(l===null||typeof l!="object")throw new TypeError(`${g} effect requires a parameters object, but got ${JSON.stringify(l)}`)},E=(l,g)=>{if(typeof l!="number"||!Number.isFinite(l))throw new TypeError(`"${g}" must be a finite number, but got ${JSON.stringify(l)}`)},m=(l,g)=>{if(typeof l!="string"||l.length===0)throw new TypeError(`"${g}" must be a non-empty string, but got ${JSON.stringify(l)}`)},S=(l,g)=>{l!==void 0&&m(l,g)},x=(l,g)=>{if(l!==void 0&&typeof l!="boolean")throw new TypeError(`"${g}" must be a boolean, but got ${JSON.stringify(l)}`)}},9728(W,P,v){v.d(P,{DS:()=>x,Gl:()=>l,JR:()=>m,UI:()=>g,fH:()=>S});var y=new WeakMap,E=new WeakSet,m=({device:i,key:n,create:s})=>{if(E.has(i))throw new Error("Cannot create WebGPU resources with a lost device");let b=y.get(i);if(!b){b=new Map,y.set(i,b);const R=b;i.lost.then(()=>{E.add(i),R.clear(),y.delete(i)})}if(b.has(n))return b.get(n);const U=s();return b.set(n,U),U},S=`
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
`,x=(i,n)=>{const s=i.getContext("webgpu");if(!s)throw new Error(`WebGPU is not available for the ${n} effect`);return{context:s,label:n,resources:null}},l=i=>{i.resources?.source?.texture.destroy(),i.resources?.uniforms.destroy(),i.resources?.auxiliary?.texture.destroy(),i.resources=null,i.context.unconfigure()},g=({state:i,source:n,device:s,shader:b,uniformData:U},R=null)=>{const _=R?.sourceFilter??"linear",o=R?.auxiliaryTexture??null,p="displayWidth"in n?n.displayWidth:"videoWidth"in n?n.videoWidth:"naturalWidth"in n?n.naturalWidth:typeof n.width=="number"?n.width:n.width.baseVal.value,C="displayHeight"in n?n.displayHeight:"videoHeight"in n?n.videoHeight:"naturalHeight"in n?n.naturalHeight:typeof n.height=="number"?n.height:n.height.baseVal.value,G=Math.max(16,Math.ceil(U.byteLength/16)*16);if(i.resources&&(i.resources.device!==s||i.resources.shader!==b||i.resources.uniformBufferSize!==G||i.resources.sourceFilter!==_||(i.resources.auxiliary?.width??null)!==(o?.width??null)||(i.resources.auxiliary?.height??null)!==(o?.height??null)||(i.resources.auxiliary?.format??null)!==(o?.format??null))&&l(i),!i.resources){const L=navigator.gpu.getPreferredCanvasFormat();i.context.configure({device:s,format:L,alphaMode:"premultiplied"});const w=m({device:s,key:JSON.stringify(["single-pass",b,L,_,o?.format??null]),create:()=>{const D=s.createShaderModule({code:b,label:i.label}),k=s.createBindGroupLayout({entries:[...o?[{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:o.format==="rgba32float"?"unfilterable-float":"float"}}]:[],{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),Y=s.createRenderPipeline({label:i.label,layout:s.createPipelineLayout({bindGroupLayouts:[k]}),vertex:{module:D,entryPoint:"vertex"},fragment:{module:D,entryPoint:"fragment",targets:[{format:L}]},primitive:{topology:"triangle-list"}}),z=s.createSampler({addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",magFilter:_,minFilter:_});return{pipeline:Y,sampler:z,bindGroupLayout:k}}}),M=s.createBuffer({size:G,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),B=o?{texture:s.createTexture({size:[o.width,o.height],format:o.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),width:o.width,height:o.height,format:o.format,uploadedData:null}:null;i.resources={device:s,shader:b,uniformBufferSize:G,sourceFilter:_,auxiliary:B,pipeline:w.pipeline,uniforms:M,sampler:w.sampler,bindGroupLayout:w.bindGroupLayout,source:null}}const{resources:f}=i;if(f.source&&(f.source.width!==p||f.source.height!==C)&&(f.source.texture.destroy(),f.source=null),!f.source){const L=s.createTexture({size:[p,C],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),w=s.createBindGroup({layout:f.bindGroupLayout,entries:[...f.auxiliary?[{binding:3,resource:f.auxiliary.texture.createView()}]:[],{binding:0,resource:L.createView()},{binding:1,resource:f.sampler},{binding:2,resource:{buffer:f.uniforms}}]});f.source={texture:L,bindGroup:w,width:p,height:C}}o&&f.auxiliary&&f.auxiliary.uploadedData!==o.data&&(s.queue.writeTexture({texture:f.auxiliary.texture},o.data,{bytesPerRow:o.width*4*o.data.BYTES_PER_ELEMENT},[o.width,o.height]),f.auxiliary.uploadedData=o.data),s.queue.copyExternalImageToTexture({source:n},{texture:f.source.texture,premultipliedAlpha:!0},[p,C]),s.queue.writeBuffer(f.uniforms,0,U);const O=s.createCommandEncoder(),A=O.beginRenderPass({colorAttachments:[{view:i.context.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});A.setPipeline(f.pipeline),A.setBindGroup(0,f.source.bindGroup),A.draw(3),A.end(),s.queue.submit([O.finish()])}},7525(W,P,v){v.d(P,{B:()=>S,o:()=>m});var y=v(9728),E=v(8197),m=(x,l)=>{const g=document.createElement("canvas");g.width=1,g.height=1;const i=g.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("Failed to acquire 2D context for color parsing");return{...(0,y.DS)(x,l),colorContext:i,colors:null}},S=(x,l)=>{const g=JSON.stringify(l);if(x.colors?.key===g)return x.colors.data;const i=new Uint8Array(l.length*4);for(let n=0;n<l.length;n++)i.set((0,E.zp)(x.colorContext,l[n]),n*4);return x.colors={key:g,data:i},i}},8197(W,P,v){v.d(P,{$j:()=>m,FC:()=>n,HQ:()=>x,J:()=>g,Oj:()=>R,PQ:()=>E,XP:()=>b,Xb:()=>i,cz:()=>U,n7:()=>S,y0:()=>l,yk:()=>s,zp:()=>_});var y=v(4075),E=1,m=0,S=0,x={type:"number",min:0,max:1,step:.01,default:E,description:"Amount",hiddenFromList:!1},l={type:"number",min:0,step:.01,default:E,description:"Amount",hiddenFromList:!1},g={type:"number",min:-1,max:1,step:.01,default:m,description:"Amount",hiddenFromList:!1},i={type:"rotation-degrees",step:1,default:S,description:"Degrees"},n=(o,p)=>{o!==void 0&&(0,y.c1)(o,p)},s=(o,p)=>{if(o<0)throw new TypeError(`"${p}" must be >= 0, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${p}" must be <= 1, but got ${JSON.stringify(o)}`)},b=(o,p)=>{if(o<0)throw new TypeError(`"${p}" must be >= 0, but got ${JSON.stringify(o)}`)},U=(o,p)=>{if(o<-1)throw new TypeError(`"${p}" must be >= -1, but got ${JSON.stringify(o)}`);if(o>1)throw new TypeError(`"${p}" must be <= 1, but got ${JSON.stringify(o)}`)},R=o=>Math.max(0,Math.min(255,o)),_=(o,p)=>{o.clearRect(0,0,1,1),o.fillStyle=p,o.fillRect(0,0,1,1);const{data:C}=o.getImageData(0,0,1,1);return[C[0],C[1],C[2],C[3]]}}}]);
