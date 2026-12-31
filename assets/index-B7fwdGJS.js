(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var gi=1e3,fd=1001,pm=1002,eg=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,re=33779,ie=35840,ae=35841,M=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,et=37812,tt=37813,nt=37814,rt=37815,it=37816,at=37817,ot=37818,st=37819,ct=37820,lt=37821,ut=36492,dt=36494,ft=36495,pt=36283,mt=36284,ht=36285,gt=36286,_t=2300,en=2301,tn=2302,nn=2303,N=2400,rn=2401,an=2402,on=3200,sn=`srgb`,P=`srgb-linear`,cn=`linear`,F=`srgb`,ln=7680,un=35044,dn=2e3;function fn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var pn={};function mn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function hn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=hn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=hn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function gn(...e){let t=e.join(` `);t in pn||(pn[t]=!0,I(...e))}var _n={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nr=1234567,rr=Math.PI/180,ir=180/Math.PI;function ar(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tr[e&255]+tr[e>>8&255]+tr[e>>16&255]+tr[e>>24&255]+`-`+tr[t&255]+tr[t>>8&255]+`-`+tr[t>>16&15|64]+tr[t>>24&255]+`-`+tr[n&63|128]+tr[n>>8&255]+`-`+tr[n>>16&255]+tr[n>>24&255]+tr[r&255]+tr[r>>8&255]+tr[r>>16&255]+tr[r>>24&255]).toLowerCase()}function or(e,t,n){return Math.max(t,Math.min(n,e))}function sr(e,t){return(e%t+t)%t}function cr(e,t,n){return(1-n)*e+n*t}function lr(e){return 2**Math.floor(Math.log2(e))}function ur(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ur(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ur(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var R={DEG2RAD:rr,RAD2DEG:ir,generateUUID:ar,clamp:or,euclideanModulo:sr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:cr,damp:function(e,t,n,r){return cr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(nr=e);let t=nr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*rr},radToDeg:function(e){return e*ir},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:lr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fr,denormalize:dr},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=or(this.x,e.x,t.x),this.y=or(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=or(this.x,e,t),this.y=or(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(or(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(or(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(or(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=or(this.x,e.x,t.x),this.y=or(this.y,e.y,t.y),this.z=or(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=or(this.x,e,t),this.y=or(this.y,e,t),this.z=or(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(or(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mr.copy(this).projectOnVector(e),this.sub(mr)}reflect(e){return this.sub(mr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(or(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mr=new B,hr=new pr,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return gn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gr.makeScale(e,t)),this}rotate(e){return gn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gr.makeRotation(-e)),this}translate(e,t){return gn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gr=new V,_r=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ei=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ti=function(){let e={enabled:!0,workingColorSpace:P,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ni(e.r),e.g=ni(e.g),e.b=ni(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ri(e.r),e.g=ri(e.g),e.b=ri(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?cn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[P]:{primaries:t,whitePoint:r,transfer:cn,toXYZ:_r,fromXYZ:ei,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:r,transfer:F,toXYZ:_r,fromXYZ:ei,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),e}();function ni(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ri(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ii,ai=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ii===void 0&&(ii=fn(`canvas`)),ii.width=e.width,ii.height=e.height;let t=ii.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=fn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ni(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ni(t[e]/255)*255):t[e]=ni(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},oi=0,si=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ci(r[t].image)):e.push(ci(r[t]))}else e=ci(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ci(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ai.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var li=0,ui=new B,di=class e extends er{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=fd,i=fd,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:li++}),this.uuid=ar(),this.name=``,this.source=new si(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ui).x}get height(){return this.source.getSize(ui).y}get depth(){return this.source.getSize(ui).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x-=Math.floor(e.x);break;case fd:e.x=e.x<0?0:1;break;case pm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y-=Math.floor(e.y);break;case fd:e.y=e.y<0?0:1;break;case pm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null,di.DEFAULT_MAPPING=300,di.DEFAULT_ANISOTROPY=1;var fi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=or(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=or(this.x,e.x,t.x),this.y=or(this.y,e.y,t.y),this.z=or(this.z,e.z,t.z),this.w=or(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=or(this.x,e,t),this.y=or(this.y,e,t),this.z=or(this.z,e,t),this.w=or(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(or(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pi=class extends er{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fi(0,0,e,t),this.scissorTest=!1,this.viewport=new fi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new di({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new si(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mi=class extends pi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hi=class extends di{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=eg,this.minFilter=eg,this.wrapR=fd,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends di{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=eg,this.minFilter=eg,this.wrapR=fd,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_i=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ea.setFromMatrixColumn(e,0).length(),i=1/ea.setFromMatrixColumn(e,1).length(),a=1/ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(na,e,ra)}lookAt(e,t,n){let r=this.elements;return oa.subVectors(e,t),oa.lengthSq()===0&&(oa.z=1),oa.normalize(),ia.crossVectors(n,oa),ia.lengthSq()===0&&(Math.abs(n.z)===1?oa.x+=1e-4:oa.z+=1e-4,oa.normalize(),ia.crossVectors(n,oa)),ia.normalize(),aa.crossVectors(oa,ia),r[0]=ia.x,r[4]=aa.x,r[8]=oa.x,r[1]=ia.y,r[5]=aa.y,r[9]=oa.y,r[2]=ia.z,r[6]=aa.z,r[10]=oa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ea.set(r[0],r[1],r[2]).length(),o=ea.set(r[4],r[5],r[6]).length(),s=ea.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ta.copy(this);let c=1/a,l=1/o,u=1/s;return ta.elements[0]*=c,ta.elements[1]*=c,ta.elements[2]*=c,ta.elements[4]*=l,ta.elements[5]*=l,ta.elements[6]*=l,ta.elements[8]*=u,ta.elements[9]*=u,ta.elements[10]*=u,t.setFromRotationMatrix(ta),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=dn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=dn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ea=new B,ta=new _i,na=new B(0,0,0),ra=new B(1,1,1),ia=new B,aa=new B,oa=new B,sa=new _i,ca=new pr,la=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(or(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-or(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(or(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-or(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(or(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-or(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ca.setFromEuler(this),this.setFromQuaternion(ca,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};la.DEFAULT_ORDER=`XYZ`;var ua=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},da=0,fa=new B,pa=new pr,ma=new _i,ha=new B,ga=new B,_a=new B,eo=new pr,to=new B(1,0,0),no=new B(0,1,0),ro=new B(0,0,1),io={type:`added`},ao={type:`removed`},oo={type:`childadded`,child:null},so={type:`childremoved`,child:null},co=!0,lo=!0,uo=class e extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:da++}),this.uuid=ar(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new la,r=new pr,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _i},normalMatrix:{value:new V}}),this.matrix=new _i,this.matrixWorld=new _i,this.matrixAutoUpdate=co,this.matrixWorldAutoUpdate=lo,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.multiply(pa),this}rotateOnWorldAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.premultiply(pa),this}rotateX(e){return this.rotateOnAxis(to,e)}rotateY(e){return this.rotateOnAxis(no,e)}rotateZ(e){return this.rotateOnAxis(ro,e)}translateOnAxis(e,t){return fa.copy(e).applyQuaternion(this.quaternion),this.position.add(fa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(to,e)}translateY(e){return this.translateOnAxis(no,e)}translateZ(e){return this.translateOnAxis(ro,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ma.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ma.lookAt(ga,ha,this.up):ma.lookAt(ha,ga,this.up),this.quaternion.setFromRotationMatrix(ma),r&&(ma.extractRotation(r.matrixWorld),pa.setFromRotationMatrix(ma),this.quaternion.premultiply(pa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?L(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(io),oo.child=e,this.dispatchEvent(oo),oo.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ao),so.child=e,this.dispatchEvent(so),so.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(io),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,_a),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,eo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),co}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),co=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),lo=e}};uo.DEFAULT_UP=new B(0,1,0);var H=class extends uo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fo={type:`move`},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new H,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new H,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new H,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new H;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ho={h:0,s:0,l:0},go={h:0,s:0,l:0};function _o(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ti.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ti.workingColorSpace){return this.r=e,this.g=t,this.b=n,ti.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ti.workingColorSpace){if(e=sr(e,1),t=or(t,0,1),n=or(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_o(i,r,e+1/3),this.g=_o(i,r,e),this.b=_o(i,r,e-1/3)}return ti.colorSpaceToWorking(this,r),this}setStyle(e,t=sn){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=mo[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return ti.workingToColorSpace(es.copy(this),e),Math.round(or(es.r*255,0,255))*65536+Math.round(or(es.g*255,0,255))*256+Math.round(or(es.b*255,0,255))}getHexString(e=sn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ti.workingColorSpace){ti.workingToColorSpace(es.copy(this),t);let n=es.r,r=es.g,i=es.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ti.workingColorSpace){return ti.workingToColorSpace(es.copy(this),t),e.r=es.r,e.g=es.g,e.b=es.b,e}getStyle(e=sn){ti.workingToColorSpace(es.copy(this),e);let t=es.r,n=es.g,r=es.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ho),this.setHSL(ho.h+e,ho.s+t,ho.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ho),e.getHSL(go),ho.s===0&&(ho.h=go.h),go.s===0&&(go.h=ho.h);let n=cr(ho.h,go.h,t),r=cr(ho.s,go.s,t),i=cr(ho.l,go.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},es=new U;U.NAMES=mo;var ts=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends uo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new la,this.environmentIntensity=1,this.environmentRotation=new la,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rs=new B,is=new B,as=new B,os=new B,ss=new B,cs=new B,ls=new B,us=new B,ds=new B,fs=new B,ps=new fi,ms=new fi,hs=new fi,gs=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),rs.subVectors(e,t),r.cross(rs);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){rs.subVectors(r,t),is.subVectors(n,t),as.subVectors(e,t);let a=rs.dot(rs),o=rs.dot(is),s=rs.dot(as),c=is.dot(is),l=is.dot(as),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,os)!==null&&os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,os)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,os.x),s.addScaledVector(a,os.y),s.addScaledVector(o,os.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ps.setScalar(0),ms.setScalar(0),hs.setScalar(0),ps.fromBufferAttribute(e,t),ms.fromBufferAttribute(e,n),hs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ps,i.x),a.addScaledVector(ms,i.y),a.addScaledVector(hs,i.z),a}static isFrontFacing(e,t,n,r){return rs.subVectors(n,t),is.subVectors(e,t),rs.cross(is).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rs.subVectors(this.c,this.b),is.subVectors(this.a,this.b),rs.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ss.subVectors(r,n),cs.subVectors(i,n),us.subVectors(e,n);let s=ss.dot(us),c=cs.dot(us);if(s<=0&&c<=0)return t.copy(n);ds.subVectors(e,r);let l=ss.dot(ds),u=cs.dot(ds);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ss,a);fs.subVectors(e,i);let f=ss.dot(fs),p=cs.dot(fs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(cs,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ls.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ls,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ss,a).addScaledVector(cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_s=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tc):tc.fromBufferAttribute(r,t),tc.applyMatrix4(e.matrixWorld),this.expandByPoint(tc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,tc),tc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lc),uc.subVectors(this.max,lc),rc.subVectors(e.a,lc),ic.subVectors(e.b,lc),ac.subVectors(e.c,lc),!mc(pc,rc,ic,ac,uc)))return!1;oc.subVectors(ic,rc),sc.subVectors(ac,ic),cc.subVectors(rc,ac);let t=[0,-oc.z,oc.y,0,-sc.z,sc.y,0,-cc.z,cc.y,oc.z,0,-oc.x,sc.z,0,-sc.x,cc.z,0,-cc.x,-oc.y,oc.x,0,-sc.y,sc.x,0,-cc.y,cc.x,0];return mc(t,rc,ic,ac,uc)?(dc.crossVectors(oc,sc),t=[dc.x,dc.y,dc.z],mc(t,rc,ic,ac,uc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ec[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ec[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ec[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ec[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ec[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ec[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ec[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ec[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ec)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ec=[new B,new B,new B,new B,new B,new B,new B,new B],tc=new B,nc=new _s,rc=new B,ic=new B,ac=new B,oc=new B,sc=new B,cc=new B,lc=new B,uc=new B,dc=new B,fc=new B,pc=[1,0,0,0,1,0,0,0,1];function mc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fc.fromArray(e,a);let o=i.x*Math.abs(fc.x)+i.y*Math.abs(fc.y)+i.z*Math.abs(fc.z),s=t.dot(fc),c=n.dot(fc),l=r.dot(fc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hc=new B,gc=new z,_c=0,el=class extends er{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_c++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=un,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ur(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gc.fromBufferAttribute(this,t),gc.applyMatrix3(e),this.setXY(t,gc.x,gc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyMatrix3(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyMatrix4(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyNormalMatrix(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.transformDirection(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.array):Math.round(e*t)}},tl=class extends el{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nl=class extends el{constructor(e,t,n){super(new Uint32Array(e),t,n)}},rl=class extends el{constructor(e,t,n){super(new Float32Array(e),t,n)}},il=new _s,al=new B,ol=new B,sl=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?il.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;al.subVectors(e,this.center);let t=al.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(al,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(al.copy(e.center).add(ol)),this.expandByPoint(al.copy(e.center).sub(ol)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cl=0,ll=new _i,ul=new uo,dl=new B,fl=new _s,pl=new _s,ml=new B,hl=new B,gl=new B,_l=class e extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cl++}),this.uuid=ar(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?nl:tl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ll.makeRotationFromQuaternion(e),this.applyMatrix4(ll),this}rotateX(e){return ll.makeRotationX(e),this.applyMatrix4(ll),this}rotateY(e){return ll.makeRotationY(e),this.applyMatrix4(ll),this}rotateZ(e){return ll.makeRotationZ(e),this.applyMatrix4(ll),this}translate(e,t,n){return ll.makeTranslation(e,t,n),this.applyMatrix4(ll),this}scale(e,t,n){return ll.makeScale(e,t,n),this.applyMatrix4(ll),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dl).negate(),this.translate(dl.x,dl.y,dl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new rl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fl.setFromBufferAttribute(n),this.morphTargetsRelative?(hl.addVectors(this.boundingBox.min,fl.min),gl.addVectors(this.boundingBox.max,fl.max),this.boundingBox.expandByPoint(hl),this.boundingBox.expandByPoint(gl)):(this.boundingBox.expandByPoint(fl.min),this.boundingBox.expandByPoint(fl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(fl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pl.setFromBufferAttribute(n),this.morphTargetsRelative?(hl.addVectors(fl.min,pl.min),gl.addVectors(fl.max,pl.max),fl.expandByPoint(hl),fl.expandByPoint(gl)):(fl.expandByPoint(pl.min),fl.expandByPoint(pl.max))}fl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ml.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ml));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ml.fromBufferAttribute(a,t),o&&(dl.fromBufferAttribute(e,t),ml.add(dl)),r=Math.max(r,n.distanceToSquared(ml))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new el(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new el(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ml.fromBufferAttribute(e,t),ml.normalize(),e.setXYZ(t,ml.x,ml.y,ml.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new el(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},eu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=un,this.updateRanges=[],this.version=0,this.uuid=ar()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function tu(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ar()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var nu=new B,ru=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ur(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix4(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.applyNormalMatrix(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nu.fromBufferAttribute(this,t),nu.transformDirection(e),this.setXYZ(t,nu.x,nu.y,nu.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){mn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new el(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.data.array):Math.round(e*t)}},iu=new B,au=new B,ou=new V,su=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=iu.subVectors(n,t).cross(au.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(iu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ou.getNormalMatrix(e),r=this.coplanarPoint(iu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cu=0,lu=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=ar(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ln,this.stencilZFail=ln,this.stencilZPass=ln,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new su().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},uu=class extends lu{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},du,fu=new B,pu=new B,mu=new B,hu=new z,gu=new z,_u=new _i,ed=new B,td=new B,nd=new B,rd=new z,id=new z,ad=new z,od=class extends uo{constructor(e=new uu){if(super(),this.isSprite=!0,this.type=`Sprite`,du===void 0){du=new _l;let e=new eu(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);du.setIndex([0,1,2,0,2,3]),du.setAttribute(`position`,new ru(e,3,0,!1)),du.setAttribute(`uv`,new ru(e,2,3,!1))}this.geometry=du,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),pu.setFromMatrixScale(this.matrixWorld),_u.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mu.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pu.multiplyScalar(-mu.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;sd(ed.set(-.5,-.5,0),mu,a,pu,r,i),sd(td.set(.5,-.5,0),mu,a,pu,r,i),sd(nd.set(.5,.5,0),mu,a,pu,r,i),rd.set(0,0),id.set(1,0),ad.set(1,1);let o=e.ray.intersectTriangle(ed,td,nd,!1,fu);if(o===null&&(sd(td.set(-.5,.5,0),mu,a,pu,r,i),id.set(0,1),(o=e.ray.intersectTriangle(ed,nd,td,!1,fu))===null))return;let s=e.ray.origin.distanceTo(fu);s<e.near||s>e.far||t.push({distance:s,point:fu.clone(),uv:gs.getInterpolation(fu,ed,td,nd,rd,id,ad,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function sd(e,t,n,r,i,a){hu.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?gu.copy(hu):(gu.x=a*hu.x-i*hu.y,gu.y=i*hu.x+a*hu.y),e.copy(t),e.x+=gu.x,e.y+=gu.y,e.applyMatrix4(_u)}var cd=new B,ld=new B,ud=new B,dd=new B,t=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cd.copy(this.origin).addScaledVector(this.direction,t),cd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ld.copy(e).add(t).multiplyScalar(.5),ud.copy(t).sub(e).normalize(),dd.copy(this.origin).sub(ld);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ud),o=dd.dot(this.direction),s=-dd.dot(ud),c=dd.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ld).addScaledVector(ud,d),f}intersectSphere(e,t){if(e.radius<0)return null;cd.subVectors(e.center,this.origin);let n=cd.dot(this.direction),r=cd.dot(cd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=O-j*k,se=ee-re*k,ce=te-j*A,le=ne-re*A,ue=ce*se-le*oe,de=ae*le-M*ce,fe=oe*M-se*ae;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ie*(ue*D+de*k+fe*A);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},W=class extends lu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pd=new _i,md=new t,hd=new sl,gd=new B,_d=new B,ef=new B,tf=new B,nf=new B,rf=new B,af=new B,of=new z,sf=new z,cf=new z,lf=new fi,uf=new fi,df=new B,ff=new B,G=class extends uo{constructor(e=new _l,t=new W){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){uf.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(lf.fromBufferAttribute(a[e],t),o?uf.addScaledVector(lf,r):uf.addScaledVector(lf.sub(n),r))}n.add(uf)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hd.copy(n.boundingSphere),hd.applyMatrix4(i),md.copy(e.ray).recast(e.near),hd.containsPoint(md.origin)===!1&&(md.intersectSphere(hd,gd)===null||md.origin.distanceToSquared(gd)>(e.far-e.near)**2)||(pd.copy(i).invert(),md.copy(e.ray).applyMatrix4(pd),(n.boundingBox===null||md.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,md)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=pf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=pf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=pf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=pf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pf(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_d),e.getVertexAttribute(`position`,c,ef),e.getVertexAttribute(`position`,l,tf);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ff.copy(s),ff.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ff);return c<n.near||c>n.far?null:{distance:c,point:ff.clone(),object:e}}(e,t,n,r,_d,ef,tf,df);if(u){let t=new B;gs.getBarycoord(df,_d,ef,tf,t),i&&(e.getVertexAttribute(`uv`,s,of),e.getVertexAttribute(`uv`,c,sf),e.getVertexAttribute(`uv`,l,cf),u.uv=new z().addScaledVector(of,t.x).addScaledVector(sf,t.y).addScaledVector(cf,t.z)),a&&(e.getVertexAttribute(`uv1`,s,of),e.getVertexAttribute(`uv1`,c,sf),e.getVertexAttribute(`uv1`,l,cf),u.uv1=new z().addScaledVector(of,t.x).addScaledVector(sf,t.y).addScaledVector(cf,t.z)),o&&(e.getVertexAttribute(`normal`,s,nf),e.getVertexAttribute(`normal`,c,rf),e.getVertexAttribute(`normal`,l,af),u.normal=new B().addScaledVector(nf,t.x).addScaledVector(rf,t.y).addScaledVector(af,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};gs.getNormal(_d,ef,tf,n.normal),u.face=n,u.barycoord=t}return u}var mf=class extends di{constructor(e=null,t=1,n=1,r,i,a,o,s,c=eg,l=eg,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hf=new sl,gf=new z(.5,.5),_f=new B,ep=class{constructor(e=new su,t=new su,n=new su,r=new su,i=new su,a=new su){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hf)}intersectsSprite(e){return hf.center.set(0,0,0),hf.radius=.7071067811865476+gf.distanceTo(e.center),hf.applyMatrix4(e.matrixWorld),this.intersectsSphere(hf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_f.x=r.normal.x>0?e.max.x:e.min.x,_f.y=r.normal.y>0?e.max.y:e.min.y,_f.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_f)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tp=new _i,np=class e{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ep),n[e].setFromProjectionMatrix(tp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ep),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rp=class extends lu{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ip=new B,ap=new B,op=new _i,sp=new t,cp=new sl,lp=new B,up=new B,dp=class extends uo{constructor(e=new _l,t=new rp){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ip.fromBufferAttribute(t,e-1),ap.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ip.distanceTo(ap);e.setAttribute(`lineDistance`,new rl(n,1))}else I(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cp.copy(n.boundingSphere),cp.applyMatrix4(r),cp.radius+=i,e.ray.intersectsSphere(cp)===!1)return;op.copy(r).invert(),sp.copy(e.ray).applyMatrix4(op);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=fp(this,e,sp,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=fp(this,e,sp,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=fp(this,e,sp,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=fp(this,e,sp,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fp(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ip.fromBufferAttribute(s,i),ap.fromBufferAttribute(s,a),n.distanceSqToSegment(ip,ap,lp,up)>r)return;lp.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(lp);if(!(c<t.near||c>t.far))return{distance:c,point:up.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var pp=new B,mp=new B,hp=class extends dp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)pp.fromBufferAttribute(t,e),mp.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+pp.distanceTo(mp);e.setAttribute(`lineDistance`,new rl(n,1))}else I(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},gp=class extends di{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_p=class extends di{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},em=class extends di{constructor(e,t,n=m,r,i,a,o=eg,s=eg,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new si(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tm=class extends em{constructor(e,t=m,n=301,r,i,a=eg,o=eg,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nm=class extends di{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},K=class e extends _l{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new rl(c,3)),this.setAttribute(`normal`,new rl(l,3)),this.setAttribute(`uv`,new rl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rm=class e extends _l{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new B,g=new B;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new rl(o,3)),this.setAttribute(`normal`,new rl(s,3)),this.setAttribute(`uv`,new rl(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},im=class e extends _l{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new rl(u,3)),this.setAttribute(`normal`,new rl(d,3)),this.setAttribute(`uv`,new rl(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},am=class e extends im{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},om=class e extends _l{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new rl(i,3)),this.setAttribute(`normal`,new rl(i.slice(),3)),this.setAttribute(`uv`,new rl(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},sm=class e extends om{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cm=class e extends _l{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new rl(p,3)),this.setAttribute(`normal`,new rl(m,3)),this.setAttribute(`uv`,new rl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},lm=class e extends _l{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new rl(s,3)),this.setAttribute(`normal`,new rl(c,3)),this.setAttribute(`uv`,new rl(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},um=class e extends _l{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new rl(p,3)),this.setAttribute(`normal`,new rl(m,3)),this.setAttribute(`uv`,new rl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},dm=class e extends _l{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new rl(c,3)),this.setAttribute(`normal`,new rl(l,3)),this.setAttribute(`uv`,new rl(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mm(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=fm(e[n]);for(let e in r)t[e]=r[e]}return t}function mm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ti.workingColorSpace}var gm={clone:fm,merge:n},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,th=class extends lu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fm(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _i().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nh=class extends th{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},q=class extends lu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rh=class extends lu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=on,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ih=class extends lu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ah(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function oh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ch=class extends sh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:N,endingEnd:N}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rn:i=e,o=2*t-n;break;case an:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case rn:a=e,s=2*n-t;break;case an:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lh=class extends sh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},uh=class extends sh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dh=class extends sh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mh(n,t,g,y,r);i[p]=fh(x,o,_,b,m)}return i}};function fh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ph(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ph(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ah(t,this.TimeBufferType),this.values=ah(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ah(e.times,Array),values:ah(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),oh(e.settings)&&(n.settings={inTangents:ah(e.settings.inTangents,Array),outTangents:ah(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _t:t=this.InterpolantFactoryMethodDiscrete;break;case en:t=this.InterpolantFactoryMethodLinear;break;case tn:t=this.InterpolantFactoryMethodSmooth;break;case nn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _t;case this.InterpolantFactoryMethodLinear:return en;case this.InterpolantFactoryMethodSmooth:return tn;case this.InterpolantFactoryMethodBezier:return nn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;oh(this.settings)&&(gh(this.settings.inTangents,e),gh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;oh(this.settings)&&(_h(this.settings.inTangents,e),_h(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,oh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _h(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hh.prototype.ValueTypeName=``,hh.prototype.TimeBufferType=Float32Array,hh.prototype.ValueBufferType=Float32Array,hh.prototype.DefaultInterpolation=en;var r=class extends hh{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=_t,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var tg=class extends hh{constructor(e,t,n,r){super(e,t,n,r)}};tg.prototype.ValueTypeName=`color`;var ng=class extends hh{constructor(e,t,n,r){super(e,t,n,r)}};ng.prototype.ValueTypeName=`number`;var rg=class extends sh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pr.slerpFlat(i,0,a,c-o,a,c,s);return i}},ig=class extends hh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rg(this.times,this.values,this.getValueSize(),e)}};ig.prototype.ValueTypeName=`quaternion`,ig.prototype.InterpolantFactoryMethodSmooth=void 0;var ag=class extends hh{constructor(e,t,n){super(e,t,n)}};ag.prototype.ValueTypeName=`string`,ag.prototype.ValueBufferType=Array,ag.prototype.DefaultInterpolation=_t,ag.prototype.InterpolantFactoryMethodLinear=void 0,ag.prototype.InterpolantFactoryMethodSmooth=void 0;var og=class extends hh{constructor(e,t,n,r){super(e,t,n,r)}};og.prototype.ValueTypeName=`vector`;var sg={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(cg(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!cg(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function cg(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var lg=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ug=class{constructor(e){this.manager=e===void 0?lg:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ug.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var dg=new WeakMap,fg=class extends ug{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=sg.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=dg.get(a);e===void 0&&(e=[],dg.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=fn(`img`);function s(){l(),t&&t(this);let n=dg.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}dg.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),sg.remove(`image:${e}`);let n=dg.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}dg.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sg.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},pg=class extends ug{constructor(e){super(e)}load(e,t,n,r){let i=new di,a=new fg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},mg=class extends uo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hg=class extends mg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(uo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gg=new _i,_g=new B,e_=new B,t_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new _i,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ep,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new fi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_g.setFromMatrixPosition(e.matrixWorld),t.position.copy(_g),e_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(e_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},n_=new B,r_=new pr,i_=new B,a_=class extends uo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _i,this.projectionMatrix=new _i,this.projectionMatrixInverse=new _i,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(n_,r_,i_),i_.x===1&&i_.y===1&&i_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(n_,r_,i_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(n_,r_,i_),i_.x===1&&i_.y===1&&i_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(n_,r_,i_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},o_=new B,s_=new z,c_=new z,l_=class extends a_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){o_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(o_.x,o_.y).multiplyScalar(-e/o_.z),o_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(o_.x,o_.y).multiplyScalar(-e/o_.z)}getViewSize(e,t){return this.getViewBounds(e,s_,c_),t.subVectors(c_,s_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},u_=class extends a_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},d_=class extends t_{constructor(){super(new u_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},f_=class extends mg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(uo.DEFAULT_UP),this.updateMatrix(),this.target=new uo,this.shadow=new d_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},p_=-90,m_=1,h_=class extends uo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new l_(p_,m_,e,t);r.layers=this.layers,this.add(r);let i=new l_(p_,m_,e,t);i.layers=this.layers,this.add(i);let a=new l_(p_,m_,e,t);a.layers=this.layers,this.add(a);let o=new l_(p_,m_,e,t);o.layers=this.layers,this.add(o);let s=new l_(p_,m_,e,t);s.layers=this.layers,this.add(s);let c=new l_(p_,m_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},g_=class extends l_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},__=RegExp(`[\\[\\]\\.:\\/]`,`g`),e1=`[^\\[\\]\\.:\\/]`,t1=`((?:WC+[\\/:])*)`.replace(`WC`,e1),n1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,e1),r1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,e1),i1=RegExp(`^`+t1+`([^\\[\\]:\\/]+)?`+n1+r1+`$`),a1=[`material`,`materials`,`bones`,`map`],o1=[`__proto__`,`constructor`,`prototype`],s1=class{constructor(e,t,n){let r=n||c1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},c1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(__,``)}static parseTrackName(e){let t=i1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);a1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(o1.includes(r)||o1.includes(n.objectIndex)||o1.includes(i)||o1.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function l1(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case M:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ct:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ut:case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16;case pt:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ht:case gt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}c1.Composite=s1,c1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},c1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},c1.prototype.GetterByBindingType=[c1.prototype._getValue_direct,c1.prototype._getValue_array,c1.prototype._getValue_arrayElement,c1.prototype._getValue_toArray],c1.prototype.SetterByBindingTypeAndVersioning=[[c1.prototype._setValue_direct,c1.prototype._setValue_direct_setNeedsUpdate,c1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[c1.prototype._setValue_array,c1.prototype._setValue_array_setNeedsUpdate,c1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[c1.prototype._setValue_arrayElement,c1.prototype._setValue_arrayElement_setNeedsUpdate,c1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[c1.prototype._setValue_fromArray,c1.prototype._setValue_fromArray_setNeedsUpdate,c1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function u1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function d1(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},f1=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new K(5,5,5),i=new th({name:`CubemapFromEquirect`,uniforms:fm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new h_(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},p1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new h_(1,10,null),this._boxMesh=new G(new K(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=g1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function m1(e,t,n){return new f1(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:P,depthBuffer:n})}function h1(e,t,n){return new th({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function g1(e){return h1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _1(e){return h1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e0=256,t0=256,n0=512,r0=class{constructor(e){this._cubeMapGenerator=new p1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(lr(6/i),16),e0),s=Math.min(2*a,t0),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=m1(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lr(n),t0),n0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=m1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},i0={basic:{uniforms:n([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:n([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:n([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:n([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:n([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new U(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:n([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:n([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:n([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:n([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:n([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:n([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:n([Y.common,Y.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:n([Y.lights,Y.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};i0.physical={uniforms:n([i0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var a0={r:0,b:0,g:0},o0=new _i,s0=new V;s0.set(-1,0,0,0,1,0,0,0,1);function c0(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new r0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(a0,hm(e)),n.buffers.color.setClear(a0.r,a0.g,a0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new K(1,1,1),new th({name:`BackgroundCubeMaterial`,uniforms:fm(i0.backgroundCube.uniforms),vertexShader:i0.backgroundCube.vertexShader,fragmentShader:i0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(o0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(s0),l.material.toneMapped=ti.getTransfer(i.colorSpace)!==F,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new cm(2,2),new th({name:`BackgroundMaterial`,uniforms:fm(i0.background.uniforms),vertexShader:i0.background.vertexShader,fragmentShader:i0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ti.getTransfer(i.colorSpace)!==F,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function l0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function u0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function d0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function f0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new su,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var p0=256,m0=3,h0=20,g0=256,_0=16,ev=3,tv=new B,nv=new U,rv=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new p1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=tv}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(nv));let h=new h_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(p0,lr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?p0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=m1(e,!1,!1),n=Math.log2(e)-m0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=m1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g0}u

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
	`),this._integrationMaterial=h1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_0}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ev)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(g0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=h1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h0}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function iv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new rv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new rv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new f1(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function av(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ov(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?nl:tl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function sv(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function cv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function lv(e,t,n){let r=new WeakMap,i=new fi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new hi(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function uv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var dv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function fv(e,t,n,r,i,a){let o=new mi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _l;u.setAttribute(`position`,new rl([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new rl([0,2,0,0,2,0],2));let d=new nh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new u_(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new mi(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new mi(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new em(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ti.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=dv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var pv=new di,mv=new em(1,1),hv=new tm(1),gv=new hi,_v=new e,ey=new gp,ty=[],ny=[],ry=new Float32Array(16),iy=new Float32Array(9),ay=new Float32Array(4);function oy(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ty[i];if(a===void 0&&(a=new Float32Array(i),ty[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sy(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cy(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ly(e,t){let n=ny[t];n===void 0&&(n=new Int32Array(t),ny[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function uy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function dy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sy(n,t))return;e.uniform2fv(this.addr,t),cy(n,t)}}function fy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sy(n,t))return;e.uniform3fv(this.addr,t),cy(n,t)}}function py(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sy(n,t))return;e.uniform4fv(this.addr,t),cy(n,t)}}function my(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sy(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cy(n,t)}else{if(sy(n,r))return;ay.set(r),e.uniformMatrix2fv(this.addr,!1,ay),cy(n,r)}}function hy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sy(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cy(n,t)}else{if(sy(n,r))return;iy.set(r),e.uniformMatrix3fv(this.addr,!1,iy),cy(n,r)}}function gy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sy(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cy(n,t)}else{if(sy(n,r))return;ry.set(r),e.uniformMatrix4fv(this.addr,!1,ry),cy(n,r)}}function _y(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function e2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sy(n,t))return;e.uniform2iv(this.addr,t),cy(n,t)}}function t2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sy(n,t))return;e.uniform3iv(this.addr,t),cy(n,t)}}function n2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sy(n,t))return;e.uniform4iv(this.addr,t),cy(n,t)}}function r2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function i2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sy(n,t))return;e.uniform2uiv(this.addr,t),cy(n,t)}}function a2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sy(n,t))return;e.uniform3uiv(this.addr,t),cy(n,t)}}function o2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sy(n,t))return;e.uniform4uiv(this.addr,t),cy(n,t)}}function s2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function c2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?s2(mv):pv,n.setTexture2D(t||a,i)}function l2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_v,i)}function u2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?s2(hv):ey,n.setTextureCube(t||a,i)}function d2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||gv,i)}function f2(e,t){e.uniform1fv(this.addr,t)}function p2(e,t){let n=oy(t,this.size,2);e.uniform2fv(this.addr,n)}function m2(e,t){let n=oy(t,this.size,3);e.uniform3fv(this.addr,n)}function h2(e,t){let n=oy(t,this.size,4);e.uniform4fv(this.addr,n)}function g2(e,t){let n=oy(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _2(e,t){let n=oy(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function e4(e,t){let n=oy(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function t4(e,t){e.uniform1iv(this.addr,t)}function n4(e,t){e.uniform2iv(this.addr,t)}function r4(e,t){e.uniform3iv(this.addr,t)}function i4(e,t){e.uniform4iv(this.addr,t)}function a4(e,t){e.uniform1uiv(this.addr,t)}function o4(e,t){e.uniform2uiv(this.addr,t)}function s4(e,t){e.uniform3uiv(this.addr,t)}function c4(e,t){e.uniform4uiv(this.addr,t)}function l4(e,t,n){let r=this.cache,i=t.length,a=ly(n,i),o;sy(r,a)||(e.uniform1iv(this.addr,a),cy(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?s2(mv):pv;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function u4(e,t,n){let r=this.cache,i=t.length,a=ly(n,i);sy(r,a)||(e.uniform1iv(this.addr,a),cy(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_v,a[e])}function d4(e,t,n){let r=this.cache,i=t.length,a=ly(n,i),o;sy(r,a)||(e.uniform1iv(this.addr,a),cy(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?s2(hv):ey;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function f4(e,t,n){let r=this.cache,i=t.length,a=ly(n,i);sy(r,a)||(e.uniform1iv(this.addr,a),cy(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||gv,a[e])}var p4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return uy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return hy;case 35676:return gy;case 5124:case 35670:return _y;case 35667:case 35671:return e2;case 35668:case 35672:return t2;case 35669:case 35673:return n2;case 5125:return r2;case 36294:return i2;case 36295:return a2;case 36296:return o2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return l2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return d2}}(t.type)}},m4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return f2;case 35664:return p2;case 35665:return m2;case 35666:return h2;case 35674:return g2;case 35675:return _2;case 35676:return e4;case 5124:case 35670:return t4;case 35667:case 35671:return n4;case 35668:case 35672:return r4;case 35669:case 35673:return i4;case 5125:return a4;case 36294:return o4;case 36295:return s4;case 36296:return c4;case 35678:case 36198:case 36298:case 36306:case 35682:return l4;case 35679:case 36299:case 36307:return u4;case 35680:case 36300:case 36308:case 36293:return d4;case 36289:case 36303:case 36311:case 36292:return f4}}(t.type)}},h4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},g4=/(\w+)(\])?(\[|\.)?/g;function _4(e,t){e.seq.push(t),e.map[t.id]=t}function e3(e,t,n){let r=e.name,i=r.length;for(g4.lastIndex=0;;){let a=g4.exec(r),o=g4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_4(n,l===void 0?new p4(s,e,t):new m4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new h4(s),_4(n,e)),n=e}}}var t3=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);e3(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function n3(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var r3=37297,i3=0,a3=new V;function o3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var s3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},c3=new B;function l3(e){return e!==``}function u3(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function d3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f3=/^[ \t]*#include +<([\w\d./]+)>/gm;function p3(e){return e.replace(f3,m3)}function m3(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return p3(n)}var h3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g3(e){return e.replace(h3,_3)}function _3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function e6(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var t6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},n6={302:`ENVMAP_MODE_REFRACTION`},r6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function i6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return t6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:n6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:r6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(l3).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l3).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l3).join(`
`)).length>0&&(g+=`
`)):(h=[e6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(l3).join(`
`),g=[e6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=s3[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){ti._getMatrix(a3,ti.workingColorSpace,e);let t=`mat3( ${a3.elements.map(e=>e.toFixed(4))} )`;switch(ti.getTransfer(e)){case cn:return[t,`LinearTransferOETF`];case F:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ti.getLuminanceCoefficients(c3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${c3.x.toFixed(4)}, ${c3.y.toFixed(4)}, ${c3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(l3).join(`
`)),o=p3(o),o=u3(o,n),o=d3(o,n),s=p3(s),s=u3(s,n),s=d3(s,n),o=g3(o),s=g3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=n3(i,i.VERTEX_SHADER,v),x=n3(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=o3(i,b,`vertex`),n=o3(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new t3(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,r3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=i3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var a6=0,o6=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new s6(e),t.set(e,n)),n}},s6=class{constructor(e){this.id=a6++,this.code=e,this.usedTimes=0}};function c6(e,t,n,r,i,a){let o=new ua,s=new o6,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=i0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,et=i.retroreflectivity>0,tt=i.iridescence>0,nt=i.sheen>0,rt=i.transmission>0,it=me&&!!i.anisotropyMap,at=he&&!!i.clearcoatMap,ot=he&&!!i.clearcoatNormalMap,st=he&&!!i.clearcoatRoughnessMap,ct=ge&&!!i.diffuseRoughnessMap,lt=tt&&!!i.iridescenceMap,ut=tt&&!!i.iridescenceThicknessMap,dt=nt&&!!i.sheenColorMap,ft=nt&&!!i.sheenRoughnessMap,pt=!!i.specularMap,mt=!!i.specularColorMap,ht=!!i.specularIntensityMap,gt=rt&&!!i.transmissionMap,_t=rt&&!!i.thicknessMap,en=!!i.gradientMap,tn=!!i.alphaMap,nn=i.alphaTest>0,N=!!i.alphaHash,rn=!!i.extensions,an=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(an=e.toneMapping);let on=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,sn={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ti.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?on.length-1:null,envMapSize:M?on[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:it,clearcoat:he,clearcoatMap:at,clearcoatNormalMap:ot,clearcoatRoughnessMap:st,diffuseRoughness:ge,diffuseRoughnessMap:ct,dispersion:_e,retroreflection:et,iridescence:tt,iridescenceMap:lt,iridescenceThicknessMap:ut,sheen:nt,sheenColorMap:dt,sheenRoughnessMap:ft,specularMap:pt,specularColorMap:mt,specularIntensityMap:ht,transmission:rt,transmissionMap:gt,thicknessMap:_t,gradientMap:en,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tn,alphaTest:nn,alphaHash:N,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:it&&p(i.anisotropyMap.channel),clearcoatMapUv:at&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ot&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ft&&p(i.sheenRoughnessMap.channel),specularMapUv:pt&&p(i.specularMap.channel),specularColorMapUv:mt&&p(i.specularColorMap.channel),specularIntensityMapUv:ht&&p(i.specularIntensityMap.channel),transmissionMapUv:gt&&p(i.transmissionMap.channel),thicknessMapUv:_t&&p(i.thicknessMap.channel),alphaMapUv:tn&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||tn),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:an,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&ti.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&ti.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rn&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rn&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return sn.vertexUv1s=c.has(1),sn.vertexUv2s=c.has(2),sn.vertexUv3s=c.has(3),c.clear(),sn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=i0[t];n=gm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new i6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function l6(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function u6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f6(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||u6),r.length>1&&r.sort(t||d6),i.length>1&&i.sort(t||d6)}}}function p6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new f6,e.set(t,[i])):n>=r.length?(i=new f6,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function m6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var h6=0;function g6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _6(e){let t=new m6,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new _i,o=new _i;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(g6);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=h6++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function eb(e){let t=new _6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function tb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new eb(e),t.set(n,[a])):r>=i.length?(a=new eb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rb=`uniform sampler2D shadow_pass;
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
}`,ib=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],ab=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ob=new _i,sb=new B,cb=new B;function lb(e,t,n){let r=new ep,i=new z,a=new z,s=new fi,c=new rh,l=new ih,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new th({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:nb,fragmentShader:rb}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new _l;v.setAttribute(`position`,new el(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new G(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){I(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new mi(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new em(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=eg,f.map.depthTexture.magFilter=eg}else u.isPointLight?(f.map=new f1(i.x),f.map.depthTexture=new tm(i.x,m)):(f.map=new mi(i.x,i.y),f.map.depthTexture=new em(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=eg,f.map.depthTexture.magFilter=eg);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),sb.setFromMatrixPosition(u.matrixWorld),e.position.copy(sb),cb.copy(e.position),cb.add(ib[t]),e.up.copy(ab[t]),e.lookAt(cb),e.updateMatrixWorld(),n.makeTranslation(-sb.x,-sb.y,-sb.z),ob.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(ob,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new mi(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ub(e,t){let n=new function(){let t=!1,n=new fi,r=null,i=new fi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_n[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new fi().fromArray(re),M=new fi().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function db(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new z,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):fn(`canvas`)}function C(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?cn:ti.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function A(e){re(e.target)}function j(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,A),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ie(t){t.removeEventListener(`dispose`,j),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let M=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=ti.getPrimaries(ti.workingColorSpace),r=i.colorSpace===``?null:ti.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=it(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=at(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[gi]:e.REPEAT,[fd]:e.CLAMP_TO_EDGE,[pm]:e.MIRRORED_REPEAT},le={[eg]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&gn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=eg,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:eg),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=ti.getPrimaries(ti.workingColorSpace),r=i.colorSpace===``?null:ti.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=it(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=l1(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=l1(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=at(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=at(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),rt(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,nt(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);rt(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=nt(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)rt(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)rt(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(l.maxSamples,e.samples)}function rt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ti.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=M;return e>=l.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&et(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&rt(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=he,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}y.clear(),g.clear()}}function fb(e,t){return{convert:function(n,r=``){let i,a=ti.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mb=`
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

}`,hb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new th({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new cm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gb=class extends er{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new hb,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,ee=null,k=null,te=new l_;te.viewport=new fi;let ne=new l_;ne.viewport=new fi;let A=[te,ne],j=new g_,re=null,ie=null;function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new po,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new po,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new po,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new mi(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new em(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new mi(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ir*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new u1;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new l_,o.layers.enable(n),o.viewport=new fi,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new nm,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},_b=new _i,e8=new V;e8.set(-1,0,0,0,1,0,0,0,1);function t8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(e8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,hm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function n8(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var r8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i8=null,a8=class{constructor(e={}){let{canvas:t=function(){let e=fn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=sn;let de=0,fe=0,pe=null,me=-1,he=null,ge=new fi,_e=new fi,et=null,tt=new U(0),nt=0,rt=t.width,it=t.height,at=1,ot=null,st=null,ct=new fi(0,0,rt,it),lt=new fi(0,0,rt,it),ut=!1,dt=new ep,ft=new np,pt=!1,mt=!1,ht=new _i,gt=new B,_t=new fi,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function nn(){return pe===null?at:1}let N=n;function rn(e,n){return t.getContext(e,n)}let an,on,P,cn,F,ln,un,pn,hn,gn,_n,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,z,!1),t.addEventListener(`webglcontextrestored`,pr,!1),t.addEventListener(`webglcontextcreationerror`,mr,!1),N===null){let t=`webgl2`;if((N=rn(t,e))===null)throw rn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}fr()}catch(e){throw t.removeEventListener(`webglcontextlost`,z,!1),t.removeEventListener(`webglcontextrestored`,pr,!1),t.removeEventListener(`webglcontextcreationerror`,mr,!1),L(`WebGLRenderer: `+e.message),e}function fr(){an=new av(N),an.init(),lr=new fb(N,an),on=new d0(N,an,e,lr),P=new ub(N,an),on.reversedDepthBuffer&&b&&P.buffers.depth.setReversed(!0),ce=N.createFramebuffer(),le=N.createFramebuffer(),ue=N.createFramebuffer(),cn=new cv(N),F=new l6,ln=new db(N,an,P,F,on,lr,cn),un=new iv(M),pn=new d1(N),ur=new l0(N,pn),hn=new ov(N,pn,cn,ur),gn=new uv(N,hn,pn,ur,cn),or=new lv(N,on,ln),rr=new f0(F),_n=new c6(M,un,an,on,ur,rr),er=new t8(M,F),tr=new p6,nr=new tb(an),ar=new c0(M,un,P,gn,S,u),ir=new lb(M,gn,on),dr=new n8(N,cn,on,P),sr=new u0(N,an,cn),cr=new sv(N,an,cn),cn.programs=_n.programs,M.capabilities=on,M.extensions=an,M.properties=F,M.renderLists=tr,M.shadowMap=ir,M.state=P,M.info=cn}C!==1009&&(ae=new fv(C,t.width,t.height,s,r,i));let R=new gb(M,N);function z(e){e.preventDefault(),mn(`WebGLRenderer: Context Lost.`),oe=!0}function pr(){mn(`WebGLRenderer: Context Restored.`),oe=!1;let e=cn.autoReset,t=ir.enabled,n=ir.autoUpdate,r=ir.needsUpdate,i=ir.type;fr(),cn.autoReset=e,ir.enabled=t,ir.autoUpdate=n,ir.needsUpdate=r,ir.type=i}function mr(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hr(e){let t=e.target;t.removeEventListener(`dispose`,hr),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){_n.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_n.releaseShaderCache(e)})(e),F.remove(e)}(t)}function V(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),pt===!0&&rr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,li(e,t,r),e.side=0,e.needsUpdate=!0,li(e,t,r),e.side=2):li(e,t,r)}this.xr=R,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=an.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=an.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(e){e!==void 0&&e!==at&&(at=e,this.setSize(rt,it,!1))},this.getSize=function(e){return e.set(rt,it)},this.setSize=function(e,n,r=!0){R.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(rt=e,it=n,t.width=Math.floor(e*at),t.height=Math.floor(n*at),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(rt*at,it*at).floor()},this.setDrawingBufferSize=function(e,n,r){rt=e,it=n,at=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(ct)},this.setViewport=function(e,t,n,r){e.isVector4?ct.set(e.x,e.y,e.z,e.w):ct.set(e,t,n,r),P.viewport(ge.copy(ct).multiplyScalar(nn()).round())},this.getScissor=function(e){return e.copy(lt)},this.setScissor=function(e,t,n,r){e.isVector4?lt.set(e.x,e.y,e.z,e.w):lt.set(e,t,n,r),P.scissor(_e.copy(lt).multiplyScalar(nn()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(e){P.setScissorTest(ut=e)},this.setOpaqueSort=function(e){ot=e},this.setTransparentSort=function(e){st=e},this.getClearColor=function(e){return e.copy(ar.getClearColor())},this.setClearColor=function(){ar.setClearColor(...arguments)},this.getClearAlpha=function(){return ar.getClearAlpha()},this.setClearAlpha=function(){ar.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=w.has(t)}if(e){let e=pe.texture.type,t=T.has(e),n=ar.getClearColor(),r=ar.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,z,!1),t.removeEventListener(`webglcontextrestored`,pr,!1),t.removeEventListener(`webglcontextcreationerror`,mr,!1),ae!==null&&ae.dispose(),ar.dispose(),tr.dispose(),nr.dispose(),ln.dispose(),F.dispose(),un.dispose(),gn.dispose(),hn.dispose(),ur.dispose(),dr.dispose(),_n.dispose(),R.dispose(),R.removeEventListener(`sessionstart`,_r),R.removeEventListener(`sessionend`,ei),ni.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=en);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=en),ln.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ti.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=un.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=F.get(r),x=j.state.lights;if(pt===!0&&(mt===!0||e!==he)){let t=e===he&&r.id===me;rr.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==rr.numPlanes||b.numIntersection!==rr.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ci(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=li(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):li(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==me&&(me=r.id,E=!0),T||he!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,gt.setFromMatrixPosition(e.matrixWorld)),on.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,x.state.sunShadowMap,ln),x.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,x.state.directionalShadowMap,ln),x.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,x.state.spotShadowMap,ln),x.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,x.state.pointShadowMap,ln)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,ln))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,ln),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,ln),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,ln));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&or.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(i8===null&&(i8=new mf(r8,16,16,ee,g),i8.name=`DFG_LUT`,i8.minFilter=o,i8.magFilter=o,i8.wrapS=fd,i8.wrapT=fd,i8.generateMipmaps=!1,i8.needsUpdate=!0),i8)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&er.refreshFogUniforms(k,a),er.refreshMaterialUniforms(k,r,at,it,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}t3.upload(N,ui(b),k,ln)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(t3.upload(N,ui(b),k,ln),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dr.update(n,w),dr.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=hn.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;ur.setup(i,r,c,n,l);let _,v=sr;if(l!==null&&(_=pn.get(l),(v=cr).setIndex(_)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*nn()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*nn()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(an.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?pn.get(l).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),j=nr.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),se!==null&&se.updateLights(j.state.lightsArray),mt=this.localClippingEnabled,(pt=rr.init(this.clippingPlanes,mt))===!0&&rr.setGlobalState(this.clippingPlanes,t),se!==null&&ir.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];V(o,n,t,e),r.add(o)}else V(i,n,t,e),r.add(i)}}),j=ie.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}an.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gr=null;function _r(){ni.stop()}function ei(){ni.start()}let ni=new u1;function ri(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ft:dt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_t.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ht);let i=gn.update(e),a=e.material;a.visible&&A.push(e,i,a,n,_t.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ft:dt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_t.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_t.copy(e.boundingSphere.center)),_t.applyMatrix4(e.matrixWorld).applyMatrix4(ht)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,_t.z,s,t)}}else a.visible&&A.push(e,i,a,n,_t.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ri(i[e],t,n,r)}function ii(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),pt===!0&&rr.setGlobalState(M.clippingPlanes,n),r&&P.viewport(ge.copy(r)),i.length>0&&oi(i,t,n),a.length>0&&oi(a,t,n),o.length>0&&oi(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function ai(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=an.has(`EXT_color_buffer_half_float`)||an.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new mi(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,on.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ti.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(tt),(nt=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),tn&&ar.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),pt===!0&&rr.setGlobalState(M.clippingPlanes,r),oi(e,n,r),ln.updateMultisampleRenderTarget(a),ln.updateRenderTargetMipmap(a),an.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,si(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ln.updateMultisampleRenderTarget(a),ln.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(tt,nt),p!==void 0&&(r.viewport=p),M.toneMapping=f}function oi(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&si(o,t,n,s,l,c)}}function si(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function ci(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function li(e,t,n){t.isScene!==!0&&(t=en);let r=F.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=_n.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=_n.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=un.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return di(e,s),d}else s.uniforms=_n.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=_n.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rr.uniform),di(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ci(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ui(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=t3.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function di(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pi(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=on.textureFormatReadable(e.format),t.__typeReadable=on.textureTypeReadable(e.type)),t}ni.setAnimationLoop(function(e){gr&&gr(e)}),typeof self<`u`&&ni.setContext(self),this.setAnimationLoop=function(e){gr=e,R.setAnimationLoop(e),e===null?ni.stop():ni.start()},R.addEventListener(`sessionstart`,_r),R.addEventListener(`sessionend`,ei),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=R.enabled===!0&&R.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(R.cameraAutoUpdate===!0&&R.updateCamera(t),t=R.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),j=nr.get(e,ie.length),j.init(t),j.state.textureUnits=ln.getTextureUnits(),ie.push(j),ht.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ft.setFromArrayCamera(t):dt.setFromProjectionMatrix(ht,dn,t.reversedDepth),mt=this.localClippingEnabled,pt=rr.init(this.clippingPlanes,mt),A=tr.get(e,re.length),A.init(),re.push(A),this.info.render.frame++,R.enabled===!0&&R.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&ri(e,t,-1/0,M.sortObjects)}ri(e,t,0,M.sortObjects),A.finish(),se!==null&&se.updateLights(j.state.lightsArray),M.sortObjects===!0&&A.sort(ot,st),(tn=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1)&&ar.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),pt===!0&&rr.beginShadows();let i=j.state.shadowsArray;if(ir.render(i,e,t),pt===!0&&rr.endShadows(),(r&&ae.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ai(n,r,e,i[t]);tn&&ar.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ii(A,e,n,n.viewport)}}else r.length>0&&ai(n,r,e,t),tn&&ar.render(e),ii(A,e,t)}pe!==null&&fe===0&&(ln.updateMultisampleRenderTarget(pe),ln.updateRenderTargetMipmap(pe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),ur.resetDefaultState(),me=-1,he=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],ln.setTextureUnits(j.state.textureUnits),pt===!0&&rr.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),A=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),et=e.scissorTest,P.viewport(ge),P.scissor(_e),P.setScissorTest(et),me=-1;return}if(o.__webglFramebuffer===void 0)ln.setupRenderTarget(e);else if(o.__hasExternalTextures)ln.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ln.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ln.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),et=e.scissorTest}else ge.copy(ct).multiplyScalar(at).round(),_e.copy(lt).multiplyScalar(at).round(),et=ut;if(n!==0&&(r=ce),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ge),P.scissor(_e),P.setScissorTest(et),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=pi(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,lr.convert(c),lr.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=pi(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,lr.convert(u),lr.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ln.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=lr.convert(t.format),_=lr.convert(t.type),v;t.isData3DTexture?(ln.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ln.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(ln.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,le),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&ln.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ln.setTextureCube(e,0):e.isData3DTexture?ln.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ln.setTexture2DArray(e,0):ln.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,P.reset(),ur.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ti._getDrawingBufferColorSpace(e),t.unpackColorSpace=ti._getUnpackColorSpace()}},X={LANE_WIDTH:2.62,LANES:[-2.62,0,2.62],ROAD_WIDTH:8.1,SIDEWALK_WIDTH:3.1,BUILDING_X_LEFT:-7.1,BUILDING_X_RIGHT:7.4,CHUNK_LENGTH:34,VISIBLE_AHEAD:175,DESPAWN_BEHIND:22,BASE_SPEED:19.5,MAX_SPEED:41,SPEED_RAMP:.015,BOOST_MULT:1.42,SLOW_MULT:.72,GRAVITY:54,JUMP_VEL:14.8,SLAM_VEL:-48,LANE_SNAP_SPEED:19,SLIDE_DURATION:.64,ROLL_DURATION:.62,TRUCK_HEIGHT:2.85,CART_HEIGHT:1.25,BANNER_BOTTOM:1.5,MAX_HEARTS:3,ULT_DURATION:15,DOUBLE_DURATION:20},o8=[{name:`SHARMA JALEBI & SWEETS`,hindi:`जलेबी एवं मिठाई`,facade:0,trim:`#7a2515`,awningA:`#d93829`,awningB:`#fff3d6`,signBg:`#1c6c63`,signFg:`#ffe49e`},{name:`KHARI BAOLI MASALE`,hindi:`खारी बावली मसाले`,facade:1,trim:`#632114`,awningA:`#f2a922`,awningB:`#fff3d6`,signBg:`#7a1f16`,signFg:`#ffd966`},{name:`DARIBA JEWELLERS`,hindi:`दरीबा ज्वैलर्स`,facade:2,trim:`#6a4412`,awningA:`#9e1c28`,awningB:`#ffe9b8`,signBg:`#2b1b12`,signFg:`#ffd56b`},{name:`CHANDNI SAREE GHAR`,hindi:`साड़ी घर`,facade:3,trim:`#5e1a3d`,awningA:`#d4316a`,awningB:`#fff1cc`,signBg:`#4c1238`,signFg:`#ffdf78`},{name:`GAFFAR MOBILE WORLD`,hindi:`मोबाइल वर्ल्ड`,facade:4,trim:`#1c3e5e`,awningA:`#1d6fa5`,awningB:`#f2f7fc`,signBg:`#102c4a`,signFg:`#7ce2ff`},{name:`PARATHE WALI GALI`,hindi:`पराठे वाली गली`,facade:0,trim:`#733814`,awningA:`#c94324`,awningB:`#fff2d1`,signBg:`#7a2414`,signFg:`#ffe082`},{name:`BABLU CHAI TAPRI`,hindi:`बबलू चाय टपरी`,facade:5,trim:`#4f2c18`,awningA:`#1f8a5b`,awningB:`#fff4d9`,signBg:`#15543a`,signFg:`#ffe38e`},{name:`SUHAG CHURI BAZAAR`,hindi:`चूड़ी बाज़ार`,facade:2,trim:`#155459`,awningA:`#e85d88`,awningB:`#fff3d6`,signBg:`#145257`,signFg:`#ffe285`},{name:`NAI SARAK BOOKS`,hindi:`नई सड़क बुक्स`,facade:5,trim:`#29471e`,awningA:`#3d7a36`,awningB:`#f9f2d8`,signBg:`#1f3d18`,signFg:`#ffeb99`},{name:`CHAWRI SHAADI CARDS`,hindi:`शादी कार्ड्स`,facade:3,trim:`#751c33`,awningA:`#b8254d`,awningB:`#fff1d0`,signBg:`#6e162e`,signFg:`#ffd980`},{name:`SHAHI ITTAR WALA`,hindi:`शाही इत्र वाला`,facade:4,trim:`#38205e`,awningA:`#683aa8`,awningB:`#fff0d6`,signBg:`#2e1654`,signFg:`#ffda75`},{name:`DELHI MEWA MANDI`,hindi:`मेवा मंडी`,facade:1,trim:`#594616`,awningA:`#d45a1e`,awningB:`#fff4d6`,signBg:`#573a10`,signFg:`#ffe28a`}],s8={chandni_chowk:o8,old_delhi:[{name:`AL-JAWAHAR BIRYANI`,hindi:`अल-जवाहर बिरयानी`,facade:0,trim:`#0d4a2b`,awningA:`#15803d`,awningB:`#fef3c7`,signBg:`#0b4226`,signFg:`#ffd84d`},{name:`KARIM MUGHLAI DARBAR`,hindi:`करीम मुग़लई दरबार`,facade:1,trim:`#6b141a`,awningA:`#991b1b`,awningB:`#fde68a`,signBg:`#5c1015`,signFg:`#ffe082`},{name:`JAMA MASJID BAZAAR`,hindi:`जामा मस्जिद बाज़ार`,facade:2,trim:`#0f5132`,awningA:`#047857`,awningB:`#ffffff`,signBg:`#0c3b2e`,signFg:`#ffd966`},{name:`SHAHI KEBAB HOUSE`,hindi:`शाही कबाब हाउस`,facade:1,trim:`#78350f`,awningA:`#b45309`,awningB:`#fef3c7`,signBg:`#5e2310`,signFg:`#ffdf78`},{name:`MATIA MAHAL NIHARI`,hindi:`मटिया महल निहारी`,facade:0,trim:`#14532d`,awningA:`#166534`,awningB:`#fef08a`,signBg:`#0e3d23`,signFg:`#ffe49e`},{name:`DELHI-6 SHAHI TUKDA`,hindi:`दिल्ली-6 शाही टुकड़ा`,facade:3,trim:`#6e162e`,awningA:`#be123c`,awningB:`#fff3d6`,signBg:`#4c1238`,signFg:`#ffd980`},{name:`ZAIKA HALEEM & KORMA`,hindi:`ज़ायका हलीम कोरमा`,facade:0,trim:`#134e4a`,awningA:`#0f766e`,awningB:`#fef3c7`,signBg:`#11423f`,signFg:`#ffe066`},{name:`NOORANI ITTAR MAHAL`,hindi:`नूरानी इत्र महल`,facade:2,trim:`#1e3a5f`,awningA:`#1d4ed8`,awningB:`#fef9c3`,signBg:`#172554`,signFg:`#ffd84d`}],nehru_place:[{name:`NEHRU PLACE TECH HUB`,hindi:`नेहरू प्लेस टेक हब`,facade:0,trim:`#0f172a`,awningA:`#0284c7`,awningB:`#1e293b`,signBg:`#0b1528`,signFg:`#38bdf8`},{name:`COST-TO-COST PCs`,hindi:`कंप्यूटर मार्केट`,facade:1,trim:`#1e1b4b`,awningA:`#4f46e5`,awningB:`#0f172a`,signBg:`#111827`,signFg:`#7dd3fc`},{name:`DELHI RTX & GPU ZONE`,hindi:`गेमिंग पीसी ज़ोन`,facade:0,trim:`#18181b`,awningA:`#7c3aed`,awningB:`#09090b`,signBg:`#1e1b4b`,signFg:`#c084fc`},{name:`LAPTOP & MAC PLAZA`,hindi:`लैपटॉप प्लाज़ा`,facade:1,trim:`#0c4a6e`,awningA:`#0ea5e9`,awningB:`#1e293b`,signBg:`#082f49`,signFg:`#bae6fd`},{name:`MOBILE REPAIR EXPRESS`,hindi:`मोबाइल रिपेयर हब`,facade:2,trim:`#1f2937`,awningA:`#ea580c`,awningB:`#111827`,signBg:`#18181b`,signFg:`#fbbf24`},{name:`CAMERA & DRONE MART`,hindi:`कैमरा एवं ड्रोन`,facade:3,trim:`#312e81`,awningA:`#db2777`,awningB:`#0f172a`,signBg:`#1f1038`,signFg:`#f472b6`},{name:`SSD & RAM WHOLESALE`,hindi:`इलेक्ट्रॉनिक्स मार्ट`,facade:2,trim:`#064e3b`,awningA:`#10b981`,awningB:`#0f172a`,signBg:`#062c22`,signFg:`#6ee7b7`},{name:`RGB GAMING WORLD`,hindi:`आरजीबी गेमिंग`,facade:3,trim:`#172554`,awningA:`#2563eb`,awningB:`#09090b`,signBg:`#0c1636`,signFg:`#60a5fa`}]},c8=[{id:`chaat`,label:`RAJU CHAAT`,deck:`#f2c438`,rim:`#c93326`,skirt:`#2889c4`,propType:`chaat`},{id:`golgappa`,label:`GOLGAPPE`,deck:`#3baea0`,rim:`#c93326`,skirt:`#e85a30`,propType:`golgappa`},{id:`fruit`,label:`TAAZA PHAL`,deck:`#68b848`,rim:`#a83422`,skirt:`#f2a922`,propType:`fruit`},{id:`jalebi`,label:`GARAM JALEBI`,deck:`#f08b2e`,rim:`#8f1f14`,skirt:`#2889c4`,propType:`jalebi`},{id:`chai`,label:`MASALA CHAI`,deck:`#c96242`,rim:`#5e2314`,skirt:`#2e9a6a`,propType:`chai`},{id:`bangles`,label:`CHURI THELA`,deck:`#d9669a`,rim:`#6e1940`,skirt:`#f2c438`,propType:`bangles`}],l8={vendors:[{id:`vendor_0`,text:`Garam jalebi! Diet toh kal se karni hai na?`},{id:`vendor_1`,text:`Sirf dekho, khareedna toh online hi hai na!`},{id:`vendor_2`,text:`Chai pi lo! Olympic gold toh nahi milna!`},{id:`vendor_3`,text:`Aao ji, aapke liye special mehenga rate!`},{id:`vendor_4`,text:`Golgappe khao, sukhi papdi free mat maangna!`},{id:`vendor_5`,text:`Waah! Chandni Chowk ko Formula 1 bana diya!`},{id:`vendor_6`,text:`Side hatt! Road kya tere chacha ne banwayi?!`},{id:`vendor_7`,text:`Aur tez bhaago, Rajiv Chowk metro nikal rahi?!`}],vendorsRain:[{id:`rain_0`,text:`Do boond baarish aur Dilli Venice ban gayi!`},{id:`rain_1`,text:`Chhatri lo, warna bheeg ke aesthetic reel banao!`},{id:`rain_2`,text:`Traffic jam free hai, pakode bhi le lo!`}],victim:[{id:`victim_0`,text:`Oye charger toh chhod diya, power bank bhi le jaata!`},{id:`victim_1`,text:`Bhai mera Instagram draft mat delete kar dena!`},{id:`vendor_5`,text:`Kya speed hai yaar, Olympic mein bhejo isko!`},{id:`victim_1`,text:`Abey EMI abhi chaalu bhi nahi hui thi!`},{id:`victim_0`,text:`Arre phone le ja, bas mere memes WhatsApp kar de!`},{id:`victim_4`,text:`Screen guard toota hai bhai, sambhal ke use karna!`},{id:`vendor_2`,text:`Waah! Attendance se tez toh tu bhaag raha hai!`},{id:`victim_0`,text:`Bro mere crush ka reply aane wala tha yaar!`},{id:`rival_2`,text:`Gaffar Market mein kam se kam do hazaar mein bechna!`},{id:`victim_2`,text:`Bhai password ek do teen chaar hai, maze kar!`},{id:`victim_2`,text:`Excuse me! Mera selfie filter kharab kar diya!`},{id:`victim_3`,text:`Oh my God! Mere momos ka photo reh gaya!`},{id:`victim_2`,text:`Bhaiya thoda aesthetic tareeke se toh chori karte!`},{id:`victim_3`,text:`Hello! Mera iced matcha gir gaya tere chakkar mein!`},{id:`victim_2`,text:`Wait, mera cover mehenga tha, phone rakh le cover de de!`},{id:`vendor_7`,text:`Literally itni speed? Red Bull pi ke aaya hai kya?!`},{id:`victim_3`,text:`Arre ruk! Meri reel upload ho rahi thi!`},{id:`victim_2`,text:`Zero civic sense bhai, bilkul zero!`},{id:`victim_3`,text:`Ab main apni story pe kya daalungi?!`},{id:`victim_3`,text:`Congrats! Sirf do percent battery bachi hai usmein!`},{id:`uncle_0`,text:`Beta itni mehnat padhai mein karta toh collector ban jaata!`},{id:`uncle_1`,text:`Oye nalayak! Mere pension ka SMS aane wala tha!`},{id:`uncle_2`,text:`Aaj kal ke bachche, subah uth ke sirf bhaagna jaante hain!`},{id:`uncle_3`,text:`Arre ruk! Mera WhatsApp good morning group chhoot gaya!`},{id:`uncle_3`,text:`Sharma ji ka beta kabhi aise road pe nahi daudta!`},{id:`uncle_2`,text:`Hadd ho gayi! Budhape mein bhi shanti nahi!`},{id:`uncle_1`,text:`Abey chashma gira diya mera! Kaun bharpaai karega?!`},{id:`uncle_1`,text:`Police thane mein teri chai pakki karwata hoon!`},{id:`vendor_6`,text:`Arre dekh ke chal, ye teri gali ka park nahi hai!`},{id:`uncle_0`,text:`Kya zamaana aa gaya, din dahaade marathon chal rahi hai!`},{id:`vendor_7`,text:`Haaye! Mera saree ka bargaining chal raha tha!`},{id:`victim_2`,text:`Oye launde! Teri mummy ko sab bataungi main!`},{id:`victim_3`,text:`Arey mera purana Nokia le gaya, ab khud pachtayega!`},{id:`vendor_7`,text:`Meri kitty party ki photos wapas kar nalayak!`},{id:`victim_2`,text:`Chappal utaarun kya?! Ruk yahin!`},{id:`victim_3`,text:`Bhaiya mere pati ka phone aane wala tha, tu hi daant sun lena!`},{id:`vendor_7`,text:`Itna tez toh main sale dekh ke bhi nahi bhaagti!`},{id:`vendor_4`,text:`Haaye rabba, meri golgappe ki plate gira di!`},{id:`victim_2`,text:`Sharam naam ki cheez bachi hai ya wo bhi bech di?!`},{id:`victim_3`,text:`Le ja bhai, waise bhi storage full dikha raha tha!`},{id:`rival_0`,text:`Oye cardio king! Protein shake pi ke aaya hai kya?!`},{id:`rival_1`,text:`Bhai leg day skip nahi kiya tune, respect!`},{id:`victim_5`,text:`Arre ruk ja cheete, mera workout playlist chal raha tha!`},{id:`victim_5`,text:`Tu jaanta nahi mere gym mein sab bodybuilder hain!`},{id:`rival_1`,text:`Bro form achha hai par phone wapas de de!`},{id:`victim_5`,text:`Abey dhakka kisko maara?! Dilli se hoon bhai!`},{id:`rival_0`,text:`Waah! Ek second mein gayab, bilkul Jaadu!`},{id:`victim_0`,text:`Bhai mere steps count kharab kar diye tune!`},{id:`rival_2`,text:`Aaj toh full beast mode on kar rakha hai tune!`},{id:`victim_1`,text:`Le ja bhai, ab naya phone lene ka bahana mil gaya!`},{id:`victim_4`,text:`Shukar hai! Ab office ki Zoom meeting miss ho jayegi!`},{id:`victim_4`,text:`Le ja bhai, mera manager subah se call kar raha tha!`},{id:`victim_4`,text:`Thank you yaar! Ab Slack messages nahi dekhne padenge!`},{id:`victim_1`,text:`Monday ki tension bhi phone ke saath le jaata!`},{id:`victim_4`,text:`Mera appraisal se tez toh tu bhaag gaya!`},{id:`victim_4`,text:`Client ka call aaye toh bol dena server down hai!`},{id:`victim_1`,text:`Bhai mera laptop bag bhi le le, chhutti mil jayegi!`},{id:`victim_0`,text:`Salary aayi nahi aur phone chala gaya, waah life!`},{id:`victim_4`,text:`HR ko bol dunga Chandni Chowk mein network uda gaya!`},{id:`vendor_5`,text:`Itna fast delivery toh quick commerce wale bhi nahi karte!`},{id:`vendor_7`,text:`Arre beta thoda parathe kha ke bhaag, dubla ho gaya hai!`},{id:`victim_3`,text:`Haaye mere lal, bhajan sun rahi thi main!`},{id:`vendor_7`,text:`Itni jaldi kya hai beta, shaadi mein late ho raha hai kya?!`},{id:`victim_2`,text:`Mera chhota phone le gaya, ab TV serial kaise dekhungi!`},{id:`vendor_7`,text:`Shabaash beta, bas aankhen khol ke daudna!`},{id:`victim_3`,text:`Bhagwan tujhe sadbuddhi de, par mera phone wapas de!`},{id:`rain_0`,text:`Arre gir mat jaana, Dilli ki sadak badi kharab hai!`},{id:`vendor_7`,text:`Hamare zamaane mein chor bhi namaste karke jaate the!`},{id:`victim_3`,text:`Le ja beta, mera pota naya dila dega!`},{id:`vendor_5`,text:`Kya hawa ki tarah nikla, bilkul toofan mail!`},{id:`vendor_0`,text:`Arre meri jalebi ki kadhai bacha li, shukar hai!`},{id:`vendor_1`,text:`Oye customer mat bhaga! Dukaandari ka time hai!`},{id:`vendor_3`,text:`Mera QR code scanner wala phone le gaya bhai!`},{id:`vendor_3`,text:`Ab UPI payment kaise sununga?! Bolo!`},{id:`vendor_2`,text:`Chai thandi ho gayi tere chakkar mein hero!`},{id:`vendor_5`,text:`Bazaar ko racing track samajh rakha hai kya?!`},{id:`vendor_4`,text:`Ek plate chaat kha ke ja, phir bhaagna!`},{id:`vendor_0`,text:`Oye! Mere samose pe pair rakh diya hota abhi!`},{id:`vendor_1`,text:`Bade aaye Dilli ke Flash! Udhaar chuka ke ja!`},{id:`vendor_5`,text:`Aaj toh poori Chandni Chowk mein teri hi charcha hai!`},{id:`victim_0`,text:`Yo guys! Live vlog mein mera phone chori ho gaya!`},{id:`rival_0`,text:`Bhai camera angle toh sahi rakh, viral ho jayega!`},{id:`rival_1`,text:`Content mil gaya bro! Million views pakke!`},{id:`vendor_5`,text:`Ye toh full GTA Chandni Chowk chal raha hai!`},{id:`victim_0`,text:`Wait bro collab kar lete, bhaagne ki kya zaroorat thi?!`},{id:`rival_2`,text:`Main character energy hai bhai ki, maan na padega!`},{id:`victim_1`,text:`Arre mera ring light bach gaya, bas wahi kaafi hai!`},{id:`rival_0`,text:`No cap bhai, kya smooth dodge maara hai!`},{id:`victim_0`,text:`Subscribe bol ke jaata kam se kam!`},{id:`rain_1`,text:`POV: Dilli mein phone bachana impossible hai!`},{id:`vendor_6`,text:`Oye! Wrong side mein kyun bhaag raha hai?!`},{id:`vendor_6`,text:`Meter se chal bhai, over-speeding ka challan katega!`},{id:`victim_5`,text:`Main RWA secretary hoon, CCTV mein sab record hai!`},{id:`vendor_6`,text:`Horn nahi suna kya?! Andha daud raha hai!`},{id:`uncle_1`,text:`Sawari chhod ke tujhe pakadna padega lagta hai!`},{id:`vendor_5`,text:`Itni traffic mein bhi nikal gaya, kamaal ka banda hai!`},{id:`uncle_1`,text:`Agli red light pe pakka pakda jayega tu!`},{id:`victim_1`,text:`Arre mera GPS band ho gaya, ab Gurgaon kaise jaunga?!`},{id:`rain_2`,text:`Dilli ki sadak pe aisa stunt sirf yahan dikhta hai!`},{id:`uncle_3`,text:`Shabaash sher! Par mera phone courier kar dena!`}],rival:[{id:`rival_0`,text:`Aaj Ambani ban ke hi maanega! Le 2X bonus!`},{id:`rival_1`,text:`Bada kama raha hai, tax bharna mat bhoolna!`},{id:`rival_2`,text:`Gaffar Market mein discount mat dena, 2X on!`}],pothole:[`Waah Dilli ki sadak! Chand pe jaane ki zaroorat nahi!`,`VIP gaddha! Dilli tourism ka part hai!`,`Free swimming pool! Baarish ka chhinta!`],uncle:[{id:`uncle_0`,text:`Itna dimaag padhai mein lagata toh IAS ban jaata!`},{id:`uncle_1`,text:`Ruk hero! Thane ka VIP tour karwata hoon!`},{id:`uncle_2`,text:`Kya bhaag raha hai! Mere ghutne bhi tez hain!`},{id:`uncle_3`,text:`Shabaash! Sharma ji ke bete ko kya bolega?!`}],hero:{start:[{id:`hero_start_0`,text:`CHALO BHAI, AAJ KA CARDIO FREE MEIN!`},{id:`hero_start_1`,text:`UNCLE PHIR PEECHE, INKO KOI KAAM NAHI!`}],roll:[{id:`hero_roll_0`,text:`KYA STUNT! BOLLYWOOD WALE CALL KARENGE!`}],lassi:[{id:`hero_lassi_0`,text:`PEHALWAN KI LASSI! ROCKET BHI SHARMA JAAYE!`}],pothole:[{id:`hero_pothole_0`,text:`WAAH DILLI KI SADAK! CHAND PE KYUN JAANA!`}],hit:[{id:`hero_hit_0`,text:`BAHUT BADHIYA! YAHI BACHA THA!`},{id:`hero_hit_1`,text:`KYA AANKHEN BAND KARKE KHEL RAHA HAI?!`}],gameOver:[{id:`hero_gameover_0`,text:`Waah kya khela! Ab thane mein chai pite hain!`},{id:`hero_gameover_1`,text:`Uncle se haar gaya! Thodi toh sharam kar le!`}]},stumble:[`Arre aaram se! Uncle piche se lecture ready rakhe hain!`,`Bach gaya — warna Sharma ji ke bete se compare hota!`],banner:[`50% OFF!`,`MEGA SALE`,`DHAMAKA OFFER`,`SHAHI BAZAAR`,`FESTIVE SALE`],kerrySwapToHorseTop:[`UNO REVERSE! AB PLASTIC GHODA KERRY PE BAITHA HAI!`,`EMOTIONAL DAMAGE! TOY HORSE 1 — KERRY 0!`,`CHANDNI CHOWK AIRLINES: PILOT HAI KHILONA GHODA!`,`PAISA BARBAAD! GHODA VIP BAN GAYA, KERRY TAXI!`,`TOH KAISE HAIN AAP LOG?! GHODE NE HI ROAST KAR DIYA!`,`KYA DIN AA GAYE BHAI! GHODA SAWARI KAR RAHA HAI!`],kerrySwapToHeroTop:[`WAPAS TOP PE! UDTA PLASTIC GHODA FULL SPEED!`,`ROAST EXPRESS AIRBORNE! DILLI KA ASLI MEME KING!`,`CHAL MERE GHODE TIK-TIK-TIK — 500 KM/H SKY MODE!`,`UNCLE NEECHE DEKHTE REH GAYE! HUM AASMAAN MEIN!`],kerryRoasts:[`TOH KAISE HAIN AAP LOG?! AAJ DILLI ROAST HOGI!`,`YE KYA TRAFFIC HAI BHAI?! BILKUL CRINGE!`,`PAISA BARBAAD BEHEN-BHAIYO! ZERO BRAKE!`,`ABEY OYE UNCLE! DISLIKE BUTTON DABA DOONGA!`,`CONTENT HI CONTENT! 10 MILLION VIEWS PAKKE!`,`AANKHON MEIN HARPIC DAALNA PADEGA ITNI BHEED DEKH KE!`],kerryWeirdHorse:[`BHAI YE PLASTIC GHODA MERA UBER DRIVER BAN GAYA!!`,`GHODE NE MERI PEETH PE DISCO CHALU KAR DIYA!!`,`KYA KALYUG HAI! KHILONA GHODA HANDSTAND MAAR RAHA HAI!`,`MUMMY BACHAO! YE GHODA MERA CHALLAN KAAT RAHA HAI!`,`YE GHODA NEECHE NAHI UTAR RAHA — RENT MAANG RAHA HAI!`,`ABEY GHODE CHASHMA UTAAR! MERE KANDHE TOOT GAYE!`,`TOH KAISE HAIN AAP LOG?! AAJ MAIN GHODE KI TAXI HOON!`,`YE HORSE TOH FULL MOONWALK KAR RAHA HAI MERI PEETH PE!`,`DUNIYA CHAND PE JAA RAHI HAI, MAIN GHODE KE NEECHE!`,`BRO YE GHODA BINA PETROL KE 400 KM/H CHAL RAHA HAI!`],charStartIntros:{ustad_sur:[`MIC CHECK 1-2-3! AAJ CHANDNI CHOWK MEIN LIVE CONCERT HOGAAA!`,`SAD SONGS CHHODO — AAJ FULL ROCKSTAR CARDIO SHURU!`,`GUITAR PEETH PE, STAGE SADAK PE — PUBLIC SHOR MACHAAO!`,`AUTOGRAPH BAAD MEIN, PEHLE MANGO-PHONES LOOT LO!`,`TUM HI HO... MERA NEXT HIGH SCORE! CHAL OYE SHOWTIME!`],mantri_ji:[`MITROOON! AAJ KA VIKAS EXPRESS PLATFORM NO. 1 SE RAWAANA!`,`CHAAI GARAM! Z+ SECURITY ON — TRAFFIC AUTOMATIC CLEAR!`,`AAJ MANN KI BAAT NAHI, SEEDHA RUN KI BAAT HOGI!`,`56-INCH SPRINT SHURU! DILLI KI SADAK PE FULL PROTOCOL!`,`NAMASKAR DILLI! AAJ DIGITAL MANGO-PHONE ABHIYAAN CHALU!`],kerry_minati:[`TOH KAISE HAIN AAP LOG?! AAJ POORI DILLI ROAST HOGI!`,`MIC ON, FILTER OFF — CHALO VIRAL CONTENT BANATE HAIN!`,`PLASTIC GHODA READY HAI — 75 PHONES PE UDAAN BHARENGE!`,`CRINGE TRAFFIC ALERT! ABEY HATTO, ROAST KING AA GAYA!`,`10 MILLION VIEWS PAKKE! ZERO BRAKE, FULL CHAOS!`],chor:[`CHOR ON DUTY! AAJ KA CARDIO FREE MEIN!`,`GAFFAR MARKET KA VIP SUPPLIER AA GAYA!`],kachra:[`KACHRA EXPRESS! THELE TODTE HUE AAGE BADHENGE!`,`KABAAD SE KARODPATI — CHAI SHIELD READY!`],tapori:[`APUN AA GAYA BANTAI! DOUBLE JUMP FULL SWAG!`,`BHAAGNA MERI HOBBY HAI — UNCLE PEECHE REH GAYE!`],chotu:[`CHOTU ON TURBO! CUTTING CHAI PI KE FULL SPEED!`,`CHHOTA PACKET, BADA DHAMAKA — MAGNET ON!`],babuji:[`BABU JI RUNNING! LUNCH BREAK KE BAAD MILNA!`,`SARKARI SPEED NAHI — AAJ EXPRESS FILE CLEARANCE!`]},gameOver:[`Waah kya khela! Thane mein chai pite hain!`,`Uncle se haar gaya! Sharam kar le!`,`Itna padh leta toh IAS ban jaata!`,`Aaj ka cardio yahin khatam!`]},Z=null,u8=null,d8=null,f8=null,p8=null,m8=null,h8=null,g8=null,_8=!1,ex=0,tx=22,nx=!1,rx=!1,ix=!1,ax=.35,ox=[],sx=[],cx=null,lx=null,ux=null,dx=null,fx=null,px=`human_all38_kerry_raw`,mx=`hero_start_0.hero_start_1.hero_roll_0.hero_lassi_0.hero_pothole_0.hero_hit_0.hero_hit_1.hero_gameover_0.hero_gameover_1.ult_pamijeet.ult_godiji.ult_kerry.ult_kerry_fly.ult_kerry_land.victim_0.victim_1.victim_2.victim_3.victim_4.victim_5.uncle_0.uncle_1.uncle_2.uncle_3.rival_0.rival_1.rival_2.vendor_0.vendor_1.vendor_2.vendor_3.vendor_4.vendor_5.vendor_6.vendor_7.rain_0.rain_1.rain_2`.split(`.`),hx=new Map,gx=new Map,_x=new Map,e5=new Map,t5=new Map,n5=60,r5={npc:[`victim_0`,`victim_1`,`victim_2`,`victim_3`,`victim_4`,`victim_5`,`vendor_0`,`vendor_1`,`vendor_2`,`vendor_3`,`vendor_4`,`vendor_5`,`vendor_6`,`vendor_7`,`uncle_0`,`uncle_1`,`uncle_2`,`uncle_3`,`rival_0`,`rival_1`,`rival_2`,`rain_0`,`rain_1`,`rain_2`],vendor:[`vendor_0`,`vendor_1`,`vendor_2`,`vendor_3`,`vendor_4`,`vendor_5`,`vendor_6`,`vendor_7`,`rain_0`,`rain_1`,`rain_2`],uncle:[`uncle_0`,`uncle_1`,`uncle_2`,`uncle_3`],rival:[`rival_0`,`rival_1`,`rival_2`],hero:[`hero_start_0`,`hero_start_1`,`hero_roll_0`,`hero_lassi_0`,`hero_pothole_0`,`hero_hit_0`,`hero_hit_1`],all:`victim_0.victim_1.victim_2.victim_3.victim_4.victim_5.vendor_0.vendor_1.vendor_2.vendor_3.vendor_4.vendor_5.vendor_6.vendor_7.uncle_0.uncle_1.uncle_2.uncle_3.rival_0.rival_1.rival_2.rain_0.rain_1.rain_2.hero_start_0.hero_start_1.hero_roll_0.hero_lassi_0.hero_pothole_0.hero_hit_0.hero_hit_1`.split(`.`)},i5=()=>performance.now()/1e3;function a5(e,t){if(!e)return!1;if(t<=0)return!0;let n=e5.get(e);return n===void 0||i5()-n>=t}var o5=`ccd3d_voice_seq_v1`,s5=(()=>{try{return JSON.parse(localStorage.getItem(o5)||`{}`)||{}}catch{return{}}})();function c5(){try{localStorage.setItem(o5,JSON.stringify(s5))}catch{}}function l5(e,t){return function(e,t){let n=r5[e];if(!n||!n.length)return null;let r=n.length,i=((s5[e]||0)%r+r)%r;for(let a=0;a<r;a++){let o=(i+a)%r,s=n[o];if(a5(s,t))return s5[e]=(o+1)%r,c5(),s}return null}(e,t)}var u5=!1,d5=null,f5=null,p5=0,m5=0,h5=.34,g5=.13,_5=(e,t,n)=>Math.min(n,Math.max(t,e)),e7=(e,t)=>e+Math.random()*(t-e),t7=.65,n7=()=>_5(ex*t7,-1,1);function r7(){if(Z)return!0;let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;Z=new e,u8=Z.createGain(),u8.gain.value=+!_8,d8=Z.createDynamicsCompressor(),d8.threshold.value=-14,d8.knee.value=18,d8.ratio.value=4,d8.attack.value=.003,d8.release.value=.18,u8.connect(d8),d8.connect(Z.destination),f8=Z.createGain(),f8.gain.value=1,f8.connect(u8),p8=Z.createGain(),p8.gain.value=.54,p8.connect(u8),m8=Z.createGain(),m8.gain.value=h5,m8.connect(u8),h8=Z.createGain(),h8.gain.value=1.32,h8.connect(u8);let t=Z.sampleRate*2;g8=Z.createBuffer(1,t,Z.sampleRate);let n=g8.getChannelData(0);for(let e=0;e<t;e++)n[e]=Math.random()*2-1;return!0}function i7(e){if(!e||hx.has(e))return Promise.resolve(hx.get(e)||null);if(gx.has(e))return gx.get(e);let t=fetch(`./assets/voices/${e}.mp3?v=${px}`).then(e=>e.ok?e.arrayBuffer():null).then(e=>!e||!Z?null:Z.decodeAudioData(e.slice(0))).then(t=>(t&&hx.set(e,t),t)).catch(()=>null).finally(()=>{gx.delete(e)});return gx.set(e,t),t}function a7(){if(u5||!Z)return;u5=!0;let e=mx.slice(),t=async()=>{for(;e.length;)await i7(e.shift())};for(let e=0;e<4;e++)t()}function o7(){Z&&m8&&!f5&&m8.gain.setTargetAtTime(h5,Z.currentTime,.14)}function s7(){if(p5++,!f5)return;let e=f5;f5=null;try{Z&&e.gain&&(e.gain.gain.cancelScheduledValues(Z.currentTime),e.gain.gain.setTargetAtTime(1e-4,Z.currentTime,.03)),e.src.stop(Z?Z.currentTime+.09:0)}catch{}o7()}function c7(){if(!d5)return;let e=d5;d5=null;try{Z&&e.gain&&(e.gain.gain.cancelScheduledValues(Z.currentTime),e.gain.gain.setTargetAtTime(1e-4,Z.currentTime,.03)),e.src.stop(Z?Z.currentTime+.09:0)}catch{}o7()}function l7(e,t,n){if(!f7()||!t)return!1;let r=Z.currentTime,i=n.priority===void 0?1:n.priority;if(f5&&i<3)return!1;let a=n.category||(i===0?`vendor`:`voice`),o=n.cooldown===void 0?i===0?1:.35:n.cooldown;if(!a5(e,n.bypassClipCooldown?0:n.clipCooldown===void 0?n5:n.clipCooldown)||r-(_x.get(a)||-99)<o)return!1;if(d5&&r<d5.endAt){if(i<=d5.priority)return!1;c7()}else if(i===0&&r-m5<.7)return!1;let s=Z.createBufferSource();s.buffer=t,s.playbackRate.value=n.rate||e7(.98,1.04);let c=Z.createGain(),l=n.vol===void 0?1:n.vol;c.gain.setValueAtTime(l,r);let u=t.duration/s.playbackRate.value;s.connect(c),c.connect(p7({pan:n.pan},h8,r,u)),m8&&(m8.gain.cancelScheduledValues(r),m8.gain.setTargetAtTime(i===0?.24:g5,r,.05));let d={src:s,gain:c,priority:i,endAt:r+u};return d5=d,_x.set(a,r),e&&e5.set(e,i5()),s.onended=()=>{d5===d&&(d5=null,m5=Z?Z.currentTime:0,o7())},s.start(r),!0}function u7(e,t={}){if(!f7()||!e)return!1;let n=t.bypassClipCooldown?0:t.clipCooldown===void 0?n5:t.clipCooldown,r=e;if(!a5(r,n)){if(t.fallbackPool){if(!(r=l5(t.fallbackPool,n)))return!1}else return!1}let i=hx.get(r);return i?l7(r,i,t):(i7(r).then(e=>{e&&f7()&&(t.priority||0)>=2&&l7(r,e,t)}),!1)}function d7(e,t,n={}){let r=n.clipCooldown===void 0?n5:n.clipCooldown,i=null;if(n.strictShuffle)i=l5(e,r);else if(t&&a5(t,r)){i=t;let n=t5.get(e);if(n){let e=n.indexOf(t);e>=0&&n.splice(e,1)}}else i=l5(e,r);return i?u7(i,{...n,clipCooldown:r,fallbackPool:null}):!1}function f7(){return!Z&&!r7()?!1:(Z.state===`suspended`&&Z.resume().catch(()=>{}),!_8)}function p7(e,t,n,r){if(!Z.createStereoPanner)return t;let i=Z.createStereoPanner(),a=e.pan===void 0?n7():e.pan;return e.panFrom!==void 0&&e.panTo!==void 0?(i.pan.setValueAtTime(_5(e.panFrom,-1,1),n),i.pan.linearRampToValueAtTime(_5(e.panTo,-1,1),n+r)):i.pan.value=_5(a,-1,1),i.connect(t),i}function m7(e,t,n,r,i){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+i)}function Q(e){let t=Z.currentTime+(e.at||0),n=e.dur||.2,r=Z.createOscillator(),i=Z.createGain();r.type=e.type||`sine`,r.frequency.setValueAtTime(e.f,t),e.to&&r.frequency.exponentialRampToValueAtTime(Math.max(1,e.to),t+n),m7(i,t,e.atk||.005,e.vol===void 0?.22:e.vol,n);let a=r;if(e.filter){let t=Z.createBiquadFilter();t.type=e.filter,t.frequency.value=e.ff||1200,t.Q.value=e.fq||1,r.connect(t),a=t}a.connect(i),i.connect(p7(e,e.bus||f8,t,n)),r.start(t),r.stop(t+n+.05)}function h7(e){let t=Z.currentTime+(e.at||0),n=e.dur||.2,r=Z.createBufferSource();r.buffer=g8,r.loop=!0;let i=Z.createBiquadFilter();i.type=e.type||`lowpass`,i.frequency.setValueAtTime(e.f||1e3,t),e.to&&i.frequency.exponentialRampToValueAtTime(Math.max(20,e.to),t+n),i.Q.value=e.q||.8;let a=Z.createGain();m7(a,t,e.atk||.004,e.vol===void 0?.22:e.vol,n),r.connect(i),i.connect(a),a.connect(p7(e,e.bus||f8,t,n)),r.start(t,Math.random()*1.5),r.stop(t+n+.05)}var g7=[523,587,659,784,880,1047,1175,1319];function _7(e,t){let n=_5(e,-1,1);[0,.24].forEach(e=>{Q({f:349,to:344,dur:.17,type:`triangle`,vol:.11*t,at:e,pan:n,bus:p8,filter:`lowpass`,ff:1150}),Q({f:440,to:435,dur:.17,type:`triangle`,vol:.08*t,at:e,pan:n,bus:p8,filter:`lowpass`,ff:1200}),Q({f:698,dur:.15,type:`sine`,vol:.035*t,at:e,pan:n,bus:p8})})}var e9={laneSwitch(e){let t=(e.from===void 0?ex:e.from)*t7,n=(e.to===void 0?ex:e.to)*t7,r=n>=t;h7({type:`bandpass`,f:r?620:1280,to:r?1420:540,q:1.1,dur:.13,vol:.2,panFrom:t,panTo:n}),Q({f:r?240:300,to:r?310:230,dur:.07,type:`sine`,vol:.06,panFrom:t,panTo:n})},jump(){Q({f:210,to:470,dur:.14,type:`sine`,vol:.17}),h7({type:`bandpass`,f:580,to:1600,q:.85,dur:.13,vol:.1})},slide(){h7({type:`lowpass`,f:1650,to:260,q:.7,dur:.36,vol:.22}),h7({type:`bandpass`,f:2200,q:1.2,dur:.16,vol:.04,at:.02})},land(){Q({f:132,to:48,dur:.12,type:`sine`,vol:.32}),h7({type:`lowpass`,f:480,dur:.09,vol:.16})},landCart(){e9.land(),Q({f:185,to:92,dur:.14,type:`triangle`,vol:.22,filter:`lowpass`,ff:420});for(let e=0;e<4;e++)Q({f:e7(1650,2950),dur:e7(.05,.1),type:`sine`,vol:.055,at:.02+e*e7(.03,.055)});h7({type:`bandpass`,f:1800,q:1.2,dur:.14,vol:.07,at:.02})},roll(){h7({type:`bandpass`,f:460,to:880,q:.7,dur:.17,vol:.15}),h7({type:`bandpass`,f:880,to:460,q:.7,dur:.17,vol:.13,at:.17})},steal(e){let t=g7[_5(e&&e.combo||0,0,g7.length-1)];h7({type:`bandpass`,f:1400,to:2600,q:1.5,dur:.05,vol:.08}),Q({f:t,dur:.16,type:`sine`,vol:.22,at:.02}),Q({f:t*2,dur:.11,type:`sine`,vol:.08,at:.02}),Q({f:t*1.5,dur:.22,type:`triangle`,vol:.12,at:.07,filter:`lowpass`,ff:2600}),e&&e.combo&&e.combo%5==0&&[0,2,4].forEach((e,t)=>Q({f:g7[e]*2,dur:.14,type:`sine`,vol:.11,at:.12+t*.055}))},victim(e){d7(`all`,null,{pan:_5((e&&e.x||ex)*t7,-1,1),vol:1.12,priority:2,category:`victim`,cooldown:13.5,clipCooldown:60,strictShuffle:!0})},stumble(){Q({f:160,to:65,dur:.14,type:`sine`,vol:.28}),h7({type:`lowpass`,f:780,dur:.13,vol:.16})},hit(){h7({type:`lowpass`,f:2200,to:180,q:.65,dur:.36,vol:.34}),Q({f:155,to:42,dur:.28,type:`sine`,vol:.38}),Q({f:220,to:78,dur:.2,type:`triangle`,vol:.18,filter:`lowpass`,ff:480})},heartLost(){Q({f:96,to:44,dur:.42,type:`sine`,vol:.28,at:.05}),Q({f:294,to:220,dur:.24,type:`sine`,vol:.1,at:.08})},lowHealth(){Q({f:86,to:52,dur:.12,type:`sine`,vol:.22}),Q({f:78,to:48,dur:.14,type:`sine`,vol:.18,at:.18})},splash(){h7({type:`highpass`,f:2200,to:620,dur:.34,vol:.24}),h7({type:`bandpass`,f:460,q:.8,dur:.22,vol:.16})},uncle(e){d7(`uncle`,e&&e.id,{pan:0,vol:1.15,priority:2,category:`uncle`,cooldown:8,clipCooldown:60,strictShuffle:!0})},gameOver(){let e=[392,370,349,294];e.forEach((t,n)=>{let r=n===e.length-1;Q({f:t,to:r?t*.78:t*.96,dur:r?.72:.22,type:`triangle`,vol:.14,at:n*.22,filter:`lowpass`,ff:780,pan:0}),Q({f:t/2,dur:r?.72:.22,type:`sine`,vol:.11,at:n*.22,pan:0})})},newBest(){[0,2,4,7].forEach((e,t)=>Q({f:g7[e],dur:.24,type:`sine`,vol:.17,at:t*.095,pan:0}))},powerUp(){[0,2,4,6].forEach((e,t)=>Q({f:g7[e],dur:.16,type:`sine`,vol:.16,at:t*.06}))},lassi(){for(let e=0;e<3;e++)Q({f:e7(190,260),to:e7(320,430),dur:.08,type:`sine`,vol:.14,at:e*.085});setTimeout(()=>u7(`hero_lassi_0`,{vol:1.12,priority:2,category:`hero`,cooldown:4,clipCooldown:60}),240)},doubleOn(){[0,.1].forEach(e=>{Q({f:1175,dur:.18,type:`sine`,vol:.15,at:e}),Q({f:1760,dur:.24,type:`sine`,vol:.11,at:e+.03})})},shield(){Q({f:320,to:880,dur:.26,type:`sine`,vol:.16})},smash(){h7({type:`lowpass`,f:2800,to:240,dur:.3,vol:.32}),Q({f:140,to:52,dur:.22,type:`sine`,vol:.28})},click(){Q({f:620,to:780,dur:.05,type:`sine`,vol:.12,pan:0})},start(){[0,2,4,7].forEach((e,t)=>Q({f:g7[e],dur:.15,type:`sine`,vol:.14,at:t*.065,pan:0}))},thunder(){h7({type:`lowpass`,f:200,to:52,q:.7,dur:2.2,vol:.38,atk:.16,pan:e7(-.5,.5),bus:p8})},horn(){_7(e7(-.8,.8),.85)},horseSwap(e){let t=!!(e&&e.reversed);Q({f:t?280:620,to:t?960:300,dur:.22,type:`sine`,vol:.24}),Q({f:t?520:880,to:t?1320:440,dur:.18,type:`triangle`,vol:.15,at:.05,filter:`lowpass`,ff:2200}),Q({f:1180,to:1640,dur:.09,type:`sine`,vol:.14,at:.19}),h7({type:`bandpass`,f:1500,to:3200,q:1.4,dur:.12,vol:.1,at:.04})},horseWeird(e){let t=e&&e.trick||`disco_spin`;t===`handstand`?(Q({f:380,to:1180,dur:.24,type:`sine`,vol:.16}),Q({f:1180,to:420,dur:.26,type:`sine`,vol:.15,at:.24}),Q({f:640,to:880,dur:.09,type:`triangle`,vol:.11,at:.52,filter:`lowpass`,ff:1800})):t===`headbang`?[0,.11,.22,.34].forEach((e,t)=>{let n=[620,740,680,520][t];Q({f:n,to:n*(t===3?.65:1.16),dur:.11,type:`triangle`,vol:.15,at:e,filter:`bandpass`,ff:1100,fq:2.2}),Q({f:n*.5,dur:.1,type:`sine`,vol:.09,at:e})}):t===`rodeo_buck`?(Q({f:175,to:520,dur:.28,type:`sine`,vol:.2}),Q({f:420,to:240,dur:.16,type:`sine`,vol:.14,at:.26}),[.06,.16,.28,.38].forEach((e,t)=>{Q({f:t%2?720:540,to:320,dur:.055,type:`triangle`,vol:.13,at:e,filter:`lowpass`,ff:1400})})):t===`diva_tilt`?[0,.18,.36].forEach((e,t)=>{let n=[466,440,392][t];Q({f:n,to:n*(t===2?.84:.94),dur:t===2?.34:.16,type:`triangle`,vol:.14,at:e,filter:`bandpass`,ff:950,fq:2.5})}):([340,480,680,960].forEach((e,t)=>{Q({f:e,to:e*1.28,dur:.085,type:`sine`,vol:.14,at:t*.075})}),Q({f:520,to:260,dur:.14,type:`triangle`,vol:.12,at:.34,filter:`lowpass`,ff:1600}))},vipIntro(){[392,494,587,784].forEach((e,t)=>{Q({f:e,dur:t===3?.38:.14,type:`triangle`,vol:.12,at:t*.08,filter:`lowpass`,ff:1900,pan:0})})},micCheck(){Q({f:180,to:90,dur:.06,type:`sine`,vol:.2,at:0,pan:0}),Q({f:200,to:95,dur:.06,type:`sine`,vol:.22,at:.13,pan:0}),Q({f:520,to:880,dur:.12,type:`triangle`,vol:.11,at:.24,filter:`lowpass`,ff:2200,pan:0})},concertBlast(){[220,330,440,554].forEach((e,t)=>{Q({f:e,dur:.42,type:`triangle`,vol:.11,at:t*.025,filter:`lowpass`,ff:2200})}),Q({f:110,to:52,dur:.28,type:`sine`,vol:.24})}};function t9(e,t,n,r,i,a){let o=Z.createBufferSource();o.buffer=g8,o.loop=!0;let s=Z.createBiquadFilter();s.type=e,s.frequency.value=t,s.Q.value=n;let c=Z.createGain();if(c.gain.value=r,o.connect(s),s.connect(c),Z.createStereoPanner){let e=Z.createStereoPanner();e.pan.value=i,c.connect(e),e.connect(a)}else c.connect(a);return o.start(0,Math.random()*1.5),{src:o,g:c,fl:s}}function n9(e,t){ox.push(setTimeout(e,t))}function r9(e){tx=e,Z&&cx&&(cx.g.gain.setTargetAtTime(.03+_5(e/44,0,1)*.07,Z.currentTime,.3),cx.fl.frequency.setTargetAtTime(110+e*3.5,Z.currentTime,.3))}function i9(e){if(nx=!!e,Z&&rx){if(nx&&!lx){(lx=[t9(`highpass`,2200,.5,1e-4,-.3,p8),t9(`bandpass`,5e3,.6,1e-4,.3,p8)]).forEach(e=>e.g.gain.setTargetAtTime(.07,Z.currentTime,.6));let e=()=>{rx&&nx&&(_8||e9.thunder(),n9(e,e7(9e3,19e3)))};n9(e,e7(3e3,7e3))}else if(!nx&&lx){let e=lx;lx=null,e.forEach(e=>{try{e.g.gain.setTargetAtTime(0,Z.currentTime,.4),e.src.stop(Z.currentTime+1.8)}catch{}})}}}function a9(){return ux?Promise.resolve(ux):dx||=fetch(`./assets/music/delhi_groove.mp3?v=${px}`).then(e=>e.ok?e.arrayBuffer():null).then(e=>e&&Z?Z.decodeAudioData(e.slice(0)):null).then(e=>(e&&(ux=e),e)).catch(()=>null).finally(()=>{dx=null})}function o9(){if(!ix||!Z||!ux)return;if(fx){try{fx.stop()}catch{}fx=null}let e=Z.createBufferSource();e.buffer=ux,e.loop=!0,e.playbackRate.value=.97+ax*.11,e.connect(m8),m8.gain.setTargetAtTime(d5?g5:h5,Z.currentTime,.12),e.start(0),fx=e}function s9(e){return(_8=!!e)&&(c7(),s7()),Z&&u8&&u8.gain.setTargetAtTime(+!_8,Z.currentTime,.04),_8}var $={init:r7,unlock:function(){if(!r7())return!1;Z.state===`suspended`&&Z.resume().catch(()=>{});try{let e=Z.createBuffer(1,1,Z.sampleRate),t=Z.createBufferSource();t.buffer=e,t.connect(Z.destination),t.start(0)}catch{}return a7(),a9(),!0},preloadVoices:a7,speak:u7,speakFromPool:d7,stopVoice:c7,startVoiceLoop:function(e,t={}){if(!f7()||!e)return!1;c7(),s7();let n=++p5,r=r=>{if(!r||n!==p5||!f7())return;let i=Z.currentTime,a=Z.createBufferSource();a.buffer=r,a.loop=!0;let o=Z.createGain();o.gain.setValueAtTime(t.vol===void 0?1.15:t.vol,i),a.connect(o),o.connect(h8),m8&&(m8.gain.cancelScheduledValues(i),m8.gain.setTargetAtTime(g5,i,.06)),f5={id:e,src:a,gain:o},a.start(i)},i=hx.get(e);return i?r(i):i7(e).then(r),!0},stopVoiceLoop:s7,play:function(e,t){if(!f7())return;let n=e9[e];n&&n(t||{})},vendorCry:function(e,t,n){if(!f7())return;let r=.96*(1-_5(n===void 0?.25:n,0,1)*.45),i=_5(e*.85,-1,1);d7(`vendor`,t&&mx.includes(t)?t:null,{pan:i,vol:r,priority:0,category:`vendor`,cooldown:12.5,clipCooldown:60,strictShuffle:!0})},startAmbience:function(){if(!r7()||(Z.state===`suspended`&&Z.resume().catch(()=>{}),rx))return;rx=!0;let e=t9(`bandpass`,520,.7,.05,-.6,p8),t=t9(`bandpass`,700,.6,.05,.6,p8),n=t9(`lowpass`,160,.6,.06,0,p8);cx=n,sx.push(e,t,n);let r=()=>{rx&&(_8||_7(e7(-.9,.9),e7(.5,.9)),n9(r,e7(4200,9500)))};n9(r,3e3);let i=()=>{rx&&(_8||function(e){let t=_5(e,-1,1);for(let e=0;e<2;e++)Q({f:2420,dur:.32,type:`sine`,vol:.038,at:e*.11,pan:t,bus:p8}),Q({f:3630,dur:.18,type:`sine`,vol:.018,at:e*.11,pan:t,bus:p8})}(e7(-.9,.9)),n9(i,e7(6500,14e3)))};n9(i,5200),i9(nx),r9(tx)},stopAmbience:function(){rx=!1,ox.forEach(clearTimeout),ox=[],sx.forEach(e=>{try{e.g.gain.setTargetAtTime(0,Z.currentTime,.15),e.src.stop(Z.currentTime+.8)}catch{}}),sx=[],cx=null,lx&&=(lx.forEach(e=>{try{e.g.gain.setTargetAtTime(0,Z.currentTime,.15),e.src.stop(Z.currentTime+.8)}catch{}}),null)},startMusic:function(){r7()&&(Z.state===`suspended`&&Z.resume().catch(()=>{}),ix||(ix=!0,ux?o9():a9().then(e=>{e&&ix&&o9()})))},stopMusic:function(){if(ix=!1,fx){let e=fx;fx=null;try{Z&&m8&&m8.gain.setTargetAtTime(1e-4,Z.currentTime,.08),e.stop(Z?Z.currentTime+.18:0)}catch{}}},setIntensity:function(e){ax=_5(e,0,1),Z&&fx&&fx.playbackRate.setTargetAtTime(.97+ax*.11,Z.currentTime,.35)},setPlayerX:function(e){ex=_5(e,-1.5,1.5)},setSpeed:r9,setRain:i9,setMuted:s9,toggleMute:function(){return s9(!_8)},isMuted:()=>_8,getStatus:()=>({state:Z?Z.state:`uninitialized`,muted:_8,musicOn:ix,ambOn:rx,voicesLoaded:hx.size,voicesTotal:mx.length})},c9={run_1:{file:`hero_run_1.png`,bb:[149,52,334,474],flipX:!0},run_2:{file:`hero_run_2.png`,bb:[175,50,374,487],flipX:!1},run_3:{file:`hero_run_3.png`,bb:[185,51,346,473],flipX:!1},run_4:{file:`hero_run_4.png`,bb:[156,53,340,471],flipX:!1},run_5:{file:`hero_run_5.png`,bb:[175,50,374,454],flipX:!1},jump:{file:`hero_jump.png`,bb:[126,51,392,421],flipX:!1},slide:{file:`hero_slide.png`,bb:[49,95,487,424],flipX:!1},fall:{file:`hero_fall.png`,bb:[71,69,438,458],flipX:!1},roll_1:{file:`hero_roll_1.png`,bb:[160,103,359,411],flipX:!1},roll_2:{file:`hero_roll_2.png`,bb:[154,107,354,409],flipX:!1},roll_3:{file:`hero_roll_3.png`,bb:[104,113,440,461],flipX:!1},roll_4:{file:`hero_roll_4.png`,bb:[151,51,381,476],flipX:!1},steal:{file:`hero_steal.png`,bb:[172,49,428,487],flipX:!1},lean_left:{file:`hero_lean_left.png`,bb:[115,59,419,466],flipX:!0},lean_right:{file:`hero_lean_left.png`,bb:[115,59,419,466],flipX:!1},climb:{file:`hero_climb.png`,bb:[163,54,347,471],flipX:!1},hit:{file:`hero_hit.png`,bb:[121,49,386,471],flipX:!1},title:{file:`hero_title.png`,bb:[188,52,341,473],flipX:!1},ustad_sur_title:{file:`ustad_sur_title.png`,bb:[150,50,362,474],flipX:!1},ustad_sur_run_1:{file:`ustad_sur_run_1.png`,bb:[133,50,378,473],flipX:!1},ustad_sur_run_2:{file:`ustad_sur_run_2.png`,bb:[129,50,382,473],flipX:!1},ustad_sur_jump:{file:`ustad_sur_jump.png`,bb:[111,32,399,429],flipX:!1},ustad_sur_slide:{file:`ustad_sur_slide.png`,bb:[41,138,470,457],flipX:!1},mantri_ji_title:{file:`mantri_ji_title.png`,bb:[149,50,362,474],flipX:!1},mantri_ji_run_1:{file:`mantri_ji_run_1.png`,bb:[129,50,382,473],flipX:!1},mantri_ji_run_2:{file:`mantri_ji_run_2.png`,bb:[128,50,382,473],flipX:!1},mantri_ji_jump:{file:`mantri_ji_jump.png`,bb:[75,32,436,429],flipX:!1},mantri_ji_slide:{file:`mantri_ji_slide.png`,bb:[49,138,462,457],flipX:!1},kerry_minati_title:{file:`kerry_minati_title.png?v=kerry2`,bb:[169,50,341,473],flipX:!1},kerry_minati_run_1:{file:`kerry_minati_run_1.png`,bb:[149,50,362,473],flipX:!1},kerry_minati_run_2:{file:`kerry_minati_run_2.png`,bb:[147,50,364,473],flipX:!1},kerry_minati_jump:{file:`kerry_minati_jump.png`,bb:[83,32,427,429],flipX:!1},kerry_minati_slide:{file:`kerry_minati_slide.png`,bb:[114,138,397,457],flipX:!1},hero_run16:{file:`hero_run16.png?v=anim16`,bb:[110,32,402,483],flipX:!1,atlas:[4,4]},ustad_sur_run16:{file:`ustad_sur_run16.png?v=anim16`,bb:[110,32,402,483],flipX:!1,atlas:[4,4]},mantri_ji_run16:{file:`mantri_ji_run16.png?v=anim16`,bb:[110,32,402,483],flipX:!1,atlas:[4,4]},kerry_minati_run16:{file:`kerry_minati_run16.png?v=anim16`,bb:[110,32,402,483],flipX:!1,atlas:[4,4]},kerry_horse_fly8:{file:`kerry_horse_fly8.png?v=fly8`,bb:[60,26,452,476],flipX:!1,atlas:[4,2]}};function l9(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,ctx:n.getContext(`2d`)}}function u9(e,{repeat:t=!1,srgb:n=!0,aniso:r=8}={}){let i=new _p(e);return n&&(i.colorSpace=sn),t&&(i.wrapS=gi,i.wrapT=gi),i.anisotropy=r,i.needsUpdate=!0,i}var d9=class{constructor(e){this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy()),this.loader=new pg,this.loaded={},this.hero={},this.facades=[],this.facadesByPlace={chandni_chowk:this.facades,old_delhi:[],nehru_place:[]},this.cache=new Map}loadOne(e,{repeat:t=!1,srgb:n=!0}={}){return new Promise(r=>{this.loader.load(e,e=>{n&&(e.colorSpace=sn),t&&(e.wrapS=gi,e.wrapT=gi),e.anisotropy=this.maxAniso,e.generateMipmaps=!0,e.minFilter=c,e.magFilter=o,r(e)},void 0,()=>r(null))})}async loadAll(){let e=[];for(let[t,n]of Object.entries(c9))e.push(this.loadOne(`./assets/hero/${n.file}`,{srgb:!0}).then(e=>{e&&(this.hero[t]=e)}));for(let[t,n,r]of[[`roadCobble`,`./assets/textures/road_cobble.jpg`,{repeat:!0,srgb:!0}],[`roadBump`,`./assets/textures/road_cobble_bump.jpg`,{repeat:!0,srgb:!1}],[`potholeWet`,`./assets/obstacles/pothole_wet.webp`,{srgb:!0}],[`shopJalebi`,`./assets/shops/shop_jalebi_sweets.webp`,{srgb:!0}],[`customer1`,`./assets/people/customer_1.png`,{srgb:!0}],[`customer2`,`./assets/people/customer_2.png`,{srgb:!0}],[`rivalThief`,`./assets/people/rival_thief.png`,{srgb:!0}],[`uncleChaser`,`./assets/people/uncle_chaser.png`,{srgb:!0}],[`banyanTree`,`./assets/props/banyan_tree.png`,{srgb:!0}],[`sacredCow`,`./assets/props/sacred_cow.png`,{srgb:!0}],[`cycleRickshaw`,`./assets/props/cycle_rickshaw.png`,{srgb:!0}],[`phoneMango`,`./assets/phone/phone_mango.png`,{srgb:!0}]])e.push(this.loadOne(n,r).then(e=>{e&&(this.loaded[t]=e)}));for(let t=0;t<6;t++)e.push(this.loadOne(`./assets/textures/shops/facade_${t}.jpg`,{srgb:!0}).then(e=>{this.facades[t]=e}));for(let t=0;t<4;t++)e.push(this.loadOne(`./assets/textures/shops/old_delhi_${t}.jpg`,{srgb:!0}).then(e=>{this.facadesByPlace.old_delhi[t]=e})),e.push(this.loadOne(`./assets/textures/shops/nehru_${t}.jpg`,{srgb:!0}).then(e=>{this.facadesByPlace.nehru_place[t]=e}));await Promise.all(e),this.loaded.sidewalk=this.makeSidewalkTexture(),this.loaded.woodWarm=this.makeWoodPlankTexture(`#b67d46`,`#7d4d24`),this.loaded.woodDark=this.makeWoodPlankTexture(`#7c4c28`,`#4a2912`),this.loaded.potholeDry=this.makeDryPotholeTexture(),this.loaded.shadow=this.makeShadowTexture(),this.loaded.truckSideRed=this.makeTruckSideTexture(`red`),this.loaded.truckSideBlue=this.makeTruckSideTexture(`blue`),this.loaded.truckRearRed=this.makeTruckRearTexture(`red`),this.loaded.truckRearBlue=this.makeTruckRearTexture(`blue`),this.loaded.sandstone=this.makeSandstoneTexture()}getCached(e,t){return this.cache.has(e)||this.cache.set(e,t()),this.cache.get(e)}makeKurtaTexture(){return this.getCached(`hero_kurta`,()=>{let{c:e,ctx:t}=l9(256,256);t.fillStyle=`#f2b838`,t.fillRect(0,0,256,256);for(let e=0;e<256;e+=4)t.fillStyle=e%8==0?`rgba(255,244,200,0.12)`:`rgba(140,80,10,0.08)`,t.fillRect(0,e,256,2);for(let e=0;e<256;e+=6)t.fillStyle=`rgba(140,80,10,0.06)`,t.fillRect(e,0,2,256);return t.strokeStyle=`#c47a16`,t.lineWidth=4,t.setLineDash([8,5]),t.beginPath(),t.moveTo(0,240),t.lineTo(256,240),t.stroke(),u9(e,{aniso:this.maxAniso})})}makeSidewalkTexture(){let{c:e,ctx:t}=l9(512,512);t.fillStyle=`#c8aa7c`,t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){let r=(n*128+e%2*64)%512,i=e*128,a=(e*7+n*13)%5*5-10;t.fillStyle=`rgb(${198+a},${168+a},${126+a})`,t.fillRect(r+2,i+2,124,124),r+128>512&&t.fillRect(r-512+2,i+2,124,124)}for(let e=0;e<1600;e++)t.fillStyle=e%2?`rgba(90,65,40,0.08)`:`rgba(255,240,210,0.08)`,t.fillRect(e*97%512,e*173%512,3,3);t.strokeStyle=`rgba(70,48,28,0.35)`,t.lineWidth=4;for(let e=0;e<=4;e++)t.beginPath(),t.moveTo(0,e*128),t.lineTo(512,e*128),t.stroke();return u9(e,{repeat:!0,aniso:this.maxAniso})}makeSandstoneTexture(){let{c:e,ctx:t}=l9(512,512);t.fillStyle=`#b44a34`,t.fillRect(0,0,512,512);for(let e=0;e<16;e++)for(let n=0;n<8;n++){let r=n*64+(e%2?32:0),i=(e*11+n*17)%7*4-12;t.fillStyle=`rgb(${178+i},${74+i},${52+i})`,t.fillRect(r%512+1,e*32+1,62,30)}return u9(e,{repeat:!0,aniso:this.maxAniso})}makeAwningTexture(e,t){return this.getCached(`awning_${e}_${t}`,()=>{let{c:n,ctx:r}=l9(512,256),i=512/12;for(let n=0;n<12;n++)r.fillStyle=n%2==0?e:t,r.fillRect(n*i,0,43.666666666666664,256),r.fillStyle=`rgba(0,0,0,0.09)`,r.fillRect(n*i,0,4,256);r.fillStyle=e,r.fillRect(0,226,512,14),r.fillStyle=`#ffd56b`,r.fillRect(0,240,512,8);let a=r.createLinearGradient(0,0,0,256);return a.addColorStop(0,`rgba(0,0,0,0.18)`),a.addColorStop(.5,`rgba(255,255,255,0.06)`),a.addColorStop(1,`rgba(0,0,0,0.22)`),r.fillStyle=a,r.fillRect(0,0,512,256),u9(n,{aniso:this.maxAniso})})}makeShopSignTexture(e){return this.getCached(`sign_${e.name}`,()=>{let{c:t,ctx:n}=l9(1024,256);n.fillStyle=e.signBg,n.fillRect(0,0,1024,256),n.strokeStyle=e.signFg,n.lineWidth=14,n.strokeRect(14,14,996,228),n.strokeStyle=`#ff9933`,n.lineWidth=5,n.strokeRect(28,28,968,200);for(let[e,t]of[[44,44],[980,44],[44,212],[980,212]])n.fillStyle=`#ffd56b`,n.beginPath(),n.arc(e,t,10,0,Math.PI*2),n.fill();return n.textAlign=`center`,n.textBaseline=`middle`,n.font=`900 68px "Bungee", "Impact", "Arial Black", sans-serif`,n.lineWidth=8,n.strokeStyle=`rgba(0,0,0,0.6)`,n.strokeText(e.name,512,108),n.fillStyle=e.signFg,n.fillText(e.name,512,108),n.font=`700 44px "Baloo 2", "Nirmala UI", sans-serif`,n.fillStyle=`#fff5dc`,n.fillText(e.hindi,512,188),u9(t,{aniso:this.maxAniso})})}makeWoodPlankTexture(e,t){let{c:n,ctx:r}=l9(512,512);r.fillStyle=e,r.fillRect(0,0,512,512);for(let e=0;e<8;e++){r.fillStyle=e%2?`rgba(255,230,190,0.08)`:`rgba(40,18,5,0.08)`,r.fillRect(e*64,0,64,512),r.fillStyle=t,r.fillRect(e*64,0,4,512),r.fillStyle=`rgba(45,20,8,0.12)`;for(let t=0;t<22;t++)r.fillRect(e*64+8+t*19%50,t*43%512,2,46);r.fillStyle=`#2d231d`;for(let t of[26,256,486])r.beginPath(),r.arc(e*64+32,t,3.5,0,Math.PI*2),r.fill()}return u9(n,{repeat:!0,aniso:this.maxAniso})}makeTruckSideTexture(e){let{c:t,ctx:n}=l9(1024,512),r=e===`red`,i=r?`#c63522`:`#1f64b5`,a=r?`#218b82`:`#f2b126`;n.fillStyle=i,n.fillRect(0,0,1024,512),n.fillStyle=`#8f5728`,n.fillRect(0,0,1024,150);for(let e=18;e<145;e+=34)n.fillStyle=`#3d1e0a`,n.fillRect(0,e,1024,8);let o=1024/6;for(let e=0;e<6;e++){let t=e*o,i=t+22+71.33333333333333;n.fillStyle=a,n.fillRect(t,0,16,512),n.strokeStyle=`#ffd54f`,n.lineWidth=4,n.strokeRect(t+22,168,142.66666666666666,316),n.fillStyle=r?`#1b6d72`:`#d94c26`,n.beginPath(),n.moveTo(t+32,466),n.lineTo(t+32,270),n.quadraticCurveTo(i,185,t+o-16,270),n.lineTo(t+o-16,466),n.closePath(),n.fill(),n.strokeStyle=`#ffdf70`,n.lineWidth=3,n.stroke(),n.fillStyle=`#ff9f1c`;for(let e=0;e<8;e++){let t=e/8*Math.PI*2;n.beginPath(),n.ellipse(i+Math.cos(t)*26,330+Math.sin(t)*26,14,7,t,0,Math.PI*2),n.fill()}n.fillStyle=`#ff3864`,n.beginPath(),n.arc(i,330,16,0,Math.PI*2),n.fill(),n.fillStyle=`#fff3b0`,n.beginPath(),n.arc(i,330,7,0,Math.PI*2),n.fill()}n.fillStyle=`#ffd54f`,n.fillRect(0,488,1024,24),n.fillStyle=r?`#8f1b10`:`#0f3668`;for(let e=8;e<1024;e+=36)n.fillRect(e,494,18,12);return u9(t,{aniso:this.maxAniso})}makeTruckRearTexture(e){let{c:t,ctx:n}=l9(512,512),r=e===`red`;n.fillStyle=r?`#c63522`:`#1f64b5`,n.fillRect(0,0,512,512),n.strokeStyle=`#ffd54f`,n.lineWidth=14,n.strokeRect(14,14,484,484),n.strokeStyle=r?`#218b82`:`#f29f26`,n.lineWidth=6,n.strokeRect(28,28,456,456),n.fillStyle=r?`#1b6d72`:`#143c7a`,n.fillRect(38,40,436,168);for(let e=0;e<12;e++){let t=e/12*Math.PI*2;n.fillStyle=e%2?`#ff9f1c`:`#ff4d6d`,n.beginPath(),n.ellipse(256+Math.cos(t)*52,124+Math.sin(t)*44,22,10,t,0,Math.PI*2),n.fill()}n.fillStyle=`#ffd54f`,n.beginPath(),n.arc(256,124,26,0,Math.PI*2),n.fill(),n.fillStyle=`#c63522`,n.beginPath(),n.arc(256,124,12,0,Math.PI*2),n.fill(),n.fillStyle=r?`#a82315`:`#12468a`,n.fillRect(36,226,440,152),n.strokeStyle=`#ffd54f`,n.lineWidth=5,n.strokeRect(36,226,440,152),n.textAlign=`center`,n.textBaseline=`middle`,n.font=`900 56px "Bungee", "Impact", sans-serif`,n.lineWidth=7,n.strokeStyle=`#1b0d06`,n.strokeText(`HORN OK PLEASE`,256,294),n.fillStyle=`#ffdf5e`,n.fillText(`HORN`,108,294),n.fillStyle=`#7CFC8A`,n.fillText(`OK`,256,294),n.fillStyle=`#ffdf5e`,n.fillText(`PLEASE`,394,294),n.save(),n.beginPath(),n.rect(36,404,440,68),n.clip(),n.fillStyle=`#fff5d6`,n.fillRect(36,404,440,68),n.fillStyle=`#d62828`;for(let e=-20;e<540;e+=56)n.beginPath(),n.moveTo(e,472),n.lineTo(e+28,472),n.lineTo(e+56,404),n.lineTo(e+28,404),n.closePath(),n.fill();n.restore();for(let e of[84,428])n.fillStyle=`#ff2a2a`,n.beginPath(),n.arc(e,438,18,0,Math.PI*2),n.fill(),n.fillStyle=`#ffb703`,n.beginPath(),n.arc(e+(e<256?40:-40),438,14,0,Math.PI*2),n.fill();return u9(t,{aniso:this.maxAniso})}makeCartSkirtTexture(e,t){return this.getCached(`cartSkirt_${e}_${t}`,()=>{let{c:n,ctx:r}=l9(512,128);r.clearRect(0,0,512,128),r.fillStyle=t,r.fillRect(0,0,512,26),r.fillStyle=`#fff4da`,r.fillRect(0,26,512,26);for(let e=16;e<512;e+=32)r.fillStyle=`#d62828`,r.beginPath(),r.arc(e,39,6,0,Math.PI*2),r.fill(),r.fillStyle=`#2a9d8f`,r.beginPath(),r.arc(e+16,39,4,0,Math.PI*2),r.fill();r.fillStyle=e,r.fillRect(0,52,512,30);for(let t=0;t<8;t++){let n=t*64+32;r.fillStyle=e,r.beginPath(),r.arc(n,82,32,0,Math.PI),r.fill(),r.strokeStyle=`#ffd54f`,r.lineWidth=4,r.beginPath(),r.arc(n,82,30,0,Math.PI),r.stroke(),r.fillStyle=[`#e63946`,`#ff9f1c`,`#2a9d8f`,`#ffd166`][t%4],r.beginPath(),r.moveTo(t*64,82),r.lineTo(t*64-7,122),r.lineTo(t*64+7,122),r.closePath(),r.fill()}return u9(n,{aniso:this.maxAniso})})}makeCartSignTexture(e){return this.getCached(`cartSign_${e}`,()=>{let{c:t,ctx:n}=l9(512,160);return n.fillStyle=`#fff5d6`,n.fillRect(0,0,512,160),n.strokeStyle=`#c93326`,n.lineWidth=14,n.strokeRect(8,8,496,144),n.font=`900 54px "Bungee", "Impact", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#b3261e`,n.fillText(e,256,84),u9(t,{aniso:this.maxAniso})})}makeBannerTexture(e,t){return this.getCached(`banner_${e}_${t}`,()=>{let{c:n,ctx:r}=l9(512,192);return r.fillStyle=t,r.fillRect(0,0,512,192),r.strokeStyle=`#ffd54f`,r.lineWidth=12,r.strokeRect(10,10,492,172),r.font=`900 62px "Bungee", "Impact", sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.lineWidth=8,r.strokeStyle=`rgba(0,0,0,0.45)`,r.strokeText(e,256,100),r.fillStyle=`#ffffff`,r.fillText(e,256,100),u9(n,{aniso:this.maxAniso})})}makeDryPotholeTexture(){let{c:e,ctx:t}=l9(512,512);t.clearRect(0,0,512,512),t.fillStyle=`rgba(78, 66, 56, 0.94)`,t.beginPath();for(let e=0;e<24;e++){let n=e/24*Math.PI*2,r=175+Math.sin(e*3.7)*28+Math.cos(e*5.3)*18,i=256+Math.cos(n)*r,a=256+Math.sin(n)*r*.85;e?t.lineTo(i,a):t.moveTo(i,a)}t.closePath(),t.fill(),t.strokeStyle=`#251e19`,t.lineWidth=4;for(let e=0;e<12;e++){let n=e/12*Math.PI*2+.2;t.beginPath(),t.moveTo(256+Math.cos(n)*115,256+Math.sin(n)*98),t.lineTo(256+Math.cos(n+.08)*180,256+Math.sin(n+.08)*155),t.lineTo(256+Math.cos(n-.05)*235,256+Math.sin(n-.05)*200),t.stroke()}let n=t.createRadialGradient(246,240,20,256,256,150);n.addColorStop(0,`#1e1712`),n.addColorStop(.65,`#3b2e24`),n.addColorStop(1,`#665646`),t.fillStyle=n,t.beginPath();for(let e=0;e<20;e++){let n=e/20*Math.PI*2,r=128+Math.sin(e*4.1)*18,i=256+Math.cos(n)*r,a=256+Math.sin(n)*r*.82;e?t.lineTo(i,a):t.moveTo(i,a)}t.closePath(),t.fill();for(let e=0;e<50;e++){let n=e*2.399%(Math.PI*2),r=e*37%165;t.fillStyle=e%2?`#8f8072`:`#4a3d33`,t.beginPath(),t.ellipse(256+Math.cos(n)*r,256+Math.sin(n)*r*.8,4+e%6,3+e%4,n,0,Math.PI*2),t.fill()}return u9(e,{aniso:this.maxAniso})}makeShadowTexture(){let{c:e,ctx:t}=l9(128,128),n=t.createRadialGradient(64,64,8,64,64,60);return n.addColorStop(0,`rgba(18,10,6,0.62)`),n.addColorStop(.55,`rgba(18,10,6,0.28)`),n.addColorStop(1,`rgba(18,10,6,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),u9(e,{srgb:!1,aniso:2})}},f9=12,p9=15,m9=class{constructor(e,t){this.scene=e,this.tex=t,this.root=new H,e.add(this.root),this.corridorGroup=new H,this.root.add(this.corridorGroup),this.themeId=`chandni_chowk`,this.shopBag=[],this.shopCursor=0,this.leftBays=[],this.rightBays=[],this.overheadRows=[],this.kites=[],this.walkers=[],this.rainWeight=0,this.scrollDist=0,this.buildSkyAndVistas(),this.buildRoadAndSidewalks(),this.buildKites(),this.buildSidewalkWalkers(),this.buildRainSystem(),this.setTheme(`chandni_chowk`,!0)}nextShopIndex(e){if(this.shopCursor>=this.shopBag.length||this.shopBag.length!==e.length){this.shopBag=e.map((e,t)=>t);for(let e=this.shopBag.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[this.shopBag[e],this.shopBag[t]]=[this.shopBag[t],this.shopBag[e]]}this.shopCursor=0}return this.shopBag[this.shopCursor++]}buildSkyAndVistas(){let e=new um(200,32,20);this.skyUniforms={uTopDay:{value:new U(`#343f82`)},uMidDay:{value:new U(`#e6825e`)},uHorizDay:{value:new U(`#ffd391`)},uTopRain:{value:new U(`#1f2940`)},uMidRain:{value:new U(`#475770`)},uHorizRain:{value:new U(`#8694a3`)},uRain:{value:0},uSunDir:{value:new B(.28,.24,-.92).normalize()}};let t=new th({side:1,depthWrite:!1,fog:!1,uniforms:this.skyUniforms,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTopDay, uMidDay, uHorizDay;
        uniform vec3 uTopRain, uMidRain, uHorizRain;
        uniform float uRain;
        uniform vec3 uSunDir;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 topC = mix(uTopDay, uTopRain, uRain);
          vec3 midC = mix(uMidDay, uMidRain, uRain);
          vec3 horC = mix(uHorizDay, uHorizRain, uRain);
          vec3 col = mix(horC, midC, smoothstep(0.0, 0.28, h));
          col = mix(col, topC, smoothstep(0.24, 0.78, h));
          float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
          float halo = pow(sunDot, 14.0) * 0.45 * (1.0 - uRain * 0.85);
          float disk = smoothstep(0.9968, 0.9986, sunDot) * 1.15 * (1.0 - uRain * 0.95);
          col += vec3(1.0, 0.88, 0.62) * (halo + disk);
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyDome=new G(e,t),this.scene.add(this.skyDome),this.vistaChandni=this.buildRedFortVista(),this.vistaChandni.position.set(0,0,-148),this.root.add(this.vistaChandni),this.vistaOldDelhi=this.buildJamaMasjidVista(),this.vistaOldDelhi.position.set(0,0,-146),this.vistaOldDelhi.visible=!1,this.root.add(this.vistaOldDelhi),this.vistaNehru=this.buildNehruPlaceVista(),this.vistaNehru.position.set(0,0,-146),this.vistaNehru.visible=!1,this.root.add(this.vistaNehru)}buildRedFortVista(){let e=new H,t=new q({map:this.tex.loaded.sandstone,color:`#d4664a`,roughness:.88}),n=new q({color:`#fff3df`,roughness:.45}),r=new W({color:`#3b1812`}),i=new q({color:`#ffd54f`,metalness:.7,roughness:.3}),a=new G(new K(26,17,6),t);a.position.set(0,8.5,0),e.add(a);for(let r of[-1,1]){let a=new G(new K(28,12,4),t);a.position.set(r*25,6,1.5),e.add(a);let o=new G(new im(3.2,3.6,22,8),t);o.position.set(r*12.5,11,1.8),e.add(o);let s=new G(new um(2.7,16,12,0,Math.PI*2,0,Math.PI*.6),n);s.position.set(r*12.5,23.2,1.8),e.add(s);let c=new G(new am(.35,2.2,8),i);c.position.set(r*12.5,26.5,1.8),e.add(c)}for(let t=-2;t<=2;t++){let r=new G(new um(1.4,12,8,0,Math.PI*2,0,Math.PI*.55),n);r.position.set(t*4.2,18.2,1.2),e.add(r)}let o=new G(new K(6.8,7.5,6.4),r);o.position.set(0,3.75,0);let s=new G(new im(3.4,3.4,6.4,16),r);return s.rotation.x=Math.PI/2,s.position.set(0,7.5,0),e.add(o,s),e}buildJamaMasjidVista(){let e=new H,t=new q({map:this.tex.loaded.sandstone,color:`#c44d38`,roughness:.82}),n=new q({color:`#fff8ec`,roughness:.35}),r=new q({color:`#f3e5cc`,roughness:.5}),i=new q({color:`#ffd54f`,emissive:`#b45309`,emissiveIntensity:.25,metalness:.78,roughness:.24}),a=new W({color:`#ffcf70`}),o=new W({color:`#2b120e`}),s=new G(new K(68,4.5,10),t);s.position.set(0,2.25,0),e.add(s);let c=new G(new K(44,14,7),t);c.position.set(0,11.5,0),e.add(c);let l=new G(new K(15,22,7.6),t);l.position.set(0,15.5,.4),e.add(l);let u=new G(new K(15.8,.9,8),n);u.position.set(0,26.6,.4),e.add(u);let d=new G(new K(8.2,11,8.1),o);d.position.set(0,10.5,.6);let f=new G(new im(4.1,4.1,8.1,18),o);f.rotation.x=Math.PI/2,f.position.set(0,16,.6);let p=new G(new cm(5.8,8.5),a);p.position.set(0,10.2,4.72),e.add(d,f,p);for(let t of[-15,-10.5,10.5,15]){let n=new G(new K(2.6,6.2,7.4),o);n.position.set(t,8.5,.2);let r=new G(new um(.42,8,6),a);r.position.set(t,10.8,4),e.add(n,r)}for(let t of[{x:0,y:27.5,r:6.4,sy:1.15},{x:-13.5,y:20.5,r:4.5,sy:1.1},{x:13.5,y:20.5,r:4.5,sy:1.1}]){let a=new G(new im(t.r*.85,t.r*.9,2.4,20),r);a.position.set(t.x,t.y-1,0);let o=new G(new um(t.r,24,16,0,Math.PI*2,0,Math.PI*.66),n);o.scale.set(1,t.sy,1),o.position.set(t.x,t.y+.2,0);let s=new G(new am(.45,3.6,10),i);s.position.set(t.x,t.y+t.r*t.sy+1.8,0),e.add(a,o,s)}for(let r of[-1,1]){let a=r*25.5,o=new G(new im(2.1,2.8,36,12),t);o.position.set(a,20,1.5),e.add(o);for(let t of[14,24,34]){let r=new G(new im(2.9,2.6,1.2,12),n);r.position.set(a,t,1.5),e.add(r)}let s=new G(new um(2.3,14,10,0,Math.PI*2,0,Math.PI*.6),n);s.position.set(a,39.2,1.5);let c=new G(new am(.32,2.4,8),i);c.position.set(a,42.2,1.5),e.add(s,c)}return e}buildNehruPlaceVista(){let e=new H,t=new q({color:`#475569`,roughness:.72,metalness:.12}),n=new q({color:`#0f172a`,roughness:.18,metalness:.65}),r=new W({color:`#38bdf8`}),i=new W({color:`#f472b6`}),a=new W({color:`#fde047`}),o=new W({color:`#bae6fd`}),s=[{x:0,w:22,h:34,d:10,neon:r},{x:-20,w:16,h:28,d:9,neon:i},{x:20,w:16,h:30,d:9,neon:a},{x:-34,w:14,h:22,d:8,neon:r},{x:34,w:14,h:24,d:8,neon:r}];for(let r of s){let a=new G(new K(r.w,r.h,r.d),t);a.position.set(r.x,r.h/2,0),e.add(a);let s=new G(new K(r.w-1.6,r.h-2.4,r.d+.3),n);s.position.set(r.x,r.h/2,0),e.add(s);for(let t=5;t<r.h-3;t+=4.2){let n=new G(new K(r.w-2.2,.45,.25),t%2==0?r.neon:o);n.position.set(r.x,t,r.d/2+.25),e.add(n)}let c=new G(new K(r.w+.5,.7,r.d+.5),r.neon);c.position.set(r.x,r.h+.35,0),e.add(c);let l=new G(new im(.18,.3,8,8),t);l.position.set(r.x,r.h+4.2,0);let u=new G(new um(.55,8,8),i);u.position.set(r.x,r.h+8.4,0),e.add(l,u)}let c=new G(new cm(19,6.2),new W({map:this.tex.makeBannerTexture(`NEHRU PLACE TECH`,`#0c1f44`)}));return c.position.set(0,17,5.4),e.add(c),e}buildRoadAndSidewalks(){let e=this.tex.loaded.roadCobble,t=this.tex.loaded.roadBump;e&&(e.repeat.set(3.2,190/2.8),e.needsUpdate=!0),t&&(t.repeat.set(3.2,190/2.8),t.needsUpdate=!0),this.roadMat=new q({map:e||null,bumpMap:t||null,bumpScale:.09,color:`#f2e4d2`,roughness:.85,metalness:.04});let n=new G(new cm(X.ROAD_WIDTH,190),this.roadMat);n.rotation.x=-Math.PI/2,n.position.set(0,0,-71),n.receiveShadow=!0,this.root.add(n),this.dashGroup=new H;let r=new cm(.14,2.3),i=new W({color:`#fff7e0`,transparent:!0,opacity:.72});this.dashSpacing=5.5;for(let e of[-X.LANE_WIDTH*.5,X.LANE_WIDTH*.5])for(let t=18;t>-155;t-=this.dashSpacing){let n=new G(r,i);n.rotation.x=-Math.PI/2,n.position.set(e,.015,t),this.dashGroup.add(n)}this.root.add(this.dashGroup);let a=this.tex.loaded.sidewalk;a.repeat.set(1.5,47.5),this.sidewalkMat=new q({map:a,roughness:.82}),this.curbMat=new q({color:`#d8c5a3`,roughness:.78});for(let e of[-1,1]){let t=e*(X.ROAD_WIDTH/2+.14),n=new G(new K(.32,.22,190),this.curbMat);n.position.set(t,.11,-71),n.receiveShadow=!0,this.root.add(n);let r=X.SIDEWALK_WIDTH+3.2,i=new G(new K(r,.2,190),this.sidewalkMat);i.position.set(e*(X.ROAD_WIDTH/2+.28+r/2),.1,-71),i.receiveShadow=!0,this.root.add(i)}}setTheme(e,t=!1){let n=s8[e]?e:`chandni_chowk`;if(t||this.themeId!==n){for(this.themeId=n,this.vistaChandni.visible=n===`chandni_chowk`,this.vistaOldDelhi.visible=n===`old_delhi`,this.vistaNehru.visible=n===`nehru_place`,n===`old_delhi`?(this.skyUniforms.uTopDay.value.set(`#1b2a4d`),this.skyUniforms.uMidDay.value.set(`#c96842`),this.skyUniforms.uHorizDay.value.set(`#ffd288`),this.baseRoadHex=`#edd8bf`,this.sidewalkMat.color.set(`#f0dfc8`),this.curbMat.color.set(`#cfa982`)):n===`nehru_place`?(this.skyUniforms.uTopDay.value.set(`#0e1c3f`),this.skyUniforms.uMidDay.value.set(`#2c5896`),this.skyUniforms.uHorizDay.value.set(`#8dc8ff`),this.baseRoadHex=`#aeb8c6`,this.sidewalkMat.color.set(`#cbd5e1`),this.curbMat.color.set(`#64748b`)):(this.skyUniforms.uTopDay.value.set(`#343f82`),this.skyUniforms.uMidDay.value.set(`#e6825e`),this.skyUniforms.uHorizDay.value.set(`#ffd391`),this.baseRoadHex=`#f2e4d2`,this.sidewalkMat.color.set(`#ffffff`),this.curbMat.color.set(`#d8c5a3`));this.corridorGroup.children.length;)this.corridorGroup.remove(this.corridorGroup.children[0]);this.leftBays=[],this.rightBays=[],this.overheadRows=[],this.shopBag=[],this.shopCursor=0,this.buildShopCorridor(n),this.buildRightCorridor(n),this.buildOverheadLines(n)}}getFacadeTex(e,t){let n=(this.tex.facadesByPlace&&this.tex.facadesByPlace[e]||this.tex.facades).filter(Boolean);return n.length?n[t%n.length]:this.tex.facades[t%Math.max(1,this.tex.facades.length)]||null}buildOneShopModule(e,t,n=!1){let r=new H,i=t===`nehru_place`,a=t===`old_delhi`,o=i?9.2:8.4,s=n?-1:1,c=this.getFacadeTex(t,e.facade||0),l=new q({map:c,emissive:new U(i?`#4cc9f0`:`#ffaa55`),emissiveMap:c,emissiveIntensity:i?.28:.2,roughness:i?.42:.76,metalness:i?.2:.02}),u=new q({color:e.trim,roughness:i?.4:.74}),d=new q({color:i?`#475569`:`#c48658`,roughness:.85}),f=n?[d,l,u,u,d,d]:[l,d,u,u,d,d],p=new G(new K(5.4,o,11.92),f);p.position.set(-s*2.7,o/2+.2,0),p.castShadow=!0,p.receiveShadow=!0,r.add(p);let m=new G(new K(5.8500000000000005,.36,11.98),u);m.position.set(-s*2.52,o+.28,0),r.add(m);let h=new q({map:this.tex.makeShopSignTexture(e),emissive:new U(i?e.signFg:`#ffd89b`),emissiveIntensity:i?.34:.16,roughness:i?.25:.42}),g=new G(new K(.28,1.72,11.56),u);g.position.set(s*.16,4.78,0),r.add(g);let _=new G(new cm(11.42,1.56),h);if(_.rotation.y=Math.PI/2*s,_.position.set(s*.32,4.78,0),r.add(_),i){let t=new G(new K(1.75,.22,11.52),new q({color:`#1e293b`,metalness:.55,roughness:.3}));t.position.set(s*.88,3.65,0),r.add(t);let n=new G(new K(.08,.1,11.47),new W({color:e.signFg}));n.position.set(s*1.76,3.62,0),r.add(n)}else{let t=new q({map:this.tex.makeAwningTexture(e.awningA,e.awningB),roughness:.78,side:2}),n=new G(new cm(11.42,2.05),t);if(n.rotation.order=`YXZ`,n.rotation.y=Math.PI/2*s,n.rotation.x=-.58,n.position.set(s*.92,3.38,0),n.castShadow=!0,r.add(n),a){let e=new W({color:`#ffe066`}),t=new q({color:`#b45309`,metalness:.6,roughness:.35});for(let n=-2;n<=2;n++){let i=new G(new sm(.16,0),e);i.position.set(s*1.72,2.68,n*2.1);let a=new G(new am(.18,.16,6),t);a.position.set(s*1.72,2.86,n*2.1),r.add(i,a)}}else{let e=new q({color:`#ff8c00`,roughness:.5}),t=new q({color:`#ffc814`,roughness:.5}),n=new um(.11,7,6);for(let i=0;i<15;i++){let a=i/14*2-1,o=Math.sin(i%7/6*Math.PI)*.26,c=new G(n,i%2?e:t);c.position.set(s*1.74,2.75-o,a*5.2448),r.add(c)}}}return r}buildMasjidCourtyardBay(){let e=new H,t=new q({map:this.tex.loaded.sandstone,color:`#c44d38`,roughness:.8}),n=new q({color:`#fff8ec`,roughness:.35}),r=new q({color:`#ffd54f`,metalness:.72,roughness:.28}),i=new W({color:`#ffe484`}),a=new G(new K(3.2,7.6,11.92),t);a.position.set(1.8,4,0),e.add(a);let o=new G(new K(3.4,.45,11.97),n);o.position.set(1.8,8,0),e.add(o);let s=new W({color:`#331410`});for(let t of[-3.4,0,3.4]){let n=new G(new K(.4,4.2,2.2),s);n.position.set(.18,2.6,t);let r=new G(new um(.24,8,6),i);r.position.set(-.08,3.9,t),e.add(n,r)}for(let t of[-2.8,2.8]){let i=new G(new um(1.75,16,12,0,Math.PI*2,0,Math.PI*.65),n);i.position.set(1.6,8.3,t);let a=new G(new am(.16,1.2,8),r);a.position.set(1.6,10.4,t),e.add(i,a)}return e}buildShopCorridor(e){let t=s8[e]||o8;for(let n=0;n<p9;n++){let r=this.nextShopIndex(t),i=this.buildOneShopModule(t[r],e,!1);i.position.set(X.BUILDING_X_LEFT,0,12-n*f9),this.leftBays.push(i),this.corridorGroup.add(i)}}makeCutoutProp(e,t,n,r,i,a=.2){let o=this.tex.loaded[e];if(!o)return null;let s=new H,c=new G(new cm(t*.72,t*.45),new W({map:this.tex.loaded.shadow,transparent:!0,depthWrite:!1,opacity:.58}));c.rotation.x=-Math.PI/2,c.position.y=.03;let l=new W({map:o,transparent:!0,alphaTest:.14,side:2}),u=new G(new cm(t,n),l);return u.position.y=n/2,s.add(c,u),s.position.set(r,a,i),s}buildRightModule(e,t){let n=new H,r=s8[t]||o8;if(t===`nehru_place`){let i=r[(e*3+2)%r.length];return n.add(this.buildOneShopModule(i,t,!0)),n.add(this.makeStreetLamp(-2.15,3.2,`#38bdf8`)),n}if(t===`old_delhi`){if(e%3==1)n.add(this.buildMasjidCourtyardBay()),n.add(this.makeStreetLamp(-2.15,2.8,`#ffe082`));else{let i=r[(e*3+1)%r.length];n.add(this.buildOneShopModule(i,t,!0)),n.add(this.makeStreetLamp(-2.15,-3.5,`#ffe082`))}return n}if(e%3==0){let i=this.buildOneShopModule(r[(e*5+3)%r.length],t,!0);n.add(i);let a=this.makeCutoutProp(`cycleRickshaw`,2.45,2.45,-1.6,1.4);a&&n.add(a)}else if(e%3==1){let e=new G(new K(.9,3.2,11.92),new q({map:this.tex.loaded.sandstone,color:`#d48666`,roughness:.88}));e.position.set(1.2,1.8,0),n.add(e);let t=this.makeCutoutProp(`banyanTree`,7.4,7.4,.25,-1.2);t&&n.add(t);let r=this.makeCutoutProp(`sacredCow`,2.25,2.25,-1.35,2.6);r&&n.add(r)}else{let i=this.buildOneShopModule(r[(e*7+6)%r.length],t,!0);n.add(i),n.add(this.makeStreetLamp(-2.15,3,`#fff3ba`))}return n.add(this.makeMarigoldPole(-2.25,-5.2)),n}makeMarigoldPole(e,t){let n=new H,r=new G(new im(.12,.15,8.4,8),new q({color:`#593e2b`,roughness:.88}));r.position.y=4.2,n.add(r);let i=new G(new K(1.3,.12,.12),new q({color:`#473020`,roughness:.8}));i.position.y=7.6,n.add(i);let a=new um(.1,7,6),o=new q({color:`#ff8c00`,roughness:.5}),s=new q({color:`#ffd000`,roughness:.5});for(let e=0;e<18;e++){let t=e*.9,r=new G(a,e%2?o:s);r.position.set(Math.cos(t)*.2,1.1+e*.31,Math.sin(t)*.2),n.add(r)}return n.position.set(e,.2,t),n}makeStreetLamp(e,t,n=`#fff3ba`){let r=new H,i=new q({color:`#272c38`,metalness:.65,roughness:.4}),a=new G(new im(.08,.14,5.5,8),i);a.position.y=2.75,r.add(a);let o=new G(new um(.28,10,8),new W({color:n}));o.position.y=5.65,r.add(o);let s=new G(new am(.42,.32,8),i);return s.position.y=5.98,r.add(s),r.position.set(e,.2,t),r}buildRightCorridor(e){for(let t=0;t<p9;t++){let n=this.buildRightModule(t,e);n.position.set(X.BUILDING_X_RIGHT,0,12-t*f9),this.rightBays.push(n),this.corridorGroup.add(n)}}buildOverheadLines(e){let t=e===`nehru_place`,n=e===`old_delhi`,r=t?[`#38bdf8`,`#a855f7`,`#22d3ee`,`#f472b6`,`#60a5fa`]:n?[`#ffd84d`,`#22c55e`,`#f59e0b`,`#fef08a`,`#10b981`]:[`#ff595e`,`#ffca3a`,`#2ec4b6`,`#ff9f1c`,`#e040a0`],i=new rp({color:t?`#334155`:`#1f1624`}),a=n?new sm(.2,0):t?new K(.42,.14,.14):new am(.22,.42,3);for(let e=0;e<11;e++){let o=new H;for(let s=0;s<2;s++){let c=7.6+s*.7,l=[];for(let e=0;e<=12;e++){let n=e/12,r=R.lerp(-6.9,6.9,n),i=Math.sin(n*Math.PI)*(t?.35:.68+s*.45);l.push(new B(r,c-i,(s-.5)*1.1))}if(o.add(new dp(new _l().setFromPoints(l),i)),s===0)for(let i=1;i<12;i++){let s=new G(a,new W({color:r[(e+i)%r.length]}));s.position.copy(l[i]),s.position.y-=.2,!n&&!t&&(s.rotation.x=Math.PI),o.add(s)}}o.position.z=8-e*15,this.overheadRows.push(o),this.corridorGroup.add(o)}}buildKites(){let e=[`#ff595e`,`#ffca3a`,`#38b6ff`,`#e040fb`,`#52e07c`],t=new cm(.95,.95);for(let n=0;n<6;n++){let r=new G(t,new W({color:e[n%e.length],side:2}));r.position.set(-16+n*6.5,15+n%3*3.5,-55-n*14),r.rotation.z=Math.PI/4,r.userData={baseX:r.position.x,baseY:r.position.y,phase:n*1.3},this.kites.push(r),this.root.add(r)}}buildSidewalkWalkers(){for(let e=0;e<10;e++){let t=e%2==0?-1:1,n=e%2==0?`customer1`:`customer2`,r=this.tex.loaded[n];if(!r)continue;let i=new H,a=new G(new cm(1.15,.85),new W({map:this.tex.loaded.shadow,transparent:!0,depthWrite:!1,opacity:.55}));a.rotation.x=-Math.PI/2,a.position.y=.03;let o=new G(new cm(1.85,1.85),new W({map:r,transparent:!0,alphaTest:.12,side:2}));o.position.y=.92,t===1&&(o.scale.x=-1),i.add(a,o);let s=t*(X.ROAD_WIDTH/2+1.05+e%2*.45);i.position.set(s,.2,-e*13-8),i.userData={speed:e%3==0?1.8:-1.4,phase:e*1.3,quad:o},this.walkers.push(i),this.root.add(i)}}buildRainSystem(){let e=new Float32Array(3900);for(let t=0;t<650;t++){let n=(Math.random()-.5)*24,r=Math.random()*18,i=8-Math.random()*85;e[t*6]=n,e[t*6+1]=r,e[t*6+2]=i,e[t*6+3]=n-.12,e[t*6+4]=r-.95,e[t*6+5]=i}let t=new _l;t.setAttribute(`position`,new el(e,3)),this.rainMat=new rp({color:`#d2e8ff`,transparent:!0,opacity:0,depthWrite:!1}),this.rainLines=new hp(t,this.rainMat),this.rainLines.visible=!1,this.root.add(this.rainLines)}getVisibleShopAnchor(){let e=this.leftBays.filter(e=>e.position.z<-8&&e.position.z>-42);if(!e.length)return null;let t=e[Math.floor(Math.random()*e.length)];return new B(X.BUILDING_X_LEFT+1.8,3.8,t.position.z)}update(e,t,n,r){let i=t*e;this.scrollDist+=i,this.tex.loaded.roadCobble&&(this.tex.loaded.roadCobble.offset.y=this.scrollDist/2.8%1),this.tex.loaded.roadBump&&(this.tex.loaded.roadBump.offset.y=this.scrollDist/2.8%1),this.tex.loaded.sidewalk&&(this.tex.loaded.sidewalk.offset.y=this.scrollDist/4%1),this.dashGroup.position.z=this.scrollDist%this.dashSpacing;for(let e of this.leftBays)e.position.z+=i,e.position.z>22&&(e.position.z-=180);for(let e of this.rightBays)e.position.z+=i,e.position.z>22&&(e.position.z-=180);for(let e of this.overheadRows)e.position.z+=i,e.position.z>18&&(e.position.z-=165);for(let e of this.kites)e.visible=this.themeId!==`nehru_place`,e.position.x=e.userData.baseX+Math.sin(n*.65+e.userData.phase)*2.2,e.position.y=e.userData.baseY+Math.cos(n*.9+e.userData.phase)*.9,e.rotation.z=Math.PI/4+Math.sin(n*1.4+e.userData.phase)*.16;for(let n of this.walkers)n.position.z+=(t+n.userData.speed)*e,n.userData.phase+=e*7,n.position.y=.2+Math.abs(Math.sin(n.userData.phase))*.08,n.userData.quad.rotation.z=Math.sin(n.userData.phase)*.04,n.position.z>16&&(n.position.z-=130);if(this.rainWeight=R.lerp(this.rainWeight,r,Math.min(1,e*1.4)),this.skyUniforms.uRain.value=this.rainWeight,this.roadMat.roughness=R.lerp(.85,.2,this.rainWeight),this.roadMat.metalness=R.lerp(.04,.28,this.rainWeight),this.roadMat.color.set(this.baseRoadHex||`#f2e4d2`).lerp(new U(`#95a3b3`),this.rainWeight*.65),this.rainLines.visible=this.rainWeight>.04,this.rainLines.visible){this.rainMat.opacity=this.rainWeight*.58;let t=this.rainLines.geometry.attributes.position.array;for(let n=0;n<t.length;n+=6)if(t[n+1]-=32*e,t[n+4]-=32*e,t[n+2]+=i*.7,t[n+5]+=i*.7,t[n+1]<0){let e=(Math.random()-.5)*24,r=14+Math.random()*6,i=8-Math.random()*82;t[n]=e,t[n+1]=r,t[n+2]=i,t[n+3]=e-.14,t[n+4]=r-.95,t[n+5]=i}this.rainLines.geometry.attributes.position.needsUpdate=!0}}},h9=class{constructor(e){this.tex=e;let t=X.TRUCK_HEIGHT,n=t-.82,r=Math.hypot(5.2,t);this.shared={tireMat:new q({color:`#1f2024`,roughness:.88}),rimMat:new q({color:`#f2b824`,metalness:.35,roughness:.4}),chromeMat:new q({color:`#d8e0e8`,metalness:.85,roughness:.2}),darkSteel:new q({color:`#2b303a`,metalness:.5,roughness:.5}),glassMat:new q({color:`#1b3550`,metalness:.35,roughness:.15}),headlightMat:new W({color:`#fff7c2`}),beamMat:new W({color:`#fff3a8`,transparent:!0,opacity:.18,side:2,depthWrite:!1}),woodRoofMat:new q({map:e.loaded.woodWarm,roughness:.78}),woodDarkMat:new q({map:e.loaded.woodDark,roughness:.82}),marigoldA:new q({color:`#ff8c00`,roughness:.5}),marigoldB:new q({color:`#ffd000`,roughness:.5}),shadowTruck:new W({map:e.loaded.shadow,transparent:!0,depthWrite:!1,opacity:.72}),shadowCart:new W({map:e.loaded.shadow,transparent:!0,depthWrite:!1,opacity:.65}),chevMat:new W({color:`#ffdf5e`}),redMat:new W({color:`#e63946`}),glowMat:new W({color:`#5eff88`}),greenFrame:new q({color:`#1b6e35`,metalness:.4,roughness:.5}),handleMat:new q({color:`#e67e22`,roughness:.6}),wheelMat:new q({color:`#262626`,roughness:.8}),chaatA:new q({color:`#e88b1a`,roughness:.7}),chaatB:new q({color:`#d63e22`,roughness:.7}),matkaMat:new q({color:`#b04e2a`,roughness:.8}),fruitMats:[`#f4c430`,`#d93829`,`#2e8b3a`,`#ff8c00`].map(e=>new q({color:e,roughness:.45})),kadhaiMat:new q({color:`#d49a2a`,metalness:.65,roughness:.3}),jalebiMat:new q({color:`#ff6d00`,emissive:`#ff5500`,emissiveIntensity:.2,roughness:.25}),tiffinOrange:new q({color:`#ff9f1c`,roughness:.4}),potholeWet:new q({map:e.loaded.potholeWet||e.loaded.potholeDry,transparent:!0,alphaTest:.05,roughness:.12,metalness:.35,polygonOffset:!0,polygonOffsetFactor:-2}),potholeDry:new q({map:e.loaded.potholeDry,transparent:!0,alphaTest:.05,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}),coneBase:new q({color:`#242424`,roughness:.8}),coneBody:new q({color:`#ff6600`,roughness:.4}),coneBand:new W({color:`#ffffff`})},this.truckMats={};for(let t of[`red`,`blue`]){let n=t===`red`,r=new q({map:n?e.loaded.truckSideRed:e.loaded.truckSideBlue,roughness:.62}),i=new q({map:n?e.loaded.truckRearRed:e.loaded.truckRearBlue,roughness:.58}),a=new q({color:n?`#c93322`:`#f2b824`,roughness:.45,metalness:.12}),o=new q({color:n?`#1f8a82`:`#1b5eb0`,roughness:.5});this.truckMats[t]={cabMat:a,cabTrimMat:o,cargoParked:[r,r,this.shared.woodRoofMat,this.shared.darkSteel,i,a],cargoMoving:[r,r,this.shared.woodRoofMat,this.shared.darkSteel,a,i]}}this.cartMats=c8.map(t=>({deck:new q({map:e.loaded.woodWarm,color:t.deck,roughness:.62}),rim:new q({color:t.rim,roughness:.5}),skirt:new q({map:e.makeCartSkirtTexture(t.skirt,t.rim),transparent:!0,alphaTest:.25,side:2,roughness:.72}),sign:new q({map:e.makeCartSignTexture(t.label),roughness:.48})})),this.bannerMats=new Map,this.geo={truckShadowPlain:new cm(3.01,12.200000000000001),truckShadowRamp:new cm(3.01,14.9),chassis:new K(2.0799999999999996,.34,11),cargo:new K(2.26,n,8.4),roofDeck:new K(2.3,.1,8.44),roofRail:new K(.08,.18,8.4),cab:new K(2.1399999999999997,1.85,2.55),crown:new K(2.1799999999999997,.24,2.65),wind:new K(1.9199999999999997,.68,.12),bumper:new K(2.32,.28,.22),light:new im(.16,.16,.12,8),beam:new am(.95,4.2,10,1,!0),bead:new um(.1,6,5),tire:new im(.52,.52,.34,12),hub:new im(.28,.28,.37,8),rampDeck:new K(2.1199999999999997,.18,r),rampRail:new K(.1,.28,r),rampLip:new K(2.1599999999999997,.08,.32),rampBar:new K(1.3,.05,.28),cartShadow:new cm(2.68,4.1),cartDeck:new K(2.08,.16,3.5),cartRimSide:new K(.1,.12,3.5),cartRimEnd:new K(2.08,.12,.1),cartSkirtEnd:new cm(2.12,.44),cartSkirtSide:new cm(3.54,.44),cartSign:new K(1.42,.44,.06),cartFrame:new K(.08,.08,3.2),cartHandle:new im(.045,.045,.72,6),wheelRim:new dm(.48,.055,6,16),spoke:new im(.012,.012,.92,4),bowl:new im(.24,.16,.18,10),bowlFill:new um(.21,8,5,0,Math.PI*2,0,Math.PI*.5),matka:new um(.24,10,8),fruit:new um(.17,8,6),kadhai:new im(.55,.36,.26,12),jalebi:new dm(.28,.08,6,14),kettle:new im(.2,.28,.42,10),tiffin:new im(.12,.12,.34,8),bannerPole:new im(.055,.065,3.25,6),bannerBoard:new K(2.56,1.05,.1),bannerStrip:new K(2.48,.1,.12),potholeSmall:new cm(1.78,1.3884),potholeBig:new cm(2.25,2.25*.78),ripple:new lm(.18,.25,16),coneBase:new K(.46,.07,.46),coneBody:new am(.19,.68,10),coneBand:new im(.085,.125,.14,10)}}getBannerMat(e,t){let n=`${e}_${t}`,r=this.bannerMats.get(n);return r||(r=new q({map:this.tex.makeBannerTexture(e,t),roughness:.5}),this.bannerMats.set(n,r)),r}createTruck({lane:e,z:t,scheme:n=`red`,hasRamp:r=!1,moving:i=!1}){let a=new H,o=X.TRUCK_HEIGHT,s=this.truckMats[n]||this.truckMats.red,c=new G(r?this.geo.truckShadowRamp:this.geo.truckShadowPlain,this.shared.shadowTruck);c.rotation.x=-Math.PI/2,c.position.set(0,.02,r?1.4:0),a.add(c);let l=new G(this.geo.chassis,this.shared.darkSteel);l.position.set(0,.64,0),a.add(l);let u=o-.82,d=i?-1.4:1.4,f=new G(this.geo.cargo,i?s.cargoMoving:s.cargoParked);f.position.set(0,.82+u/2,d),a.add(f);let p=new G(this.geo.roofDeck,this.shared.woodRoofMat);p.position.set(0,o-.04,d),a.add(p);for(let e of[-1.13+.06,1.13-.06]){let t=new G(this.geo.roofRail,s.cabTrimMat);t.position.set(e,o+.08,d),a.add(t)}let m=i?1:-1,h=m*4.15,g=new G(this.geo.cab,s.cabMat);g.position.set(0,1.745,h),a.add(g);let _=new G(this.geo.crown,s.cabTrimMat);_.position.set(0,o-.1,h),a.add(_);let v=new G(this.geo.wind,this.shared.glassMat);v.position.set(0,2.08,h+m*1.26),a.add(v);let y=new G(this.geo.bumper,this.shared.chromeMat);y.position.set(0,.62,h+m*1.38),a.add(y);for(let e of[-.72,.72]){let t=new G(this.geo.light,this.shared.headlightMat);if(t.rotation.x=Math.PI/2,t.position.set(e,1.05,h+m*1.32),a.add(t),i){let t=new G(this.geo.beam,this.shared.beamMat);t.rotation.x=-Math.PI/2,t.position.set(e,.95,h+m*3.4),a.add(t)}}if(!i)for(let e=0;e<9;e++){let t=e/8*2-1,n=Math.sin(e/8*Math.PI)*.24,r=new G(this.geo.bead,e%2?this.shared.marigoldA:this.shared.marigoldB);r.position.set(t*.94,.92-n,5.76),a.add(r)}let b=[];for(let e of[-3.8,3.3])for(let t of[-1.13+.08,1.13-.08]){let n=new H,r=new G(this.geo.tire,this.shared.tireMat);r.rotation.z=Math.PI/2;let i=new G(this.geo.hub,this.shared.rimMat);i.rotation.z=Math.PI/2,n.add(r,i),n.position.set(t,.52,e),a.add(n),b.push(n)}let x=r?5.2:0;if(r){let e=Math.atan2(o,x),t=new G(this.geo.rampDeck,this.shared.woodDarkMat);t.rotation.x=e,t.position.set(0,o/2,5.7+x/2),a.add(t);for(let t of[-1.13+.08,1.13-.08]){let n=new G(this.geo.rampRail,this.shared.darkSteel);n.rotation.x=e,n.position.set(t,o/2+.08,5.7+x/2),a.add(n)}let n=new G(this.geo.rampLip,this.shared.glowMat);n.position.set(0,.06,5.7+x-.08),a.add(n);for(let t=0;t<4;t++){let n=.16+t*.23,r=new G(this.geo.rampBar,t%2==0?this.shared.chevMat:this.shared.redMat);r.rotation.x=e,r.position.set(0,o*n+.1,5.7+x*(1-n)),a.add(r)}}return a.position.set(X.LANES[e],0,t),{type:`truck`,mesh:a,lane:e,z:t,halfLen:5.7,rampLen:x,roofY:o,hasRamp:r,moving:i,extraSpeed:i?11.5:0,wheels:b,hit:!1,honked:!1}}createCart({lane:e,z:t,variantIdx:n=0}){let r=n%c8.length,i=c8[r],a=this.cartMats[r],o=new H,s=X.CART_HEIGHT,c=new G(this.geo.cartShadow,this.shared.shadowCart);c.rotation.x=-Math.PI/2,c.position.y=.02,o.add(c);let l=new G(this.geo.cartDeck,a.deck);l.position.set(0,s-.08,0),o.add(l);for(let e of[-.99,.99]){let t=new G(this.geo.cartRimSide,a.rim);t.position.set(e,s+.06-.02,0),o.add(t)}for(let e of[-1.7,1.7]){let t=new G(this.geo.cartRimEnd,a.rim);t.position.set(0,s+.06-.02,e),o.add(t)}let u=new G(this.geo.cartSkirtEnd,a.skirt);u.position.set(0,s-.34,1.77),o.add(u);let d=new G(this.geo.cartSkirtEnd,a.skirt);d.rotation.y=Math.PI,d.position.set(0,s-.34,-1.77),o.add(d);for(let e of[-1,1]){let t=new G(this.geo.cartSkirtSide,a.skirt);t.rotation.y=e*Math.PI/2,t.position.set(e*1.06,s-.34,0),o.add(t)}let f=new G(this.geo.cartSign,a.sign);f.position.set(0,s-.42,1.83),o.add(f);for(let e of[-1.04+.2,1.04-.2]){let t=new G(this.geo.cartFrame,this.shared.greenFrame);t.position.set(e,.48,0),o.add(t);let n=new G(this.geo.cartHandle,this.shared.handleMat);n.rotation.x=Math.PI/2,n.position.set(e,s-.08,-2.09),o.add(n)}for(let e of[-.95,.95])for(let t of[-.98,.98]){let n=new H,r=new G(this.geo.wheelRim,this.shared.wheelMat);r.rotation.y=Math.PI/2,n.add(r);for(let e=0;e<4;e++){let t=new G(this.geo.spoke,this.shared.chromeMat);t.rotation.x=e*Math.PI/4,n.add(t)}n.position.set(t,.5,e),o.add(n)}let p=new H;if(i.propType===`chaat`||i.propType===`golgappa`){for(let e=0;e<4;e++){let t=new G(this.geo.bowl,this.shared.chromeMat);t.position.set(-.55+e%2*1.1,s+.12,-.8+Math.floor(e/2)*1.4),p.add(t);let n=new G(this.geo.bowlFill,e%2?this.shared.chaatA:this.shared.chaatB);n.position.set(t.position.x,s+.18,t.position.z),p.add(n)}let e=new G(this.geo.matka,this.shared.matkaMat);e.position.set(.05,s+.24,-.2),p.add(e)}else if(i.propType===`fruit`)for(let e=0;e<8;e++){let t=new G(this.geo.fruit,this.shared.fruitMats[e%this.shared.fruitMats.length]);t.position.set(-.62+e%4*.42,s+.17+(e>=4?.14:0),-.7+Math.floor(e/4)*.85),p.add(t)}else if(i.propType===`jalebi`){let e=new G(this.geo.kadhai,this.shared.kadhaiMat);e.position.set(0,s+.15,-.2),p.add(e);let t=new G(this.geo.jalebi,this.shared.jalebiMat);t.rotation.x=Math.PI/2,t.position.set(0,s+.3,-.2),p.add(t)}else{let e=new G(this.geo.kettle,this.shared.chromeMat);e.position.set(-.4,s+.24,-.4),p.add(e);for(let e=0;e<5;e++){let t=new G(this.geo.tiffin,e%2?this.shared.chromeMat:this.shared.tiffinOrange);t.position.set(.45,s+.2,-.9+e*.42),p.add(t)}}return o.add(p),o.position.set(X.LANES[e],0,t),{type:`cart`,mesh:o,props:p,lane:e,z:t,halfLen:1.75,roofY:s,hit:!1,rolled:!1,smashed:!1,smashTime:0}}createBanner({lane:e,z:t,text:n,color:r}){let i=new H;for(let e of[-1.24,1.24]){let t=new G(this.geo.bannerPole,this.shared.darkSteel);t.position.set(e,1.62,0),i.add(t)}let a=new G(this.geo.bannerBoard,this.getBannerMat(n,r));a.position.set(0,X.BANNER_BOTTOM+.58,0),i.add(a);let o=new G(this.geo.bannerStrip,this.shared.chevMat);return o.position.set(0,X.BANNER_BOTTOM+.05,0),i.add(o),i.position.set(X.LANES[e],0,t),{type:`banner`,mesh:i,lane:e,z:t,halfLen:.45,bottomY:X.BANNER_BOTTOM,topY:X.BANNER_BOTTOM+1.15,hit:!1}}createPothole({lane:e,z:t,kind:n=`dry`}){let r=new H,i=n===`wet`&&this.tex.loaded.potholeWet,a=n===`big`,o=new G(a?this.geo.potholeBig:this.geo.potholeSmall,i?this.shared.potholeWet:this.shared.potholeDry);o.rotation.x=-Math.PI/2,o.position.y=.028,r.add(o);let s=null;if(i&&(s=new G(this.geo.ripple,new W({color:`#e6f4ff`,transparent:!0,opacity:.55,side:2})),s.rotation.x=-Math.PI/2,s.position.y=.036,r.add(s)),a){let e=new H,t=new G(this.geo.coneBase,this.shared.coneBase);t.position.y=.035;let n=new G(this.geo.coneBody,this.shared.coneBody);n.position.y=.4;let i=new G(this.geo.coneBand,this.shared.coneBand);i.position.y=.44,e.add(t,n,i),e.position.set(.76,0,-.15),e.rotation.z=-.18,r.add(e)}return r.position.set(X.LANES[e],0,t),{type:`pothole`,kind:n,mesh:r,ripple:s,lane:e,z:t,halfLen:a?.95:.72,hit:!1}}},g9=[`run_1`,`run_2`,`run_3`,`run_4`,`run_5`],_9=class{constructor(e,t){this.scene=e,this.tex=t,this.root=new H,e.add(this.root),this.shadow=new G(new cm(1.65,1.3),new W({map:t.loaded.shadow,transparent:!0,depthWrite:!1,opacity:.72})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.03,e.add(this.shadow),this.pivot=new H,this.root.add(this.pivot);let n=new cm(1,1,16,22);this.uniforms={uTexA:{value:t.hero.run_2||null},uTexB:{value:t.hero.run_3||null},uBlend:{value:0},uFlipA:{value:0},uFlipB:{value:0},uAtlasCols:{value:1},uAtlasRows:{value:1},uFrameIdx:{value:0},uFrameIdxB:{value:0},uTime:{value:0},uRunPhase:{value:0},uRunAmp:{value:1},uTint:{value:new U(`#fff9ee`)},uHue:{value:0},uSat:{value:1},uBright:{value:1},uRimColor:{value:new U(`#ffd84d`)},uRimAmt:{value:0},uRainbow:{value:0},uGhost:{value:0}},this.mat=new th({transparent:!0,depthWrite:!0,side:2,uniforms:this.uniforms,vertexShader:`
        uniform float uTime;
        uniform float uRunPhase;
        uniform float uRunAmp;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          // Continuous 60fps 3D kinematic motion synced to exact 8-frame stride phase!
          float h = smoothstep(0.08, 0.85, uv.y);
          float side = (uv.x - 0.5) * 2.0;
          float limbZone = smoothstep(0.06, 0.68, uv.y) * (1.0 - smoothstep(0.74, 0.94, uv.y));
          // Opposite-side 3D Z-depth limb pumping (left/right swing toward & away from chase camera!)
          p.z += side * sin(uRunPhase) * 0.055 * uRunAmp * limbZone;
          // Rhythmic shoulder & hip lateral stride sway (feet stay planted!)
          p.x += sin(uRunPhase) * 0.022 * h * uRunAmp;
          // Subtle sprint wind ripple on headband tails, hair, hoodie & kurta hem
          float headZone = smoothstep(0.68, 0.95, uv.y);
          float hemZone = smoothstep(0.28, 0.48, uv.y) * (1.0 - smoothstep(0.48, 0.65, uv.y));
          p.x += sin(uTime * 16.0 + uv.y * 11.0) * 0.011 * headZone;
          p.z += cos(uTime * 14.0 + uv.x * 9.0) * 0.016 * (headZone + hemZone * 0.7 * uRunAmp);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uTexA;
        uniform sampler2D uTexB;
        uniform float uBlend;
        uniform float uFlipA;
        uniform float uFlipB;
        uniform float uAtlasCols;
        uniform float uAtlasRows;
        uniform float uFrameIdx;
        uniform float uFrameIdxB;
        uniform float uTime;
        uniform vec3 uTint;
        uniform float uHue;
        uniform float uSat;
        uniform float uBright;
        uniform vec3 uRimColor;
        uniform float uRimAmt;
        uniform float uRainbow;
        uniform float uGhost;
        varying vec2 vUv;

        vec3 shiftHue(vec3 col, float angle) {
          const vec3 k = vec3(0.57735, 0.57735, 0.57735);
          float cosA = cos(angle);
          return col * cosA + cross(k, col) * sin(angle) + k * dot(k, col) * (1.0 - cosA);
        }

        void main() {
          vec4 cA;
          vec4 cB;
          if (uAtlasCols > 1.5) {
            // 16-frame optical-flow atlas sampling + optional subtle trailing-edge micro-blend to next frame!
            vec2 localUv = clamp(vUv, 0.004, 0.996);
            float colA = mod(uFrameIdx, uAtlasCols);
            float rowA = floor(uFrameIdx / uAtlasCols);
            vec2 uvA = vec2(
              (colA + localUv.x) / uAtlasCols,
              (uAtlasRows - 1.0 - rowA + localUv.y) / uAtlasRows
            );
            cA = texture2D(uTexA, uvA);
            if (uBlend > 0.005) {
              float colB = mod(uFrameIdxB, uAtlasCols);
              float rowB = floor(uFrameIdxB / uAtlasCols);
              vec2 uvB = vec2(
                (colB + localUv.x) / uAtlasCols,
                (uAtlasRows - 1.0 - rowB + localUv.y) / uAtlasRows
              );
              cB = texture2D(uTexA, uvB);
            } else {
              cB = cA;
            }
          } else {
            vec2 uvA = vec2(mix(vUv.x, 1.0 - vUv.x, uFlipA), vUv.y);
            vec2 uvB = vec2(mix(vUv.x, 1.0 - vUv.x, uFlipB), vUv.y);
            cA = texture2D(uTexA, uvA);
            cB = texture2D(uTexB, uvB);
          }
          vec3 rgb = mix(cA.rgb * cA.a, cB.rgb * cB.a, uBlend);
          float a = mix(cA.a, cB.a, uBlend);
          if (a < 0.14) discard;
          vec3 col = rgb / max(a, 0.001);

          // Apply equipped Outfit & Character color styling
          float angle = uHue + (uRainbow > 0.5 ? uTime * 2.2 : 0.0);
          if (abs(angle) > 0.001) {
            col = shiftHue(col, angle);
          }
          float luma = dot(col, vec3(0.299, 0.587, 0.114));
          col = mix(vec3(luma), col, uSat) * uBright;

          // Stylish outfit rim glow
          if (uRimAmt > 0.01) {
            vec3 rim = uRainbow > 0.5
              ? 0.55 + 0.45 * cos(uTime * 3.5 + vUv.y * 5.0 + vec3(0.0, 2.09, 4.18))
              : uRimColor;
            float edge = smoothstep(0.32, 0.92, abs(vUv.x - 0.5) * 2.0);
            col += rim * edge * uRimAmt * 0.55;
          }

          vec3 outCol = clamp(col, 0.0, 1.5) * uTint;
          float outAlpha = a;
          if (uGhost > 0.01) {
            vec3 spectral = vec3(0.42, 0.88, 1.0);
            float pulse = 0.24 + 0.08 * sin(uTime * 10.0 + vUv.y * 8.0);
            outCol = mix(outCol, spectral * 1.15, uGhost * 0.65);
            outAlpha = a * mix(1.0, pulse, uGhost);
          }
          gl_FragColor = vec4(outCol, outAlpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),this.quad=new G(n,this.mat);let r=c9.run_2.bb[3]-c9.run_2.bb[1];this.pxToWorld=2.04/r,this.fullSize=512*this.pxToWorld,this.quad.scale.set(this.fullSize,this.fullSize,1),this.pivot.add(this.quad),this.dustPuffs=[];let i=new um(.14,7,6),a=new W({color:`#e8d2b0`,transparent:!0,opacity:.65,depthWrite:!1});for(let t=0;t<10;t++){let t=new G(i,a.clone());t.visible=!1,e.add(t),this.dustPuffs.push({mesh:t,life:0,vx:0,vy:0})}this.lastStepIdx=-1,this.shieldMesh=new G(new um(1.2,22,16),new q({color:`#ffd54f`,emissive:`#ff9900`,emissiveIntensity:.4,transparent:!0,opacity:.28,roughness:.12,depthWrite:!1})),this.shieldMesh.position.y=1.02,this.shieldMesh.visible=!1,this.root.add(this.shieldMesh),this.boostRing=new G(new dm(.95,.08,10,24),new W({color:`#ffe066`,transparent:!0,opacity:.85})),this.boostRing.rotation.x=Math.PI/2,this.boostRing.position.y=.22,this.boostRing.visible=!1,this.root.add(this.boostRing),this.toyHorse=this.buildToyHorse(),this.toyHorse.visible=!1,this.root.add(this.toyHorse),this.flyHalo=new G(new dm(1.05,.065,10,30),new W({color:`#ff4d6d`,transparent:!0,opacity:.78})),this.flyHalo.rotation.x=Math.PI/2,this.flyHalo.position.set(0,.08,0),this.flyHalo.visible=!1,this.root.add(this.flyHalo),this.concertGroup=this.buildConcertRig(),this.concertGroup.visible=!1,this.root.add(this.concertGroup),this.runFloat=0,this.charScale=1,this.bankMult=1,this.customSpriteKey=null,this.customSpritePrefix=null,this.baseRimAmt=0,this.baseRainbow=0,this.horseSwapMix=0,this._dayTint=new U(`#fff9ee`),this._rainTint=new U(`#dbe8f5`)}buildToyHorse(){let e=new H,t=new q({color:`#ff2e4c`,roughness:.24,metalness:.08}),n=new q({color:`#ffd84d`,roughness:.28,metalness:.06}),r=new q({color:`#2563eb`,roughness:.3,metalness:.1}),i=new q({color:`#38bdf8`,emissive:`#0ea5e9`,emissiveIntensity:.35,roughness:.2}),a=new q({color:`#ffffff`,roughness:.25}),o=new q({color:`#111827`,roughness:.2}),s=new q({color:`#ff66b2`,roughness:.3}),c=new G(new rm(.36,.82,10,16),t);c.rotation.x=Math.PI/2,c.position.set(0,.45,0),e.add(c);let l=new G(new K(.54,.14,.56),r);l.position.set(0,.78,.04),e.add(l);let u=new G(new K(.58,.05,.6),n);u.position.set(0,.73,.04),e.add(u);let d=new G(new im(.18,.25,.62,12),t);d.position.set(0,.82,-.52),d.rotation.x=.42,e.add(d);let f=new H;f.position.set(0,1.12,-.72),e.add(f);let p=new G(new um(.27,14,12),t);p.scale.set(.88,.95,1.25),f.add(p);let m=new G(new um(.19,12,10),n);m.position.set(0,-.05,-.26),m.scale.set(.92,.82,1),f.add(m);for(let e of[-1,1]){let t=new G(new am(.08,.22,8),n);t.position.set(e*.14,.25,.04),t.rotation.z=-e*.25,f.add(t);let r=new G(new um(.085,10,10),a);r.position.set(e*.19,.08,-.14),f.add(r);let i=new G(new um(.045,8,8),o);i.position.set(e*.23,.08,-.2),f.add(i)}let h=new H,g=new G(new K(.52,.05,.08),o);g.position.set(0,.1,-.26),h.add(g);for(let e of[-1,1]){let t=new G(new K(.19,.11,.07),o);t.position.set(e*.14,.07,-.28),h.add(t);let n=new G(new K(.05,.03,.08),a);n.position.set(e*.14-.03,.09,-.29),h.add(n)}h.visible=!1,f.add(h),this.horseShades=h;let _=new G(new im(.04,.04,.72,10),i);_.rotation.z=Math.PI/2,_.position.set(0,.96,-.56),e.add(_);for(let t of[-1,1]){let r=new G(new um(.068,8,8),n);r.position.set(t*.37,.96,-.56),e.add(r)}let v=[`#facc15`,`#22d3ee`,`#ec4899`,`#a3e635`,`#f97316`];for(let t=0;t<5;t++){let n=new G(new am(.085,.22,6),new q({color:v[t],roughness:.3}));n.position.set(0,1.24-t*.12,-.56+t*.1),n.rotation.x=.7,e.add(n)}let y=new H;y.position.set(0,.56,.62);let b=new G(new am(.14,.48,8),s);b.rotation.x=Math.PI*.72,b.position.set(0,-.05,.22),y.add(b);let x=new G(new um(.11,8,8),n);x.position.set(0,-.18,.38),y.add(x),e.add(y),this.horseTail=y;for(let[r,i,a]of[[-.22,.14,-.42],[.22,.14,-.42],[-.22,.14,.42],[.22,.14,.42]]){let o=new G(new im(.08,.095,.46,10),t);o.position.set(r,i,a),e.add(o);let s=new G(new im(.098,.1,.1,10),n);s.position.set(r,i-.22,a),e.add(s)}for(let t of[-1,1]){let r=new G(new dm(.92,.055,8,20,Math.PI*.56),n);r.rotation.y=Math.PI/2,r.rotation.z=Math.PI*1.22,r.position.set(t*.26,.76,0),e.add(r)}let S=new K(.62,.05,.36),C=new q({color:`#fde047`,emissive:`#f59e0b`,emissiveIntensity:.4,roughness:.2}),w=new H;w.position.set(-.34,.55,-.04);let T=new G(S,C);T.position.x=-.32,w.add(T),e.add(w),this.horseWingL=w;let E=new H;E.position.set(.34,.55,-.04);let D=new G(S,C);D.position.x=.32,E.add(D),e.add(E),this.horseWingR=E;let O=new G(new dm(.68,.06,8,24),new W({color:`#38bdf8`,transparent:!0,opacity:.82}));return O.rotation.x=Math.PI/2,O.position.set(0,-.14,0),e.add(O),this.horseRing=O,e}buildConcertRig(){let e=new H,t=new G(new am(2.1,6.2,22,1,!0),new W({color:`#f472b6`,transparent:!0,opacity:.17,side:2,depthWrite:!1}));t.position.set(0,3.1,0),e.add(t),this.concertSpot=t,this.concertWaves=[];let n=[`#f43f5e`,`#facc15`,`#c084fc`];for(let t=0;t<3;t++){let r=new G(new dm(1,.08,8,28),new W({color:n[t],transparent:!0,opacity:.85,depthWrite:!1}));r.rotation.x=Math.PI/2,r.position.y=.25,e.add(r),this.concertWaves.push(r)}this.concertOrbs=[];let r=new sm(.18,0);for(let t=0;t<6;t++){let n=new G(r,new W({color:t%2==0?`#fde047`:`#f43f5e`}));e.add(n),this.concertOrbs.push(n)}return e}applyStyle(e,t){let n=e||{hue:0,sat:1,bright:1,rim:`#ffd84d`,rimAmt:0,rainbow:!1},r=t||{scale:1,hueOffset:0,satMult:1,stats:{}};this.uniforms.uHue.value=(n.hue||0)+(r.hueOffset||0),this.uniforms.uSat.value=(n.sat||1)*(r.satMult||1),this.uniforms.uBright.value=n.bright||1,this.uniforms.uRimColor.value.set(n.rim||`#ffd84d`),this.baseRimAmt=n.rimAmt||0,this.baseRainbow=+!!n.rainbow,this.uniforms.uRimAmt.value=this.baseRimAmt,this.uniforms.uRainbow.value=this.baseRainbow,this.charScale=r.scale||1,this.bankMult=r.stats&&r.stats.bankMult||1,this.customSpriteKey=r.spriteKey||null,this.customSpritePrefix=r.spritePrefix||null}resolveCustomPose(e){let t=this.customSpritePrefix;return t?e===`slide`?this.tex.hero[`${t}_slide`]?`${t}_slide`:this.customSpriteKey:e===`jump`||e===`fall`||e.startsWith(`roll`)||e===`hit`?this.tex.hero[`${t}_jump`]?`${t}_jump`:this.customSpriteKey:e===`run_1`||e===`run_3`||e===`run_5`||e===`lean_left`||e===`steal`?this.tex.hero[`${t}_run_1`]?`${t}_run_1`:this.customSpriteKey:e===`run_2`||e===`run_4`||e===`lean_right`?this.tex.hero[`${t}_run_2`]?`${t}_run_2`:this.customSpriteKey:this.tex.hero[`${t}_run_1`]?`${t}_run_1`:this.customSpriteKey:e}setVisible(e){this.root.visible=e,this.shadow.visible=e}setAtlasFrame(e,t,n=t,r=0){let i=this.tex.hero[e];if(!i)return!1;let a=c9[e]||{bb:[110,32,402,483],atlas:[4,4]},o=a.atlas&&a.atlas[0]||4,s=a.atlas&&a.atlas[1]||4,c=o*s;this.uniforms.uTexA.value=i,this.uniforms.uTexB.value=i,this.uniforms.uBlend.value=r,this.uniforms.uFlipA.value=0,this.uniforms.uFlipB.value=0,this.uniforms.uAtlasCols.value=o,this.uniforms.uAtlasRows.value=s,this.uniforms.uFrameIdx.value=(Math.floor(t)%c+c)%c,this.uniforms.uFrameIdxB.value=(Math.floor(n)%c+c)%c;let l=a.bb[3]-256;return this.quad.position.set(0,l*this.pxToWorld,0),!0}setFramePair(e,t,n){this.uniforms.uAtlasCols.value=1,this.uniforms.uAtlasRows.value=1,this.uniforms.uFrameIdx.value=0,this.customSpritePrefix?(e=this.resolveCustomPose(e),t=this.resolveCustomPose(t),e===t&&(n=0)):this.customSpriteKey&&this.tex.hero[this.customSpriteKey]&&(e=this.customSpriteKey,t=this.customSpriteKey,n=0);let r=c9[e]||c9.run_2,i=c9[t]||r,a=this.tex.hero[e]||this.tex.hero.run_2,o=this.tex.hero[t]||a;if(!a)return;this.uniforms.uTexA.value=a,this.uniforms.uTexB.value=o,this.uniforms.uBlend.value=n,this.uniforms.uFlipA.value=+!!r.flipX,this.uniforms.uFlipB.value=+!!i.flipX;let s=(r.bb[0]+r.bb[2])*.5,c=(i.bb[0]+i.bb[2])*.5,l=r.flipX?s-256:256-s,u=i.flipX?c-256:256-c,d=r.bb[3]-256,f=i.bb[3]-256,p=R.lerp(l,u,n),m=R.lerp(d,f,n);this.quad.position.set(p*this.pxToWorld,m*this.pxToWorld,0)}spawnDust(e,t,n=0){let r=this.dustPuffs.find(e=>e.life<=0);r&&(r.life=.36,r.mesh.visible=!0,r.mesh.position.set(e+n*.24+(Math.random()-.5)*.14,t+.12,.25),r.mesh.scale.setScalar(.65),r.vx=n*.8+(Math.random()-.5)*.7,r.vy=.85+Math.random()*.55)}update(e,t,n){this.uniforms.uTime.value=t,this.uniforms.uTint.value.lerp(e.rainActive?this._rainTint:this._dayTint,Math.min(1,n*3));let r=e.ult>0&&e.horseFlight,i=e.ult>0&&e.concertMode,a=+(e.ult>0&&!r&&!i);if(this.uniforms.uGhost.value=R.lerp(this.uniforms.uGhost.value,a,Math.min(1,n*7)),this.mat.depthWrite=this.uniforms.uGhost.value<.2,this.uniforms.uRimAmt.value=r||i?.48:this.baseRimAmt,this.uniforms.uRainbow.value=r||i?1:this.baseRainbow,this.concertGroup.visible=i,i){this.concertSpot.rotation.y=t*1.8,this.concertSpot.material.opacity=.14+Math.sin(t*12)*.05;for(let e=0;e<this.concertWaves.length;e++){let n=(t*1.35+e/this.concertWaves.length)%1,r=.9+n*6.4,i=this.concertWaves[e];i.scale.set(r,r,1),i.position.y=.2+n*.9,i.material.opacity=(1-n)*.85}for(let e=0;e<this.concertOrbs.length;e++){let n=t*4.5+e/this.concertOrbs.length*Math.PI*2,r=this.concertOrbs[e];r.position.set(Math.cos(n)*1.35,1.05+Math.sin(t*6+e)*.55,Math.sin(n)*1.15),r.rotation.y=t*5,r.rotation.x=t*4}}this.pivot.visible=!(e.inv>0&&Math.floor(t*18)%2==1&&!e.over),this.pivot.rotation.set(0,0,0),this.pivot.position.set(0,0,0),this.uniforms.uRunAmp.value=.25;let o=0;if(!e.playing){this.setVisible(!1);return}if(this.setVisible(!0),r){this.toyHorse.visible=!1,this.flyHalo.visible=!0;let n=e.horseTrick||`disco_spin`,r=R.clamp((e.x-e.targetX)*.14*this.bankMult,-.34,.34),i=0,a=Math.sin(t*6.5)*.05,s=Math.sin(t*4.2)*.12,c=r+Math.sin(t*7.5)*.07,l=1.28,u=0;if(n===`handstand`)i=Math.floor(t*6.5)%2==0?4:5,c=r+Math.sin(t*11)*.11,s=Math.sin(t*6)*.16,o=Math.sin(t*9)*.14;else if(n===`headbang`)i=Math.floor(t*9)%2==0?0:3,o=Math.abs(Math.sin(t*14))*.18,u=Math.sin(t*14)*.06,c=r+Math.sin(t*14)*.08;else if(n===`rodeo_buck`)i=Math.floor(t*7)%2==0?6:1,o=Math.abs(Math.sin(t*12))*.28,u=Math.sin(t*12)*.08,l=1.32+Math.sin(t*12)*.04;else if(n===`diva_tilt`)i=Math.floor(t*3.8)%2==0?2:7,c=r+Math.sin(t*4.8)*.15,s=Math.sin(t*4)*.18,o=Math.sin(t*6.5)*.14;else{let e=[0,1,2,7];i=e[Math.floor(t*6.2)%e.length],c=r+Math.sin(t*9.5)*.11,s=Math.sin(t*7.2)*.16,o=Math.sin(t*8.5)*.16}this.setAtlasFrame(`kerry_horse_fly8`,i)||this.setFramePair(`jump`,`jump`,0),this.uniforms.uRunPhase.value=t*12,this.uniforms.uRunAmp.value=.85,this.pivot.position.set(0,.22,0),this.pivot.rotation.set(a,s,c),this.runSquash=u,this.flyScaleBoost=l,this.flyHalo.position.set(0,.12+o*.4,.1),this.flyHalo.rotation.z=t*6.5,this.flyHalo.scale.setScalar(1+Math.sin(t*16)*.12),this.flyHalo.material.color.setHex(n===`disco_spin`?0xfacc15:n===`handstand`?3718648:n===`rodeo_buck`?0xf97316:0xff4d6d)}else if(e.hitT>0)this.flyHalo.visible=!1,this.flyScaleBoost=1,this.toyHorse.visible=!1,this.horseSwapMix=0,this.setFramePair(`hit`,`hit`,0),this.pivot.rotation.z=Math.sin(t*32)*.08;else if(e.roll>0){this.toyHorse.visible=!1,this.horseSwapMix=0;let t=1-e.roll/X.ROLL_DURATION;if(t<.16)this.setFramePair(`fall`,`roll_1`,t/.16);else if(t<.65){let e=(t-.16)/.49;this.setFramePair(`roll_1`,`roll_2`,Math.min(1,e*1.4)),this.pivot.rotation.x=-e*Math.PI*2,o=Math.sin(e*Math.PI)*.35}else t<.85?this.setFramePair(`roll_2`,`roll_3`,(t-.65)/.2):this.setFramePair(`roll_3`,`roll_4`,(t-.85)/.15)}else if(e.steal>0)this.toyHorse.visible=!1,this.setFramePair(`steal`,`steal`,0),o=.08;else if(e.slide>0&&e.grounded)this.toyHorse.visible=!1,this.setFramePair(`slide`,`slide`,0),o=-.1,Math.random()<n*16&&this.spawnDust(e.x,e.y,(Math.random()-.5)*1.5);else if(!e.grounded){this.toyHorse.visible=!1;let t=R.clamp((2.5-e.vy)/14,0,1);if(this.setFramePair(`jump`,`run_5`,t),e.doubleSpin>0){let t=1-e.doubleSpin/.42;this.pivot.rotation.y=t*Math.PI*2,this.pivot.rotation.x=-Math.sin(t*Math.PI)*.45}}else if(Math.abs(e.targetX-e.x)>.55){this.toyHorse.visible=!1;let t=e.targetX<e.x?`lean_left`:`lean_right`,n=R.clamp(Math.abs(e.targetX-e.x)/1.4,.35,1);this.setFramePair(`run_3`,t,n)}else{this.toyHorse.visible=!1;let t=this.customSpritePrefix?`${this.customSpritePrefix}_run16`:`hero_run16`,r=!!this.tex.hero[t],i=R.clamp((e.speed-14)/26,0,1),a=26+i*14,s;if(this.runFloat+=n*a,r){let e=Math.floor(this.runFloat)%16,n=(e+1)%16,r=this.runFloat-Math.floor(this.runFloat),i=r>.72?(r-.72)/.28:0;this.setAtlasFrame(t,e,n,i),s=this.runFloat%16/16*Math.PI*2}else{let e=this.customSpritePrefix?[`run_1`,`run_2`]:g9,t=Math.floor(this.runFloat*.35)%e.length;this.setFramePair(e[t],e[t],0),s=this.runFloat*.35/e.length*Math.PI*2}this.uniforms.uRunPhase.value=s,this.uniforms.uRunAmp.value=1;let c=Math.sin(s*2-1.15);o=Math.max(0,c)*.16,this.pivot.rotation.y=Math.sin(s)*.15,this.pivot.rotation.z+=Math.cos(s)*.055,this.pivot.rotation.x=.07+i*.08+Math.max(0,c)*.04,this.runSquash=c*.045;let l=Math.floor(this.runFloat/8);l!==this.lastStepIdx&&(this.lastStepIdx=l,this.spawnDust(e.x,e.y,l%2==0?-1:1))}if(this.root.position.set(e.x,e.y+o,0),!r){this.flyHalo.visible=!1,this.flyScaleBoost=1;let t=R.clamp((e.x-e.targetX)*.12*this.bankMult,-.36,.36);this.pivot.rotation.z+=t}let s=e.squash-(this.runSquash||0);this.runSquash=0;let c=(this.charScale||1)*(this.flyScaleBoost||1);this.pivot.scale.set((1+s*.36)*c,(1-s*.42)*c,c);for(let t of this.dustPuffs){if(t.life<=0)continue;t.life-=n,t.mesh.position.x+=t.vx*n,t.mesh.position.y+=t.vy*n,t.mesh.position.z+=e.speed*n*.55;let r=.65+(.36-t.life)*2.4;t.mesh.scale.setScalar(r),t.mesh.material.opacity=Math.max(0,t.life/.36*.55),t.life<=0&&(t.mesh.visible=!1)}let l=Math.max(0,e.y-e.floorY),u=R.clamp(1-l/5.2,.34,1);if(this.shadow.position.set(e.x,e.floorY+.04,0),this.shadow.scale.set(u,u,1),this.shieldMesh.visible=e.shield,e.shield){this.shieldMesh.rotation.y=t*1.5;let e=1+Math.sin(t*5)*.04;this.shieldMesh.scale.set(e,e,e)}if(this.boostRing.visible=e.boost>0,e.boost>0){let e=1+Math.sin(t*18)*.14;this.boostRing.scale.set(e,e,1)}}},eS=class{constructor(e){this.tex=e,this.geo={phoneLarge:new cm(1.08,1.08),phoneRingLarge:new lm(.4536,.54,16),phoneBeacon:new cm(.95,.95),phoneRingBeacon:new lm(.95*.42,.475,16),custShadow:new cm(1.4,1.05),custQuad:new cm(2.05,2.05),rivalHalo:new lm(.72,1.02,20),rivalQuad:new cm(2.2,2.2),uncleShadow:new cm(1.65,1.2),uncleQuad:new cm(2.25,2.25),puRing:new dm(.64,.055,8,20),lassiTumbler:new im(.32,.23,.84,14),lassiMalai:new um(.31,12,8,0,Math.PI*2,0,Math.PI*.55),lassiStraw:new im(.032,.032,.55,6),lassiRose:new um(.055,6,5),lassiPista:new um(.048,6,5),magArch:new dm(.34,.11,8,16,Math.PI),magLeg:new im(.11,.11,.36,8),magTip:new im(.115,.115,.14,8),shieldGlass:new im(.22,.16,.48,10),shieldOrb:new um(.46,12,10),nimbuGlass:new im(.25,.18,.65,12),nimbuLemon:new im(.18,.18,.05,10)};let t=e.loaded.phoneMango;this.mat={phone:new W({map:t||null,color:t?`#ffffff`:`#ffca3a`,transparent:!0,alphaTest:.12,side:2}),phoneRing:new W({color:`#ffe570`,transparent:!0,opacity:.5,side:2,depthWrite:!1}),shadowCust:new W({map:e.loaded.shadow,transparent:!0,depthWrite:!1,opacity:.68}),shadowUncle:new W({map:e.loaded.shadow,transparent:!0,depthWrite:!1,opacity:.72}),customer1:new W({map:e.loaded.customer1,transparent:!0,alphaTest:.14,side:2}),customer2:new W({map:e.loaded.customer2,transparent:!0,alphaTest:.14,side:2}),rivalHalo:new W({color:`#5eff88`,transparent:!0,opacity:.85,side:2}),rival:new W({map:e.loaded.rivalThief,transparent:!0,alphaTest:.14,side:2}),uncle:new W({map:e.loaded.uncleChaser,transparent:!0,alphaTest:.14,side:2}),puRing:{lassi:new W({color:`#ffe066`,transparent:!0,opacity:.88}),magnet:new W({color:`#ff7b00`,transparent:!0,opacity:.88}),shield:new W({color:`#ffd166`,transparent:!0,opacity:.88}),nimbu:new W({color:`#b5f552`,transparent:!0,opacity:.88})},steel:new q({color:`#dde5ee`,metalness:.9,roughness:.16}),malai:new q({color:`#fffdf2`,roughness:.4}),straw:new q({color:`#ff6d00`,roughness:.35}),rose:new q({color:`#f04e7c`}),pista:new q({color:`#6ec445`}),jalebi:new q({color:`#ff7300`,emissive:`#ff4800`,emissiveIntensity:.35,roughness:.2}),magTip:new q({color:`#fff080`,emissive:`#ffd000`,emissiveIntensity:.5}),chaiGlass:new q({color:`#b86228`,roughness:.35}),shieldOrb:new q({color:`#ffd54f`,emissive:`#ffaa00`,emissiveIntensity:.35,transparent:!0,opacity:.42,roughness:.1}),nimbuGlass:new q({color:`#b8f25a`,emissive:`#76c92e`,emissiveIntensity:.25,transparent:!0,opacity:.88,roughness:.15}),lemon:new q({color:`#ffe63b`,roughness:.4})};let n=this.tex.getCached(`rival_2x_badge`,()=>{let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#15b846`,t.beginPath(),t.arc(128,128,104,0,Math.PI*2),t.fill(),t.lineWidth=14,t.strokeStyle=`#ffea70`,t.stroke(),t.font=`900 108px "Bungee", "Impact", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#ffffff`,t.fillText(`2X`,128,134);let n=new _p(e);return n.colorSpace=sn,n});this.mat.rivalBadge=new uu({map:n,transparent:!0})}createPhoneCoinVisual(e=!1){let t=new H,n=new G(e?this.geo.phoneBeacon:this.geo.phoneLarge,this.mat.phone);t.add(n);let r=new G(e?this.geo.phoneRingBeacon:this.geo.phoneRingLarge,this.mat.phoneRing);return r.position.z=-.04,t.add(r),t}createFloatingPhone(e,t,n=1.1){let r=new H,i=this.createPhoneCoinVisual(!1);return r.add(i),r.position.set(X.LANES[e],n,t),{type:`coin`,mesh:r,phone:i,lane:e,z:t,baseY:n,phase:Math.random()*6,collected:!1}}createCustomer(e,t){let n=new H,r=new G(this.geo.custShadow,this.mat.shadowCust);r.rotation.x=-Math.PI/2,r.position.y=.03,n.add(r);let i=new H,a=new G(this.geo.custQuad,Math.random()<.5?this.mat.customer1:this.mat.customer2);a.position.y=1.01,i.add(a),n.add(i);let o=this.createPhoneCoinVisual(!0);return o.position.set(0,2.55,0),n.add(o),n.position.set(X.LANES[e],0,t),{type:`customer`,mesh:n,body:i,phoneBeacon:o,lane:e,z:t,phase:Math.random()*6,stolen:!1,stolenTime:0}}createRivalThief(e,t){let n=new H,r=new G(this.geo.rivalHalo,this.mat.rivalHalo);r.rotation.x=-Math.PI/2,r.position.y=.04,n.add(r);let i=new H,a=new G(this.geo.rivalQuad,this.mat.rival);a.position.y=1.08,i.add(a),n.add(i);let o=new od(this.mat.rivalBadge);return o.scale.set(1.12,1.12,1),o.position.y=2.75,n.add(o),n.position.set(X.LANES[e],0,t),{type:`rival`,mesh:n,halo:r,badge:o,body:i,lane:e,z:t,triggered:!1}}createUncleChaser(e){let t=new H,n=new G(this.geo.uncleShadow,this.mat.shadowUncle);n.rotation.x=-Math.PI/2,n.position.y=.03,t.add(n);let r=new H,i=new G(this.geo.uncleQuad,this.mat.uncle);return i.position.y=1.1,r.add(i),t.add(r),t.visible=!1,e.add(t),{mesh:t,update(e,n,i,a){if(t.visible=i,!i)return;let o=a*16,s=Math.abs(Math.sin(o))*.22;t.position.set(e,s,n),r.rotation.z=Math.sin(o)*.1;let c=Math.cos(o*2)*.06;r.scale.set(1+c,1-c,1)}}}createPowerUp(e,t,n,r=1.28){let i=new H,a=new H;i.add(a);let o=new G(this.geo.puRing,this.mat.puRing[e]||this.mat.puRing.lassi);if(i.add(o),e===`lassi`){let e=new G(this.geo.lassiTumbler,this.mat.steel),t=new G(this.geo.lassiMalai,this.mat.malai);t.position.y=.41;let n=new G(this.geo.lassiStraw,this.mat.straw);n.position.set(.12,.58,0),n.rotation.z=-.26;let r=new G(this.geo.lassiRose,this.mat.rose);r.position.set(-.08,.65,.08);let i=new G(this.geo.lassiPista,this.mat.pista);i.position.set(.05,.67,-.06),a.add(e,t,n,r,i)}else if(e===`magnet`){let e=new G(this.geo.magArch,this.mat.jalebi);e.position.y=.1;for(let e of[-.34,.34]){let t=new G(this.geo.magLeg,this.mat.jalebi);t.position.set(e,-.08,0);let n=new G(this.geo.magTip,this.mat.magTip);n.position.set(e,-.3,0),a.add(t,n)}a.add(e)}else if(e===`shield`){let e=new G(this.geo.shieldGlass,this.mat.chaiGlass),t=new G(this.geo.shieldOrb,this.mat.shieldOrb);a.add(e,t)}else{let e=new G(this.geo.nimbuGlass,this.mat.nimbuGlass),t=new G(this.geo.nimbuLemon,this.mat.lemon);t.rotation.x=Math.PI/2,t.position.set(.2,.3,0),a.add(e,t)}return i.position.set(X.LANES[t],r,n),{type:`powerup`,kind:e,mesh:i,spin:a,ring:o,lane:t,z:n,baseY:r,phase:Math.random()*6,collected:!1}}},tS=e=>e[Math.floor(Math.random()*e.length)],nS=class{constructor(e,t,n){this.scene=e,this.obstacles=t,this.chars=n,this.crowdScale=1,this.reset()}setCrowdScale(e){this.crowdScale=e||1}reset(){this.nextZ=-38,this.chunkCount=0,this.lastRivalDist=0,this.lastPowerupDist=0,this.lastPattern=``}spawnCustomerChain(e,t,n,r,i=5){let a=Math.max(1,Math.round(r*(this.crowdScale||1))),o=i/Math.max(.65,Math.min(1.15,this.crowdScale||1));for(let r=0;r<a;r++){let i=this.chars.createCustomer(t,n-r*o);this.scene.add(i.mesh),e.push(i)}}spawnPhoneArc(e,t,n,r,i=2.6,a=1.1,o=0){for(let s=0;s<r;s++){let c=r>1?s/(r-1):.5,l=a+Math.sin(c*Math.PI)*o,u=this.chars.createFloatingPhone(t,n-s*i,l);this.scene.add(u.mesh),e.push(u)}}addEntity(e,t){return this.scene.add(t.mesh),e.push(t),t}update(e,t,n){for(;this.nextZ>-X.VISIBLE_AHEAD;)this.spawnChunk(e,this.nextZ,t,n),this.nextZ-=X.CHUNK_LENGTH,this.chunkCount++}spawnChunk(e,t,n,r){let[i,a,o]=function(){let e=[0,1,2];for(let t=2;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}(),s=n<240?0:n<600?1:2,c=()=>r&&Math.random()<.72?`wet`:n>360&&Math.random()<.35?`big`:`dry`,l;if(this.chunkCount===0)l=`welcomeShowcase`;else if(this.chunkCount===1)l=`bazaarSprint`;else if(n-this.lastRivalDist>210&&n>80)l=`rivalHeist`,this.lastRivalDist=n;else{let e=[[`bazaarSprint`,`rampTruckRun`,`cartRollLane`,`bannerSlideLane`,`singlePotholeDodge`,`phoneHighway`],[`bazaarSprint`,`rampTruckRun`,`cartVaultTruck`,`truckSplitLane`,`bannerSlideLane`,`oncomingSingle`,`singlePotholeDodge`],[`rampTruckRun`,`doubleTruckRooftop`,`cartVaultTruck`,`oncomingSingle`,`truckSplitLane`,`bannerSlideLane`,`phoneHighway`]],t=e[s].filter(e=>e!==this.lastPattern);l=tS(t.length?t:e[s])}this.lastPattern=l;let u=o,d=t-24,f=1.25;switch(l){case`welcomeShowcase`:this.spawnCustomerChain(e,1,t-4,3,5.2),this.addEntity(e,this.obstacles.createCart({lane:0,z:t-15,variantIdx:0})),this.spawnPhoneArc(e,0,t-11,4,2.4,X.CART_HEIGHT+.95,.7),this.addEntity(e,this.obstacles.createTruck({lane:2,z:t-17,scheme:`red`,hasRamp:!0})),this.spawnPhoneArc(e,2,t-11,5,2.3,X.TRUCK_HEIGHT+.95,0),u=1,d=t-26;break;case`bazaarSprint`:this.addEntity(e,this.obstacles.createTruck({lane:i,z:t-16,scheme:tS([`red`,`blue`]),hasRamp:!1})),this.spawnCustomerChain(e,a,t-6,3,5.4),this.spawnPhoneArc(e,o,t-5,6,2.8,1.15,.35),u=o,d=t-25;break;case`phoneHighway`:this.addEntity(e,this.obstacles.createCart({lane:i,z:t-16,variantIdx:Math.floor(Math.random()*6)})),this.spawnPhoneArc(e,i,t-12,4,2.4,X.CART_HEIGHT+1,.75),this.spawnPhoneArc(e,a,t-6,6,2.7,1.15,0),this.spawnCustomerChain(e,o,t-7,3,5.5),u=a,d=t-26;break;case`rampTruckRun`:this.addEntity(e,this.obstacles.createTruck({lane:i,z:t-16,scheme:`red`,hasRamp:!0})),this.spawnPhoneArc(e,i,t-10,6,2.2,X.TRUCK_HEIGHT+.95,0),this.addEntity(e,this.obstacles.createTruck({lane:a,z:t-17,scheme:`blue`,hasRamp:!1})),this.spawnCustomerChain(e,o,t-6,3,5.4),u=i,d=t-18,f=X.TRUCK_HEIGHT+1.25;break;case`cartRollLane`:this.addEntity(e,this.obstacles.createCart({lane:i,z:t-14,variantIdx:Math.floor(Math.random()*6)})),this.spawnPhoneArc(e,i,t-10,4,2.4,X.CART_HEIGHT+1,.75),this.addEntity(e,this.obstacles.createTruck({lane:a,z:t-18,scheme:`blue`,hasRamp:!1})),this.spawnCustomerChain(e,o,t-6,3,5.2),u=o,d=t-25;break;case`bannerSlideLane`:this.addEntity(e,this.obstacles.createTruck({lane:i,z:t-16,scheme:`red`,hasRamp:!1})),this.spawnCustomerChain(e,a,t-6,3,5.4),this.addEntity(e,this.obstacles.createBanner({lane:o,z:t-13,text:tS(l8.banner),color:tS([`#d6334a`,`#1b6fb0`,`#e04826`])})),this.spawnPhoneArc(e,o,t-17,4,2.5,.9,0),u=a,d=t-26;break;case`singlePotholeDodge`:this.addEntity(e,this.obstacles.createPothole({lane:i,z:t-15,kind:c()})),this.spawnPhoneArc(e,i,t-11,4,2.5,1.35,1.05),this.addEntity(e,this.obstacles.createTruck({lane:a,z:t-17,scheme:`red`,hasRamp:!0})),this.spawnPhoneArc(e,a,t-11,5,2.3,X.TRUCK_HEIGHT+.95,0),this.spawnCustomerChain(e,o,t-6,3,5.4),u=o,d=t-26;break;case`truckSplitLane`:this.addEntity(e,this.obstacles.createTruck({lane:i,z:t-15,scheme:`red`,hasRamp:!1})),this.addEntity(e,this.obstacles.createTruck({lane:a,z:t-18,scheme:`blue`,hasRamp:!1})),this.spawnPhoneArc(e,o,t-6,6,2.8,1.1,0),u=o,d=t-26;break;case`cartVaultTruck`:this.addEntity(e,this.obstacles.createCart({lane:i,z:t-9,variantIdx:Math.floor(Math.random()*6)})),this.addEntity(e,this.obstacles.createTruck({lane:i,z:t-20,scheme:`blue`,hasRamp:!1})),this.spawnPhoneArc(e,i,t-14,5,2.3,X.TRUCK_HEIGHT+.95,0),this.addEntity(e,this.obstacles.createTruck({lane:a,z:t-16,scheme:`red`,hasRamp:!1})),this.spawnCustomerChain(e,o,t-6,3,5.4),u=o,d=t-26;break;case`doubleTruckRooftop`:this.addEntity(e,this.obstacles.createTruck({lane:0,z:t-13,scheme:`red`,hasRamp:!0})),this.spawnPhoneArc(e,0,t-8,4,2.2,X.TRUCK_HEIGHT+.95,0),this.addEntity(e,this.obstacles.createTruck({lane:1,z:t-21,scheme:`blue`,hasRamp:!1})),this.spawnPhoneArc(e,1,t-16,5,2.2,X.TRUCK_HEIGHT+.95,0),this.spawnPhoneArc(e,2,t-6,5,2.8,1.15,0),u=2,d=t-25;break;case`oncomingSingle`:this.addEntity(e,this.obstacles.createTruck({lane:i,z:t-26,scheme:`red`,moving:!0})),this.addEntity(e,this.obstacles.createCart({lane:a,z:t-14,variantIdx:Math.floor(Math.random()*6)})),this.spawnPhoneArc(e,a,t-10,4,2.4,X.CART_HEIGHT+.95,.7),this.spawnCustomerChain(e,o,t-6,3,5.2),u=o,d=t-26;break;case`rivalHeist`:this.addEntity(e,this.chars.createRivalThief(a,t-13)),this.spawnPhoneArc(e,a,t-18,4,2.4,1.15,0),this.addEntity(e,this.obstacles.createTruck({lane:i,z:t-16,scheme:`blue`,hasRamp:!1})),this.spawnCustomerChain(e,o,t-6,3,5.4),u=o,d=t-26}if(n-this.lastPowerupDist>145&&n>45&&Math.random()<.88){this.lastPowerupDist=n;let t=Math.random(),r=t<.36?`lassi`:t<.66?`magnet`:t<.86?`shield`:`nimbu`;this.addEntity(e,this.chars.createPowerUp(r,u,d,f))}}},rS=`ccd3d_save_v1`,iS=`https://chandni-chowk-api.chandni-chowk-dash.workers.dev/api/leaderboard`,aS=[{id:`chandni_chowk`,name:`Chandni Chowk`,unlockDist:0,phoneMult:1,crowdScale:1,desc:`Classic busy Old Delhi bazaar. Full crowd, 1x Mango-Phones.`,skyFog:`#f7c38d`,badge:`1X PHONES · FULL CROWD`,accent:`#ffd84d`},{id:`old_delhi`,name:`Old Delhi Market`,unlockDist:1e3,phoneMult:2,crowdScale:1.2,desc:`Jama Masjid & Matia Mahal lane! Biryani houses, Mughal arches & 2x Mango-Phones.`,skyFog:`#e89c60`,badge:`2X PHONES · BIRYANI & MASJID`,accent:`#22c55e`},{id:`nehru_place`,name:`Nehru Place`,unlockDist:2500,phoneMult:4,crowdScale:.55,desc:`Asia's tech & electronics plaza! Laptop/GPU shops, less crowd & 4x Mango-Phones.`,skyFog:`#7ab8f5`,badge:`4X PHONES · ELECTRONICS HUB`,accent:`#38bdf8`}],oS=[{id:`chor`,name:`Chor`,title:`Chandni Chowk OG`,price:0,abilityName:`Phantom Snatch`,abilityDesc:`Wider phone reach + Ultimate charges in 80 phones instead of 100.`,moveStyle:`Crisp Street Lean`,desc:`Fast-footed Old Delhi legend. Snatches Mango-Phones before anyone blinks.`,scale:1,hueOffset:0,satMult:1,badgeColor:`#ffd84d`,cssFilter:``,stats:{speedMult:1,jumpMult:1,gravityMult:1,laneSnapMult:1.15,maxJumps:1,extraHearts:0,startShield:!1,smashCarts:!1,magnetRange:3.2,bonusPhones:0,ultNeed:80,heatMult:1,bankMult:1.1}},{id:`kachra`,name:`Kachra`,title:`Scrapyard Hustler`,price:0,abilityName:`Iron Jugaad Smash`,abilityDesc:`Starts with Chai Shield + smashes straight through handcarts for bonus phones!`,moveStyle:`Heavy Power Stomp`,desc:`Born in the galiyan, smashes handcarts like scrap metal.`,scale:1.06,hueOffset:-.45,satMult:.85,badgeColor:`#a3e635`,cssFilter:`hue-rotate(-26deg) saturate(0.88) contrast(1.08)`,stats:{speedMult:.96,jumpMult:.98,gravityMult:1.04,laneSnapMult:.95,maxJumps:1,extraHearts:0,startShield:!0,smashCarts:!0,magnetRange:2,bonusPhones:0,ultNeed:100,heatMult:.9,bankMult:.85}},{id:`tapori`,name:`Tapori`,title:`Full Street Swag`,price:0,abilityName:`Bantai Double-Jump`,abilityDesc:`Mid-air DOUBLE JUMP with 360° swag flip — vault onto tall trucks anytime!`,moveStyle:`Swag Air-Flip`,desc:`Collar up, attitude maxed out. Vaults over Chandni Chowk traffic in style.`,scale:1.02,hueOffset:-1.1,satMult:1.32,badgeColor:`#fb7185`,cssFilter:`hue-rotate(-64deg) saturate(1.32) contrast(1.08)`,stats:{speedMult:1.04,jumpMult:1.04,gravityMult:.96,laneSnapMult:1.25,maxJumps:2,extraHearts:0,startShield:!1,smashCarts:!1,magnetRange:2.2,bonusPhones:0,ultNeed:100,heatMult:1,bankMult:1.45}},{id:`chotu`,name:`Chotu`,title:`Chai-Tapri Rocket`,price:0,abilityName:`Cutting-Chai Magnet`,abilityDesc:`Hyper-fast lane snaps + passive Mango-Phone magnet pull across nearby lanes!`,moveStyle:`Zippy Rocket Stride`,desc:`Small frame, massive speed. Runs on cutting chai and pure chaos.`,scale:.86,hueOffset:.35,satMult:1.18,badgeColor:`#38bdf8`,cssFilter:`hue-rotate(20deg) saturate(1.18) brightness(1.05)`,stats:{speedMult:1.12,jumpMult:1.08,gravityMult:1.02,laneSnapMult:1.45,maxJumps:1,extraHearts:0,startShield:!1,smashCarts:!1,magnetRange:9.5,bonusPhones:0,ultNeed:100,heatMult:.95,bankMult:1.35}},{id:`babuji`,name:`Babu Ji`,title:`Retired Sarkari Rebel`,price:0,abilityName:`Sarkari VIP Commission`,abilityDesc:`4 Hearts + floaty glide jump + 50% slower Uncle Heat!`,moveStyle:`Dignified Glide Jump`,desc:`Left the pension office for Chandni Chowk. Unstoppable sarkari commission.`,scale:1.08,hueOffset:3.1,satMult:.78,badgeColor:`#c084fc`,cssFilter:`hue-rotate(178deg) saturate(0.82) contrast(1.06)`,stats:{speedMult:.93,jumpMult:1.02,gravityMult:.82,laneSnapMult:1,maxJumps:1,extraHearts:1,startShield:!1,smashCarts:!1,magnetRange:2.5,bonusPhones:1,ultNeed:100,heatMult:.5,bankMult:.75}},{id:`ustad_sur`,name:`Pamijeet`,title:`Soulful Rockstar (FREE)`,price:0,abilityName:`Concert Shockwave`,abilityDesc:`15s ROCKSTAR CONCERT! Blasts trucks, carts & banners sky-high with 3D neon soundwaves + spotlight + 22m phone pull!`,moveStyle:`Rockstar Air-Glide`,desc:`Free unlocked! Ultimate rockstar who blasts all traffic away with 3D musical shockwaves.`,portrait:`./assets/hero/ustad_sur_title.png`,spriteKey:`ustad_sur_title`,spritePrefix:`ustad_sur`,scale:1.04,hueOffset:0,satMult:1,badgeColor:`#f43f5e`,cssFilter:``,stats:{speedMult:1.06,jumpMult:1.08,gravityMult:.92,laneSnapMult:1.3,maxJumps:2,extraHearts:1,startShield:!0,smashCarts:!1,magnetRange:11,bonusPhones:0,ultNeed:85,heatMult:.7,bankMult:1.35,concertUlt:!0}},{id:`mantri_ji`,name:`Godi Ji`,title:`Supreme Netaji (FREE)`,price:0,abilityName:`Z+ VIP Protocol`,abilityDesc:`5 Hearts + Shield + Double-Jump + Cart Smash + Chaiwala VIP Ultimate!`,moveStyle:`VIP Convoy Glide`,desc:`Free unlocked! Ultimate Parliament VIP with train-chaiwala Ultimate.`,portrait:`./assets/hero/mantri_ji_title.png`,spriteKey:`mantri_ji_title`,spritePrefix:`mantri_ji`,scale:1.08,hueOffset:0,satMult:1,badgeColor:`#ff7b1a`,cssFilter:``,stats:{speedMult:1.05,jumpMult:1.1,gravityMult:.86,laneSnapMult:1.35,maxJumps:2,extraHearts:2,startShield:!0,smashCarts:!0,magnetRange:12,bonusPhones:2,ultNeed:80,heatMult:.25,bankMult:1.2}},{id:`kerry_minati`,name:`Kerry Minati`,title:`Roast King · Toy Horse (FREE)`,price:0,abilityName:`Flying Toy Horse Swap`,abilityDesc:`Double-tap / 2x Enter at 75 pickups for 15s FLYING TOY HORSE! Toy Horse rides Kerry mid-flight with 2x Phones + Sky Roast!`,moveStyle:`Viral Roast Chaos`,desc:`Free unlocked! Ultimate Delhi roaster with 15s Flying Toy Horse swap & custom voice clips.`,portrait:`./assets/hero/kerry_minati_title.png?v=kerry2`,spriteKey:`kerry_minati_title`,spritePrefix:`kerry_minati`,scale:1.05,hueOffset:0,satMult:1,badgeColor:`#ef4444`,cssFilter:``,stats:{speedMult:1.07,jumpMult:1.08,gravityMult:.9,laneSnapMult:1.38,maxJumps:2,extraHearts:1,startShield:!0,smashCarts:!0,magnetRange:13,bonusPhones:2,ultNeed:75,heatMult:.5,bankMult:1.4,toyHorseUlt:!0}}],sS=[{id:`chandni_classic`,name:`Chandni Classic`,price:0,desc:`Signature mustard kurta & street sneakers.`,hue:0,sat:1,bright:1,rim:`#ffd84d`,rimAmt:0,rainbow:!1,swatch:[`#f2b838`,`#334155`],cssFilter:``},{id:`gaffar_neon`,name:`Gaffar Neon`,price:100,desc:`Electric cyan market glow straight from Gaffar.`,hue:2.65,sat:1.35,bright:1.06,rim:`#22d3ee`,rimAmt:.22,rainbow:!1,swatch:[`#06b6d4`,`#ec4899`],cssFilter:`hue-rotate(152deg) saturate(1.35) brightness(1.05)`},{id:`jalebi_blaze`,name:`Jalebi Blaze`,price:200,desc:`Hot saffron-orange syrup drip.`,hue:-.32,sat:1.45,bright:1.08,rim:`#ff7b1a`,rimAmt:.24,rainbow:!1,swatch:[`#ff7b1a`,`#ffd166`],cssFilter:`hue-rotate(-18deg) saturate(1.45) brightness(1.06)`},{id:`mint_chutney`,name:`Mint Chutney`,price:300,desc:`Fresh spicy pudina green street fit.`,hue:1.45,sat:1.28,bright:1.03,rim:`#4ade80`,rimAmt:.22,rainbow:!1,swatch:[`#22c55e`,`#bef264`],cssFilter:`hue-rotate(83deg) saturate(1.28)`},{id:`midnight_chora`,name:`Midnight Chora`,price:400,desc:`Stealth obsidian shadow with crimson edge.`,hue:-.85,sat:.45,bright:.78,rim:`#ef4444`,rimAmt:.3,rainbow:!1,swatch:[`#1e1b2e`,`#ef4444`],cssFilter:`saturate(0.45) brightness(0.82) contrast(1.22)`},{id:`shahi_gulab`,name:`Shahi Gulab`,price:500,desc:`Royal Old Delhi rose-pink festive shade.`,hue:-1.18,sat:1.38,bright:1.06,rim:`#f472b6`,rimAmt:.24,rainbow:!1,swatch:[`#ec4899`,`#fde047`],cssFilter:`hue-rotate(-68deg) saturate(1.38) brightness(1.05)`},{id:`monsoon_cobalt`,name:`Monsoon Cobalt`,price:600,desc:`Stormy electric blue for Delhi rain.`,hue:3.35,sat:1.3,bright:1.02,rim:`#60a5fa`,rimAmt:.26,rainbow:!1,swatch:[`#2563eb`,`#93c5fd`],cssFilter:`hue-rotate(192deg) saturate(1.3)`},{id:`haldi_special`,name:`Haldi Special`,price:700,desc:`Blinding shaadi-season turmeric gold.`,hue:.22,sat:1.55,bright:1.12,rim:`#facc15`,rimAmt:.28,rainbow:!1,swatch:[`#eab308`,`#fef08a`],cssFilter:`hue-rotate(12deg) saturate(1.55) brightness(1.1)`},{id:`paharganj_retro`,name:`Paharganj Retro`,price:800,desc:`Vintage violet & sunset hostel aesthetic.`,hue:-2.05,sat:1.32,bright:1.04,rim:`#c084fc`,rimAmt:.26,rainbow:!1,swatch:[`#9333ea`,`#fb923c`],cssFilter:`hue-rotate(-118deg) saturate(1.32)`},{id:`lal_qila_crimson`,name:`Lal Qila Crimson`,price:900,desc:`Deep Red Fort sandstone & antique brass.`,hue:-.68,sat:1.48,bright:.96,rim:`#f87171`,rimAmt:.28,rainbow:!1,swatch:[`#b91c1c`,`#f59e0b`],cssFilter:`hue-rotate(-39deg) saturate(1.48) brightness(0.96)`},{id:`cp_corporate`,name:`CP Corporate`,price:1e3,desc:`Crisp Connaught Place ice-white & navy.`,hue:3.1,sat:.35,bright:1.18,rim:`#e2e8f0`,rimAmt:.28,rainbow:!1,swatch:[`#f8fafc`,`#1e3a8a`],cssFilter:`hue-rotate(178deg) saturate(0.35) brightness(1.16)`},{id:`hauz_khas_cyber`,name:`Hauz Khas Cyber`,price:1100,desc:`Ultraviolet club glow with acid-teal trim.`,hue:4.15,sat:1.6,bright:1.05,rim:`#2dd4bf`,rimAmt:.34,rainbow:!1,swatch:[`#7c3aed`,`#2dd4bf`],cssFilter:`hue-rotate(238deg) saturate(1.6) brightness(1.04)`},{id:`kesar_royal`,name:`Kesar Royal`,price:1200,desc:`Imperial saffron amber & velvet maroon.`,hue:-.48,sat:1.65,bright:1.04,rim:`#fbbf24`,rimAmt:.32,rainbow:!1,swatch:[`#d97706`,`#7f1d1d`],cssFilter:`hue-rotate(-28deg) saturate(1.65) contrast(1.08)`},{id:`dilli_fog_ghost`,name:`Dilli Fog Ghost`,price:1300,desc:`Spectral winter-fog silver & frost aura.`,hue:2.9,sat:.22,bright:1.24,rim:`#bae6fd`,rimAmt:.38,rainbow:!1,swatch:[`#cbd5e1`,`#38bdf8`],cssFilter:`hue-rotate(166deg) saturate(0.24) brightness(1.22)`},{id:`sadar_gold_rush`,name:`Sadar Gold Rush`,price:1400,desc:`24K Sadar Bazaar bling with golden halo.`,hue:.08,sat:1.72,bright:1.15,rim:`#fde047`,rimAmt:.42,rainbow:!1,swatch:[`#fbbf24`,`#18181b`],cssFilter:`hue-rotate(5deg) saturate(1.75) brightness(1.14) contrast(1.08)`},{id:`baraat_sherwani`,name:`Baraat Sherwani`,price:1500,desc:`Full Delhi wedding VIP ruby & emerald gleam.`,hue:-1.45,sat:1.65,bright:1.08,rim:`#34d399`,rimAmt:.42,rainbow:!1,swatch:[`#be123c`,`#10b981`],cssFilter:`hue-rotate(-83deg) saturate(1.65) brightness(1.08)`},{id:`badshah_e_dilli`,name:`Badshah-e-Dilli`,price:1600,desc:`Ultimate prismatic rainbow aura — King of Old Delhi.`,hue:0,sat:1.35,bright:1.12,rim:`#ffffff`,rimAmt:.48,rainbow:!0,swatch:[`#f43f5e`,`#38bdf8`],cssFilter:`saturate(1.45) brightness(1.12) drop-shadow(0 0 12px #ffd84d)`}];function cS(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}var lS=class{constructor(){this.data=this.load(),this.recordDailyLogin()}recordDailyLogin(){let e=this.data,t=cS();if(e.lastLoginDate!==t){let n=new Date;n.setDate(n.getDate()-1);let r=cS(n);e.loginStreak=e.lastLoginDate===r?(e.loginStreak||0)+1:1,e.lastLoginDate=t,e.bestLoginStreak=Math.max(e.bestLoginStreak||0,e.loginStreak)}e.ownedCharacters=oS.map(e=>e.id),this.save()}load(){let e={wallet:0,totalPhonesEarned:0,totalDistance:0,bestScore:Number(localStorage.getItem(`ccd3d_best`)||0),bestDistance:0,bestRunPhones:0,gamesPlayed:0,ownedOutfits:[`chandni_classic`],equippedOutfit:`chandni_classic`,ownedCharacters:oS.map(e=>e.id),equippedCharacter:`kerry_minati`,hasChosenChar:!1,selectedPlace:`chandni_chowk`,unlockedDialogues:[],npcSeqIdx:0,npcDialoguesHeard:0,playerName:`Delhi Runner`,leaderboard:[],loginStreak:0,bestLoginStreak:0,lastLoginDate:``};try{let t=localStorage.getItem(rS);if(!t)return e;let n=JSON.parse(t),r={...e,...n};Array.isArray(r.ownedOutfits)&&r.ownedOutfits.includes(`chandni_classic`)||(r.ownedOutfits=[`chandni_classic`,...r.ownedOutfits||[]]),Array.isArray(r.ownedCharacters)&&r.ownedCharacters.includes(`chor`)||(r.ownedCharacters=[`chor`,...r.ownedCharacters||[]]),Array.isArray(r.unlockedDialogues)||(r.unlockedDialogues=[]),r.selectedPlace&&r.selectedPlace!==`khan_market`||(r.selectedPlace=r.selectedPlace===`khan_market`?`nehru_place`:`chandni_chowk`),r.hasChosenChar||r.equippedCharacter&&r.equippedCharacter!==`chor`||(r.equippedCharacter=`kerry_minati`);let i=aS.find(e=>e.id===r.selectedPlace);return(!i||(r.bestDistance||0)<i.unlockDist)&&(r.selectedPlace=`chandni_chowk`),r.playerName||=`Delhi Runner`,Array.isArray(r.leaderboard)||(r.leaderboard=[]),r}catch{return e}}save(){try{localStorage.setItem(rS,JSON.stringify(this.data)),localStorage.setItem(`ccd3d_best`,String(this.data.bestScore))}catch{}}bankRun({score:e,dist:t,phones:n}){let r=this.data,i=r.bestDistance||0,a=e>r.bestScore;r.wallet+=n,r.totalPhonesEarned+=n,r.totalDistance+=t,r.gamesPlayed+=1,a&&(r.bestScore=e),t>r.bestDistance&&(r.bestDistance=t),n>r.bestRunPhones&&(r.bestRunPhones=n);let o=aS.filter(e=>e.unlockDist>0&&i<e.unlockDist&&r.bestDistance>=e.unlockDist);return r.leaderboard.push({name:r.playerName||`Delhi Runner`,score:e,phones:n,dist:t,place:this.getSelectedPlace().name,char:this.getEquippedCharacter().name}),r.leaderboard.sort((e,t)=>t.score-e.score),r.leaderboard=r.leaderboard.slice(0,10),this.save(),{isNewBest:a,wallet:r.wallet,bestScore:r.bestScore,bestDistance:r.bestDistance,phonesBanked:n,newlyUnlockedPlaces:o}}setPlayerName(e){let t=String(e||``).replace(/[^a-zA-Z0-9 _-]/g,``).trim().slice(0,18);t&&(this.data.playerName=t,this.save())}async submitGlobalScore({score:e,phones:t,dist:n}){if(!e||e<=0)return null;try{let r=await fetch(iS,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({player_name:this.data.playerName||`Delhi Runner`,score:e,phones:t,dist:n,character:this.getEquippedCharacter().name,place:this.getSelectedPlace().name})});return r.ok?await r.json():null}catch{return null}}async fetchGlobalLeaderboard(){try{let e=await fetch(iS);if(!e.ok)return null;let t=await e.json();return t&&Array.isArray(t.leaderboard)?t.leaderboard:null}catch{return null}}getEquippedOutfit(){return sS.find(e=>e.id===this.data.equippedOutfit)||sS[0]}getEquippedCharacter(){return oS.find(e=>e.id===this.data.equippedCharacter)||oS[0]}getSelectedPlace(){return aS.find(e=>e.id===this.data.selectedPlace)||aS[0]}isPlaceUnlocked(e){let t=aS.find(t=>t.id===e);return t?(this.data.bestDistance||0)>=t.unlockDist:!1}getNextLockedPlace(){let e=this.data.bestDistance||0,t=aS.find(t=>t.unlockDist>e);return t?{place:t,bestDist:e,remaining:Math.max(0,t.unlockDist-e),pct:Math.min(100,Math.round(e/t.unlockDist*100))}:null}updateBestDistanceLive(e){let t=Math.floor(e);if(t<=(this.data.bestDistance||0))return[];let n=this.data.bestDistance||0,r=aS.filter(e=>e.unlockDist>0&&n<e.unlockDist&&t>=e.unlockDist);return r.length&&(this.data.bestDistance=t,this.save()),r}selectPlace(e){return this.isPlaceUnlocked(e)?(this.data.selectedPlace=e,this.save(),!0):!1}unlockDialogue(e){return!e||this.data.unlockedDialogues.includes(e)?!1:(this.data.unlockedDialogues.push(e),this.save(),!0)}nextSequentialNpcIndex(e=100){let t=((this.data.npcSeqIdx||0)%e+e)%e;return this.data.npcSeqIdx=(t+1)%e,this.data.npcDialoguesHeard=Math.min(e,Math.max(this.data.npcDialoguesHeard||0,t+1)),this.save(),t}ownsOutfit(e){return this.data.ownedOutfits.includes(e)}ownsCharacter(e){return this.data.ownedCharacters.includes(e)}buyOutfit(e){let t=sS.find(t=>t.id===e);return!t||this.ownsOutfit(e)||this.data.wallet<t.price?!1:(this.data.wallet-=t.price,this.data.ownedOutfits.push(e),this.data.equippedOutfit=e,this.save(),!0)}equipOutfit(e){return this.ownsOutfit(e)?(this.data.equippedOutfit=e,this.save(),!0):!1}buyCharacter(e){let t=oS.find(t=>t.id===e);return!t||t.unlockDays||this.ownsCharacter(e)||this.data.wallet<t.price?!1:(this.data.wallet-=t.price,this.data.ownedCharacters.push(e),this.data.equippedCharacter=e,this.save(),!0)}equipCharacter(e){return this.ownsCharacter(e)?(this.data.equippedCharacter=e,this.data.hasChosenChar=!0,this.save(),!0):!1}canAffordAny(){let e=this.data.wallet;return sS.some(t=>!this.ownsOutfit(t.id)&&e>=t.price)||oS.some(t=>!t.unlockDays&&!this.ownsCharacter(t.id)&&e>=t.price)}addMissionReward(e){!e||e<=0||(this.data.wallet+=e,this.data.totalPhonesEarned+=e,this.save())}spendRevive(e=50){return this.data.wallet<e?!1:(this.data.wallet-=e,this.save(),!0)}},uS=[{id:`d001`,type:`score`,threshold:250,voice:`hero_start_0`,text:`250 score! Bhai abhi toh warm-up bhi nahi hua!`},{id:`d002`,type:`score`,threshold:500,voice:`vendor_5`,text:`500! Chandni Chowk ko hi Formula One bana diya!`},{id:`d003`,type:`score`,threshold:1e3,voice:`uncle_2`,text:`1,000 score! Mere ghutne bhi tujhse tez hain!`},{id:`d004`,type:`score`,threshold:1500,voice:`rival_1`,text:`1,500! Bada kama raha hai, tax bharna mat bhoolna!`},{id:`d005`,type:`score`,threshold:2e3,voice:`uncle_0`,text:`2,000 paar! Itna dimaag padhai mein lagata toh IAS ban jaata!`},{id:`d006`,type:`score`,threshold:3e3,voice:`hero_roll_0`,text:`3,000 score! Bhai ab toh poori Dilli tera naam jaanti hai!`},{id:`d007`,type:`score`,threshold:4e3,voice:`vendor_7`,text:`4,000! Rajiv Chowk ki metro nikal rahi hai kya?!`},{id:`d008`,type:`score`,threshold:5e3,voice:`rival_0`,text:`5,000! Aaj toh tu Ambani ban ke hi maanega!`},{id:`d009`,type:`score`,threshold:6e3,voice:`uncle_3`,text:`6,000! Sharma ji ke bete ko kya munh dikhayega?!`},{id:`d010`,type:`score`,threshold:7500,voice:`victim_5`,text:`7,500! RWA president ka beta bhi tujhse peeche!`},{id:`d011`,type:`score`,threshold:9e3,voice:`hero_lassi_0`,text:`9,000! Bas 1,000 aur, 10K club mein VIP entry!`},{id:`d012`,type:`score`,threshold:1e4,voice:`rival_0`,text:`10K SCORE! Dilli ka legend ban gaya tu!`},{id:`d013`,type:`score`,threshold:12500,voice:`hero_roll_0`,text:`12.5K! Bhai tu Dilli ka Usain Bolt hai ya professional chor?!`},{id:`d014`,type:`score`,threshold:15e3,voice:`uncle_1`,text:`15K! Ab toh seedha Parliament mein debate hogi tere pe!`},{id:`d015`,type:`score`,threshold:2e4,voice:`rival_2`,text:`20K! Gaffar Market mein tere naam ka statue lagwa dein?!`},{id:`d016`,type:`score`,threshold:3e4,voice:`hero_lassi_0`,text:`30K! Badshah-e-Dilli! Ab toh Uncle bhi autograph maangenge!`},{id:`d017`,type:`cleanPhones`,threshold:10,voice:`victim_0`,text:`10 phones bina crash! Charger bhi le jaata bhai!`},{id:`d018`,type:`cleanPhones`,threshold:20,voice:`victim_1`,text:`20 phones clean! EMI toh public hi bharegi!`},{id:`d019`,type:`cleanPhones`,threshold:35,voice:`victim_2`,text:`35 phones bina takkar! Password toh pooch leta!`},{id:`d020`,type:`cleanPhones`,threshold:50,voice:`rival_1`,text:`50 phones streak! IT raid padne wali hai tere ghar!`},{id:`d021`,type:`cleanPhones`,threshold:75,voice:`victim_3`,text:`75 phones! Sab mein 4% battery aur mummy ke missed calls!`},{id:`d022`,type:`cleanPhones`,threshold:100,voice:`rival_0`,text:`100 phones bina crash! Gaffar Market ka CEO ban ja!`},{id:`d023`,type:`cleanPhones`,threshold:125,voice:`victim_4`,text:`125 phones! Ab 125 logon ke boss ka call utha!`},{id:`d024`,type:`cleanPhones`,threshold:150,voice:`uncle_0`,text:`150 phones clean! Beta UPSC chhod, yahi career hai!`},{id:`d025`,type:`cleanPhones`,threshold:200,voice:`hero_lassi_0`,text:`200 PHONES BINA CRASH! Aaj toh poori Dilli offline ho gayi!`},{id:`d026`,type:`cleanPhones`,threshold:250,voice:`rival_2`,text:`250 phones clean! Apple store wale tujhse stock maang rahe!`},{id:`d027`,type:`cleanPhones`,threshold:300,voice:`uncle_3`,text:`300 phones bina takkar! Sharma ji ka beta shock mein hai!`},{id:`d028`,type:`cleanPhones`,threshold:400,voice:`hero_roll_0`,text:`400 phones clean! Dilli Police WhatsApp group mein tera photo!`},{id:`d029`,type:`cleanPhones`,threshold:500,voice:`rival_0`,text:`500 PHONES CLEAN! Ab toh Mango-Phone ka brand ambassador tu!`},{id:`d030`,type:`cleanPhones`,threshold:750,voice:`hero_lassi_0`,text:`750 phones bina crash! Bhai tu insaan hai ya magnet?!`},{id:`d031`,type:`dist`,threshold:100,voice:`hero_start_0`,text:`100m! Aaj ka morning walk toh free mein ho gaya!`},{id:`d032`,type:`dist`,threshold:250,voice:`vendor_2`,text:`250m! Chai pi lo, Olympic gold toh nahi milna!`},{id:`d033`,type:`dist`,threshold:500,voice:`vendor_6`,text:`500m! Road kya tere chacha ne banwayi hai?!`},{id:`d034`,type:`dist`,threshold:750,voice:`uncle_2`,text:`750m! Uncle ka inhaler khatam hone wala hai!`},{id:`d035`,type:`dist`,threshold:1e3,voice:`hero_roll_0`,text:`1,000M GOAL COMPLETE! Old Delhi Market unlock — 2X phones aur Biryani lane!`},{id:`d036`,type:`dist`,threshold:1500,voice:`vendor_7`,text:`1.5 KM! Auto wale bhi itna lamba nahi jaate!`},{id:`d037`,type:`dist`,threshold:2e3,voice:`uncle_1`,text:`2 KM! Bhai Dilli se Gurgaon bhaag ke jayega kya?!`},{id:`d038`,type:`dist`,threshold:2500,voice:`rival_1`,text:`2,500M PRO GOAL COMPLETE! Nehru Place Electronics Hub unlock — 4X phones!`},{id:`d039`,type:`dist`,threshold:3e3,voice:`hero_lassi_0`,text:`3 KM! Dilli Metro se tez chal raha hai tu!`},{id:`d040`,type:`dist`,threshold:4e3,voice:`uncle_0`,text:`4 KM! Aaj toh Uncle ka weight loss pakka ho gaya!`},{id:`d041`,type:`dist`,threshold:5e3,voice:`hero_roll_0`,text:`5 KM! Poori Dilli ghoom li bina ticket!`},{id:`d042`,type:`dist`,threshold:7500,voice:`rival_0`,text:`7.5 KM! Bhai ab Noida border aa jayega, ruk ja!`},{id:`d043`,type:`combo`,threshold:5,voice:`rival_1`,text:`5x Combo! Haath bada saaf hai tera!`},{id:`d044`,type:`combo`,threshold:10,voice:`victim_0`,text:`10x Combo! Poora bazaar loot lega kya aaj?!`},{id:`d045`,type:`combo`,threshold:15,voice:`rival_0`,text:`15x Combo! Ab toh GST bhi lagega tere pe!`},{id:`d046`,type:`combo`,threshold:20,voice:`hero_roll_0`,text:`20x Combo! Bollywood stunt director phone kar rahe!`},{id:`d047`,type:`combo`,threshold:30,voice:`uncle_3`,text:`30x Combo! Sharma ji ka beta abhi bhi tuition mein hai!`},{id:`d048`,type:`combo`,threshold:40,voice:`rival_2`,text:`40x Combo! Gaffar Market mein VIP cabin book ho gaya!`},{id:`d049`,type:`combo`,threshold:50,voice:`hero_lassi_0`,text:`50x COMBO! Dilli ka ultimate pocket-rocket!`},{id:`d050`,type:`combo`,threshold:75,voice:`rival_0`,text:`75x COMBO! Bhai keyboard tod dega kya?!`}],dS={cartRoll:[{id:`d051`,voice:`hero_roll_0`,text:`Thele pe roll! Raju Chaat wale ka nuksaan!`},{id:`d052`,voice:`vendor_4`,text:`Oye! Mere golgappe ka paani gira diya!`},{id:`d053`,voice:`hero_roll_0`,text:`Kya stunt maara! Rohit Shetty ka call aane wala hai!`},{id:`d054`,voice:`vendor_0`,text:`Garam jalebi pe kood gaya, ab meetha chor ban gaya!`},{id:`d055`,voice:`vendor_2`,text:`Bhai meri chai ki ketli bach gayi, shukar hai!`},{id:`d056`,voice:`hero_roll_0`,text:`Parkour? Nahi bhai, ye Dilli ka thela-kour hai!`},{id:`d057`,voice:`vendor_5`,text:`Thele pe somersault! Circus se bhaag ke aaya hai kya?!`},{id:`d058`,voice:`hero_roll_0`,text:`10/10 landing! Olympic judges ro rahe hain!`}],truckClimb:[{id:`d059`,voice:`hero_start_0`,text:`Truck ki chhat pe VIP seat! Horn OK Please!`},{id:`d060`,voice:`vendor_6`,text:`Oye truck pe mat chadh, driver ne break maara toh udd jayega!`},{id:`d061`,voice:`hero_roll_0`,text:`Dilli traffic ka best hack — truck ke upar chalo!`},{id:`d062`,voice:`uncle_2`,text:`Neeche utar nalayak! Mujhse itna upar nahi chadha jaata!`},{id:`d063`,voice:`hero_lassi_0`,text:`Rooftop view! Yahan se poori Chandni Chowk dikhti hai!`},{id:`d064`,voice:`rival_1`,text:`Truck pe daud raha hai, jaise NH-48 khali pada ho!`}],pothole:[{id:`d065`,voice:`hero_pothole_0`,text:`Waah Dilli ki sadak! Chand pe jaane ki zaroorat nahi!`},{id:`d066`,voice:`hero_pothole_0`,text:`Ye gaddha nahi, free swimming pool hai!`},{id:`d067`,voice:`rain_0`,text:`Do boond baarish aur poori road Venice ban gayi!`},{id:`d068`,voice:`hero_pothole_0`,text:`MCD walo ne obstacle course free mein bana diya!`},{id:`d069`,voice:`hero_hit_1`,text:`Gaddhe mein pair gaya! Ab naya sneaker kaun dega?!`},{id:`d070`,voice:`rain_2`,text:`Chhinta uda! Ab aesthetic reel ban gayi!`},{id:`d071`,voice:`hero_pothole_0`,text:`Dilli ka gaddha — GPS bhi yahan confuse ho jaaye!`},{id:`d072`,voice:`uncle_2`,text:`Haha! Gaddhe mein phansa! Ab pakda jayega!`}],lassi:[{id:`d073`,voice:`hero_lassi_0`,text:`Pehalwan ki lassi! Ab toh Rocket bhi sharma jaaye!`},{id:`d074`,voice:`hero_lassi_0`,text:`Full malai turbo! Red Bull fail hai iske aage!`},{id:`d075`,voice:`vendor_0`,text:`Lassi pi ke bhaag raha hai, paise kaun dega?!`},{id:`d076`,voice:`hero_lassi_0`,text:`Desi ghee + lassi = Dilli ka Nitro Boost!`},{id:`d077`,voice:`rival_0`,text:`Lassi power ON! Ab thele bhi side hatt jayenge!`}],magnet:[{id:`d078`,voice:`rival_0`,text:`Jalebi Magnet! Phones khud chal ke jeb mein aa rahe!`},{id:`d079`,voice:`victim_0`,text:`Oye mera phone hawa mein kaise udd gaya?!`},{id:`d080`,voice:`hero_roll_0`,text:`Bluetooth? Nahi bhai, ye Jalebi-tooth hai!`},{id:`d081`,voice:`rival_1`,text:`Bina mehnat ke kamaai — asli Dilli jugaad!`}],shield:[{id:`d082`,voice:`vendor_2`,text:`Chai Shield ON! Kadak chai sab bacha leti hai!`},{id:`d083`,voice:`hero_start_0`,text:`Ek takkar maaf! Bilkul VIP treatment!`},{id:`d084`,voice:`hero_roll_0`,text:`Chai Shield ne bacha liya! Warna aaj hospital pakka!`},{id:`d085`,voice:`uncle_1`,text:`Ye chai wala kavach kahan se laaya tu?!`}],nimbu:[{id:`d086`,voice:`hero_start_1`,text:`Nimbu Pani! Uncle ki garmi thandi ho gayi!`},{id:`d087`,voice:`uncle_2`,text:`Arre ruk! Nimbu pani pi ke kahan gayab ho gaya?!`},{id:`d088`,voice:`hero_start_0`,text:`Heat kam! Ab aaram se shopping karte hain!`}],rainStart:[{id:`d089`,voice:`rain_0`,text:`Dilli ki baarish! 5 minute mein Venice ready!`},{id:`d090`,voice:`rain_1`,text:`Chhatri le lo, warna bheeg ke reel bana lena!`},{id:`d091`,voice:`rain_2`,text:`Baarish aayi! Traffic jam aur pakode dono free!`},{id:`d092`,voice:`hero_pothole_0`,text:`Barish start! Ab gaddhe invisible mode mein!`}],rival:[{id:`d093`,voice:`rival_0`,text:`Aaj Ambani ban ke hi maanega! Le 2X bonus!`},{id:`d094`,voice:`rival_1`,text:`60 second double maal — tax bharna mat bhoolna!`},{id:`d095`,voice:`rival_2`,text:`Gaffar Market mein milte hain, 2X chalu hai!`},{id:`d096`,voice:`rival_0`,text:`Chor-chor mausere bhai! Le double scheme!`}],hit:[{id:`d097`,voice:`hero_hit_1`,text:`Kya aankhen band karke khel raha hai bhai?!`},{id:`d098`,voice:`hero_hit_0`,text:`Bahut badhiya! Ek aur chot, yahi bacha tha!`},{id:`d099`,voice:`uncle_1`,text:`Lag gayi na! Ab seedha thane ka VIP tour!`},{id:`d100`,voice:`hero_hit_1`,text:`Left-right nahi dikhta kya?! Driving license kaise mila?!`},{id:`d101`,voice:`hero_hit_0`,text:`Aaaah! Truck se panga mat le bhai!`},{id:`d102`,voice:`vendor_6`,text:`Bola tha side hatt! Sunta hi nahi koi!`}],gameOver:[{id:`d103`,voice:`hero_gameover_0`,text:`Waah kya khela! Ab seedha thane mein chai pite hain!`},{id:`d104`,voice:`hero_gameover_1`,text:`Uncle se haar gaya! Thodi toh sharam kar le!`},{id:`d105`,voice:`uncle_0`,text:`Pakda gaya! Ab IAS ki taiyari kar chup-chaap!`},{id:`d106`,voice:`uncle_3`,text:`Sharma ji ka beta kabhi aise out nahi hota!`},{id:`d107`,voice:`hero_gameover_0`,text:`Aaj ka cardio yahin khatam! Kal phir aayenge!`},{id:`d108`,voice:`victim_5`,text:`Mera baap RWA president hai, bola tha na!`}],placeEnter:[{id:`d109`,voice:`hero_start_0`,text:`Chandni Chowk! Yahan bheed aur jalebi dono unlimited!`},{id:`d110`,voice:`vendor_3`,text:`Old Delhi Market! Biryani ki khushboo, Jama Masjid aur 2X phones!`},{id:`d111`,voice:`rival_0`,text:`NEHRU PLACE! Electronics Plaza, kam bheed aur 4X mehenge Mango-Phones!`},{id:`d112`,voice:`victim_3`,text:`Nehru Place mein GPU ke saath phone bhi uda le gaya?!`}],characterQuip:[{id:`d113`,voice:`hero_start_0`,text:`Chor reporting! Aaj Dilli ka Wi-Fi band kar denge!`},{id:`d114`,voice:`hero_roll_0`,text:`Kachra on the road! Kabaad se karodpati banunga!`},{id:`d115`,voice:`rival_0`,text:`Tapori aa gaya bantai! Full swag, zero brake!`},{id:`d116`,voice:`hero_start_1`,text:`Chotu on duty! Cutting chai pe full speed!`},{id:`d117`,voice:`uncle_0`,text:`Babu Ji running! Lunch break ke baad aana!`},{id:`d121`,voice:`ult_kerry`,text:`Toh kaise hain aap log?! Udta plastic ghoda ON hai!`},{id:`d122`,voice:`ult_kerry`,text:`UNO REVERSE! Ab khilona ghoda Kerry pe baith ke udd raha hai!`},{id:`d123`,voice:`rival_0`,text:`Paisa barbaad! Toy horse ne hi roast kar diya bhai!`},{id:`d124`,voice:`hero_roll_0`,text:`Chandni Chowk Airlines: Captain Plastic Ghoda reporting!`},{id:`d125`,voice:`hero_lassi_0`,text:`10 Million views pakke! Full meme mode active!`}],shopBuy:[{id:`d118`,voice:`vendor_3`,text:`Waah! Naya outfit! Ab toh VIP chor lag raha hai!`},{id:`d119`,voice:`rival_1`,text:`Paisa udaya jaa raha hai! Ameer ho gaya bhai!`},{id:`d120`,voice:`hero_lassi_0`,text:`Dilli ka sabse stylish runner ready!`}]},fS=uS.length+Object.values(dS).reduce((e,t)=>e+t.length,0),pS=`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`,mS=`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>`,hS=`<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,gS=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),_S=class{constructor(){this.el={hud:document.getElementById(`hud`),score:document.getElementById(`hudScore`),mult:document.getElementById(`hudMult`),phones:document.getElementById(`hudPhones`),phonePill:document.getElementById(`phonePill`),hearts:document.getElementById(`hudHearts`),shakFill:document.getElementById(`shakFill`),shakWrap:document.getElementById(`shakWrap`),ultWrap:document.getElementById(`ultWrap`),ultLabel:document.getElementById(`ultLabel`),ultFill:document.getElementById(`ultFill`),ultFab:document.getElementById(`ultFab`),missionPill:document.getElementById(`missionPill`),missionTag:document.getElementById(`missionTag`),missionReward:document.getElementById(`missionReward`),missionTxt:document.getElementById(`missionTxt`),missionFill:document.getElementById(`missionFill`),truckWarn:document.getElementById(`truckWarn`),countdown:document.getElementById(`countdownOverlay`),badges:document.getElementById(`hudBadges`),banner:document.getElementById(`toastBanner`),worldLayer:document.getElementById(`worldLayer`),overlay:document.getElementById(`overlay`),panel:document.getElementById(`panel`),pauseBtn:document.getElementById(`btnPause`),muteBtn:document.getElementById(`btnMute`),vignette:document.getElementById(`dangerVignette`),speedLines:document.getElementById(`speedLines`),loader:document.getElementById(`loader`)},this.setMutedIcon(!1),this.bubbles=[],this.pops=[],this.toastTimer=0,this.phonePopTimer=0,this.projVec=new B,this._lastScore=``,this._lastMult=``,this._lastMultHot=null,this._lastPhones=``,this._lastHearts=``,this._lastBadges=``,this._lastUltLabel=``,this._lastUltWidth=-1,this._lastShakWidth=-1,this._lastShakColor=``}hideLoader(){this.el.loader.classList.add(`hide`)}setHudVisible(e){this.el.hud.classList.toggle(`hide`,!e),!e&&this.el.truckWarn&&this.el.truckWarn.classList.remove(`show`)}setMutedIcon(e){this.el.muteBtn.innerHTML=e?mS:pS}setCountdown(e){this.el.countdown&&(e?(this.el.countdown.textContent=e,this.el.countdown.classList.add(`show`)):this.el.countdown.classList.remove(`show`))}updateMission(e,t=!1){if(!this.el.missionPill)return;if(!e){this.el.missionPill.classList.remove(`show`);return}this.el.missionPill.classList.add(`show`),this.el.missionPill.classList.toggle(`done`,t);let n=Math.min(e.target,Math.floor(e.progress));this.el.missionTag.textContent=t?`MISSION COMPLETE!`:`MISSION #${e.idx+1}`,this.el.missionReward.textContent=`+${e.reward}📱`,this.el.missionTxt.textContent=`${e.label} (${n}/${e.target})`,this.el.missionFill.style.width=`${Math.min(100,Math.round(n/e.target*100))}%`}updateTruckWarning(e){this.el.truckWarn&&(e===null?this.el.truckWarn.classList.remove(`show`):(this.el.truckWarn.style.left=`${Math.max(70,Math.min(window.innerWidth-70,e))}px`,this.el.truckWarn.classList.add(`show`)))}pulsePhones(){this.phonePopTimer=.12}toast(e,t=`#e6c67c`,n=1.8){this.el.banner.textContent=e,this.el.banner.style.color=t===`#5eff88`?`#8ad6ab`:t===`#ffe066`?`#e6c67c`:t===`#ff4d6d`?`#e88b96`:t===`#38bdf8`?`#8ecae6`:t,this.el.banner.classList.add(`show`),this.toastTimer=n}spawnBubble(e,t,n=`shop`,r=2.2){this.bubbles.length>=6&&this.bubbles.shift().el.remove();let i=document.createElement(`div`);i.className=`bubble bubble-${n}`,i.textContent=t,this.el.worldLayer.appendChild(i),this.bubbles.push({el:i,pos:e.clone(),t:r,max:r})}spawnPop(e,t,n=`#ffe066`){let r=document.createElement(`div`);r.className=`score-pop`,r.textContent=t,r.style.color=n,this.el.worldLayer.appendChild(r),this.pops.push({el:r,pos:e.clone(),t:.85,max:.85}),this.phonePopTimer=.16}clearWorldOverlays(){for(let e of this.bubbles)e.el.remove();for(let e of this.pops)e.el.remove();this.bubbles=[],this.pops=[]}update(e,t,n,r,i){let a=Math.floor(t.dist*2+t.phones*5),o=String(a).padStart(5,`0`);o!==this._lastScore&&(this._lastScore=o,this.el.score.textContent=o);let s=`${t.multiplier}X`;s!==this._lastMult&&(this._lastMult=s,this.el.mult.textContent=s);let c=t.double>0||t.ult>0||t.multiplier>=3;c!==this._lastMultHot&&(this._lastMultHot=c,this.el.mult.classList.toggle(`hot`,c));let l=String(t.phones);l!==this._lastPhones&&(this._lastPhones=l,this.el.phones.textContent=l),this.phonePopTimer>0?(this.phonePopTimer-=e,this.el.phonePill.style.transform=`scale(${1+Math.max(0,this.phonePopTimer)*.5})`):this.el.phonePill.style.transform!==`scale(1)`&&(this.el.phonePill.style.transform=`scale(1)`);let u=t.maxHearts||X.MAX_HEARTS,d=`${t.hearts}/${u}`;if(d!==this._lastHearts){this._lastHearts=d;let e=``;for(let n=0;n<u;n++)e+=`<span class="heart ${n<t.hearts?`on`:`off`}">${hS}</span>`;this.el.hearts.innerHTML=e}let f=Math.round(Math.min(100,Math.max(0,t.susp)));if(f!==this._lastShakWidth){this._lastShakWidth=f,this.el.shakFill.style.width=`${f}%`;let e=f<48?`#58b882`:f<76?`#e0b860`:`#d95b5b`;e!==this._lastShakColor&&(this._lastShakColor=e,this.el.shakFill.style.background=e),this.el.shakWrap.classList.toggle(`danger`,f>=72)}let p=Math.max(t.flash*.75,t.susp>62?(t.susp-62)/38*.35:0);this.el.vignette.style.opacity=String(Math.min(.7,p).toFixed(2)),this.el.speedLines.style.opacity=t.boost>0?`0.45`:t.combo>=20?`0.2`:`0`;let m=[];if(t.ult>0){if(t.horseFlight){let e={disco_spin:`GHODA DISCO`,handstand:`HANDSTAND`,headbang:`HEADBANG`,rodeo_buck:`RODEO`,diva_tilt:`DIVA HORSE`}[t.horseTrick]||`HORSE TOP`;m.push({label:`${e} · ${Math.ceil(t.ult)}S`,pct:Math.round(t.ult/X.ULT_DURATION*20)*5,col:`#d96b78`})}else t.concertMode?m.push({label:`CONCERT · ${Math.ceil(t.ult)}S`,pct:Math.round(t.ult/X.ULT_DURATION*20)*5,col:`#d96b96`}):m.push({label:`GHOST · ${Math.ceil(t.ult)}S`,pct:Math.round(t.ult/X.ULT_DURATION*20)*5,col:`#6fb2d8`})}t.double>0&&m.push({label:`RIVAL 2X · ${Math.ceil(t.double)}S`,pct:Math.round(t.double/X.DOUBLE_DURATION*20)*5,col:`#58b882`}),t.boost>0&&m.push({label:`LASSI · ${Math.ceil(t.boost)}S`,pct:Math.round(t.boost/6*20)*5,col:`#e6c67c`}),t.magnet>0&&m.push({label:`MAGNET · ${Math.ceil(t.magnet)}S`,pct:Math.round(t.magnet/8*20)*5,col:`#d98a4e`}),t.shield&&m.push({label:`SHIELD`,pct:100,col:`#e6c67c`}),t.rainActive&&m.push({label:`MONSOON`,pct:100,col:`#85b8d9`});let h=m.map(e=>`${e.label}:${e.pct}`).join(`|`);if(h!==this._lastBadges&&(this._lastBadges=h,this.el.badges.innerHTML=m.map(e=>`<div class="pu-badge" style="--c:${e.col}"><span class="pu-ring" style="--p:${e.pct}%"></span>${e.label}</div>`).join(``)),this.el.ultWrap){let e=t.ultNeed||100,n=t.ult>0,r=!n&&(t.ultCooldown||0)>0,i=!n&&!r&&t.ultCharge>=e;if(this.el.ultWrap.classList.toggle(`ready`,i),this.el.ultWrap.classList.toggle(`active`,n),n)this.el.ultLabel.textContent=t.horseFlight?t.horseReversed?`HORSE TOP! ${Math.ceil(t.ult)}S`:`FLY HORSE ${Math.ceil(t.ult)}S`:t.concertMode?`CONCERT ${Math.ceil(t.ult)}S`:`GHOST ${Math.ceil(t.ult)}S`,this.el.ultFill.style.width=`${Math.round(t.ult/X.ULT_DURATION*100)}%`;else if(r)this.el.ultLabel.textContent=`WAIT ${Math.ceil(t.ultCooldown)}S`,this.el.ultFill.style.width=`${Math.round(t.ultCooldown/60*100)}%`;else if(i)this.el.ultLabel.textContent=t.toyHorseUlt?`2x TAP: FLY HORSE!`:t.concertUlt?`2x TAP: CONCERT!`:`2x TAP/ENTER!`,this.el.ultFill.style.width=`100%`;else{let n=Math.min(e,Math.floor(t.ultCharge||0)),r=t.toyHorseUlt?`HORSE`:t.concertUlt?`ROCK`:`ULT`;this.el.ultLabel.textContent=`${r} ${n}/${e}`,this.el.ultFill.style.width=`${Math.round(n/e*100)}%`}this.el.ultFab&&(this.el.ultFab.classList.toggle(`show`,i),this.el.ultFab.classList.toggle(`horse`,!!t.toyHorseUlt),this.el.ultFab.classList.toggle(`concert`,!!t.concertUlt),i&&(this.el.ultFab.textContent=t.toyHorseUlt?`FLY TOY HORSE!`:t.concertUlt?`CONCERT BLAST!`:`GHOST MODE!`))}this.toastTimer>0&&(this.toastTimer-=e,this.toastTimer<=0&&this.el.banner.classList.remove(`show`));let g=e=>(this.projVec.copy(e).project(n),this.projVec.z>1?null:{x:(this.projVec.x*.5+.5)*r,y:(-this.projVec.y*.5+.5)*i});for(let n=this.bubbles.length-1;n>=0;n--){let a=this.bubbles[n];a.t-=e,a.pos.z+=t.speed*e*.9;let o=g(a.pos);if(a.t<=0||!o||o.y<-40||o.y>i+40){a.el.remove(),this.bubbles.splice(n,1);continue}let s=(a.el.offsetWidth||168)*.5+14,c=Math.max(s,Math.min(r-s,o.x)),l=Math.max(80,Math.min(i-52,o.y));a.el.style.transform=`translate3d(${c}px, ${l}px, 0) translate(-50%, -100%)`,a.el.style.opacity=String(Math.min(1,a.t*2.5))}for(let t=this.pops.length-1;t>=0;t--){let n=this.pops[t];n.t-=e,n.pos.y+=2.2*e;let r=g(n.pos);n.t<=0||!r?(n.el.remove(),this.pops.splice(t,1)):(n.el.style.transform=`translate3d(${r.x}px, ${r.y}px, 0) translate(-50%, -50%)`,n.el.style.opacity=String(Math.min(1,n.t/n.max*1.8)))}}showHome(e,{onStart:t,onOpenShop:n,onOpenRecords:r}){this.setHudVisible(!1),this.el.overlay.classList.remove(`hide`),this.el.overlay.classList.add(`parliament-bg`);let i=e.data,a=e.getEquippedOutfit(),o=e.getEquippedCharacter(),s=e.getSelectedPlace(),c=[o.cssFilter,a.cssFilter].filter(Boolean).join(` `);Math.max(0,i.ownedOutfits.length-1);let l=e.canAffordAny(),u=e.getNextLockedPlace();this.el.panel.innerHTML=`
      <div class="poster-wrap">
        <div class="home-topbar">
          <div class="wallet-pill" title="Banked Mango-Phones">
            <img src="./assets/phone/phone_mango.png" alt="Phones">
            <span>${i.wallet}</span>
          </div>
          <button id="btnQuickChar" class="equipped-pill" type="button" title="Switch Player">
            <span>PLAYER</span> · <b>${o.name} ▾</b>
          </button>
        </div>

        <img id="homeHeroImg" class="hero-cutout" src="${o.portrait||`./assets/hero/hero_title.png`}" alt="${o.name}" title="Tap to choose player" style="${c?`filter:${c} drop-shadow(0 14px 20px rgba(0,0,0,0.48));`:``}">

        <div class="logo-stack">
          <h1>CHANDNI CHOWK<br><span>DASH</span></h1>
          <div style="font-size:11px;font-weight:700;letter-spacing:.12em;color:var(--muted);margin-top:4px;">${s.name.toUpperCase()} · ${s.phoneMult}X PHONES</div>
        </div>

        <div class="home-card">
          <div class="home-stats" style="background:none;border:0;padding:0;backdrop-filter:none;">
            <div><b>${i.bestDistance||0}M</b><small>BEST DIST</small></div>
            <div><b>${i.bestScore}</b><small>BEST SCORE</small></div>
            <div><b>${i.gamesPlayed}</b><small>RUNS</small></div>
          </div>
          ${u?`
            <button id="btnNextGoal" class="home-goal-row" type="button">
              <div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--display);font-size:9.5px;letter-spacing:.04em;">
                <span style="color:var(--gold);">NEXT MAP · ${u.place.name.toUpperCase()}</span>
                <span style="color:var(--muted);">${u.bestDist}M / ${u.place.unlockDist}M</span>
              </div>
              <div style="height:4px;width:100%;background:rgba(255,255,255,0.1);border-radius:99px;overflow:hidden;">
                <div style="height:100%;width:${u.pct}%;background:var(--gold);border-radius:99px;"></div>
              </div>
            </button>
          `:``}
        </div>

        <div class="btn-row">
          <button id="btnStart" class="play-btn">TAP TO RUN</button>
        </div>
        <div class="nav-dock">
          <button id="btnPlayersHome" class="sec-btn">PLAYERS</button>
          <button id="btnShop" class="sec-btn shop-btn">
            SHOP${l?`<span class="notif-dot"></span>`:``}
          </button>
          <button id="btnPlaces" class="sec-btn">PLACES</button>
          <button id="btnRecords" class="sec-btn">RANKS</button>
        </div>
      </div>
    `,document.getElementById(`btnStart`).onclick=t,document.getElementById(`btnQuickChar`).onclick=()=>n(`characters`),document.getElementById(`homeHeroImg`).onclick=()=>n(`characters`),document.getElementById(`btnPlayersHome`).onclick=()=>n(`characters`);let d=document.getElementById(`btnNextGoal`);d&&(d.onclick=()=>n(`places`)),document.getElementById(`btnShop`).onclick=()=>n(`outfits`),document.getElementById(`btnPlaces`).onclick=()=>n(`places`),document.getElementById(`btnRecords`).onclick=r}showShop(e,t,{onSwitchTab:n,onBuyOutfit:r,onEquipOutfit:i,onBuyChar:a,onEquipChar:o,onSelectPlace:s,onBack:c}){this.setHudVisible(!1),this.el.overlay.classList.remove(`hide`),this.el.overlay.classList.add(`parliament-bg`);let l=e.data,u=e.getEquippedCharacter(),d=e.getEquippedOutfit(),f=``;if(t===`places`){let t=l.bestDistance||0;f=aS.map(n=>{let r=e.isPlaceUnlocked(n.id),i=l.selectedPlace===n.id,a=n.unlockDist>0?Math.min(100,Math.round(t/n.unlockDist*100)):100,o=Math.max(0,n.unlockDist-t),s=``;s=i?`<button class="card-btn active" disabled>SELECTED</button>`:r?`<button class="card-btn equip" data-select-place="${n.id}">SELECT</button>`:`<button class="card-btn locked" disabled>RUN ${n.unlockDist.toLocaleString()}M BEST (${o}M LEFT)</button>`;let c=n.unlockDist>0?`
          <div style="width:100%;display:flex;flex-direction:column;gap:3px;margin:2px 0;">
            <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:800;color:${r?`#4ade80`:`#ffe066`};">
              <span>${r?`GOAL COMPLETE!`:`BEST RUN GOAL`}</span>
              <span>${Math.min(t,n.unlockDist)}M / ${n.unlockDist}M</span>
            </div>
            <div style="height:6px;width:100%;background:rgba(255,255,255,0.14);border-radius:99px;overflow:hidden;">
              <div style="height:100%;width:${a}%;background:${r?`#4ade80`:n.accent};border-radius:99px;"></div>
            </div>
          </div>`:``;return`
          <div class="shop-card ${i?`equipped`:r?`owned`:``}">
            <div class="swatch-bar" style="width:100%;height:12px;">
              <span style="background:${n.accent}"></span>
              <span style="background:${n.skyFog}"></span>
            </div>
            <div class="shop-name" style="font-size:14px;">${n.name}</div>
            <div style="font-family:var(--display);font-size:10px;color:${n.accent};">${n.badge}</div>
            <div class="shop-desc">${n.desc}</div>
            ${c}
            ${s}
          </div>
        `}).join(``)}else f=t===`characters`?[...oS].sort((e,t)=>e.id===`kerry_minati`?-1:+(t.id===`kerry_minati`)).map(t=>{let n=e.ownsCharacter(t.id),r=l.equippedCharacter===t.id,i=l.wallet>=t.price,a=[t.cssFilter,d.cssFilter].filter(Boolean).join(` `),o=``;return o=r?`<button class="card-btn active" disabled>ACTIVE</button>`:n?`<button class="card-btn equip" data-equip-char="${t.id}">SELECT</button>`:t.unlockDays?`<button class="card-btn locked" disabled>DAY ${Math.min(l.loginStreak||1,t.unlockDays)}/${t.unlockDays} STREAK</button>`:i?`<button class="card-btn buy" data-buy-char="${t.id}"><img src="./assets/phone/phone_mango.png" alt="">${t.price}</button>`:`<button class="card-btn locked" disabled><img src="./assets/phone/phone_mango.png" alt="">${t.price}</button>`,`
          <div class="shop-card ${r?`equipped`:n?`owned`:``}">
            <div class="shop-preview">
              <img src="${t.portrait||`./assets/hero/hero_title.png`}" alt="${t.name}" style="${a?`filter:${a};`:``}">
            </div>
            <div class="swatch-bar"><span style="background:${t.badgeColor}"></span></div>
            <div class="shop-name">${t.name}</div>
            <div style="font-family:var(--display);font-size:9.5px;color:${t.badgeColor};">${t.abilityName} · ${t.moveStyle}</div>
            <div class="shop-desc">${t.abilityDesc}</div>
            ${o}
          </div>
        `}).join(``):sS.map(t=>{let n=e.ownsOutfit(t.id),r=l.equippedOutfit===t.id,i=l.wallet>=t.price,a=[u.cssFilter,t.cssFilter].filter(Boolean).join(` `),o=``;return o=r?`<button class="card-btn active" disabled>EQUIPPED</button>`:n?`<button class="card-btn equip" data-equip-outfit="${t.id}">EQUIP</button>`:i?`<button class="card-btn buy" data-buy-outfit="${t.id}"><img src="./assets/phone/phone_mango.png" alt="">${t.price}</button>`:`<button class="card-btn locked" disabled><img src="./assets/phone/phone_mango.png" alt="">${t.price}</button>`,`
          <div class="shop-card ${r?`equipped`:n?`owned`:``}">
            <div class="shop-preview">
              <img src="${u.portrait||`./assets/hero/hero_title.png`}" alt="${t.name}" style="${a?`filter:${a};`:``}">
            </div>
            <div class="swatch-bar">
              <span style="background:${t.swatch[0]}"></span>
              <span style="background:${t.swatch[1]}"></span>
            </div>
            <div class="shop-name">${t.name}</div>
            <div class="shop-desc">${t.desc}</div>
            ${o}
          </div>
        `}).join(``);this.el.panel.innerHTML=`
      <div class="shop-modal">
        <div class="shop-head">
          <h2>BAZAAR SHOP</h2>
          <div class="wallet-pill">
            <img src="./assets/phone/phone_mango.png" alt="Phones">
            <span>${l.wallet}</span>
          </div>
          <button id="btnShopBack" class="sec-btn" style="padding:8px 14px;font-size:12px;">BACK</button>
        </div>
        <div class="shop-tabs">
          <button id="tabOutfits" class="tab-btn ${t===`outfits`?`active`:``}">OUTFITS (16)</button>
          <button id="tabChars" class="tab-btn ${t===`characters`?`active`:``}">PLAYERS (${oS.length})</button>
          <button id="tabPlaces" class="tab-btn ${t===`places`?`active`:``}">PLACES (${aS.length})</button>
        </div>
        <div class="shop-grid">${f}</div>
      </div>
    `,document.getElementById(`btnShopBack`).onclick=c,document.getElementById(`tabOutfits`).onclick=()=>n(`outfits`),document.getElementById(`tabChars`).onclick=()=>n(`characters`),document.getElementById(`tabPlaces`).onclick=()=>n(`places`),this.el.panel.querySelectorAll(`[data-buy-outfit]`).forEach(e=>{e.onclick=()=>r(e.getAttribute(`data-buy-outfit`))}),this.el.panel.querySelectorAll(`[data-equip-outfit]`).forEach(e=>{e.onclick=()=>i(e.getAttribute(`data-equip-outfit`))}),this.el.panel.querySelectorAll(`[data-buy-char]`).forEach(e=>{e.onclick=()=>a(e.getAttribute(`data-buy-char`))}),this.el.panel.querySelectorAll(`[data-equip-char]`).forEach(e=>{e.onclick=()=>o(e.getAttribute(`data-equip-char`))}),this.el.panel.querySelectorAll(`[data-select-place]`).forEach(e=>{e.onclick=()=>s(e.getAttribute(`data-select-place`))})}showRecords(e,t,{onSaveName:n,onBack:r}){this.setHudVisible(!1),this.el.overlay.classList.remove(`hide`),this.el.overlay.classList.add(`parliament-bg`);let i=e.data,a=Math.max(0,i.ownedOutfits.length-1),o=Array.isArray(t)&&t.length?t:i.leaderboard,s=Array.isArray(t),c=(i.playerName||``).toLowerCase(),l=o.length?o.slice(0,10).map((e,t)=>{let n=e.player_name||e.name||`Delhi Runner`;return`
            <div class="lb-row ${n.toLowerCase()===c?`me`:``}">
              <span><b>#${t+1}</b> ${gS(n)} (${gS(e.character||e.char||`Chor`)})</span>
              <span style="color:var(--gold);font-family:var(--display);white-space:nowrap;">${Number(e.score)||0} · ${Number(e.phones)||0}📱</span>
            </div>
          `}).join(``):`<div style="font-size:12px;opacity:.75;padding:8px 0;">Play a run to claim #1 on the Global Leaderboard!</div>`;this.el.panel.innerHTML=`
      <div class="poster-wrap compact">
        <h2>${s?`GLOBAL LEADERBOARD`:`RECORDS & RANKS`}</h2>
        <div class="lb-status">${s?`LIVE CLOUDFLARE D1 TOP 10`:`SYNCING GLOBAL RANKS...`}</div>
        <div style="display:flex;gap:6px;width:100%;">
          <input id="inpPlayerName" value="${gS(i.playerName)}" maxlength="18" placeholder="Your Name" style="flex:1;padding:8px 11px;border-radius:10px;border:1px solid var(--border-strong);background:rgba(255,255,255,0.06);color:var(--ink);font-family:var(--body);font-weight:700;">
          <button id="btnSaveName" class="sec-btn" style="padding:7px 12px;font-size:11px;">SAVE</button>
        </div>
        <div class="stats-bar">
          <div><b>${i.wallet}</b><small>WALLET</small></div>
          <div><b>${i.npcDialoguesHeard||0}/100</b><small>NPC LINES</small></div>
          <div><b>${i.unlockedDialogues.length}/${fS}</b><small>MILESTONES</small></div>
        </div>
        <div class="stats-bar">
          <div><b>${i.bestDistance||0}M</b><small>BEST DIST</small></div>
          <div><b>${i.bestScore}</b><small>BEST SCORE</small></div>
          <div><b>${a}/16</b><small>OUTFITS</small></div>
        </div>
        <div style="width:100%;display:flex;flex-direction:column;gap:4px;max-height:190px;overflow-y:auto;">${l}</div>
        <div class="btn-row">
          <button id="btnRecBack" class="play-btn" style="font-size:16px;padding:11px 28px;">BACK HOME</button>
        </div>
      </div>
    `,document.getElementById(`btnSaveName`).onclick=()=>{n(document.getElementById(`inpPlayerName`).value)},document.getElementById(`btnRecBack`).onclick=r}showRevive({wallet:e,cost:t,score:n},{onRevive:r,onSkip:i}){this.el.overlay.classList.remove(`hide`),this.el.overlay.classList.remove(`parliament-bg`),this.el.panel.innerHTML=`
      <div class="poster-wrap compact">
        <div class="kicker">SECOND CHANCE</div>
        <h2>SAVE THIS RUN?</h2>
        <div class="big-score">${n}</div>
        <p class="tagline">Blast nearby traffic away with 2 Hearts + Chai Shield!</p>
        <div class="revive-bar"><div id="reviveFill"></div></div>
        <div class="btn-row">
          <button id="btnReviveNow" class="play-btn">SAVE ME (${t}📱)</button>
        </div>
        <div class="btn-row">
          <button id="btnSkipRevive" class="sec-btn">SKIP (WALLET: ${e}📱)</button>
        </div>
      </div>
    `,document.getElementById(`btnReviveNow`).onclick=r,document.getElementById(`btnSkipRevive`).onclick=i}setReviveProgress(e){let t=document.getElementById(`reviveFill`);t&&(t.style.width=`${Math.max(0,Math.min(100,e*100))}%`)}showPause(e,t,n){this.el.overlay.classList.remove(`hide`),this.el.overlay.classList.remove(`parliament-bg`),this.el.panel.innerHTML=`
      <div class="poster-wrap compact">
        <h2>PAUSED</h2>
        <p class="tagline">Chandni Chowk ruk gaya hai.</p>
        <div class="btn-row">
          <button id="btnResume" class="play-btn">RESUME</button>
        </div>
        <div class="btn-row">
          <button id="btnRestartPause" class="sec-btn">RESTART</button>
          <button id="btnHomePause" class="sec-btn">HOME</button>
        </div>
      </div>
    `,document.getElementById(`btnResume`).onclick=e,document.getElementById(`btnRestartPause`).onclick=t,document.getElementById(`btnHomePause`).onclick=n}showGameOver({score:e,dist:t,phones:n,bestScore:r,bestDistance:i,isNewBest:a,wallet:o,char:s,outfit:c,newlyUnlockedPlaces:l},{onReplay:u,onShop:d,onPlaces:f,onHome:p}){this.setHudVisible(!1),this.el.overlay.classList.remove(`hide`),this.el.overlay.classList.remove(`parliament-bg`);let m=l8.gameOver[Math.floor(Math.random()*l8.gameOver.length)],h=`Chandni Chowk Dash 3D mein maine ${t}m daud lagayi aur ${n} Mango-Phones uda liye! Score: ${e}.`,g=s&&s.portrait?s.portrait:`./assets/hero/hero_hit.png`,_=[s&&s.cssFilter,c&&c.cssFilter].filter(Boolean).join(` `),v=l&&l.length?`<div class="record-tag">MAP UNLOCKED: ${l.map(e=>e.name.toUpperCase()).join(` + `)}</div>`:``;this.el.panel.innerHTML=`
      <div class="poster-wrap compact" style="gap:12px;">
        <div class="over-head">
          <div class="over-avatar">
            <img src="${g}" alt="${gS(s?s.name:`Runner`)}" style="${_?`filter:${_};`:``}">
          </div>
          <div style="flex:1;min-width:0;">
            <h2 style="margin:0;font-size:18px;text-align:left;">${a?`NEW HIGH SCORE`:`RUN COMPLETE`}</h2>
            <div style="font-size:12px;color:var(--muted);line-height:1.25;margin-top:2px;">${m}</div>
          </div>
          <button id="btnShare" class="icon-btn" title="Copy Run Score" aria-label="Copy Run Score" style="flex-shrink:0;">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
          </button>
        </div>
        ${v}
        <div class="over-score-wrap">
          <span class="over-score-label">FINAL SCORE</span>
          <div class="big-score">${e.toLocaleString()}</div>
        </div>
        <div class="stats-bar">
          <div><b>${t}M</b><small>BEST ${i||t}M</small></div>
          <div><b>+${n}</b><small>WALLET ${o}</small></div>
          <div><b>${r}</b><small>TOP SCORE</small></div>
        </div>
        <div class="btn-row">
          <button id="btnReplay" class="play-btn" style="width:100%;">RUN AGAIN</button>
        </div>
        <div class="nav-dock-3">
          <button id="btnOverShop" class="sec-btn shop-btn">SHOP</button>
          <button id="btnOverPlaces" class="sec-btn">PLACES</button>
          <button id="btnOverHome" class="sec-btn">HOME</button>
        </div>
      </div>
    `,document.getElementById(`btnReplay`).onclick=u,document.getElementById(`btnOverShop`).onclick=d,document.getElementById(`btnOverPlaces`).onclick=f||d,document.getElementById(`btnOverHome`).onclick=p;let y=document.getElementById(`btnShare`);y&&(y.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(h).catch(()=>{}),y.style.borderColor=`var(--green)`,setTimeout(()=>{y.style.borderColor=``},1400)})}hideOverlay(){this.el.overlay.classList.add(`hide`)}},eC=e=>e[Math.floor(Math.random()*e.length)],tC=[{type:`phones`,target:25,reward:15,label:`Snatch 25 Phones`},{type:`rolls`,target:2,reward:20,label:`Roll 2 Handcarts`},{type:`closeCalls`,target:2,reward:25,label:`2 Close Calls`},{type:`slides`,target:2,reward:20,label:`Slide 2 Banners`},{type:`ult`,target:1,reward:30,label:`Activate Ultimate`},{type:`dist`,target:400,reward:35,label:`Sprint 400m`},{type:`phones`,target:60,reward:40,label:`Snatch 60 Phones`}];window.__audioStatus=()=>$.getStatus(),new class{constructor(){this.canvas=document.getElementById(`gameCanvas`),this.renderer=new a8({canvas:this.canvas,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25)),this.renderer.outputColorSpace=sn,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!1,this._tmpVec=new B,this.scene=new ns,this.dayFogColor=new U(`#f7c38d`),this.rainFogColor=new U(`#6b7b8f`),this.scene.fog=new ts(this.dayFogColor.clone(),46,158),this.camera=new l_(56,window.innerWidth/window.innerHeight,.2,240),this.camera.position.set(0,4.9,8.3),this.camera.lookAt(0,2.1,-18),this.setupLights(),this.tex=new d9(this.renderer),this.ui=new _S,this.entities=[],this.particles=[],this.particleGeo=new K(.14,.14,.14),this.particleMats=new Map,this.store=new lS,this.shopTab=`outfits`,this.mode=`loading`,this.paused=!1,this.elapsed=0,this.lastTime=0,this.hitStop=0,this.resumeTimer=0,this.reviveTimer=0,this.lineBags=new Map,this.lineCooldowns=new Map,this.state=this.createInitialState(!1),this.resize(),window.addEventListener(`resize`,()=>this.resize()),this.bindInputs(),this.boot()}setupLights(){this.hemi=new hg(`#ffe7c7`,`#694734`,1.18),this.scene.add(this.hemi),this.sun=new f_(`#fff1d0`,2.05),this.sun.position.set(16,26,18),this.sun.castShadow=!1,this.scene.add(this.sun),this.fill=new f_(`#ffb67a`,.55),this.fill.position.set(-14,10,-10),this.scene.add(this.fill)}resize(){let e=window.innerWidth,t=window.innerHeight;this.vw=e,this.vh=t,this.renderer.setSize(e,t,!1);let n=e/Math.max(1,t);this.camera.aspect=n,this.baseFov=n<.62?68:n<.85?62:52,this.baseCamZ=n<.68?9.35:n<.85?8.85:8.35,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix()}async boot(){await this.tex.loadAll(),this.env=new m9(this.scene,this.tex),this.obstacles=new h9(this.tex),this.chars=new eS(this.tex),this.hero=new _9(this.scene,this.tex),this.applyEquippedStyle(),this.uncle=this.chars.createUncleChaser(this.scene),this.spawner=new nS(this.scene,this.obstacles,this.chars),this.resetWorld(!1),this.ui.hideLoader(),this.showMenu(),this.lastTime=performance.now(),requestAnimationFrame(e=>this.loop(e))}createInitialState(e){let t=this.store?this.store.getEquippedCharacter():null,n=t&&t.stats||{},r=X.MAX_HEARTS+(n.extraHearts||0);return{playing:e,over:!1,dist:0,speed:e?X.BASE_SPEED*(n.speedMult||1):10,phones:0,cleanPhones:0,ultCharge:0,ultNeed:n.ultNeed||100,ult:0,ultCooldown:0,toyHorseUlt:!!n.toyHorseUlt,horseFlight:!1,horseReversed:!1,horseTrick:`disco_spin`,horseTrickTimer:0,skyOffset:0,kerryQuipTimer:6.5,concertUlt:!!n.concertUlt,concertMode:!1,concertPulseTimer:0,jumpBuf:0,slideBuf:0,coyote:0,resumeEase:0,bonusScore:0,revivedOnce:!1,missionIdx:0,missionProg:0,missionFlash:0,missionDistBase:0,runUnlockedPlaces:[],tipsShown:new Set,combo:0,multiplier:1,hearts:r,maxHearts:r,susp:0,firedMilestones:new Set,jumpsLeft:n.maxJumps||1,doubleSpin:0,lane:1,prevLane:1,x:0,targetX:0,y:0,floorY:0,vy:0,grounded:!0,onEntity:null,slide:0,roll:0,steal:0,hitT:0,inv:0,slowT:0,stumbleWindow:0,squash:0,shake:0,flash:0,double:0,boost:0,magnet:0,shield:!!n.startShield,rainActive:!1,rainTimer:0,nextRainDist:260+Math.random()*140,shopShoutTimer:10.5,uncleShoutTimer:0,npcDialogueTimer:0,camY:4.85,camX:0,camRoll:0}}clearEntities(){for(let e of this.entities)this.scene.remove(e.mesh);this.entities=[];for(let e of this.particles)this.scene.remove(e.mesh);this.particles=[],this.ui.clearWorldOverlays()}resetWorld(e){this.clearEntities(),this.state=this.createInitialState(e),this.spawner.reset(),this.spawner.update(this.entities,0,!1)}applyEquippedStyle(){this.hero&&this.hero.applyStyle(this.store.getEquippedOutfit(),this.store.getEquippedCharacter())}showMenu(){this.mode=`menu`,this.paused=!1,$.stopMusic(),$.stopAmbience(),$.stopVoice(),$.stopVoiceLoop(),this.resetWorld(!1),this.applyEquippedStyle(),this.ui.showHome(this.store,{onStart:()=>this.startGame(),onOpenShop:e=>this.showShop(e||`outfits`),onOpenRecords:()=>this.showRecords()})}showShop(e=`outfits`){this.mode=`shop`,this.shopTab=e,this.ui.showShop(this.store,e,{onSwitchTab:e=>{$.unlock(),$.play(`click`),this.showShop(e)},onBuyOutfit:e=>{$.unlock(),this.store.buyOutfit(e)&&($.play(`powerUp`),this.applyEquippedStyle(),this.showShop(`outfits`))},onEquipOutfit:e=>{$.unlock(),this.store.equipOutfit(e)&&($.play(`click`),this.applyEquippedStyle(),this.showShop(`outfits`))},onBuyChar:e=>{$.unlock(),this.store.buyCharacter(e)&&($.play(`powerUp`),this.applyEquippedStyle(),this.showShop(`characters`))},onEquipChar:e=>{$.unlock(),this.store.equipCharacter(e)&&($.play(`click`),this.applyEquippedStyle(),this.showShop(`characters`))},onSelectPlace:e=>{$.unlock(),this.store.selectPlace(e)&&($.play(`click`),this.env&&this.env.setTheme(e),this.showShop(`places`))},onBack:()=>{$.unlock(),$.play(`click`),this.showMenu()}})}showRecords(){this.mode=`records`;let e={onSaveName:e=>{$.unlock(),$.play(`click`),this.store.setPlayerName(e),this.showRecords()},onBack:()=>{$.unlock(),$.play(`click`),this.showMenu()}};this.ui.showRecords(this.store,null,e),this.store.fetchGlobalLeaderboard().then(t=>{this.mode===`records`&&t&&this.ui.showRecords(this.store,t,e)})}triggerDialogueEntry(e,t=2){if(!e)return;let n=performance.now()/1e3,r=e.text||e.id,i=this.lineCooldowns.get(r);if(i!==void 0&&n-i<60)return;this.lineCooldowns.set(r,n);let a=this.store.unlockDialogue(e.id),o=a?`UNLOCKED (${this.store.data.unlockedDialogues.length}/${fS})! `:``;this.ui.toast(`${o}${e.text}`,a?`#5eff88`:`#ffe066`,2.4),e.voice&&$.speak(e.voice,{vol:1.08,priority:t,category:`milestone`,cooldown:10,clipCooldown:60,fallbackPool:`all`})}triggerEventBank(e,t=1){let n=dS[e];if(!n||!n.length)return;let r=this.nextUniqueLine(`bank_${e}`,n,60);r&&this.triggerDialogueEntry(r,t)}nextUniqueLine(e,t,n=60){if(!t||!t.length)return null;let r=performance.now()/1e3,i=e=>typeof e==`string`?e:e.text||e.id,a=e=>{if(n<=0)return!0;let t=this.lineCooldowns.get(i(e));return t===void 0||r-t>=n},o=e=>{let t=e.slice();for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},s=this.lineBags.get(e);s&&s.length||(s=o(t),this.lineBags.set(e,s));for(let e=s.length-1;e>=0;e--)if(a(s[e])){let t=s.splice(e,1)[0];return this.lineCooldowns.set(i(t),r),t}s=o(t),this.lineBags.set(e,s);for(let e=s.length-1;e>=0;e--)if(a(s[e])){let t=s.splice(e,1)[0];return this.lineCooldowns.set(i(t),r),t}return null}checkMilestones(){let e=this.state,t=Math.floor(e.dist*2+e.phones*5);for(let n of uS){if(e.firedMilestones.has(n.id))continue;let r=!1;if((n.type===`score`&&t>=n.threshold||n.type===`cleanPhones`&&e.cleanPhones>=n.threshold||n.type===`dist`&&e.dist>=n.threshold||n.type===`combo`&&e.combo>=n.threshold)&&(r=!0),r){e.firedMilestones.add(n.id),this.triggerDialogueEntry(n,2);break}}}startGame(){$.unlock(),$.setMuted(!1),this.ui.setMutedIcon(!1),$.play(`start`),this.resetWorld(!0);let e=this.store.getSelectedPlace();this.dayFogColor.set(e.skyFog),this.env.setTheme(e.id),this.spawner.setCrowdScale(e.crowdScale),this.mode=`play`,this.paused=!1,this.hitStop=0,this.resumeTimer=0,this.reviveTimer=0,this.ui.setCountdown(null),this.ui.hideOverlay(),this.ui.setHudVisible(!0),this.refreshMissionHud();let t=this.store.getEquippedCharacter(),n=l8.charStartIntros&&l8.charStartIntros[t.id]||null,r=n?this.nextUniqueLine(`start_${t.id}`,n,60):null;if(t.id===`kerry_minati`)$.play(`micCheck`),this.ui.toast(r||`TOH KAISE HAIN AAP LOG?! KERRY MINATI · ${e.name.toUpperCase()} ${e.phoneMult}X`,`#ff4d6d`,3),setTimeout(()=>$.speak(`ult_kerry`,{vol:1.08,priority:2,category:`hero`,cooldown:.2,clipCooldown:30}),260),this.spawnParticles(new B(0,1.4,0),`#ff4d6d`,18,6);else if(t.id===`ustad_sur`)$.play(`concertBlast`),this.ui.toast(r||`MIC CHECK 1-2-3! PAMIJEET LIVE IN ${e.name.toUpperCase()}!`,`#f472b6`,3),setTimeout(()=>$.speak(`ult_pamijeet`,{vol:1.1,priority:2,category:`hero`,cooldown:.2,clipCooldown:30}),260),this.spawnParticles(new B(0,1.4,0),`#f472b6`,18,6);else if(t.id===`mantri_ji`)$.play(`vipIntro`),this.ui.toast(r||`MITROOON! GODI JI VIKAS EXPRESS · ${e.name.toUpperCase()} ${e.phoneMult}X`,`#fb923c`,3),setTimeout(()=>$.speak(`ult_godiji`,{vol:1.1,priority:2,category:`hero`,cooldown:.2,clipCooldown:30}),260),this.spawnParticles(new B(0,1.4,0),`#fb923c`,18,6);else{let n=this.nextUniqueLine(`hero_start`,l8.hero.start,60);this.ui.toast(r||`${t.name.toUpperCase()} (${t.abilityName}) · ${e.name.toUpperCase()} ${e.phoneMult}X`,`#ffe066`,2.6),n&&setTimeout(()=>$.speak(n.id,{vol:1.08,priority:1,category:`hero`,cooldown:.2,clipCooldown:60}),220)}$.startAmbience(),$.startMusic(),$.setIntensity(.36)}togglePause(e){if(this.mode!==`play`||this.state.over)return;let t=e===void 0?!this.paused:e;t!==this.paused&&(this.paused=t,this.paused?($.stopMusic(),$.stopVoice(),$.stopVoiceLoop(),this.ui.showPause(()=>this.togglePause(!1),()=>this.startGame(),()=>this.showMenu())):(this.ui.hideOverlay(),this.resumeTimer=1.2,this.state.resumeEase=.65,this.state.speed=Math.min(this.state.speed,X.BASE_SPEED*.55),$.startMusic(),this.state.horseFlight&&this.state.ult>0&&$.startVoiceLoop(`ult_kerry_fly`,{vol:1.18})))}getActiveMission(){return{...tC[this.state.missionIdx%tC.length],idx:this.state.missionIdx,progress:this.state.missionProg}}refreshMissionHud(){this.state.playing&&this.ui.updateMission(this.getActiveMission(),this.state.missionFlash>0)}progressMission(e,t=1){let n=this.state;if(!n.playing||n.over)return;let r=this.getActiveMission();r.type===e&&(n.missionProg+=t,n.missionProg>=r.target?(this.store.addMissionReward(r.reward),$.play(`newBest`),this.ui.toast(`MISSION COMPLETE! +${r.reward}📱 BANKED TO WALLET!`,`#5eff88`,2.6),this.spawnParticles(new B(n.x,n.y+1.5,0),`#5eff88`,22,6.5),n.missionFlash=.85,this.ui.updateMission({...r,progress:r.target},!0),setTimeout(()=>{this.state.playing&&!this.state.over&&(this.state.missionIdx++,this.state.missionProg=0,this.state.missionDistBase=this.state.dist,this.state.missionFlash=0,this.refreshMissionHud())},900)):this.refreshMissionHud())}spawnSwipeRipple(e,t){let n=document.createElement(`div`);n.className=`swipe-ring`,n.style.left=`${e}px`,n.style.top=`${t}px`,document.body.appendChild(n),setTimeout(()=>n.remove(),340)}bindInputs(){window.addEventListener(`keydown`,e=>{let t=e.target&&e.target.tagName;if(t===`INPUT`||t===`TEXTAREA`){if(e.key===`Enter`&&e.target.id===`inpPlayerName`){let e=document.getElementById(`btnSaveName`);e&&e.click()}return}let n={ArrowLeft:`L`,a:`L`,A:`L`,ArrowRight:`R`,d:`R`,D:`R`,ArrowUp:`U`,w:`U`,W:`U`," ":`U`,ArrowDown:`D`,s:`D`,S:`D`}[e.key];if(n&&(e.preventDefault(),$.unlock(),this.mode===`play`&&!this.paused?this.handleAction(n):(this.mode===`menu`||this.mode===`over`)&&e.key===` `&&this.startGame()),(e.key===`p`||e.key===`P`||e.key===`Escape`)&&this.togglePause(),(e.key===`m`||e.key===`M`)&&this.ui.setMutedIcon($.toggleMute()),e.key===`Enter`){if(this.mode===`menu`||this.mode===`over`)this.startGame();else if(this.mode===`play`&&!this.paused){let e=performance.now();e-(this.lastEnterAt||0)<480?(this.lastEnterAt=0,this.tryActivateUltimate()):this.lastEnterAt=e}}});let e=0,t=0,n=null,r=!1;this.canvas.addEventListener(`pointerdown`,i=>{n===null&&(n=i.pointerId,e=i.clientX,t=i.clientY,r=!1,$.unlock())}),this.canvas.addEventListener(`pointermove`,i=>{if(i.pointerId!==n||this.mode!==`play`||this.paused)return;let a=i.clientX-e,o=i.clientY-t;Math.hypot(a,o)<20||(r=!0,this.spawnSwipeRipple(i.clientX,i.clientY),Math.abs(a)>Math.abs(o)?this.handleAction(a>0?`R`:`L`):this.handleAction(o<0?`U`:`D`),n=null)});let i=e=>{if(e.pointerId===n){if(!r&&this.mode===`play`&&!this.paused){let t=performance.now();t-(this.lastTapAt||0)<380?(this.lastTapAt=0,this.spawnSwipeRipple(e.clientX,e.clientY),this.tryActivateUltimate()):this.lastTapAt=t}n=null}};this.canvas.addEventListener(`pointerup`,i),this.canvas.addEventListener(`pointercancel`,i),this.ui.el.ultWrap&&(this.ui.el.ultWrap.onclick=()=>{$.unlock(),this.tryActivateUltimate()}),this.ui.el.ultFab&&(this.ui.el.ultFab.onclick=()=>{$.unlock(),this.tryActivateUltimate()}),this.ui.el.pauseBtn.onclick=()=>this.togglePause(),this.ui.el.muteBtn.onclick=()=>{$.unlock(),this.ui.setMutedIcon($.toggleMute())},document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.mode===`play`&&!this.paused&&this.togglePause(!0)})}handleAction(e){let t=this.state;if(!t.over){if(e===`L`||e===`R`){let n=e===`L`?-1:1,r=Math.max(0,Math.min(2,t.lane+n));if(r!==t.lane){if(!t.horseFlight&&t.ult<=0){for(let e of this.entities)if(!(e.hit||e.smashed||e.nearMissed)&&(e.type===`truck`||e.type===`cart`)&&e.lane===t.lane){let n=e.z+e.halfLen;if(n<0&&n>-5.2&&t.y<e.roofY-.5){e.nearMissed=!0,this.awardPhone(2,new B(t.x,t.y+2.1,-.3)),this.ui.spawnPop(new B(t.x,t.y+2.65,-.4),`CLOSE CALL!`,`#5eff88`),this.progressMission(`closeCalls`,1);break}}}t.prevLane=t.lane,t.lane=r,t.targetX=X.LANES[r],$.play(`laneSwitch`,{from:t.prevLane-1,to:r-1})}}else if(e===`U`){if(t.horseFlight){t.skyOffset=1.1,$.play(`jump`),this.spawnParticles(new B(t.x,t.y+.4,0),`#ffd84d`,10,4.5);return}let e=this.store.getEquippedCharacter().stats||{};t.grounded||t.coyote>0||t.y-t.floorY<.24?(t.vy=X.JUMP_VEL*(e.jumpMult||1),t.grounded=!1,t.coyote=0,t.jumpBuf=0,t.jumpsLeft=Math.max(0,(e.maxJumps||1)-1),t.slide=0,t.roll=0,t.onEntity=null,t.squash=-.22,$.play(`jump`)):t.jumpsLeft>0?(t.jumpsLeft--,t.jumpBuf=0,t.vy=X.JUMP_VEL*(e.jumpMult||1)*.96,t.doubleSpin=.42,t.squash=-.25,$.play(`jump`),$.play(`powerUp`),this.spawnParticles(new B(t.x,t.y+.3,0),`#fb7185`,14,5.2)):t.jumpBuf=.16}else if(e===`D`){if(t.horseFlight){t.skyOffset=-1,$.play(`slide`);return}t.grounded?(t.slide=X.SLIDE_DURATION,t.squash=.22):(t.vy=X.SLAM_VEL,t.slide=X.SLIDE_DURATION),$.play(`slide`)}}}spawnParticles(e,t,n=12,r=4.5){this.particles.length>140&&(n=Math.min(n,4));let i=this.particleMats.get(t);i||(i=new W({color:t}),this.particleMats.set(t,i));for(let t=0;t<n;t++){let t=new G(this.particleGeo,i);t.position.copy(e),this.scene.add(t),this.particles.push({mesh:t,vx:(Math.random()-.5)*r,vy:2.5+Math.random()*5.2,vz:(Math.random()-.5)*r,life:.45+Math.random()*.35})}}tryActivateUltimate(){let e=this.state;if(this.mode!==`play`||this.paused||e.over)return;let t=e.ultNeed||100;if(e.ult>0||e.ultCooldown>0||e.ultCharge<t)return;e.ultCharge=0,e.ult=X.ULT_DURATION,e.ultCooldown=X.ULT_DURATION+60,e.susp=0,e.stumbleWindow=0,e.shake=.35,$.play(`doubleOn`),$.play(`powerUp`);let n=this.store.getEquippedCharacter(),r=n.id,i=!!(n.stats&&n.stats.toyHorseUlt),a=!!(n.stats&&n.stats.concertUlt);if(i)e.horseFlight=!0,e.horseReversed=!0,e.horseTrick=`disco_spin`,e.horseTrickTimer=2.4,e.skyOffset=0,e.grounded=!1,e.vy=0,this.store.unlockDialogue(`d121`),this.store.unlockDialogue(`d122`),$.startVoiceLoop(`ult_kerry_fly`,{vol:1.18}),setTimeout(()=>$.play(`horseWeird`,{trick:`headbang`}),420);else if(a)e.concertMode=!0,e.concertPulseTimer=.7,$.play(`concertBlast`),$.speak(`ult_pamijeet`,{vol:1.22,priority:3,category:`ult`,cooldown:0,bypassClipCooldown:!0});else{let e=r===`mantri_ji`?`ult_godiji`:`hero_lassi_0`;$.speak(e,{vol:1.2,priority:3,category:`ult`,cooldown:0,bypassClipCooldown:!0})}let o=r===`kerry_minati`?`HAWA MEIN UDD RAHA HAI! 15S TOY HORSE ON KERRY · 2X PHONES!`:a?`ROCKSTAR CONCERT SHOCKWAVE! 15S BLAST ALL TRAFFIC + 22M MAGNET!`:r===`mantri_ji`?`CHAAI GARAM! GODI JI VIP EXPRESS · 15S 2X PHONES!`:`GHOST ULTIMATE! 15S INVISIBLE · 2X PHONES · PHASE THROUGH!`;this.ui.toast(o,i?`#ff4d6d`:a?`#f43f5e`:`#38bdf8`,3.4),this.spawnParticles(new B(e.x,e.y+1.2,0),a?`#f43f5e`:i?`#ff4d6d`:`#38bdf8`,32,8.2),this.progressMission(`ult`,1)}awardPhone(e,t){let n=this.state,r=this.store.getSelectedPlace();n.combo++;let i=n.double>0||n.ult>0?2:1;n.multiplier=(r.phoneMult||1)*i;let a=Math.max(1,e)*n.multiplier;if(n.phones+=a,n.cleanPhones+=a,n.ult<=0&&n.ultCooldown<=0){let t=n.ultNeed||100,r=n.ultCharge;if(n.ultCharge=Math.min(t,n.ultCharge+Math.max(1,e)),r<t&&n.ultCharge>=t){$.play(`powerUp`);let e=n.toyHorseUlt?`TOY HORSE READY! DOUBLE-TAP OR 2x ENTER TO FLY & SWAP!`:n.concertUlt?`CONCERT READY! DOUBLE-TAP OR 2x ENTER TO BLAST TRAFFIC!`:`ULTIMATE READY! DOUBLE-TAP OR 2x ENTER FOR GHOST MODE!`;this.ui.toast(e,n.toyHorseUlt||n.concertUlt?`#f43f5e`:`#38bdf8`,2.8)}}this.ui.pulsePhones(),$.play(`steal`,{combo:Math.min(7,n.combo)}),this.progressMission(`phones`,Math.max(1,e)),(n.combo===10||n.combo===25)&&this.ui.toast(n.combo===25?`BAZAAR FEVER! 25x STREAK!`:`ON FIRE! 10x STREAK!`,`#ffd84d`,1.7),this.checkMilestones()}triggerStumble(e){let t=this.state;if(t.inv>0)return;if(t.stumbleWindow>0){this.takeDamage(`UNCLE NE PAKAD LIYA!`),t.stumbleWindow=0;return}t.lane=t.prevLane,t.targetX=X.LANES[t.lane],t.stumbleWindow=4.8,t.susp=Math.min(92,Math.max(t.susp+32,74)),t.slowT=.72,t.hitT=.34,t.shake=.28,$.play(`stumble`);let n=this.nextUniqueLine(`uncle`,l8.uncle,60);n&&($.play(`uncle`,{id:n.id}),this.ui.spawnBubble(new B(t.x,2.5,2.6),n.text,`uncle`,2.2));let r=e||this.nextUniqueLine(`stumble`,l8.stumble,60);r&&this.ui.toast(r,`#ffd166`,1.6)}takeDamage(e){let t=this.state;if(!(t.inv>0||t.over)){if(t.shield)t.shield=!1,t.inv=1.2,this.hitStop=.048,$.play(`shield`),this.ui.toast(`CHAI SHIELD NE BACHA LIYA!`,`#ffe066`,1.8),this.spawnParticles(new B(t.x,t.y+1.1,0),`#ffd54f`,16,6);else{if(t.hearts--,t.inv=1.65,t.hitT=.48,t.shake=.46,t.flash=.55,t.slowT=.9,t.stumbleWindow=4.5,t.susp=Math.max(t.susp,76),t.combo=0,t.cleanPhones=0,this.hitStop=.055,t.multiplier=(t.double>0?2:1)*(this.store.getSelectedPlace().phoneMult||1),$.play(`hit`),setTimeout(()=>$.play(`heartLost`),110),t.hearts>0){let e=this.nextUniqueLine(`hero_hit`,l8.hero.hit,60);e&&setTimeout(()=>$.speak(e.id,{vol:1.08,priority:2,category:`hero`,cooldown:4,clipCooldown:60}),150)}t.hearts===1&&setTimeout(()=>$.play(`lowHealth`),480),this.ui.toast(e,`#ff7b7b`,1.8),t.hearts<=0&&(!t.revivedOnce&&this.store.data.wallet>=50?this.offerRevive():this.endGame())}}}offerRevive(){let e=this.state;this.mode=`revive`,this.reviveTimer=4.5,$.stopMusic();let t=Math.floor(e.dist*2+e.phones*5);this.ui.showRevive({wallet:this.store.data.wallet,cost:50,score:t},{onRevive:()=>this.executeRevive(),onSkip:()=>{this.reviveTimer=0,this.ui.hideOverlay(),this.endGame()}})}executeRevive(){if(this.mode!==`revive`)return;if(!this.store.spendRevive(50)){this.ui.hideOverlay(),this.endGame();return}let e=this.state;e.revivedOnce=!0,e.hearts=Math.min(e.maxHearts,2),e.shield=!0,e.inv=2.6,e.susp=0,e.stumbleWindow=0,e.slowT=0,e.shake=.35;for(let e of this.entities)(e.type===`truck`||e.type===`cart`||e.type===`banner`||e.type===`pothole`)&&e.z>-28&&e.z<10&&(e.hit=!0,e.smashed=!0,e.mesh.visible=!1);this.mode=`play`,this.ui.hideOverlay(),this.resumeTimer=.9,$.play(`powerUp`),$.play(`shield`),$.startMusic(),this.ui.toast(`CHAI REVIVE! TRAFFIC CLEAR · 2 HEARTS + SHIELD!`,`#5eff88`,2.6),this.spawnParticles(new B(e.x,e.y+1.2,0),`#ffd84d`,30,8.5)}endGame(){let e=this.state;if(e.over)return;e.over=!0,$.stopMusic(),$.stopAmbience(),$.stopVoice(),$.stopVoiceLoop(),$.setRain(!1),setTimeout(()=>$.play(`gameOver`),180);let t=this.nextUniqueLine(`hero_gameover`,l8.hero.gameOver,60);t&&setTimeout(()=>$.speak(t.id,{pan:0,vol:1.12,priority:3,category:`gameover`,cooldown:0,clipCooldown:60}),620);let n=Math.floor(e.dist),r=Math.floor(e.dist*2+e.phones*5),i=this.store.bankRun({score:r,dist:n,phones:e.phones});this.store.submitGlobalScore({score:r,phones:e.phones,dist:n}),i.isNewBest&&setTimeout(()=>$.play(`newBest`),1900),setTimeout(()=>{this.mode=`over`;let t=[...e.runUnlockedPlaces||[]];for(let e of i.newlyUnlockedPlaces||[])t.some(t=>t.id===e.id)||t.push(e);this.ui.showGameOver({score:r,dist:n,phones:e.phones,bestScore:i.bestScore,bestDistance:i.bestDistance,isNewBest:i.isNewBest,wallet:i.wallet,newlyUnlockedPlaces:t,char:this.store.getEquippedCharacter(),outfit:this.store.getEquippedOutfit()},{onReplay:()=>this.startGame(),onShop:()=>this.showShop(`outfits`),onPlaces:()=>this.showShop(`places`),onHome:()=>this.showMenu()})},820)}update(e){if(this.mode===`revive`){this.reviveTimer-=e,this.ui.setReviveProgress(this.reviveTimer/4.5),this.reviveTimer<=0&&(this.ui.hideOverlay(),this.endGame());return}if(this.resumeTimer>0){this.resumeTimer-=e;let t=Math.ceil(this.resumeTimer*2.5);this.ui.setCountdown(this.resumeTimer>.15?String(Math.min(3,Math.max(1,t))):`GO!`),this.resumeTimer<=0&&this.ui.setCountdown(null);return}if(this.hitStop>0){this.hitStop-=e;return}let t=this.state;this.elapsed+=e;let n=this.store.getEquippedCharacter().stats||{},r=t.playing?Math.min(X.MAX_SPEED,X.BASE_SPEED+t.dist*X.SPEED_RAMP)*(n.speedMult||1):10;if(t.boost>0&&(r*=X.BOOST_MULT),t.slowT>0&&(r*=X.SLOW_MULT),t.over&&(r=0),t.speed=R.lerp(t.speed,r,Math.min(1,e*4.5)),t.playing&&!t.over){let n=t.dist;t.dist+=t.speed*e*.44,this.getActiveMission().type===`dist`&&t.missionFlash<=0&&this.progressMission(`dist`,t.dist-n);let r=this.store.updateBestDistanceLive(t.dist);if(r.length){for(let e of r)t.runUnlockedPlaces.some(t=>t.id===e.id)||t.runUnlockedPlaces.push(e);$.play(`newBest`);let e=r[r.length-1];this.ui.toast(`MAP UNLOCKED! ${e.name.toUpperCase()} (${e.unlockDist}M GOAL · ${e.phoneMult}X PHONES!)`,`#5eff88`,3.4),this.spawnParticles(new B(t.x,t.y+1.6,0),`#5eff88`,28,7.5)}}for(let n of[`slide`,`roll`,`steal`,`hitT`,`inv`,`slowT`,`stumbleWindow`,`shake`,`flash`,`double`,`boost`,`magnet`,`ult`,`ultCooldown`,`doubleSpin`,`jumpBuf`,`coyote`,`resumeEase`,`npcDialogueTimer`])t[n]>0&&(t[n]=Math.max(0,t[n]-e));t.squash*=5e-4**e,t.playing&&!t.over&&(!t.rainActive&&t.dist>=t.nextRainDist?(t.rainActive=!0,t.rainTimer=22,t.nextRainDist=t.dist+360+Math.random()*150,$.setRain(!0),this.ui.toast(`DELHI KI BAARISH! PUDDLES SE BACHNA!`,`#8ed0ff`,2.4)):t.rainActive&&(t.rainTimer-=e,t.rainTimer<=0&&(t.rainActive=!1,$.setRain(!1),this.ui.toast(`MAUSAM SAAF HO GAYA!`,`#ffe066`,1.8)))),this.env.update(e,t.speed,this.elapsed,+!!t.rainActive);let i=this.env.rainWeight;if(this.scene.fog.color.copy(this.dayFogColor).lerp(this.rainFogColor,i),this.sun.intensity=R.lerp(2.05,1.08,i),this.hemi.intensity=R.lerp(1.18,.88,i),t.shopShoutTimer-=e,t.playing&&!t.over&&t.shopShoutTimer<=0){t.shopShoutTimer=14+Math.random()*6;let e=this.env.getVisibleShopAnchor();if(e){let n=this.nextUniqueLine(t.rainActive?`vendorsRain`:`vendors`,t.rainActive?l8.vendorsRain:l8.vendors,60);n&&(this.ui.spawnBubble(e,n.text,`shop`,2.6),$.vendorCry(-.85,n.id,.2))}}for(let n=this.entities.length-1;n>=0;n--){let r=this.entities[n],i=(t.speed+(r.extraSpeed||0))*e;if(r.z+=i,r.mesh.position.z=r.z,r.musicBlasted){r.smashTime=(r.smashTime||0)+e;let t=r.lane===0?-1:r.lane===2?1:r.blastSide||1;r.mesh.position.x+=t*13*e,r.mesh.position.y+=(14-r.smashTime*16)*e,r.mesh.rotation.z+=t*4.2*e,r.mesh.rotation.x-=2.4*e}else if(r.type===`truck`&&r.wheels){let e=i/.52;for(let t of r.wheels)t.rotation.x+=e;r.moving&&!r.honked&&r.z>-42&&r.z<-26&&(r.honked=!0,$.play(`horn`))}else if(r.type===`cart`&&r.smashed)r.smashTime+=e,r.mesh.position.x+=(r.lane===0?-11:11)*e,r.mesh.position.y+=(8.5-r.smashTime*19)*e,r.mesh.rotation.z+=6*e;else if(r.type===`coin`)r.phone.rotation.y+=e*3.4,r.mesh.position.y=r.baseY+Math.sin(this.elapsed*4.2+r.phase)*.14;else if(r.type===`powerup`)r.spin.rotation.y+=e*2.8,r.ring.rotation.z-=e*2.4,r.mesh.position.y=r.baseY+Math.sin(this.elapsed*3.6+r.phase)*.18;else if(r.type===`customer`)r.stolen?(r.stolenTime+=e,r.body.position.y=Math.abs(Math.sin(r.stolenTime*14))*.35,r.body.rotation.z=Math.sin(r.stolenTime*22)*.14):(r.phoneBeacon.rotation.y+=e*3.2,r.phoneBeacon.position.y=2.55+Math.sin(this.elapsed*3.5+r.phase)*.12,r.body.rotation.z=Math.sin(this.elapsed*2.2+r.phase)*.025);else if(r.type===`rival`)r.badge.position.y=2.75+Math.sin(this.elapsed*4.6)*.16,r.halo.rotation.z+=e*2.2,r.body.position.y=Math.abs(Math.sin(this.elapsed*6))*.08;else if(r.type===`pothole`&&r.ripple){let e=(this.elapsed*1.4+r.lane)%1;r.ripple.scale.setScalar(.5+e*2.2),r.ripple.material.opacity=(1-e)*.55}if(r.z>X.DESPAWN_BEHIND)r.ripple&&r.ripple.material&&r.ripple.material.dispose(),this.scene.remove(r.mesh),this.entities.splice(n,1);else if((r.type===`cart`||r.type===`truck`||r.type===`banner`)&&!r.smashed){let e=r.z-(r.halfLen||1)>1.2&&Math.abs(X.LANES[r.lane]-t.x)<1.6;r.mesh.visible=!e}}this.spawner.nextZ+=t.speed*e,this.spawner.update(this.entities,t.dist,t.rainActive);for(let n=this.particles.length-1;n>=0;n--){let r=this.particles[n];r.life-=e,r.vy-=18*e,r.mesh.position.x+=r.vx*e,r.mesh.position.y+=r.vy*e,r.mesh.position.z+=(r.vz+t.speed*.4)*e,r.mesh.rotation.x+=6*e,r.mesh.rotation.y+=5*e,r.life<=0&&(this.scene.remove(r.mesh),this.particles.splice(n,1))}let a=(t.rainActive?X.LANE_SNAP_SPEED*.74:X.LANE_SNAP_SPEED)*(n.laneSnapMult||1);t.x=R.lerp(t.x,t.targetX,Math.min(1,e*a)),$.setPlayerX(t.x/X.LANE_WIDTH),$.setSpeed(t.speed),t.playing&&!t.over&&(this.updatePhysicsAndCollisions(e),this.checkMilestones()),this.hero.update(t,this.elapsed,e);let o=t.playing&&(t.susp>44||t.stumbleWindow>0),s=t.stumbleWindow>0?2.55:R.lerp(5.2,2.25,Math.max(0,(t.susp-44)/56));this.uncle.update(t.x*.88,s,o,this.elapsed);let c=t.x*.52,l=4.85+t.y*.62,u=this.baseCamZ||8.35,d=t.horseFlight?u+1.25:u,f=this.baseFov+(t.boost>0?11:t.horseFlight?6:Math.min(6,(t.speed-X.BASE_SPEED)*.24));t.camX=R.lerp(t.camX,c,Math.min(1,e*8.5)),t.camY=R.lerp(t.camY,l,Math.min(1,e*7.5)),t.camZ=R.lerp(t.camZ||u,d,Math.min(1,e*4.5)),t.camRoll=R.lerp(t.camRoll,(t.x-t.targetX)*.015,Math.min(1,e*9));let p=this.camera.fov;this.camera.fov=R.lerp(this.camera.fov,f,Math.min(1,e*5)),Math.abs(this.camera.fov-p)>.015&&this.camera.updateProjectionMatrix();let m=t.shake>0?(Math.random()-.5)*.58*t.shake:0,h=t.shake>0?(Math.random()-.5)*.58*t.shake:0;this.camera.position.set(t.camX+m,t.camY+h,t.camZ),this.camera.lookAt(t.camX*.65,2.15+t.y*.45,-18),this.camera.rotation.z+=t.camRoll,this.env.skyDome.position.copy(this.camera.position);let g=null;if(t.playing&&!t.over&&!t.horseFlight){let e=null;for(let n of this.entities)n.type===`truck`&&n.moving&&!n.hit&&n.z<-18&&n.z>-76&&(!e||n.z>e.z)&&(e=n),this.store.data.gamesPlayed===0&&n.z>-24&&n.z<-14&&(n.type===`cart`&&!t.tipsShown.has(`cart`)?(t.tipsShown.add(`cart`),this.ui.toast(`TIP: SWIPE UP / SPACE TO VAULT & ROLL ON CARTS!`,`#ffe066`,2.2)):n.type===`banner`&&!t.tipsShown.has(`banner`)?(t.tipsShown.add(`banner`),this.ui.toast(`TIP: SWIPE DOWN / S TO SLIDE UNDER BANNERS!`,`#ffe066`,2.2)):n.type===`truck`&&n.hasRamp&&!t.tipsShown.has(`ramp`)&&(t.tipsShown.add(`ramp`),this.ui.toast(`TIP: RUN UP THE GREEN-LIT RAMP TO ROOFTOP!`,`#5eff88`,2.2)));e&&(this._tmpVec.set(X.LANES[e.lane],2.4,e.z).project(this.camera),this._tmpVec.z<1&&(g=(this._tmpVec.x*.5+.5)*this.vw))}this.ui.updateTruckWarning(g),this.ui.update(e,t,this.camera,this.vw,this.vh),$.setIntensity(Math.min(1,t.speed/X.MAX_SPEED))}updatePhysicsAndCollisions(e){let t=this.state,n=0,r=null,i=null;for(let e of this.entities){if(e.smashed||e.hit||e.type!==`truck`&&e.type!==`cart`||Math.abs(t.x-X.LANES[e.lane])>1.34)continue;let a=e.z+e.halfLen,o=e.z-e.halfLen;if(e.type===`truck`&&e.hasRamp){let o=a+e.rampLen;if(0<=o+.35&&0>=a-.9){let a=R.clamp(+o/e.rampLen,0,1),s=a*e.roofY;(t.climbingTruck===e||t.onEntity===e||a<=.68||t.y>=s-1.15)&&(s>n&&(n=s,r=e),i=e)}}if(0<=a+.35&&0>=o-.25){let a=t.climbingTruck===e||i===e||t.onEntity===e;(a||t.y>=e.roofY-.52)&&(e.roofY>n&&(n=e.roofY,r=e),a&&(i=e))}}i?t.climbingTruck=i:t.climbingTruck&&(t.climbingTruck.z-t.climbingTruck.halfLen>.6||Math.abs(t.x-X.LANES[t.climbingTruck.lane])>1.5)&&(t.climbingTruck=null);let a=this.store.getEquippedCharacter().stats||{};if(t.floorY=n,t.ult>0&&t.horseFlight){t.horseReversed=!0,t.skyOffset*=.06**e;let n=3.55+Math.sin(this.elapsed*3.8)*.28+t.skyOffset;if(t.y=R.lerp(t.y,n,Math.min(1,e*6.5)),t.vy=0,t.grounded=!1,t.onEntity=null,Math.random()<e*16){let e=Math.random()<.33?`#ff4d6d`:Math.random()<.5?`#ffd84d`:`#38bdf8`;this.spawnParticles(new B(t.x+(Math.random()-.5)*.6,t.y+.4,.5),e,1,2.2)}if(t.horseTrickTimer-=e,t.horseTrickTimer<=0){let e=this.nextUniqueLine(`horseTricks`,[`disco_spin`,`handstand`,`headbang`,`rodeo_buck`,`diva_tilt`],0)||`disco_spin`;t.horseTrick=e,t.horseTrickTimer=2.7+Math.random()*.7,t.shake=.2,$.play(`horseWeird`,{trick:e}),this.store.unlockDialogue(`d122`);let n=this.nextUniqueLine(`kerryWeirdHorse`,l8.kerryWeirdHorse,60)||eC(l8.kerryWeirdHorse),r={disco_spin:`GHODA DISCO MODE!`,handstand:`UPSIDE-DOWN HANDSTAND!`,headbang:`TURBO HEADBANG!`,rodeo_buck:`RODEO ON KERRY!`,diva_tilt:`BOLLYWOOD DIVA HORSE!`}[e]||`WEIRD HORSE MODE!`;this.ui.toast(n,`#ff4d6d`,2.6),this.ui.spawnBubble(new B(t.x,t.y+2.6,-.4),`${r} ${n}`,`uncle`,2.5),this.spawnParticles(new B(t.x,t.y+1.2,0),`#ff4d6d`,18,6.8)}}else{if(t.horseFlight&&(t.horseFlight=!1,t.horseReversed=!1,t.inv=Math.max(t.inv,2.5),t.shake=.34,$.stopVoiceLoop(),$.speak(`ult_kerry_land`,{vol:1.25,priority:4,category:`ult_land`,cooldown:0,bypassClipCooldown:!0}),this.ui.toast(`AAAAH! GIR GAYA! TOY HORSE LANDED!`,`#ff4d6d`,2.8),this.spawnParticles(new B(t.x,t.y+.6,0),`#ffd84d`,24,7.2)),t.toyHorseUlt&&(t.kerryQuipTimer-=e,t.kerryQuipTimer<=0)){t.kerryQuipTimer=14+Math.random()*5;let e=this.nextUniqueLine(`kerryRoasts`,l8.kerryRoasts,60);e&&this.ui.spawnBubble(new B(t.x,t.y+2.4,-.2),e,`rival`,2.3),this.store.unlockDialogue(eC([`d123`,`d124`,`d125`]))}if(i&&t.vy<=2.5&&t.y<t.floorY?(t.y=t.floorY,t.vy=0,t.grounded=!0,t.onEntity=r):(t.vy-=X.GRAVITY*(a.gravityMult||1)*e,t.y+=t.vy*e),t.y<=t.floorY){let e=!t.grounded;if(t.y=t.floorY,t.coyote=.11,t.jumpsLeft=a.maxJumps||1,t.doubleSpin=0,e&&t.vy<-9){if(t.squash=.22,r&&r.type===`cart`&&!r.rolled){r.rolled=!0,t.roll=X.ROLL_DURATION,$.play(`landCart`),setTimeout(()=>$.play(`roll`),100);let e=this.nextUniqueLine(`hero_roll`,l8.hero.roll,60);e&&(setTimeout(()=>$.speak(e.id,{vol:1.04,priority:1,category:`hero`,cooldown:4,clipCooldown:60}),160),this.ui.toast(e.text,`#ffe066`,1.5)),this.spawnParticles(new B(t.x,r.roofY+.3,0),`#ff9f1c`,16,5.8),this.progressMission(`rolls`,1),r.props&&(r.props.visible=!1)}else $.play(`land`),this.spawnParticles(new B(t.x,t.floorY+.1,0),`#d9c29e`,5,2.5)}t.vy=0,t.grounded=!0,t.onEntity=r,t.jumpBuf>0&&(t.jumpBuf=0,t.vy=X.JUMP_VEL*(a.jumpMult||1),t.grounded=!1,t.coyote=0,t.jumpsLeft=Math.max(0,(a.maxJumps||1)-1),t.slide=0,t.roll=0,t.onEntity=null,t.squash=-.22,$.play(`jump`))}else t.grounded=!1,t.onEntity=null}if(t.ult>0&&t.concertMode){t.susp=0,t.concertPulseTimer-=e,t.concertPulseTimer<=0&&(t.concertPulseTimer=1.6,$.play(`concertBlast`));for(let e of this.entities)e.musicBlasted||e.smashed||e.collected||((e.type===`truck`||e.type===`cart`||e.type===`banner`||e.type===`pothole`)&&e.z>-16&&e.z<4?(e.musicBlasted=!0,e.smashed=!0,e.hit=!0,e.blastSide=Math.random()<.5?-1:1,t.shake=Math.max(t.shake,.18),this.spawnParticles(new B(X.LANES[e.lane],1.4,e.z),Math.random()<.5?`#f43f5e`:`#fde047`,14,7.2),(e.type===`truck`||e.type===`cart`)&&this.ui.spawnPop(new B(X.LANES[e.lane],2.5,e.z),`ROCK BLAST!`,`#f472b6`)):e.type===`customer`&&!e.stolen&&e.z>-10&&e.z<2&&(e.stolen=!0,e.phoneBeacon.visible=!1,this.awardPhone(1,new B(X.LANES[e.lane],2.2,e.z)),this.spawnParticles(new B(X.LANES[e.lane],1.6,e.z),`#fde047`,8,4.5)))}else t.concertMode&&(t.concertMode=!1,t.inv=Math.max(t.inv,2),this.ui.toast(`ENCORE OVER! 60S RECHARGE BEFORE NEXT CONCERT!`,`#ffe066`,2.4));let o=t.slide>0?.9:1.82;for(let i of this.entities){if(i.collected||i.smashed)continue;let s=Math.abs(t.x-X.LANES[i.lane]),c=(a.magnetRange||0)>3.5||t.ult>0,l=t.magnet>0?24:t.concertMode?22:t.horseFlight?18:t.ult>0?12:a.magnetRange||0;if(i.type===`coin`&&(t.magnet>0||c)&&i.z>-l&&i.z<2.2){let n=t.magnet>0||t.horseFlight?13:8.5;i.mesh.position.x=R.lerp(i.mesh.position.x,t.x,Math.min(1,e*n)),i.z=R.lerp(i.z,0,Math.min(1,e*10)),i.baseY=R.lerp(i.baseY,t.y+1,Math.min(1,e*10)),Math.hypot(i.mesh.position.x-t.x,i.z)<1.45&&(i.collected=!0,i.mesh.visible=!1,this.awardPhone(1,new B(t.x,t.y+1.8,0)),this.spawnParticles(new B(t.x,t.y+1.2,0),`#ffe066`,6,3.5))}else if(!(s>(i.type===`truck`||i.type===`cart`||i.type===`banner`||i.type===`pothole`?1.06:a.magnetRange>=3?1.42:1.24))){if(i.type===`truck`||i.type===`cart`){if(i.hit||t.ult>0)continue;if(i.type===`truck`&&i.hasRamp&&(t.climbingTruck===i||r===i)){t.y=Math.max(t.y,n);continue}let e=i.z+i.halfLen,o=i.z-i.halfLen;if(0<=e&&0>=o&&t.y<i.roofY-.5){let n=Math.abs(t.x-t.targetX)>.32&&e>1.05;(t.boost>0||a.smashCarts)&&i.type===`cart`?(i.smashed=!0,i.hit=!0,t.shake=.25,this.hitStop=.045,$.play(`smash`),this.awardPhone(2,new B(X.LANES[i.lane],1.8,i.z)),this.spawnParticles(new B(X.LANES[i.lane],1.1,i.z),`#a3e635`,22,7)):n?this.triggerStumble():(i.hit=!0,this.takeDamage(i.type===`truck`?`TRUCK SE TAKKAR! RAMP USE KARO!`:`THELE SE TAKKAR!`))}}else if(i.type===`banner`)!i.hit&&t.ult<=0&&Math.abs(i.z)<.72&&(t.y+o>i.bottomY+.08&&t.y<i.topY?(i.hit=!0,this.takeDamage(`SAR JHUKA KE SLIDE MAARNI THI!`)):!i.cleared&&t.slide>0&&t.y<i.bottomY&&(i.cleared=!0,this.awardPhone(1,new B(t.x,t.y+1.5,0)),this.ui.spawnPop(new B(t.x,t.y+2.1,-.3),`CLEAN SLIDE!`,`#38bdf8`),this.progressMission(`slides`,1)));else if(i.type===`pothole`){if(!i.hit&&t.ult<=0&&Math.abs(i.z)<i.halfLen&&t.y<.28){if(i.hit=!0,t.boost>0)this.spawnParticles(new B(t.x,.2,0),`#8f7254`,8,4);else if(i.kind===`big`)this.takeDamage(`BADA GADDHA! DILLI KI SADAK!`);else if(i.kind===`wet`){$.play(`splash`),t.slowT=.85,t.combo=0,t.shake=.16,$.speak(`hero_pothole_0`,{vol:1.05,priority:1,category:`hero`,cooldown:4,clipCooldown:60});let e=this.nextUniqueLine(`pothole`,l8.pothole,60);e&&this.ui.toast(e,`#8ed0ff`,1.4),this.spawnParticles(new B(t.x,.3,0),`#8ed0ff`,16,5)}else{$.play(`stumble`),t.slowT=.8,t.hitT=.28,t.shake=.15,$.speak(`hero_pothole_0`,{vol:1.05,priority:1,category:`hero`,cooldown:4,clipCooldown:60});let e=this.nextUniqueLine(`pothole`,l8.pothole,60);e&&this.ui.toast(e,`#ffd166`,1.4),this.spawnParticles(new B(t.x,.25,0),`#8a6b4c`,10,4)}}}else if(i.type===`coin`)Math.abs(i.z)<1.15&&Math.abs(i.baseY-(t.y+1))<1.35&&(i.collected=!0,i.mesh.visible=!1,t.steal=.16,this.awardPhone(1,new B(t.x,t.y+1.9,0)),this.spawnParticles(new B(t.x,t.y+1.3,0),`#ffe066`,7,3.8));else if(i.type===`customer`){if(!i.stolen&&Math.abs(i.z)<1.35&&(t.y<1.55||t.horseFlight)){if(i.stolen=!0,i.phoneBeacon.visible=!1,t.steal=.26,t.ult<=0&&(t.susp=Math.min(100,t.susp+11*(a.heatMult||1))),this.awardPhone(1,new B(t.x,t.y+2.1,0)),t.npcDialogueTimer<=0){t.npcDialogueTimer=15;let e=this.store.nextSequentialNpcIndex(l8.victim.length),n=l8.victim[e];n&&(setTimeout(()=>$.play(`victim`,{x:i.lane-1,id:n.id}),90),this.ui.spawnBubble(new B(X.LANES[i.lane],2.55,i.z),`#${e+1}/${l8.victim.length} · ${n.text}`,`victim`,2.5))}this.spawnParticles(new B(t.x,t.y+1.4,0),`#60d6ff`,10,4.2)}}else if(i.type===`rival`){if(!i.triggered&&Math.abs(i.z)<1.4&&(t.y<1.65||t.horseFlight)){i.triggered=!0,i.badge.visible=!1,i.halo.visible=!1,t.double=X.DOUBLE_DURATION,t.steal=.28,$.play(`doubleOn`);let e=this.nextUniqueLine(`rival`,l8.rival,60);e&&(setTimeout(()=>$.speakFromPool(`rival`,e.id,{pan:(i.lane-1)*.65,vol:1.12,priority:2,category:`rival`,cooldown:4,clipCooldown:60,strictShuffle:!0}),120),this.ui.spawnBubble(new B(X.LANES[i.lane],2.65,i.z),e.text,`rival`,2.4)),this.ui.toast(`DOUBLE DHAMAKA! 2X PHONES FOR 20S!`,`#5eff88`,2.4),this.spawnParticles(new B(t.x,t.y+1.5,0),`#5eff88`,22,6)}}else i.type===`powerup`&&Math.abs(i.z)<1.25&&Math.abs(i.baseY-(t.y+1))<1.45&&(i.collected=!0,i.mesh.visible=!1,$.play(`powerUp`),i.kind===`lassi`?(t.boost=6,t.shake=.28,setTimeout(()=>$.play(`lassi`),100),this.ui.toast(`PEHALWAN KI LASSI! TURBO SMASH!`,`#ffe066`,2.2)):i.kind===`magnet`?(t.magnet=8,this.ui.toast(`JALEBI MAGNET! PHONES KHUD AAYENGE!`,`#ff9f1c`,2)):i.kind===`shield`?(t.shield=!0,this.ui.toast(`CHAI SHIELD ON! EK TAKKAR MAAF!`,`#ffd166`,2)):(t.susp=Math.max(0,t.susp-65),t.stumbleWindow=0,this.ui.toast(`NIMBU PANI! UNCLE PEECHE CHHOOT GAYA!`,`#b5f552`,2)),this.spawnParticles(new B(t.x,t.y+1.3,0),`#ffffff`,16,5.5))}}if(t.susp=Math.max(0,t.susp-e*3.6),t.susp>=76&&(t.uncleShoutTimer-=e,t.uncleShoutTimer<=0)){t.uncleShoutTimer=8;let e=this.nextUniqueLine(`uncle`,l8.uncle,60);e&&($.play(`uncle`,{id:e.id}),this.ui.spawnBubble(new B(t.x,2.5,2.4),e.text,`uncle`,2.2))}t.susp>=100&&(t.susp=35,this.takeDamage(`UNCLE NE DHAR LIYA!`))}loop(e){let t=Math.min(.035,(e-this.lastTime)/1e3||.016);this.lastTime=e;let n=this.mode===`menu`||this.mode===`shop`||this.mode===`records`;this.mode!==`loading`&&!this.paused&&!n&&(this.update(t),this.renderer.render(this.scene,this.camera)),requestAnimationFrame(e=>this.loop(e))}};