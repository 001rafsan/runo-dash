import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{$ as t,$n as n,A as r,At as i,B as a,Bt as o,C as s,Cn as c,Ct as l,D as u,Dn as d,Dt as f,En as p,Et as m,F as h,Fn as g,Ft as _,G as v,Gn as y,Gt as b,H as x,Hn as S,I as C,In as w,It as T,J as E,Jn as D,K as O,Kn as k,L as A,Ln as j,Lt as ee,M,Mt as te,N as ne,Nt as re,O as N,On as ie,Ot as P,P as ae,Pn as oe,Pt as se,Q as F,Qn as ce,R as le,Rn as ue,Rt as de,S as fe,Sn as pe,St as I,T as me,Tn as he,Tt as L,U as ge,Un as _e,V as et,Vn as tt,W as nt,Wn as rt,Wt as it,X as at,Xn as ot,Y as st,Z as ct,_ as lt,_r as ut,_t as dt,a as ft,ar as pt,b as mt,bt as ht,c as R,cr as gt,ct as _t,d as en,dr as z,dt as B,er as tn,et as nn,f as V,fr as H,ft as rn,g as an,gr as on,gt as sn,h as cn,hr as ln,ht as un,i as dn,ir as fn,it as pn,jt as mn,k as hn,kn as gn,kt as _n,l as er,lr as tr,lt as nr,m as rr,mr as ir,mt as ar,n as or,nr as sr,nt as cr,o as U,or as lr,ot as ur,p as dr,pr as fr,pt as pr,q as mr,qn as hr,r as gr,rr as _r,rt as ei,s as ti,sr as ni,st as ri,t as ii,tr as ai,tt as oi,u as si,ur as ci,v as li,vr as ui,vt as di,w as fi,wn as pi,wt as mi,x as hi,xn as gi,xt as W,y as _i,yr as ea,yt as ta,z as na,zn as ra}from"./guard-C-zGxEbM.js";var ia={classic:{L:30,chase:-4,step:2,fast:7,fruit:0},quick:{L:22,chase:-3,step:2,fast:5,fruit:1}},aa=[0,2,3,4],oa={log:{name:`গুঁড়ি`,w:1},vine:{name:`লতা`,w:1},gap:{name:`নালা`,w:2},rock:{name:`পাথর`},fruit:{name:`ফল`}},sa=[``,`হাঁটো`,`দৌড়াও`,`ছুট`],ca=class e{constructor({n:e=2,rnd:t=Math.random,rules:n=`classic`}={}){e=Math.max(2,Math.min(4,e|0));let r=ia[n]||ia.classic,i=r.L;Object.assign(this,{n:e,rnd:t,rules:n,L:i,chase:r.chase,step:r.step,fast:r.fast,round:1,over:!1,winner:-1,winners:[],gained:0,prize:0,phase:`run`,die:0,last:null}),this.track=[...Array(i+1)].map((e,n)=>{let r=[``,``,``];if(n<2||n>=i)return r;let a=!1;for(let e=0;e<3;e++){let n=t();n<.11&&!a?(r[e]=`rock`,a=!0):n<.26?r[e]=`log`:n<.39?r[e]=`vine`:n<.46?r[e]=`gap`:n<.56&&(r[e]=`fruit`)}return r});for(let e=3;e<i;e++)for(let t=0;t<3;t++)this.track[e][t]===`rock`&&this.track[e-1].includes(`rock`)&&(this.track[e][t]=`log`);this.lane=[1,0,2,1].slice(0,e),this.pos=Array(e).fill(0),this.alive=Array(e).fill(!0),this.fruit=Array(e).fill(r.fruit),this.falls=Array(e).fill(0),this.home=Array(e).fill(!1),this.ate=[...Array(e)].map(()=>[]),this.turn=Math.floor(t()*e),this.first=this.turn}cell(e,t){return e>this.L?``:this.track[e][t]}plan(e,t,n){let r=this.lane[e]+t;if(r<0||r>2||n<1||n>3)return null;let i=this.pos[e];if(t&&this.cell(i,r)===`rock`)return null;let a=i,o=[],s=[];for(let t=i+1;t<=Math.min(this.L,i+n);t++){let n=this.cell(t,r);if(n===`rock`)break;a=t,oa[n]?.w&&o.push(t),n===`fruit`&&!this.ate[e].includes(t*3+r)&&s.push(t)}if(a===i&&!t)return null;let c=o.reduce((e,t)=>e+oa[this.cell(t,r)].w,0),l=o.length?Math.min(6,aa[n]+c-1):0;return{l:r,to:a,hard:o,fruit:s,need:l}}moves(){if(this.over)return[];let e=this.turn,t=[];for(let n of[-1,0,1])for(let r of[1,2,3]){let i=this.plan(e,n,r);i&&!t.some(t=>t.d===n&&this.plan(e,t.d,t.k).to===i.to&&t.k<r)&&t.push({t:`run`,d:n,k:r})}return t.length?t:[{t:`run`,d:0,k:0}]}act(e,t){if(this.over||e!==this.turn||!t||t.t!==`run`||!this.moves().some(e=>e.d===t.d&&e.k===t.k))return!1;let n={t:`run`,d:t.d,k:t.k,from:this.pos[e],lane0:this.lane[e]};if(t.k===0)n.to=this.pos[e],n.stuck=!0;else{let r=this.plan(e,t.d,t.k);this.lane[e]=r.l,n.lane=r.l,n.need=r.need;let i=r.to;if(r.hard.length){let t=1+Math.floor(this.rnd()*6);this.die=t,n.die=t,t<r.need&&t!==6&&(this.fruit[e]>0?(this.fruit[e]--,n.saved=!0):(i=r.hard[0]-1,n.fell=!0,this.falls[e]++))}let a=0;for(let t of r.fruit){let n=t*3+r.l;t<=i&&!this.ate[e].includes(n)&&(this.ate[e].push(n),this.fruit[e]++,a++)}a&&(n.fruit=a),n.to=i,this.pos[e]=i}return this.last={p:e,...n},this.pos[e]>=this.L&&(this.home[e]=!0,n.home=!0),this.pass(n),n}pass(e){let t=this.turn,n=()=>{(t=(t+1)%this.n)===this.first&&this.endRound(e)};if(n(),!this.over){for(;!this.alive[t];)if(n(),this.over)return;this.turn=t}}endRound(e){this.round++;let t=this.step+ +(this.round>this.fast);this.chase+=t,e.chase=this.chase;let n=[...Array(this.n).keys()].filter(e=>this.home[e]);if(n.length){let t=Math.max(...n.map(e=>this.fruit[e]));this.finish(n.filter(e=>this.fruit[e]===t)),e.end=!0;return}let r=[];for(let e=0;e<this.n;e++)this.alive[e]&&this.pos[e]<=this.chase&&(this.alive[e]=!1,r.push(e));r.length&&(e.caught=r);let i=[...Array(this.n).keys()].filter(e=>this.alive[e]);if(i.length===1&&this.n>1)this.finish(i),e.end=!0;else if(!i.length){let t=Math.max(...this.pos);this.finish([...Array(this.n).keys()].filter(e=>this.pos[e]===t)),e.end=!0}}finish(e){this.phase=`over`,this.over=!0,this.winners=e,this.winner=e[0],this.turn=this.winner,this.gained=30+this.pos[this.winner]+this.fruit[this.winner]*2,this.prize=this.gained}snapshot(){let{rnd:e,...t}=this;return JSON.parse(JSON.stringify(t))}static fromSnapshot(t,n=Math.random){let r=Object.create(e.prototype);return Object.assign(r,JSON.parse(JSON.stringify(t)),{rnd:n}),r}},la=e=>ca.fromSnapshot(e);function ua(e,t,n){let r=e.plan(t,n.d,n.k);return!r||!r.hard.length?1:Math.max(1,7-r.need)/6}function da(e,t=Math.random){if(e.over)return null;let n=e.turn;e.pos[n]-e.chase;let r=e.step+ +(e.round+1>e.fast),i=null,a=-1/0;for(let o of e.moves()){if(!o.k)return o;let s=e.plan(n,o.d,o.k),c=ua(e,n,o),l=s.hard.length?s.hard[0]-1:s.to,u=s.to-e.pos[n],d=l-e.pos[n],f=e.fruit[n]>0,p=f&&s.hard.length?u-.9:c*u+(1-c)*d,m=e.pos[n]+(f?u:c*u+(1-c)*d)-(e.chase+r);m<1&&(p-=(1-m)*2.5),!f&&1-c&&l-(e.chase+r)<1&&(p-=(1-c)*6),p+=s.fruit.length*.6+(s.to>=e.L?50:0),e.cell(s.to+1,s.l)===`rock`&&(p-=.4),(p+=t()*.3)>a&&(a=p,i=o)}return i}var fa={id:`dash`,min:2,max:4,modes:[2,3,4],mode:2},pa=[`classic`,`quick`],ma=({n:e,rnd:t,rules:n})=>new ca({n:e,rnd:t,rules:n});function ha(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ga(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},_a=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new et(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new N(5,5,5),i=new j({name:`CubemapFromEquirect`,uniforms:gt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=pr),new na(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},eo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new na(1,10,null),this._boxMesh=new W(new N(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=io(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ro(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=io(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ro(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function to(e,t,n){return new _a(e,{minFilter:ar,generateMipmaps:t,type:ri,colorSpace:sn,depthBuffer:n})}function no(e,t,n){return new j({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ro(e){return no(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function io(e){return no(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ao=256,oo=256,so=512,co=class{constructor(e){this._cubeMapGenerator=new eo(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(H(6/i),16),ao),o=Math.min(2*a,oo),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=to(a,!1,!1),n.texture.minFilter=pr);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lo());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(H(n),oo),so);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=to(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function lo(){return no(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var K={common:{diffuse:{value:new C(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ta},alphaMap:{value:null},alphaMapTransform:{value:new ta},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ta}},envmap:{envMap:{value:null},envMapRotation:{value:new ta},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ta}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ta}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ta},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ta},normalScale:{value:new sr(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ta},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ta}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ta}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ta}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new C(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new C(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ta},alphaTest:{value:0},uvTransform:{value:new ta}},sprite:{diffuse:{value:new C(0xffffff)},opacity:{value:1},center:{value:new sr(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ta},alphaMap:{value:null},alphaMapTransform:{value:new ta},alphaTest:{value:0}}},uo={basic:{uniforms:on([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:on([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new C(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:on([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new C(0)},specular:{value:new C(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:on([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new C(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:on([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new C(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:on([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:on([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:on([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:on([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:on([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:on([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new ta},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ta}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:on([K.common,K.displacementmap,{referencePosition:{value:new _r},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:on([K.lights,K.fog,{color:{value:new C(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};uo.physical={uniforms:on([uo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ta},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ta},clearcoatNormalScale:{value:new sr(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ta},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ta},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ta},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ta},sheen:{value:0},sheenColor:{value:new C(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ta},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ta},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ta},transmissionSamplerSize:{value:new sr},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ta},attenuationDistance:{value:0},attenuationColor:{value:new C(0)},specularColor:{value:new C(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ta},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ta},anisotropyVector:{value:new sr},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ta}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var fo={r:0,b:0,g:0},po=new ht,mo=new ta;mo.set(-1,0,0,0,1,0,0,0,1);function ho(e,t,n,r,i,a){let o=new C(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?v(e):t.get(n)}return n}function v(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new co(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function y(t,r){t.getRGB(fo,ir(e)),n.buffers.color.setClear(fo.r,fo.g,fo.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:function(t){let r=!1,i=h(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new N(1,1,1),new j({name:`BackgroundCubeMaterial`,uniforms:gt(uo.backgroundCube.uniforms),vertexShader:uo.backgroundCube.vertexShader,fragmentShader:uo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(po.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mo),l.material.toneMapped=A.getTransfer(i.colorSpace)!==g,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new _(2,2),new j({name:`BackgroundMaterial`,uniforms:gt(uo.background.uniforms),vertexShader:uo.background.vertexShader,fragmentShader:uo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=A.getTransfer(i.colorSpace)!==g,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function go(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function _o(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function es(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(ui(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&ui(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&ui(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ts(e){let t=this,n=null,r=0,i=!1,a=!1,o=new se,s=new ta,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ns=256,rs=3,is=20,as=256,os=16,ss=3,cs=new _r,ls=new C,us=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eo(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ls));let h=new na(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ns,H(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ns:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=to(e,!1,!1),n=Math.log2(e)-rs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=to(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ds(),this._integrationMaterial=fs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/os);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ss)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(as*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ps());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ds(){return no(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${as}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fs(){return no(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:os}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ps(){return no(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${is}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ms(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new _a(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new us(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new us(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ea(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?k:y)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _s(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ec(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function tc(e,t,n){let r=new WeakMap,i=new fn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new nt(h,p,m,u);g.type=oi,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new sr(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function nc(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ic(e,t,n,i,a,o){let s=new lr(t,n,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=null,f=new r;f.setAttribute(`position`,new nn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new nn([0,2,0,0,2,0],2));let p=new c({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new W(f,p),h=new te(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){s.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=s.width,n=s.height;x.length>0&&l===null&&(l=new lr(t,n,{type:ri,depthBuffer:!1,stencilBuffer:!1}),u=new lr(t,n,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&d===null&&(d=new E(t,n),o===!0&&(d.format=mr,d.type=ot)),s.dispose(),s.depthTexture=r?d:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(s),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=s,i=l;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===l?u:l))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},A.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=rc[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}var ac=new S,oc=new E(1,1),sc=new a(1),cc=new nt,lc=new ge,uc=new et,dc=[],fc=[],pc=new Float32Array(16),mc=new Float32Array(9),hc=new Float32Array(4);function gc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dc[i];if(a===void 0&&(a=new Float32Array(i),dc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _c(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function el(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tl(e,t){let n=fc[t];n===void 0&&(n=new Int32Array(t),fc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_c(n,t))return;e.uniform2fv(this.addr,t),el(n,t)}}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_c(n,t))return;e.uniform3fv(this.addr,t),el(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_c(n,t))return;e.uniform4fv(this.addr,t),el(n,t)}}function ol(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_c(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),el(n,t)}else{if(_c(n,r))return;hc.set(r),e.uniformMatrix2fv(this.addr,!1,hc),el(n,r)}}function sl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_c(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),el(n,t)}else{if(_c(n,r))return;mc.set(r),e.uniformMatrix3fv(this.addr,!1,mc),el(n,r)}}function cl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_c(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),el(n,t)}else{if(_c(n,r))return;pc.set(r),e.uniformMatrix4fv(this.addr,!1,pc),el(n,r)}}function ll(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_c(n,t))return;e.uniform2iv(this.addr,t),el(n,t)}}function dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_c(n,t))return;e.uniform3iv(this.addr,t),el(n,t)}}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_c(n,t))return;e.uniform4iv(this.addr,t),el(n,t)}}function pl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_c(n,t))return;e.uniform2uiv(this.addr,t),el(n,t)}}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_c(n,t))return;e.uniform3uiv(this.addr,t),el(n,t)}}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_c(n,t))return;e.uniform4uiv(this.addr,t),el(n,t)}}function _l(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function eu(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_l(oc):ac,n.setTexture2D(t||a,i)}function tu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lc,i)}function nu(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_l(sc):uc,n.setTextureCube(t||a,i)}function ru(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cc,i)}function iu(e){switch(e){case 5126:return nl;case 35664:return rl;case 35665:return il;case 35666:return al;case 35674:return ol;case 35675:return sl;case 35676:return cl;case 5124:case 35670:return ll;case 35667:case 35671:return ul;case 35668:case 35672:return dl;case 35669:case 35673:return fl;case 5125:return pl;case 36294:return ml;case 36295:return hl;case 36296:return gl;case 35678:case 36198:case 36298:case 36306:case 35682:return eu;case 35679:case 36299:case 36307:return tu;case 35680:case 36300:case 36308:case 36293:return nu;case 36289:case 36303:case 36311:case 36292:return ru}}function au(e,t){e.uniform1fv(this.addr,t)}function ou(e,t){let n=gc(t,this.size,2);e.uniform2fv(this.addr,n)}function su(e,t){let n=gc(t,this.size,3);e.uniform3fv(this.addr,n)}function cu(e,t){let n=gc(t,this.size,4);e.uniform4fv(this.addr,n)}function lu(e,t){let n=gc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uu(e,t){let n=gc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function du(e,t){let n=gc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fu(e,t){e.uniform1iv(this.addr,t)}function pu(e,t){e.uniform2iv(this.addr,t)}function mu(e,t){e.uniform3iv(this.addr,t)}function hu(e,t){e.uniform4iv(this.addr,t)}function gu(e,t){e.uniform1uiv(this.addr,t)}function _u(e,t){e.uniform2uiv(this.addr,t)}function ed(e,t){e.uniform3uiv(this.addr,t)}function td(e,t){e.uniform4uiv(this.addr,t)}function nd(e,t,n){let r=this.cache,i=t.length,a=tl(n,i),o;_c(r,a)||(e.uniform1iv(this.addr,a),el(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_l(oc):ac;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function rd(e,t,n){let r=this.cache,i=t.length,a=tl(n,i);_c(r,a)||(e.uniform1iv(this.addr,a),el(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lc,a[e])}function id(e,t,n){let r=this.cache,i=t.length,a=tl(n,i),o;_c(r,a)||(e.uniform1iv(this.addr,a),el(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_l(sc):uc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ad(e,t,n){let r=this.cache,i=t.length,a=tl(n,i);_c(r,a)||(e.uniform1iv(this.addr,a),el(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cc,a[e])}function od(e){switch(e){case 5126:return au;case 35664:return ou;case 35665:return su;case 35666:return cu;case 35674:return lu;case 35675:return uu;case 35676:return du;case 5124:case 35670:return fu;case 35667:case 35671:return pu;case 35668:case 35672:return mu;case 35669:case 35673:return hu;case 5125:return gu;case 36294:return _u;case 36295:return ed;case 36296:return td;case 35678:case 36198:case 36298:case 36306:case 35682:return nd;case 35679:case 36299:case 36307:return rd;case 35680:case 36300:case 36308:case 36293:return id;case 36289:case 36303:case 36311:case 36292:return ad}}var sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iu(t.type)}},cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=od(t.type)}},ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ud=/(\w+)(\])?(\[|\.)?/g;function dd(e,t){e.seq.push(t),e.map[t.id]=t}function fd(e,t,n){let r=e.name,i=r.length;for(ud.lastIndex=0;;){let a=ud.exec(r),o=ud.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){dd(n,l===void 0?new sd(s,e,t):new cd(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ld(s),dd(n,e)),n=e}}}var pd=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fd(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function md(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hd=37297,gd=0;function _d(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ef=new ta;function tf(e){A._getMatrix(ef,A.workingColorSpace,e);let t=`mat3( ${ef.elements.map(e=>e.toFixed(4))} )`;switch(A.getTransfer(e)){case dt:return[t,`LinearTransferOETF`];case g:return[t,`sRGBTransferOETF`];default:return ui(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function nf(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_d(e.getShaderSource(t),r)}return i}var rf={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},af=new _r;function of(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function sf(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function cf(e){return e!==``}function lf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var df=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(e){return e.replace(df,pf)}function pf(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ff(n)}var mf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(e){return e.replace(mf,gf)}function gf(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _f(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ep={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},tp={302:`ENVMAP_MODE_REFRACTION`},np={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function rp(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ep[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:tp[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:np[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cf).join(`
`),p=of(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cf).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cf).join(`
`)).length>0&&(g+=`
`)):(h=[_f(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cf).join(`
`),g=[_f(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=rf[t];return n===void 0?(ui(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=tf(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(A.getLuminanceCoefficients(af),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${af.x.toFixed(4)}, ${af.y.toFixed(4)}, ${af.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cf).join(`
`)),o=ff(o),o=lf(o,n),o=uf(o,n),s=ff(s),s=lf(s,n),s=uf(s,n),o=hf(o),s=hf(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=md(i,i.VERTEX_SHADER,v),x=md(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=nf(i,b,`vertex`),n=nf(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):ui(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new pd(i,m),w=sf(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,hd)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gd++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ip=0,ap=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new op(e),t.set(e,n)),n}},op=class{constructor(e){this.id=ip++,this.code=e,this.usedTimes=0}};function sp(e,t,n,r,i,a){let o=new rn,s=new ap,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&ui(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,j;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=uo[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,j=t.id}let ee=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,re=!!i.map,N=!!i.matcap,ie=!!x,P=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,I=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,L=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,et=fe&&!!i.anisotropyMap,tt=pe&&!!i.clearcoatMap,nt=pe&&!!i.clearcoatNormalMap,rt=pe&&!!i.clearcoatRoughnessMap,it=I&&!!i.diffuseRoughnessMap,at=L&&!!i.iridescenceMap,ot=L&&!!i.iridescenceThicknessMap,st=ge&&!!i.sheenColorMap,ct=ge&&!!i.sheenRoughnessMap,lt=!!i.specularMap,ut=!!i.specularColorMap,dt=!!i.specularIntensityMap,ft=_e&&!!i.transmissionMap,pt=_e&&!!i.thicknessMap,mt=!!i.gradientMap,ht=!!i.alphaMap,R=i.alphaTest>0,gt=!!i.alphaHash,_t=!!i.extensions,en=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(en=e.toneMapping);let z=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:A.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:N,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:P,envMapMaxLod:P?z.length-1:null,envMapSize:P?z[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:F,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:et,clearcoat:pe,clearcoatMap:tt,clearcoatNormalMap:nt,clearcoatRoughnessMap:rt,diffuseRoughness:I,diffuseRoughnessMap:it,dispersion:me,retroreflection:he,iridescence:L,iridescenceMap:at,iridescenceThicknessMap:ot,sheen:ge,sheenColorMap:st,sheenRoughnessMap:ct,specularMap:lt,specularColorMap:ut,specularIntensityMap:dt,transmission:_e,transmissionMap:ft,thicknessMap:pt,gradientMap:mt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ht,alphaTest:R,alphaHash:gt,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:et&&p(i.anisotropyMap.channel),clearcoatMapUv:tt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:nt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:at&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:st&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ct&&p(i.sheenRoughnessMap.channel),specularMapUv:lt&&p(i.specularMap.channel),specularColorMapUv:ut&&p(i.specularColorMap.channel),specularIntensityMapUv:dt&&p(i.specularIntensityMap.channel),transmissionMapUv:ft&&p(i.transmissionMap.channel),thicknessMapUv:pt&&p(i.thicknessMap.channel),alphaMapUv:ht&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||ht),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:en,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&A.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&A.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:_t&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(_t&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=uo[t];n=hr.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new rp(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function cp(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function lp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function up(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dp(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||lp),r.length>1&&r.sort(t||up),i.length>1&&i.sort(t||up)}}}function fp(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new dp,e.set(t,[i])):n>=r.length?(i=new dp,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function pp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new _r,color:new C};break;case`SpotLight`:n={position:new _r,direction:new _r,color:new C,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new _r,color:new C,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new _r,skyColor:new C,groundColor:new C};break;case`RectAreaLight`:n={color:new C,position:new _r,halfWidth:new _r,halfHeight:new _r}}return e[t.id]=n,n}}}function mp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new sr};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new sr,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var hp=0;function gp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _p(e){let t=new pp,n=mp(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new _r,a=new ht,o=new ht;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(gp);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=hp++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function em(e){let t=new _p(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function tm(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new em(e),t.set(n,[a])):r>=i.length?(a=new em(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,im=[new _r(1,0,0),new _r(-1,0,0),new _r(0,1,0),new _r(0,-1,0),new _r(0,0,1),new _r(0,0,-1)],am=[new _r(0,-1,0),new _r(0,-1,0),new _r(0,0,1),new _r(0,0,-1),new _r(0,-1,0),new _r(0,-1,0)],om=new ht,sm=new _r,cm=new _r;function lm(e,t,n){let i=new ei,o=new sr,s=new sr,c=new fn,u=new l,d=new mi,f={},p=n.maxTextureSize,m={0:1,1:0,2:2},h=new j({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new sr},radius:{value:4}},vertexShader:nm,fragmentShader:rm}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new r;_.setAttribute(`position`,new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new W(_,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,r){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(ui(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=b!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],d=u.shadow;if(d===void 0){ui(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;o.copy(d.mapSize);let h=d.getFrameExtents();o.multiply(h),s.copy(d.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(s.x=Math.floor(p/h.x),o.x=s.x*h.x,d.mapSize.x=s.x),o.y>p&&(s.y=Math.floor(p/h.y),o.y=s.y*h.y,d.mapSize.y=s.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(u.isPointLight){ui(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new lr(o.x,o.y,{format:gi,type:ri,minFilter:pr,magFilter:pr,generateMipmaps:!1}),d.map.texture.name=u.name+`.shadowMap`,d.map.depthTexture=new E(o.x,o.y,oi),d.map.depthTexture.name=u.name+`.shadowMapDepth`,d.map.depthTexture.format=O,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P}else u.isPointLight?(d.map=new _a(o.x),d.map.depthTexture=new a(o.x,ce)):(d.map=new lr(o.x,o.y),d.map.depthTexture=new E(o.x,o.y,ce)),d.map.depthTexture.name=u.name+`.shadowMap`,d.map.depthTexture.format=O,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=pr,d.map.depthTexture.magFilter=pr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==o.x||d.map.height!==o.y)&&d.map.setSize(o.x,o.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();u.isPointLight!==!0&&d.updateMatrices(u,r);let v=d.camera.layers.mask&0xfffffffe?d.camera.layers:r.layers;for(let t=0;t<_;t++){let a=d.getCamera(t);if(u.isPointLight){let e=d.camera,n=d.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),sm.setFromMatrixPosition(u.matrixWorld),e.position.copy(sm),cm.copy(e.position),cm.add(im[t]),e.up.copy(am[t]),e.lookAt(cm),e.updateMatrixWorld(),n.makeTranslation(-sm.x,-sm.y,-sm.z),om.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(om,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),f.viewport(c)}i=d.getFrustum(t),C(n,r,a,u,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&x(d,r),d.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(l,u,d)};function x(n,r){let i=t.update(v);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(o.x,o.y,{format:gi,type:ri}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,h,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,g,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:u,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)C(l[e],r,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function um(e,t){let n=new function(){let t=!1,n=new fn,r=null,i=new fn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ie[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new C(0,0,0),S=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ee=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),j=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(M)[1]),j=ee>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),P=new fn().fromArray(re),ae=new fn().fromArray(N);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),F(e.CULL_FACE),de(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==w){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,w=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,w=!1}function fe(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function pe(t){t===0?ce(e.CULL_FACE):(F(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function I(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),I(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:I,setScissorTest:function(t){t?F(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+A-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,ne={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new C(0,0,0),S=0,w=!1,T=null,E=null,D=null,O=null,k=null,P.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function dm(e,t,n,r,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new sr,p=new WeakMap,m=new Set,g,_=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):ci(`canvas`)}function S(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=x(n,a));let o=t?x(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),ui(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&ui(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];ui(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||ui(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?dt:A.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,ui(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),y.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function ee(e){te(e.target)}function M(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,ee),j(e),re(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function ne(e){e.removeEventListener(`dispose`,M),j(e),ie(e)}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=_.get(i);delete a[n.__cacheKey],s.memory.textures--}function ie(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let ae=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)ui(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)ui(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function F(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[d]:e.REPEAT,[h]:e.CLAMP_TO_EDGE,[f]:e.MIRRORED_REPEAT},le={[P]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[_n]:e.NEAREST_MIPMAP_LINEAR,[pr]:e.LINEAR,[un]:e.LINEAR_MIPMAP_NEAREST,[ar]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&ea(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=P,c=c!==1003&&c!==1006&&o.mipmaps.length>0?i:P),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,a.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),k(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=oe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function I(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,i,s){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,i),u=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=A.getPrimaries(A.workingColorSpace),r=i.colorSpace===``?null:A.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=S(i.image,!1,a.maxTextureSize);r=it(i,r);let f=o.convert(i.format,i.colorSpace),p=o.convert(i.type),h=E(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(c,i);let g,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||l===!0,b=u.dataReady,x=O(i,r);if(i.isDepthTexture)h=D(i.format===mr,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,f,p,g.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height),b&&I(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(g=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=fr(g.width,g.height,i.format,i.type);for(let a of i.layerUpdates){let i=g.data.subarray(a*r/g.data.BYTES_PER_ELEMENT,(a+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,g.width,g.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else ui(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,f,p,g.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,f,p,g.data):f===null?ui(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=fr(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),m.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=at(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,g):n.texImage2D(e.TEXTURE_2D,t,h,f,p,g);i.generateMipmaps=!1}else if(v){if(y){let t=at(r);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,h,f,p,r);C(i)&&i.mipmapsAutoUpdate===!0&&w(c),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,s){if(i.image.length!==6)return;let c=fe(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=A.getPrimaries(A.workingColorSpace),r=i.colorSpace===``?null:A.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=S(i.image[e],!0,a.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=it(i,m[e]);let h=m[0],g=o.convert(i.format,i.colorSpace),_=o.convert(i.type),v=E(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,T=O(i,h),k;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=D(i.format===mr,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let a=k[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?ui(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(k=i.mipmaps,y&&b){k.length>0&&T++;let t=at(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}C(i)&&i.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function L(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=E(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),rt(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,nt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=E(a.internalFormat,s,l,a.normalized,a.colorSpace);rt(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?F(i.depthTexture,0):se(i.depthTexture,0);let u=s.__webglTexture,d=nt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)rt(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)rt(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(a.maxSamples,e.samples)}function rt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(A.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&ui(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=ae;return e>=a.maxTextures&&ui(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=F,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&L(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&et(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,M),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&rt(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)L(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else L(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),de(c,o),L(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),C(o)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)L(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else L(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=L,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}v.clear(),m.clear()}}function fm(e,t){return{convert:function(n,r=``){let i,a=A.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new F(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new j({vertexShader:pm,fragmentShader:mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new _(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gm=class extends ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,c=1,l=null,d=null,f=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new hm,v={},y=t.getContextAttributes(),b=null,x=null,S=[],C=[],w=new sr,T=null,k=null,A=new re;A.viewport=new fn;let j=new re;j.viewport=new fn;let ee=[A,j],M=new u,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new ni,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new ni,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new ni,S[e]=t),t.getHandSpace()};function N(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}te=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),m=null,p=null,f=null,r=null,x=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&ui(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&ui(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(o){if((r=o)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,P),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?mr:O,a=y.stencil?ot:ce);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(s),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new lr(p.textureWidth,p.textureHeight,{format:it,type:D,depthTexture:new E(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new lr(m.framebufferWidth,m.framebufferHeight,{format:it,type:D,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(s),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=A.near=t,M.far=j.far=A.far=n,(te!==M.near||ne!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),te=M.near,ne=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=o*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(p!==null||m!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,le=new ha;le.setAnimationLoop(function(t,i){if(d=i.getViewerPose(l||a),h=i,d!==null){let t=d.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ee[n];o===void 0&&(o=new re,o.layers.enable(n),o.viewport=new fn,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new F,v[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},_m=new ht,eh=new ta;eh.set(-1,0,0,0,1,0,0,0,1);function th(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_m.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(eh),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ir(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function nh(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?ui(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):ui(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var rh=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ih=null;function ah(){return ih===null&&(ih=new v(rh,16,16,gi,ri),ih.name=`DFG_LUT`,ih.minFilter=pr,ih.magFilter=pr,ih.wrapS=h,ih.wrapT=h,ih.generateMipmaps=!1,ih.needsUpdate=!0),ih}var oh=class{constructor(e={}){let{canvas:t=tr(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=D}=e;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=r.getContextAttributes().alpha}else h=o;let g=m,_=new Set([b,pe,p]),v=new Set([D,ce,ai,ot,n,tn]),y=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,E=[],O=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ee=!1,M=null,te=null,ne=null,re=null;this._outputColorSpace=oe;let N=0,ie=0,P=null,ae=-1,se=null,F=new fn,le=new fn,ue=null,de=new C(0),fe=0,I=t.width,me=t.height,he=1,L=null,ge=null,_e=new fn(0,0,I,me),et=new fn(0,0,I,me),tt=!1,nt=new ei,rt=new pn,it=!1,at=!1,st=new ht,ct=new _r,lt=new fn,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function mt(){return P===null?he:1}let R=r;function gt(e,n){return t.getContext(e,n)}let _t,en,B,nn,V,H,rn,an,on,sn,cn,un,dn,mn,hn,gn,_n,er,nr,rr,ir,or,sr;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ur,!1),t.addEventListener(`webglcontextrestored`,dr,!1),t.addEventListener(`webglcontextcreationerror`,fr,!1),R===null){let t=`webgl2`;if((R=gt(t,e))===null)throw gt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cr()}catch(e){throw t.removeEventListener(`webglcontextlost`,ur,!1),t.removeEventListener(`webglcontextrestored`,dr,!1),t.removeEventListener(`webglcontextcreationerror`,fr,!1),z(`WebGLRenderer: `+e.message),e}function cr(){_t=new hs(R),_t.init(),ir=new fm(R,_t),en=new es(R,_t,e,ir),B=new um(R,_t),en.reversedDepthBuffer&&f&&B.buffers.depth.setReversed(!0),te=R.createFramebuffer(),ne=R.createFramebuffer(),re=R.createFramebuffer(),nn=new ec(R),V=new cp,H=new dm(R,_t,B,V,en,ir,nn),rn=new ms(j),an=new ga(R),or=new go(R,an),on=new gs(R,an,nn,or),sn=new nc(R,on,an,or,nn),er=new tc(R,en,H),hn=new ts(V),cn=new sp(j,rn,_t,en,or,hn),un=new th(j,V),dn=new fp,mn=new tm(_t),_n=new ho(j,rn,B,sn,h,c),gn=new lm(j,sn,en),sr=new nh(R,nn,en,B),nr=new _o(R,_t,nn),rr=new _s(R,_t,nn),nn.programs=cn.programs,j.capabilities=en,j.extensions=_t,j.properties=V,j.renderLists=dn,j.shadowMap=gn,j.state=B,j.info=nn}g!==1009&&(k=new ic(g,t.width,t.height,s,i,a));let U=new gm(j,R);this.xr=U,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&e!==he&&(he=e,this.setSize(I,me,!1))},this.getSize=function(e){return e.set(I,me)},this.setSize=function(e,n,r=!0){U.isPresenting?ui(`WebGLRenderer: Can't change size while VR device is presenting.`):(I=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(I*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){I=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){ui(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),B.viewport(F.copy(_e).multiplyScalar(mt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),B.scissor(le.copy(et).multiplyScalar(mt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){B.setScissorTest(tt=e)},this.setOpaqueSort=function(e){L=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(_n.getClearColor())},this.setClearColor=function(){_n.setClearColor(...arguments)},this.getClearAlpha=function(){return _n.getClearAlpha()},this.setClearAlpha=function(){_n.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=_.has(t)}if(e){let e=P.texture.type,t=v.has(e),n=_n.getClearColor(),r=_n.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,R.clearBufferuiv(R.COLOR,0,y)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,R.clearBufferiv(R.COLOR,0,x))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ur,!1),t.removeEventListener(`webglcontextrestored`,dr,!1),t.removeEventListener(`webglcontextcreationerror`,fr,!1),k!==null&&k.dispose(),_n.dispose(),dn.dispose(),mn.dispose(),H.dispose(),V.dispose(),rn.dispose(),sn.dispose(),on.dispose(),or.dispose(),sr.dispose(),cn.dispose(),U.dispose(),U.removeEventListener(`sessionstart`,gr),U.removeEventListener(`sessionend`,ti),ni.stop()};function ur(e){e.preventDefault(),ln(`WebGLRenderer: Context Lost.`),ee=!0}function dr(){ln(`WebGLRenderer: Context Restored.`),ee=!1;let e=nn.autoReset,t=gn.enabled,n=gn.autoUpdate,r=gn.needsUpdate,i=gn.type;cr(),nn.autoReset=e,gn.enabled=t,gn.autoUpdate=n,gn.needsUpdate=r,gn.type=i}function fr(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pr(e){let t=e.target;t.removeEventListener(`dispose`,pr),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){cn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&cn.releaseShaderCache(e)})(e),V.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=gi(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=on.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;or.setup(i,r,s,n,c);let h,g=nr;if(c!==null&&(h=an.get(c),(g=rr).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*mt()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*mt()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(_t.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?an.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mr(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),it===!0&&hn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,fi(e,t,r),e.side=0,e.needsUpdate=!0,fi(e,t,r),e.side=2):fi(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),T=mn.get(n),T.init(t),O.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),M!==null&&M.updateLights(T.state.lightsArray),at=this.localClippingEnabled,(it=hn.init(this.clippingPlanes,at))===!0&&hn.setGlobalState(this.clippingPlanes,t),M!==null&&gn.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mr(o,n,t,e),r.add(o)}else mr(i,n,t,e),r.add(i)}}),T=O.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_t.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hr=null;function gr(){ni.stop()}function ti(){ni.start()}let ni=new ha;ni.setAnimationLoop(function(e){hr&&hr(e)}),typeof self<`u`&&ni.setContext(self),this.setAnimationLoop=function(e){hr=e,U.setAnimationLoop(e),e===null?ni.stop():ni.start()},U.addEventListener(`sessionstart`,gr),U.addEventListener(`sessionend`,ti),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;M!==null&&M.renderStart(e,t);let n=U.enabled===!0&&U.isPresenting===!0,r=k!==null&&(P===null||n)&&k.begin(j,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(U.cameraAutoUpdate===!0&&U.updateCamera(t),t=U.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,P),T=mn.get(e,O.length),T.init(t),T.state.textureUnits=H.getTextureUnits(),O.push(T),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(st,pt,t.reversedDepth),at=this.localClippingEnabled,it=hn.init(this.clippingPlanes,at),w=dn.get(e,E.length),w.init(),E.push(w),this.info.render.frame++,U.enabled===!0&&U.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&ii(e,t,-1/0,j.sortObjects)}ii(e,t,0,j.sortObjects),w.finish(),M!==null&&M.updateLights(T.state.lightsArray),j.sortObjects===!0&&w.sort(L,ge),(ft=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1)&&_n.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&hn.beginShadows();let i=T.state.shadowsArray;if(gn.render(i,e,t),it===!0&&hn.endShadows(),(r&&k.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)si(n,r,e,i[t]);ft&&_n.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];oi(w,e,n,n.viewport)}}else r.length>0&&si(n,r,e,t),ft&&_n.render(e),oi(w,e,t)}P!==null&&ie===0&&(H.updateMultisampleRenderTarget(P),H.updateRenderTargetMipmap(P)),r&&k.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),or.resetDefaultState(),ae=-1,se=null,O.pop(),O.length>0?(T=O[O.length-1],H.setTextureUnits(T.state.textureUnits),it===!0&&hn.setGlobalState(j.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,M!==null&&M.renderEnd()};function ii(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=sn.update(e),a=e.material;a.visible&&w.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=sn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,lt.z,s,t)}}else a.visible&&w.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ii(i[e],t,n,r)}function oi(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),it===!0&&hn.setGlobalState(j.clippingPlanes,n),r&&B.viewport(F.copy(r)),i.length>0&&ci(i,t,n),a.length>0&&ci(a,t,n),o.length>0&&ci(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function si(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=_t.has(`EXT_color_buffer_half_float`)||_t.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?ri:D,minFilter:ar,samples:Math.max(4,en.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:A.workingColorSpace})}let i=T.state.transmissionRenderTarget[r.id],o=r.viewport||F;i.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(de),(fe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),ft&&_n.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),it===!0&&hn.setGlobalState(j.clippingPlanes,r),ci(e,n,r),H.updateMultisampleRenderTarget(i),H.updateRenderTargetMipmap(i),_t.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,li(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(i),H.updateRenderTargetMipmap(i))}j.setRenderTarget(s,c,l),j.setClearColor(de,fe),d!==void 0&&(r.viewport=d),j.toneMapping=u}function ci(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&li(o,t,n,s,l,c)}}function li(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function di(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function fi(e,t,n){t.isScene!==!0&&(t=dt);let r=V.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=cn.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=cn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return hi(e,s),d}else s.uniforms=cn.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=cn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=hn.uniform),hi(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=di(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function pi(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=fi(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function mi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pd.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function hi(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function gi(e,t,n,r,i){t.isScene!==!0&&(t=dt),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?j.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:A.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=rn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=T.state.lights;if(it===!0&&(at===!0||e!==se)){let t=e===se&&r.id===ae;hn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==hn.numPlanes||v.numIntersection!==hn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===di(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?pi(r,t,i,s,h):fi(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,C,v));let w=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(B.useProgram(C.program)&&(D=E=w=!0),r.id!==ae&&(ae=r.id,E=!0),w||se!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,ct.setFromMatrixPosition(e.matrixWorld)),en.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,y.state.sunShadowMap,H),y.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,H),y.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,y.state.spotShadowMap,H),y.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,y.state.pointShadowMap,H)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,H),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,H),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,H));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&er.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=ah()),E){if(O.setValue(R,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&W(k,D),a&&r.fog===!0&&un.refreshFogUniforms(k,a),un.refreshMaterialUniforms(k,r,he,me,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}pd.upload(R,mi(v),k,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pd.upload(R,mi(v),k,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sr.update(n,C),sr.bind(n,C)}}return C}function W(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,N=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,B.viewport(F),B.scissor(le),B.setScissorTest(ue),ae=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else F.copy(_e).multiplyScalar(he).round(),le.copy(et).multiplyScalar(he).round(),ue=tt;if(n!==0&&(r=te),B.bindFramebuffer(R.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(F),B.scissor(le),B.setScissorTest(ue),i){let r=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function _i(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=en.textureFormatReadable(e.format),t.__typeReadable=en.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(R.READ_FRAMEBUFFER);B.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=_i(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,ir.convert(c),ir.convert(l),a)}finally{B.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(R.READ_FRAMEBUFFER);B.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=_i(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,ir.convert(u),ir.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ut(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),B.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ir.convert(t.format),_=ir.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=R.TEXTURE_2D),B.activeTexture(R.TEXTURE0),B.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(R.UNPACK_ROW_LENGTH),b=B.getParameter(R.UNPACK_IMAGE_HEIGHT),x=B.getParameter(R.UNPACK_SKIP_PIXELS),S=B.getParameter(R.UNPACK_SKIP_ROWS),C=B.getParameter(R.UNPACK_SKIP_IMAGES);B.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(R.UNPACK_SKIP_PIXELS,l),B.pixelStorei(R.UNPACK_SKIP_ROWS,u),B.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(R.READ_FRAMEBUFFER,ne),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(R.UNPACK_ROW_LENGTH,y),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(R.UNPACK_SKIP_PIXELS,x),B.pixelStorei(R.UNPACK_SKIP_ROWS,S),B.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){N=0,ie=0,P=null,B.reset(),or.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=A._getDrawingBufferColorSpace(e),t.unpackColorSpace=A._getUnpackColorSpace()}},sh=Math.PI,ch=(e,t,n)=>new _r(e,t,n),lh=`#17161a`,uh=new I({color:lh,side:1}),dh=(e,t=e)=>{let n=Object.assign(document.createElement(`canvas`),{width:e,height:t});return[n,n.getContext(`2d`)]};function fh(e,t,n,r,{px:i=1536,edge:a=`#2a1a12`,y:o=.13,rim:s=.34}={}){let c=Math.round(i*n/t),[l,u]=dh(i,c);r(u,i,c);let d=fe(l);d.anisotropy=4;let f=new W(new _(t,n),new I({map:d}));f.rotation.x=-sh/2,f.position.y=o+.003,e.add(f);let p=new W(new N(t+s,o,n+s),new L({color:a}));p.position.y=o/2,e.add(p);let m=new W(new _(t+1.2,n+1.2),new I({color:`#000`,transparent:!0,opacity:.35,depthWrite:!1}));return m.rotation.x=-sh/2,m.position.set(.18,.005,.25),e.add(m),{top:f,base:p,at:(e,r,i=0)=>ch((e-.5)*t,o+i,(r-.5)*n),w:t,d:n,y:o,px:i,H:c,g:u,repaint:e=>{e(u,i,c),d.needsUpdate=!0},tex:d}}var ph={};function mh(e){if(ph[e])return ph[e];let n;if(e===`pawn`){let e=[[0,0],[.2,0],[.21,.03],[.17,.07],[.1,.12],[.075,.26],[.11,.3],[.07,.33],[0,.34]].map(([e,t])=>new sr(e,t)),t=new tt(.1,24,16);t.translate(0,.4,0),n=[new B(e,28),t]}else if(e===`disc`){let e=new x(.2,.2,.08,32);e.translate(0,.04,0),n=[e]}else if(e===`ball`){let e=new tt(.16,28,18);e.translate(0,.16,0),n=[e]}else if(e===`cube`){let e=new N(.3,.3,.3);e.translate(0,.15,0),n=[e]}else if(e===`cone`){let e=new le(.16,.42,24);e.translate(0,.21,0),n=[e]}else if(e===`cyl`){let e=new x(.13,.15,.36,24);e.translate(0,.18,0),n=[e]}else if(e===`house`){let e=new N(.2,.14,.2);e.translate(0,.07,0);let t=new le(.17,.13,4);t.rotateY(sh/4),t.translate(0,.2,0),n=[e,t]}else if(e===`star`){let e=new ue;for(let t=0;t<10;t++){let n=t%2?.08:.2,r=t/10*sh*2+sh/2;e[t?`lineTo`:`moveTo`](Math.cos(r)*n,Math.sin(r)*n)}let r=new t(e,{depth:.07,bevelEnabled:!1});r.rotateX(-sh/2),n=[r]}return ph[e]=n}var hh=new gn(.2,.27,32);hh.rotateX(-sh/2);function gh(e,t=`pawn`,{scale:n=1,map:r=null,emissive:i}={}){let a=new ur,o=new L({color:e,map:r});i&&(o.emissive=new C(i));for(let e of mh(t)){let t=new W(e,o),n=new W(e,uh);n.scale.setScalar(1.09),n.position.y=-.006,a.add(n,t)}let s=new W(hh,new I({color:`#fff36a`,transparent:!0,opacity:.95,depthWrite:!1}));return s.position.y=.01,s.visible=!1,a.add(s),a.scale.setScalar(n),a.userData={m:o,ring:s},a}function _h(e,{w:t=.6,h:n=.3,px:r=256,flat:i=!1}={}){let[a,o]=dh(r,Math.round(r*n/t));e(o,a.width,a.height);let s=fe(a),c=new W(new _(t,n),new I({map:s,transparent:!0,depthWrite:!1,side:2}));return i&&(c.rotation.x=-sh/2),c.userData.redraw=e=>{o.clearRect(0,0,a.width,a.height),e(o,a.width,a.height),s.needsUpdate=!0},c}function eg(e,t,n,r,i,a=`#fff`,o=`"Lilita One",Impact,sans-serif`){e.font=`400 ${i}px ${o}`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=i*.22,e.strokeStyle=lh,e.strokeText(t,n,r),e.fillStyle=a,e.fillText(t,n,r)}var tg=(e,t,n,r,i,a)=>{e.beginPath(),e.roundRect(t,n,r,i,a)};function ng(){let e=new Set,t=0,n=e=>e<.5?2*e*e:1-(-2*e+2)**2/2;return{tween:(n,r)=>new Promise(i=>{if(n<=0)return r(1),i();e.add({t0:t,dur:n,f:r,done:i})}),wait:n=>new Promise(r=>e.add({t0:t,dur:n,f(){},done:r})),update(r){t+=r;for(let r of[...e]){let i=Math.min(1,(t-r.t0)/r.dur);r.f(n(i)),i===1&&(e.delete(r),r.done())}},get now(){return t}}}function rg(e,t,n,{h:r=.32,dur:i=.2}={}){let a=t.position.clone();return e.tween(i,e=>{t.position.lerpVectors(a,n,e),t.position.y+=Math.sin(sh*e)*r})}var ig={1:[0,0,0],6:[sh,0,0],3:[0,0,sh/2],4:[0,0,-sh/2],2:[-sh/2,0,0],5:[sh/2,0,0]};function ag(e,t,{size:n=.42,color:r=`#fffdf6`,pip:i}={}){let a=new W(new N(n,n,n),[3,4,1,6,2,5].map(e=>new L({map:fe(_i(e,192,r,i))})));a.add(new W(new N(n*1.07,n*1.07,n*1.07),uh)),a.rotation.order=`YXZ`,e.add(a);let o=a.position;return{mesh:a,async roll(e,n=750){let[r,,i]=ig[e]||ig[6],s=Math.random()*sh*2,c=[r+sh*2*(2+Math.floor(Math.random()*2)),s+sh*2,i+sh*2*(1+Math.floor(Math.random()*2))],l=o.y;await t.tween(n/1e3,e=>{a.rotation.set(c[0]+(r-c[0])*e,c[1]+(s-c[1])*e,c[2]+(i-c[2])*e),a.position.y=l+Math.abs(Math.sin(e*sh*2.5))*(1-e)*1.1}),a.position.y=l},show(e){let[t,n,r]=ig[e||6];a.rotation.set(t,n,r)}}}function og(e,t,n,r,i=44){let a=new pi,o=new sr(n/innerWidth*2-1,-(r/innerHeight)*2+1);a.setFromCamera(o,e);let s=-1,c=1/0;return t.forEach((e,t)=>{if(!e?.visible)return;let n=a.intersectObject(e,!0)[0];n&&n.distance<c&&(c=n.distance,s=t)}),s<0&&t.forEach((t,n)=>{if(!t?.visible||!t.userData.ring?.visible)return;let r=t.getWorldPosition(ch(0,0,0)).project(e),a=Math.hypot((r.x-o.x)*innerWidth/2,(r.y-o.y)*innerHeight/2);a<i&&a<c&&(c=a,s=n)}),s}function sg(e,t){let n=1+Math.sin(t*6)*.12;for(let t of e){let e=t?.userData?.ring;e?.visible&&e.scale.set(n,1,n)}}function cg(e,t=.35){let n=new ur;return n.position.set(0,.02,t),e.add(n),n}var lg=Math.PI,ug=e=>e*lg/180;function dg(e,t,n){let r=fi(3),i=(t,...n)=>{e.fillStyle=t,e.beginPath(),n.forEach(([t,n])=>e.lineTo(t,n)),e.fill()};e.scale(t/2880,n/1620),e.translate(480,270),e.fillStyle=`#170a0c`,e.fillRect(-480,-270,2880,1620);let a=e.createLinearGradient(590,0,1700,0);a.addColorStop(0,`#43050b`),a.addColorStop(.35,`#380409`),a.addColorStop(1,`#25060a`),i(a,[440,-270],[2400,-270],[2400,400],[830,400]),i(`#1d0709`,[590,0],[660,0],[790,190],[702,190]),i(`#4b0810`,[1240,-270],[1290,-270],[1480,260],[1400,260]),i(`#190709`,[1450,-270],[1660,-270],[1610,300],[1500,300]),i(`#3b070c`,[1660,-270],[2400,-270],[2400,330],[1610,330]),i(`#22070a`,[1900,-270],[2400,-270],[2400,300],[1800,300]),i(`#22090c`,[-480,-270],[240,-270],[60,300],[-480,300]),e.fillStyle=`#00000048`;for(let t=-60;t<330;t+=17)for(let n=0;n<40;n++){let r=1500+n*17+(t/17&1)*8,i=-200+n*17;e.beginPath(),e.ellipse(r,t+n*2,4.6,5.6,0,0,7),n<18&&e.ellipse(i,t,4.6,5.6,0,0,7),e.fill()}e.fillStyle=`#fff`;for(let t=0;t<150;t++)e.globalAlpha=.1+r()*.3,e.fillRect(r()*2400-240,r()*330-60,1+r()*2,1+r()*4)}function fg(e,t,n){let r=fi(21);e.scale(t/n,t/n),e.translate(n/2,9);let i=e.createRadialGradient(-1,.4,0,-.6,.3,11);i.addColorStop(0,`#d10003`),i.addColorStop(.3,`#c80002`),i.addColorStop(.52,`#a90006`),i.addColorStop(.75,`#7d000c`),i.addColorStop(1,`#4a0009`),e.fillStyle=i,e.fillRect(-12,-9,24,24),e.lineCap=`round`;for(let t=0;t<34;t++){let t=.7+r()*1.05,n=r()*7,i=.8+r()*2.2;e.strokeStyle=`rgba(140,0,3,${.07+r()*.2})`,e.lineWidth=.03+r()*r()*.22,e.beginPath();for(let r=0;r<=1;r+=.05)e.lineTo(Math.cos(n+r*i)*(t+r*.16),Math.sin(n+r*i)*(t+r*.16));e.stroke()}e.fillStyle=`#1b0205`;for(let t=0;t<37;t++)for(let n=-63;n<63;n++){let r=n*.19+t%2*.095,i=2+t*.19,a=Math.abs(r)>1.2?(i-3.35)*.45+(Math.abs(r+.3)-3)*.16:0;a>.1&&(e.beginPath(),e.arc(r,i,Math.min(.052,.012+a*.05),0,7),e.fill())}let a=e.createLinearGradient(0,-5.2,0,-1.9);a.addColorStop(0,`rgba(70,0,6,.8)`),a.addColorStop(.45,`rgba(110,0,4,.34)`),a.addColorStop(1,`rgba(120,0,4,0)`),e.fillStyle=a,e.fillRect(-12,-9,24,9);let o=e.createLinearGradient(0,2.6,0,5.4);o.addColorStop(0,`rgba(90,0,10,0)`),o.addColorStop(1,`rgba(84,0,12,.62)`),e.fillStyle=o,e.fillRect(-12,2,24,13),e.fillStyle=`#120507`;for(let[t,n,r]of[[-14,3,.5],[-20,3.6,.34],[-27,2.95,.42],[-33,3.5,.2],[-39,3.1,.3],[-48,3.6,.3],[-60,3.1,.22],[-72,3.6,.26],[-84,3.3,.3],[-97,3.05,.24],[-108,3.7,.3],[-121,3.5,.5],[-133,4.1,.55],[-150,4.6,.4],[-163,4.4,.3],[176,4.4,.35],[168,4,.12],[6,4.4,.22],[14,3.9,.12],[21,4,.3],[27,3.1,.13],[36,3.4,.2],[153,4.3,.2]])me(e,0,0,ug(t),13,n,r);for(let t=0;t<92;t++){let n=t/92*lg*2+(r()-.5)*.12,i=Math.sin(n)<-.25,a=r()<.3;me(e,0,0,n,13,(i?3.6:4.2)+r()*2.4,a?.16+r()*.3:.025+r()*.07)}e.fillStyle=`#2a0106`;for(let t=0;t<60;t++)me(e,0,0,r()*7,12,6+r()*3,.015+r()*.03);for(let t=0;t<900;t++){let t=r()*7,n=1.2+r()*8;e.fillStyle=r()<.7?`rgba(255,190,190,${.2+r()*.6})`:`#30000599`,e.beginPath(),e.ellipse(Math.cos(t)*n,Math.sin(t)*n,.006+r()*.014,.005+r()*.01,r()*3,0,7),e.fill()}e.lineWidth=.009;for(let t=0;t<90;t++){let t=r()*7,n=1.5+r()*6,i=Math.cos(t)*n,a=Math.sin(t)*n;e.strokeStyle=`rgba(255,200,200,${.15+r()*.5})`,e.beginPath(),e.moveTo(i,a),e.lineTo(i+.04+r()*.16,a+.02+r()*.07),e.stroke()}e.strokeStyle=`#120507`,e.lineWidth=.5,e.beginPath(),e.arc(0,9.86,15,0,7),e.stroke()}var pg={classic:{bg:`#1a0608`,ember:`#ff5a3c`,glow:[1,.42,.08],core:[1,.8,.45]},space:{bg:`#05080f`,ember:`#5ad8ff`,glow:[.05,.6,1],core:[.6,.95,1]},arena:{bg:`#07060c`,ember:`#ffd24a`,glow:[1,.7,.1],core:[1,.95,.7]}};function mg(e,t,n,r){for(let[i,a]of[[9,.05],[5,.09],[2.6,.2],[1.3,.55],[.55,1]])e.globalAlpha=a,e.strokeStyle=i<1?`#fff`:n,e.lineWidth=r*i,t(),e.stroke();e.globalAlpha=1}function hg(e,t,n,r){let i=fi(t===`space`?31:47);if(e.scale(n/2880,r/1620),e.translate(480,270),t===`space`){let t=e.createLinearGradient(0,-270,0,420);t.addColorStop(0,`#0b1424`),t.addColorStop(1,`#03060c`),e.fillStyle=t,e.fillRect(-480,-270,2880,1620),e.fillStyle=`#02040a`,e.beginPath(),e.roundRect(640,-150,640,300,40),e.fill(),e.save(),e.clip();let n=e.createRadialGradient(1050,0,10,1e3,0,420);n.addColorStop(0,`#3a5bb0aa`),n.addColorStop(.5,`#4b1f7a55`),n.addColorStop(1,`#0000`),e.fillStyle=n,e.fillRect(640,-150,640,300),e.fillStyle=`#fff`;for(let t=0;t<260;t++)e.globalAlpha=.2+i()*.8,e.fillRect(640+i()*640,-150+i()*300,i()<.1?3:1.5,i()<.1?3:1.5);e.restore(),e.globalAlpha=1,mg(e,()=>{e.beginPath(),e.roundRect(640,-150,640,300,40)},`#3ad6ff`,3);for(let t of[-1,1]){let n=t<0?600:1320,r=t<0?-480:2400;e.fillStyle=`#0e1726`,e.beginPath(),e.moveTo(n,-270),e.lineTo(r,-270),e.lineTo(r,420),e.lineTo(n,330),e.fill();for(let t=0;t<7;t++){let i=t/7,a=n+(r-n)*i;e.strokeStyle=`#1d2c44`,e.lineWidth=6,e.beginPath(),e.moveTo(a,-270),e.lineTo(a,330+90*i),e.stroke()}mg(e,()=>{e.beginPath(),e.moveTo(n,40),e.lineTo(r,120)},`#3ad6ff`,4),mg(e,()=>{e.beginPath(),e.moveTo(n,250),e.lineTo(r,360)},`#ff8a2a`,3);for(let t=0;t<10;t++){let i=(t+.5)/10,a=n+(r-n)*i;mg(e,()=>{e.beginPath(),e.arc(a,-150+40*i,6,0,7)},t%3?`#3ad6ff`:`#ff8a2a`,3)}}mg(e,()=>{e.beginPath(),e.moveTo(-480,-200),e.lineTo(2400,-200)},`#3ad6ff`,3)}else{let t=e.createLinearGradient(0,-270,0,420);t.addColorStop(0,`#0d0a18`),t.addColorStop(1,`#040308`),e.fillStyle=t,e.fillRect(-480,-270,2880,1620);for(let[t,n]of[[200,`#ff3b4f`],[700,`#2f8bff`],[1250,`#31d36b`],[1750,`#ffd21f`]]){let r=e.createLinearGradient(t,-270,t,420);r.addColorStop(0,n+`88`),r.addColorStop(1,n+`00`),e.fillStyle=r,e.beginPath(),e.moveTo(t-30,-270),e.lineTo(t+30,-270),e.lineTo(t+360,420),e.lineTo(t-360,420),e.fill(),mg(e,()=>{e.beginPath(),e.arc(t,-250,14,0,7)},n,4)}for(let t=0;t<4;t++)for(let n=0;n<70;n++){let r=-480+n*42+t%2*21+i()*10,a=210+t*52+i()*8,o=1+t*.15;e.fillStyle=`hsl(250 25% ${4+t*2+i()*4}%)`,e.beginPath(),e.arc(r,a,13*o,0,7),e.fill(),e.beginPath(),e.ellipse(r,a+34*o,22*o,22*o,0,lg,0),e.fill(),i()<.06&&(e.fillStyle=[`#ff3b4f`,`#2f8bff`,`#31d36b`,`#ffd21f`][n%4],e.globalAlpha=.8,e.fillRect(r-3,a-40,6,22),e.globalAlpha=1)}mg(e,()=>{e.beginPath(),e.moveTo(-480,180),e.lineTo(2400,180)},`#b06bff`,3)}}function gg(e,t,n,r){let i=fi(r===`space`?23:29);e.scale(t/n,t/n),e.translate(n/2,9);let a=t=>()=>{e.beginPath(),e.arc(0,0,t,0,7)};if(r===`space`){let t=e.createRadialGradient(0,0,0,0,0,13);t.addColorStop(0,`#2b3a4c`),t.addColorStop(.35,`#1a2433`),t.addColorStop(1,`#070a10`),e.fillStyle=t,e.fillRect(-12,-9,24,24),e.strokeStyle=`rgba(140,190,230,.09)`,e.lineWidth=.02;for(let t=-12;t<20;t++)for(let n=-10;n<10;n++){let r=n*1.56+(t&1)*.78,i=t*.9;e.beginPath();for(let t=0;t<6;t++)e.lineTo(r+Math.cos(t*lg/3)*.52,i+Math.sin(t*lg/3)*.52);e.closePath(),e.stroke()}for(let t=0;t<400;t++){let t=i()*24-12,n=i()*24-9;e.strokeStyle=`rgba(200,220,255,${i()*.08})`,e.beginPath(),e.moveTo(t,n),e.lineTo(t+i()*.5,n+i()*.1),e.stroke()}for(let t=0;t<24;t++){let n=t/24*lg*2;mg(e,()=>{e.beginPath(),e.moveTo(Math.cos(n)*2.3,Math.sin(n)*2.3),e.lineTo(Math.cos(n)*14,Math.sin(n)*14)},`#1e7bb0`,.012)}mg(e,a(2.1),`#3ad6ff`,.035),mg(e,a(6.1),`#3ad6ff`,.03),mg(e,a(9.2),`#2aa4e0`,.02),e.setLineDash([.9,.35]),mg(e,a(3.4),`#ff8a2a`,.03),e.setLineDash([]);for(let t=0;t<36;t++){let n=t/36*lg*2;mg(e,()=>{e.beginPath(),e.arc(Math.cos(n)*7.6,Math.sin(n)*7.6,.05,0,7)},t%2?`#3ad6ff`:`#ff8a2a`,.02)}let n=e.createRadialGradient(0,0,4,0,0,14);n.addColorStop(0,`#0000`),n.addColorStop(1,`#000a`),e.fillStyle=n,e.fillRect(-12,-9,24,24),mg(e,()=>{e.beginPath(),e.arc(0,9.86,14.85,0,7)},`#3ad6ff`,.06)}else{e.fillStyle=`#0a0910`,e.fillRect(-12,-9,24,24);let t=[`#e8172e`,`#1f6dff`,`#18b84f`,`#ffc400`];t.forEach((t,n)=>{let r=n*lg/2,i=e=>r+e*.22;e.beginPath();for(let t=0;t<=16;t+=.25)e.lineTo(Math.cos(i(t))*t,Math.sin(i(t))*t);for(let t=16;t>=0;t-=.25)e.lineTo(Math.cos(i(t)+lg/2)*t,Math.sin(i(t)+lg/2)*t);let a=e.createRadialGradient(0,0,0,0,0,13);a.addColorStop(0,t),a.addColorStop(.45,t+`cc`),a.addColorStop(1,t+`22`),e.fillStyle=a,e.fill()}),e.lineWidth=.06,e.strokeStyle=`#0a0910`;for(let t=0;t<4;t++){e.beginPath();for(let n=0;n<=16;n+=.25){let r=t*lg/2+n*.22;e.lineTo(Math.cos(r)*n,Math.sin(r)*n)}e.stroke()}e.lineWidth=.03;for(let t=0;t<40;t++){let t=i()*7,n=3+i()*8,r=Math.cos(t)*n,a=Math.sin(t)*n;e.save(),e.translate(r,a),e.rotate(i()*7),e.strokeStyle=`rgba(255,255,255,${.05+i()*.08})`,e.beginPath(),e.roundRect(-.35,-.55,.7,1.1,.08),e.stroke(),e.beginPath(),e.ellipse(0,0,.22,.38,.5,0,7),e.stroke(),e.restore()}let n=e.createRadialGradient(0,0,0,0,0,3);n.addColorStop(0,`#ffffff55`),n.addColorStop(1,`#fff0`),e.fillStyle=n,e.fillRect(-4,-4,8,8);let r=e.createRadialGradient(0,0,5,0,0,14);r.addColorStop(0,`#0000`),r.addColorStop(1,`#000c`),e.fillStyle=r,e.fillRect(-12,-9,24,24),mg(e,a(2.4),`#ffffff`,.02),t.forEach((t,n)=>mg(e,()=>{e.beginPath(),e.arc(0,9.86,14.85,-lg/2+(n-.5)*lg/8-lg/16,-lg/2+(n-.5)*lg/8+lg/16)},t,.07)),mg(e,()=>{e.beginPath(),e.arc(0,9.86,14.85,0,7)},`#b06bff`,.025)}}function _g(e,t,n,r,i,a){a&&(e.translate(0,i),e.scale(1,-1)),t===`room`?n===`classic`?dg(e,r,i):hg(e,n,r,i):n===`classic`?fg(e,r,24):gg(e,r,24,n)}var e_=Math.PI,t_=di.degToRad;matchMedia(`(pointer: coarse)`).matches;var n_=2048,r_=n_*9/16,i_=540/Math.tan(t_(17.5)),a_=13.4,o_=t_(43),s_=(e,t,n)=>new _r(e,t,n),c_=()=>new de,l_=s_(0,a_*Math.sin(o_),a_*Math.cos(o_)),u_=new re(35,16/9,.1,120);u_.position.copy(l_),u_.lookAt(0,0,0),u_.updateMatrixWorld();var q={W:1920,H:1080,cx:960,cy:540,k:1,tall:!1,small:!1};function d_(){let e=innerWidth,t=innerHeight;q.tall=e/t<.9,q.k=q.tall?Math.min(e/1080,t/1620):Math.min(e/1920,t/1080),q.W=e/q.k,q.H=t/q.k,q.small=q.k<.5,q.cx=q.W/2,q.cy=q.tall?q.H/2+Math.min(70,(q.H-1620)*.12):q.H/2}d_();var f_=(e,t,n)=>s_((e-q.cx)/i_*n,-(t-q.cy)/i_*n,-n).applyMatrix4(u_.matrixWorld),p_=(e,t)=>{let n=f_(0,0,0),r=f_(e,t,1).sub(n);return n.addScaledVector(r,-n.y/r.y)},m_=e=>{let t=e.clone().applyMatrix4(u_.matrixWorldInverse);return[q.cx-t.x/t.z*i_,q.cy+t.y/t.z*i_]},h_=u_.quaternion.clone(),g_=c_().setFromAxisAngle(s_(0,1,0),e_),__=c_().setFromAxisAngle(s_(1,0,0),-e_/2),e1=e=>c_().setFromAxisAngle(s_(0,0,1),e);function t1(e,t){let n=s_(...e).normalize(),r=s_(...t);r.addScaledVector(n,-n.dot(r)).normalize();let i=new ht().makeBasis(n,r,n.clone().cross(r));return h_.clone().multiply(c_().setFromRotationMatrix(i)).multiply(g_)}var n1={left:t1([.846,.31,-.433],[.039,.774,.632]),top:t1([1,.001,.017],[-.012,.771,.637]),right:t1([.883,-.291,.369],[-.008,.775,.632])},r1=[],i1=0;function a1(e){let t=e-1,n=q.cx-960,r=q.cy-540,i=(q.W-1920)/2*.5,a=[],o=(e,t,n,r,i)=>({x:e,y:t,h:n,w:i||n*1.25,d:13.6,face:r,plate:[e,t+30],count:[e+Math.min(n*.5,118),t-26],fan:{x:e,y:t-4,dx:-n*.098,dy:-.6,w:n*.245,d:13,dd:.02,fan:.03,q:n1.top}});if(q.tall){let e=q.cx,n=e=>m_(s_(15*Math.sin(e),0,9.86-15*Math.cos(e))),r=e=>{let t=-1.5,r=1.5;for(let i=0;i<26;i++){let i=(t+r)/2;n(i)[0]<e?t=i:r=i}return n(t)[1]},i=Math.min(q.W/2-150,470),s=(t,n,a)=>{let s=e+t*i,c=Math.min(r(s)+n*(a?.55:.16),q.cy-40);return o(s,c,n,t<0?1:-1,Math.max(250,n*1.05))},c=e=>[s(-1,e,1),s(1,e,1)],l=(e,t)=>e.map(e=>s(e,t));a.push(...[()=>l([.02],380),()=>l([-.5,.5],330),()=>[c(300)[0],...l([.02],300),c(300)[1]],()=>[c(270)[0],...l([-.42,.42],270),c(270)[1]],()=>[c(250)[0],...l([-.55,.02,.55],240),c(250)[1]],()=>[c(230)[0],...l([-.66,-.22,.22,.66],210),c(230)[1]]][t-1]?.()||[])}else{let e={x:208+n-i,y:554+r,h:332,w:372,d:13.6,face:1,plate:[208+n-i,200+r],count:[417+n-i,318+r],fan:{x:352+n-i,y:519+r,dx:33.5,dy:-18.2,w:110,d:11.6,dd:.1,fan:0,q:n1.left}},s={x:1690+n+i,y:573+r,h:330,w:405,d:13.6,face:-1,plate:[1700+n+i,222+r],count:[1506+n+i,271+r],fan:{x:1567+n+i,y:531+r,dx:-35.5,dy:-20,w:106,d:11.6,dd:.1,fan:0,q:n1.right}},c={x:1271+n,y:284+r,h:284,w:300,d:15.5,face:-1,plate:[1446+n,116+r],count:[1427+n,174+r],fan:{x:949+n,y:175+r,dx:-47,dy:-1.8,w:82,d:14,dd:.02,fan:.016,q:n1.top}},l=268+r,u=e=>e.map(e=>o(e+n,l,246,e<960?1:-1,300));a.push(...[[c],[e,s],[e,c,s],[e,...u([690,1230]),s],[e,...u([590,960,1330]),s],[e,...u([520,813,1107,1400]),s]][t-1]||[])}return(r1=[q.tall?{x:q.cx-q.W/2+135,y:q.H-500-i1,h:235,w:240,d:13,face:1,plate:[q.cx-q.W/2+135,q.H-528-i1],count:[q.cx-q.W/2+262,q.H-620-i1]}:{x:Math.max(180,190+n-i),y:q.H+14,h:300,w:330,d:12,face:1,plate:[Math.max(180,190+n-i),q.H-32],count:[Math.max(395,405+n-i),q.H-113]},...a]).forEach((e,t)=>{e.angle=t?Math.atan2((e.y-q.cy)*1.5,e.x-q.cx):1.2}),r1}var o1=()=>q.tall?{y:q.H-205,w:196,step:134,max:q.W-262}:q.small?{y:q.H-172,w:178,step:116,max:Math.min(1010,q.W-900)}:{y:q.H-160,w:137,step:86,max:770};function s1(e){let t=new ue,n=-106,r=(e,t)=>[Math.cos(t_(t))*e,-Math.sin(t_(t))*e],i=e=>2.34-.16*e,a=t=>.012+.115*t**.75+e,o=(t,r)=>n+130*t-(r?e*26:0);t.moveTo(...r(i(0),n-e*30));for(let e=0;e<=60;e++)t.lineTo(...r(i(e/60)+a(e/60),o(e/60,e===60)));t.lineTo(...r(2.55+e*2.2,25-e*28)),t.lineTo(...r(2.14-e*.5,46+e*62)),t.lineTo(...r(1.84-e*2.2,28-e*28));for(let e=60;e>=0;e--)t.lineTo(...r(i(e/60)-a(e/60),o(e/60,e===60)));return new ra(t)}function c1(e,t,n){let r=new ue,i=e/2-n,a=t/2-n;return r.moveTo(-i,-t/2),r.lineTo(i,-t/2),r.absarc(i,-a,n,-e_/2,0),r.lineTo(e/2,a),r.absarc(i,a,n,0,e_/2),r.lineTo(-i,t/2),r.absarc(-i,a,n,e_/2,e_),r.lineTo(-e/2,-a),r.absarc(-i,-a,n,e_,e_*1.5),r}function l1(e,t,n,r,i){let a=document.createElement(`canvas`);a.width=256,a.height=360;let o=a.getContext(`2d`,{willReadFrequently:!0});return o.filter=`blur(${n}px)`,o.beginPath(),o.roundRect((256-e)/2,(360-t)/2,e,t,16),r?(o.fillStyle=r,o.fill()):(o.strokeStyle=i[0],o.lineWidth=17,o.stroke(),o.filter=`blur(2px)`,o.strokeStyle=i[1],o.lineWidth=9,o.stroke()),fe(a)}var u1=null,d1=0,f1=new Map;function p1(e,t,n,r){let i=()=>function(e,t,n,r,i){let a=i(n,r).getContext(`2d`,{willReadFrequently:!0});return _g(a,e,t,n,r,!0),a.getImageData(0,0,n,r).data}(e,t,n,r,(e,t)=>Object.assign(document.createElement(`canvas`),{width:e,height:t}));if(u1===null)try{(u1=typeof OffscreenCanvas==`function`&&new Worker(new URL(`/runo-dash/assets/paint.worker-a5-pxrBF.js`,``+import.meta.url),{type:`module`}))&&(u1.onmessage=e=>{f1.get(e.data.id)?.(e.data),f1.delete(e.data.id)},u1.onerror=()=>{u1=!1;for(let e of f1.values())e({});f1.clear()})}catch{u1=!1}return u1?new Promise(i=>{let a=++d1;f1.set(a,i),u1.postMessage({id:a,kind:e,theme:t,w:n,h:r})}).then(e=>e.px?new Uint8Array(e.px.buffer||e.px):i()):new Promise(e=>setTimeout(e,0)).then(i)}var m1=()=>new Promise(e=>requestAnimationFrame(e)),h1=[`#e5233a`,`#1f78e0`,`#1a9c48`,`#f2b705`],g1=5.9,_1=2.5,e0=.62,t0=3;function n0({scene:e,camera:t}){{let t=e;t.add(new _t(`#ffffff`,`#3d3550`,2.4));let n=new st(`#ffffff`,2.2);n.position.set(-3,9,7),t.add(n)}let n=cg(e,.25),r=ng(),i=30,a=.16,o=e=>(e-(i-4)/2)*a,s=e=>(e-1)*e0,c=(e,t)=>ch(o(e),.15,s(t));fh(n,g1,_1,(e,t,n)=>{e.fillStyle=`#356b2a`,e.fillRect(0,0,t,n);for(let r=0;r<600;r++)e.fillStyle=r%3?`rgba(0,0,0,.07)`:`rgba(255,255,255,.05)`,e.beginPath(),e.arc(r*137%t,r*59%n,6+r%9,0,sh*2),e.fill();eg(e,`BONDOUR`,t*.1,n*.09,34,`#ffe14a`),e.lineWidth=10,e.strokeStyle=lh,e.strokeRect(5,5,t-10,n-10)},{edge:`#24401b`,px:2048});let l=new ur;n.add(l);let u=new Map,d=[],f={log:new x(.05,.05,e0*.8,10).rotateX(sh/2),rock:new at(.13),fruit:new tt(.055,12,10),vine:new rt(e0*.36,.02,6,16,sh).rotateY(sh/2)},p={log:new L({color:`#8a5a2b`}),rock:new L({color:`#8d9196`,flatShading:!0}),fruit:new L({color:`#ff6a2a`}),vine:new L({color:`#2fbf4a`}),gap:new L({color:`#2f8fe0`}),eaten:new L({color:`#7a5b45`,transparent:!0,opacity:.35})};function m(e){i=e.L,a=5.4/(i+5),l.clear(),d=[],u.clear();for(let e=0;e<t0;e++){let t=new W(new N(a*(i+5),.02,e0*.92),new L({color:e===1?`#c7a66a`:`#bb9a5e`}));t.position.set(o((i-4)/2-.5+.5),.14,s(e)),l.add(t)}for(let e=-4;e<=i;e++)if(e%2==0){let t=new W(new N(.01,.022,e0*3),new I({color:`#8a6a3a`}));t.position.set(o(e+.5),.145,0),l.add(t)}let t=(e,t,n)=>{for(let r=0;r<12;r++){let i=new W(new N(a*.6,.025,e0*3/12),new I({color:r%2?t:n}));i.position.set(o(e),.15,-.62*1.5+(r+.5)*e0*3/12),l.add(i)}};t(.5,`#fff`,`#e5233a`),t(i-.5,`#fff`,`#111`);for(let e of[-1,1]){let t=new W(new x(.015,.015,.5,6),new L({color:`#eee`}));t.position.set(o(i-.5),.4,e*e0*1.62),l.add(t);let n=new W(new _(.22,.14),new I({color:`#111`,side:2}));n.position.set(o(i-.5)+.11,.58,e*e0*1.62),l.add(n)}for(let t=0;t<=i;t++)for(let n=0;n<t0;n++){let r=e.track[t][n],i;if(r){if(r===`gap`)i=new W(new N(a*.95,.025,e0*.86),p.gap),i.position.copy(c(t,n)).setY(.152);else{i=new W(f[r],p[r]);let e=new W(f[r],uh);e.scale.setScalar(1.12),i.add(e),i.position.copy(c(t,n)).setY(r===`log`?.2:r===`rock`?.24:r===`vine`?.15:.22)}i.userData={r:t,l:n,k:r},l.add(i),d.push(i)}}}let h=new ur;n.add(h);{let e=new W(new tt(.34,20,16),new L({color:`#4b2a6b`}));e.scale.set(1,.85,1.25);let t=new W(e.geometry,uh);t.scale.set(1.05,.8925,1.3125),h.add(t,e);for(let e of[-.15,.15]){let t=new W(new tt(.08,12,10),new I({color:`#fff`}));t.position.set(.26,.14,e);let n=new W(new tt(.04,8,8),new I({color:`#111`}));n.position.set(.06,0,0),t.add(n),h.add(t);let r=new W(new le(.05,.2,8),new L({color:`#f2e6c4`}));r.position.set(.05,.33,e*1.4),r.rotation.x=e>0?.4:-.4,h.add(r)}for(let e=0;e<5;e++){let t=new W(new le(.025,.07,5),new I({color:`#fff`}));t.position.set(.31,-.06,-.12+e*.06),t.rotation.z=sh,h.add(t)}}h.scale.setScalar(.8);let g=h1.map(e=>{let t=gh(e,`pawn`,{scale:.42});return n.add(t),t}),v=h1.map(()=>{let e=_h(()=>{},{w:.36,h:.18,px:140});return n.add(e),e}),y=ag(n,r,{size:.28});y.mesh.position.set(-2.55,.3,-.95);let b=null,S=0,C=!1,w=null,T=[],E=[ch(-.04,0,-.1),ch(.04,0,.1),ch(-.04,0,.1),ch(.04,0,-.1)],D=(e,t)=>{let n=[...Array(e.n).keys()].filter(n=>e.pos[n]===e.pos[t]&&e.lane[n]===e.lane[t]);return c(e.pos[t],e.lane[t]).setY(.16).add(n.length>1?E[n.indexOf(t)]:ch(0,0,0))};function O(e,t){let n=`${e.fruit[t]}:${e.alive[t]}:${e.home[t]}`;T[t]!==n&&(T[t]=n,v[t].userData.redraw((n,r,i)=>{n.fillStyle=e.alive[t]?`#fff`:`#999`,tg(n,5,5,r-10,i-10,16),n.fill(),n.lineWidth=6,n.strokeStyle=lh,n.stroke(),n.fillStyle=`#ff6a2a`,n.beginPath(),n.arc(r*.3,i/2,i*.22,0,sh*2),n.fill(),n.stroke(),eg(n,`×`+e.fruit[t],r*.64,i/2+2,36,h1[t])}))}function k(e){w&&w.L===e.L&&w.track.join()===e.track.join()||m(e),w=e;for(let t of d)t.userData.k===`fruit`&&(t.material=e.ate[S]?.includes(t.userData.r*3+t.userData.l)?p.eaten:p.fruit);h.position.copy(c(e.chase,1)).setY(.36);for(let t=0;t<4;t++){let n=g[t];n.visible=t<e.n,v[t].visible=t<e.n,t>=e.n||(n.position.copy(D(e,t)),n.rotation.z=e.alive[t]?0:sh/2,O(e,t),v[t].position.copy(n.position).setY(n.position.y+.42))}}let A=e=>{let t=[];for(let n of e.moves()){if(!n.k&&!n.d)continue;let r=e.plan(S,n.d,n.k);r&&t.push({m:n,r:r.to,l:r.l,c:ua(e,S,n)})}return t};function j(e,t){let n=e*3+t;if(!u.has(n)){let r=new W(new gn(.06,.1,20).rotateX(-sh/2),new I({color:`#fff36a`,transparent:!0,opacity:.95,depthWrite:!1}));r.add(new W(new ae(.14,16).rotateX(-sh/2),new I({transparent:!0,opacity:0,depthWrite:!1}))),r.position.copy(c(e,t)).setY(.3),l.add(r),u.set(n,r)}return u.get(n)}function ee(){let e=b,t=C&&e&&!e.over&&e.turn===S;if(u.forEach(e=>{e.visible=!1}),g.forEach(e=>{e.userData.ring.visible=!1}),e&&!e.over&&(e.alive[e.turn]&&(g[e.turn].userData.ring.visible=!0),t))for(let t of A(e)){let e=j(t.r,t.l);e.visible=!0,e.material.color.set(t.c>=1?`#7dff6a`:t.c>=.5?`#fff36a`:`#ff6a4a`)}}return{root:n,async sync(e,t,{instant:n=!1,res:i}={}){if(S=t,!n&&i&&b){let t=b.turn,n=g[t];if(i.t===`run`&&!i.stuck){k(b),i.lane!==i.lane0&&await r.tween(.22,e=>{n.position.z=s(i.lane0)+(s(i.lane)-s(i.lane0))*e,n.position.y=.16+Math.sin(sh*e)*.12});for(let t=i.from+1;t<=i.to;t++)await rg(r,n,c(t,i.lane).setY(.16),{h:e.track[t]?.[i.lane]&&e.track[t][i.lane]!==`fruit`?.3:.14,dur:.16});i.fell&&(await r.tween(.3,e=>{n.rotation.z=Math.sin(sh*e)*1.2}),n.rotation.z=0)}if(i.chase!=null){let e=h.position.clone(),t=c(i.chase,1).setY(.36);await r.tween(.6,n=>{h.position.lerpVectors(e,t,n),h.position.y=.36+Math.abs(Math.sin(n*sh*3))*.12})}if(i.caught)for(let e of i.caught){let t=g[e];await r.tween(.3,e=>{t.rotation.z=e*sh/2})}}b=e,k(e),ee()},hilite(e,t,n){S=t,b=e,C=n,ee()},pointer(e,{x:n,y:r,G:i,can:a,choose:o}){if(!a||!C||!i||i.over||i.turn!==S)return e===`move`&&``;let s=A(i),c=og(t,s.map(e=>u.get(e.r*3+e.l)),n,r,30);return e===`move`?c>=0?`pointer`:``:e!==`down`||c<0?!1:(o(s[c].m),!0)},screen(e,r){let i=(r==null?n.localToWorld(c(Math.floor(e/3),e%3).setY(.3)):g[r].getWorldPosition(ch(0,0,0))).project(t);return[(i.x+1)/2*innerWidth,(1-i.y)/2*innerHeight]},async roll(e,t){await y.roll(e,t)},show(e){y.show(e)},update(e,i){n.rotation.y=q.tall?sh/2:0,n.scale.setScalar(q.tall?1.25:1.18),n.position.z=q.tall?-.4:.3,r.update(e),sg(g,i);let a=n.quaternion.clone().invert();v.forEach(e=>e.quaternion.copy(a).multiply(t.quaternion));let o=1+Math.sin(i*6)*.15;u.forEach(e=>{e.visible&&e.scale.set(o,1,o)}),h.rotation.y=Math.sin(i*2)*.08},clear(){C=!1,ee()}}}var r0=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),i0=[`লাল`,`নীল`,`সবুজ`,`হলুদ`],a0={"-1":`বাঁয়ে`,0:``,1:`ডানে`},o0={tapRolls:!1,badge:(e,t)=>e.alive[t]?r0(Math.min(e.pos[t],e.L)):`×`,made:(e,t)=>e.alive[t]&&e.pos[t]>0&&e.pos[t]===Math.max(...e.pos.filter((t,n)=>e.alive[n])),color:(e,t)=>h1[t],status(e,t,n,r){return e.alive[t]?e.home[t]?`পৌঁছে গেছে!`:r&&!e.over?`দৌড়াচ্ছে`:`ফল ${r0(e.fruit[t])}`:`ধরা পড়েছে`},score(e,t,n){let r=e.pos[n]-e.chase,i=`<b>রাউন্ড ${r0(e.round)}</b> · শেষ রেখা ${r0(e.L)} · দানব আছে ${e.chase<0?`শুরুর পেছনে`:r0(e.chase)+` নম্বরে`}<br>তুমি (${i0[n]}): ${r0(Math.min(e.pos[n],e.L))} নম্বরে · দানব থেকে ${r0(Math.max(0,r))} ঘর সামনে · ফল ${r0(e.fruit[n])}`;return!e.alive[n]&&!e.over?i+=`<br>দানব তোমাকে ধরে ফেলেছে, বাকিদের দৌড় দেখো`:!e.over&&e.turn===n&&(i+=r<=3?`<br><b>দানব কাছে!</b> জোরে দৌড়াও`:`<br>সবুজ দাগ নিরাপদ, হলুদ মাঝামাঝি, লাল ঝুঁকির`),i},buttons(e,t){if(e.over||e.turn!==t)return[];let n=[],r=e.moves();for(let i of r){if(!i.k&&!i.d){n.push({label:`আটকে আছি`,a:i,cls:`alt`});continue}if(i.d&&r.filter(e=>e.d===i.d&&e.k<=2).reduce((e,t)=>t.k>e.k?t:e,{k:-1})!==i)continue;let a=e.plan(t,i.d,i.k),o=ua(e,t,i),s=a.to-e.pos[t];n.push({html:`${i.d?a0[i.d]:sa[i.k]}<small>${s?r0(s)+` ঘর`:`০ ঘর`} · ${a.need?r0(a.need)+`+`:`নিরাপদ`}</small>`,a:i,cls:o>=1?`green`:o>=.5?``:`red`})}return n},botWait:()=>600,why:()=>`এখন তোমার পালা নয়`,async show(e,t,n,r){let{sfx:i}=e;if(r){if(r.t===`run`&&(r.die?r.fell?(i.no(),e.say(t,`${r0(r.die)}! হোঁচট খেলাম`,`cry`)):r.saved?(i.special(),e.say(t,`ফল খেয়ে বেঁচে গেলাম!`,`joy`)):(i.play(),e.say(t,`লাফিয়ে পার!`,`joy`)):i.tick(),r.fruit&&e.toast(`${e.name(t)} ${r0(r.fruit)}টা ফল পেল`),r.home&&(i.special(),e.burst(`শেষ রেখা!`,h1[t]))),r.chase!=null&&(i.boom(),e.toast(`দানব এগিয়ে এলো!`)),r.caught)for(let t of r.caught)i.lose(),e.burst(`ধরা পড়ল!`,h1[t]),e.act(t,`cry`,1.5),await e.sleep(400);await e.sleep(120)}},end(e){return{rows:[...Array(e.n).keys()].sort((t,n)=>e.winners.includes(n)-e.winners.includes(t)||e.alive[n]-e.alive[t]||e.pos[n]-e.pos[t]).map(t=>[t,e.winners.includes(t)?`জয়ী`:e.alive[t]?`${r0(Math.min(e.pos[t],e.L))} নম্বরে`:`ধরা পড়েছে`,`${r0(e.fruit[t])} ফল · ${r0(e.falls[t])} বার হোঁচট`]),goal:`দানবের আগে শেষ রেখা পার হও`}}},s0=`
#act { position: fixed; inset: 0; z-index: 60; background: #0d0a14; touch-action: none; user-select: none; -webkit-user-select: none; font-family: "Anek Bangla","Hind Siliguri",sans-serif; color: #fff; }
#act canvas.view { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
#act .a-back { position: absolute; top: 14px; right: 14px; width: 58px; height: 58px; border-radius: 50%; border: 0; background: #1b070bcc; box-shadow: inset 0 0 0 3px #ffffff2e; display: grid; place-items: center; cursor: pointer; z-index: 3; }
#act .a-back svg { width: 34px; fill: none; stroke: #ffd9c9; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#act .a-hud { position: absolute; top: 14px; left: 14px; right: 86px; display: flex; flex-wrap: wrap; gap: 8px; pointer-events: none; z-index: 2; }
#act .a-hud b { display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 16px; background: #0a0810cc; box-shadow: inset 0 0 0 2px #ffffff22; font: 700 19px/1.2 "Anek Bangla",sans-serif; white-space: nowrap; }
#act .a-hud b i { font-style: normal; color: #ffd84a; }
#act .a-mid { position: absolute; left: 50%; top: 38%; transform: translate(-50%, -50%); font: 400 min(22vw, 150px)/1 "Lilita One", Impact, sans-serif; color: #fff; -webkit-text-stroke: 6px #17161a; paint-order: stroke; pointer-events: none; z-index: 2; text-shadow: 0 8px 0 #17161a; }
#act .a-toast { position: absolute; left: 50%; top: 92px; transform: translate(-50%, -10px); padding: 8px 20px; border: 4px solid #17161a; border-radius: 20px; background: #ffd84a; color: #17161a; font: 700 22px/1.25 "Anek Bangla",sans-serif; opacity: 0; transition: .25s; pointer-events: none; z-index: 2; white-space: nowrap; max-width: 92vw; overflow: hidden; text-overflow: ellipsis; }
#act .a-toast.on { opacity: 1; transform: translate(-50%, 0); }
#act .a-stick { position: absolute; left: 22px; bottom: 22px; width: 150px; height: 150px; border-radius: 50%; background: #ffffff14; box-shadow: inset 0 0 0 3px #ffffff30; z-index: 2; }
#act .a-stick i { position: absolute; left: 50%; top: 50%; width: 64px; height: 64px; margin: -32px; border-radius: 50%; background: #ffffffcc; box-shadow: 0 4px 0 #17161a; }
#act .a-btns { position: absolute; right: 18px; bottom: 22px; display: flex; flex-wrap: wrap-reverse; justify-content: flex-end; gap: 12px; width: 230px; z-index: 2; }
#act .a-btns button { width: 92px; height: 92px; border-radius: 50%; border: 4px solid #17161a; background: #ffd84a; color: #17161a; font: 700 18px/1.1 "Anek Bangla",sans-serif; box-shadow: 0 6px 0 #17161a; touch-action: none; }
#act .a-btns button.red { background: #ff5a5a; color: #fff; } #act .a-btns button.blue { background: #4aa3ff; color: #fff; } #act .a-btns button.green { background: #3fd06a; }
#act .a-btns button.on { transform: translateY(4px); box-shadow: 0 2px 0 #17161a; }
#act .a-help { position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%); padding: 6px 14px; border-radius: 14px; background: #0a0810aa; font: 500 16px/1.3 "Anek Bangla",sans-serif; pointer-events: none; z-index: 2; white-space: nowrap; transition: opacity 1s; }
#act .a-end { position: absolute; inset: 0; display: grid; place-items: center; background: #000a; backdrop-filter: blur(6px); z-index: 4; }
#act .a-card { width: min(560px, 92vw); padding: 26px 26px 22px; border-radius: 28px; background: #141316; box-shadow: inset 0 0 0 1px #ffffff26; }
#act .a-card h2 { margin: 0 0 14px; font: 700 34px/1.2 "Anek Bangla",sans-serif; }
#act .a-card .row { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid #ffffff22; font: 600 19px/1.3 "Anek Bangla",sans-serif; }
#act .a-card .row b { color: #ffd84a; }
#act .a-card .go { display: flex; gap: 12px; margin-top: 18px; }
#act .a-card button { padding: 12px 22px; border-radius: 999px; border: 0; font: 700 18px/1 "Anek Bangla",sans-serif; cursor: pointer; background: #ffffff1a; color: #fff; box-shadow: inset 0 0 0 1px #ffffff33; }
#act .a-card button.main { background: #fff; color: #17161a; }
#act .a-map { position: absolute; right: 14px; top: 84px; width: 150px; height: 150px; border-radius: 14px; background: #0a0810cc; box-shadow: inset 0 0 0 2px #ffffff22; z-index: 2; }
@media (max-aspect-ratio: 9/10) { #act .a-map { width: 110px; height: 110px; top: 136px; } #act .a-help { white-space: normal; text-align: center; width: max-content; max-width: 86vw; bottom: 260px; } #act .a-hud b { font-size: 16px; padding: 5px 10px; } #act .a-toast { white-space: normal; text-align: center; width: max-content; max-width: 88vw; top: 130px; } }
@media (hover: hover) and (pointer: fine) { #act .a-stick, #act .a-btns { display: none; } }
`,c0=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]);function l0({back:e,sfx:t,buttons:n=[],stick:r=!0,help:i=``,map:a=!1,bg:o=`#87c8f0`,fog:s=[40,140]}){document.getElementById(`act-css`)||document.head.append(Object.assign(document.createElement(`style`),{id:`act-css`,textContent:s0}));let c=document.createElement(`div`);c.id=`act`,c.innerHTML=`<canvas class="view"></canvas><div class="a-hud"></div><button class="a-back" aria-label="মেনুতে ফিরে যাও"><svg viewBox="0 0 24 24"><path d="M14.5 5 7.5 12l7 7"/></svg></button><div class="a-toast"></div><div class="a-mid"></div>${r?`<div class="a-stick"><i></i></div>`:``}<div class="a-btns"></div>${i?`<div class="a-help">${i}</div>`:``}${a?`<canvas class="a-map" width="300" height="300"></canvas>`:``}`,document.body.append(c);let l=e=>c.querySelector(e),u=l(`canvas.view`),d=matchMedia(`(hover: none), (pointer: coarse)`).matches,f=new oh({canvas:u,antialias:!0,powerPreference:`high-performance`});f.setPixelRatio(Math.min(devicePixelRatio,d?1.5:2)),f.shadowMap.enabled=!0,f.shadowMap.type=2,f.outputColorSpace=oe;let p=new w;p.background=new C(o),s&&(p.fog=new cr(o,s[0],s[1]));let m=new re(60,1,.1,600),h=new _t(`#ffffff`,`#5a7a4a`,1.4),g=new st(`#fff4dc`,2.2);g.position.set(20,40,15),g.castShadow=!0,g.shadow.mapSize.set(d?1024:2048,d?1024:2048),Object.assign(g.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:120}),p.add(h,g,g.target);function _(){let e=innerWidth,t=innerHeight;f.setSize(e,t,!1),m.aspect=e/t,m.fov=e/t<.9?72:60,m.updateProjectionMatrix()}_(),addEventListener(`resize`,_);let v=new Set,y={x:0,y:0,keys:v,held:{},pressed:{},mouse:{x:0,y:0,down:!1,on:!1},touch:d},b=e=>{if(e.repeat)return;let t=e.key.toLowerCase();[`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,` `].includes(t)&&e.preventDefault(),v.add(t),y.pressed[t]=!0},x=e=>v.delete(e.key.toLowerCase());addEventListener(`keydown`,b),addEventListener(`keyup`,x),u.addEventListener(`pointermove`,e=>{y.mouse.x=e.clientX/innerWidth*2-1,y.mouse.y=-(e.clientY/innerHeight)*2+1,y.mouse.on=e.pointerType===`mouse`}),u.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&(y.mouse.down=!0,y.pressed[e.button===2?`mouse2`:`mouse`]=!0)}),addEventListener(`pointerup`,()=>{y.mouse.down=!1}),u.addEventListener(`contextmenu`,e=>e.preventDefault());let S=null;if(y.swipe=null,u.addEventListener(`pointerdown`,e=>{S={x:e.clientX,y:e.clientY,t:performance.now()}}),u.addEventListener(`pointerup`,e=>{if(!S)return;let t=e.clientX-S.x,n=e.clientY-S.y,r=Math.hypot(t,n);r>30&&performance.now()-S.t<600?y.swipe=Math.abs(t)>Math.abs(n)?t>0?`right`:`left`:n>0?`down`:`up`:r<12&&(y.pressed.tap=!0),S=null}),r){let e=l(`.a-stick`),t=e.firstChild,n=null,r=n=>{let r=e.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=(n.clientX-i)/(r.width/2),s=(n.clientY-a)/(r.height/2),c=Math.hypot(o,s);c>1&&(o/=c,s/=c),y.x=o,y.y=-s,t.style.translate=`${o*44}px ${s*44}px`};e.addEventListener(`pointerdown`,t=>{n=t.pointerId,e.setPointerCapture(n),r(t)}),e.addEventListener(`pointermove`,e=>{e.pointerId===n&&r(e)});let i=e=>{e.pointerId===n&&(n=null,y.x=y.y=0,t.style.translate=``)};e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i)}function T(e){l(`.a-btns`).replaceChildren(...e.map(e=>{let t=Object.assign(document.createElement(`button`),{type:`button`,textContent:e.label,className:e.cls||``});t.addEventListener(`pointerdown`,n=>{n.preventDefault(),y.held[e.id]=!0,y.pressed[e.id]=!0,t.classList.add(`on`)});let n=()=>{y.held[e.id]=!1,t.classList.remove(`on`)};return t.addEventListener(`pointerup`,n),t.addEventListener(`pointercancel`,n),t.addEventListener(`pointerleave`,n),t}))}T(n),l(`.a-back`).onclick=()=>e(),i&&setTimeout(()=>{let e=l(`.a-help`);e&&(e.style.opacity=0)},7e3);let E=e=>{l(`.a-hud`).innerHTML=e},D=0,O=(e,t=1800)=>{let n=l(`.a-toast`);n.textContent=e,n.classList.add(`on`),clearTimeout(D),D=setTimeout(()=>n.classList.remove(`on`),t)},k=(e,t=700)=>{let n=l(`.a-mid`);n.textContent=e,n.animate([{transform:`translate(-50%,-50%) scale(1.6)`,opacity:0},{transform:`translate(-50%,-50%) scale(1)`,opacity:1,offset:.25},{transform:`translate(-50%,-50%) scale(1)`,opacity:1,offset:.8},{transform:`translate(-50%,-50%) scale(.9)`,opacity:0}],{duration:t,fill:`forwards`})},A=0,j=0,ee=0,M=null,te=!0,ne=!1,N=e=>{A=requestAnimationFrame(N);let t=Math.min(.05,(e-(j||e))/1e3);j=e,ne||(ee+=t,M?.(t,ee),y.pressed={},y.swipe=null,f.render(p,m))};A=requestAnimationFrame(N);let ie=()=>{ne=document.hidden,j=0};document.addEventListener(`visibilitychange`,ie);let P=e=>new Promise(t=>setTimeout(t,e));return{el:c,renderer:f,scene:p,camera:m,sun:g,hemi:h,input:y,hud:E,toast:O,big:k,countdown:async function(){for(let e of[`৩`,`২`,`১`])k(e,650),t?.tick?.(),await P(650);k(`চলো!`,700),t?.special?.()},result:function({title:n,rows:r=[],again:i,win:a}){(a?t?.win:t?.lose)?.();let o=document.createElement(`div`);o.className=`a-end`,o.innerHTML=`<div class="a-card"><h2></h2>${r.map(()=>`<div class="row"><span></span><b></b></div>`).join(``)}<div class="go"><button class="main">আবার খেলি</button><button>মেনুতে ফিরি</button></div></div>`,o.querySelector(`h2`).textContent=n,o.querySelectorAll(`.row`).forEach((e,t)=>{e.children[0].textContent=r[t][0],e.children[1].textContent=r[t][1]});let[s,l]=o.querySelectorAll(`.go button`);s.onclick=()=>{o.remove(),i()},l.onclick=()=>e(),c.append(o)},setButtons:T,wait:P,stop:function(){te&&(te=!1,cancelAnimationFrame(A),removeEventListener(`resize`,_),removeEventListener(`keydown`,b),removeEventListener(`keyup`,x),document.removeEventListener(`visibilitychange`,ie),f.dispose(),p.traverse(e=>{e.geometry?.dispose?.()}),c.remove())},map:a?l(`.a-map`):null,loop:e=>{M=e},get live(){return te},get time(){return ee}}}var u0=new I({color:`#17161a`,side:1});function d0(e,t=1.05){let n=new W(e.geometry,u0);return n.scale.setScalar(t),e.add(n),e}var f0=e=>new L({color:e}),p0=`#17161a`,m0=new I({color:p0,side:1}),h0=null;function g0(e){if(!h0){let e=new Uint8Array([90,170,255]);h0=new v(e,3,1,he),h0.minFilter=h0.magFilter=P,h0.needsUpdate=!0}return new m({color:e,gradientMap:h0})}function _0(e,t,n=1.07){let r=new W(e,typeof t==`string`?g0(t):t);if(r.castShadow=!0,n){let t=new W(e,m0);t.scale.setScalar(n),r.add(t)}return r}var ev=(e,t=20,n=16)=>new tt(e,t,n),tv=(e,t)=>new ne(e,t,6,12),nv=(e,t)=>new le(e,t,14),rv={monster:{skin:`#5fb4e6`,body:`#d23a3a`,belly:`#ffd9a0`,legs:`#2d3a6b`,extras:`horns,bandana,tail,fangs`},shark:{skin:`#7fb3c4`,body:`#ffc93a`,belly:`#ffffff`,legs:`#2f4f7a`,extras:`fin,hood,grin`},gecko:{skin:`#9ccf4e`,body:`#5c6b3a`,belly:`#fff0b0`,legs:`#3d4a2a`,extras:`goggles,bigeyes,tail`},cat:{skin:`#ff9a2e`,body:`#f08a6a`,belly:`#ffe3bd`,legs:`#5a3a6b`,extras:`ears,cap,tail`},dragon:{skin:`#b66bf0`,body:`#5a22a8`,belly:`#ffd3f0`,legs:`#3a1a6b`,extras:`horns,wings,tail`},panda:{skin:`#ffffff`,body:`#b3202f`,belly:`#ffe6d8`,legs:`#222222`,extras:`pandaears,patches`},bunny:{skin:`#ff8fc0`,body:`#5fd4c4`,belly:`#ffffff`,legs:`#e04a8e`,extras:`longears`}};Object.keys(rv);function iv(e=`shark`,{scale:t=1}={}){let n=rv[e]||rv.shark,r=new Set(n.extras.split(`,`)),i=new ur,a=new ur;i.add(a);let o=[-1,1].map(e=>{let t=new ur;t.position.set(e*.14,.42,0);let r=_0(tv(.09,.2),n.legs);r.position.y=-.17;let i=_0(ev(.11,14,10),`#2a2a2a`);return i.scale.set(1,.6,1.4),i.position.set(0,-.33,.05),t.add(r,i),a.add(t),t}),s=new ur;s.position.y=.42,a.add(s);let c=_0(tv(.25,.22),n.body);c.position.y=.27,s.add(c);let l=_0(ev(.19,16,12),n.belly,0);l.scale.set(1,1.1,.5),l.position.set(0,.24,.17),s.add(l);let u=[-1,1].map(e=>{let t=new ur;t.position.set(e*.3,.44,0);let r=_0(tv(.075,.2),n.body);r.position.y=-.14;let i=_0(ev(.085,12,10),n.skin);return i.position.y=-.3,t.add(r,i),t.rotation.z=e*.25,s.add(t),t}),d=new ur;d.position.y=.78,s.add(d);let f=_0(ev(.36),n.skin);f.scale.set(1.05,.95,1),d.add(f);let p=(e,t,n=.085)=>{let r=_0(ev(n,14,12),`#ffffff`,1.12);r.position.set(e,t,.3);let i=new W(ev(n*.55,12,10),new I({color:p0}));return i.position.z=n*.62,r.add(i),d.add(r),r};r.has(`bigeyes`)?(p(-.15,.22,.12),p(.15,.22,.12)):(p(-.12,.06),p(.12,.06));let m=new W(new rt(.08,.018,6,16,Math.PI),new I({color:p0}));if(m.position.set(0,-.1,.33),m.rotation.z=Math.PI,d.add(m),r.has(`grin`)){let e=_0(new N(.24,.06,.05),`#ffffff`,1.15);e.position.set(0,-.12,.32),d.add(e),m.visible=!1}if(r.has(`fangs`))for(let e of[-1,1]){let t=_0(nv(.025,.07),`#ffffff`,0);t.position.set(e*.06,-.14,.33),t.rotation.x=Math.PI,d.add(t)}if(r.has(`horns`))for(let t of[-1,1]){let n=_0(nv(.07,.26),e===`dragon`?`#ffd3f0`:`#ffe9c0`);n.position.set(t*.22,.32,-.02),n.rotation.z=-t*.5,d.add(n)}if(r.has(`bandana`)){let e=_0(new rt(.33,.05,8,28),`#d23a3a`,1.1);e.position.y=.14,e.rotation.x=Math.PI/2,e.scale.set(1.05,1,1),d.add(e);let t=_0(ev(.07,10,8),`#d23a3a`);t.position.set(.1,.12,-.36),d.add(t)}if(r.has(`hood`)){let e=_0(new tt(.42,20,16,0,Math.PI*2,0,Math.PI*.6),n.body);e.position.set(0,-.02,-.08),e.material.side=2,d.add(e)}if(r.has(`fin`)){let e=_0(nv(.12,.3),n.skin);e.scale.z=.35,e.position.set(0,.42,-.05),e.rotation.x=-.35,d.add(e)}if(r.has(`goggles`))for(let e of[-1,1]){let t=_0(new rt(.075,.025,8,18),`#7a5a2a`,1.15);t.position.set(e*.11,.3,.22),t.rotation.x=-.5,d.add(t)}if(r.has(`ears`))for(let e of[-1,1]){let t=_0(nv(.11,.2),n.skin);t.position.set(e*.2,.33,0),t.rotation.z=-e*.35,d.add(t)}if(r.has(`cap`)){let e=_0(new tt(.37,18,10,0,Math.PI*2,0,Math.PI/2),`#e05a5a`);e.position.y=.06,d.add(e);let t=_0(new x(.2,.2,.03,18),`#e05a5a`);t.position.set(0,.1,-.38),t.scale.z=.7,d.add(t)}if(r.has(`pandaears`))for(let e of[-1,1]){let t=_0(ev(.11,12,10),`#222222`);t.position.set(e*.27,.28,-.02),d.add(t);let n=_0(ev(.08,12,10),`#222222`,0);n.scale.set(1,1.2,.5),n.position.set(e*.12,.06,.28),d.add(n)}if(r.has(`longears`))for(let e of[-1,1]){let t=_0(tv(.07,.34),n.skin);t.position.set(e*.13,.55,-.02),t.rotation.z=-e*.15,d.add(t)}if(r.has(`wings`))for(let e of[-1,1]){let t=_0(nv(.18,.36,3),`#8a55c9`);t.scale.z=.25,t.position.set(e*.3,.45,-.2),t.rotation.z=-e*1.1,s.add(t)}let h=null;r.has(`tail`)&&((h=_0(tv(.06,.26),n.skin)).position.set(0,.12,-.26),h.rotation.x=-1,s.add(h));let g=new W(new ae(.32,20),new I({color:`#000`,transparent:!0,opacity:.25,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.y=.01,i.add(g),i.scale.setScalar(t),i.userData={legs:o,arms:u,torso:s,head:d,rig:a,blob:g},i.pose=(e,t,n=1)=>{let r=t*9*n,c=Math.sin(r),l=Math.abs(Math.cos(r));a.position.y=0,a.rotation.set(0,0,0),s.rotation.set(0,0,0),d.rotation.set(0,0,0);let f=0,p=0,m=[0,0];e===`run`?(f=c*.8,p=-c*.9,a.position.y=l*.06,s.rotation.x=.12):e===`jump`?(f=.5,p=0,m=[-2.6,-2.6],o[0].rotation.x=-.7,o[1].rotation.x=.3):e===`slide`?(a.rotation.x=-1.1,a.position.y=.1,m=[-2.8,-2.8]):e===`sit`?(o[0].rotation.x=o[1].rotation.x=-1.4,m=[-1.2,-1.2]):e===`aim`?(f=c*.6*Math.min(1,n),m=[0,-1.5]):e===`mine`?m=[0,-1.4-Math.max(0,Math.sin(t*14))*1.2]:e===`hit`?(s.rotation.x=-.4,m=[-2.2,-2.2]):e===`win`?(m=[-2.8,-2.8],a.position.y=Math.abs(Math.sin(t*8))*.2):(a.position.y=Math.sin(t*2)*.012,d.rotation.z=Math.sin(t*1.3)*.05),e!==`jump`&&e!==`sit`&&(o[0].rotation.x=f,o[1].rotation.x=-f),u[0].rotation.x=m[0]||p,u[1].rotation.x=m[1]||-p,h&&(h.rotation.y=Math.sin(t*5)*.5),g.scale.setScalar(1-Math.min(.6,i.userData.air||0))},i.pose(`idle`,0),i}var av=[-2.2,0,2.2],ov=12,sv=170;function cv(e){let t=l0({back:e.back,sfx:e.sfx,stick:!1,bg:`#9fd3c7`,fog:[30,150],help:e.sfx&&matchMedia(`(hover: none)`).matches?`সোয়াইপ: ডানে-বাঁয়ে লেন, ওপরে লাফ, নিচে স্লাইড`:`← → লেন বদল · ↑ / স্পেস লাফ · ↓ স্লাইড`}),{scene:n,camera:r,input:i}=t;t.hemi.color.set(`#fff8e0`),t.hemi.groundColor.set(`#3f6a3a`);let a=e.rules===`quick`,o={stone:f0(`#c9b48f`),stone2:f0(`#b39b74`),moss:f0(`#6fa356`),trunk:f0(`#7a5232`),leaf:f0(`#3f9a4a`),leaf2:f0(`#2f7d3c`),rock:f0(`#8a8f99`),log:f0(`#8b5a2b`),coin:new L({color:`#ffd23a`,emissive:`#6a4a00`}),water:f0(`#3a8fd0`),pillar:f0(`#d6c49a`),vine:f0(`#2e6b2e`)},s={tile:new N(7.4,.6,ov),side:new N(14,.4,ov),trunk:new x(.35,.5,5,8),crown:new nr(2.2,0),rock:new at(.95,0),log:new x(.42,.42,7,12).rotateZ(Math.PI/2),coin:new x(.38,.38,.1,16).rotateX(Math.PI/2),pillar:new N(.8,3.2,.8),bar:new N(7.6,.35,.5),post:new x(.2,.2,2.4,8),magnet:new rt(.35,.14,8,16,Math.PI),shield:new mn(.45)},c=iv(e.char);c.rotation.y=Math.PI,n.add(c);let l=new ur;{let e=d0(new W(new tt(1.4,16,12),f0(`#2d4a2a`)));e.scale.set(1.2,1,1),e.position.y=1.6;let t=d0(new W(new tt(.8,14,10),f0(`#3d5f36`)));t.position.set(0,2.8,-.6);let n=new I({color:`#ffea3a`});for(let e of[-1,1]){let t=new W(new tt(.15,8,6),n);t.position.set(e*.3,2.95,-1.3),l.add(t);let r=d0(new W(new ne(.35,1.2,4,8),f0(`#2d4a2a`)));r.position.set(e*1.6,1.3,-.3),r.rotation.x=.6,l.add(r),l.userData[`a`+e]=r}let r=new W(new N(.7,.14,.1),new I({color:`#7a1010`}));r.position.set(0,2.55,-1.35),l.add(e,t,r)}n.add(l);let u=new ur;n.add(u);let d=[],f=[],p=[],m=[],h,g,_,v,y,b,S,C,w,T,E,D,O,k,A,j,ee,M,te,re,ie=`runo-dash-best-`+(a?`q`:`c`);re=+localStorage.getItem(ie)||0;function P(e){let t=new ur;t.position.z=e;let n=new W(s.tile,Math.round(e/ov)%2?o.stone:o.stone2);n.position.y=-.3,n.receiveShadow=!0,t.add(n);for(let e of[-1,1]){let n=new W(s.side,o.moss);n.position.set(e*10.7,-.5,0),n.receiveShadow=!0,t.add(n);for(let n=0;n<2;n++){let r=(n-.5)*ov*.5+(Math.random()-.5)*3,i=e*(7.5+Math.random()*9);if(Math.random()<.25){let n=new W(s.pillar,o.pillar);n.position.set(e*(5.6+Math.random()*2),1.4,r),n.rotation.z=(Math.random()-.5)*.2,n.castShadow=!0,t.add(d0(n,1.04))}else{let e=new W(s.trunk,o.trunk);e.position.set(i,2.2,r);let n=new W(s.crown,Math.random()<.5?o.leaf:o.leaf2);n.position.set(i,5.2+Math.random(),r),n.scale.setScalar(.8+Math.random()*.7),n.castShadow=!0,t.add(e,d0(n,1.04))}}}u.add(t),f.push(t)}function ae(e){let t=Math.min(1,C/1400),n=new ur;n.position.z=e;let r={z:e,g:n,kind:``,lanes:[]},i=Math.random();if(i<.32){let e=Math.random()<.35+t*.4?2:1,i=Math.floor(Math.random()*3);r.kind=`rock`,r.lanes=[0,1,2].filter(e=>e!==i).slice(0,e===2?2:1),e===1&&(r.lanes=[[0,1,2].filter(e=>e!==i)[Math.floor(Math.random()*2)]]);for(let e of r.lanes){let t=new W(s.rock,o.rock);t.position.set(av[e],.8,0),t.rotation.set(Math.random(),Math.random(),0),t.castShadow=!0,n.add(d0(t,1.05))}}else if(i<.56){r.kind=`log`;let e=new W(s.log,o.log);e.position.y=.42,e.castShadow=!0,n.add(d0(e,1.06))}else if(i<.8){r.kind=`bar`;let e=new W(s.bar,o.trunk);e.position.y=1.55,e.castShadow=!0,n.add(d0(e,1.06));for(let e of[-1,1]){let t=new W(s.post,o.trunk);t.position.set(e*3.8,1.2,0),n.add(t)}let t=new W(new N(7.2,.5,.2),o.vine);t.position.y=1.15,n.add(t)}else{r.kind=`gap`;let e=new W(new N(7.4,.2,3.2),o.water);e.position.y=-.05,n.add(e),r.len=3.2}u.add(n),d.push(r);let a=r.kind===`rock`?[0,1,2].find(e=>!r.lanes.includes(e)):Math.floor(Math.random()*3);for(let t=0;t<6;t++){let n=e+3+t*1.6;r.kind===`log`||r.kind;let i=new W(s.coin,o.coin);i.position.set(av[a],1,n),u.add(i),p.push(i)}if((r.kind===`log`||r.kind===`gap`)&&Math.random()<.7)for(let t=-2;t<=2;t++){let n=new W(s.coin,o.coin);n.position.set(av[a],1.2+(2.2-t*t*.45),e+t*1.3),u.add(n),p.push(n)}if(Math.random()<.07){let t=Math.random()<.5?`magnet`:`shield`,n=new W(s[t],new L({color:t===`magnet`?`#ff3a3a`:`#4ad8ff`,emissive:t===`magnet`?`#500`:`#035`}));n.position.set(av[Math.floor(Math.random()*3)],1.3,e-6),n.userData.pu=t,u.add(d0(n,1.08)),m.push(n)}}function oe(){for(let e of[...d.map(e=>e.g),...f,...p,...m])u.remove(e);d=[],f=[],p=[],m=[],h=0,_=1,g=0,v=0,y=0,b=0,S=a?15:13,C=0,w=0,T=!0,E=0,D=0,O=0,k=-28,A=ov,j=0,ee=!1,M=!1,te=9;for(let e=0;e*ov<194;e++)P(-e*ov+ov);for(A=-Math.floor(194/ov)*ov+ov;k>-170;)ae(k),k-=15+Math.random()*5;c.position.set(0,0,0),c.rotation.set(0,Math.PI,0),c.pose(`idle`,0),l.position.set(0,0,9),t.countdown().then(()=>{M=!0})}let se=()=>{let e=a?Math.max(0,60-j):null;t.hud(`<b>দূরত্ব <i>${c0(Math.floor(C))}</i> মি</b><b>কয়েন <i>${c0(w)}</i></b>${e==null?``:`<b>সময় <i>${c0(Math.ceil(e))}</i></b>`}${D>0?`<b>চুম্বক</b>`:``}${O>0?`<b>ঢাল</b>`:``}<b>সেরা <i>${c0(re)}</i></b>`)};function F(n){return O>0?(O=0,e.sfx?.hit?.(3),t.toast(`ঢাল বাঁচিয়ে দিল!`),!1):(T=!1,e.sfx?.boom?.(),t.big(n===`beast`?`ধরা!`:`ধপাস!`,900),!0)}function ce(){ee=!0;let n=Math.floor(C)+w*10;n>re&&(re=n,localStorage.setItem(ie,re));let r=e.bots.slice(0,Math.max(1,e.mode-1)).map(t=>[e.botName(t),Math.round((a?700:900)*(.55+Math.random()*.9))]),i=[[e.name===`তুমি`?`তুমি`:e.name,n],...r].sort((e,t)=>t[1]-e[1]),o=i[0][1]===n;setTimeout(()=>t.result({title:o?`তুমি সবার আগে!`:`আবার চেষ্টা করো!`,win:o,rows:[[`দূরত্ব`,c0(Math.floor(C))+` মি`],[`কয়েন`,c0(w)+` × ১০`],...i.map(([e,t],n)=>[`${c0(n+1)}. ${e}`,c0(t)]),[`তোমার সেরা`,c0(re)]],again:oe}),1100)}return t.loop((n,o)=>{if(!ee&&M&&T){j+=n,S=Math.min(a?30:28,S+n*(a?.3:.22));let r=i.swipe,o=i.pressed;(r===`left`||o.arrowleft||o.a)&&_>0&&(_--,e.sfx?.whoosh?.()),(r===`right`||o.arrowright||o.d)&&_<2&&(_++,e.sfx?.whoosh?.()),(r===`up`||o.arrowup||o.w||o[` `])&&v<=.001&&(y=10.5,b=0,e.sfx?.tick?.()),(r===`down`||o.arrowdown||o.s)&&(v>0&&(y=-16),b=.75);let s=S*n;h-=s,C+=s;let c=av[_];g+=(c-g)*Math.min(1,n*14),y-=30*n,(v=Math.max(0,v+y*n))===0&&(y=Math.max(0,y)),b=Math.max(0,b-n),E=Math.max(0,E-n),D=Math.max(0,D-n),O=Math.max(0,O-n);for(let n of d){if(n.done)continue;let r=h-n.z;if(r>.7||r<-(n.len||1)-.4){r<-(n.len||1)-.4&&(n.done=!0);continue}let i=av.indexOf(av.reduce((e,t)=>Math.abs(t-g)<Math.abs(e-g)?t:e)),a=!1;if(n.kind===`rock`&&n.lanes.includes(i)){if(Math.abs(g-av[i])<.9)a=!0;else{if(_=[0,1,2].find(e=>!n.lanes.includes(e)&&Math.abs(e-i)===1)??_,E>0&&(n.done=!0,F(`beast`)))break;E=5,e.sfx?.no?.(),t.toast(`হোঁচট! জানোয়ার কাছে চলে এল`),n.done=!0}}if(n.kind===`log`&&v<.75&&(a=!0),n.kind===`bar`&&b<=0&&(a=!0),n.kind===`gap`&&v<.2&&r<-.2&&(a=!0),a&&(n.done=!0,F()))break}for(let t of p){if(!t.visible)continue;let r=t.position.x-g,i=t.position.z-h,a=t.position.y-(v+.9);D>0&&Math.abs(i)<12&&(t.position.x-=r*Math.min(1,n*8),t.position.y-=a*Math.min(1,n*8),t.position.z-=i*Math.min(1,n*4)),Math.abs(r)<.8&&Math.abs(i)<.8&&Math.abs(a)<1.1&&(t.visible=!1,w++,e.sfx?.card?.())}for(let n of m)n.visible&&Math.abs(n.position.x-g)<.9&&Math.abs(n.position.z-h)<.9&&(n.visible=!1,n.userData.pu===`magnet`?(D=9,t.toast(`চুম্বক! কয়েন নিজে আসবে`)):(O=12,t.toast(`ঢাল! একবার বাঁচাবে`)),e.sfx?.special?.());for(;k>h-sv;)ae(k),k-=Math.max(11,17-C/300)+Math.random()*5;for(;A>h-sv-ov;)P(A),A-=ov;let l=e=>e.position.z>h+20;for(let e of[...f,...d.map(e=>e.g),...p,...m].filter(l))u.remove(e);f=f.filter(e=>!l(e)),d=d.filter(e=>!l(e.g)),p=p.filter(e=>!l(e)),m=m.filter(e=>!l(e)),a&&j>=60&&(T=!1,t.big(`সময় শেষ!`,900),e.sfx?.special?.()),se()}else!ee&&!T&&ce();c.position.set(g,v,h),c.rotation.z=(av[_]-g)*-.08,c.pose(M?T?b>0&&v===0?`slide`:v>.05?`jump`:`run`:`hit`:`idle`,o,S/14),te+=((T?E>0?3.2:9:.8)-te)*Math.min(1,n*2.5),l.position.set(g*.7,Math.abs(Math.sin(o*9))*.25,h+te),l.userData.a1.rotation.x=.6+Math.sin(o*9)*.6,l.userData[`a-1`].rotation.x=.6-Math.sin(o*9)*.6;for(let e of p)e.rotation.y=o*3;for(let e of m)e.rotation.y=o*2;let s=innerWidth/innerHeight<.9;r.position.set(g*.55,(s?5.4:4.4)+v*.3,h+(s?8.5:7.4)),r.lookAt(g*.45,1.2,h-7),t.sun.position.set(g+12,30,h+10),t.sun.target.position.set(g,0,h-6)}),se(),oe(),{stop:()=>t.stop()}}var lv=e=>document.getElementById(e),uv=Math.PI,dv=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,fv=e=>new Promise(t=>setTimeout(t,e)),pv=matchMedia(`(prefers-reduced-motion:reduce)`).matches,mv=(e,t)=>new Promise(n=>{pv&&(t=1);let r=performance.now(),i=a=>{let o=Math.min(1,Math.max(0,(a-r)/t));e(dv(o)),o<1?requestAnimationFrame(i):n()};requestAnimationFrame(i)}),hv=(e,t)=>{e.classList.remove(t),e.offsetWidth,e.classList.add(t)},gv={willReadFrequently:!0},_v=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),ey=Object.fromEntries(Object.entries(s.modes).map(([e,t])=>[e,{sub:t}])),ty=s.look,ny=s.variants,ry=Object.keys(ny);Object.entries(ey).forEach(([e,t])=>{t.label=`${_v(e)} জন`,t.seats=Array.from({length:e-1},(e,t)=>t+1)});function iy(e,t,n=`classic`){let r=li(e,t,n).map.image,i=document.createElement(`canvas`);i.width=200,i.height=310;let a=i.getContext(`2d`,gv);a.beginPath(),a.roundRect(0,0,200,310,15),a.clip(),a.drawImage(r,0,0,200,310);let o=document.createElement(`canvas`);o.width=130,o.height=185;let s=o.getContext(`2d`,gv);return s.filter=`blur(5px)`,s.drawImage(i,15,15,100,155),{cut:i,soft:o}}var ay;function oy(){let e=document.createElement(`canvas`);e.width=e.height=160;let t=e.getContext(`2d`,gv),n=fi(4),r=t.createImageData(160,160);for(let e=0;e<r.data.length;e+=4){let t=n()-.5;r.data[e]=r.data[e+1]=r.data[e+2]=t>0?255:0,r.data[e+3]=Math.abs(t)*(t>0?17:60)}return t.putImageData(r,0,0),e}function sy([e,t]){let n=document.createElement(`canvas`);n.width=1200,n.height=675;let r=n.getContext(`2d`,gv);r.fillStyle=`#070607`,r.fillRect(0,0,1200,675);let i=(e,t,n,i,a,o,s)=>{r.save(),r.translate(e,t),r.rotate(a),r.scale(n,i);let c=r.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,o),c.addColorStop(.45,o+`66`),c.addColorStop(1,o+`00`),r.globalAlpha=s,r.fillStyle=c,r.fillRect(-1,-1,2,2),r.restore()};return i(60,90,640,330,.5,e,.8),i(1160,520,640,330,.5,t,.75),i(600,300,430,330,0,e,.3),i(120,60,330,150,.5,`#ffffff`,.1),i(1130,560,330,150,.5,`#ffffff`,.09),r.fillStyle=r.createPattern(ay??=oy(),`repeat`),r.fillRect(0,0,1200,675),n}function cy(e,t,n,r,i,a,o,s){a=Math.min(a,r/2,i/2);let c=o*uv/180,l=s*uv/180,u=r/2-a,d=i/2-a;e.beginPath();for(let[r,i,o]of[[u,-d,-uv/2],[u,d,0],[-u,d,uv/2],[-u,-d,uv]])for(let s=0;s<=10;s++){let u=o+uv/2*s/10,d=r+Math.cos(u)*a,f=i+Math.sin(u)*a,p=850/(850+(d*Math.sin(l)-f*Math.sin(c)));e.lineTo(t+d*Math.cos(l)*p,n+f*Math.cos(c)*p)}e.closePath()}var ly=()=>er(()=>import(`./firebase-Dk1Q7jf3.js`),[]),uy=async e=>(await ly()).fbLogin(e),dy=async e=>(await ly()).fbSignup(e),fy=async e=>(await ly()).fbSaveProfile(e),py=async()=>(await ly()).fbLogout(),my=e=>document.getElementById(e),hy=Math.PI,gy=e=>new Promise(t=>setTimeout(t,e)),_y=matchMedia(`(prefers-reduced-motion:reduce)`).matches,e2=e=>[...new Intl.Segmenter(`bn`,{granularity:`grapheme`}).segment(e)].map(e=>e.segment);function t2(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=fi(12);t.lineCap=`round`,t.strokeStyle=`#fff`,t.fillStyle=`#fff`,t.beginPath(),t.arc(256,256,196,0,7),t.fill();for(let e=0;e<150;e++){let e=186+n()*48,r=n()*7,i=.25+n()*1.1;t.globalAlpha=e>206?.35+n()*.5:1,t.lineWidth=.8+n()*5,t.beginPath(),t.arc(256+n()*6,256+n()*6,e,r,r+i),t.stroke()}return e}function n2(e){let t=document.createElement(`canvas`);t.width=1024,t.height=200;let n=t.getContext(`2d`),r=fi(e);n.strokeStyle=`#fff`,n.lineCap=`round`;for(let e=0;e<170;e++){let e=26+r()*148,t=r()*170,i=1024-r()*260;n.globalAlpha=.35+r()*.65,n.lineWidth=1+r()*9,n.beginPath(),n.moveTo(t,e),n.bezierCurveTo(340,e-14,680,e+14,i,e+r()*8),n.stroke()}return t}function r2(e){let t=document.createElement(`canvas`);t.width=768,t.height=300;let n=t.getContext(`2d`),r=fi(e);for(let e=0;e<34;e++){let e=r(),t=90+e*588,i=34+r()*52,a=236-Math.sin(e*hy)*120*r()-20,o=n.createRadialGradient(t-i*.3,a-i*.4,i*.1,t,a,i);o.addColorStop(0,`#ffffff`),o.addColorStop(.72,`#ffffff`),o.addColorStop(1,`#fff3e6`),n.fillStyle=o,n.beginPath(),n.arc(t,a,i,0,7),n.fill()}n.globalCompositeOperation=`destination-in`;let i=n.createLinearGradient(0,120,0,285);return i.addColorStop(0,`#000`),i.addColorStop(.35,`#000`),i.addColorStop(1,`#0000`),n.fillStyle=i,n.fillRect(0,0,768,300),t}function i2(e){let t=new w,n=new re(32,1,.1,60);n.position.z=12;let r=e=>new C().setStyle(e,sn),i={a:{value:r(`#ff9a2e`)},b:{value:r(`#ee5a10`)},c:{value:r(`#ffe3bd`)}},a={a:r(`#ff9a2e`),b:r(`#ee5a10`),c:r(`#ffe3bd`)},o={value:0},s=new W(new _(2,2),new j({depthTest:!1,depthWrite:!1,uniforms:{...i,t:o,o:{value:new sr},asp:{value:1}},vertexShader:`varying vec2 v; void main(){ v=position.xy; gl_Position=vec4(position.xy,1.,1.); }`,fragmentShader:`varying vec2 v; uniform vec3 a,b,c; uniform float t,asp; uniform vec2 o;
      void main(){ vec2 p=(v-o)*vec2(asp,1.); float r=length(p), g=atan(p.y,p.x);
        float ray=smoothstep(-.12,.12,sin(g*14.+t*.22)); vec3 k=mix(c,vec3(1.),.35*(1.-smoothstep(0.,2.2,r)));
        k=mix(k,mix(c,a,.42),ray*smoothstep(.35,1.3,r)*.55); k=mix(k,a,smoothstep(1.1,3.2,r+v.y*-.35)*.55);
        vec2 h=fract(gl_FragCoord.xy/14.)-.5; k=mix(k,b,(1.-smoothstep(.1,.16,length(h)*(1.6-min(1.,r*.45))))*.16*smoothstep(.9,2.4,r)); gl_FragColor=vec4(k,1.); }`}));s.frustumCulled=!1,s.renderOrder=-50,t.add(s);let c=(e,n,r,i,a,o,s=1)=>{let c=new M(e),l=new W(new _(r,i),new j({transparent:!0,depthWrite:!1,uniforms:{map:{value:c},k:n,al:{value:s}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D map; uniform vec3 k; uniform float al; void main(){ vec4 c=texture2D(map,v); gl_FragColor=vec4(c.rgb*k,c.a*al); }`}));return l.position.z=a,l.renderOrder=o,t.add(l),l},l={value:new _r(1,1,1)},u=c(t2(),i.a,6.1,6.1,-2.4,-30),d=c(n2(5),i.b,11,1.7,-3,-31,.85),f=c(n2(9),i.a,13,2.2,-3.4,-32,.8),p=[[3,-1.6,5.6,2.2,-26],[7,-.4,4.4,1.7,-24],[11,1.5,5.4,2.1,30]].map(([e,t,n,r,i],a)=>{let o=c(r2(e),l,n,r,t,i,a===2?.92:.8);return o.drift=[.1,-.07,.05][a],o}),m={},h=null,g=0,v=e=>{if(h?.id===e)return;let n=h;h=m[e]??=(()=>{let n=rr(e,8,si[e].face<0?e+`-m`:e);return t.add(n.m),n})();for(let e of Object.values(m))e.m.visible=e===h;h.calm(),h.born=0,n&&h.act(`joy`,.8);let r=si[e].theme;a.a.setStyle(r[0],sn),a.b.setStyle(r[1],sn),a.c.setStyle(r[2],sn)},y=an.map(([n,r])=>{let i=e.card(n,r);return t.add(i),i}),b=[],x={x:0,y:0,mx:0,my:0},S=0,T=0,E=!1,D=0,O=0,k=1;addEventListener(`pointermove`,e=>{x.mx=e.clientX/innerWidth*2-1,x.my=e.clientY/innerHeight*2-1});let A=lt;return{scene:t,camera:n,update:function(e,r){let c=innerWidth,l=innerHeight;n.aspect=c/l;let m=Math.tan(hy*16/180)*12,_=m*n.aspect;E=c/l<.95,n.updateProjectionMatrix(),D=E?0:-_*.46,O=E?m*.63:-m*.04,k=E?Math.min(_*1.02,m*.6)/3.05:Math.min(m*1.75,_*.98)/6.1,x.x+=(x.mx-x.x)*e*3,x.y+=(x.my-x.y)*e*3,_y&&(x.x=x.y=0),n.position.x=x.x*.55,n.position.y=-x.y*.3,n.lookAt(0,0,0),o.value=_y?0:r,s.material.uniforms.asp.value=n.aspect,s.material.uniforms.o.value.set(D/_,O/m);let v=1-Math.exp(-e*4);for(let e in a)i[e].value.lerp(a[e],v);if(u.position.x=D,u.position.y=O+.25*k,u.scale.setScalar(k*(1+Math.sin(r*.8)*.012+g*.1)),u.rotation.z=r*.05,d.position.set(D+2.4*k,O-2.2*k,-3),d.rotation.z=.34,f.position.set(_*.72,m*.72,-3.4),f.rotation.z=.62+Math.sin(r*.3)*.02,p.forEach((e,t)=>{let n=_+4;e.position.x=(r*e.drift+[.2,.9,.55][t]*n*2)%(n*2)-n,e.position.y=[-m*.62,-m*.8,-m*.98][t]-(E?-m*1.02:0)+Math.sin(r*.5+t)*.05,e.visible=!(E&&t===2)}),h){h.born=Math.min(1,h.born+e*1.7);let[t,n,i,a]=h.C.box,[o,s]=h.C.size,c=Math.min(5.1/(a-n),5.6/(i-t))*k,l=1-(1-h.born)**3,u=h.C.face===1?1:-1;h.amp=.012*k/c*.8,h.scale(c*(.86+.14*l),1),h.u.fade.value=l,h.m.position.set(D-u*((t+i)/2-o/2)*c,O-2.75*k+(a-s/2)*c-(1-l)*1.4*k-(E?0:.1),0),h.update(e,r)}g=Math.max(0,g-e),T=Math.max(0,T-e*1.4),S+=e*(_y?0:.34+T*3.4),y.forEach((e,t)=>{let n=S+t/y.length*hy*2,i=3.05*k,a=Math.sin(n)*2.3*k;e.position.set(D+Math.cos(n)*i,O+.1*k+Math.sin(n)*-.85*k+Math.sin(r*1.2+t*2)*.08,a),e.scale.setScalar(.62*k),e.rotation.set(.12+Math.sin(r*.9+t)*.16,-n+hy/2+Math.sin(r*.7+t*1.7)*.4,.16*Math.sin(t*2.4)),e.traverse(e=>{e.renderOrder=a>0?10+a:-10+a})});for(let n of[...b]){n.t+=e/.9;let r=n.t;r>=1?(t.remove(n.g),b.splice(b.indexOf(n),1)):(n.g.position.set(n.x0+(D-n.x0)*r,n.y0+(O+.4-n.y0)*r+Math.sin(r*hy)*1.5,1.6-r*1.2),n.g.rotation.set(r*5,r*8,n.r+r*3),n.g.scale.setScalar(.4*k*(1-r*.55)))}},show:v,get cat(){return h},rush(e){T=Math.max(T,e)},cheer(){g=1.2,T=1.6,h.act(`joy`,2.4)},toss(){if(_y||b.length>7)return;let n=Math.tan(hy*16/180)*12,r=n*innerWidth/innerHeight,i=e.card(...A[Math.floor(Math.random()*A.length)]);i.traverse(e=>{e.renderOrder=40}),t.add(i),b.push({g:i,t:0,r:Math.random()*6,x0:E?(Math.random()-.5)*r:r*(.08+Math.random()*.25),y0:E?-n*.1:(Math.random()-.6)*n*.9})}}}var a2=[`kkkkkkk krrrrrk krwwwrk krwrwrk krwwwrk krrrrrk kkkkkkk`,`...kk.. ..kyk.. .kyyk.. kyyyykk .kkyyyk ..kyyk. ..kkk..`,`.kkkkk. kbbbbbk kbwbbbk kbbwbbk kbbbwbk kbbbbbk .kkkkk.`,`...k... ..kyk.. kkkykkk kyyyyyk .kyyyk. kyykyyk kkk.kkk`,`kkkkkkk kggkggk kgggggk kkgwgkk kgggggk kggkggk kkkkkkk`],o2={k:`#1d1512`,r:`#d3202f`,y:`#f2c512`,b:`#1683c8`,g:`#23a04a`,w:`#ffffff`},s2=e=>`<svg viewBox="0 0 7 7" shape-rendering="crispEdges">${e.split(` `).map((e,t)=>[...e].map((e,n)=>o2[e]?`<rect x="${n}" y="${t}" width="1.02" height="1.02" fill="${o2[e]}"/>`:``).join(``)).join(``)}</svg>`,c2=0;async function l2(e,t){let n=++c2,r=e2(t);if(e.setAttribute(`aria-label`,t),_y){e.textContent=t;return}let i=a2.map((e,t)=>{let n=document.createElement(`i`);return n.innerHTML=s2(e),n.style.animationDelay=t*60+`ms`,n});e.replaceChildren(...i),await gy(560);for(let t=0;t<r.length;t++){if(n!==c2)return;let a=Object.assign(document.createElement(`span`),{textContent:r[t]});r[t]===` `&&(a.innerHTML=`&nbsp;`);let o=i.filter(e=>e.isConnected&&!e.classList.contains(`eaten`));e.insertBefore(a,o[0]||null),o.length>Math.ceil(a2.length*(r.length-1-t)/r.length)&&(o[0].classList.add(`eaten`),setTimeout(()=>o[0].remove(),260)),await gy(Math.max(45,95-r.length*2))}}var u2=new WeakMap;function d2(e,t){if(clearTimeout(u2.get(e)),_y){e.placeholder=t[0];return}let n=0,r=0,i=!1,a=()=>{let o=e2(t[n]);r+=i?-1:1,e.placeholder=o.slice(0,r).join(``)+(r<o.length?`|`:``);let s=i?34:85;r===o.length&&(i=!0,s=1700),r<=0&&(i=!1,n=(n+1)%t.length,s=350),u2.set(e,setTimeout(a,s))};a()}var f2=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(f2||{}),p2=[0,1],m2=[1,0],h2=[2,3],g2=[3,2],_2={L:p2,M:m2,Q:h2,H:g2},e4=/^\d*$/,t4=/^[A-Z0-9 $%*+./:-]*$/,n4=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,r4=1,i4=40,a4=3,o4=3,s4=40,c4=10,l4=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],u4=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],d4=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<r4||e>i4)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,f2.Timing),this.setFunctionModule(e,6,e%2==0,f2.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,p4(r,e));this.setFunctionModule(8,7,p4(r,6)),this.setFunctionModule(8,8,p4(r,7)),this.setFunctionModule(7,8,p4(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,p4(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,p4(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,p4(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=p4(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,f2.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,f2.Alignment)}setFunctionModule(e,t,n,r=f2.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==l3(t,n))throw RangeError(`Invalid argument`);let r=u4[n[0]][t],i=l4[n[0]][t],a=Math.floor(c3(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=u3(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=d3(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(c3(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=p4(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?++r===5?e+=a4:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*s4),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*s4}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?++r===5?e+=a4:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*s4),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*s4}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=o4)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*c4}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function f4(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function p4(e,t){return!!(e>>>t&1)}var m4=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},h4=[1,10,12,14],g4=[2,9,11,13],_4=[4,8,16,16];function e3(e,t){return e[Math.floor((t+7)/17)+1]}function t3(e){let t=[];for(let n of e)f4(n,8,t);return new m4(_4,e.length,t)}function n3(e){if(!i3(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);f4(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new m4(h4,e.length,t)}function r3(e){if(!a3(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=n4.indexOf(e.charAt(n))*45;r+=n4.indexOf(e.charAt(n+1)),f4(r,11,t)}return n<e.length&&f4(n4.indexOf(e.charAt(n)),6,t),new m4(g4,e.length,t)}function i3(e){return e4.test(e)}function a3(e){return t4.test(e)}function o3(e,t){let n=0;for(let r of e){let e=e3(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function s3(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function c3(e){if(e<r4||e>i4)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function l3(e,t){return Math.floor(c3(e)/8)-l4[t[0]][e]*u4[t[0]][e]}function u3(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=f3(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=f3(n,2)}return t}function d3(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=f3(t,e))}return n}function f3(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function p3(e,t,n=1,r=40,i=-1,a=!0){if(!(r4<=n&&n<=r&&r<=i4)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=l3(o,t)*8,i=o3(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[m2,h2,g2])a&&s<=l3(o,e)*8&&(t=e);let c=[];for(let t of e){f4(t.mode[0],4,c),f4(t.numChars,e3(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=l3(o,t)*8;f4(0,Math.min(4,l-c.length),c),f4(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)f4(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new d4(o,t,u,i)}function m3(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?e===``?[]:i3(e)?[n3(e)]:a3(e)?[r3(e)]:[t3(s3(e))]:Array.isArray(e)?[t3(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=p3(c,_2[n],i,a,o,r),u=h3({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function h3(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=f2.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}function g3(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function _3(e,t={}){let n=m3(e,t),{pixelSize:r=10,whiteColor:i=`white`,blackColor:a=`black`}=t,o=n.size*r,s=n.size*r,c=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${o}">`,l=[];for(let e=0;e<n.size;e++)for(let t=0;t<n.size;t++){let i=t*r,a=e*r;n.data[e][t]&&l.push(`M${i},${a}h${r}v${r}h-${r}z`)}return c+=`<rect fill="${g3(i)}" width="${s}" height="${o}"/>`,c+=`<path fill="${g3(a)}" d="${l.join(``)}"/>`,c+=`</svg>`}var e6=e=>document.getElementById(e),t6=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),J=(e,t,...n)=>{let r=document.createElement(e);return t&&(r.className=t),r.append(...n.filter(e=>e!=null)),r},n6=(e,t,n)=>{let r=J(`button`,e,t);return r.type=`button`,r.onclick=n,r},r6=e=>{let t=J(`i`,`face`);return t.style.backgroundImage=`url(${dr(e)})`,t.dataset.c=e,t},i6=e({boom:()=>ob,card:()=>_6,cry:()=>gb,gameOpen:()=>mb,hit:()=>ib,laugh:()=>hb,loadDone:()=>db,loadTick:()=>ub,lose:()=>lb,mute:()=>d6,no:()=>nb,play:()=>eb,portalOpen:()=>fb,shuffle:()=>tb,special:()=>rb,tick:()=>g6,uiReveal:()=>pb,unlock:()=>u6,uno:()=>sb,volume:()=>f6,whoosh:()=>ab,win:()=>cb}),a6,o6,s6,c6=!1,l6=.5;function u6(){if(!a6){a6=new AudioContext,o6=a6.createGain(),o6.gain.value=c6?0:l6,o6.connect(a6.destination),s6=a6.createBuffer(1,a6.sampleRate,a6.sampleRate);let e=s6.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}a6.state===`suspended`&&a6.resume()}function d6(e){c6=e,o6&&(o6.gain.value=e?0:l6)}function f6(e){l6=Math.max(0,Math.min(1,e))*.8,o6&&(o6.gain.value=c6?0:l6)}function p6(e,t,n){let r=a6.createGain(),i=a6.currentTime+t;return r.gain.setValueAtTime(e,i),r.gain.exponentialRampToValueAtTime(.001,i+n),r.connect(o6),[r,i]}function m6(e,t,n,r=0,i=.8){if(!a6)return;let[a,o]=p6(e,r,t),s=a6.createBufferSource(),c=a6.createBiquadFilter();s.buffer=s6,c.type=`bandpass`,c.frequency.value=n,c.Q.value=i,s.connect(c).connect(a),s.start(o,Math.random()*.5,t)}function h6(e,t,n,r,i=0,a=`triangle`){if(!a6)return;let[o,s]=p6(n,i,r),c=a6.createOscillator();c.type=a,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(t,s+r),c.connect(o),c.start(s),c.stop(s+r)}var g6=()=>m6(.12,.03,3800),_6=()=>m6(.28,.08,2200+Math.random()*900),eb=()=>{m6(.5,.1,1500),h6(190,80,.4,.1,.02,`sine`)},tb=()=>{for(let e=0;e<9;e++)m6(.2,.05,2600,e*.035)},nb=()=>{h6(170,140,.2,.12,0,`square`)},rb=()=>{h6(330,660,.25,.16),h6(500,990,.2,.2,.08)},ib=e=>{h6(260,45,.7,.4,0,`sine`),m6(.4,.25,500),h6(200+e*12,90,.14,.3,0,`sawtooth`)},ab=()=>{for(let e=0;e<12;e++)m6(.05+e*.035,.16,400+e*260,e*.075,.6);h6(60,240,.3,1,0,`sine`)},ob=()=>{h6(130,28,1,.9,0,`sine`),m6(.7,.6,260)},sb=()=>{[523,659,988].forEach((e,t)=>h6(e,e,.3,.2,t*.08))},cb=()=>{[523,659,784,1047,1319].forEach((e,t)=>h6(e,e,.3,.35,t*.11))},lb=()=>{[392,330,262].forEach((e,t)=>h6(e,e*.97,.25,.35,t*.16))},ub=e=>{if(!a6||a6.state!==`running`)return;let t=290+e*600;h6(t,t*1.09,.14+e*.12,.065,0,`triangle`),h6(t*2,t*2.08,.05+e*.05,.04,.005,`sine`),m6(.09+e*.06,.025,2400+e*2200,0,1.3)},db=()=>{a6&&a6.state===`running`&&([523,659,784,988,1175].forEach((e,t)=>h6(e,e*1.015,.24,.42,t*.05,`triangle`)),h6(131,262,.22,.45,0,`sine`),m6(.28,.45,1400,.02,.65))},fb=()=>{if(a6&&a6.state===`running`){h6(150,420,.24,.55,0,`sine`),h6(330,660,.14,.45,.08,`triangle`);for(let e=0;e<6;e++)m6(.06+e*.035,.14,650+e*320,e*.06,.75)}},pb=()=>{a6&&a6.state===`running`&&([587,784,988,1175].forEach((e,t)=>h6(e,e*1.02,.11,.2,t*.065,`sine`)),m6(.09,.12,3400,.04,1.1))},mb=()=>{a6&&a6.state===`running`&&(ob(),[262,392,523,659,784].forEach((e,t)=>h6(e,e*1.01,.2,.42,.06+t*.045,`triangle`)))},hb=(e=1)=>{for(let t=0;t<6;t++){let n=(430-t*22+t%2*30)*e;m6(.13,.05,1900,t*.13),h6(n*1.25,n*.8,.16,.1,t*.13+.02,`sawtooth`)}},gb=(e=1)=>{for(let t=0;t<3;t++){let n=t*.42;h6(520*e,330*e,.16,.34,n),h6(790*e,500*e,.06,.3,n+.02,`sine`),m6(.06,.12,3200,n+.3)}},_b=[{urls:[`stun:stun.cloudflare.com:3478`,`stun:stun.l.google.com:19302`,`stun:stun1.l.google.com:19302`]}],e8=`runo-voice`,t8={mic:`<path d="M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5"/>`,micOff:`<path d="M15 9.5v-3a3 3 0 0 0-5.6-1.5M9 9v2.5a3 3 0 0 0 4.6 2.5M6 11a6 6 0 0 0 9.5 4.9M18 11a6 6 0 0 1-.6 2.6M12 17v3.5M4 4l16 16"/>`,spk:`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>`,spkOff:`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="m16 10 4.5 4.5M20.5 10 16 14.5"/>`,minus:`<path d="M6 12h12"/>`,plus:`<path d="M6 12h12M12 6v12"/>`,more:`<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>`},n8=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,r8=e=>String(e).replace(/\d/g,e=>`০১২৩৪৫৬৭৮৯`[e]),i8=e=>r8(Math.round(e).toLocaleString(`en-US`)),a8=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,o8=a8(`<path d="M14.5 5 7.5 12l7 7"/>`),s8=a8(`<path d="m9.5 5 7 7-7 7"/>`);ii(),document.body.classList.add(`booted`,`menu-on`);var Y=e=>document.getElementById(e),c8=`runo-dash`,X={mode:fa.mode,speed:1,sound:!0,theme:`arena`,rules:`classic`,name:`তুমি`,char:`shark`,bots:{},pic:null};try{Object.assign(X,JSON.parse(localStorage.getItem(c8))||{})}catch{}si[X.char]||(X.char=`shark`),fa.modes.includes(+X.mode)||(X.mode=fa.mode),pa.includes(X.rules)||(X.rules=pa[0]),document.getElementById(`r-list`).insertAdjacentHTML(`beforeend`,s.rules);var l8=null;function u8(e=l8||X.rules){l8=e;let t=Y(`d-rules`);t.dataset.r=e,t.querySelectorAll(`.r-tabs button`).forEach(t=>t.classList.toggle(`on`,t.dataset.r===e))}var d8=()=>{try{localStorage.setItem(c8,JSON.stringify(X))}catch{p8(`ব্রাউজারে জায়গা কম, সেটিংস সেভ হয়নি`)}},f8,p8=(e,t=3200)=>{let n=Y(`note`);n.textContent=e,n.classList.add(`on`),clearTimeout(f8),f8=setTimeout(()=>n.classList.remove(`on`),t)},Z,Q,m8=0,h8=0,g8=null,_8=!0,ex,tx=[];cv&&document.body.classList.add(`action-game`);var nx=null,$=null,rx=()=>Z?.n||X.mode,ix=e=>(e-m8+rx())%rx(),ax=e=>Y(`seats`).children[ix(e)],ox=e=>e===m8?$?tx[e].name:X.name:tx[e].name,sx=e=>new Promise(t=>setTimeout(t,e/($?$.queue.length>1?2.5:1:X.speed))),cx=e=>X.bots[e]||si[e].name,lx=e=>[{name:X.name,char:X.char},...en.filter(e=>e!==X.char).slice(0,e-1).map(e=>({name:cx(e),char:e,bot:!0}))];function ux(e,t=2e3){Y(`toast`).innerHTML=``,Y(`toast`).append(Object.assign(document.createElement(`span`),{textContent:e})),Y(`toast`).classList.add(`on`),clearTimeout(ex),ex=setTimeout(()=>Y(`toast`).classList.remove(`on`),t)}function dx(e,t=`#fff`){let n=Y(`burst`);n.textContent=e,n.style.color=t,n.style.fontSize=e.length>9?q.tall?`104px`:`120px`:``,n.classList.remove(`go`),n.offsetWidth,n.classList.add(`go`)}function fx(e,t=!1){let n=[...e].map(e=>e.codePointAt(0).toString(16)).filter(e=>e!==`fe0f`).join(`-`),r=Object.assign(document.createElement(`img`),{className:`emo-img`,alt:e,draggable:!1,decoding:`async`,src:t?`https://cdn.jsdelivr.net/gh/iamcal/emoji-data@master/img-apple-160/${n}.png`:`https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/${n}.png`});return r.onerror=()=>r.replaceWith(document.createTextNode(e)),r}function px(e,t,n=``){let r=ax(e).querySelector(`.say`);n===`emo`?r.replaceChildren(fx(t,!0)):r.textContent=t,r.className=`say `+n,r.offsetWidth,r.classList.add(`go`)}Y(`seats`).append(...Array.from({length:7},(e,t)=>{let n=document.createElement(`div`);return n.className=`seat`,n.innerHTML=`${t?``:`<img alt="" hidden><video muted playsinline autoplay hidden></video>`}<div class="plate"><b></b><small>চালছে</small><u></u></div><i class="count wide"></i><div class="say"></div>`,n}));function mx(){let e=document.documentElement.style;for(let t of[`W`,`H`,`cx`,`cy`,`k`])e.setProperty(`--`+t,q[t]);e.setProperty(`--raise`,Q.raised+`px`),document.body.classList.toggle(`tall`,q.tall),document.body.classList.toggle(`small`,q.small),[...Y(`seats`).children].forEach((e,t)=>{let n=Q.slots[t];if(e.hidden=!n||!Z||t>=rx(),!n)return;let r=Math.min(n.w,n.h*1.05),i=n.x-r/2,a=n.y-n.h,o=(t,n,r)=>{let o=e.querySelector(t);o.style.left=n-i+`px`,o.style.top=r-a+`px`};e.style.cssText=`left:${i}px;top:${a}px;width:${r}px;height:${n.h}px`,o(`.plate`,...n.plate),o(`.count`,...n.count);let s=e.querySelector(`.say`);t===0?(s.style.top=`-22px`,s.style.left=r*.08+`px`,s.style.right=`auto`):(s.style.top=Math.max(6-a,n.h*.1)+`px`,s.style.left=n.x<q.W*.62?r*.72+`px`:`auto`,s.style.right=n.x<q.W*.62?`auto`:r*.8+`px`)})}function hx(e,t){tx=e,m8=t,Q.arrange(rx());let n=[];e.forEach((e,t)=>{n[ix(t)]=e.char}),Q.chars.seat(n,Q.slots),Q.chars.calm(),mx(),m9()}var gx=()=>{let e=[];tx.forEach((t,n)=>{e[ix(n)]=t.char}),Q.chars.seat(e,Q.slots)};function _x(){t9(),Z&&(gx(),mx(),m9(),Q.board.sync(Z,m8,{instant:!0}),p5({stagger:0}))}var e5=Y(`roll`),t5=e5.querySelector(`canvas`);function n5(e){let t=t5.getContext(`2d`);t.clearRect(0,0,120,120),t.drawImage(_i(e||6,120),0,0)}function r5(){for(let e=0;e<rx();e++){let t=ax(e);if(!t)continue;let n=t.querySelector(`.count`),r=Z.turn===e&&Z.phase!==`over`;t.hidden=!1;let i=o0.badge(Z,e);n.textContent=i??``,n.hidden=i==null||i===``,n.classList.toggle(`made`,!!o0.made?.(Z,e)),t.style.setProperty(`--pc`,o0.color(Z,e)),t.querySelector(`.plate b`).textContent=ox(e),t.querySelector(`.plate small`).textContent=o0.status(Z,e,m8,r),t.classList.toggle(`on`,r)}let e=Y(`score`);e.hidden=!1,e.innerHTML=o0.score(Z,ox,m8),a5(),Q.turn(Z.phase===`over`?-1:ix(Z.turn),1),c5()}var i5=()=>!!g8&&!_8&&Z&&Z.phase!==`over`;function a5(){let e=i5(),t=o0.buttons(Z,m8,e)||[],n=t.find(e=>e.a?.t===`roll`),r=t.filter(e=>e!==n);e5.hidden=!n&&!o0.dice,e5.disabled=!(e&&n&&!n.off),n?.label&&(e5.querySelector(`span`).textContent=n.label),(o0.dice||n)&&n5(Z.die||Z.last?.die);let i=Y(`acts`);i.hidden=!r.length,i.replaceChildren(...r.map(t=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`act `+(t.cls||``),n.innerHTML=t.html||``,t.html||(n.textContent=t.label),n.disabled=!e||!!t.off,n.onclick=()=>t.run?t.run({S:Q,G:Z,me:m8}):u7(t.a),n}));let a=Y(`tray`),o=o0.tray?.(Z,m8,e,u7);a.hidden=!o||!o.length,o&&a.replaceChildren(...o);let s=Y(`info`),c=o0.info?.(Z,m8,ox);if(s.hidden=!c,c){s.innerHTML=c;let e=Y(`score`);s.style.left=e.offsetLeft+`px`,s.style.top=e.offsetTop+e.offsetHeight+12+`px`,s.style.width=e.offsetWidth+`px`}}var o5=null,s5=3e4;function c5(){let e=$||o5;if(document.querySelectorAll(`.plate u`).forEach(e=>{e.className=``}),!e?.due||Z.phase===`over`||e.queue.length)return;let t=e.due-performance.now(),n=ax(Z.turn).querySelector(`u`);t<=0||tx[Z.turn].bot||(n.offsetWidth,n.style.animationDuration=e.turnMs+`ms`,n.style.animationDelay=Math.min(0,t-e.turnMs)+`ms`,n.className=`run`)}var l5=null,u5=-1,d5=()=>o0.cards?.(Z,m8)?.hands?.[m8]||[];function f5(){let e=o0.cards?.(Z,m8);if(!e)return null;let t=[];for(let n=0;n<rx();n++)t[ix(n)]=e.hands[n]||[];return{hands:t,trick:(e.trick||[]).map(e=>({s:ix(e.p),card:e.card})),sweep:e.sweep==null?void 0:ix(e.sweep)}}function p5(e={}){let t=f5();if(t)return iS?.open&&!e.preview&&(t.hands[0]=[]),u5>=t.hands[0].length&&(u5=-1),Q.sync(t,{sel:u5,...e})}async function m5(e){r5(),await Promise.all([Q.board.sync(Z,m8,e),p5(e)])}var h5=`runo-dash-saved`;function g5(){if(!($||!Z||iS.open))try{localStorage.setItem(h5,JSON.stringify({g:Z.snapshot(),v:fa.id,table:tx,me:m8,at:Date.now()}))}catch{}}function _5(){try{localStorage.removeItem(h5)}catch{}}function e7(){try{let e=JSON.parse(localStorage.getItem(h5));return!e?.g||e.v!==fa.id||!Array.isArray(e.table)?null:Date.now()-(e.at||0)>864e5?(_5(),null):e}catch{return null}}async function t7(e){_8=!0,Q.board.clear(),Q.chars.calm(),Q.board.show?.(6),await m5({instant:!0}),tb(),await sx(400)}async function n7(){let e=++h8,t=()=>e===h8;if(await t7(t),t()){for(g5();t()&&Z.phase!==`over`;){let e=Z.turn,n=e===m8?await r7(t):await i7(e,t);if(!t())return;if(n){if(await o7(e,n,t),!t())return;g5()}}t()&&(g5(),await sx(500),t()&&p7())}}async function r7(e){_8=!1;let t=0;$||(o5={due:performance.now()+s5,turnMs:s5,queue:[]},t=setTimeout(()=>{e()&&(p8(`সময় শেষ, তোমার হয়ে চাল দেওয়া হলো`),g8?.(da(Z)))},s5));try{let e=new Promise(e=>{g8=e,l5=()=>e(null)});Q.board.hilite(Z,m8,!0);let t=o0.auto?.(Z,m8);return t&&setTimeout(()=>g8?.(t),450),r5(),await e}finally{l5=g8=null,_8=!0,clearTimeout(t),o5=null,Q.board.hilite(Z,m8,!1),a5()}}async function i7(e,t){for(r5(),await sx(o0.botWait?.(Z)??600);t()&&document.querySelector(`dialog[open]`);)await new Promise(e=>setTimeout(e,200));return da(Z)}var a7={say:(...e)=>px(...e),burst:(...e)=>dx(...e),toast:(...e)=>ux(...e),note:(...e)=>p8(...e),sfx:i6,get S(){return Q},at:e=>ix(e),name:e=>ox(e),get me(){return m8},get G(){return Z},sleep:e=>sx(e),act:(e,t,n)=>Q.chars.act(ix(e),t,n)};async function o7(e,t,n,r){let i;if(!(i=r?r.x??!0:function(e,t,n){return!n||n.t!==`run`?!1:e.act(t,n)}(Z,e,t))){r?(Z=la(r.s),await m5()):e===m8&&(nb(),ux(o0.why?.(Z,t)||`এই চাল দেওয়া যায় না`,1600));return}let a=Z;i.die&&Q.board.roll&&(tb(),Q.chars.act(ix(e),`toss`),await Q.board.roll(i.die,650/($?1:X.speed),e,i),n5(i.die),g6()),r&&(Z=la(r.s)),n()&&(await o0.before?.(a7,e,t,i),r5(),await Promise.all([Q.board.sync(Z,m8,{a:t,p:e,res:i,before:a}),p5()]),n()&&(await o0.show(a7,e,t,i),n()&&r5()))}async function s7(e){let t=++h8,n=()=>t===h8&&!!$,r=()=>new Promise(e=>{$.wake=e});for(e?await t7(n):(_8=!0,await m5({instant:!0}));n();){if(!$.queue.length){if(Z.phase===`over`){r5(),Y(`d-end`).open||(await sx(600),n()&&!$.queue.length&&p7()),n()&&!$.queue.length&&await r();continue}if(Z.turn!==m8){_8=!0,r5(),$.queue.length||await r();continue}let e=await r7(n);if(!n())return;if(!e)continue;_8=!0,r5(),ti({t:`act`,a:e})||ux(`সংযোগ নেই, আবার যুক্ত হচ্ছে…`,4e3),$.queue.length||await r();continue}let e=$.queue.shift(),{p:t,a:i}=e;i.t!==`again`&&await o7(t,i,n,e)}}function c7(e){if(!$)return;$.queue.push(e);let t=$.wake;$.wake=null,t?.(),l5?.()}var l7=e=>performance.now()+e;U(`start`,async e=>{h8++,l5?.(),g8=null,$={queue:[],wake:null,due:l7(e.left),turnMs:e.turnMs};let t=$;if(await nS,oS.open)for(oS.close();oS.open||iS.busy;)await new Promise(e=>setTimeout(e,100));for(;iS.open&&iS.busy;)await new Promise(e=>setTimeout(e,60));if($!==t)return;document.querySelectorAll(`dialog[open]`).forEach(e=>e.close());let n=()=>{_5(),Z=la(e.s),Q.setDeckStyle(e.rules),Q.clear(),Q.board.clear(),hx(e.seats,e.me),s7(e.fresh)};iS.open?(eS=n,await iS.play(e.seats.length)||n()):n()}),U(`act`,e=>{$&&e.s&&($.due=l7(e.left),c7({p:e.p,a:e.a,s:e.s,x:e.x}))}),U(`no`,()=>c7({p:m8,a:{t:`again`}})),U(`seat`,e=>{$&&tx[e.p]&&(p8(`${tx[e.p].name} চলে গেছে, তার জায়গায় বট খেলছে`),tx[e.p].bot=!0)}),U(`room`,e=>{$&&tx.forEach((t,n)=>{let r=e.players.find(e=>e.uid&&e.uid===t.uid);ax(n)?.classList.toggle(`away`,!!r&&!r.on)})}),U(`down`,()=>{$&&ux(`সংযোগ গেছে, আবার যুক্ত হচ্ছে…`,6e4)}),U(`me`,()=>{$&&setTimeout(()=>{$&&!sS.room?(p8(`খেলাটা আর চলছে না`),_S()):Y(`toast`).classList.remove(`on`)},1500),nC()}),U(`elsewhere`,()=>{p8(`অন্য ট্যাবে বা ফোনে এই অ্যাকাউন্ট খোলা হয়েছে`),$&&_S()});function u7(e){if(!g8||_8||!e)return;let t=g8;g8=null,t(e)}var d7=()=>i5()&&(o0.buttons(Z,m8,!0)||[]).some(e=>e.a?.t===`roll`&&!e.off);function f7(){d7()&&u7({t:`roll`})}e5.onclick=f7;function p7(){let e=Z.winners?.length?Z.winners:[Z.winner],t=e.includes(m8),n=!$||sS.host,r=e[0],i=o0.end(Z,m8,ox);!$&&Z.over&&ti({t:`solo`,won:t}),(t?cb:lb)(),e.forEach(e=>{e>=0&&Q.chars.act(ix(e),`joy`,5)});for(let t=0;t<rx();t++)e.includes(t)||Q.chars.act(ix(t),`cry`,2.5);r>=0&&px(r,`জিতে গেছি!`,`joy`),Y(`d-end`).querySelector(`h2`).textContent=i.title||(t?`তুমি জিতেছো!`:r>=0?`${ox(r)} জিতেছে!`:`ড্র!`),Y(`rows`).replaceChildren(...i.rows.map(([t,n,r])=>{let i=document.createElement(`div`),a=document.createElement(`i`);i.className=`row`+(e.includes(t)?` win`:``),a.className=`face`,a.style.backgroundImage=`url(${dr(tx[t].char)})`;let o=Object.assign(document.createElement(`span`),{textContent:ox(t)});return r&&o.append(Object.assign(document.createElement(`small`),{className:`sub`,textContent:`  `+r})),i.append(a,o,Object.assign(document.createElement(`span`),{textContent:n})),i})),Y(`goal`).textContent=i.goal||``,Y(`next`).disabled=!n,Y(`next`).textContent=n?`আবার খেলি`:`হোস্ট আবার শুরু করবে`,Y(`d-end`).showModal()}Y(`d-end`).oncancel=e=>e.preventDefault(),Y(`next`).onclick=()=>{if($)return ti({t:`next`});Y(`d-end`).close(),h7(X.mode)},Y(`end-menu`).onclick=()=>{$&&sS.leave(),_5(),_S()};var m7=e=>ma({n:+e,rules:X.rules});function h7(e=X.mode){document.querySelectorAll(`dialog[open]`).forEach(e=>e.close()),l5?.(),g8=null,_5(),Q.setDeckStyle(X.rules),Z=m7(e),Q.board.clear(),hx(lx(+e),0),n7()}function g7(e){document.querySelectorAll(`dialog[open]`).forEach(e=>e.close()),l5?.(),g8=null,Z=la(e.g),X.mode=Z.n,pa.includes(Z.rules)&&(X.rules=Z.rules),d8(),Q.setDeckStyle(X.rules),Q.board.clear(),hx(e.table,e.me||0),n7()}var _7=Y(`gl`),e9=()=>(Z||nx)&&!iS.open&&!oS.open,t9=()=>{let e=document.documentElement.style;for(let t of[`W`,`H`,`cx`,`cy`,`k`])e.setProperty(`--`+t,q[t])},n9=e=>({x:e.clientX,y:e.clientY,G:Z,me:m8,can:i5(),choose:u7,e});_7.addEventListener(`pointermove`,e=>{if(e.pointerType!==`touch`&&!Q.board.drag?.()&&Q?.look(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1),!Z||!e9())return;let t=Q.board.pointer?.(`move`,n9(e));_7.style.cursor=t??(i5()&&Q.board.pick?.(e.clientX,e.clientY,Z,m8)?`pointer`:``)}),_7.addEventListener(`pointerup`,e=>{e9()&&Q.board.pointer?.(`up`,n9(e))}),_7.addEventListener(`pointerdown`,e=>{if(!e9()||Q.board.pointer?.(`down`,n9(e))||!i5())return;if(d7()&&o0.tapRolls!==!1)return f7();if(o0.cards){let t=d5(),n=Q.pick(e.clientX/q.k,e.clientY/q.k,t.length,u5);if(n>=0){let e=o0.cardAct?.(Z,m8,n);if(e)return u5=-1,u7(e);nb(),ux(o0.why?.(Z,{card:n})||`এই কার্ড এখন দেওয়া যায় না`,1500);return}}let t=Q.board.pick?.(e.clientX,e.clientY,Z,m8);t&&u7(t)}),_7.addEventListener(`pointermove`,e=>{if(!o0.cards||!Z||!e9()||e.pointerType===`touch`)return;let t=d5(),n=Q.pick(e.clientX/q.k,e.clientY/q.k,t.length,u5);n!==u5&&(u5=n,Q.select(t,n,i5()&&!!o0.cardAct?.(Z,m8,n)))}),addEventListener(`pointerdown`,u6),addEventListener(`keydown`,u6),addEventListener(`keydown`,e=>{if(!e9()||document.querySelector(`dialog[open]`)||e.target.closest?.(`input,textarea`)||e.target.closest?.(`button,.target`)&&(e.key===`Enter`||e.key===` `))return;let t=e.key.toLowerCase();if(nx)t===`escape`&&eC();else if(t===`enter`||t===` `){if(e.preventDefault(),d7())f7();else{let e=(o0.buttons(Z,m8,!0)||[]).find(e=>!e.off&&!e.run);e&&i5()&&u7(e.a)}}else if(i5()&&o0.key){let e=o0.key(Z,m8,t);e&&u7(e)}else t===`escape`&&eC()});var r9=[`😂`,`😀`,`😍`,`🥶`,`🥴`,`🥺`,`💩`,`😈`,`🤡`,`💀`,`👺`,`😡`,`😱`,`😭`,`👻`],i9=Y(`chat-bar`),a9=Y(`chat-toggle`),o9=Y(`emo-tray`),s9=Y(`chat-emo`),c9=Y(`chat-in`);s9.replaceChildren(fx(`😀`));var l9=null;function u9(e){clearTimeout(l9),i9.classList.toggle(`up`,!e),a9.setAttribute(`aria-expanded`,String(e)),e||(o9.hidden=!0,s9.setAttribute(`aria-expanded`,`false`))}a9.onclick=e=>{e.stopPropagation(),u9(!0)};function d9(e,{emoji:t,text:n}){!Z||e<0||e>=rx()||(px(e,t||n,t?`emo`:``),g6(),t?Q.chars.act(ix(e),[`😭`,`💀`,`😱`,`🥶`,`🥺`,`😡`].includes(t)?`cry`:`joy`,1.4):Q.chars.act(ix(e),`toss`))}function f9(e){$?ti({t:`chat`,...e}):d9(m8,e),clearTimeout(l9),l9=setTimeout(()=>{document.activeElement!==c9&&o9.hidden&&u9(!1)},650)}o9.replaceChildren(...r9.map(e=>{let t=Object.assign(document.createElement(`button`),{type:`button`,title:e,ariaLabel:e,onclick:()=>{o9.hidden=!0,s9.setAttribute(`aria-expanded`,`false`),f9({emoji:e})}});return t.append(fx(e)),t})),s9.onclick=e=>{e.stopPropagation(),clearTimeout(l9),u9(!0),o9.hidden=!o9.hidden,s9.setAttribute(`aria-expanded`,String(!o9.hidden))},document.addEventListener(`pointerdown`,e=>{e.target.closest?.(`#chat-bar`)||(o9.hidden||(o9.hidden=!0,s9.setAttribute(`aria-expanded`,`false`)),i9.classList.contains(`up`)||u9(!1))}),Y(`chat-form`).onsubmit=e=>{e.preventDefault();let t=c9.value.trim();t&&(c9.value=``,c9.blur(),f9({text:t}))},U(`chat`,e=>{let t=e.p>=0?e.p:tx.findIndex(t=>t.uid&&t.uid===e.uid);t>=0&&d9(t,e)});var p9=null;function m9(){let[e,t]=Y(`seats`).children[0].querySelectorAll(`img, video`);X.pic&&(e.src=X.pic),e.hidden=!X.pic||!!p9,t.hidden=!p9,Q.chars.hide(0,!!X.pic||!!p9)}function h9(){let e=document.createElement(`div`);e.className=`person`;let t=(e,t)=>Object.assign(document.createElement(`button`),{textContent:e,onclick:t});e.append(Object.assign(document.createElement(`img`),{src:X.pic||dr(X.char),alt:``}),Object.assign(document.createElement(`b`),{textContent:X.name}),t(`ছবি দাও`,()=>Y(`file`).click())),X.pic&&e.append(t(`সরাও`,()=>{X.pic=null,d8(),m9(),h9(),nC()})),Y(`people`).replaceChildren(e,...en.filter(e=>e!==X.char).map(e=>{let t=document.createElement(`div`);t.className=`person`;let n=Object.assign(document.createElement(`input`),{value:cx(e),maxLength:14,ariaLabel:`বটের নাম`});return n.onchange=()=>{X.bots[e]=n.value.trim()||si[e].name,n.value=X.bots[e],d8()},t.append(Object.assign(document.createElement(`img`),{src:dr(e),alt:``}),n),t}))}Y(`file`).onchange=async e=>{let t=e.target.files[0];if(e.target.value=``,t)try{let e=await createImageBitmap(t),n=Math.min(1,480/Math.min(e.width,e.height)),r=Object.assign(document.createElement(`canvas`),{width:e.width*n,height:e.height*n});r.getContext(`2d`).drawImage(e,0,0,r.width,r.height),X.pic=r.toDataURL(`image/jpeg`,.85),d8(),m9(),h9(),nC()}catch{p8(`ছবিটি খোলা গেল না`)}};function g9(){document.querySelectorAll(`#themes button`).forEach(e=>{let t=e.dataset.theme===(Q?.theme||X.theme);e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,t)})}function _9(){g9(),Y(`s-vol`).value=Math.round((localStorage.getItem(`runo-vol`)??1)*100),Y(`s-vol-v`).textContent=Y(`s-vol`).value+`%`,Y(`s-speed`).value=X.speed,Y(`s-sound`).checked=X.sound,Y(`s-cam`).checked=!!p9,Y(`d-set`).classList.toggle(`net`,!!$),h9(),Y(`d-set`).showModal()}Y(`gear`).onclick=_9,Y(`s-close`).onclick=Y(`s-back`).onclick=()=>Y(`d-set`).close(),document.querySelectorAll(`#themes button`).forEach(e=>{e.onclick=()=>{X.theme=e.dataset.theme,d8(),Q.setTheme(X.theme),g9(),g6?.()}}),Y(`s-vol`).oninput=e=>{Y(`s-vol-v`).textContent=e.target.value+`%`;try{localStorage.setItem(`runo-vol`,e.target.value/100)}catch{}f6(e.target.value/100),cS.setVolume(e.target.value/100),lS.paint()},Y(`s-new`).onclick=()=>h7(X.mode),Y(`s-speed`).onchange=e=>{X.speed=+e.target.value,$||Q.setSpeed(X.speed),d8()},Y(`s-sound`).onchange=e=>{X.sound=e.target.checked,d6(!X.sound),d8()},Y(`s-cam`).onchange=async e=>{let t=Y(`seats`).querySelector(`video`);if(!e.target.checked)return p9?.getTracks().forEach(e=>e.stop()),p9=null,m9();try{p9=await navigator.mediaDevices.getUserMedia({video:{width:640,height:640}}),t.srcObject=p9,m9()}catch{e.target.checked=!1,p8(`ওয়েবক্যাম চালু করা গেল না`)}},or(()=>({name:X.name===`তুমি`?``:X.name,char:X.char})),Y(`cog`).setAttribute(`d`,Array.from({length:32},(e,t)=>{let n=(t+.5)/32*Math.PI*2,r=t%4<2?45:34;return`${t?`L`:`M`}${(50+Math.cos(n)*r).toFixed(1)} ${(50+Math.sin(n)*r).toFixed(1)}`}).join(``)+`Z`),await Promise.all([`700 80px Arimo`,`400 80px "Lilita One"`,`700 40px Rajdhani`,`300 80px "General Sans"`].map(e=>document.fonts.load(e)));{let e=Y(`logo`).getContext(`2d`);e.translate(330,205),e.scale(1.72,1.72),mt(e)}d6(!X.sound),Q=function(e){let n=new oh({canvas:e,antialias:!(matchMedia(`(pointer: coarse)`).matches&&devicePixelRatio>2),powerPreference:`high-performance`});hi(Math.min(4,n.capabilities.getMaxAnisotropy()));let i=new w;i.background=new C(`#07060c`);let a=u_.clone(),o=e=>new I(e),s=(e,t,n=0)=>{let r=new W(e,t);return r.renderOrder=n,i.add(r),r},c=`arena`,l=Math.min(2048,n.capabilities.maxTextureSize),u=Math.min(4,n.capabilities.getMaxAnisotropy());function d(e,t){let n=new v(null,e,t);return n.source.dataReady=!1,n.colorSpace=oe,n.flipY=!1,n.minFilter=ar,n.magFilter=pr,n.generateMipmaps=!0,n.anisotropy=u,n.needsUpdate=!0,n}async function f(e,t,r,i){let a=n.getContext();n.initTexture(e);let o=n.properties.get(e).__webglTexture,s=Math.max(16,Math.floor(3e5/r));h.total+=Math.ceil(i/s);for(let e=0;e<i;e+=s){if(a.isContextLost())return!1;n.state.bindTexture(a.TEXTURE_2D,o);let c=n.state.pixelStorei;c(a.UNPACK_FLIP_Y_WEBGL,!1),c(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c(a.UNPACK_ALIGNMENT,4),c(a.UNPACK_ROW_LENGTH,0),c(a.UNPACK_SKIP_PIXELS,0),c(a.UNPACK_SKIP_ROWS,0),a.texSubImage2D(a.TEXTURE_2D,0,0,e,r,Math.min(s,i-e),a.RGBA,a.UNSIGNED_BYTE,t,e*r*4),h.done++,await m1()}return n.state.bindTexture(a.TEXTURE_2D,o),a.generateMipmap(a.TEXTURE_2D),await m1(),!0}let p=Promise.resolve(),m=0,h={done:0,total:0};function g(e){let t=++m,n=l;return p=p.then(async()=>{if(t!==m)return;let[r,i]=await Promise.all([p1(`room`,e,n_,r_),p1(`table`,e,n,n)]),a=d(n_,r_),o=d(n,n);if(!await f(a,r,n_,r_)||!await f(o,i,n,n)||t!==m)a.dispose(),o.dispose();else for(let[e,t]of[[y,a],[b,o]]){let n=e.material.map;e.material.map=t,e.material.color.set(`#fff`),e.material.needsUpdate=!0,n?.dispose()}}).catch(e=>console.warn(`backdrop`,e))}let y=s(new _(2880/i_*60,1620/i_*60),o({color:`#0c0b14`,depthWrite:!1}),-20);y.position.copy(f_(q.cx,q.cy,60)),y.quaternion.copy(h_);{let e=new ae(15,160),t=e.attributes.position,n=e.attributes.uv;for(let e=0;e<t.count;e++)n.setXY(e,(t.getX(e)+12)/24,1-(9.86-t.getY(e)+9)/24);var b=s(e,o({color:`#141322`,depthWrite:!1}),-10);b.rotation.x=-e_/2,b.position.set(0,-.012,9.86)}let x=g(`arena`);e.addEventListener(`webglcontextlost`,e=>e.preventDefault()),e.addEventListener(`webglcontextrestored`,()=>{for(let e of[y,b])e.material.map=null,e.material.color.set(e===y?`#0c0b14`:`#141322`),e.material.needsUpdate=!0;x=g(c)});let S={head:{value:1.2},dir:{value:1},t:{value:0},gc:{value:new _r(1,.7,.1)},cc:{value:new _r(1,.95,.7)}};{let e=s(new gn(4.2,5.2,200,1),new j({uniforms:S,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 p; uniform float head,dir,t; uniform vec3 gc,cc;
        void main(){
          float a=atan(-p.y,p.x), d=mod((head-a)*dir+.25,6.28318)-.25;
          float tail=d<0.?smoothstep(-.25,0.,d):pow(max(0.,1.-d/1.25),1.7);
          float r=abs(length(p)-4.7), w=mix(.012,.04,tail), core=smoothstep(w,0.,r), glow=exp(-r*r*70.)*.6;
          tail*=.88+.12*sin(t*5.+a*9.);
          gl_FragColor=vec4((gc*glow+cc*core)*tail,1.);
        }`}),-6);e.rotation.x=-e_/2,e.position.set(.9,.02,-.95)}let E=new ur,D=new ur;i.add(E,D),E.visible=D.visible=!1;{let e=s1(.026),t=s1(0),n=t.attributes.position,r=[],i=new C(`#f58657`),a=new C(`#f9c157`);for(let e=0;e<n.count;e++){let t=Math.atan2(-n.getY(e),n.getX(e))*180/e_,o=i.clone().lerp(a,di.smoothstep(t,-45,5));r.push(o.r,o.g,o.b)}t.setAttribute(`color`,new nn(r,3));let s=o({color:`#15120f`,side:2}),c=o({vertexColors:!0,side:2});for(let n of[0,e_])for(let[r,i,a,o]of[[E,e,s,.4],[E,t,c,.41],[D,e,s,.004]]){let e=new ur,t=new W(i,a);t.rotation.x=-e_/2,t.position.y=o,e.rotation.y=n,e.add(t),r.add(e)}}let O=c1(1,1.55,.075),k=new ra(O,8);{let e=k.attributes.position,t=k.attributes.uv;for(let n=0;n<e.count;n++)t.setXY(n,e.getX(n)+.5,.5-e.getY(n)/1.55)}let A=k.clone().rotateY(e_);k.translate(0,0,.002),A.translate(0,0,-.002);let M=new _(256/190,360/190),te=o({map:l1(186,290,9,`rgba(30,0,4,.75)`),transparent:!0,depthWrite:!1}),ne=o({map:l1(194,298,9,null,[`#ffe51a`,`#fffb9a`]),transparent:!0,depthWrite:!1}),re=`normal`,N=li(`x`,`back`,re),ie=s_(-3.23,0,-3.36),P=ie.clone(),se=__.clone().multiply(e1(.93)),F=new ur;F.position.copy(ie),F.quaternion.copy(se),F.scale.set(.97,.97,1),i.add(F),F.visible=!1;let ce=new W(new t(O,{depth:1,bevelEnabled:!1,curveSegments:8}),new j({uniforms:{layers:{value:34}},vertexShader:`varying vec3 n; varying float z; void main(){ n=mat3(modelMatrix)*normal; z=position.z; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 n; varying float z; uniform float layers; void main(){ vec3 k=normalize(n); float s=.80+.1*k.x+.05*k.z-.05*step(.6,fract(z*layers)); gl_FragColor=vec4(s,s*.985,s*.97,1.); }`})),le=new W(k,N),ue=new W(M,te);ue.scale.set(1.12,1.1,1),ue.position.set(-.05,-.06,.004),F.add(ce,le,ue);let de=new Map,fe=new Set,pe=.012,me=1,he=0,L=1;function ge(e){let t=new ur,n=new W(k,li(e.c,e.v,re)),r=new W(A,N),a=new W(M,te),o=new W(M,ne);a.position.z=-.004,o.position.z=-.012,o.scale.set(1.1,1.06,1),a.visible=o.visible=!1,t.add(n,r,a,o),i.add(t);let s={g:t,f:n,b:r,s:a,h:o,c:e.c,v:e.v,where:`deck`,a:null};return de.set(e.id,s),s}let et=()=>({p:ie.clone().add(s_(0,.36,0)),q:se.clone().multiply(g_),s:.97}),tt=e=>{if(e.a){let t=e.a;e.a=null,fe.delete(t),t.done()}};function nt(e,t,{dur:n=.42,delay:r=0,arc:i=0}={}){return tt(e),new Promise(a=>{e.a={o:e,p0:e.g.position.clone(),q0:e.g.quaternion.clone(),s0:e.g.scale.x,t,start:he+r,dur:n,arc:i,done:a},fe.add(e.a)})}let rt=e=>{let t=de.get(e);tt(t),i.remove(t.g),de.delete(e)},it=e=>q.tall&&e>9?e>18?3:2:1,at=e=>Math.ceil(e/it(e)),ot=e=>{let t=o1();return Math.min(t.step,t.max/Math.max(1,at(e)-1))};function st(e,t,n){let r=o1(),i=at(t),a=Math.floor(e/i),o=Math.min(i,t-a*i),s=e%i-(o-1)/2,c=e===n,l=n>=0&&!c&&Math.floor(n/i)===a?Math.sign(e-n)*r.w*.21:0,u=9-e*.012-a*.35,d=-t_(s*Math.min(1.75,12/i)),f=r.y-(it(t)-1-a)*r.w*.52-(c?r.w*.29:0)+Math.abs(s)**1.6*.35*Math.min(1,7/i);return{p:f_(q.W/2+s*ot(t)+l,f,u),q:h_.clone().multiply(e1(c?d+.02:d)),s:r.w/i_*u}}function ct(e,t,n){let r=r1[e].fan,i=(n-1-t-(n-1)/2)*Math.min(1,8/Math.max(1,n-1)),a=r.d+(i+3)*r.dd+(n-1-t)*.004;return{p:f_(r.x+r.dx*i,r.y+r.dy*i,a),q:r.q.clone().multiply(e1(-i*r.fan)),s:r.w/i_*r.d}}function lt(e,t,n){let r=fi(n*97+5),i=r1[e],a=i?p_(i.x,i.y-i.h*.35):s_(0,0,3),o=1.15/(Math.hypot(a.x,a.z-.3)||1);return{p:s_(a.x*o*me+(r()-.5)*.12,pe+t*.01,.3+(a.z-.3)*o*me+(r()-.5)*.12),q:__.clone().multiply(e1((r()-.5)*.5)),s:1.05}}function ut(e){let t=r1[e],n=t?p_(t.x,Math.min(t.y,q.H-40)-t.h*.2):s_(0,0,5);return{p:s_(n.x*.8,.3,n.z*.8),q:__.clone(),s:.35}}let dt=n0({scene:i,camera:a}),ft=V({scene:i,at:f_,camQ:h_,F:i_,aniso:Math.min(4,n.capabilities.getMaxAnisotropy())}),pt=fi(8),mt=new r,ht=new Float32Array(126),R=Array.from({length:42},()=>[pt()*16-8,pt()*4,pt()*9-5,.1+pt()*.3]);mt.setAttribute(`position`,new hn(ht,3));let gt=new T(mt,new ee({color:`#ffd24a`,size:.038,transparent:!0,opacity:.55,depthWrite:!1,blending:2}));gt.frustumCulled=!1,i.add(gt);let _t=Math.min(1.5,devicePixelRatio||1),en=4;function z(){d_(),n.setPixelRatio(_t),n.setSize(innerWidth,innerHeight,!1),a.aspect=innerWidth/innerHeight,a.fov=2*di.radToDeg(Math.atan(q.H/2/i_)),a.updateProjectionMatrix(),y.scale.setScalar(q.tall?1.55:Math.max(1,q.W/2500)),B(en)}function B(e){en=e,a1(e),ie.copy(q.tall?p_(q.cx-Math.min(q.W/2-120,430),Math.min(q.cy+185,q.H-860-i1)):e>4?p_(q.cx-372,q.cy+170):P),F.position.copy(ie)}addEventListener(`resize`,z),z();let tn={now:{x:960,y:540,z:1,ox:0,oy:0},goal:{home:!0,z:1,ox:0,oy:0},rate:0},H=null,rn=1.2,an=1,on=0,sn=0,ln=1,un=0,dn=new sr,fn=new sr,pn=new _e;pn.connect(document);let mn=matchMedia(`(prefers-reduced-motion:reduce)`).matches;n.debug.checkShaderErrors=!1;let _n=()=>{if(document.hidden)return;pn.update();let e=pn.getDelta(),t=Math.min(.05,e),r=pn.getElapsed();if(he+=t*L,H)return H.update(t,r),n.render(H.scene,H.camera);if(fe.size)for(let e of[...fe]){if(he<e.start)continue;let t=Math.min(1,(he-e.start)/e.dur),n=t<.5?4*t**3:1-(-2*t+2)**3/2,{g:r}=e.o;r.position.lerpVectors(e.p0,e.t.p,n),r.position.y+=Math.sin(e_*n)*e.arc,r.quaternion.slerpQuaternions(e.q0,e.t.q,n),r.scale.setScalar(e.s0+(e.t.s-e.s0)*n),t===1&&tt(e.o)}let o=1-Math.exp(-t*7);on+=(sn-on)*o,ln+=(an-ln)*o;for(let e of[E,D])e.rotation.y=on,e.scale.set((Math.abs(ln)<.02?.02:ln)*.98,1,.96),e.position.z=-.05;let s=di.euclideanModulo(rn-S.head.value+e_,e_*2)-e_;S.head.value+=s*o*.7,S.dir.value=an,S.t.value=r,ce.scale.z=le.position.z=.35,ce.material.uniforms.layers.value=34;for(let e=0;e<42;e++){let t=R[e];ht[e*3]=t[0]+Math.sin(r*t[3]*2+e)*.4,ht[e*3+1]=(t[1]+r*t[3])%4,ht[e*3+2]=t[2]}mt.attributes.position.needsUpdate=!0,mn||dn.lerp(fn,1-Math.exp(-t*4)),un=mn?0:un*Math.exp(-t*7),a.position.set(dn.x*.28+(Math.random()-.5)*un,l_.y-dn.y*.16+(Math.random()-.5)*un,l_.z),a.lookAt(0,0,0),ft.update(t,r),dt.update(t*L,r);{let e=tn.rate?1-Math.exp(-t*tn.rate):1,n=tn.now,r=tn.goal;r.home&&(r.x=q.W/2,r.y=q.H/2);for(let t of[`x`,`y`,`z`,`ox`,`oy`])n[t]+=(r[t]-n[t])*e;let i=innerWidth,o=innerHeight;a.setViewOffset(i,o,i/2+(n.x-q.cx)*q.k-(i/2+n.ox)/n.z,o/2+(n.y-q.cy)*q.k-(o/2+n.oy)/n.z,i/n.z,o/n.z)}n.render(i,a)};return{sync:function(e,{sel:t=-1,stagger:n=.07}={}){let r=[],i=new Set,a=0,o=(e,t,o,s)=>{i.add(e.id);let c=de.get(e.id);if(!c){c=ge(e);let t=et();c.g.position.copy(t.p),c.g.quaternion.copy(t.q),c.g.scale.setScalar(t.s)}let l=c.where,u=l!==t;c.where=t,c.s.visible=t!==`h0`,t!==`h0`&&(c.h.visible=!1),c.key!==e.c+e.v&&(c.f.material=li(e.c,e.v,re),c.key=e.c+e.v),c.b.material=N,r.push(nt(c,o,u?{dur:.46,delay:s?a++*n:0,arc:l===`deck`?1.3:.8}:{dur:.2}))};(e.trick||[]).forEach((e,t)=>o(e.card,`trick`,lt(e.s,t,e.card.id)));for(let n=0;n<13;n++)e.hands.forEach((e,r)=>{e[n]&&r1[r]&&o(e[n],`h`+r,r?ct(r,n,e.length):st(n,e.length,t),!0)});for(let[t,n]of[...de]){if(i.has(t)||n.where===`gone`)continue;n.where=`gone`,n.h.visible=!1;let o=nt(n,e.sweep==null?et():ut(e.sweep),{dur:.55,arc:.5,delay:a++*.03});r.push(o),o.then(()=>{de.get(t)===n&&n.where===`gone`&&rt(t)})}return Promise.all(r)},select:function(e,t,n){e.forEach((r,i)=>{let a=de.get(r.id);if(!a||a.where!==`h0`)return;a.h.visible=i===t&&n;let o=st(i,e.length,t);a.a&&a.a.arc?a.a.t=o:nt(a,o,{dur:.13})})},pick:function(e,t,n,r){if(!n)return-1;let i=o1(),a=at(n),o=ot(n),s=it(n);for(let c=s-1;c>=0;c--){let l=Math.min(a,n-c*a),u=q.W/2-(l-1)/2*o-i.w/2,d=i.y-(s-1-c)*i.w*.52-i.w*.775;if(t<d-i.w*.33||e<u-25||e>u+(l-1)*o+i.w+25)continue;let f=c*a+Math.max(0,Math.min(l-1,Math.floor((e-u)/o)));if(!(t<d-6&&f!==r))return f}return-1},chars:ft,board:dt,setTrick(e,t=1){pe=e,me=t},get slots(){return r1},view(e,t,n,r,i,a){tn.goal={x:e,y:t,z:n,ox:r,oy:i},tn.rate=a,a||Object.assign(tn.now,tn.goal)},home(e){tn.goal={home:!0,x:q.W/2,y:q.H/2,z:1,ox:0,oy:0},tn.rate=e,e||Object.assign(tn.now,tn.goal)},setTheme(e){if(!pg[e]||e===c)return;c=e;let t=pg[e];x=g(e),i.background.set(t.bg),gt.material.color.set(t.ember),S.gc.value.set(...t.glow),S.cc.value.set(...t.core)},get theme(){return c},arrange:B,onResize:z,rows:it,get raised(){return i1},raise(e){let t=q.tall?Math.min((it(e)-1)*o1().w*.52,Math.max(0,q.H-1900)):0;return t!==i1&&(i1=t,B(en),!0)},deckAt:()=>m_(ie),async world(e){H=e},compile:e=>n.compileAsync(e.scene,e.camera),setDeckStyle(e){let t=e===`quick`?`quick`:`normal`;if(t!==re){re=t,N=li(`x`,`back`,re),le.material=N;for(let e of de.values())e.b.material=N}},card(e,t,n=re){let r=new ur;return r.add(new W(k,li(e,t,n)),new W(A,li(`x`,`back`,n))),r},async prewarm(e=()=>{}){let t=n.getContext(),r=t.getExtension(`KHR_parallel_shader_compile`);await m1(),n.compile(i,a);let o=n.info.programs.map(e=>e.program),s=e=>!r||t.getProgramParameter(e,r.COMPLETION_STATUS_KHR),c=performance.now();for(let t=0;t<o.length&&performance.now()-c<2e4;)await m1(),t=o.filter(s).length,e(o.length?t/o.length*.4:.4);for(let e of[...cn]){let t=await e;t&&(n.initTexture(t),await m1())}let l=new Set;i.traverse(e=>{for(let t of[e.material].flat())t?.map&&l.add(t.map),t?.uniforms?.map?.value?.image&&l.add(t.uniforms.map.value)});for(let e of l)n.initTexture(e),await m1();n.setAnimationLoop(_n);let u=[[`x`,`back`]];for(let e of`rgyb`)for(let t of`123456`)u.push([e,t]);let d=u.length;for(;u.length;){let t=performance.now()+5;do{let[e,t]=u.shift();n.initTexture(li(e,t,re).map)}while(u.length&&performance.now()<t);e(.4+(1-u.length/d)*.35),await m1()}let f=!1;for(x.finally(()=>{f=!0});!f;)e(.75+.24*(h.total?h.done/h.total:0)),await m1();e(1)},clear(){for(let e of[...de.keys()])rt(e)},turn(e,t){rn=r1[e]?.angle??rn,an=t,ft.turn(e)},spin(){sn-=e_*an},shake(e){un=e},look(e,t){fn.set(e,t)},setSpeed(e){L=e},info:()=>({calls:n.info.render.calls,textures:n.info.memory.textures,cards:de.size,anims:fe.size,ratio:_t})}}(_7),s.trick&&Q.setTrick(...s.trick),Q.setSpeed(X.speed),Q.setTheme(X.theme),Q.setDeckStyle(X.rules),er(()=>import(`./firebase-Dk1Q7jf3.js`).then(e=>e.fbWatch(e=>{e&&(X.name=e.name,X.char=e.char,d8(),R(e))})),[]).catch(()=>{});var eS=null,tS,nS=new Promise(e=>{tS=e});function rS(){nx?.stop(),nx=null,h8++,_8=!0,$=null;for(let e of[`score`,`roll`,`acts`,`tray`,`info`])Y(e).hidden=!0;l5?.(),g8=null,Q.setSpeed(X.speed),Y(`toast`).classList.remove(`on`),document.querySelectorAll(`dialog[open]`).forEach(e=>e.close())}var iS=function({S:e,mode:t,rules:n=`classic`,names:r,preview:i,onPlay:a,onArrive:o,onMenu:c,onLogin:l,onRules:u,sound:d,news:f=()=>``}){let p=lv(`intro`),m=lv(`portal-canvas`),h=m.getContext(`2d`),g=lv(`portal`),_=lv(`cursor`),v=ey[t]?+t:+Object.keys(ey).pop(),y=ty[n]?n:`classic`,b=!0,x=!0,S=!1,C=0,w=0,T=0,E=0,D=0,O=1,k=0,A=0,j=0,ee=0,M=0,te=0,ne={},re=(e,t=y)=>ne[t+e]??=sy(ty[t][e].light),N=matchMedia(`(pointer: coarse)`).matches,ie=re(v),P=ie,ae=1,oe={classic:[[`r`,`6`],[`g`,`5`],[`y`,`6`],[`b`,`4`],[`r`,`1`],[`g`,`6`],[`y`,`3`],[`b`,`6`],[`r`,`2`],[`g`,`6`]],quick:[[`b`,`6`],[`r`,`1`],[`y`,`6`],[`g`,`1`],[`b`,`5`],[`r`,`6`],[`y`,`1`],[`g`,`4`],[`b`,`1`],[`r`,`6`]]},se={},F={},ce=e=>se[e]??=oe[e].map(()=>null),le=()=>{let e=se[y],t=e.indexOf(null);t>=0&&(e[t]=iy(...oe[y][t],y))},ue=ce(y),de=fi(31),fe=(e,t)=>{let n=de()*uv*2,r=.34+de()*.75;return Object.assign(e,{x:Math.cos(n)*r*1.5,y:Math.sin(n)*r,z:t,rot:de()*7,vr:(de()-.5)*.5,flip:de()*7,vf:.25+de()*.7,face:Math.floor(de()*10)})},pe=Array.from({length:N?12:16},(e,t,n=N?12:16)=>fe({},.15+t/n*1.7)),I=null;function me(){I=g.getBoundingClientRect()}function he(){let e=Math.min(devicePixelRatio||1,1.25);C=innerWidth,w=innerHeight,m.width=C*e,m.height=w*e,h.setTransform(e,0,0,e,0,0),me()}addEventListener(`resize`,he),he();let L=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function ge(e,t){if(!S)return 1;let n=e/C,r=t/w;return 1-(C<=640?Math.max(L(.5,.62,r),1-L(.12,.24,r)):Math.max((1-L(.26,.42,n))*L(.24,.4,r),L(.56,.68,n)*L(.58,.74,r),L(.8,.88,n)*L(.3,.38,r)*(1-L(.62,.7,r)),1-L(.08,.2,r),(1-L(.12,.2,Math.abs(n-.5)))*(1-L(.24,.34,r))))*(1-Math.min(1,O*1.4))}function _e(e,t,n){let r=Math.min(C*.62,w)*.5;for(let e of pe){if(e.z<.55!==t)continue;let i=1/e.z,a=C/2+(e.x*r-A*1.5*i)*i,o=w/2+(e.y*r+k*1.5*i)*i,s=r*.3*i,c=Math.cos(e.flip),l=e.z<.42||e.z>1.45,u=ge(a,o);if(u<.02)continue;h.save(),h.globalAlpha=u*n*Math.min(1,(1.9-e.z)*1.6)*Math.min(1,Math.max(0,(e.z-.1)*6))*(l&&!t?.5:.92),h.translate(a,o),h.rotate(e.rot),h.scale(Math.abs(c)<.04?.04:Math.abs(c),1);let d=c>0&&ue[e.face]||F[y];d&&(l?h.drawImage(d.soft,-s*.42,-s*.597,s*.84,s*1.194):h.drawImage(d.cut,-s*.323,-s*.5,s*.645,s)),h.restore()}}let et=0,tt=()=>{me(),et||=(nt.t=void 0,requestAnimationFrame(nt))};function nt(e){if(!b){et=0;return}if(et=requestAnimationFrame(nt),document.hidden)return;F[y]?le():F[y]=iy(`x`,`back`,y);let t=Math.min(40,e-(nt.t??e));nt.t=e;let n=Math.min(1,t*.009);k+=(j-k)*n,A+=(ee-A)*n,ae=Math.min(1,ae+t/800);for(let e of pe)e.z-=t/1e3*(pv?0:.012+O*.95),e.rot+=e.vr*t/1e3*(1+O*3),e.flip+=e.vf*t/1e3*(1+O*3),e.z<.1&&fe(e,1.85);h.globalCompositeOperation=`source-over`,h.globalAlpha=1,h.fillStyle=`#000`,h.fillRect(0,0,C,w);let r=Math.max(C/1200,w/675)*(1.06+E*.5),i=(e,t)=>{h.globalAlpha=t,h.drawImage(e,(C-1200*r)/2+A*.6,(w-675*r)/2-k*.6,1200*r,675*r)};i(ie,D),(ae<1||ie!==P)&&i(P,D*ae),ae===1&&(ie=P),h.globalAlpha=1,_e(t,!1,1);let a=h.createLinearGradient(0,w*.52,0,w);a.addColorStop(0,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(0,0,0,.88)`),h.fillStyle=a,h.fillRect(0,w*.52,C,w*.48);let o=I||=g.getBoundingClientRect(),s=E,c=o.left+o.width/2,l=o.top+o.height/2,u=o.width*T,d=o.height*T,f=u+(C-u)*s,p=d+(w-d)*s,m=T,M=c+(C/2-c)*s,ne=l+(w/2-l)*s;if(f>1&&p>1){if(cy(h,M,ne,f,p,o.width*.25*(1-s)*Math.max(m,s),k*(1-s),A*(1-s)),s<1){h.save(),h.lineJoin=`round`,h.strokeStyle=ty[y][v].light[0];for(let e=1;e<=4;e++)h.globalAlpha=.16*(1-s)/e,h.lineWidth=e*e*5.2*Math.min(1,o.width/300),h.stroke();h.restore()}if(h.globalCompositeOperation=`destination-out`,h.fillStyle=`#000`,h.fill(),h.globalCompositeOperation=`source-over`,s<1){let e=h.createLinearGradient(M-f/2,ne-p/2,M+f/2,ne+p/2);e.addColorStop(0,`rgba(255,255,255,${.6*(1-s)})`),e.addColorStop(.45,`rgba(255,255,255,${.08*(1-s)})`),e.addColorStop(1,`rgba(255,255,255,${.4*(1-s)})`),h.strokeStyle=e,h.lineWidth=1.5,h.stroke()}}_e(t,!0,1-s*.3),S&&!x&&e-te>4200&&ey[v].seats.length>1&&ot(e),rt(),en.on&&(z.x+=(en.x-z.x)*.2,z.y+=(en.y-z.y)*.2,_.children[1].style.translate=`${en.x}px ${en.y}px`,_.children[0].style.translate=`${z.x}px ${z.y}px`,_.children[2].style.translate=`${z.x}px ${z.y}px`)}function rt(t){if(it)return e.home(5);let n=I||=g.getBoundingClientRect(),r=e.slots[ey[v].seats[M]]||e.slots[0],i=r.h*1.13;e.view(r.x,r.y-r.h*.49,n.width*1.12/(i*q.k),n.left+n.width/2-C/2,n.top+n.height/2-w/2,t?0:5)}let it=!1;function at(){let e=ey[v].seats[M];lv(`next-number`).textContent=`[0${e}]`,lv(`next-name`).textContent=r()[e],S&&hv(p,`caption`)}function ot(t){M=(M+1)%ey[v].seats.length,te=t,at(),setTimeout(()=>e.chars.act(ey[v].seats[M],Math.random()<.5?`toss`:`joy`,.8),900)}function st(e){let t=ey[v],n=ty[y][v],a=ny[y];p.dataset.mode=v,p.dataset.rules=y,lv(`title`).textContent=n.title,lv(`chip`).textContent=f()||n.chip,M=0,te=performance.now(),at(),document.querySelectorAll(`.wordmark b`).forEach(e=>{e.textContent=a.word}),g.setAttribute(`aria-label`,`${t.label}, ${a.name} নিয়মে খেলা শুরু`);let o=[[`প্রতিপক্ষ`,t.seats.map(e=>r()[e]).join(`, `)],[s.piece||`গুটি`,a.cards],n.extra,a.last];lv(`mode-facts`).replaceChildren(...o.map(([e,t])=>{let n=document.createElement(`div`);return n.className=`fact`,n.append(Object.assign(document.createElement(`dt`),{textContent:e}),Object.assign(document.createElement(`dd`),{textContent:t})),n})),lv(`modes`).replaceChildren(...Object.keys(ey).map(Number).map(e=>{let t=document.createElement(`button`);return t.className=`mode`+(e===v?` active`:``),t.type=`button`,t.setAttribute(`aria-pressed`,e===v),t.append(ey[e].label,Object.assign(document.createElement(`small`),{textContent:ey[e].sub})),t.onclick=()=>dt(e),t})),document.querySelectorAll(`#rules-switch button`).forEach(e=>{let t=e.dataset.rules===y;e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,t)}),e&&hv(lv(`modes`),`is-switching`),i(v)}let ct=()=>(hv(p,`mask-revealing`),T=0,pv||d.portalOpen?.(),mv(e=>{T=e},1050)),lt=()=>{hv(p,`content-revealing`),pv||d.uiReveal?.()};async function ut(e,t,n){if(x||e===v&&t===y)return;if(x=!0,j=ee=0,p.dataset.dir=n,d.special(),p.classList.remove(`content-revealing`,`mask-revealing`,`caption`),p.classList.add(`is-leaving-mode`),t===y?p.classList.remove(`rules-flip`):(hv(p,`rules-flip`),hv(lv(`rules-switch`),`flip`)),await mv(e=>{T=1-e,O=e*(t===y?.5:.9)},480),t!==y){y=t,ue=ce(t);for(let e of pe)e.face=Math.floor(de()*10);u?.(t)}v=e,ie=P,P=re(e),ae=0,st(!0),rt(!0),p.classList.remove(`is-leaving-mode`);let r=ct();mv(e=>{O=.5*(1-e)},900),await fv(100),lt(),await r,x=!1}let dt=e=>ut(e,y,e>v?`up`:`down`),ft=e=>ut(v,e,e===ry[1]?`up`:`down`);document.querySelectorAll(`#rules-switch button`).forEach(e=>{e.onclick=()=>ft(e.dataset.rules)});let pt=lv(`rules-switch`),mt=matchMedia(`(max-width: 640px)`),ht=()=>{mt.matches?p.querySelector(`.content > div`).prepend(pt):p.querySelector(`.content`).before(pt),requestAnimationFrame(()=>{let[e,t]=pt.querySelectorAll(`button`),n=pt.querySelector(`.rs-track`);n.style.setProperty(`--w0`,e.offsetWidth+`px`),n.style.setProperty(`--w1`,t.offsetWidth+`px`),n.style.setProperty(`--x1`,t.offsetLeft-e.offsetLeft+`px`)})};mt.addEventListener(`change`,ht),ht();async function R(e=1e3){x=!0,j=ee=0,d.whoosh(),p.classList.remove(`content-revealing`,`mask-revealing`,`caption`),p.classList.add(`is-transitioning`),_.classList.remove(`is-enter`,`is-visible`),await mv(e=>{E=e,O=Math.sin(e*uv)*1.5},e),b=!1,p.hidden=!0,document.body.classList.remove(`menu-on`)}async function gt(e=900){p.hidden=!1,document.body.classList.add(`menu-on`),p.classList.add(`is-transitioning`),E=1,T=1,b=!0,x=!0,tt(),d.whoosh(),await mv(e=>{E=1-e,O=Math.sin(e*uv)},e),O=0,E=0,p.classList.remove(`is-transitioning`),hv(p,`mask-revealing`),lt(),x=!1,te=performance.now()}async function _t(t){return x||!b?!1:(x=!0,t&&ey[t]&&t!==v&&(v=t,st()),it=!0,a(v),await R(),hv(lv(`flash`),`go`),(d.gameOpen||d.boom)(),e.home(0),o(v),!0)}let en={x:-200,y:-200,on:!1},z={x:-200,y:-200};return addEventListener(`pointermove`,e=>{if(b&&S&&e.pointerType!==`touch`){if(!en.on){z.x=e.clientX,z.y=e.clientY;for(let t of _.children)t.style.translate=`${e.clientX}px ${e.clientY}px`}Object.assign(en,{x:e.clientX,y:e.clientY,on:!0}),_.classList.add(`is-visible`),!x&&!pv&&(ee=(e.clientX/innerWidth-.5)*37.4,j=(e.clientY/innerHeight-.5)*-33)}}),document.documentElement.addEventListener(`mouseleave`,()=>{_.classList.remove(`is-visible`),j=ee=0}),g.addEventListener(`pointerenter`,e=>e.pointerType!==`touch`&&_.classList.add(`is-enter`)),g.addEventListener(`pointerleave`,()=>_.classList.remove(`is-enter`)),g.onclick=lv(`play`).onclick=()=>_t(),addEventListener(`keydown`,e=>{e.key===`Enter`&&b&&S&&!document.querySelector(`dialog[open]`)&&!e.target.closest?.(`button,a`)&&_t()}),{preload:async function(e){if(st(),rt(!0),tt(),requestAnimationFrame(()=>requestAnimationFrame(()=>p.classList.add(`live`))),d.unlock?.(),performance.getEntriesByType?.(`navigation`)[0]?.type===`back_forward`){e(()=>{}),lv(`preloader-count`)?.remove();let t=lv(`floating-logo`);t.style.transition=`none`,t.classList.add(`is-docked`),requestAnimationFrame(()=>{t.style.transition=``}),D=1,O=0,T=1,S=!0,x=!1,document.body.classList.add(`preload-complete`,`intro-ready`),p.classList.add(`mask-revealing`,`content-revealing`),te=performance.now();return}let t=0,n=.01,r=performance.now(),i=0,a=0;e(e=>{t=e});let o=performance.now(),s=pv?1:1550,c=lv(`preloader-value`);c.textContent=`1`,await new Promise(e=>{let l=u=>{let f=Math.max(0,Math.min(34,u-r));r=u;let p=Math.min(1,Math.max(0,(u-o)/s)),m=1-(1-p)**2.4,h=Math.min(m,.12+t*.88,1),g=f/s*1.45;n=Math.min(1,n+Math.min(g,(h-n)*(1-Math.exp(-f*.014))+(p>=1&&t>=1?g:0)));let _=Math.max(1,Math.min(100,Math.round(n*100)));_!==a&&(c.textContent=_,!pv&&_<100&&u-i>=55&&(i=u,d.loadTick?.(_/100)),a=_),D=n*n*.9,O=.35+n*.9,n<.999?requestAnimationFrame(l):(c.textContent=`100`,e())};requestAnimationFrame(l)}),pv||d.loadDone?.(),mv(e=>{O=1.25*(1-e),D=.9+e*.1},1300),lv(`preloader-count`).classList.add(`is-leaving`),lv(`floating-logo`).classList.add(`is-docked`),document.body.classList.add(`preload-complete`),setTimeout(()=>lv(`preloader-count`)?.remove(),500),S=!0,await fv(pv?0:60),await ct(),document.body.classList.add(`intro-ready`),te=performance.now(),x=!1,await fv(pv?0:120),lt()},back:async function(){b||(c(),st(),it=!1,rt(!0),await gt())},play:_t,visit:async function(t,n=l,r){!x&&b&&(x=!0,p.classList.add(`is-transitioning`),await mv(e=>{T=1-e,O=e},300),t&&(e.world(t),document.body.classList.add(`login-on`)),r?.(),await R(1e3),n())},home:async function(t){document.body.classList.remove(`login-on`),await gt(850),await mv(e=>{T=1-e},260),t?.(),e.world(null),st(),rt(!0),await ct()},setRules:ft,get rules(){return y},get size(){return v},get busy(){return x},get open(){return b},refresh:()=>b&&st(),chip:()=>{lv(`chip`).textContent=f()||ty[y][v].chip}}}({S:Q,mode:X.mode,rules:X.rules,news:()=>dn.cfg.news,onRules:e=>{X.rules=e,d8(),Q.setDeckStyle(e),u8()},sound:i6,preview:function(e){Q.setDeckStyle(X.rules),Z=m7(e),Q.clear(),Q.board.clear(),Q.look(0,0),hx(lx(+e),0),Q.turn(-1,1);for(let e of[`score`,`roll`,`acts`,`tray`,`info`])Y(e).hidden=!0;Q.board.sync(Z,0,{instant:!0,preview:!0}),p5({stagger:.006,preview:!0})},onMenu:rS,names:()=>lx(4).map(e=>e.name),onPlay:e=>{eS||(X.mode=e,d8())},onLogin:()=>oS.enter(),onArrive:e=>{if(history.pushState({in:1},``),Q.shake(.45),eS){let e=eS;eS=null,Q.setSpeed(1),e()}else cv?aS(e):h7(e)}});async function aS(e){_8=!0,Z=null;for(let e of[`score`,`roll`,`acts`,`tray`,`info`])Y(e).hidden=!0;nx=cv({char:X.char,name:X.name,mode:+e,rules:X.rules,sfx:i6,bots:en.filter(e=>e!==X.char),botName:cx,back:()=>eC()})}var oS=function({S:e,sound:t,note:n,local:r,onChange:i,onClose:a}){let o=my(`login`),s=my(`lg-form`),c=my(`lg-title`),l=my(`lg-user`),u=my(`lg-pass`),d=my(`lg-name`),f=my(`lg-go`),p=my(`lg-err`),m,h=`login`,g=r().char,_=!1,v=!1,y={login:[`আবার স্বাগতম`,`লগ ইন করে খেলতে নামো`,`লগ ইন`],signup:[`নতুন খেলোয়াড়`,`একটা চরিত্র বেছে নাও, নাম দাও`,`অ্যাকাউন্ট খুলি`],profile:[`তোমার প্রোফাইল`,`এই নামেই সবাই তোমাকে দেখবে`,`সেভ করি`]};function b(e){h=e,o.dataset.mode=e,p.textContent=``,l2(c,y[e][0]),my(`lg-sub`).textContent=e===`profile`&&dn.me?.user?`@${dn.me.user}`:y[e][1],f.querySelector(`span`).textContent=y[e][2],u.autocomplete=e===`signup`?`new-password`:`current-password`,u.value=``,s.classList.remove(`swap`),s.offsetWidth,s.classList.add(`swap`),e!==`login`&&(d.value=e===`profile`?dn.me?.name||r().name:``,x(e===`profile`&&dn.me?dn.me.char:g,!0)),d2(l,[`runo_king`,`rafi_007`,`plus_ten`]),d2(d,[`রাফি`,`মিতু`,`কার্ড মাস্টার`]),my(`lg-out`).hidden=!dn.me?.user}function x(e,n){g=e,m?.show(e),n||(t.special(),m.rush(.6)),o.style.setProperty(`--a`,si[e].theme[0]),o.style.setProperty(`--b`,si[e].theme[1]),[...my(`lg-chars`).children].forEach(t=>t.setAttribute(`aria-checked`,t.dataset.c===e))}my(`lg-chars`).append(...en.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.dataset.c=e,t.setAttribute(`role`,`radio`),t.setAttribute(`aria-label`,si[e].name),t.style.backgroundImage=`url(${dr(e)})`,t.onclick=()=>x(e),t}));let S=()=>{let e=m?.cat;if(!e)return;let t=document.activeElement===u;e.shut=+!!t,e.peek=t&&u.type===`text`};for(let e of[l,u,d])e.onfocus=e.onblur=()=>setTimeout(S),e.oninput=()=>{p.textContent=``,s.classList.remove(`bad`),t.tick(),m.toss(),m.cat.act(`toss`);let n=e.closest(`label`);n.classList.remove(`key`),n.offsetWidth,n.classList.add(`key`),e===u&&C()};let C=()=>{let e=Math.min(12,[...u.value].length),t=my(`lg-dots`);for(;t.children.length<e;){let e=document.createElement(`i`);e.style.setProperty(`--c`,[`#d3202f`,`#1683c8`,`#f2c512`,`#23a04a`][t.children.length%4]),t.append(e)}for(;t.children.length>e;)t.lastChild.remove()};my(`lg-eye`).onclick=()=>{u.type=u.type===`text`?`password`:`text`,my(`lg-eye`).setAttribute(`aria-pressed`,u.type===`text`),u.focus(),S()};let w=my(`lg-check`);async function T(e){if(_)return;_=!0,o.classList.add(`checking`),w.className=`deal-in`,my(`lg-state`).textContent=`যাচাই হচ্ছে`,m.rush(1.6),m.cat.shut=0,document.activeElement!==document.body&&document.activeElement.blur();for(let e=0;e<4;e++)setTimeout(t.card,e*110);let n=new Promise(e=>setTimeout(()=>e({ok:!1,text:`সার্ভার সাড়া দিচ্ছে না। একটু পরে আবার চেষ্টা করো`}),12e3)),[r]=await Promise.all([Promise.race([e(),n]),gy(_y?120:650)]);r.ok?(w.className=`flip`,[0,1,2,3].forEach(e=>setTimeout(t.tick,e*85)),await gy(_y?80:380),w.className=`flip done`,my(`lg-state`).textContent=`স্বাগতম, ${r.name}!`,t.win(),t.laugh(1.1),m.cheer(),i(r),await gy(_y?250:850),_=!1,o.classList.remove(`checking`),E()):(w.className=`fail`,my(`lg-state`).textContent=`মেলেনি`,t.no(),t.cry(),m.cat.act(`hit`),m.cat.act(`cry`,2.2),await gy(_y?150:550),o.classList.remove(`checking`),w.className=``,_=!1,p.textContent=r.text,s.classList.add(`bad`),(r.field===`user`?l:r.field===`pass`?u:f).focus(),r.field===`pass`&&(u.value=``,C()))}U(`me`,e=>{v&&!_&&b(e.user?`profile`:h===`profile`?`login`:h)}),s.onsubmit=e=>{e.preventDefault(),p.textContent=``;let t=l.value.trim(),n=u.value;if(h===`profile`){let e=d.value.trim();return e?(i({name:e,char:g}),T(async()=>{let t=await fy({name:e,char:g});return t.ok&&dn.up&&ti({t:`profile`,name:t.name,char:t.char}),t})):(p.textContent=`একটা নাম দাও`,d.focus())}if(!/^[a-zA-Z0-9_]{3,20}$/.test(t))return p.textContent=`ইউজারনেমে ৩ থেকে ২০টি ইংরেজি অক্ষর, সংখ্যা বা _ দাও`,s.classList.add(`bad`),l.focus();if(n.length<6)return p.textContent=`পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে`,s.classList.add(`bad`),u.focus();T(async()=>{let e=h===`login`?await uy({user:t,pass:n}):await dy({user:t,pass:n,name:d.value.trim()||t,char:g});return e.ok&&R(e),e})},my(`lg-guest`).onclick=()=>b(`profile`),my(`lg-swap`).onclick=()=>b(h===`login`?`signup`:`login`),my(`lg-out`).onclick=async()=>{await py().catch(()=>{}),R(null),gr(),n(`লগ আউট হয়েছে`),b(`login`)},my(`lg-back`).onclick=()=>E();function E(){v&&!_&&(v=!1,o.classList.remove(`on`),[l,d].forEach(e=>clearTimeout(u2.get(e))),a())}return{async warm(){m||(m=i2(e),m.show(g),await e.compile(m))},get world(){return m},get open(){return v},close:E,enter(){g=dn.me?.char||r().char,x(g,!0),v=!0,o.classList.add(`on`),b(dn.me?.user?`profile`:`login`),(dn.lan.length||location.protocol===`http:`)&&(my(`lg-tip`).hidden=!1)}}}({S:Q,sound:i6,note:p8,local:()=>X,onClose:()=>iS.home(),onChange:e=>{X.name=e.name,X.char=e.char,d8(),nC()}}),sS=function({note:e,sound:t,size:n,mode:r=()=>void 0,rules:i=()=>`normal`,min:a=2,stepper:o={key:`size`,list:[2,3,4,5,6,7],label:e=>`${e} জন`}}){let s=e6(`d-room`),c=e6(`room-body`),l=null,u=null,d=[],f=null,p=0,m=6e4,h=new Set,g=``,_=()=>!dn.up&&(e(`রুম সার্ভার পাওয়া যাচ্ছে না। ইন্টারনেট বা ওয়াইফাই দেখে আবার চেষ্টা করো।`),!0),v=()=>/^(localhost|127\.|\[::1\])/.test(location.hostname)?dn.lan[0]:location.origin+`/runo-dash/`.replace(/\/$/,``);function y(e){l=e,t.tick(),s.open||s.showModal(),ti({t:`near`,on:e===`join`}),x()}function b(){s.open&&s.close()}s.addEventListener(`close`,()=>{ti({t:`near`,on:!1}),f&&=(ti({t:`cancel`}),null),l=null}),e6(`room-x`).onclick=e6(`room-back`).onclick=b;function x(){if(l){if(s.dataset.view=f?`wait`:l===`join`?`join`:u?`lobby`:l,e6(`room-mic`).hidden=!u,f)return D();if(l===`join`)return E();if(u)return S()}}function S(){let e=u.host===dn.me?.uid,n=Math.max(u.size,u.players.length),r=[];if(e6(`room-title`).textContent=e?`তোমার রুম`:`${u.players.find(e=>e.uid===u.host)?.name||``}-এর রুম`,e){let e=v(),n=J(`div`,`code`);[...u.code].forEach((e,t)=>{let r=J(`span`,``,e);r.style.animationDelay=t*45+`ms`,n.append(r)}),u.code===g&&n.classList.add(`still`),g=u.code;let i=J(`div`,`ring`);i.id=`ring`,i.innerHTML=`<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle cx="22" cy="22" r="19" pathLength="100"/></svg><b></b>`;let a=J(`div`,`acts`,n6(`main`,`শেয়ার করো`,async()=>{let t=e?`${e}/?room=${u.code}`:``,n=`RUNO বনদৌড় খেলি! কোড: ${u.code}${t?`
`+t:``}`;if(navigator.share)try{await navigator.share({title:`RUNO`,text:n})}catch{}else T(n)}),n6(``,`কোড কপি`,()=>T(u.code)),n6(``,`নতুন কোড`,()=>{t.tick(),ti({t:`code`})})),o=J(`div`,`code-box`,J(`small`,``,`রুমের কোড, ৬০ সেকেন্ড চলবে`),J(`div`,`code-row`,n,i),a),s=e?J(`div`,`qr`):null;s&&(s.innerHTML=_3(`${e}/?room=${u.code}`,{border:1,blackColor:`#0a0a0a`,whiteColor:`#fff`}),s.append(J(`small`,``,e.replace(/^https?:\/\//,``)))),r.push(J(`div`,`room-top`,o,s)),u.asks.length&&r.push(J(`div`,`asks`,...u.asks.map(e=>J(`div`,`ask`,r6(e.char),J(`span`,``,J(`b`,``,e.name),` ঢুকতে চায়`),n6(`no`,`না`,()=>ti({t:`answer`,uid:e.uid,yes:!1})),n6(`main`,`ঢুকতে দাও`,()=>{t.uno(),ti({t:`answer`,uid:e.uid,yes:!0})})))))}let i=J(`div`,`seats`);for(let t=0;t<n;t++){let n=u.players[t];if(!n){i.append(J(`div`,`seat-card empty`,J(`i`,`face`),J(`b`,``,u.bots?`বট`:`খালি`),J(`small`,``,u.bots?`কেউ না এলে খেলবে`:`অপেক্ষা…`)));continue}let r=J(`div`,`seat-card`+(n.on?``:` off`)+(h.has(n.uid)?` still`:``),r6(n.char),J(`b`,``,n.name),J(`small`,``,n.uid===u.host?`হোস্ট`:n.uid===dn.me?.uid?`তুমি`:n.on?`তৈরি`:`সংযোগ গেছে`));if(e&&n.uid!==u.host){let e=n6(`kick`,`×`,()=>ti({t:`kick`,uid:n.uid}));e.setAttribute(`aria-label`,`${n.name}-কে বের করো`),r.append(e)}i.append(r),h.add(n.uid)}if(r.push(i),e){let e=o.list,t=u[o.key],n=e.indexOf(t),i=t=>ti({t:`setup`,[o.key]:e[Math.max(0,Math.min(e.length-1,n+t))]}),s=J(`div`,`step`,n6(``,`−`,()=>i(-1)),J(`b`,``,t6(o.label(t))),n6(``,`+`,()=>i(1)));s.firstChild.disabled=n<=0||o.key===`size`&&t<=u.players.length,s.lastChild.disabled=n>=e.length-1,s.firstChild.setAttribute(`aria-label`,`কমাও`),s.lastChild.setAttribute(`aria-label`,`বাড়াও`);let c=Object.assign(document.createElement(`input`),{type:`checkbox`,checked:u.bots,onchange:e=>ti({t:`setup`,bots:e.target.checked})}),l=n6(`main go`,`খেলা শুরু`,()=>{ti({t:`start`})});l.disabled=!u.bots&&u.players.length<a,r.push(J(`div`,`room-foot`,s,J(`label`,``,c,`খালি আসনে বট`),n6(``,`রুম ছাড়ি`,w),l))}else r.push(J(`div`,`room-foot`,J(`p`,`dots`,`হোস্ট শুরু করলেই খেলা খুলবে`),n6(``,`রুম ছাড়ি`,w)));c.replaceChildren(...r),C()}function C(){let e=e6(`ring`);if(!e)return;let t=Math.max(0,p-performance.now()),n=Math.ceil(t/1e3),r=e.closest(`.code-box`);e.querySelector(`b`).textContent=t6(n),e.querySelectorAll(`circle`)[1].style.strokeDashoffset=100-t/m*100,r.classList.toggle(`late`,n<=10&&n>0),r.classList.toggle(`dead`,!n),r.querySelector(`small`).textContent=n?`রুমের কোড, ৬০ সেকেন্ড চলবে`:`কোডের মেয়াদ শেষ। নতুন কোড নাও`}setInterval(C,200);function w(){ti({t:`leave`}),u=null,b()}async function T(n){try{await navigator.clipboard.writeText(n)}catch{let e=Object.assign(document.createElement(`textarea`),{value:n});s.append(e),e.select(),document.execCommand(`copy`),e.remove()}e(`কপি হয়েছে`),t.tick()}function E(){if(e6(`room-title`).textContent=`জয়েন রুম`,!e6(`code-in`)){let n=Object.assign(document.createElement(`input`),{id:`code-in`,inputMode:`numeric`,autocomplete:`one-time-code`,maxLength:6,ariaLabel:`৬ সংখ্যার কোড`}),r=J(`div`,`cells`,...Array.from({length:6},()=>J(`span`))),i=()=>{let e=n.value=n.value.replace(/[০-৯]/g,e=>`০১২৩৪৫৬৭৮৯`.indexOf(e)).replace(/\D/g,``).slice(0,6);[...r.children].forEach((t,n)=>{e[n]&&t.textContent!==e[n]&&(t.classList.remove(`in`),t.offsetWidth,t.classList.add(`in`)),t.textContent=e[n]||``,t.classList.toggle(`at`,n===e.length)}),r.classList.remove(`bad`),o.disabled=e.length<6},a=()=>{n.value.length===6&&!_()&&ti({t:`join`,code:n.value})},o=n6(`main`,`জয়েন রিকোয়েস্ট পাঠাও`,a);o.disabled=!0,n.oninput=()=>{t.tick(),i(),n.value.length===6&&a()},n.onkeydown=e=>{e.key===`Enter`&&a()},n.setCode=e=>{n.value=e,i(),a()};let s=n6(``,`পেস্ট`,async()=>{try{n.value=await navigator.clipboard.readText(),n.oninput()}catch{n.focus(),e(`কোডের ঘরে চেপে ধরে পেস্ট করো`)}});c.replaceChildren(J(`div`,`join`,J(`section`,``,J(`h3`,``,`কাছাকাছি রুম`),J(`div`,`radar`,J(`i`),J(`i`),J(`i`)),Object.assign(J(`div`,`near`),{id:`near`})),J(`section`,``,J(`h3`,``,`কোড দিয়ে`),J(`label`,`code-in`,n,r),J(`div`,`acts`,o,s),Object.assign(J(`p`,`err`),{id:`join-err`})))),i(),matchMedia(`(pointer:fine)`).matches&&n.focus()}e6(`own-room`)?.remove(),u&&(c.prepend(J(`div`,`own-room`,J(`span`,``,u.host===dn.me?.uid?`তোমার নিজের রুম খোলা আছে`:`তুমি এখন একটা রুমে আছো`),Object.assign(n6(``,`রুমে ফিরে যাও`,()=>{l=`lobby`,x()}),{}))),c.firstChild.id=`own-room`),e6(`near`).replaceChildren(...d.length?d.map(e=>{let t=n6(`near-room`,``,()=>{_()||ti({t:`join`,id:e.id})});return t.append(r6(e.char),J(`span`,``,J(`b`,``,`${e.name}-এর রুম`),J(`small`,``,`${t6(e.count)}/${t6(e.size)} জন`)),J(`em`,``,`ঢুকি`)),t}):[J(`p`,`none`,dn.up?`একই ওয়াইফাই বা হটস্পটে কেউ রুম খুললে এখানে নিজে থেকেই চলে আসবে।`:`সার্ভারে যুক্ত হচ্ছে…`)])}function D(){e6(`room-title`).textContent=`অনুমতির অপেক্ষা`,c.replaceChildren(J(`div`,`wait`,J(`div`,`deal`,J(`i`),J(`i`),J(`i`),J(`i`)),J(`p`,`dots`,`${f}-কে রিকোয়েস্ট পাঠানো হয়েছে`),n6(``,`বাতিল`,()=>{ti({t:`cancel`}),f=null,x()})))}return U(`room`,n=>{let r=!u||u.id!==n.id,i=n.asks.length>(u?.asks.length||0);r&&(h=new Set,l===`join`&&(l=`lobby`)),u=n,p=performance.now()+n.left,m=n.life,f=null,i&&(t.special(),s.open||e(`${n.asks.at(-1).name} রুমে ঢুকতে চায়`)),!n.playing&&r&&!s.open&&document.body.matches(`.intro-ready.menu-on`)?y(`lobby`):x()}),U(`near`,e=>{d=e.rooms,l===`join`&&!u&&!f&&E()}),U(`asked`,e=>{f=e.name,x()}),U(`joined`,()=>{t.uno()}),U(`denied`,n=>{if(f=null,t.no(),s.open){x();let e=e6(`join-err`);if(e){e.textContent=n.text;let t=s.querySelector(`.cells`);t.classList.remove(`bad`),t.offsetWidth,t.classList.add(`bad`)}}else e(n.text)}),U(`closed`,t=>{u=null,b(),e(t.text)}),U(`left`,()=>{u=null}),U(`note`,t=>e(t.text)),U(`me`,()=>{u=null,x(),l===`join`&&ti({t:`near`,on:!0})}),U(`down`,()=>{u=null,f=null,x(),s.open&&s.dataset.view!==`join`&&b()}),U(`start`,b),{create(){_()||(u?y(`lobby`):ti({t:`create`,size:n(),mode:r(),rules:i()}))},join(e){y(`join`),e&&e6(`code-in`)?.setCode(e)},lobby(){u&&y(`lobby`)},leave:w,get room(){return u},get view(){return s.open?l:null},get host(){return!!u&&u.host===dn.me?.uid}}}({note:p8,sound:i6,size:()=>iS.size,rules:()=>X.rules,min:2,stepper:{key:`size`,list:fa.modes,label:e=>`${e} জন`}}),cS=function({net:e,on:t,send:n,note:r,onChange:i=()=>{}}){let a=new Map,o=null,s=null,c=!1,l=!0,u=null,d=null,f=(()=>{try{return JSON.parse(localStorage.getItem(e8))||{}}catch{return{}}})();f.volume??=1,f.speaker??=!0,f.members??={};let p=()=>{try{localStorage.setItem(e8,JSON.stringify(f))}catch{}},m=new Map,h=()=>e.me?.uid,g=()=>!!(window.RTCPeerConnection&&navigator.mediaDevices?.getUserMedia);function _(e){let t=a.get(e),n=f.members[e]||{};t?.audio&&(t.audio.volume=Math.max(0,Math.min(1,f.volume*(n.volume??1))),t.audio.muted=!f.speaker||!!n.muted)}function v(){u&&u.state===`suspended`&&u.resume().catch(()=>{});for(let e of a.values())e.audio&&e.audio.paused&&e.audio.play().catch(()=>{})}addEventListener(`pointerdown`,v,{passive:!0});function y(e){try{(u??=new AudioContext).state===`suspended`&&u.resume();let t=u.createAnalyser();t.fftSize=256,u.createMediaStreamSource(e).connect(t);let n=new Uint8Array(t.fftSize);return()=>{t.getByteTimeDomainData(n);let e=0;for(let t of n)e=Math.max(e,Math.abs(t-128));return e/128}}catch{return()=>0}}function b(e){let t=a.get(e);if(t){a.delete(e);try{t.pc.close()}catch{}t.audio?.remove()}}function x(e){let t=e.pc.getTransceivers().find(e=>e.receiver.track?.kind===`audio`||e.sender.track?.kind===`audio`);return t?t.direction=`sendrecv`:t=e.pc.addTransceiver(`audio`,{direction:`sendrecv`}),t}async function S(e,t=!1){let r=a.get(e);if(r&&!r.making){r.making=!0;try{let i=x(r),a=s?.getAudioTracks()[0]||null;i.sender.track!==a&&await i.sender.replaceTrack(a).catch(()=>{});let o=await r.pc.createOffer(t?{iceRestart:!0}:void 0);if(r.pc.signalingState!==`stable`)return;await r.pc.setLocalDescription(o),n({t:`rtc`,to:e,data:{sdp:r.pc.localDescription.toJSON()}})}catch(e){console.warn(`voice offer`,e)}finally{r.making=!1}}}function C(e){b(e);let t=new RTCPeerConnection({iceServers:_b}),r={pc:t,queue:[],level:()=>0,making:!1,polite:String(h())>String(e)};return a.set(e,r),t.onicecandidate=t=>{t.candidate&&n({t:`rtc`,to:e,data:{ice:t.candidate.toJSON()}})},t.ontrack=t=>{let n=t.streams[0]||new MediaStream([t.track]);r.audio??=Object.assign(document.createElement(`audio`),{autoplay:!0,playsInline:!0}),r.audio.srcObject=n,r.audio.isConnected||document.body.append(r.audio),_(e),r.audio.play().catch(()=>{}),r.level=y(n)},t.onconnectionstatechange=()=>{t.connectionState===`failed`&&a.get(e)?.pc===t&&!r.polite&&S(e,!0),i()},r}t(`rtc`,async e=>{if(!l||!o||!m.has(e.from))return;let t=e.data||{};try{let r=a.get(e.from);if(t.sdp){r||=C(e.from);let i=t.sdp.type===`offer`&&(r.making||r.pc.signalingState!==`stable`);if(i&&!r.polite)return;i&&await r.pc.setLocalDescription({type:`rollback`}).catch(()=>{}),await r.pc.setRemoteDescription(t.sdp);for(let e of r.queue.splice(0))await r.pc.addIceCandidate(e).catch(()=>{});if(t.sdp.type===`offer`){let t=x(r),i=s?.getAudioTracks()[0]||null;t.sender.track!==i&&await t.sender.replaceTrack(i).catch(()=>{}),await r.pc.setLocalDescription(await r.pc.createAnswer()),n({t:`rtc`,to:e.from,data:{sdp:r.pc.localDescription.toJSON()}})}}else t.ice&&((r||=C(e.from)).pc.remoteDescription?await r.pc.addIceCandidate(t.ice).catch(()=>{}):r.queue.push(t.ice))}catch(e){console.warn(`voice rtc`,e)}});function w(){let e=h();if(!l||!o||!e||!g()){for(let e of[...a.keys()])b(e);return i()}for(let e of[...a.keys()])m.get(e)?.on||b(e);for(let[t,n]of m)n.on&&!a.has(t)&&String(e)<String(t)&&(C(t),S(t));i()}t(`room`,e=>{let t=new Map(m);o=e.id,m.clear();for(let n of e.players)n.uid!==h()&&(m.set(n.uid,{uid:n.uid,name:n.name,char:n.char,on:n.on,mic:!!n.mic}),t.get(n.uid)?.on===!1&&n.on&&b(n.uid));c&&n({t:`voice`,on:!0}),w()}),t(`voice`,e=>{let t=m.get(e.uid);t&&(t.mic=e.on,e.gone&&(m.delete(e.uid),b(e.uid)),v(),i())});let T=()=>{o=null,m.clear(),E(!1,!0),w()};for(let e of[`left`,`closed`,`down`])t(e,T);t(`cfg`,e=>{!(l=e.voice!==!1)&&c&&E(!1),w()});async function E(e,t){if(e===c)return c;if(e){if(!l)return r(`অ্যাডমিন এখন ভয়েস চ্যাট বন্ধ রেখেছে`),!1;if(!o)return r(`রুমে বন্ধুদের সঙ্গে খেলার সময় কথা বলা যাবে`),!1;if(!g())return r(isSecureContext?`এই ব্রাউজারে মাইক চালানো যাচ্ছে না`:`মাইক শুধু https ঠিকানায় (বা localhost-এ) চলে`),!1;try{s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return r(`মাইকের অনুমতি পাওয়া যায়নি — ব্রাউজার সেটিংসে Allow দাও`),!1}d=y(s),v()}else s?.getTracks().forEach(e=>e.stop()),s=null,d=null;c=e;let u=s?.getAudioTracks()[0]||null;for(let[e,t]of a){let n=x(t);await n.sender.replaceTrack(u).catch(()=>{}),c&&n.currentDirection!==`sendrecv`&&n.currentDirection!==`sendonly`&&S(e)}return t||r(c?`মাইক চালু হয়েছে`:`মাইক বন্ধ`),(!t||o)&&n({t:`voice`,on:c}),i(),c}return{get mic(){return c},get speaker(){return f.speaker},get volume(){return f.volume},get inRoom(){return!!o},get enabled(){return l},members:()=>[...m.values()].map(e=>({...e,muted:!!f.members[e.uid]?.muted,volume:f.members[e.uid]?.volume??1,linked:a.get(e.uid)?.pc.connectionState===`connected`})),level:e=>e===`me`?d?.()||0:a.get(e)?.level()||0,setMic:E,toggleMic:()=>E(!c),setVolume(e){f.volume=Math.max(0,Math.min(1,e)),p();for(let e of a.keys())_(e);i()},setSpeaker(e){f.speaker=!!e,p();for(let e of a.keys())_(e);v(),i()},setMember(e,t){f.members[e]={...f.members[e],...t},p(),_(e),i()}}}({net:dn,on:U,send:ti,note:p8,onChange:()=>{lS?.paint(),uS()}}),lS=function({voice:e,sound:t,note:n,online:r}){let i=e=>document.getElementById(e),a=i(`voice`),o=i(`d-voice`);a.innerHTML=`<button id="v-mic" class="vb" type="button"></button><button id="v-spk" class="vb" type="button"></button>
    <span class="vol"><button id="v-down" class="vb sm" type="button" aria-label="আওয়াজ কমাও">${n8(t8.minus)}</button><b id="v-pct"></b><button id="v-up" class="vb sm" type="button" aria-label="আওয়াজ বাড়াও">${n8(t8.plus)}</button></span>
    <span id="v-people"></span><button id="v-more" class="vb sm" type="button" aria-label="ভয়েস সেটিংস">${n8(t8.more)}</button>`;let s=+(localStorage.getItem(`runo-vol`)??1),c=()=>e.inRoom?e.volume:s;function l(n){s=n=Math.round(Math.max(0,Math.min(1,n))*10)/10;try{localStorage.setItem(`runo-vol`,n)}catch{}t.volume(n),e.setVolume(n),u()}t.volume(s);function u(){let t=e.inRoom&&r();a.classList.toggle(`live`,t),a.classList.toggle(`talking`,e.mic),i(`v-mic`).innerHTML=n8(e.mic?t8.mic:t8.micOff),i(`v-mic`).classList.toggle(`on`,e.mic),i(`v-mic`).setAttribute(`aria-label`,e.mic?`মাইক বন্ধ করো`:`মাইক চালু করো`),i(`v-spk`).innerHTML=n8(e.speaker?t8.spk:t8.spkOff),i(`v-spk`).classList.toggle(`off`,!e.speaker),i(`v-spk`).setAttribute(`aria-label`,e.speaker?`সবার আওয়াজ বন্ধ`:`সবার আওয়াজ চালু`),i(`v-pct`).textContent=Math.round(c()*100)+`%`;let s=t?e.members():[];i(`v-people`).replaceChildren(...s.slice(0,4).map(t=>{let r=document.createElement(`button`);return r.type=`button`,r.className=`vp`+(t.muted?` muted`:``)+(t.mic?` mic`:``)+(t.on?``:` away`),r.dataset.uid=t.uid,r.style.backgroundImage=`url(${dr(t.char)})`,r.title=t.name,r.setAttribute(`aria-label`,`${t.name}: ${t.muted?`আওয়াজ চালু করো`:`আওয়াজ বন্ধ করো`}`),r.onclick=()=>{e.setMember(t.uid,{muted:!t.muted}),n(`${t.name}: ${t.muted?`আওয়াজ চালু`:`আওয়াজ বন্ধ`}`)},r}),...s.length>4?[Object.assign(document.createElement(`i`),{textContent:`+`+(s.length-4)})]:[]),o.open&&d()}function d(){let t=e.inRoom?e.members():[];i(`vd-mic`).checked=e.mic,i(`vd-spk`).checked=e.speaker,i(`vd-vol`).value=Math.round(c()*100),i(`vd-vol-v`).textContent=i(`vd-vol`).value+`%`,i(`vd-list`).replaceChildren(...t.length?t.map(t=>{let n=document.createElement(`div`);n.className=`vd-row`+(t.on?``:` away`),n.innerHTML=`<i class="face" style="background-image:url(${dr(t.char)})"></i><span><b></b><small>${t.on?t.mic?t.linked?`কথা বলছে · মাইক চালু`:`যুক্ত হচ্ছে…`:`মাইক বন্ধ`:`অফলাইন`}</small></span>
        <input type="range" min="0" max="100" step="5" aria-label="আওয়াজ"><button type="button" class="vb sm"></button>`,n.querySelector(`b`).textContent=t.name;let r=n.querySelector(`input`),i=n.querySelector(`button`);return r.value=Math.round(t.volume*100),r.oninput=()=>e.setMember(t.uid,{volume:r.value/100}),i.innerHTML=n8(t.muted?t8.spkOff:t8.spk),i.classList.toggle(`off`,t.muted),i.setAttribute(`aria-label`,t.muted?`আওয়াজ চালু করো`:`আওয়াজ বন্ধ করো`),i.onclick=()=>e.setMember(t.uid,{muted:!t.muted}),n}):[Object.assign(document.createElement(`p`),{className:`none`,textContent:`রুমে বন্ধুদের সঙ্গে খেলার সময় এখানে সবাইকে দেখা যাবে।`})])}return i(`v-mic`).onclick=async()=>{await e.toggleMic(),u()},i(`v-spk`).onclick=()=>{e.setSpeaker(!e.speaker),e.inRoom||t.mute(!e.speaker),n(e.speaker?`স্পিকার চালু`:`স্পিকার বন্ধ`),u()},i(`v-down`).onclick=()=>l(c()-.1),i(`v-up`).onclick=()=>l(c()+.1),i(`v-more`).onclick=()=>{d(),o.showModal()},i(`vd-x`).onclick=i(`vd-ok`).onclick=()=>o.close(),i(`vd-mic`).onchange=async t=>{t.target.checked=await e.setMic(t.target.checked),u()},i(`vd-spk`).onchange=n=>{e.setSpeaker(n.target.checked),e.inRoom||t.mute(!n.target.checked),u()},i(`vd-vol`).oninput=e=>l(e.target.value/100),setInterval(()=>{if(e.inRoom&&!document.hidden){a.style.setProperty(`--me`,e.mic?Math.min(1,e.level(`me`)*3).toFixed(2):0);for(let t of a.querySelectorAll(`.vp`))t.style.setProperty(`--lv`,Math.min(1,e.level(t.dataset.uid)*3).toFixed(2))}},100),u(),{paint:u}}({voice:cS,sound:i6,note:p8,online:()=>!!sS.room});function uS(){let e=Y(`room-mic`);e.classList.toggle(`on`,cS.mic),e.innerHTML=cS.mic?`<svg viewBox="0 0 24 24"><path d="M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5"/></svg>`:`<svg viewBox="0 0 24 24"><path d="M15 9.5v-3a3 3 0 0 0-5.6-1.5M9 9v2.5a3 3 0 0 0 4.6 2.5M6 11a6 6 0 0 0 9.5 4.9M12 17v3.5M4 4l16 16"/></svg>`,e.setAttribute(`aria-label`,cS.mic?`মাইক বন্ধ করো`:`মাইক চালু করো`)}Y(`room-mic`).onclick=()=>cS.toggleMic(),uS();function dS(){X.name=`তুমি`,X.char=`shark`,X.pic=null,d8(),m9(),nC(),iS.open&&!iS.busy&&iS.refresh()}var fS=function({note:e,sound:t,net:n,onEdit:r,onRules:i,onTheme:a,onLogout:o,onClose:s}){let c=document.getElementById(`account`),l=!1,u=null;n.on(`stats`,e=>{u=e,l&&f()});function d(e){let t=(e.round_wins||0)*20+(e.rounds||0)*6+(e.solo_wins||0)*4+(e.solo||0),n=Math.floor(Math.sqrt(t/40))+1,r=40*(n-1)**2,i=40*n**2;return{l:n,p:Math.min(1,(t-r)/(i-r))}}function f(){let t=n.net.me||{},r=u||{},i=t.char||`shark`,a=d(r),o=(r.games||0)+(r.solo||0),s=(r.wins||0)+(r.solo_wins||0),l=o?Math.round(s/o*100):0,f=r.since?new Date(r.since).toLocaleDateString(`bn-BD`,{year:`numeric`,month:`long`}):``;c.innerHTML=`
      <header class="ac-top"><button type="button" class="dback" id="ac-back" aria-label="মেনুতে ফিরে যাও">${o8}</button><h1>প্রোফাইল</h1><button type="button" class="ac-edit" id="ac-edit">এডিট</button></header>
      <div class="ac-body">
        <section class="ac-left">
          <div class="ac-head"><i class="face" style="background-image:url(${dr(i)})"></i><div><h2></h2><p>@<span class="u"></span>${t.admin?` <em>অ্যাডমিন</em>`:``}</p></div></div>
          <article class="pcard" style="--c:${si[i]?.theme[0]||`#e8172e`};--d:${si[i]?.theme[1]||`#7d0713`}">
            <div class="pc-top"><b>RUNO</b><small>PLAYER CARD</small><span>লেভেল ${r8(a.l)}</span></div>
            <img src="${dr(i)}" alt="">
            <div class="pc-name"></div>
            <div class="pc-bar"><i style="width:${Math.round(a.p*100)}%"></i></div>
            <div class="pc-row"><span><small>কয়েন</small><b>${i8(r.coins??0)}</b></span><span><small>র‍্যাঙ্ক</small><b>#${r8(r.rank||`—`)}</b></span><span><small>জয়</small><b>${r8(s)}</b></span></div>
            <div class="pc-foot">${f?`যোগ দিয়েছে `+f:``}</div>
          </article>
        </section>
        <section class="ac-right">
          <div class="stats">
            ${[[`এখনকার কয়েন`,i8(r.coins??0),`gold`],[`মোট জেতা কয়েন`,i8(r.won||0),`up`],[`হারানো কয়েন`,i8(r.lost||0),`down`],[`ম্যাচ জয়`,r8(r.wins||0)],[`খেলা ম্যাচ`,r8(r.games||0)],[`রাউন্ড জয়`,`${r8(r.round_wins||0)}/${r8(r.rounds||0)}`],[`জয়ের হার`,r8(l)+`%`],[`সেরা জেতা`,i8(r.best||0)],[`বটের সঙ্গে`,`${r8(r.solo_wins||0)}/${r8(r.solo||0)}`]].map(([e,t,n])=>`<div class="stat ${n||``}"><small>${e}</small><b>${t}</b></div>`).join(``)}
          </div>
          <h3>অ্যাকাউন্ট</h3>
          <div class="group">
            <button type="button" class="gi" data-a="edit">${a8(`<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/>`)}<span>নাম ও চরিত্র বদলাও</span>${s8}</button>
            <button type="button" class="gi" data-a="pass">${a8(`<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>`)}<span>পাসওয়ার্ড বদলাও</span>${s8}</button>
            <form class="pass" hidden><input type="password" name="o" placeholder="পুরোনো পাসওয়ার্ড" autocomplete="current-password"><input type="password" name="n" placeholder="নতুন পাসওয়ার্ড (৬+)" autocomplete="new-password"><button class="main" type="submit">সেভ</button></form>
          </div>
          <h3>পছন্দ</h3>
          <div class="group">
            <button type="button" class="gi" data-a="theme">${a8(`<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/>`)}<span>থিম, শব্দ ও সেটিংস</span>${s8}</button>
            <button type="button" class="gi" data-a="rules">${a8(`<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>`)}<span>খেলার নিয়ম</span>${s8}</button>
            ${t.admin?`<button type="button" class="gi" data-a="admin">${a8(`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/>`)}<span>অ্যাডমিন প্যানেল</span>${s8}</button>`:``}
          </div>
          <div class="group"><button type="button" class="gi out" data-a="out">${a8(`<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M14 8l4 4-4 4M18 12H9"/>`)}<span>লগ আউট</span></button></div>
        </section>
      </div>`,c.querySelector(`.ac-head h2`).textContent=t.name||``,c.querySelector(`.u`).textContent=t.user||``,c.querySelector(`.pc-name`).textContent=t.name||``,c.querySelector(`#ac-back`).onclick=()=>{m(),history.state?.in&&history.back()},c.querySelector(`#ac-edit`).onclick=()=>p(`edit`),c.querySelectorAll(`.gi`).forEach(e=>{e.onclick=()=>p(e.dataset.a)});let h=c.querySelector(`form.pass`);h.onsubmit=async t=>{t.preventDefault();let n=h.querySelector(`button`);n.disabled=!0;try{await(await er(async()=>{let{fbChangePassword:e}=await import(`./firebase-Dk1Q7jf3.js`);return{fbChangePassword:e}},[])).fbChangePassword(h.o.value,h.n.value),e(`পাসওয়ার্ড বদলানো হয়েছে`),h.hidden=!0,h.reset()}catch(t){e(t.message||`পাসওয়ার্ড বদলানো গেল না`)}n.disabled=!1}}async function p(s){if(t.tick(),s===`edit`&&(m(!0),r()),s===`pass`){let e=c.querySelector(`form.pass`);e.hidden=!e.hidden,e.hidden||e.o.focus()}if(s===`theme`&&a(),s===`rules`&&i(),s===`admin`&&(location.href=`/runo-dash/admin/`),s===`out`){u=null,o();try{await(await er(async()=>{let{fbLogout:e}=await import(`./firebase-Dk1Q7jf3.js`);return{fbLogout:e}},[])).fbLogout()}catch{}n.setFirebaseAuth(null),n.logout(),e(`লগ আউট হয়েছে`),m()}}function m(e=!1){l&&(l=!1,c.classList.remove(`on`),e?(c.classList.remove(`behind`),setTimeout(()=>{l||(c.hidden=!0)},400)):(c.classList.add(`behind`),s(()=>{l||(c.classList.remove(`behind`),c.hidden=!0)})))}return{peek(){c.hidden=!1,f(),n.send({t:`stats`}),c.classList.remove(`on`),c.classList.add(`behind`)},open(){l=!0,c.hidden?(c.hidden=!1,f(),n.send({t:`stats`}),requestAnimationFrame(()=>c.classList.add(`on`))):(c.classList.add(`on`),c.classList.remove(`behind`))},close:m,get open_(){return l}}}({note:p8,sound:i6,net:ft,onEdit:()=>pS(),onRules:()=>Y(`d-rules`).showModal(),onTheme:()=>_9(),onLogout:dS,onClose:e=>iS.home(e)});async function pS(){await oS.warm(),iS.open?(history.pushState({in:1},``),iS.visit(oS.world)):(Q.world(oS.world),document.body.classList.add(`login-on`),oS.enter())}function mS(){dn.me?.user?(history.pushState({in:1},``),iS.visit(null,()=>fS.open(),()=>fS.peek())):pS()}var hS=!1;function gS(e){let t=Y(`d-sheet`);t.open&&!hS&&(hS=!0,t.classList.add(`closing`),setTimeout(()=>{t.classList.remove(`closing`),t.open&&t.close(),hS=!1,e?.()},290))}Y(`m-menu`).onclick=function(){let e=Y(`d-sheet`);if(e.open||hS)return;let t=(e,t,n,r=``)=>{let i=document.createElement(`button`);return i.type=`button`,i.className=`sh-item `+r,i.innerHTML=`<svg viewBox="0 0 24 24">${e}</svg><span></span>`,i.querySelector(`span`).textContent=t,i.onclick=()=>gS(n),i},n=dn.me;Y(`sheet-list`).replaceChildren(t(`<path d="M7 4.5v15l12-7.5z"/>`,`টেবিলে খেলো`,()=>Y(`portal`).click(),`hot`),...cv?[]:[t(`<path d="M12 5v14M5 12h14"/>`,sS.room?`আমার রুম`:`রুম তৈরি`,()=>sS.create()),t(`<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M4 12h11M11 8l4 4-4 4"/>`,`জয়েন রুম`,()=>sS.join())],t(`<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/>`,n?.user?`প্রোফাইল · ${n.name}`:`লগ ইন / প্রোফাইল`,mS),t(`<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>`,`নিয়ম`,()=>Y(`d-rules`).showModal()),t(`<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>`,`সেটিংস ও থিম`,_9),t(`<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>`,X.sound?`শব্দ বন্ধ করো`:`শব্দ চালু করো`,()=>Y(`m-sound`).click()),t(`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,`ফুল স্ক্রিন`,()=>Y(`m-full`).click()),...dC&&!pC()?[t(`<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>`,`অ্যাপ ইনস্টল করো`,()=>Y(`s-install`).click())]:[],...n?.admin?[t(`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/>`,`অ্যাডমিন প্যানেল`,()=>{location.href=`/runo-dash/admin/`},`admin`)]:[]),e.classList.remove(`closing`),e.showModal()},Y(`sh-x`).onclick=()=>gS(),Y(`d-sheet`).oncancel=e=>{e.preventDefault(),gS()},Y(`d-sheet`).addEventListener(`click`,e=>{e.target===Y(`d-sheet`)&&gS()});function _S(){iS.open||($=null,_5(),iS.back())}function eC(){if(fS.open_)return fS.close();if(oS.open)return oS.close();e9()&&($?Y(`d-leave`).showModal():_S())}Y(`l-stay`).onclick=()=>Y(`d-leave`).close(),Y(`l-go`).onclick=()=>{Y(`d-leave`).close(),sS.leave(),_S()},Y(`back`).onclick=eC;var tC=0;addEventListener(`popstate`,()=>{let e=[...document.querySelectorAll(`dialog[open]`)].pop();e&&e.id!==`d-end`?(e.id===`d-sheet`?gS():e.close(),history.pushState({in:1},``)):fS.open_||oS.open||e9()?($&&history.pushState({in:1},``),eC()):performance.now()-tC>2500?(tC=performance.now(),history.pushState({menu:1},``),p8(`বের হতে আবার Back চাপো`)):history.back()});function nC(){let e=!!dn.me?.user;Y(`m-name`).textContent=e?dn.me.name:X.name===`তুমি`?`লগ ইন`:X.name;let t=Y(`m-who`).querySelector(`i`),n=X.pic||(e||X.name!==`তুমি`?dr(X.char):``);t.style.backgroundImage=n?`url("${n}")`:``,t.classList.toggle(`has-avatar`,!!n),t.classList.toggle(`has-char`,!X.pic&&!!n),Y(`m-sound`).classList.toggle(`muted`,!X.sound),Y(`m-sound`).setAttribute(`aria-label`,X.sound?`শব্দ বন্ধ করো`:`শব্দ চালু করো`)}Y(`m-play`).onclick=Y(`m-home`).onclick=()=>Y(`portal`).click(),Y(`m-create`).onclick=Y(`b-create`).onclick=()=>sS.create(),Y(`m-join`).onclick=Y(`b-join`).onclick=()=>sS.join(),Y(`m-rules`).onclick=Y(`s-rules`).onclick=()=>{Y(`d-set`).close(),Y(`d-rules`).showModal()},Y(`r-close`).onclick=Y(`r-back`).onclick=()=>Y(`d-rules`).close(),Y(`d-rules`).querySelectorAll(`.r-tabs button`).forEach(e=>{e.onclick=()=>u8(e.dataset.r)}),Y(`d-rules`).addEventListener(`close`,()=>{l8=null,u8(X.rules)}),u8(),Y(`m-set`).onclick=_9,Y(`m-who`).onclick=mS,Y(`m-sound`).onclick=()=>{X.sound=!X.sound,d6(!X.sound),d8(),nC(),sb()},Y(`m-full`).onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})},Y(`s-menu`).onclick=()=>{Y(`d-set`).close(),eC()},Y(`d-set`).addEventListener(`close`,()=>{nC(),iS.open&&!iS.busy&&iS.refresh()}),U(`me`,e=>{e.user&&(X.name=e.name,X.char=e.char,d8()),nC(),iS.open&&!iS.busy&&e.user&&iS.refresh()}),U(`logout`,dS),dn.me?.user&&(X.name=dn.me.name,X.char=dn.me.char,d8()),U(`room`,()=>Y(`m-create`).closest(`.capsule`).classList.add(`live`));for(let e of[`left`,`closed`,`down`])U(e,()=>Y(`m-create`).closest(`.capsule`).classList.remove(`live`));U(`news`,e=>{e.text&&p8(`📣 `+e.text,6e3)}),U(`cfg`,e=>{iS.chip(),document.body.classList.toggle(`maint`,!!e.maintenance)}),U(`banned`,()=>p8(`তোমার অ্যাকাউন্ট বন্ধ করা হয়েছে, গেস্ট হিসেবে খেলছো`));var rC;addEventListener(`resize`,()=>{t9(),clearTimeout(rC),rC=setTimeout(_x,60)}),document.addEventListener(`visibilitychange`,()=>{document.hidden?g5():$&&ti({t:`ping`})}),addEventListener(`pagehide`,g5),U(`woke`,()=>{$&&(rS?.(),iS.back(),p8(`৫ মিনিটের বেশি বাইরে ছিলে, তাই অনলাইন খেলা থেকে বের করে দেওয়া হয়েছে`))}),t9(),nC(),await iS.preload(e=>Q.prewarm(e));var iC={"d-rules":`/rules`,"d-set":`/settings`,"d-voice":`/voice`,"d-leave":`/play`};function aC(){return[...document.querySelectorAll(`dialog[open]`)].map(e=>e.id===`d-room`?sS.view===`join`?`/join`:`/room`:iC[e.id]).filter(Boolean).pop()||(fS.open_?`/profile`:oS.open?`/login`:iS.open?`/`:`/play`)}var oC=`/runo-dash/`.replace(/\/+$/,``),sC=e=>e===`/`?(oC||``)+`/`:oC+e;function cC(){let e=sC(aC());location.pathname!==e&&history.replaceState(history.state,``,e+location.search)}var lC=(location.pathname.startsWith(oC)?location.pathname.slice(oC.length):location.pathname).replace(/\/+$/,``)||`/`;tS(),setTimeout(()=>oS.warm(),400),history.replaceState(null,``,sC(`/`)+location.search),history.pushState({menu:1},``),setInterval(cC,250),addEventListener(`popstate`,()=>setTimeout(cC,0)),{"/play":async function(){let e=e7();if(e)eS=()=>g7(e),await iS.play(e.g.n)||g7(e);else{for(let e=0;e<12&&!$;e++)await new Promise(e=>setTimeout(e,70));!$&&iS.open&&iS.play()}},"/login":pS,"/profile":mS,"/rules":()=>Y(`d-rules`).showModal(),"/settings":_9,"/join":()=>uC(()=>sS.join()),"/room":()=>uC(()=>sS.create())}[lC]?.();async function uC(e){for(let e=0;e<40&&!dn.up;e++)await new Promise(e=>setTimeout(e,100));e()}{let e=new URLSearchParams(location.search).get(`room`);if(e){if(history.replaceState(null,``,location.pathname),!sS.room){for(let e=0;e<30&&!dn.up;e++)await new Promise(e=>setTimeout(e,100));sS.join(e)}}else sS.room&&!$&&sS.lobby()}var dC=null,fC=!!window.Capacitor?.isNativePlatform?.(),pC=()=>fC||matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches||navigator.standalone,mC=/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1;function hC(){Y(`s-install-row`).hidden=pC()||!dC&&!mC,mC&&!dC&&(Y(`s-install`).hidden=!0,Y(`s-install-hint`).textContent=`Safari-তে শেয়ার বোতাম চাপো, তারপর "Add to Home Screen"`)}addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),dC=e,hC()}),addEventListener(`appinstalled`,()=>{dC=null,hC(),p8(`RUNO বনদৌড় অ্যাপ ইনস্টল হয়েছে`)}),Y(`s-install`).onclick=async()=>{dC&&(dC.prompt(),await dC.userChoice.catch(()=>{}),dC=null,hC())},hC(),!(fC&&location.hostname===`localhost`)&&`serviceWorker`in navigator&&navigator.serviceWorker.register(`/runo-dash/sw.js`,{scope:`/runo-dash/`}).then(()=>navigator.serviceWorker.ready).then(e=>e.active?.postMessage({cache:performance.getEntriesByType(`resource`).map(e=>e.name)})).catch(()=>{}),addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`)return;let t=e.target.closest?.(`button`);t&&(t.classList.add(`tap`),setTimeout(()=>t.classList.remove(`tap`),650))},{passive:!0});{let e=!1,t=()=>iS.open&&!document.querySelector(`dialog[open]`)&&!$,n=async()=>{if(!e)try{let t=await(await fetch(`/runo-dash/version.json?t=`+Date.now(),{cache:`no-store`})).json();e=!!t.b&&t.b!==`1798098541037`}catch{}e&&t()&&location.reload()};setInterval(n,18e4),setInterval(()=>{e&&t()&&location.reload()},5e3),document.addEventListener(`visibilitychange`,()=>{document.hidden||n()})}