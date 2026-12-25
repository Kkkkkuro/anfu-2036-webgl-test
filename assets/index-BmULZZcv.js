(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ol="187",Vu=0,Hl=1,Wu=2,Os=1,Xu=2,Ps=3,gn=0,Qt=1,Gt=2,Qi=0,Bs=1,Gl=2,Vl=3,Wl=4,Yu=5,$i=100,qu=101,Ku=102,$u=103,Zu=104,ju=200,Ju=201,Qu=202,ed=203,yh=204,bh=205,td=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,sa=0,ra=1,oa=2,Vs=3,aa=4,la=5,ca=6,ha=7,wh=0,hd=1,ud=2,Jn=0,Th=1,Eh=2,Ah=3,Rh=4,Ch=5,Ph=6,al=7,Xl="attached",dd="detached",Lh=300,is=301,Ws=302,go=303,_o=304,Ti=1e3,cn=1001,Wr=1002,St=1003,Ih=1004,Ls=1005,At=1006,Br=1007,Cn=1008,ln=1009,Dh=1010,Nh=1011,Xs=1012,ll=1013,Ln=1014,mn=1015,xn=1016,cl=1017,hl=1018,ss=1020,Fh=35902,Uh=35899,Oh=1021,Bh=1022,jt=1023,di=1026,hi=1027,ul=1028,dl=1029,Ei=1030,fl=1031,pl=1033,kr=33776,zr=33777,Hr=33778,Gr=33779,ua=35840,da=35841,fa=35842,pa=35843,ma=36196,ga=37492,_a=37496,va=37488,xa=37489,Xr=37490,Ma=37491,Sa=37808,ya=37809,ba=37810,wa=37811,Ta=37812,Ea=37813,Aa=37814,Ra=37815,Ca=37816,Pa=37817,La=37818,Ia=37819,Da=37820,Na=37821,Fa=36492,Ua=36494,Oa=36495,Ba=36283,ka=36284,Yr=36285,za=36286,kh=2200,fd=2201,pd=2202,Ys=2300,qs=2301,vo=2302,Yl=2303,Zi=2400,ji=2401,qr=2402,ml=2500,zh=2501,md=0,Hh=1,Ha=2,gd=3200,Ks=0,_d=1,ci="",yt="srgb",un="srgb-linear",Kr="linear",ft="srgb",xo=7680,vd=519,xd=512,Md=513,Sd=514,Gh=515,yd=516,bd=517,Vh=518,Wh=519,Xh=35044,ql="300 es",Pn=2e3,$s=2001;function wd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Yh(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Td(){const s=Zs("canvas");return s.style.display="block",s}const Kl={};function $r(...s){const e="THREE."+s.shift();console.log(e,...s)}function qh(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function De(...s){s=qh(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ze(...s){s=qh(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function es(...s){const e=s.join(" ");e in Kl||(Kl[e]=!0,De(...s))}function Ed(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ad={[sa]:sa,[oa]:ca,[aa]:aa,[Vs]:la,[ra]:ra,[ca]:oa,[ha]:ha,[la]:Vs};class fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $l=1234567;const ks=Math.PI/180,rs=180/Math.PI;function zn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function tt(s,e,t){return Math.max(e,Math.min(t,s))}function gl(s,e){return(s%e+e)%e}function Rd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Cd(s,e,t){return s!==e?(t-s)/(e-s):0}function zs(s,e,t){return(1-t)*s+t*e}function Pd(s,e,t,n){return zs(s,e,1-Math.exp(-t*n))}function Ld(s,e=1){return e-Math.abs(gl(s,e*2)-e)}function Id(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Dd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Nd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Fd(s,e){return s+Math.random()*(e-s)}function Ud(s){return s*(.5-Math.random())}function Od(s){s!==void 0&&($l=s);let e=$l+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bd(s){return s*ks}function kd(s){return s*rs}function zd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Hd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Kh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Gd(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*u,a*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ao(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _l(s,e){if(e.constructor===Float32Array)return s;const t=ao(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function vl(s,e){if(e.constructor===Float32Array)return s;const t=ao(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Ge={DEG2RAD:ks,RAD2DEG:rs,generateUUID:zn,clamp:tt,euclideanModulo:gl,mapLinear:Rd,inverseLerp:Cd,lerp:zs,damp:Pd,pingpong:Ld,smoothstep:Id,smootherstep:Dd,randInt:Nd,randFloat:Fd,randFloatSpread:Ud,seededRandom:Od,degToRad:Bd,radToDeg:kd,isPowerOfTwo:zd,ceilPowerOfTwo:Hd,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:Gd,normalize:vl,denormalize:_l};class Ye{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(d!==_||l!==h||c!==f||u!==m){let p=l*h+c*f+u*m+d*_;p<0&&(h=-h,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){const x=Math.acos(p),y=Math.sin(x);g=Math.sin(g*x)/y,a=Math.sin(a*x)/y,l=l*g+h*a,c=c*g+f*a,u=u*g+m*a,d=d*g+_*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+m*a,d=d*g+_*a;const x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-a*f,e[t+2]=c*m+u*f+a*h-l*d,e[t+3]=u*m-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mo=new P,Zl=new qt;class We{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],_=i[0],p=i[3],g=i[6],x=i[1],y=i[4],M=i[7],T=i[2],S=i[5],v=i[8];return r[0]=o*_+a*x+l*T,r[3]=o*p+a*y+l*S,r[6]=o*g+a*M+l*v,r[1]=c*_+u*x+d*T,r[4]=c*p+u*y+d*S,r[7]=c*g+u*M+d*v,r[2]=h*_+f*x+m*T,r[5]=h*p+f*y+m*S,r[8]=h*g+f*M+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,m=t*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(e,t)),this}rotate(e){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const So=new We,jl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const s={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?Kr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[un]:{primaries:e,whitePoint:n,transfer:Kr,toXYZ:jl,fromXYZ:Jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:jl,fromXYZ:Jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),s}const et=Vd();function Qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Di;class Wd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=Zs("canvas")),Di.width=e.width,Di.height=e.height;const i=Di.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xd=0;class xl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(yo(i[o].image)):r.push(yo(i[o]))}else r=yo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function yo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let Yd=0;const bo=new P;class Dt extends fi{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=cn,i=cn,r=At,o=Cn,a=jt,l=ln,c=Dt.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=zn(),this.name="",this.source=new xl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Lh;Dt.DEFAULT_ANISOTROPY=1;class xt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(f+1)/2,T=(g+1)/2,S=(u+h)/4,v=(d+_)/4,b=(m+p)/4;return y>M&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=v/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=b/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=v/r,i=b/r),this.set(n,i,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(d-_)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qd extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Dt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new xl(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends qd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class $h extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kd extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class He{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,d,h,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,d,h,f,m,_,p)}set(e,t,n,i,r,o,a,l,c,u,d,h,f,m,_,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),o=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=o*u,f=o*d,m=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h-_*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,f=o*d,m=a*u,_=a*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-h*d,t[8]=m*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-_*d}else if(e.order==="XZY"){const h=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,Zd)}lookAt(e,t,n){const i=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ni.crossVectors(n,on),ni.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ni.crossVectors(n,on)),ni.normalize(),lr.crossVectors(on,ni),i[0]=ni.x,i[4]=lr.x,i[8]=on.x,i[1]=ni.y,i[5]=lr.y,i[9]=on.y,i[2]=ni.z,i[6]=lr.z,i[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],y=n[7],M=n[11],T=n[15],S=i[0],v=i[4],b=i[8],F=i[12],C=i[1],I=i[5],W=i[9],$=i[13],L=i[2],O=i[6],D=i[10],k=i[14],U=i[3],H=i[7],G=i[11],V=i[15];return r[0]=o*S+a*C+l*L+c*U,r[4]=o*v+a*I+l*O+c*H,r[8]=o*b+a*W+l*D+c*G,r[12]=o*F+a*$+l*k+c*V,r[1]=u*S+d*C+h*L+f*U,r[5]=u*v+d*I+h*O+f*H,r[9]=u*b+d*W+h*D+f*G,r[13]=u*F+d*$+h*k+f*V,r[2]=m*S+_*C+p*L+g*U,r[6]=m*v+_*I+p*O+g*H,r[10]=m*b+_*W+p*D+g*G,r[14]=m*F+_*$+p*k+g*V,r[3]=x*S+y*C+M*L+T*U,r[7]=x*v+y*I+M*O+T*H,r[11]=x*b+y*W+M*D+T*G,r[15]=x*F+y*$+M*k+T*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],_=e[7],p=e[11],g=e[15],x=l*f-c*h,y=a*f-c*d,M=a*h-l*d,T=o*f-c*u,S=o*h-l*u,v=o*d-a*u;return t*(_*x-p*y+g*M)-n*(m*x-p*T+g*S)+i*(m*y-_*T+g*v)-r*(m*M-_*S+p*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],_=e[13],p=e[14],g=e[15],x=t*a-n*o,y=t*l-i*o,M=t*c-r*o,T=n*l-i*a,S=n*c-r*a,v=i*c-r*l,b=u*_-d*m,F=u*p-h*m,C=u*g-f*m,I=d*p-h*_,W=d*g-f*_,$=h*g-f*p,L=x*$-y*W+M*I+T*C-S*F+v*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=(a*$-l*W+c*I)*O,e[1]=(i*W-n*$-r*I)*O,e[2]=(_*v-p*S+g*T)*O,e[3]=(h*S-d*v-f*T)*O,e[4]=(l*C-o*$-c*F)*O,e[5]=(t*$-i*C+r*F)*O,e[6]=(p*M-m*v-g*y)*O,e[7]=(u*v-h*M+f*y)*O,e[8]=(o*W-a*C+c*b)*O,e[9]=(n*C-t*W-r*b)*O,e[10]=(m*S-_*M+g*x)*O,e[11]=(d*M-u*S-f*x)*O,e[12]=(a*F-o*I-l*b)*O,e[13]=(t*I-n*F+i*b)*O,e[14]=(_*y-m*T-p*x)*O,e[15]=(u*T-d*y+h*x)*O,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,m=r*d,_=o*u,p=o*d,g=a*d,x=l*c,y=l*u,M=l*d,T=n.x,S=n.y,v=n.z;return i[0]=(1-(_+g))*T,i[1]=(f+M)*T,i[2]=(m-y)*T,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(h+g))*S,i[6]=(p+x)*S,i[7]=0,i[8]=(m+y)*v,i[9]=(p-x)*v,i[10]=(1-(h+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ni.set(i[0],i[1],i[2]).length();const a=Ni.set(i[4],i[5],i[6]).length(),l=Ni.set(i[8],i[9],i[10]).length();r<0&&(o=-o),yn.copy(this);const c=1/o,u=1/a,d=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,t.setFromRotationMatrix(yn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Pn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Pn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===$s)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Pn,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Pn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===$s)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ni=new P,yn=new He,$d=new P(0,0,0),Zd=new P(1,1,1),ni=new P,lr=new P,on=new P,Ql=new He,ec=new qt;class ei{constructor(e=0,t=0,n=0,i=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ec.setFromEuler(this),this.setFromQuaternion(ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class Ml{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jd=0;const tc=new P,Fi=new qt,Xn=new He,cr=new P,vs=new P,Jd=new P,Qd=new qt,nc=new P(1,0,0),ic=new P(0,1,0),sc=new P(0,0,1),rc={type:"added"},ef={type:"removed"},Ui={type:"childadded",child:null},wo={type:"childremoved",child:null};class bt extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new P,t=new ei,n=new qt,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new We}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(nc,e)}rotateY(e){return this.rotateOnAxis(ic,e)}rotateZ(e){return this.rotateOnAxis(sc,e)}translateOnAxis(e,t){return tc.copy(e).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nc,e)}translateY(e){return this.translateOnAxis(ic,e)}translateZ(e){return this.translateOnAxis(sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cr.copy(e):cr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(vs,cr,this.up):Xn.lookAt(cr,vs,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(Xn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),wo.child=e,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bt.DEFAULT_UP=new P(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jt extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tf={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Eo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=gl(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Eo(o,r,e+1/3),this.g=Eo(o,r,e),this.b=Eo(o,r,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){const n=Zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return et.workingToColorSpace(Yt.copy(this),e),Math.round(tt(Yt.r*255,0,255))*65536+Math.round(tt(Yt.g*255,0,255))*256+Math.round(tt(Yt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Yt.copy(this),t);const n=Yt.r,i=Yt.g,r=Yt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=yt){et.workingToColorSpace(Yt.copy(this),e);const t=Yt.r,n=Yt.g,i=Yt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(hr);const n=zs(ii.h,hr.h,t),i=zs(ii.s,hr.s,t),r=zs(ii.l,hr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new xe;xe.NAMES=Zh;class Sl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new Sl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oc extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bn=new P,Yn=new P,Ao=new P,qn=new P,Oi=new P,Bi=new P,ac=new P,Ro=new P,Co=new P,Po=new P,Lo=new xt,Io=new xt,Do=new xt;class Rn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){bn.subVectors(i,t),Yn.subVectors(n,t),Ao.subVectors(e,t);const o=bn.dot(bn),a=bn.dot(Yn),l=bn.dot(Ao),c=Yn.dot(Yn),u=Yn.dot(Ao),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Lo.setScalar(0),Io.setScalar(0),Do.setScalar(0),Lo.fromBufferAttribute(e,t),Io.fromBufferAttribute(e,n),Do.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Lo,r.x),o.addScaledVector(Io,r.y),o.addScaledVector(Do,r.z),o}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Yn.subVectors(e,t),bn.cross(Yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),bn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Oi.subVectors(i,n),Bi.subVectors(r,n),Ro.subVectors(e,n);const l=Oi.dot(Ro),c=Bi.dot(Ro);if(l<=0&&c<=0)return t.copy(n);Co.subVectors(e,i);const u=Oi.dot(Co),d=Bi.dot(Co);if(u>=0&&d<=u)return t.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Oi,o);Po.subVectors(e,r);const f=Oi.dot(Po),m=Bi.dot(Po);if(m>=0&&f<=m)return t.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Bi,a);const p=u*m-f*d;if(p<=0&&d-u>=0&&f-m>=0)return ac.subVectors(r,i),a=(d-u)/(d-u+(f-m)),t.copy(i).addScaledVector(ac,a);const g=1/(p+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class sn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),dr.subVectors(this.max,xs),ki.subVectors(e.a,xs),zi.subVectors(e.b,xs),Hi.subVectors(e.c,xs),si.subVectors(zi,ki),ri.subVectors(Hi,zi),gi.subVectors(ki,Hi);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-gi.z,gi.y,si.z,0,-si.x,ri.z,0,-ri.x,gi.z,0,-gi.x,-si.y,si.x,0,-ri.y,ri.x,0,-gi.y,gi.x,0];return!No(t,ki,zi,Hi,dr)||(t=[1,0,0,0,1,0,0,0,1],!No(t,ki,zi,Hi,dr))?!1:(fr.crossVectors(si,ri),t=[fr.x,fr.y,fr.z],No(t,ki,zi,Hi,dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Kn=[new P,new P,new P,new P,new P,new P,new P,new P],wn=new P,ur=new sn,ki=new P,zi=new P,Hi=new P,si=new P,ri=new P,gi=new P,xs=new P,dr=new P,fr=new P,_i=new P;function No(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){_i.fromArray(s,r);const a=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),u=n.dot(_i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Lt=new P,pr=new Ye;let nf=0;class hn extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?ao(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXY(t,pr.x,pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_l(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vl(e,this.array)}}class jh extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Jh extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Nt extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const sf=new sn,Ms=new P,Fo=new P;class Hn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);const t=Ms.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ms,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(Fo)),this.expandByPoint(Ms.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let rf=0;const fn=new He,Uo=new bt,Gi=new P,an=new sn,Ss=new sn,kt=new P;class en extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wd(e)?Jh:jh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return Uo.lookAt(e),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(an.min,Ss.min),an.expandByPoint(kt),kt.addVectors(an.max,Ss.max),an.expandByPoint(kt)):(an.expandByPoint(Ss.min),an.expandByPoint(Ss.max))}an.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)kt.fromBufferAttribute(a,c),l&&(Gi.fromBufferAttribute(e,c),kt.add(Gi)),i=Math.max(i,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new P,l[F]=new P;const u=new P,d=new P,h=new P,f=new Ye,m=new Ye,_=new Ye,p=new P,g=new P;function x(F,C,I){c[F]=c[C]=c[I]=1,u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,I),f.fromBufferAttribute(r,F),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,I),d.sub(u),h.sub(u),m.sub(f),_.sub(f);const W=1/(m.x*_.y-_.x*m.y);isFinite(W)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(W),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(W),a[F].add(p),a[C].add(p),a[I].add(p),l[F].add(g),l[C].add(g),l[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let F=0,C=y.length;F<C;++F){const I=y[F],W=I.start,$=I.count;for(let L=W,O=W+$;L<O;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new P,T=new P,S=new P,v=new P;function b(F){S.fromBufferAttribute(i,F),v.copy(S);const C=a[F];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),T.crossVectors(v,C);const W=T.dot(l[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,W)}for(let F=0,C=n.count;F<C;++F)c[F]&&b(F);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,d=new P;if(e)for(let h=0,f=e.count;h<f;h+=3){const m=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)h[m++]=c[f++]}return new hn(h,u,d)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class of{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xh,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=lc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=lc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function lc(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=zn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const $t=new P;class yl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ao(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_l(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vl(e,this.data.array)}}const Oo=new P,af=new P,lf=new We;class li{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Oo.subVectors(n,t).cross(af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Oo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lf.getNormalMatrix(e),i=this.coplanarPoint(Oo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let cf=0;class vn extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=Bs,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=bh,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const $n=new P,Bo=new P,mr=new P,gr=new P;class er{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Bo.copy(e).add(t).multiplyScalar(.5),mr.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(Bo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(mr),a=gr.dot(this.direction),l=-gr.dot(mr),c=gr.lengthSq(),u=Math.abs(1-o*o);let d,h,f,m;if(u>0)if(d=o*l-a,h=o*a-l,m=r*u,d>=0)if(h>=-m)if(h<=m){const _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Bo).addScaledVector(mr,h),f}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);const n=$n.dot(this.direction),i=$n.dot($n)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,i,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=n.x-o.x,x=n.y-o.y,y=n.z-o.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(u);let v,b,F,C,I,W,$,L,O,D,k,U;if(M>=T&&M>=S?(F=l,W=d,O=m,U=g,l>=0?(v=c,b=u,C=h,I=f,$=_,L=p,D=x,k=y):(v=u,b=c,C=f,I=h,$=p,L=_,D=y,k=x)):T>=S?(F=c,W=h,O=_,U=x,c>=0?(v=u,b=l,C=f,I=d,$=p,L=m,D=y,k=g):(v=l,b=u,C=d,I=f,$=m,L=p,D=g,k=y)):(F=u,W=f,O=p,U=y,u>=0?(v=l,b=c,C=d,I=h,$=m,L=_,D=g,k=x):(v=c,b=l,C=h,I=d,$=_,L=m,D=x,k=g)),F===0)return null;const H=v/F,G=b/F,V=1/F,K=C-H*W,ee=I-G*W,X=$-H*O,te=L-G*O,oe=D-H*U,le=k-G*U,ae=oe*te-le*X,ye=K*le-ee*oe,Ue=X*ee-te*K;if(i){if(ae<0||ye<0||Ue<0)return null}else if((ae<0||ye<0||Ue<0)&&(ae>0||ye>0||Ue>0))return null;const ge=ae+ye+Ue;if(ge===0)return null;const Te=V*(ae*W+ye*O+Ue*U);return(ge>0?Te<0:Te>0)?null:this.at(Te/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const cc=new He,vi=new er,_r=new Hn,hc=new P,vr=new P,xr=new P,Mr=new P,ko=new P,Sr=new P,uc=new P,yr=new P;class dt extends bt{constructor(e=new en,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],d=r[l];u!==0&&(ko.fromBufferAttribute(d,e),o?Sr.addScaledVector(ko,u):Sr.addScaledVector(ko.sub(t),u))}t.add(Sr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),vi.copy(e.ray).recast(e.near),!(_r.containsPoint(vi.origin)===!1&&(vi.intersectSphere(_r,hc)===null||vi.origin.distanceToSquared(hc)>(e.far-e.near)**2))&&(cc.copy(r).invert(),vi.copy(e.ray).applyMatrix4(cc),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){const p=h[m],g=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,T=y;M<T;M+=3){const S=a.getX(M),v=a.getX(M+1),b=a.getX(M+2);i=br(this,g,e,n,c,u,d,S,v,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const x=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);i=br(this,o,e,n,c,u,d,x,y,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){const p=h[m],g=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,T=y;M<T;M+=3){const S=M,v=M+1,b=M+2;i=br(this,g,e,n,c,u,d,S,v,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){const x=p,y=p+1,M=p+2;i=br(this,o,e,n,c,u,d,x,y,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function hf(s,e,t,n,i,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===gn,a),l===null)return null;yr.copy(a),yr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(yr);return c<t.near||c>t.far?null:{distance:c,point:yr.clone(),object:s}}function br(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,vr),s.getVertexPosition(l,xr),s.getVertexPosition(c,Mr);const u=hf(s,e,t,n,vr,xr,Mr,uc);if(u){const d=new P;Rn.getBarycoord(uc,vr,xr,Mr,d),i&&(u.uv=Rn.getInterpolatedAttribute(i,a,l,c,d,new Ye)),r&&(u.uv1=Rn.getInterpolatedAttribute(r,a,l,c,d,new Ye)),o&&(u.normal=Rn.getInterpolatedAttribute(o,a,l,c,d,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new P,materialIndex:0};Rn.getNormal(vr,xr,Mr,h.normal),u.face=h,u.barycoord=d}return u}const ys=new xt,dc=new xt,fc=new xt,uf=new xt,pc=new He,wr=new P,zo=new Hn,mc=new He,Ho=new er;class df extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xl,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wr),this.boundingBox.expandByPoint(wr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wr),this.boundingSphere.expandByPoint(wr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(i),e.ray.intersectsSphere(zo)!==!1&&(mc.copy(i).invert(),Ho.copy(e.ray).applyMatrix4(mc),!(this.boundingBox!==null&&Ho.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ho)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;dc.fromBufferAttribute(i.attributes.skinIndex,e),fc.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ys.copy(t),t.set(0,0,0,0)):(ys.set(t.x,t.y,t.z,1),t.set(0,0,0)),ys.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=fc.getComponent(r);if(o!==0){const a=dc.getComponent(r);pc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(uf.copy(ys).applyMatrix4(pc),o)}}return t.isVector4&&(t.w=ys.w),t.applyMatrix4(this.bindMatrixInverse)}}class bl extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class tr extends Dt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=St,u=St,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const gc=new He,ff=new He;class wl{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:ff;gc.multiplyMatrices(a,t[r]),gc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new wl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new tr(t,e,e,jt,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(De("Skeleton: No bone found with UUID:",r),o=new bl),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Zr extends hn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vi=new He,_c=new He,Tr=[],vc=new sn,pf=new He,bs=new dt,ws=new Hn;class Ga extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),vc.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(vc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),ws.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vi),_c.multiplyMatrices(n,Vi),bs.matrixWorld=_c,bs.raycast(e,Tr);for(let o=0,a=Tr.length;o<a;o++){const l=Tr[o];l.instanceId=r,l.object=this,t.push(l)}Tr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(i*this.count),i,this.count,ul,mn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xi=new Hn,mf=new Ye(.5,.5),Er=new P;class js{constructor(e=new li,t=new li,n=new li,i=new li,r=new li,o=new li){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],y=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-o,f-u,g-m,T-x).normalize(),i[1].setComponents(c+o,f+u,g+m,T+x).normalize(),i[2].setComponents(c+a,f+d,g+_,T+y).normalize(),i[3].setComponents(c-a,f-d,g-_,T-y).normalize(),n)i[4].setComponents(l,h,p,M).normalize(),i[5].setComponents(c-l,f-h,g-p,T-M).normalize();else if(i[4].setComponents(c-l,f-h,g-p,T-M).normalize(),t===Pn)i[5].setComponents(c+l,f+h,g+p,T+M).normalize();else if(t===$s)i[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);const t=mf.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Er.x=i.normal.x>0?e.max.x:e.min.x,Er.y=i.normal.y>0?e.max.y:e.min.y,Er.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Er)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xc=new He;class Tl{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new js),n[i].setFromProjectionMatrix(xc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new js),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Tl().copy(this)}}class El extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jr=new P,Jr=new P,Mc=new He,Ts=new er,Ar=new Hn,Go=new P,Sc=new P;class Al extends bt{constructor(e=new en,t=new El){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jr.fromBufferAttribute(t,i-1),Jr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jr.distanceTo(Jr);e.setAttribute("lineDistance",new Nt(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=r,e.ray.intersectsSphere(Ar)===!1)return;Mc.copy(i).invert(),Ts.copy(e.ray).applyMatrix4(Mc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,p=m-1;_<p;_+=c){const g=u.getX(_),x=u.getX(_+1),y=Rr(this,e,Ts,l,g,x,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(m-1),p=u.getX(f),g=Rr(this,e,Ts,l,_,p,m-1);g&&t.push(g)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,p=m-1;_<p;_+=c){const g=Rr(this,e,Ts,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=Rr(this,e,Ts,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Rr(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(jr.fromBufferAttribute(a,i),Jr.fromBufferAttribute(a,r),t.distanceSqToSegment(jr,Jr,Go,Sc)>n)return;Go.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Go);if(!(c<e.near||c>e.far))return{distance:c,point:Sc.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const yc=new P,bc=new P;class Qh extends Al{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)yc.fromBufferAttribute(t,i),bc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yc.distanceTo(bc);e.setAttribute("lineDistance",new Nt(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gf extends Al{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class eu extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wc=new He,Va=new er,Cr=new Hn,Pr=new P;class _f extends bt{constructor(e=new en,t=new eu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=r,e.ray.intersectsSphere(Cr)===!1)return;wc.copy(i).invert(),Va.copy(e.ray).applyMatrix4(wc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=h,_=f;m<_;m++){const p=c.getX(m);Pr.fromBufferAttribute(d,p),Tc(Pr,p,l,i,e,t,this)}}else{const h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=h,_=f;m<_;m++)Pr.fromBufferAttribute(d,m),Tc(Pr,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Tc(s,e,t,n,i,r,o){const a=Va.distanceSqToPoint(s);if(a<t){const l=new P;Va.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Wa extends Dt{constructor(e,t,n,i,r=At,o=At,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const u=this;function d(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class tu extends Dt{constructor(e=[],t=is,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rl extends Dt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ai extends Dt{constructor(e,t,n=Ln,i,r,o,a=St,l=St,c,u=di,d=1){if(u!==di&&u!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class nu extends Ai{constructor(e,t=Ln,n=is,i,r,o=St,a=St,l,c=di){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class iu extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ui extends en{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(d,2));function m(_,p,g,x,y,M,T,S,v,b,F){const C=M/v,I=T/b,W=M/2,$=T/2,L=S/2,O=v+1,D=b+1;let k=0,U=0;const H=new P;for(let G=0;G<D;G++){const V=G*I-$;for(let K=0;K<O;K++){const ee=K*C-W;H[_]=ee*x,H[p]=V*y,H[g]=L,c.push(H.x,H.y,H.z),H[_]=0,H[p]=0,H[g]=S>0?1:-1,u.push(H.x,H.y,H.z),d.push(K/v),d.push(1-G/b),k+=1}}for(let G=0;G<b;G++)for(let V=0;V<v;V++){const K=h+V+O*G,ee=h+V+O*(G+1),X=h+(V+1)+O*(G+1),te=h+(V+1)+O*G;l.push(K,ee,te),l.push(ee,X,te),U+=6}a.addGroup(f,U,F),f+=U,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Cl extends en{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new P,u=new Ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class kn extends en{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,f=[],m=[],_=[],p=[];for(let g=0;g<u;g++){const x=g*h-o;for(let y=0;y<c;y++){const M=y*d-r;m.push(M,-x,0),_.push(0,0,1),p.push(y/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){const y=x+c*g,M=x+c*(g+1),T=x+1+c*(g+1),S=x+1+c*g;f.push(y,M,S),f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pl extends en{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let d=e;const h=(t-e)/i,f=new P,m=new Ye;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){const g=r+p/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let _=0;_<i;_++){const p=_*(n+1);for(let g=0;g<n;g++){const x=g+p,y=x,M=x+n+1,T=x+n+2,S=x+1;a.push(y,M,S),a.push(M,T,S)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ll extends en{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new P,h=new P,f=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){const x=[],y=g/n,M=o+y*a,T=e*Math.cos(M),S=Math.sqrt(e*e-T*T);let v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){const F=b/t,C=i+F*r;d.x=-S*Math.cos(C),d.y=T,d.z=S*Math.sin(C),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),p.push(F+v,1-y),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const y=u[g][x+1],M=u[g][x],T=u[g+1][x],S=u[g+1][x+1];(g!==0||o>0)&&f.push(y,M,S),(g!==n-1||l<Math.PI)&&f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function os(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Ec(i))i.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ec(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Zt(s){const e={};for(let t=0;t<s.length;t++){const n=os(s[t]);for(const i in n)e[i]=n[i]}return e}function Ec(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function vf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function su(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const xf={clone:os,merge:Zt};var Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new We().fromArray(i.value);break;case"m4":this.uniforms[n].value=new He().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class yf extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Il extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ks,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class In extends Il{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class yi extends vn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new xe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ks,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class ru extends vn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ks,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class bf extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wf extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function An(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ji(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ou(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Xa(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function au(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Tf(s,e,t,n,i=30){const r=s.clone();r.name=e;const o=[];for(let l=0;l<r.tracks.length;++l){const c=r.tracks[l],u=c.getValueSize(),d=[],h=[];for(let f=0;f<c.times.length;++f){const m=c.times[f]*i;if(!(m<t||m>=n)){d.push(c.times[f]);for(let _=0;_<u;++_)h.push(c.values[f*u+_])}}d.length!==0&&(c.times=An(d,c.times.constructor),c.values=An(h,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function Ef(s,e=0,t=s,n=30){n<=0&&(n=30);const i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){const a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;const c=s.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let u=0;const d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let h=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);const m=a.times.length-1;let _;if(r<=a.times[0]){const g=u,x=d-u;_=a.values.slice(g,x)}else if(r>=a.times[m]){const g=m*d+u,x=g+d-u;_=a.values.slice(g,x)}else{const g=a.createInterpolant();g.evaluate(r),_=g.resultBuffer.slice()}l==="quaternion"&&new qt().fromArray(_).normalize().conjugate().toArray(_);const p=c.times.length;for(let g=0;g<p;++g){const x=g*f+h;if(l==="quaternion")qt.multiplyQuaternionsFlat(c.values,x,_,0,c.values,x);else{const y=f-h*2;for(let M=0;M<y;++M)c.values[x+M]-=_[M]}}}return s.blendMode=zh,s}class Es{static convertArray(e,t){return An(e,t)}static isTypedArray(e){return Yh(e)}static hasTangents(e){return Ji(e)}static getKeyframeOrder(e){return ou(e)}static sortedArray(e,t,n){return Xa(e,t,n)}static flattenJSON(e,t,n,i){au(e,t,n,i)}static subclip(e,t,n,i,r=30){return Tf(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return Ef(e,t,n,i)}}class cs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Af extends cs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zi,endingEnd:Zi}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ji:r=e,a=2*t-n;break;case qr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ji:o=e,l=2*n-t;break;case qr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),_=m*m,p=_*m,g=-h*p+2*h*_-h*m,x=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*m+1,y=(-1-f)*p+(1.5+f)*_+.5*m,M=f*p-f*_;for(let T=0;T!==a;++T)r[T]=g*o[u+T]+x*o[c+T]+y*o[l+T]+M*o[d+T];return r}}class lu extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}}class Rf extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Cf extends cs{interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){const m=(n-t)/(i-t),_=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*m;return r}const h=a*2,f=e-1;for(let m=0;m!==a;++m){const _=o[c+m],p=o[l+m],g=f*h+m*2,x=d[g],y=d[g+1],M=e*h+m*2,T=u[M],S=u[M+1],v=Lf(n,t,x,T,i);r[m]=cu(v,_,y,S,p)}return r}}function cu(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Pf(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Lf(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){const a=cu(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;const l=Pf(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Dn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=An(t,this.TimeBufferType),this.values=An(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:An(e.times,Array),values:An(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ji(e.settings)&&(n.settings={inTangents:An(e.settings.inTangents,Array),outTangents:An(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Cf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case vo:t=this.InterpolantFactoryMethodSmooth;break;case Yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ji(this.settings)&&(Ac(this.settings.inTangents,e),Ac(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ji(this.settings)&&(Rc(this.settings.inTangents,e),Rc(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Yh(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===vo,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{const d=a*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){const _=t[d+m];if(_!==t[h+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ji(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Ac(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Rc(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=qs;class hs extends Dn{constructor(e,t,n){super(e,t,n)}}hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ys;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;class hu extends Dn{constructor(e,t,n,i){super(e,t,n,i)}}hu.prototype.ValueTypeName="color";class Js extends Dn{constructor(e,t,n,i){super(e,t,n,i)}}Js.prototype.ValueTypeName="number";class If extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let u=c+a;c!==u;c+=4)qt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Qs extends Dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new If(this.times,this.values,this.getValueSize(),e)}}Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;class us extends Dn{constructor(e,t,n){super(e,t,n)}}us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Ys;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;class Qr extends Dn{constructor(e,t,n,i){super(e,t,n,i)}}Qr.prototype.ValueTypeName="vector";class eo{constructor(e="",t=-1,n=[],i=ml){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Nf(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Dn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=ou(l);l=Xa(l,1,u),c=Xa(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Js(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const d=u[1];let h=i[d];h||(i[d]=h=[]),h.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Df(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Js;case"vector":case"vector2":case"vector3":case"vector4":return Qr;case"color":return hu;case"quaternion":return Qs;case"bool":case"boolean":return hs;case"string":return us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Nf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Df(s.type);if(s.times===void 0){const n=[],i=[];au(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Ji(s.settings)&&(t.settings={inTangents:An(s.settings.inTangents,Float32Array),outTangents:An(s.settings.outTangents,Float32Array)}),t}const jn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Cc(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Cc(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Cc(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Ff{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Uf=new Ff;class ds{constructor(e){this.manager=e!==void 0?e:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ds.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zn={};class Of extends Error{constructor(e,t){super(e),this.response=t}}class uu extends ds{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=jn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Zn[e]!==void 0){Zn[e].push({onLoad:t,onProgress:n,onError:i});return}Zn[e]=[],Zn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Zn[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,m=f!==0;let _=0;const p=new ReadableStream({start(g){x();function x(){d.read().then(({done:y,value:M})=>{if(y)g.close();else{_+=M.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let S=0,v=u.length;S<v;S++){const b=u[S];b.onProgress&&b.onProgress(T)}g.enqueue(M),x()}},y=>{g.error(y)})}}});return new Response(p)}else throw new Of(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{jn.add(`file:${e}`,c);const u=Zn[e];delete Zn[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=Zn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Zn[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Wi=new WeakMap;class Bf extends ds{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=jn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Wi.get(o);d===void 0&&(d=[],Wi.set(o,d)),d.push({onLoad:t,onError:i})}return o}const a=Zs("img");function l(){u(),t&&t(this);const d=Wi.get(this)||[];for(let h=0;h<d.length;h++){const f=d[h];f.onLoad&&f.onLoad(this)}Wi.delete(this),r.manager.itemEnd(e)}function c(d){u(),i&&i(d),jn.remove(`image:${e}`);const h=Wi.get(this)||[];for(let f=0;f<h.length;f++){const m=h[f];m.onError&&m.onError(d)}Wi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jn.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class kf extends ds{constructor(e){super(e)}load(e,t,n,i){const r=new Dt,o=new Bf(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class lo extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class zf extends lo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Vo=new He,Pc=new P,Lc=new P;class Dl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Pc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pc),Lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lr=new P,Ir=new qt,Fn=new P;class du extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lr,Ir,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Ir,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Lr,Ir,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Ir,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const oi=new P,Ic=new Ye,Dc=new Ye;class tn extends du{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Dc),t.subVectors(Dc,Ic)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ks*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Hf extends Dl{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Gf extends lo{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Hf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Vf extends Dl{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}}class fu extends lo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class co extends du{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Wf extends Dl{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pu extends lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Hs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Wo=new WeakMap;class Xf extends ds{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=jn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Wo.has(o)===!0?(i&&i(Wo.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return jn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Wo.set(l,c),jn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});jn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Xi=-90,Yi=1;class Ya extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new tn(Xi,Yi,e,t);i.layers=this.layers,this.add(i);const r=new tn(Xi,Yi,e,t);r.layers=this.layers,this.add(r);const o=new tn(Xi,Yi,e,t);o.layers=this.layers,this.add(o);const a=new tn(Xi,Yi,e,t);a.layers=this.layers,this.add(a);const l=new tn(Xi,Yi,e,t);l.layers=this.layers,this.add(l);const c=new tn(Xi,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Yf extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class qf{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){qt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;qt.multiplyQuaternionsFlat(e,o,e,t,e,n),qt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Nl="\\[\\]\\.:\\/",Kf=new RegExp("["+Nl+"]","g"),Fl="[^"+Nl+"]",$f="[^"+Nl.replace("\\.","")+"]",Zf=/((?:WC+[\/:])*)/.source.replace("WC",Fl),jf=/(WCOD+)?/.source.replace("WCOD",$f),Jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),Qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),ep=new RegExp("^"+Zf+jf+Jf+Qf+"$"),tp=["material","materials","bones","map"];class np{constructor(e,t,n){const i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ut.Composite(e,t,n):new ut(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kf,"")}static parseTrackName(e){const t=ep.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ut.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=np;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ip{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Zi,endingEnd:Zi};for(let c=0;c!==o;++c){const u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=fd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case zh:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case ml:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===pd;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===kh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=ji,i.endingEnd=ji):(e?i.endingStart=this.zeroSlopeAtStart?ji:Zi:i.endingStart=qr,t?i.endingEnd=this.zeroSlopeAtEnd?ji:Zi:i.endingEnd=qr)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const sp=new Float32Array(1);class rp extends fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let d=0;d!==r;++d){const h=i[d],f=h.name;let m=u[f];if(m!==void 0)++m.referenceCount,o[d]=m;else{if(m=o[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}const _=t&&t._propertyBindings[d].binding.parsedPath;m=new qf(ut.create(n,f,_),h.ValueTypeName,h.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[d]=m}a[d].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,h=(e._localRoot||this._root).uuid;delete d[h],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new lu(new Float32Array(2),new Float32Array(2),1,sp),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?eo.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ml),l!==void 0){const d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const u=new ip(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?eo.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const u=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=u,t[u]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Nc=new He;class qa{constructor(e,t,n=0,i=1/0){this.ray=new er(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nc),this}intersectObject(e,t=!0,n=[]){return Ka(e,this,n,t),n.sort(Fc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ka(e[i],this,n,t);return n.sort(Fc),n}}function Fc(s,e){return s.distance-e.distance}function Ka(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Ka(r[o],e,t,!0)}}function Uc(s,e,t,n){const i=op(n);switch(t){case Oh:return s*e;case ul:return s*e/i.components*i.byteLength;case dl:return s*e/i.components*i.byteLength;case Ei:return s*e*2/i.components*i.byteLength;case fl:return s*e*2/i.components*i.byteLength;case Bh:return s*e*3/i.components*i.byteLength;case jt:return s*e*4/i.components*i.byteLength;case pl:return s*e*4/i.components*i.byteLength;case kr:case zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case da:case pa:return Math.max(s,16)*Math.max(e,8)/4;case ua:case fa:return Math.max(s,8)*Math.max(e,8)/2;case ma:case ga:case va:case xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _a:case Xr:case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ba:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case wa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case La:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Da:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Na:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Ua:case Oa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ba:case ka:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Yr:case za:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function op(s){switch(s){case ln:case Dh:return{byteLength:1,components:1};case Xs:case Nh:case xn:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case Ln:case ll:case mn:return{byteLength:4,components:1};case Fh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ol}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ol);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mu(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ap(s){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lp=`#define PI 3.141592653589793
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
} // validated`,Ip=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Qp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,om=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ym=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lg=`uniform sampler2D t2D;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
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
}`,pg=`#if DEPTH_PACKING == 3200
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
}`,mg=`#define DISTANCE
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
}`,gg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,yg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Dg=`#define TOON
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
}`,Ng=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:dp,alphatest_pars_fragment:fp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:_p,begin_vertex:vp,beginnormal_vertex:xp,bsdfs:Mp,iridescence_fragment:Sp,bumpmap_pars_fragment:yp,clipping_planes_fragment:bp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Tp,clipping_planes_vertex:Ep,color_fragment:Ap,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Pp,common:Lp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Dp,displacementmap_vertex:Np,emissivemap_fragment:Fp,emissivemap_pars_fragment:Up,colorspace_fragment:Op,colorspace_pars_fragment:Bp,envmap_fragment:kp,envmap_common_pars_fragment:zp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:Qp,envmap_vertex:Vp,fog_vertex:Wp,fog_pars_vertex:Xp,fog_fragment:Yp,fog_pars_fragment:qp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:$p,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:jp,lights_pars_begin:Jp,lights_toon_fragment:em,lights_toon_pars_fragment:tm,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:om,lights_fragment_maps:am,lights_fragment_end:lm,lightprobes_pars_fragment:cm,logdepthbuf_fragment:hm,logdepthbuf_pars_fragment:um,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:fm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:_m,metalnessmap_fragment:vm,metalnessmap_pars_fragment:xm,morphinstance_vertex:Mm,morphcolor_vertex:Sm,morphnormal_vertex:ym,morphtarget_pars_vertex:bm,morphtarget_vertex:wm,normal_fragment_begin:Tm,normal_fragment_maps:Em,normal_pars_fragment:Am,normal_pars_vertex:Rm,normal_vertex:Cm,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Nm,opaque_fragment:Fm,packing:Um,premultiplied_alpha_fragment:Om,project_vertex:Bm,dithering_fragment:km,dithering_pars_fragment:zm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Wm,shadowmap_vertex:Xm,shadowmask_pars_fragment:Ym,skinbase_vertex:qm,skinning_pars_vertex:Km,skinning_vertex:$m,skinnormal_vertex:Zm,specularmap_fragment:jm,specularmap_pars_fragment:Jm,tonemapping_fragment:Qm,tonemapping_pars_fragment:eg,transmission_fragment:tg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:sg,uv_vertex:rg,worldpos_vertex:og,background_vert:ag,background_frag:lg,backgroundCube_vert:cg,backgroundCube_frag:hg,cube_vert:ug,cube_frag:dg,depth_vert:fg,depth_frag:pg,distance_vert:mg,distance_frag:gg,equirect_vert:_g,equirect_frag:vg,linedashed_vert:xg,linedashed_frag:Mg,meshbasic_vert:Sg,meshbasic_frag:yg,meshlambert_vert:bg,meshlambert_frag:wg,meshmatcap_vert:Tg,meshmatcap_frag:Eg,meshnormal_vert:Ag,meshnormal_frag:Rg,meshphong_vert:Cg,meshphong_frag:Pg,meshphysical_vert:Lg,meshphysical_frag:Ig,meshtoon_vert:Dg,meshtoon_frag:Ng,points_vert:Fg,points_frag:Ug,shadow_vert:Og,shadow_frag:Bg,sprite_vert:kg,sprite_frag:zg},Se={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Bn={basic:{uniforms:Zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Zt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Zt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Zt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new xe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Zt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Zt([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Zt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Zt([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Zt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Zt([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Zt([Se.common,Se.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Zt([Se.lights,Se.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Bn.physical={uniforms:Zt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Dr={r:0,b:0,g:0},Hg=new He,gu=new We;gu.set(-1,0,0,0,1,0,0,0,1);function Gg(s,e,t,n,i,r){const o=new xe(0);let a=i===!0?0:1,l,c,u=null,d=0,h=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const M=x.backgroundBlurriness>0;y=e.get(y,M)}return y}function m(x){let y=!1;const M=f(x);M===null?p(o,a):M&&M.isColor&&(p(M,1),y=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,y){const M=f(y);M&&M.isCubeTexture?(c===void 0&&(c=new dt(new ui(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:os(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gu),c.material.toneMapped=et.getTransfer(M.colorSpace)!==ft,(u!==M||d!==M.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,h=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new dt(new kn(2,2),new dn({name:"BackgroundMaterial",uniforms:os(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=et.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,h=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(Dr,su(s)),t.buffers.color.setClear(Dr.r,Dr.g,Dr.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:_,dispose:g}}function Vg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(I,W,$,L,O){let D=!1;const k=d(I,L,$,W);r!==k&&(r=k,c(r.object)),D=f(I,L,$,O),D&&m(I,L,$,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,M(I,W,$,L),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function d(I,W,$,L){const O=L.wireframe===!0;let D=n[W.id];D===void 0&&(D={},n[W.id]=D);const k=I.isInstancedMesh===!0?I.id:0;let U=D[k];U===void 0&&(U={},D[k]=U);let H=U[$.id];H===void 0&&(H={},U[$.id]=H);let G=H[O];return G===void 0&&(G=h(l()),H[O]=G),G}function h(I){const W=[],$=[],L=[];for(let O=0;O<t;O++)W[O]=0,$[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:$,attributeDivisors:L,object:I,attributes:{},index:null}}function f(I,W,$,L){const O=r.attributes,D=W.attributes;let k=0;const U=$.getAttributes();for(const H in U)if(U[H].location>=0){const V=O[H];let K=D[H];if(K===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),V===void 0||V.attribute!==K||K&&V.data!==K.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function m(I,W,$,L){const O={},D=W.attributes;let k=0;const U=$.getAttributes();for(const H in U)if(U[H].location>=0){let V=D[H];V===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(V=I.instanceColor));const K={};K.attribute=V,V&&V.data&&(K.data=V.data),O[H]=K,k++}r.attributes=O,r.attributesNum=k,r.index=L}function _(){const I=r.newAttributes;for(let W=0,$=I.length;W<$;W++)I[W]=0}function p(I){g(I,0)}function g(I,W){const $=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;$[I]=1,L[I]===0&&(s.enableVertexAttribArray(I),L[I]=1),O[I]!==W&&(s.vertexAttribDivisor(I,W),O[I]=W)}function x(){const I=r.newAttributes,W=r.enabledAttributes;for(let $=0,L=W.length;$<L;$++)W[$]!==I[$]&&(s.disableVertexAttribArray($),W[$]=0)}function y(I,W,$,L,O,D,k){k===!0?s.vertexAttribIPointer(I,W,$,O,D):s.vertexAttribPointer(I,W,$,L,O,D)}function M(I,W,$,L){_();const O=L.attributes,D=$.getAttributes(),k=W.defaultAttributeValues;for(const U in D){const H=D[U];if(H.location>=0){let G=O[U];if(G===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),G!==void 0){const V=G.normalized,K=G.itemSize,ee=e.get(G);if(ee===void 0)continue;const X=ee.buffer,te=ee.type,oe=ee.bytesPerElement,le=te===s.INT||te===s.UNSIGNED_INT||G.gpuType===ll;if(G.isInterleavedBufferAttribute){const ae=G.data,ye=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ue=G.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let ge=0;ge<H.locationSize;ge++)g(H.location+ge,ae.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ge=0;ge<H.locationSize;ge++)p(H.location+ge);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ge=0;ge<H.locationSize;ge++)y(H.location+ge,K/H.locationSize,te,V,ye*oe,(Ue+K/H.locationSize*ge)*oe,le)}else{if(G.isInstancedBufferAttribute){for(let ae=0;ae<H.locationSize;ae++)g(H.location+ae,G.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ae=0;ae<H.locationSize;ae++)p(H.location+ae);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ae=0;ae<H.locationSize;ae++)y(H.location+ae,K/H.locationSize,te,V,K*oe,K/H.locationSize*ae*oe,le)}}else if(k!==void 0){const V=k[U];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(H.location,V);break;case 3:s.vertexAttrib3fv(H.location,V);break;case 4:s.vertexAttrib4fv(H.location,V);break;default:s.vertexAttrib1fv(H.location,V)}}}}x()}function T(){F();for(const I in n){const W=n[I];for(const $ in W){const L=W[$];for(const O in L){const D=L[O];for(const k in D)u(D[k].object),delete D[k];delete L[O]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;const W=n[I.id];for(const $ in W){const L=W[$];for(const O in L){const D=L[O];for(const k in D)u(D[k].object),delete D[k];delete L[O]}}delete n[I.id]}function v(I){for(const W in n){const $=n[W];for(const L in $){const O=$[L];if(O[I.id]===void 0)continue;const D=O[I.id];for(const k in D)u(D[k].object),delete D[k];delete O[I.id]}}}function b(I){for(const W in n){const $=n[W],L=I.isInstancedMesh===!0?I.id:0,O=$[L];if(O!==void 0){for(const D in O){const k=O[D];for(const U in k)u(k[U].object),delete k[U];delete O[D]}delete $[L],Object.keys($).length===0&&delete n[W]}}}function F(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:F,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function Wg(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==jt&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const b=v===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ln&&v!==mn&&!b&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(De("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:S}}function Yg(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new li,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!i||m===null||m.length===0||r&&!p)r?u(null):c();else{const x=r?0:n,y=x*4;let M=g.clippingState||null;l.value=M,M=u(m,h,y,f);for(let T=0;T!==y;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=f+_*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=f;y!==_;++y,M+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class Ul extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new tu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ui(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Qi});r.uniforms.tEquirect.value=t;const o=new dt(i,r),a=t.minFilter;return t.minFilter===Cn&&(t.minFilter=At),new Ya(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Oc=256,qg=3,Kg=20,_u=256,vu=16,$g=3,Zg=new P,jg=new xe;class to{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ya(1,10,null),this._boxMesh=new dt(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Zg}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(jg));const p=new Ya(n,i,u);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Oc,Kh(e))}_fromTexture(e,t){e.mapping===is||e.mapping===Ws?this._setSize(e.image.length===0?Oc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Bc(e,!1,!1),n=Math.log2(e)-qg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===is||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jg(),this._integrationMaterial=Qg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vu);for(let o=0;o<=n;o++){const a=to.lodToRoughness(o,n);if(o>n-$g)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(_u*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=e0());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function Bc(s,e,t){return new Ul(s,{minFilter:Cn,generateMipmaps:e,type:xn,colorSpace:un,depthBuffer:t})}function nr(s,e,t){return new dn({name:s,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Qt,blending:Qi,depthTest:!1,depthWrite:!1})}function Jg(){return nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_u}u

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
	`)}function Qg(){return nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vu}},`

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
	`)}function e0(){return nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kg}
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
	`)}function kc(){return nr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zc(){return nr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function t0(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===go||f===_o)if(e.has(h)){const m=e.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const _=new Ul(m.height);return _.fromEquirectangularTexture(s,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,m=f===go||f===_o,_=f===is||f===Ws;if(m||_){let p=t.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new to(s)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const x=h.image;return m&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new to(s)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===go?h.mapping=is:f===_o&&(h.mapping=Ws),h}function l(h){let f=0;const m=6;for(let _=0;_<m;_++)h[_]!==void 0&&f++;return f===m}function c(h){const f=h.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function n0(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&es("WebGLRenderer: "+n+" extension not supported."),i}}}function i0(s,e,t,n){const i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);const _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){const _=m.attributes;for(const p in _)e.update(_[p],s.ARRAY_BUFFER)}function d(m){const _=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const x=_!==null?_.array.length:p.array.length/3-1,y=p.count>=65535?Jh:jh,M=new y(Math.ceil(x/3)*6,1),T=M.array;if(_!==null){const v=_.array;g=_.version;for(let b=0,F=0;b<x;b+=3){const C=v[b+0],I=v[b+1],W=v[b+2];T[F++]=C,T[F++]=I,T[F++]=I,T[F++]=W,T[F++]=W,T[F++]=C}}else{g=p.version;for(let v=0,b=0;v<x;v+=3){const F=v+0,C=v+1,I=v+2;T[b++]=F,T[b++]=C,T[b++]=C,T[b++]=I,T[b++]=I,T[b++]=F}}M.version=g;const S=r.get(m);S&&e.remove(S),r.set(m,M)}function h(m){const _=r.get(m);if(_){const p=m.index;p!==null&&_.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(const m in i){const _=i[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function s0(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function r0(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function o0(s,e,t){const n=new WeakMap,i=new xt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let F=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const S=new Float32Array(M*T*4*d),v=new $h(S,M,T,d);v.type=mn,v.needsUpdate=!0;const b=y*4;for(let C=0;C<d;C++){const I=p[C],W=g[C],$=x[C],L=M*T*4*C;for(let O=0;O<I.count;O++){const D=O*b;f===!0&&(i.fromBufferAttribute(I,O),S[L+D+0]=i.x,S[L+D+1]=i.y,S[L+D+2]=i.z,S[L+D+3]=0),m===!0&&(i.fromBufferAttribute(W,O),S[L+D+4]=i.x,S[L+D+5]=i.y,S[L+D+6]=i.z,S[L+D+7]=0),_===!0&&(i.fromBufferAttribute($,O),S[L+D+8]=i.x,S[L+D+9]=i.y,S[L+D+10]=i.z,S[L+D+11]=$.itemSize===4?i.w:1)}}h={count:d,texture:v,size:new Ye(M,T)},n.set(a,h),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function a0(s,e,t,n,i){let r=new WeakMap;function o(c){const u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const l0={[Th]:"LINEAR_TONE_MAPPING",[Eh]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[al]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function c0(s,e,t,n,i,r){const o=new _n(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new en;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const d=new yf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new dt(u,d),f=new co(-1,1,1,-1,0,1);let m=null,_=null,p=!1,g,x=null,y=[],M=!1;this.setSize=function(T,S){o.setSize(T,S),a!==null&&a.setSize(T,S),l!==null&&l.setSize(T,S);for(let v=0;v<y.length;v++){const b=y[v];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){y=T,M=y.length>0&&y[0].isRenderPass===!0;const S=o.width,v=o.height;y.length>0&&a===null&&(a=new _n(S,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(S,v,{type:xn,depthBuffer:!1,stencilBuffer:!1}));const b=i===!0&&y.some(F=>F.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ai(S,v),r===!0&&(c.format=hi,c.type=ss)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let F=0;F<y.length;F++){const C=y[F];C.setSize&&C.setSize(S,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,S){if(p||T.toneMapping===Jn&&y.length===0)return!1;if(x=S,S!==null){const v=S.width,b=S.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return M===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Jn,!0},this.hasRenderPass=function(){return M},this.end=function(T,S){T.toneMapping=g,p=!0;let v=o,b=a;for(let F=0;F<y.length;F++){const C=y[F];C.enabled!==!1&&(C.render(T,b,v,S),C.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(m!==T.outputColorSpace||_!==T.toneMapping){m=T.outputColorSpace,_=T.toneMapping,d.defines={},et.getTransfer(m)===ft&&(d.defines.SRGB_TRANSFER="");const F=l0[_];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(x),T.render(h,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const xu=new Dt,Mu=new Ai(1,1),Su=new nu(1),yu=new $h,bu=new Kd,wu=new tu,Hc=[],Gc=[],Vc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function fs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Hc[i];if(r===void 0&&(r=new Float32Array(i),Hc[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ut(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ot(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ho(s,e){let t=Gc[e];t===void 0&&(t=new Int32Array(e),Gc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function h0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function u0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2fv(this.addr,e),Ot(t,e)}}function d0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;s.uniform3fv(this.addr,e),Ot(t,e)}}function f0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4fv(this.addr,e),Ot(t,e)}}function p0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Xc.set(n),s.uniformMatrix2fv(this.addr,!1,Xc),Ot(t,n)}}function m0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Wc.set(n),s.uniformMatrix3fv(this.addr,!1,Wc),Ot(t,n)}}function g0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Vc.set(n),s.uniformMatrix4fv(this.addr,!1,Vc),Ot(t,n)}}function _0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function v0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2iv(this.addr,e),Ot(t,e)}}function x0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3iv(this.addr,e),Ot(t,e)}}function M0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4iv(this.addr,e),Ot(t,e)}}function S0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function y0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2uiv(this.addr,e),Ot(t,e)}}function b0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3uiv(this.addr,e),Ot(t,e)}}function w0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4uiv(this.addr,e),Ot(t,e)}}function uo(s){return s.version===0&&(s.compareFunction=Wh,s.needsUpdate=!0),s}function T0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=uo(Mu):r=xu,t.setTexture2D(e||r,i)}function E0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||bu,i)}function A0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=uo(Su):r=wu,t.setTextureCube(e||r,i)}function R0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||yu,i)}function C0(s){switch(s){case 5126:return h0;case 35664:return u0;case 35665:return d0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return _0;case 35667:case 35671:return v0;case 35668:case 35672:return x0;case 35669:case 35673:return M0;case 5125:return S0;case 36294:return y0;case 36295:return b0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return R0}}function P0(s,e){s.uniform1fv(this.addr,e)}function L0(s,e){const t=fs(e,this.size,2);s.uniform2fv(this.addr,t)}function I0(s,e){const t=fs(e,this.size,3);s.uniform3fv(this.addr,t)}function D0(s,e){const t=fs(e,this.size,4);s.uniform4fv(this.addr,t)}function N0(s,e){const t=fs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function F0(s,e){const t=fs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function U0(s,e){const t=fs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function O0(s,e){s.uniform1iv(this.addr,e)}function B0(s,e){s.uniform2iv(this.addr,e)}function k0(s,e){s.uniform3iv(this.addr,e)}function z0(s,e){s.uniform4iv(this.addr,e)}function H0(s,e){s.uniform1uiv(this.addr,e)}function G0(s,e){s.uniform2uiv(this.addr,e)}function V0(s,e){s.uniform3uiv(this.addr,e)}function W0(s,e){s.uniform4uiv(this.addr,e)}function X0(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=uo(Mu):o=xu;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Y0(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||bu,r[o])}function q0(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=uo(Su):o=wu;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function K0(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||yu,r[o])}function $0(s){switch(s){case 5126:return P0;case 35664:return L0;case 35665:return I0;case 35666:return D0;case 35674:return N0;case 35675:return F0;case 35676:return U0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return k0;case 35669:case 35673:return z0;case 5125:return H0;case 36294:return G0;case 36295:return V0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return K0}}class Z0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C0(t.type)}}class j0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$0(t.type)}}class J0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Xo=/(\w+)(\])?(\[|\.)?/g;function Yc(s,e){s.seq.push(e),s.map[e.id]=e}function Q0(s,e,t){const n=s.name,i=n.length;for(Xo.lastIndex=0;;){const r=Xo.exec(n),o=Xo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Yc(t,c===void 0?new Z0(a,s,e):new j0(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new J0(a),Yc(t,d)),t=d}}}class Vr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Q0(a,l,this)}const i=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function qc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const e_=37297;let t_=0;function n_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Kc=new We;function i_(s){et._getMatrix(Kc,et.workingColorSpace,s);const e=`mat3( ${Kc.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case Kr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $c(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+n_(s.getShaderSource(e),a)}else return r}function s_(s,e){const t=i_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const r_={[Th]:"Linear",[Eh]:"Reinhard",[Ah]:"Cineon",[Rh]:"ACESFilmic",[Ph]:"AgX",[al]:"Neutral",[Ch]:"Custom"};function o_(s,e){const t=r_[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nr=new P;function a_(){et.getLuminanceCoefficients(Nr);const s=Nr.x.toFixed(4),e=Nr.y.toFixed(4),t=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function c_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Is(s){return s!==""}function Zc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function $a(s){return s.replace(u_,d_)}function d_(s,e){const t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $a(t)}const f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jc(s){return s.replace(f_,p_)}function p_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Qc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const m_={[Os]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function g_(s){return m_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const __={[Ws]:"ENVMAP_MODE_REFRACTION"};function v_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":__[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const x_={[wh]:"ENVMAP_BLENDING_MULTIPLY",[hd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function M_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":x_[s.combine]||"ENVMAP_BLENDING_NONE"}function S_(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=g_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=v_(t),d=M_(t),h=l_(t),f=c_(r),m=i.createProgram();let _,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Is).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(_=[Qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[Qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Jn?o_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,s_("linearToOutputTexel",t.outputColorSpace),a_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),o=$a(o),o=Zc(o,t),o=jc(o,t),a=$a(a),a=Zc(a,t),a=jc(a,t),o=Jc(o),a=Jc(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=g+_+o,y=g+p+a,M=qc(i,i.VERTEX_SHADER,x),T=qc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,M),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function S(C){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(m)||"",W=i.getShaderInfoLog(M)||"",$=i.getShaderInfoLog(T)||"",L=I.trim(),O=W.trim(),D=$.trim();let k=!0,U=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,T);else{const H=$c(i,M,"vertex"),G=$c(i,T,"fragment");ze("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+H+`
`+G)}else L!==""?De("WebGLProgram: Program Info Log:",L):(O===""||D==="")&&(U=!1);U&&(C.diagnostics={runnable:k,programLog:L,vertexShader:{log:O,prefix:_},fragmentShader:{log:D,prefix:p}})}i.deleteShader(M),i.deleteShader(T),v=new Vr(i,m),b=h_(i,m)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(m,e_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}let y_=0;class b_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new w_(e),t.set(e,n)),n}}class w_{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}}function T_(s){return s===Ei||s===Xr||s===Yr}function E_(s,e,t,n,i,r){const o=new Ml,a=new b_,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,F,C,I,W){const $=C.fog,L=I.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||O,D),U=h[v.type];let H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&De("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));const G=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,V=G!==void 0?G.length:0;let K=0;L.morphAttributes.position!==void 0&&(K=1),L.morphAttributes.normal!==void 0&&(K=2),L.morphAttributes.color!==void 0&&(K=3);let ee,X,te,oe;if(U){const Me=Bn[U];ee=Me.vertexShader,X=Me.fragmentShader}else{ee=v.vertexShader,X=v.fragmentShader;const Me=a.getVertexShaderStage(v),rt=a.getFragmentShaderStage(v);a.update(v,Me,rt),te=Me.id,oe=rt.id}const le=s.getRenderTarget(),ae=s.state.buffers.depth.getReversed(),ye=I.isInstancedMesh===!0,Ue=I.isBatchedMesh===!0,ge=!!v.map,Te=!!v.matcap,Be=!!k,Fe=Be&&k.isPMREMTexture===!0,at=!!v.aoMap,Ze=!!v.lightMap,Mt=!!v.bumpMap&&v.wireframe===!1,Ke=!!v.normalMap,wt=!!v.displacementMap,ht=!!v.emissiveMap,pt=!!v.metalnessMap,mt=!!v.roughnessMap,_t=v.anisotropy>0,z=v.clearcoat>0,nt=v.diffuseRoughness>0,ke=v.dispersion>0,qe=v.retroreflectivity>0,fe=v.iridescence>0,je=v.sheen>0,Ee=v.transmission>0,Pe=_t&&!!v.anisotropyMap,R=z&&!!v.clearcoatMap,w=z&&!!v.clearcoatNormalMap,Y=z&&!!v.clearcoatRoughnessMap,ce=nt&&!!v.diffuseRoughnessMap,ne=fe&&!!v.iridescenceMap,ue=fe&&!!v.iridescenceThicknessMap,pe=je&&!!v.sheenColorMap,Q=je&&!!v.sheenRoughnessMap,ie=!!v.specularMap,me=!!v.specularColorMap,N=!!v.specularIntensityMap,re=Ee&&!!v.transmissionMap,A=Ee&&!!v.thicknessMap,J=!!v.gradientMap,se=!!v.alphaMap,he=v.alphaTest>0,we=!!v.alphaHash,Oe=!!v.extensions;let de=Jn;v.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(de=s.toneMapping);const Le=Fe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ne={shaderID:U,shaderType:v.type,shaderName:v.name,vertexShader:ee,fragmentShader:X,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:Ue,batchingColor:Ue&&I._colorsTexture!==null,instancing:ye,instancingColor:ye&&I.instanceColor!==null,instancingMorph:ye&&I.morphTexture!==null,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ge,matcap:Te,envMap:Be,envMapMode:Be&&k.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Le.length-1:null,envMapSize:Fe?Le[0].width:null,aoMap:at,lightMap:Ze,bumpMap:Mt,normalMap:Ke,displacementMap:wt,emissiveMap:ht,normalMapObjectSpace:Ke&&v.normalMapType===_d,normalMapTangentSpace:Ke&&v.normalMapType===Ks,packedNormalMap:Ke&&v.normalMapType===Ks&&T_(v.normalMap.format),metalnessMap:pt,roughnessMap:mt,anisotropy:_t,anisotropyMap:Pe,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:nt,diffuseRoughnessMap:ce,dispersion:ke,retroreflection:qe,iridescence:fe,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:je,sheenColorMap:pe,sheenRoughnessMap:Q,specularMap:ie,specularColorMap:me,specularIntensityMap:N,transmission:Ee,transmissionMap:re,thicknessMap:A,gradientMap:J,opaque:v.transparent===!1&&v.blending===Bs&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:he,alphaHash:we,combine:v.combine,mapUv:ge&&f(v.map.channel),aoMapUv:at&&f(v.aoMap.channel),lightMapUv:Ze&&f(v.lightMap.channel),bumpMapUv:Mt&&f(v.bumpMap.channel),normalMapUv:Ke&&f(v.normalMap.channel),displacementMapUv:wt&&f(v.displacementMap.channel),emissiveMapUv:ht&&f(v.emissiveMap.channel),metalnessMapUv:pt&&f(v.metalnessMap.channel),roughnessMapUv:mt&&f(v.roughnessMap.channel),anisotropyMapUv:Pe&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(v.sheenRoughnessMap.channel),specularMapUv:ie&&f(v.specularMap.channel),specularColorMapUv:me&&f(v.specularColorMap.channel),specularIntensityMapUv:N&&f(v.specularIntensityMap.channel),transmissionMapUv:re&&f(v.transmissionMap.channel),thicknessMapUv:A&&f(v.thicknessMap.channel),alphaMapUv:se&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ke||_t),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(ge||se),fog:!!$,useFog:v.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Ke===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:K,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:W.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:ge&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===ft,decodeVideoTextureEmissive:ht&&v.emissiveMap.isVideoTexture===!0&&et.getTransfer(v.emissiveMap.colorSpace)===ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Gt,flipSided:v.side===Qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Oe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&v.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function _(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const F in v.defines)b.push(F),b.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(p(b,v),g(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){const b=h[v.type];let F;if(b){const C=Bn[b];F=xf.clone(C.uniforms)}else F=v.uniforms;return F}function y(v,b){let F=u.get(b);return F!==void 0?++F.usedTimes:(F=new S_(s,b,v,i),c.push(F),u.set(b,F)),F}function M(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function A_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function R_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function eh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function th(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,_,p,g){let x=s[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:g},s[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=m,x.materialVariant=o(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=p,x.group=g),e++,x}function l(h,f,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);const y=a(h,f,m,_,p,g);m.transmission>0?n.push(y):m.transparent===!0?i.push(y):t.push(y)}function c(h,f,m,_,p,g){const x=a(h,f,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?i.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||R_),n.length>1&&n.sort(f||eh),i.length>1&&i.sort(f||eh)}function d(){for(let h=e,f=s.length;h<f;h++){const m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function C_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new th,s.set(n,[o])):i>=r.length?(o=new th,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function P_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new xe};break;case"SpotLight":t={position:new P,direction:new P,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function L_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let I_=0;function D_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function N_(s){const e=new P_,t=L_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new He,o=new He;function a(c){let u=0,d=0,h=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,x=0,y=0,M=0,T=0,S=0,v=0,b=0,F=0,C=0;c.sort(D_);for(let W=0,$=c.length;W<$;W++){const L=c[W],O=L.color,D=L.intensity,k=L.distance;let U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ei?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=O.r*D,d+=O.g*D,h+=O.b*D;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],D);C++}else if(L.isSunLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,V=t.get(L);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=V,n.sunShadowMap[m]=U;const K=G.getViewportCount();for(let ee=0;ee<K;ee++)n.sunShadowMatrix[_+ee]=G.getMatrix(ee),n.sunShadowCascade[_+ee]=G._cascadeData[ee];_+=K,m++}n.sun[f]=H,f++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,V=t.get(L);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=L.shadow.matrix,T++}n.directional[p]=H,p++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(O).multiplyScalar(D),H.distance=k,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[x]=H;const G=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,G.updateMatrices(L),L.castShadow&&F++),n.spotLightMatrix[x]=G.matrix,L.castShadow){const V=t.get(L);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=U,v++}x++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(O).multiplyScalar(D),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=H,y++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const G=L.shadow,V=t.get(L);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=H,g++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(D),H.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[M]=H,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==y||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==T||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==b||I.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=C,I.sunLength=f,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=y,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=T,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=b,I.numLightProbes=C,n.version=I_++)}function l(c,u){let d=0,h=0,f=0,m=0,_=0,p=0;const g=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const M=c[x];if(M.isSunLight){const T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),h++}else if(M.isSpotLight){const T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function nh(s){const e=new N_(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F_(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new nh(s),e.set(i,[a])):r>=o.length?(a=new nh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,B_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],k_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ih=new He,As=new P,Yo=new P;function z_(s,e,t){let n=new js;const i=new Ye,r=new Ye,o=new xt,a=new bf,l=new wf,c={},u=t.maxTextureSize,d={[gn]:Qt,[Qt]:gn,[Gt]:Gt},h=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:U_,fragmentShader:O_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new en;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new dt(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let g=this.type;this.render=function(S,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Xu&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);const F=s.getRenderTarget(),C=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),W=s.state;W.setBlending(Qi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const $=g!==this.type;$&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=S.length;L<O;L++){const D=S[L],k=D.shadow;if(k===void 0){De("WebGLShadowMap:",D,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const U=k.getFrameExtents();i.multiply(U),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/U.x),i.x=r.x*U.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/U.y),i.y=r.y*U.y,k.mapSize.y=r.y));const H=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||$===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ps){if(D.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new _n(i.x,i.y,{format:Ei,type:xn,minFilter:At,magFilter:At,generateMipmaps:!1}),k.map.texture.name=D.name+".shadowMap",k.map.depthTexture=new Ai(i.x,i.y,mn),k.map.depthTexture.name=D.name+".shadowMapDepth",k.map.depthTexture.format=di,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=St,k.map.depthTexture.magFilter=St}else D.isPointLight?(k.map=new Ul(i.x),k.map.depthTexture=new nu(i.x,Ln)):(k.map=new _n(i.x,i.y),k.map.depthTexture=new Ai(i.x,i.y,Ln)),k.map.depthTexture.name=D.name+".shadowMap",k.map.depthTexture.format=di,this.type===Os?(k.map.depthTexture.compareFunction=H?Vh:Gh,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=St,k.map.depthTexture.magFilter=St);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);const G=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();D.isPointLight!==!0&&k.updateMatrices(D,b);const V=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let K=0;K<G;K++){const ee=k.getCamera(K);if(D.isPointLight){const X=k.camera,te=k.matrix,oe=D.distance||X.far;oe!==X.far&&(X.far=oe,X.updateProjectionMatrix()),As.setFromMatrixPosition(D.matrixWorld),X.position.copy(As),Yo.copy(X.position),Yo.add(B_[K]),X.up.copy(k_[K]),X.lookAt(Yo),X.updateMatrixWorld(),te.makeTranslation(-As.x,-As.y,-As.z),ih.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ih,X.coordinateSystem,X.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,K),s.clear();else{K===0&&(s.setRenderTarget(k.map),s.clear());const X=k.getViewport(K);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),W.viewport(o)}n=k.getFrustum(K),M(v,b,ee,D,V,this.type)}k.isPointLightShadow!==!0&&this.type===Ps&&x(k,b),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(F,C,I)};function x(S,v){const b=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(i.x,i.y,{format:Ei,type:xn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,b,h,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,b,f,_,null)}function y(S,v,b,F){let C=null;const I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)C=I;else if(C=b.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const W=C.uuid,$=v.uuid;let L=c[W];L===void 0&&(L={},c[W]=L);let O=L[$];O===void 0&&(O=C.clone(),L[$]=O,v.addEventListener("dispose",T)),C=O}if(C.visible=v.visible,C.wireframe=v.wireframe,F===Ps?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const W=s.properties.get(C);W.light=b}return C}function M(S,v,b,F,C,I){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Ps)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);const L=e.update(S),O=S.material;if(Array.isArray(O)){const D=L.groups;for(let k=0,U=D.length;k<U;k++){const H=D[k],G=O[H.materialIndex];if(G&&G.visible){const V=y(S,G,F,I);S.onBeforeShadow(s,S,v,b,L,V,H),s.renderBufferDirect(b,null,L,V,S,H),S.onAfterShadow(s,S,v,b,L,V,H)}}}else if(O.visible){const D=y(S,O,F,I);S.onBeforeShadow(s,S,v,b,L,D,null),s.renderBufferDirect(b,null,L,D,S,null),S.onAfterShadow(s,S,v,b,L,D,null)}}const $=S.children;for(let L=0,O=$.length;L<O;L++)M($[L],v,b,F,C,I)}function T(S){S.target.removeEventListener("dispose",T);for(const b in c){const F=c[b],C=S.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function H_(s,e){function t(){let N=!1;const re=new xt;let A=null;const J=new xt(0,0,0,0);return{setMask:function(se){A!==se&&!N&&(s.colorMask(se,se,se,se),A=se)},setLocked:function(se){N=se},setClear:function(se,he,we,Oe,de){de===!0&&(se*=Oe,he*=Oe,we*=Oe),re.set(se,he,we,Oe),J.equals(re)===!1&&(s.clearColor(se,he,we,Oe),J.copy(re))},reset:function(){N=!1,A=null,J.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,A=null,J=null,se=null;return{setReversed:function(he){if(re!==he){const we=e.get("EXT_clip_control");he?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),re=he;const Oe=se;se=null,this.setClear(Oe)}},getReversed:function(){return re},setTest:function(he){he?ae(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(he){A!==he&&!N&&(s.depthMask(he),A=he)},setFunc:function(he){if(re&&(he=Ad[he]),J!==he){switch(he){case sa:s.depthFunc(s.NEVER);break;case ra:s.depthFunc(s.ALWAYS);break;case oa:s.depthFunc(s.LESS);break;case Vs:s.depthFunc(s.LEQUAL);break;case aa:s.depthFunc(s.EQUAL);break;case la:s.depthFunc(s.GEQUAL);break;case ca:s.depthFunc(s.GREATER);break;case ha:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=he}},setLocked:function(he){N=he},setClear:function(he){se!==he&&(se=he,re&&(he=1-he),s.clearDepth(he))},reset:function(){N=!1,A=null,J=null,se=null,re=!1}}}function i(){let N=!1,re=null,A=null,J=null,se=null,he=null,we=null,Oe=null,de=null;return{setTest:function(Le){N||(Le?ae(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(Le){re!==Le&&!N&&(s.stencilMask(Le),re=Le)},setFunc:function(Le,Ne,Me){(A!==Le||J!==Ne||se!==Me)&&(s.stencilFunc(Le,Ne,Me),A=Le,J=Ne,se=Me)},setOp:function(Le,Ne,Me){(he!==Le||we!==Ne||Oe!==Me)&&(s.stencilOp(Le,Ne,Me),he=Le,we=Ne,Oe=Me)},setLocked:function(Le){N=Le},setClear:function(Le){de!==Le&&(s.clearStencil(Le),de=Le)},reset:function(){N=!1,re=null,A=null,J=null,se=null,he=null,we=null,Oe=null,de=null}}}const r=new t,o=new n,a=new i;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,m=[],_=null,p=!1,g=null,x=null,y=null,M=null,T=null,S=null,v=null,b=new xe(0,0,0),F=0,C=!1,I=null,W=null,$=null,L=null,O=null;const D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,U=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=U>=1):H.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=U>=2);let G=null,V={};const K=s.getParameter(s.SCISSOR_BOX),ee=s.getParameter(s.VIEWPORT),X=new xt().fromArray(K),te=new xt().fromArray(ee);function oe(N,re,A,J){const se=new Uint8Array(4),he=s.createTexture();s.bindTexture(N,he),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let we=0;we<A;we++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,se):s.texImage2D(re+we,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,se);return he}const le={};le[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),le[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),le[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(s.DEPTH_TEST),o.setFunc(Vs),Mt(!1),Ke(Hl),ae(s.CULL_FACE),at(Qi);function ae(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function ye(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function Ue(N,re){return h[N]!==re?(s.bindFramebuffer(N,re),h[N]=re,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=re),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=re),!0):!1}function ge(N,re){let A=m,J=!1;if(N){A=f.get(re),A===void 0&&(A=[],f.set(re,A));const se=N.textures;if(A.length!==se.length||A[0]!==s.COLOR_ATTACHMENT0){for(let he=0,we=se.length;he<we;he++)A[he]=s.COLOR_ATTACHMENT0+he;A.length=se.length,J=!0}}else A[0]!==s.BACK&&(A[0]=s.BACK,J=!0);J&&s.drawBuffers(A)}function Te(N){return _!==N?(s.useProgram(N),_=N,!0):!1}const Be={[$i]:s.FUNC_ADD,[qu]:s.FUNC_SUBTRACT,[Ku]:s.FUNC_REVERSE_SUBTRACT};Be[$u]=s.MIN,Be[Zu]=s.MAX;const Fe={[ju]:s.ZERO,[Ju]:s.ONE,[Qu]:s.SRC_COLOR,[yh]:s.SRC_ALPHA,[rd]:s.SRC_ALPHA_SATURATE,[id]:s.DST_COLOR,[td]:s.DST_ALPHA,[ed]:s.ONE_MINUS_SRC_COLOR,[bh]:s.ONE_MINUS_SRC_ALPHA,[sd]:s.ONE_MINUS_DST_COLOR,[nd]:s.ONE_MINUS_DST_ALPHA,[od]:s.CONSTANT_COLOR,[ad]:s.ONE_MINUS_CONSTANT_COLOR,[ld]:s.CONSTANT_ALPHA,[cd]:s.ONE_MINUS_CONSTANT_ALPHA};function at(N,re,A,J,se,he,we,Oe,de,Le){if(N===Qi){p===!0&&(ye(s.BLEND),p=!1);return}if(p===!1&&(ae(s.BLEND),p=!0),N!==Yu){if(N!==g||Le!==C){if((x!==$i||T!==$i)&&(s.blendEquation(s.FUNC_ADD),x=$i,T=$i),Le)switch(N){case Bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gl:s.blendFunc(s.ONE,s.ONE);break;case Vl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ze("WebGLState: Invalid blending: ",N);break}else switch(N){case Bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Vl:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",N);break}y=null,M=null,S=null,v=null,b.set(0,0,0),F=0,g=N,C=Le}return}se=se||re,he=he||A,we=we||J,(re!==x||se!==T)&&(s.blendEquationSeparate(Be[re],Be[se]),x=re,T=se),(A!==y||J!==M||he!==S||we!==v)&&(s.blendFuncSeparate(Fe[A],Fe[J],Fe[he],Fe[we]),y=A,M=J,S=he,v=we),(Oe.equals(b)===!1||de!==F)&&(s.blendColor(Oe.r,Oe.g,Oe.b,de),b.copy(Oe),F=de),g=N,C=!1}function Ze(N,re){N.side===Gt?ye(s.CULL_FACE):ae(s.CULL_FACE);let A=N.side===Qt;re&&(A=!A),Mt(A),N.blending===Bs&&N.transparent===!1?at(Qi):at(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const J=N.stencilWrite;a.setTest(J),J&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ht(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function Ke(N){N!==Vu?(ae(s.CULL_FACE),N!==W&&(N===Hl?s.cullFace(s.BACK):N===Wu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),W=N}function wt(N){N!==$&&(k&&s.lineWidth(N),$=N)}function ht(N,re,A){N?(ae(s.POLYGON_OFFSET_FILL),(L!==re||O!==A)&&(L=re,O=A,o.getReversed()&&(re=-re,A=-A),s.polygonOffset(re,A))):ye(s.POLYGON_OFFSET_FILL)}function pt(N){N?ae(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function mt(N){N===void 0&&(N=s.TEXTURE0+D-1),G!==N&&(s.activeTexture(N),G=N)}function _t(N,re,A){A===void 0&&(G===null?A=s.TEXTURE0+D-1:A=G);let J=V[A];J===void 0&&(J={type:void 0,texture:void 0},V[A]=J),(J.type!==N||J.texture!==re)&&(G!==A&&(s.activeTexture(A),G=A),s.bindTexture(N,re||le[N]),J.type=N,J.texture=re)}function z(){const N=V[G];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nt(){try{s.compressedTexImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function ke(){try{s.compressedTexImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function qe(){try{s.texSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function fe(){try{s.texSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function je(){try{s.compressedTexSubImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function Ee(){try{s.compressedTexSubImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function Pe(){try{s.texStorage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function R(){try{s.texStorage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function w(){try{s.texImage2D(...arguments)}catch(N){ze("WebGLState:",N)}}function Y(){try{s.texImage3D(...arguments)}catch(N){ze("WebGLState:",N)}}function ce(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function ne(N,re){d[N]!==re&&(s.pixelStorei(N,re),d[N]=re)}function ue(N){X.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),X.copy(N))}function pe(N){te.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),te.copy(N))}function Q(N,re){let A=c.get(re);A===void 0&&(A=new WeakMap,c.set(re,A));let J=A.get(N);J===void 0&&(J=s.getUniformBlockIndex(re,N.name),s.uniformBlockBinding(re,J,J),A.set(N,J))}function ie(N,re,A){const se=c.get(re).get(N);l[se]!==A&&(s.bindBufferBase(s.UNIFORM_BUFFER,se,A),l[se]=A)}function me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},G=null,V={},h={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,x=null,y=null,M=null,T=null,S=null,v=null,b=new xe(0,0,0),F=0,C=!1,I=null,W=null,$=null,L=null,O=null,X.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:ye,bindFramebuffer:Ue,drawBuffers:ge,useProgram:Te,setBlending:at,setMaterial:Ze,setFlipSided:Mt,setCullFace:Ke,setLineWidth:wt,setPolygonOffset:ht,setScissorTest:pt,activeTexture:mt,bindTexture:_t,unbindTexture:z,compressedTexImage2D:nt,compressedTexImage3D:ke,texImage2D:w,texImage3D:Y,pixelStorei:ne,getParameter:ce,updateUBOMapping:Q,uniformBlockBinding:ie,texStorage2D:Pe,texStorage3D:R,texSubImage2D:qe,texSubImage3D:fe,compressedTexSubImage2D:je,compressedTexSubImage3D:Ee,scissor:ue,viewport:pe,reset:me}}function G_(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,d=new Set;let h;const f=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):Zs("canvas")}function x(R,w,Y){let ce=1;const ne=Pe(R);if((ne.width>Y||ne.height>Y)&&(ce=Y/Math.max(ne.width,ne.height)),ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ue=Math.floor(ce*ne.width),pe=Math.floor(ce*ne.height);h===void 0&&(h=g(ue,pe));const Q=w?g(ue,pe):h;return Q.width=ue,Q.height=pe,Q.getContext("2d").drawImage(R,0,0,ue,pe),De("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ue+"x"+pe+")."),Q}else return"data"in R&&De("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function y(R){return R.generateMipmaps}function M(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(R,w,Y,ce,ne,ue=!1){if(R!==null){if(s[R]!==void 0)return s[R];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;ce&&(pe=e.get("EXT_texture_norm16"),pe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===s.RED&&(Y===s.FLOAT&&(Q=s.R32F),Y===s.HALF_FLOAT&&(Q=s.R16F),Y===s.UNSIGNED_BYTE&&(Q=s.R8),Y===s.UNSIGNED_SHORT&&pe&&(Q=pe.R16_EXT),Y===s.SHORT&&pe&&(Q=pe.R16_SNORM_EXT)),w===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.R8UI),Y===s.UNSIGNED_SHORT&&(Q=s.R16UI),Y===s.UNSIGNED_INT&&(Q=s.R32UI),Y===s.BYTE&&(Q=s.R8I),Y===s.SHORT&&(Q=s.R16I),Y===s.INT&&(Q=s.R32I)),w===s.RG&&(Y===s.FLOAT&&(Q=s.RG32F),Y===s.HALF_FLOAT&&(Q=s.RG16F),Y===s.UNSIGNED_BYTE&&(Q=s.RG8),Y===s.UNSIGNED_SHORT&&pe&&(Q=pe.RG16_EXT),Y===s.SHORT&&pe&&(Q=pe.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.RG8UI),Y===s.UNSIGNED_SHORT&&(Q=s.RG16UI),Y===s.UNSIGNED_INT&&(Q=s.RG32UI),Y===s.BYTE&&(Q=s.RG8I),Y===s.SHORT&&(Q=s.RG16I),Y===s.INT&&(Q=s.RG32I)),w===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),Y===s.UNSIGNED_INT&&(Q=s.RGB32UI),Y===s.BYTE&&(Q=s.RGB8I),Y===s.SHORT&&(Q=s.RGB16I),Y===s.INT&&(Q=s.RGB32I)),w===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),Y===s.UNSIGNED_INT&&(Q=s.RGBA32UI),Y===s.BYTE&&(Q=s.RGBA8I),Y===s.SHORT&&(Q=s.RGBA16I),Y===s.INT&&(Q=s.RGBA32I)),w===s.RGB&&(Y===s.UNSIGNED_SHORT&&pe&&(Q=pe.RGB16_EXT),Y===s.SHORT&&pe&&(Q=pe.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),w===s.RGBA){const ie=ue?Kr:et.getTransfer(ne);Y===s.FLOAT&&(Q=s.RGBA32F),Y===s.HALF_FLOAT&&(Q=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(Q=ie===ft?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&pe&&(Q=pe.RGBA16_EXT),Y===s.SHORT&&pe&&(Q=pe.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(R,w){let Y;return R?w===null||w===Ln||w===ss?Y=s.DEPTH24_STENCIL8:w===mn?Y=s.DEPTH32F_STENCIL8:w===Xs&&(Y=s.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ln||w===ss?Y=s.DEPTH_COMPONENT24:w===mn?Y=s.DEPTH_COMPONENT32F:w===Xs&&(Y=s.DEPTH_COMPONENT16),Y}function b(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==St&&R.minFilter!==At?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function F(R){const w=new WeakRef(R);n.get(R).__ref=w,m.add(w),_.register(R,w,w)}function C(R){const w=n.get(R).__ref;w!==void 0&&(m.delete(w),_.unregister(w))}function I(R){$(R.target)}function W(R){L(R.target)}function $(R){R.removeEventListener("dispose",I),C(R),D(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function L(R){R.removeEventListener("dispose",W),C(R),U(R)}function O(){for(const R of m){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):$(w))}m.clear(),d.clear()}function D(R){const w=n.get(R);if(w.__webglInit===void 0)return;const Y=R.source,ce=f.get(Y);if(ce){const ne=ce[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&k(R),Object.keys(ce).length===0&&f.delete(Y)}n.remove(R)}function k(R){const w=n.get(R);s.deleteTexture(w.__webglTexture);const Y=R.source,ce=f.get(Y);delete ce[w.__cacheKey],o.memory.textures--}function U(R){const w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const Y=R.depthTexture;if(Y&&Y.renderTarget===R&&$(Y),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let ue=0;ue<w.__webglFramebuffer[ne].length;ue++)s.deleteFramebuffer(w.__webglFramebuffer[ne][ue]);else s.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)s.deleteFramebuffer(w.__webglFramebuffer[ne]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ce=R.textures;for(let ne=0,ue=ce.length;ne<ue;ne++){const pe=n.get(ce[ne]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(ce[ne])}n.remove(R)}let H=0;function G(){H=0}function V(){return H}function K(R){H=R}function ee(){const R=H;return R>=i.maxTextures&&De("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,R}function X(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function te(R,w){const Y=n.get(R);if(R.isVideoTexture&&je(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){const ce=R.image;if(ce===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(Y,R,w);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+w)}function oe(R,w){const Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){Ze(Y,R,w);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+w)}function le(R,w){const Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){Ze(Y,R,w);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+w)}function ae(R,w){const Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Mt(Y,R,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+w)}const ye={[Ti]:s.REPEAT,[cn]:s.CLAMP_TO_EDGE,[Wr]:s.MIRRORED_REPEAT},Ue={[St]:s.NEAREST,[Ih]:s.NEAREST_MIPMAP_NEAREST,[Ls]:s.NEAREST_MIPMAP_LINEAR,[At]:s.LINEAR,[Br]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},ge={[xd]:s.NEVER,[Wh]:s.ALWAYS,[Md]:s.LESS,[Gh]:s.LEQUAL,[Sd]:s.EQUAL,[Vh]:s.GEQUAL,[yd]:s.GREATER,[bd]:s.NOTEQUAL};function Te(R,w){if(w.type===mn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===At||w.magFilter===Br||w.magFilter===Ls||w.magFilter===Cn||w.minFilter===At||w.minFilter===Br||w.minFilter===Ls||w.minFilter===Cn)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ye[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ye[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ye[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ue[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ue[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ge[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===St||w.minFilter!==Ls&&w.minFilter!==Cn||w.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Be(R,w){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",I),F(w));const ce=w.source;let ne=f.get(ce);ne===void 0&&(ne={},f.set(ce,ne));const ue=X(w);if(ue!==R.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ne[ue].usedTimes++;const pe=ne[R.__cacheKey];pe!==void 0&&(ne[R.__cacheKey].usedTimes--,pe.usedTimes===0&&k(w)),R.__cacheKey=ue,R.__webglTexture=ne[ue].texture}return Y}function Fe(R,w,Y){return Math.floor(Math.floor(R/Y)/w)}function at(R,w,Y,ce){const ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Y,ce,w.data);else{ue.sort((N,re)=>N.start-re.start);let pe=0;for(let N=1;N<ue.length;N++){const re=ue[pe],A=ue[N],J=re.start+re.count,se=Fe(A.start,w.width,4),he=Fe(re.start,w.width,4);A.start<=J+1&&se===he&&Fe(A.start+A.count-1,w.width,4)===se?re.count=Math.max(re.count,A.start+A.count-re.start):(++pe,ue[pe]=A)}ue.length=pe+1;const Q=t.getParameter(s.UNPACK_ROW_LENGTH),ie=t.getParameter(s.UNPACK_SKIP_PIXELS),me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let N=0,re=ue.length;N<re;N++){const A=ue[N],J=Math.floor(A.start/4),se=Math.ceil(A.count/4),he=J%w.width,we=Math.floor(J/w.width),Oe=se,de=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,we),t.texSubImage2D(s.TEXTURE_2D,0,he,we,Oe,de,Y,ce,w.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,me)}}function Ze(R,w,Y){let ce=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=s.TEXTURE_3D);const ne=Be(R,w),ue=w.source;t.bindTexture(ce,R.__webglTexture,s.TEXTURE0+Y);const pe=n.get(ue);if(ue.version!==pe.__version||ne===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const de=et.getPrimaries(et.workingColorSpace),Le=w.colorSpace===ci?null:et.getPrimaries(w.colorSpace),Ne=w.colorSpace===ci||de===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=x(w.image,!1,i.maxTextureSize);ie=Ee(w,ie);const me=r.convert(w.format,w.colorSpace),N=r.convert(w.type);let re=S(w.internalFormat,me,N,w.normalized,w.colorSpace,w.isVideoTexture);Te(ce,w);let A;const J=w.mipmaps,se=w.isVideoTexture!==!0,he=pe.__version===void 0||ne===!0,we=ue.dataReady,Oe=b(w,ie);if(w.isDepthTexture)re=v(w.format===hi,w.type),he&&(se?t.texStorage2D(s.TEXTURE_2D,1,re,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,re,ie.width,ie.height,0,me,N,null));else if(w.isDataTexture)if(J.length>0){se&&he&&t.texStorage2D(s.TEXTURE_2D,Oe,re,J[0].width,J[0].height);for(let de=0,Le=J.length;de<Le;de++)A=J[de],se?we&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,A.width,A.height,me,N,A.data):t.texImage2D(s.TEXTURE_2D,de,re,A.width,A.height,0,me,N,A.data);w.generateMipmaps=!1}else se?(he&&t.texStorage2D(s.TEXTURE_2D,Oe,re,ie.width,ie.height),we&&at(w,ie,me,N)):t.texImage2D(s.TEXTURE_2D,0,re,ie.width,ie.height,0,me,N,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){se&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,re,J[0].width,J[0].height,ie.depth);for(let de=0,Le=J.length;de<Le;de++)if(A=J[de],w.format!==jt)if(me!==null)if(se){if(we)if(w.layerUpdates.size>0){const Ne=Uc(A.width,A.height,w.format,w.type);for(const Me of w.layerUpdates){const rt=A.data.subarray(Me*Ne/A.data.BYTES_PER_ELEMENT,(Me+1)*Ne/A.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,Me,A.width,A.height,1,me,rt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,A.width,A.height,ie.depth,me,A.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,re,A.width,A.height,ie.depth,0,A.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?we&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,A.width,A.height,ie.depth,me,N,A.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,re,A.width,A.height,ie.depth,0,me,N,A.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{se&&he&&t.texStorage2D(s.TEXTURE_2D,Oe,re,J[0].width,J[0].height);for(let de=0,Le=J.length;de<Le;de++)A=J[de],w.format!==jt?me!==null?se?we&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,A.width,A.height,me,A.data):t.compressedTexImage2D(s.TEXTURE_2D,de,re,A.width,A.height,0,A.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?we&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,A.width,A.height,me,N,A.data):t.texImage2D(s.TEXTURE_2D,de,re,A.width,A.height,0,me,N,A.data)}else if(w.isDataArrayTexture)if(se){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,re,ie.width,ie.height,ie.depth),we)if(w.layerUpdates.size>0){const de=Uc(ie.width,ie.height,w.format,w.type);for(const Le of w.layerUpdates){const Ne=ie.data.subarray(Le*de/ie.data.BYTES_PER_ELEMENT,(Le+1)*de/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,ie.width,ie.height,1,me,N,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,N,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,re,ie.width,ie.height,ie.depth,0,me,N,ie.data);else if(w.isData3DTexture)se?(he&&t.texStorage3D(s.TEXTURE_3D,Oe,re,ie.width,ie.height,ie.depth),we&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,N,ie.data)):t.texImage3D(s.TEXTURE_3D,0,re,ie.width,ie.height,ie.depth,0,me,N,ie.data);else if(w.isFramebufferTexture){if(he)if(se)t.texStorage2D(s.TEXTURE_2D,Oe,re,ie.width,ie.height);else{let de=ie.width,Le=ie.height;for(let Ne=0;Ne<Oe;Ne++)t.texImage2D(s.TEXTURE_2D,Ne,re,de,Le,0,me,N,null),de>>=1,Le>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){const de=s.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),ie.parentNode!==de){de.appendChild(ie),d.add(w),de.onpaint=Le=>{const Ne=Le.changedElements;for(const Me of d)Ne.includes(Me.image)&&(Me.needsUpdate=!0)},de.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ie);else{const Ne=s.RGBA,Me=s.RGBA,rt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ne,Me,rt,ie)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(J.length>0){if(se&&he){const de=Pe(J[0]);t.texStorage2D(s.TEXTURE_2D,Oe,re,de.width,de.height)}for(let de=0,Le=J.length;de<Le;de++)A=J[de],se?we&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,me,N,A):t.texImage2D(s.TEXTURE_2D,de,re,me,N,A);w.generateMipmaps=!1}else if(se){if(he){const de=Pe(ie);t.texStorage2D(s.TEXTURE_2D,Oe,re,de.width,de.height)}we&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,N,ie)}else t.texImage2D(s.TEXTURE_2D,0,re,me,N,ie);y(w)&&w.mipmapsAutoUpdate===!0&&M(ce),pe.__version=ue.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Mt(R,w,Y){if(w.image.length!==6)return;const ce=Be(R,w),ne=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+Y);const ue=n.get(ne);if(ne.version!==ue.__version||ce===!0){t.activeTexture(s.TEXTURE0+Y);const pe=et.getPrimaries(et.workingColorSpace),Q=w.colorSpace===ci?null:et.getPrimaries(w.colorSpace),ie=w.colorSpace===ci||pe===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const me=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,re=[];for(let Me=0;Me<6;Me++)!me&&!N?re[Me]=x(w.image[Me],!0,i.maxCubemapSize):re[Me]=N?w.image[Me].image:w.image[Me],re[Me]=Ee(w,re[Me]);const A=re[0],J=r.convert(w.format,w.colorSpace),se=r.convert(w.type);let he=S(w.internalFormat,J,se,w.normalized,w.colorSpace);const we=w.isVideoTexture!==!0,Oe=ue.__version===void 0||ce===!0,de=ne.dataReady;let Le=b(w,A);Te(s.TEXTURE_CUBE_MAP,w);let Ne;if(w.isDepthTexture){if(he=v(w.format===hi,w.type),Oe)if(we)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,he,A.width,A.height);else for(let Me=0;Me<6;Me++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,A.width,A.height,0,J,se,null)}else if(me){we&&Oe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,he,A.width,A.height);for(let Me=0;Me<6;Me++){Ne=re[Me].mipmaps;for(let rt=0;rt<Ne.length;rt++){const Ct=Ne[rt];w.format!==jt?J!==null?we?de&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,0,0,Ct.width,Ct.height,J,Ct.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,he,Ct.width,Ct.height,0,Ct.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,0,0,Ct.width,Ct.height,J,se,Ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,he,Ct.width,Ct.height,0,J,se,Ct.data)}}}else{if(Ne=w.mipmaps,we&&Oe){Ne.length>0&&Le++;const Me=Pe(re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,he,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(N){we?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,re[Me].width,re[Me].height,J,se,re[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,re[Me].width,re[Me].height,0,J,se,re[Me].data);for(let rt=0;rt<Ne.length;rt++){const Nn=Ne[rt].image[Me].image;we?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,0,0,Nn.width,Nn.height,J,se,Nn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,he,Nn.width,Nn.height,0,J,se,Nn.data)}}else{we?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,J,se,re[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,J,se,re[Me]);for(let rt=0;rt<Ne.length;rt++){const Ct=Ne[rt];we?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,0,0,J,se,Ct.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,he,J,se,Ct.image[Me])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ue.__version=ne.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ke(R,w,Y,ce,ne,ue){const pe=r.convert(Y.format,Y.colorSpace),Q=r.convert(Y.type),ie=S(Y.internalFormat,pe,Q,Y.normalized,Y.colorSpace),me=n.get(w),N=n.get(Y);if(N.__renderTarget=w,!me.__hasExternalTextures){const re=Math.max(1,w.width>>ue),A=Math.max(1,w.height>>ue);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,ue,ie,re,A,w.depth,0,pe,Q,null):t.texImage2D(ne,ue,ie,re,A,0,pe,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),fe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,ne,N.__webglTexture,0,qe(w)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,ne,N.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(R,w,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const ce=w.depthTexture,ne=ce&&ce.isDepthTexture?ce.type:null,ue=v(w.stencilBuffer,ne),pe=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe(w),ue,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe(w),ue,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ue,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,R)}else{const ce=w.textures;for(let ne=0;ne<ce.length;ne++){const ue=ce[ne],pe=r.convert(ue.format,ue.colorSpace),Q=r.convert(ue.type),ie=S(ue.internalFormat,pe,Q,ue.normalized,ue.colorSpace);fe(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe(w),ie,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe(w),ie,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ie,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(R,w,Y){const ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(w.depthTexture);ne.__renderTarget=w;const ue=ce?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||ue.width!==w.width||ue.height!==w.height)&&(ue.width=w.width,ue.height=w.height,w.depthTexture.needsUpdate=!0),ce?ae(w.depthTexture,0):te(w.depthTexture,0);const pe=ne.__webglTexture,Q=qe(w),ie=ce?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,me=w.depthTexture.format===hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===di)fe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ie,pe,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,me,ie,pe,0);else if(w.depthTexture.format===hi)fe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ie,pe,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,me,ie,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(R){const w=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ce=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){const ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",ne)};ce.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=ce}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ce=0;ce<6;ce++)ht(w.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?ht(w.__webglFramebuffer[0],R,0):ht(w.__webglFramebuffer,R,0);else if(Y){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=s.createRenderbuffer(),wt(w.__webglDepthbuffer[ce],R,!1);else{const ne=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer[ce];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,ue)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),wt(w.__webglDepthbuffer,R,!1);else{const ne=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(R,w,Y){const ce=n.get(R);w!==void 0&&Ke(ce.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&pt(R)}function _t(R){const w=R.texture,Y=n.get(R),ce=n.get(w);R.addEventListener("dispose",W),F(R);const ne=R.textures,ue=R.isWebGLCubeRenderTarget===!0,pe=ne.length>1;if(pe||(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=w.version,o.memory.textures++),ue){Y.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){Y.__webglFramebuffer[Q]=[];for(let ie=0;ie<w.mipmaps.length;ie++)Y.__webglFramebuffer[Q][ie]=s.createFramebuffer()}else Y.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)Y.__webglFramebuffer[Q]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(pe)for(let Q=0,ie=ne.length;Q<ie;Q++){const me=n.get(ne[Q]);me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&fe(R)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const ie=ne[Q];Y.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[Q]);const me=r.convert(ie.format,ie.colorSpace),N=r.convert(ie.type),re=S(ie.internalFormat,me,N,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),A=qe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,A,re,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,Y.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),wt(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),Te(s.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Ke(Y.__webglFramebuffer[Q][ie],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie);else Ke(Y.__webglFramebuffer[Q],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(w)?M(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Q=0,ie=ne.length;Q<ie;Q++){const me=ne[Q],N=n.get(me);let re=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(re,N.__webglTexture),Te(re,me),Ke(Y.__webglFramebuffer,R,me,s.COLOR_ATTACHMENT0+Q,re,0),y(me)&&M(re)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,ce.__webglTexture),Te(Q,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Ke(Y.__webglFramebuffer[ie],R,w,s.COLOR_ATTACHMENT0,Q,ie);else Ke(Y.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,Q,0);y(w)?M(Q):w.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&pt(R)}function z(R){const w=R.textures;for(let Y=0,ce=w.length;Y<ce;Y++){const ne=w[Y];if(y(ne)&&ne.mipmapsAutoUpdate===!0){const ue=T(R),pe=n.get(ne).__webglTexture;t.bindTexture(ue,pe),M(ue),t.unbindTexture()}}}const nt=[];function ke(R){if(R.samples>0){if(fe(R)===!1){const w=R.textures,Y=R.width,ce=R.height;let ne=s.COLOR_BUFFER_BIT;const ue=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=n.get(R),Q=w.length>1;if(Q)for(let me=0;me<w.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let me=0;me<w.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);const N=n.get(w[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,ne,s.NEAREST),l===!0&&(nt.length=0,nt.push(s.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&nt.push(ue),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let me=0;me<w.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);const N=n.get(w[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,N,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function qe(R){return Math.min(i.maxSamples,R.samples)}function fe(R){const w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function je(R){const w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Ee(R,w){const Y=R.colorSpace,ce=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==un&&Y!==ci&&(et.getTransfer(Y)===ft?(ce!==jt||ne!==ln)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",Y)),w}function Pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=G,this.getTextureUnits=V,this.setTextureUnits=K,this.setTexture2D=te,this.setTexture2DArray=oe,this.setTexture3D=le,this.setTextureCube=ae,this.rebindTextures=mt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=fe,this.dispose=O}function V_(s,e){function t(n,i=ci){let r;const o=et.getTransfer(i);if(n===ln)return s.UNSIGNED_BYTE;if(n===cl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return s.BYTE;if(n===Nh)return s.SHORT;if(n===Xs)return s.UNSIGNED_SHORT;if(n===ll)return s.INT;if(n===Ln)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===xn)return s.HALF_FLOAT;if(n===Oh)return s.ALPHA;if(n===Bh)return s.RGB;if(n===jt)return s.RGBA;if(n===di)return s.DEPTH_COMPONENT;if(n===hi)return s.DEPTH_STENCIL;if(n===ul)return s.RED;if(n===dl)return s.RED_INTEGER;if(n===Ei)return s.RG;if(n===fl)return s.RG_INTEGER;if(n===pl)return s.RGBA_INTEGER;if(n===kr||n===zr||n===Hr||n===Gr)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===_a||n===va||n===xa||n===Xr||n===Ma)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ma||n===ga)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_a)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===va)return r.COMPRESSED_R11_EAC;if(n===xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xr)return r.COMPRESSED_RG11_EAC;if(n===Ma)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sa||n===ya||n===ba||n===wa||n===Ta||n===Ea||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Ia||n===Da||n===Na)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ia)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fa||n===Ua||n===Oa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fa)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ba||n===ka||n===Yr||n===za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X_=`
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

}`;class Y_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new iu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new dn({vertexShader:W_,fragmentShader:X_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q_ extends fi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",p=new Y_,g={},x=t.getContextAttributes();let y=null,M=null;const T=[],S=[],v=new Ye;let b=null,F=null;const C=new tn;C.viewport=new xt;const I=new tn;I.viewport=new xt;const W=[C,I],$=new Yf;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=T[X];return te===void 0&&(te=new To,T[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=T[X];return te===void 0&&(te=new To,T[X]=te),te.getGripSpace()},this.getHand=function(X){let te=T[X];return te===void 0&&(te=new To,T[X]=te),te.getHandSpace()};function D(X){const te=S.indexOf(X.inputSource);if(te===-1)return;const oe=T[te];oe!==void 0&&(oe.update(X.inputSource,X.frame,c||o),oe.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",U);for(let X=0;X<T.length;X++){const te=S[X];te!==null&&(S[X]=null,T[X].disconnect(te))}L=null,O=null,p.reset();for(const X in g)delete g[X];if(e.setRenderTarget(y),f=null,h=null,d=null,i=null,M=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),F!==null){const X=F.camera;X.fov=F.fov,X.zoom=F.zoom,X.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",k),i.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,le=null,ae=null;x.depth&&(ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?hi:di,le=x.stencil?ss:Ln);const ye={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ye),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new _n(h.textureWidth,h.textureHeight,{format:jt,type:ln,depthTexture:new Ai(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new _n(f.framebufferWidth,f.framebufferHeight,{format:jt,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(X){for(let te=0;te<X.removed.length;te++){const oe=X.removed[te],le=S.indexOf(oe);le>=0&&(S[le]=null,T[le].disconnect(oe))}for(let te=0;te<X.added.length;te++){const oe=X.added[te];let le=S.indexOf(oe);if(le===-1){for(let ye=0;ye<T.length;ye++)if(ye>=S.length){S.push(oe),le=ye;break}else if(S[ye]===null){S[ye]=oe,le=ye;break}if(le===-1)break}const ae=T[le];ae&&ae.connect(oe)}}function H(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let te=X.near,oe=X.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),$.near=I.near=C.near=te,$.far=I.far=C.far=oe,(L!==$.near||O!==$.far)&&(i.updateRenderState({depthNear:$.near,depthFar:$.far}),L=$.near,O=$.far),$.layers.mask=X.layers.mask|6,C.layers.mask=$.layers.mask&-5,I.layers.mask=$.layers.mask&-3;const le=X.parent,ae=$.cameras;H($,le);for(let ye=0;ye<ae.length;ye++)H(ae[ye],le);$.projectionMatrix.copy(C.projectionMatrix),$.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&X.isPerspectiveCamera&&(F={camera:X,fov:X.fov,zoom:X.zoom}),G(X,$,le)};function G(X,te,oe){oe===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(oe.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=rs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh($)},this.getCameraTexture=function(X){return g[X]};let V=null;function K(X,te){if(u=te.getViewerPose(c||o),m=te,u!==null){const oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let le=!1;oe.length!==$.cameras.length&&($.cameras.length=0,le=!0);for(let ge=0;ge<oe.length;ge++){const Te=oe[ge];let Be=null;if(f!==null)Be=f.getViewport(Te);else{const at=d.getViewSubImage(h,Te);Be=at.viewport,ge===0&&(e.setRenderTargetTextures(M,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(M))}let Fe=W[ge];Fe===void 0&&(Fe=new tn,Fe.layers.enable(ge),Fe.viewport=new xt,W[ge]=Fe),Fe.matrix.fromArray(Te.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Te.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Be.x,Be.y,Be.width,Be.height),ge===0&&($.matrix.copy(Fe.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),le===!0&&$.cameras.push(Fe)}const ae=i.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const ge=d.getDepthInformation(oe[0]);ge&&ge.isValid&&ge.texture&&p.init(ge,i.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let ge=0;ge<oe.length;ge++){const Te=oe[ge].camera;if(Te){let Be=g[Te];Be||(Be=new iu,g[Te]=Be);const Fe=d.getCameraImage(Te);Be.sourceTexture=Fe}}}}for(let oe=0;oe<T.length;oe++){const le=S[oe],ae=T[oe];le!==null&&ae!==void 0&&ae.update(le,te,c||o)}V&&V(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}const ee=new mu;ee.setAnimationLoop(K),this.setAnimationLoop=function(X){V=X},this.dispose=function(){}}}const K_=new He,Tu=new We;Tu.set(-1,0,0,0,1,0,0,0,1);function $_(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,su(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,x,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,x,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Qt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Qt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=e.get(g),y=x.envMap,M=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Tu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Z_(s,e,t,n){let i={},r={};function o(x,y){const M=y.program;n.uniformBlockBinding(x,M,i[x.id])}function a(x,y){let M=i[x.id];M===void 0&&(m(x),M=l(x),i[x.id]=M,x.addEventListener("dispose",p));const T=y.program;n.updateUBOMapping(x,T);const S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){const y=s.createBuffer(),M=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(x){const y=i[x.id],M=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,v=M.length;S<v;S++){const b=M[S];if(Array.isArray(b))for(let F=0,C=b.length;F<C;F++)u(b[F],S,F,T);else u(b,S,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,y,M,T){if(h(x,y,M,T)===!0){const S=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let F=0;F<v.length;F++){const C=v[F],I=_(C,!0);d(C,x.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,x.__data)}}function d(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function h(x,y,M,T){const S=x.value,v=y+"_"+M;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);const b=T[v];let F=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(F=!0);return F}return f(S,T,v)}function f(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const T=y[M];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function m(x){const y=x.uniforms;let M=0;const T=16;for(let v=0,b=y.length;v<b;v++){const F=Array.isArray(y[v])?y[v]:[y[v]];for(let C=0,I=F.length;C<I;C++){const W=F[C],$=Array.isArray(W.value)?W.value:[W.value],L=Array.isArray(y[v])||Array.isArray(W.value);let O=M;for(let k=0,U=$.length;k<U;k++){const H=$[k],G=_(H,L),V=M%T,K=V%G.boundary,ee=V+K;M+=K,ee!==0&&T-ee<G.storage&&(M+=T-ee),k===0&&(O=M),M+=G.storage}const D=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new D((M-O)/Float32Array.BYTES_PER_ELEMENT),W.__offset=O}}const S=M%T;return S>0&&(M+=T-S),x.__size=M,x.__cache={},this}function _(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):De("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){const y=x.target;y.removeEventListener("dispose",p),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(const x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:o,update:a,dispose:g}}const j_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Un=null;function J_(){return Un===null&&(Un=new tr(j_,16,16,Ei,xn),Un.name="DFG_LUT",Un.minFilter=At,Un.magFilter=At,Un.wrapS=cn,Un.wrapT=cn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}class Q_{constructor(e={}){const{canvas:t=Td(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ln}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=f,p=new Set([pl,fl,dl]),g=new Set([ln,Ln,Xs,ss,cl,hl]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,S=null;const v=[],b=[];let F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,W=null,$=null,L=null,O=null;this._outputColorSpace=yt;let D=0,k=0,U=null,H=-1,G=null;const V=new xt,K=new xt;let ee=null;const X=new xe(0);let te=0,oe=t.width,le=t.height,ae=1,ye=null,Ue=null;const ge=new xt(0,0,oe,le),Te=new xt(0,0,oe,le);let Be=!1;const Fe=new js,at=new Tl;let Ze=!1,Mt=!1;const Ke=new He,wt=new P,ht=new xt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function _t(){return U===null?ae:1}let z=n;function nt(E,B){return t.getContext(E,B)}let ke,qe,fe,je,Ee,Pe,R,w,Y,ce,ne,ue,pe,Q,ie,me,N,re,A,J,se,he,we;try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ol}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Me,!1),z===null){const B="webgl2";if(z=nt(B,E),z===null)throw nt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(E){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ze("WebGLRenderer: "+E.message),E}function Oe(){ke=new n0(z),ke.init(),se=new V_(z,ke),qe=new Xg(z,ke,e,se),fe=new H_(z,ke),qe.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),$=z.createFramebuffer(),L=z.createFramebuffer(),O=z.createFramebuffer(),je=new r0(z),Ee=new A_,Pe=new G_(z,ke,fe,Ee,qe,se,je),R=new t0(C),w=new ap(z),he=new Vg(z,w),Y=new i0(z,w,je,he),ce=new a0(z,Y,w,he,je),re=new o0(z,qe,Pe),ie=new Yg(Ee),ne=new E_(C,R,ke,qe,he,ie),ue=new $_(C,Ee),pe=new C_,Q=new F_(ke),N=new Gg(C,R,fe,ce,m,l),me=new z_(C,ce,qe),we=new Z_(z,je,qe,fe),A=new Wg(z,ke,je),J=new s0(z,ke,je),je.programs=ne.programs,C.capabilities=qe,C.extensions=ke,C.properties=Ee,C.renderLists=pe,C.shadowMap=me,C.state=fe,C.info=je}_!==ln&&(F=new c0(_,t.width,t.height,a,i,r));const de=new q_(C,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E!==void 0&&(ae=E,this.setSize(oe,le,!1))},this.getSize=function(E){return E.set(oe,le)},this.setSize=function(E,B,j=!0){if(de.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=E,le=B,t.width=Math.floor(E*ae),t.height=Math.floor(B*ae),j===!0&&(t.style.width=E+"px",t.style.height=B+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(oe*ae,le*ae).floor()},this.setDrawingBufferSize=function(E,B,j){oe=E,le=B,ae=j,t.width=Math.floor(E*j),t.height=Math.floor(B*j),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(_===ln){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(V)},this.getViewport=function(E){return E.copy(ge)},this.setViewport=function(E,B,j,q){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,B,j,q),fe.viewport(V.copy(ge).multiplyScalar(_t()).round())},this.getScissor=function(E){return E.copy(Te)},this.setScissor=function(E,B,j,q){E.isVector4?Te.set(E.x,E.y,E.z,E.w):Te.set(E,B,j,q),fe.scissor(K.copy(Te).multiplyScalar(_t()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(E){fe.setScissorTest(Be=E)},this.setOpaqueSort=function(E){ye=E},this.setTransparentSort=function(E){Ue=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,j=!0){let q=0;if(E){let Z=!1;if(U!==null){const ve=U.texture.format;Z=p.has(ve)}if(Z){const ve=U.texture.type,Ae=g.has(ve),_e=N.getClearColor(),be=N.getClearAlpha(),Ie=_e.r,Ve=_e.g,it=_e.b;Ae?(x[0]=Ie,x[1]=Ve,x[2]=it,x[3]=be,z.clearBufferuiv(z.COLOR,0,x)):(y[0]=Ie,y[1]=Ve,y[2]=it,y[3]=be,z.clearBufferiv(z.COLOR,0,y))}else q|=z.COLOR_BUFFER_BIT}B&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),W=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),N.dispose(),pe.dispose(),Q.dispose(),Pe.dispose(),Ee.dispose(),R.dispose(),ce.dispose(),Y.dispose(),he.dispose(),we.dispose(),ne.dispose(),de.dispose(),de.removeEventListener("sessionstart",Ci),de.removeEventListener("sessionend",rr),Mn.stop()};function Le(E){E.preventDefault(),$r("WebGLRenderer: Context Lost."),I=!0}function Ne(){$r("WebGLRenderer: Context Restored."),I=!1;const E=je.autoReset,B=me.enabled,j=me.autoUpdate,q=me.needsUpdate,Z=me.type;Oe(),je.autoReset=E,me.enabled=B,me.autoUpdate=j,me.needsUpdate=q,me.type=Z}function Me(E){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function rt(E){const B=E.target;B.removeEventListener("dispose",rt),Ct(B)}function Ct(E){Nn(E),Ee.remove(E)}function Nn(E){const B=Ee.get(E).programs;B!==void 0&&(B.forEach(function(j){ne.releaseProgram(j)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,j,q,Z,ve){B===null&&(B=pt);const Ae=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,_e=zu(E,B,j,q,Z);fe.setMaterial(q,Ae);let be=j.index,Ie=1;if(q.wireframe===!0){if(be=Y.getWireframeAttribute(j),be===void 0)return;Ie=2}const Ve=j.drawRange,it=j.attributes.position;let Re=Ve.start*Ie,st=(Ve.start+Ve.count)*Ie;ve!==null&&(Re=Math.max(Re,ve.start*Ie),st=Math.min(st,(ve.start+ve.count)*Ie)),be!==null?(Re=Math.max(Re,0),st=Math.min(st,be.count)):it!=null&&(Re=Math.max(Re,0),st=Math.min(st,it.count));const Pt=st-Re;if(Pt<0||Pt===1/0)return;he.setup(Z,q,_e,j,be);let vt,gt=A;if(be!==null&&(vt=w.get(be),gt=J,gt.setIndex(vt)),Z.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*_t()),gt.setMode(z.LINES)):gt.setMode(z.TRIANGLES);else if(Z.isLine){let Vt=q.linewidth;Vt===void 0&&(Vt=1),fe.setLineWidth(Vt*_t()),Z.isLineSegments?gt.setMode(z.LINES):Z.isLineLoop?gt.setMode(z.LINE_LOOP):gt.setMode(z.LINE_STRIP)}else Z.isPoints?gt.setMode(z.POINTS):Z.isSprite&&gt.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))gt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Vt=Z._multiDrawStarts,Ce=Z._multiDrawCounts,Kt=Z._multiDrawCount,lt=be?w.get(be).bytesPerElement:1,pi=Ee.get(q).currentProgram.getUniforms();for(let Wt=0;Wt<Kt;Wt++)pi.setValue(z,"_gl_DrawID",Wt),gt.render(Vt[Wt]/lt,Ce[Wt])}else if(Z.isInstancedMesh)gt.renderInstances(Re,Pt,Z.count);else if(j.isInstancedBufferGeometry){const Vt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ce=Math.min(j.instanceCount,Vt);gt.renderInstances(Re,Pt,Ce)}else gt.render(Re,Pt)};function ps(E,B,j,q){W!==null&&E.isNodeMaterial&&W.setObject(q,E),Ze===!0&&ie.setState(E,j,!1),E.transparent===!0&&E.side===Gt&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,Vn(E,B,q),E.side=gn,E.needsUpdate=!0,Vn(E,B,q),E.side=Gt):Vn(E,B,q)}this.compile=function(E,B,j=null){j===null&&(j=E),W!==null&&W.renderStart(E,B,j),S=Q.get(j),S.init(B),b.push(S),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),E!==j&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),W!==null&&W.updateLights(S.state.lightsArray),Mt=this.localClippingEnabled,Ze=ie.init(this.clippingPlanes,Mt),Ze===!0&&ie.setGlobalState(this.clippingPlanes,B),W!==null&&me.render(S.state.shadowsArray,j,B);const q=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const ve=Z.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){const _e=ve[Ae];ps(_e,j,B,Z),q.add(_e)}else ps(ve,j,B,Z),q.add(ve)}),S=b.pop(),W!==null&&W.renderEnd(),q},this.compileAsync=function(E,B,j=null){const q=this.compile(E,B,j);return new Promise(Z=>{function ve(){if(q.forEach(function(Ae){const be=Ee.get(Ae).currentProgram;(be===void 0||be.isReady())&&q.delete(Ae)}),q.size===0){Z(E);return}setTimeout(ve,10)}ke.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ms=null;function gs(E){ms&&ms(E)}function Ci(){Mn.stop()}function rr(){Mn.start()}const Mn=new mu;Mn.setAnimationLoop(gs),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(E){ms=E,de.setAnimationLoop(E),E===null?Mn.stop():Mn.start()},de.addEventListener("sessionstart",Ci),de.addEventListener("sessionend",rr),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;W!==null&&W.renderStart(E,B);const j=de.enabled===!0&&de.isPresenting===!0,q=F!==null&&(U===null||j)&&F.begin(C,U);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(B),B=de.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,B,U),S=Q.get(E,b.length),S.init(B),S.state.textureUnits=Pe.getTextureUnits(),b.push(S),Ke.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?at.setFromArrayCamera(B):Fe.setFromProjectionMatrix(Ke,Pn,B.reversedDepth),Mt=this.localClippingEnabled,Ze=ie.init(this.clippingPlanes,Mt),T=pe.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const Ae=C.xr.getDepthSensingMesh();Ae!==null&&Pi(Ae,B,-1/0,C.sortObjects)}Pi(E,B,0,C.sortObjects),T.finish(),W!==null&&W.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(ye,Ue),mt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,mt&&N.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&ie.beginShadows();const Z=S.state.shadowsArray;if(me.render(Z,E,B),Ze===!0&&ie.endShadows(),(q&&F.hasRenderPass())===!1){const Ae=T.opaque,_e=T.transmissive;if(S.setupLights(),B.isArrayCamera){const be=B.cameras;if(_e.length>0)for(let Ie=0,Ve=be.length;Ie<Ve;Ie++){const it=be[Ie];Ft(Ae,_e,E,it)}mt&&N.render(E);for(let Ie=0,Ve=be.length;Ie<Ve;Ie++){const it=be[Ie];or(T,E,it,it.viewport)}}else _e.length>0&&Ft(Ae,_e,E,B),mt&&N.render(E),or(T,E,B)}U!==null&&k===0&&(Pe.updateMultisampleRenderTarget(U),Pe.updateRenderTargetMipmap(U)),q&&F.end(C),E.isScene===!0&&E.onAfterRender(C,E,B),he.resetDefaultState(),H=-1,G=null,b.pop(),b.length>0?(S=b[b.length-1],Pe.setTextureUnits(S.state.textureUnits),Ze===!0&&ie.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,W!==null&&W.renderEnd()};function Pi(E,B,j,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const Ae=B.isArrayCamera?at:Fe;if(!E.frustumCulled||E.intersectsFrustum(Ae)){q&&ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ke);const _e=ce.update(E),be=E.material;be.visible&&T.push(E,_e,be,j,ht.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){const Ae=B.isArrayCamera?at:Fe;if(!E.frustumCulled||E.intersectsFrustum(Ae)){const _e=ce.update(E),be=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ht.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ht.copy(_e.boundingSphere.center)),ht.applyMatrix4(E.matrixWorld).applyMatrix4(Ke)),Array.isArray(be)){const Ie=_e.groups;for(let Ve=0,it=Ie.length;Ve<it;Ve++){const Re=Ie[Ve],st=be[Re.materialIndex];st&&st.visible&&T.push(E,_e,st,j,ht.z,Re,B)}}else be.visible&&T.push(E,_e,be,j,ht.z,null,B)}}}const ve=E.children;for(let Ae=0,_e=ve.length;Ae<_e;Ae++)Pi(ve[Ae],B,j,q)}function or(E,B,j,q){const{opaque:Z,transmissive:ve,transparent:Ae}=E;S.setupLightsView(j),Ze===!0&&ie.setGlobalState(C.clippingPlanes,j),q&&fe.viewport(V.copy(q)),Z.length>0&&rn(Z,B,j),ve.length>0&&rn(ve,B,j),Ae.length>0&&rn(Ae,B,j),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ft(E,B,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){const Re=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new _n(1,1,{generateMipmaps:!0,type:Re?xn:ln,minFilter:Cn,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const ve=S.state.transmissionRenderTarget[q.id],Ae=q.viewport||V;ve.setSize(Ae.z*C.transmissionResolutionScale,Ae.w*C.transmissionResolutionScale);const _e=C.getRenderTarget(),be=C.getActiveCubeFace(),Ie=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(X),te=C.getClearAlpha(),te<1&&C.setClearColor(16777215,.5),C.clear(),mt&&N.render(j);const Ve=C.toneMapping;C.toneMapping=Jn;const it=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),Ze===!0&&ie.setGlobalState(C.clippingPlanes,q),rn(E,j,q),Pe.updateMultisampleRenderTarget(ve),Pe.updateRenderTargetMipmap(ve),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let st=0,Pt=B.length;st<Pt;st++){const vt=B[st],{object:gt,geometry:Vt,material:Ce,group:Kt}=vt;if(Ce.side===Gt&&gt.layers.test(q.layers)){const lt=Ce.side;Ce.side=Qt,Ce.needsUpdate=!0,Li(gt,j,q,Vt,Ce,Kt),Ce.side=lt,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(Pe.updateMultisampleRenderTarget(ve),Pe.updateRenderTargetMipmap(ve))}C.setRenderTarget(_e,be,Ie),C.setClearColor(X,te),it!==void 0&&(q.viewport=it),C.toneMapping=Ve}function rn(E,B,j){const q=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,ve=E.length;Z<ve;Z++){const Ae=E[Z],{object:_e,geometry:be,group:Ie}=Ae;let Ve=Ae.material;Ve.allowOverride===!0&&q!==null&&(Ve=q),_e.layers.test(j.layers)&&Li(_e,B,j,be,Ve,Ie)}}function Li(E,B,j,q,Z,ve){W!==null&&Z.isNodeMaterial&&W.setObject(E,Z),E.onBeforeRender(C,B,j,q,Z,ve),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(C,B,j,q,E,ve),Z.transparent===!0&&Z.side===Gt&&Z.forceSinglePass===!1?(Z.side=Qt,Z.needsUpdate=!0,C.renderBufferDirect(j,B,q,Z,E,ve),Z.side=gn,Z.needsUpdate=!0,C.renderBufferDirect(j,B,q,Z,E,ve),Z.side=Gt):C.renderBufferDirect(j,B,q,Z,E,ve),E.onAfterRender(C,B,j,q,Z,ve)}function Gn(E){let B=0;for(const j of E)j.texture!==null&&B++;return B}function Vn(E,B,j){B.isScene!==!0&&(B=pt);const q=Ee.get(E),Z=S.state.lights,ve=S.state.shadowsArray,Ae=Z.state.version,_e=ne.getParameters(E,Z.state,ve,B,j,S.state.lightProbeGridArray),be=ne.getProgramCacheKey(_e);let Ie=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const Ve=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=R.get(E.envMap||q.environment,Ve),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",rt),Ie=new Map,q.programs=Ie,q.programVariants=new Map);let it=Ie.get(be);if(it!==void 0){if(q.currentProgram===it&&q.lightsStateVersion===Ae)return Bl(E,_e),it}else _e.uniforms=ne.getUniforms(E),W!==null&&E.isNodeMaterial&&W.build(E,j,_e),E.onBeforeCompile(_e,C),it=ne.acquireProgram(_e,be),Ie.set(be,it),q.uniforms=_e.uniforms;const Re=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=ie.uniform),Bl(E,_e),q.needsLights=Gu(E),q.lightsStateVersion=Ae,q.needsLights&&(Re.ambientLightColor.value=Z.state.ambient,Re.lightProbe.value=Z.state.probe,Re.sunLights.value=Z.state.sun,Re.sunLightShadows.value=Z.state.sunShadow,Re.directionalLights.value=Z.state.directional,Re.directionalLightShadows.value=Z.state.directionalShadow,Re.spotLights.value=Z.state.spot,Re.spotLightShadows.value=Z.state.spotShadow,Re.rectAreaLights.value=Z.state.rectArea,Re.ltc_1.value=Z.state.rectAreaLTC1,Re.ltc_2.value=Z.state.rectAreaLTC2,Re.pointLights.value=Z.state.point,Re.pointLightShadows.value=Z.state.pointShadow,Re.hemisphereLights.value=Z.state.hemi,Re.sunShadowMatrix.value=Z.state.sunShadowMatrix,Re.sunShadowCascade.value=Z.state.sunShadowCascade,Re.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Re.spotLightMatrix.value=Z.state.spotLightMatrix,Re.spotLightMap.value=Z.state.spotLightMap,Re.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Gn(S.state.lightProbeGridArray),q.currentProgram=it,q.uniformsList=null,it}function _s(E,B,j,q,Z){const ve=Ee.get(E),Ae=ve.currentProgram.id+","+q+","+Z;let _e=ve.programVariants.get(Ae);return _e===void 0?(_e=Vn(E,B,j),ve.programVariants.set(Ae,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=q,ve.toneMapping=Z),_e}function Ii(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=Vr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Bl(E,B){const j=Ee.get(E);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function zu(E,B,j,q,Z){B.isScene!==!0&&(B=pt),Pe.resetTextureUnits();const ve=B.fog,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,_e=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:et.workingColorSpace,be=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ie=R.get(q.envMap||Ae,be),Ve=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,it=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Re=!!j.morphAttributes.position,st=!!j.morphAttributes.normal,Pt=!!j.morphAttributes.color;let vt=Jn;q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(vt=C.toneMapping);const gt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Vt=gt!==void 0?gt.length:0,Ce=Ee.get(q),Kt=S.state.lights;if(Ze===!0&&(Mt===!0||E!==G)){const Tt=E===G&&q.id===H;ie.setState(q,E,Tt)}let lt=!1,pi=!1;q.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Kt.state.version||Z.isBatchedMesh&&Ce.batching===!1||!Z.isBatchedMesh&&Ce.batching===!0||Z.isBatchedMesh&&Ce.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ce.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ce.instancing===!1||!Z.isInstancedMesh&&Ce.instancing===!0||Z.isSkinnedMesh&&Ce.skinning===!1||!Z.isSkinnedMesh&&Ce.skinning===!0||Z.isInstancedMesh&&Ce.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ce.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ce.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ce.instancingMorph===!1&&Z.morphTexture!==null||Ce.envMap!==Ie||q.fog===!0&&Ce.fog!==ve||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ie.numPlanes||Ce.numIntersection!==ie.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==it||Ce.morphTargets!==Re||Ce.morphNormals!==st||Ce.morphColors!==Pt||Ce.morphTargetsCount!==Vt||Ce.numLightProbeGrids!==Gn(S.state.lightProbeGridArray)?lt=!0:(Ce.outputColorSpace!==_e||Ce.toneMapping!==vt)&&(pi=!0):(lt=!0,Ce.__version=q.version);let Wt=Ce.currentProgram;(lt===!0||pi===!0)&&(Wt=pi===!0?_s(q,B,Z,_e,vt):Vn(q,B,Z),W&&q.isNodeMaterial&&W.onUpdateProgram(q,Wt,Ce));let ar=!1,ti=!1,mi=!1;const ot=Wt.getUniforms(),zt=Ce.uniforms;if(fe.useProgram(Wt.program)&&(ar=!0,ti=!0,mi=!0),q.id!==H&&(H=q.id,ti=!0),ar||G!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ot.setValue(z,"projectionMatrix",E.projectionMatrix),ot.setValue(z,"viewMatrix",E.matrixWorldInverse);const Bt=ot.map.cameraPosition;Bt!==void 0&&Bt.setValue(z,wt.setFromMatrixPosition(E.matrixWorld)),qe.logarithmicDepthBuffer&&ot.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ot.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,ti=!0,mi=!0)}if(Ce.needsLights&&(Kt.state.sunShadowMap.length>0&&ot.setValue(z,"sunShadowMap",Kt.state.sunShadowMap,Pe),Kt.state.directionalShadowMap.length>0&&ot.setValue(z,"directionalShadowMap",Kt.state.directionalShadowMap,Pe),Kt.state.spotShadowMap.length>0&&ot.setValue(z,"spotShadowMap",Kt.state.spotShadowMap,Pe),Kt.state.pointShadowMap.length>0&&ot.setValue(z,"pointShadowMap",Kt.state.pointShadowMap,Pe)),Z.isSkinnedMesh){ot.setOptional(z,Z,"bindMatrix"),ot.setOptional(z,Z,"bindMatrixInverse");const Tt=Z.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ot.setValue(z,"boneTexture",Tt.boneTexture,Pe))}Z.isBatchedMesh&&(ot.setOptional(z,Z,"batchingTexture"),ot.setValue(z,"batchingTexture",Z._matricesTexture,Pe),ot.setOptional(z,Z,"batchingIdTexture"),ot.setValue(z,"batchingIdTexture",Z._indirectTexture,Pe),ot.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ot.setValue(z,"batchingColorTexture",Z._colorsTexture,Pe));const Sn=j.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&re.update(Z,j,Wt),(ti||Ce.receiveShadow!==Z.receiveShadow)&&(Ce.receiveShadow=Z.receiveShadow,ot.setValue(z,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(zt.envMapIntensity.value=B.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=J_()),ti){if(ot.setValue(z,"toneMappingExposure",C.toneMappingExposure),Ce.needsLights&&Hu(zt,mi),ve&&q.fog===!0&&ue.refreshFogUniforms(zt,ve),ue.refreshMaterialUniforms(zt,q,ae,le,S.state.transmissionRenderTarget[E.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const Tt=M;let Bt=0;for(const Wn of S.state.lightProbeGridArray)Wn.texture!==null&&(Tt.textures[Bt]=Wn.texture,Tt.min[Bt]=Wn.boundingBox.min,Tt.max[Bt]=Wn.boundingBox.max,Tt.resolution[Bt]=Wn.resolution,Bt++);for(const Wn in Tt)Tt[Wn].length=Bt;zt.probesSH.value=Tt.textures,zt.probesMin.value=Tt.min,zt.probesMax.value=Tt.max,zt.probesResolution.value=Tt.resolution}Vr.upload(z,Ii(Ce),zt,Pe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Vr.upload(z,Ii(Ce),zt,Pe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ot.setValue(z,"center",Z.center),ot.setValue(z,"modelViewMatrix",Z.modelViewMatrix),ot.setValue(z,"normalMatrix",Z.normalMatrix),ot.setValue(z,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){const Tt=q.uniformsGroups;for(let Bt=0,Wn=Tt.length;Bt<Wn;Bt++){const zl=Tt[Bt];we.update(zl,Wt),we.bind(zl,Wt)}}return Wt}function Hu(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Gu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,B,j){const q=Ee.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ee.get(E.texture).__webglTexture=B,Ee.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const j=Ee.get(E);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,j=0){U=E,D=B,k=j;let q=null,Z=!1,ve=!1;if(E){const _e=Ee.get(E);if(_e.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(z.FRAMEBUFFER,_e.__webglFramebuffer),V.copy(E.viewport),K.copy(E.scissor),ee=E.scissorTest,fe.viewport(V),fe.scissor(K),fe.setScissorTest(ee),H=-1;return}else if(_e.__webglFramebuffer===void 0)Pe.setupRenderTarget(E);else if(_e.__hasExternalTextures)Pe.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ve=E.depthTexture;if(_e.__boundDepthTexture!==Ve){if(Ve!==null&&Ee.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(E)}}const be=E.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ve=!0);const Ie=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ie[B])?q=Ie[B][j]:q=Ie[B],Z=!0):E.samples>0&&Pe.useMultisampledRTT(E)===!1?q=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(Ie)?q=Ie[j]:q=Ie,V.copy(E.viewport),K.copy(E.scissor),ee=E.scissorTest}else V.copy(ge).multiplyScalar(ae).floor(),K.copy(Te).multiplyScalar(ae).floor(),ee=Be;if(j!==0&&(q=$),fe.bindFramebuffer(z.FRAMEBUFFER,q)&&fe.drawBuffers(E,q),fe.viewport(V),fe.scissor(K),fe.setScissorTest(ee),Z){const _e=Ee.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,j)}else if(ve){const _e=B;for(let be=0;be<E.textures.length;be++){const Ie=Ee.get(E.textures[be]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+be,Ie.__webglTexture,j,_e)}}else if(E!==null&&j!==0){const _e=Ee.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,j)}H=-1};function kl(E){const B=Ee.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=qe.textureFormatReadable(E.format),B.__typeReadable=qe.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,j,q,Z,ve,Ae,_e=0){if(!(E&&E.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae],Array.isArray(be)&&(be=be[0])),be){fe.bindFramebuffer(z.FRAMEBUFFER,be);try{const Ie=E.textures[_e],Ve=Ie.format,it=Ie.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);const Re=kl(Ie);if(Re.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&j>=0&&j<=E.height-Z&&z.readPixels(B,j,q,Z,se.convert(Ve),se.convert(it),ve)}finally{const Ie=U!==null?Ee.get(U).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,B,j,q,Z,ve,Ae,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae],Array.isArray(be)&&(be=be[0])),be)if(B>=0&&B<=E.width-q&&j>=0&&j<=E.height-Z){fe.bindFramebuffer(z.FRAMEBUFFER,be);const Ie=E.textures[_e],Ve=Ie.format,it=Ie.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);const Re=kl(Ie);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),z.readPixels(B,j,q,Z,se.convert(Ve),se.convert(it),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Pt=U!==null?Ee.get(U).__webglFramebuffer:null;fe.bindFramebuffer(z.FRAMEBUFFER,Pt);const vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ed(z,vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,st),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(st),z.deleteSync(vt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,j=0){const q=Math.pow(2,-j),Z=Math.floor(E.image.width*q),ve=Math.floor(E.image.height*q),Ae=B!==null?B.x:0,_e=B!==null?B.y:0;Pe.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Ae,_e,Z,ve),fe.unbindTexture()},this.copyTextureToTexture=function(E,B,j=null,q=null,Z=0,ve=0){let Ae,_e,be,Ie,Ve,it,Re,st,Pt;const vt=E.isCompressedTexture?E.mipmaps[ve]:E.image;if(j!==null)Ae=j.max.x-j.min.x,_e=j.max.y-j.min.y,be=j.isBox3?j.max.z-j.min.z:1,Ie=j.min.x,Ve=j.min.y,it=j.isBox3?j.min.z:0;else{const ot=Math.pow(2,-Z);Ae=Math.floor(vt.width*ot),_e=Math.floor(vt.height*ot),E.isDataArrayTexture?be=vt.depth:E.isData3DTexture?be=Math.floor(vt.depth*ot):be=1,Ie=0,Ve=0,it=0}q!==null?(Re=q.x,st=q.y,Pt=q.z):(Re=0,st=0,Pt=0);const gt=se.convert(B.format),Vt=se.convert(B.type);let Ce;B.isData3DTexture?(Pe.setTexture3D(B,0),Ce=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Pe.setTexture2DArray(B,0),Ce=z.TEXTURE_2D_ARRAY):(Pe.setTexture2D(B,0),Ce=z.TEXTURE_2D),fe.activeTexture(z.TEXTURE0),fe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),fe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),fe.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const Kt=fe.getParameter(z.UNPACK_ROW_LENGTH),lt=fe.getParameter(z.UNPACK_IMAGE_HEIGHT),pi=fe.getParameter(z.UNPACK_SKIP_PIXELS),Wt=fe.getParameter(z.UNPACK_SKIP_ROWS),ar=fe.getParameter(z.UNPACK_SKIP_IMAGES);fe.pixelStorei(z.UNPACK_ROW_LENGTH,vt.width),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt.height),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ie),fe.pixelStorei(z.UNPACK_SKIP_ROWS,Ve),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,it);const ti=E.isDataArrayTexture||E.isData3DTexture,mi=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const ot=Ee.get(E),zt=Ee.get(B),Sn=Ee.get(ot.__renderTarget),Tt=Ee.get(zt.__renderTarget);fe.bindFramebuffer(z.READ_FRAMEBUFFER,Sn.__webglFramebuffer),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Bt=0;Bt<be;Bt++)ti&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,Z,it+Bt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ee.get(B).__webglTexture,ve,Pt+Bt)),z.blitFramebuffer(Ie,Ve,Ie+Ae,Ve+_e,Re,st,Re+Ae,st+_e,z.DEPTH_BUFFER_BIT,z.NEAREST);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Ee.has(E)){const ot=Ee.get(E),zt=Ee.get(B);fe.bindFramebuffer(z.READ_FRAMEBUFFER,L),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let Sn=0;Sn<be;Sn++)ti?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.__webglTexture,Z,it+Sn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,Z),mi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.__webglTexture,ve,Pt+Sn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,zt.__webglTexture,ve),Z!==0?z.blitFramebuffer(Ie,Ve,Ie+Ae,Ve+_e,Re,st,Re+Ae,st+_e,z.COLOR_BUFFER_BIT,z.NEAREST):mi?z.copyTexSubImage3D(Ce,ve,Re,st,Pt+Sn,Ie,Ve,Ae,_e):z.copyTexSubImage2D(Ce,ve,Re,st,Ie,Ve,Ae,_e);fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else mi?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ce,ve,Re,st,Pt,Ae,_e,be,gt,Vt,vt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ce,ve,Re,st,Pt,Ae,_e,be,gt,vt.data):z.texSubImage3D(Ce,ve,Re,st,Pt,Ae,_e,be,gt,Vt,vt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,Re,st,Ae,_e,gt,Vt,vt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,Re,st,vt.width,vt.height,gt,vt.data):z.texSubImage2D(z.TEXTURE_2D,ve,Re,st,Ae,_e,gt,Vt,vt);fe.pixelStorei(z.UNPACK_ROW_LENGTH,Kt),fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,lt),fe.pixelStorei(z.UNPACK_SKIP_PIXELS,pi),fe.pixelStorei(z.UNPACK_SKIP_ROWS,Wt),fe.pixelStorei(z.UNPACK_SKIP_IMAGES,ar),ve===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ce),fe.unbindTexture()},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&Pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Pe.setTextureCube(E,0):E.isData3DTexture?Pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pe.setTexture2DArray(E,0):Pe.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){D=0,k=0,U=null,fe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}function sh(s,e){if(e===md)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ha||e===Hh){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Ha)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function ev(s){const e=new Map,t=new Map,n=s.clone();return Eu(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Eu(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Eu(s.children[n],e.children[n],t)}class as extends ds{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rv(t)}),this.register(function(t){return new ov(t)}),this.register(function(t){return new av(t)}),this.register(function(t){return new gv(t)}),this.register(function(t){return new _v(t)}),this.register(function(t){return new vv(t)}),this.register(function(t){return new cv(t)}),this.register(function(t){return new hv(t)}),this.register(function(t){return new uv(t)}),this.register(function(t){return new dv(t)}),this.register(function(t){return new sv(t)}),this.register(function(t){return new fv(t)}),this.register(function(t){return new lv(t)}),this.register(function(t){return new mv(t)}),this.register(function(t){return new pv(t)}),this.register(function(t){return new nv(t)}),this.register(function(t){return new rh(t,Je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new rh(t,Je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new xv(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Hs.extractUrlBase(e);o=Hs.resolveURL(c,this.path)}else o=Hs.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new uu(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Au){try{o[Je.KHR_BINARY_GLTF]=new Mv(e)}catch(d){i&&i(d);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Dv(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case Je.KHR_MATERIALS_UNLIT:o[d]=new iv;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[d]=new Sv(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[d]=new yv;break;case Je.KHR_MESH_QUANTIZATION:o[d]=new bv;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function tv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Et(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class nv{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new xe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],un);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new pu(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fu(u),c.distance=d;break;case"spot":c=new Gf(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),On(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class iv{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,n){const i=[];e.color=new xe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],un),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,yt))}return Promise.all(i)}}class sv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class rv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(r,r)}return Promise.all(i)}}class ov{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class av{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class lv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class cv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,yt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class hv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class uv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(r[0],r[1],r[2],un),Promise.all(i)}}class dv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class fv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(r[0],r[1],r[2],un),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,yt)),Promise.all(i)}}class pv{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class mv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Et(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Et(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class gv{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class _v{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class vv{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class rh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,u=i.count,d=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,i.mode,i.filter),f})})}else return null}}class xv{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==pn.TRIANGLES&&c.mode!==pn.TRIANGLE_STRIP&&c.mode!==pn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(const m of d){const _=new He,p=new P,g=new qt,x=new P(1,1,1),y=new Ga(m.geometry,m.material,h);for(let T=0;T<h;T++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,T),l.SCALE&&x.fromBufferAttribute(l.SCALE,T),y.setMatrixAt(T,_.compose(p,g,x));let M=null;for(const T in l)if(T==="_COLOR_0"){const S=l[T];y.instanceColor=new Zr(S.array,S.itemSize,S.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){const v=y.geometry;M=new en,M.name=v.name;for(const b in v.attributes)M.setAttribute(b,v.attributes[b]);for(const b in v.morphAttributes)M.morphAttributes[b]=v.morphAttributes[b];v.index!==null&&M.setIndex(v.index),M.morphTargetsRelative=v.morphTargetsRelative;for(const b of v.groups)M.addGroup(b.start,b.count,b.materialIndex);v.boundingBox!==null&&(M.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(M.boundingSphere=v.boundingSphere.clone()),M.drawRange.start=v.drawRange.start,M.drawRange.count=v.drawRange.count,M.userData=Object.assign({},v.userData),y.geometry=M}const S=l[T];M.setAttribute(T,new Zr(S.array,S.itemSize,S.normalized))}bt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Au="glTF",Rs=12,oh={JSON:1313821514,BIN:5130562};class Mv{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Rs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Au)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Rs,r=new DataView(e,Rs);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===oh.JSON){const c=new Uint8Array(e,Rs+o,a);this.content=n.decode(c)}else if(l===oh.BIN){const c=Rs+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Sv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const d=Za[u]||u.toLowerCase();a[d]=o[u]}for(const u in e.attributes){const d=Za[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],f=ns[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){i.decodeDracoFile(u,function(f){for(const m in f.attributes){const _=f.attributes[m],p=l[m];p!==void 0&&(_.normalized=p)}d(f)},a,c,un,h)})})}}class yv{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class bv{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}}class Ru extends cs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,d=(n-t)/u,h=d*d,f=h*d,m=e*c,_=m-c,p=-2*f+3*h,g=f-h,x=1-p,y=g-h+d;for(let M=0;M!==a;M++){const T=o[_+M+a],S=o[_+M+l]*u,v=o[m+M+a],b=o[m+M]*u;r[M]=x*T+y*S+p*v+g*b}return r}}const wv=new qt;class Tv extends Ru{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return wv.fromArray(r).normalize().toArray(r),r}}const pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ah={9728:St,9729:At,9984:Ih,9985:Br,9986:Ls,9987:Cn},lh={33071:cn,33648:Wr,10497:Ti},qo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Za={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ev={CUBICSPLINE:void 0,LINEAR:qs,STEP:Ys},Ko={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Av(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Il({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gn})),s.DefaultMaterial}function Mi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function On(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(n){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(h)}if(i){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],d=c[1],h=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function Cv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Pv(s){let e;const t=s.extensions&&s.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$o(t.attributes):e=s.indices+":"+$o(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+$o(s.targets[n]);return e}function $o(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ja(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Lv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Iv=new He;class Dv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new kf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new uu(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Mi(r,a,i),On(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Hs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=qo[i.type],a=ns[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new hn(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=qo[i.type],c=ns[i.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,p;if(f&&f!==d){const g=Math.floor(h/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let y=t.cache.get(x);y||(_=new c(a,g*f,i.count*f/u),y=new of(_,f/u),t.cache.add(x,y)),p=new yl(y,l,h%f/u,m)}else a===null?_=new c(i.count*l):_=new c(a,h,i.count*l),p=new hn(_,l,m);if(i.sparse!==void 0){const g=qo.SCALAR,x=ns[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,T=new x(o[1],y,i.sparse.count*g),S=new c(o[2],M,i.sparse.count*l);a!==null&&(p=new hn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let v=0,b=T.length;v<b;v++){const F=T[v];if(p.setX(F,S[v*l]),l>=2&&p.setY(F,S[v*l+1]),l>=3&&p.setZ(F,S[v*l+2]),l>=4&&p.setW(F,S[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=ah[h.magFilter]||At,u.minFilter=ah[h.minFilter]||Cn,u.wrapS=lh[h.wrapS]||Ti,u.wrapT=lh[h.wrapT]||Ti,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==St&&u.minFilter!==At,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,m){t.parse(h,f,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(f,m){let _=f;t.isImageBitmapLoader===!0&&(_=function(p){const g=new Dt(p);g.needsUpdate=!0,f(g)}),t.load(Hs.resolveURL(h,r.path),_,void 0,m)})})}const d=u.then(function(h){return c===!0&&a.revokeObjectURL(l),On(h,o),h.userData.mimeType=o.mimeType||Lv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new eu,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new El,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Il}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){const d=i[Je.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new xe(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],un),a.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,yt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Gt);const u=r.alphaMode||Ko.OPAQUE;if(u===Ko.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ko.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==nn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==nn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==nn){const d=r.emissiveFactor;a.emissive=new xe().setRGB(d[0],d[1],d[2],un)}return r.emissiveTexture!==void 0&&o!==nn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,yt)),Promise.all(c).then(function(){const d=new o(a);return r.name&&(d.name=r.name),On(d,r),t.associations.set(d,{materials:e}),r.extensions&&Mi(i,d,r),d})}createUniqueName(e){const t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ch(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=Pv(c),d=i[u];if(d)o.push(d.promise);else{let h;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=ch(new en,c,t),c.mode===pn.TRIANGLE_STRIP?h=h.then(f=>sh(f,Hh)):c.mode===pn.TRIANGLE_FAN&&(h=h.then(f=>sh(f,Ha))),i[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?Av(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,m=u.length;f<m;f++){const _=u[f],p=o[f];let g;const x=c[f];if(p.mode===pn.TRIANGLES||p.mode===pn.TRIANGLE_STRIP||p.mode===pn.TRIANGLE_FAN||p.mode===void 0){const y=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&M?new df(_,x):new dt(_,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===pn.LINES)g=new Qh(_,x);else if(p.mode===pn.LINE_STRIP)g=new Al(_,x);else if(p.mode===pn.LINE_LOOP)g=new gf(_,x);else if(p.mode===pn.POINTS)g=new _f(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Cv(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),On(g,r),p.extensions&&Mi(i,g,p),t.assignFinalMaterial(g),d.push(g)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Mi(i,d[0],r),d[0];const h=new Jt;r.extensions&&Mi(i,h,r),t.associations.set(h,{meshes:e});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(Ge.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new co(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),On(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const d=o[c];if(d){a.push(d);const h=new He;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wl(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,h=i.channels.length;d<h;d++){const f=i.channels[d],m=i.samplers[f.sampler],_=f.target,p=_.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){const h=d[0],f=d[1],m=d[2],_=d[3],p=d[4],g=[];for(let y=0,M=h.length;y<M;y++){const T=h[y],S=f[y],v=m[y],b=_[y],F=p[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const C=n._createAnimationTracks(T,S,v,b,F);if(C)for(let I=0;I<C.length;I++)g.push(C[I])}const x=new eo(r,void 0,g);return On(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,Iv)});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){const f=u.userData.pivot,m=d[0];u.pivot=new P().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new bl:c.length>1?u=new Jt:c.length===1?u=c[0]:u=new bt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=o),On(u,r),r.extensions&&Mi(n,u,r),r.matrix!==void 0){const d=new He;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const d=i.associations.get(u);i.associations.set(u,{...d})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Jt;n.name&&(r.name=i.createUniqueName(n.name)),On(r,n),n.extensions&&Mi(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++){const h=l[u];h.parent!==null?r.add(ev(h)):r.add(h)}const c=u=>{const d=new Map;for(const[h,f]of i.associations)(h instanceof vn||h instanceof Dt)&&d.set(h,f);return u.traverse(h=>{const f=i.associations.get(h);f!=null&&d.set(h,f)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ai[r.path]===ai.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ai[r.path]){case ai.weights:u=Js;break;case ai.rotation:u=Qs;break;case ai.translation:case ai.scale:u=Qr;break;default:switch(n.itemSize){case 1:u=Js;break;case 2:case 3:default:u=Qr;break}break}const d=i.interpolation!==void 0?Ev[i.interpolation]:qs,h=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){const _=new u(l[f]+"."+ai[r.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ja(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Qs?Tv:Ru;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Nv(s,e,t){const n=e.attributes,i=new sn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){const u=ja(ns[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new P,l=new P;for(let c=0,u=r.length;c<u;c++){const d=r[c];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],f=h.min,m=h.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),h.normalized){const _=ja(ns[h.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Hn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ch(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=Za[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return et.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),On(s,e),Nv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Rv(s,e.targets,t):s})}class Fv{renderer;scene;camera;hemi;sun;indoorFill;contoursEnabled=!matchMedia("(pointer:coarse)").matches;lastStats={mainTriangles:0,mainCalls:0,totalTriangles:0,totalCalls:0};colorTarget;normalTarget;normalMat;postScene;postCamera;postMat;shadowMapSize=2048;shadowExtent=32;constructor(e){this.renderer=new Q_({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=yt,this.renderer.toneMapping=al,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Os,this.renderer.info.autoReset=!1,this.scene=new oc,this.scene.background=new xe(14672604),this.scene.fog=new Sl(14672604,.0023),this.camera=new tn(40,innerWidth/innerHeight,.22,450),this.camera.layers.enable(0),this.hemi=new zf(14411762,14211280,1.5),this.sun=new pu(16774888,1.72),this.sun.castShadow=!0,Object.assign(this.sun.shadow.camera,{left:-this.shadowExtent,right:this.shadowExtent,top:this.shadowExtent,bottom:-this.shadowExtent,near:2,far:160}),this.sun.shadow.mapSize.set(this.shadowMapSize,this.shadowMapSize),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=2.6,this.indoorFill=new fu(16773596,0,14,1.4),this.scene.add(this.hemi,this.sun,this.sun.target,this.indoorFill);const t=Math.max(1,innerWidth),n=Math.max(1,innerHeight),i=new Ai(t,n);i.type=Ln,this.colorTarget=new _n(t,n,{minFilter:At,magFilter:At,format:jt,type:xn,depthTexture:i,samples:4}),this.normalTarget=new _n(t,n,{minFilter:St,magFilter:St,format:jt}),this.normalMat=new ru({side:Gt}),this.postScene=new oc,this.postCamera=new co(-1,1,1,-1,0,1),this.postMat=new dn({uniforms:{tColor:{value:this.colorTarget.texture},tDepth:{value:this.colorTarget.depthTexture},tNormal:{value:this.normalTarget.texture},uTexel:{value:new Ye(1/t,1/n)},uResolution:{value:new Ye(t,n)},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProj:{value:new He},uInvView:{value:new He},uEnable:{value:1}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        #include <packing>
        uniform sampler2D tColor;
        uniform sampler2D tDepth;
        uniform sampler2D tNormal;
        uniform vec2 uTexel;
        uniform vec2 uResolution;
        uniform float uNear;
        uniform float uFar;
        uniform mat4 uInvProj;
        uniform mat4 uInvView;
        uniform float uEnable;
        varying vec2 vUv;

        float linearDepth(vec2 uv) {
          float z = texture2D(tDepth, uv).x;
          return -perspectiveDepthToViewZ(z, uNear, uFar);
        }

        vec3 worldPosFromDepth(vec2 uv) {
          vec4 ndc = vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0);
          vec4 vp = uInvProj * ndc;
          vp /= vp.w;
          return (uInvView * vp).xyz;
        }

        // Low-frequency organic value hash anchored in world space (never swims across screen)
        float hash3(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        void main() {
          vec4 base = texture2D(tColor, vUv);
          vec3 finalCol = base.rgb;
          if (uEnable >= 0.5) {
            float dC = linearDepth(vUv);
            vec4 nSample = texture2D(tNormal, vUv);
            vec3 nC = nSample.rgb * 2.0 - 1.0;

            if (dC <= uFar * 0.92 && nSample.a >= 0.1) {
              float distFade = 1.0 - smoothstep(14.0, 74.0, dC);
              if (distFade > 0.01) {
                // #74 Resolution-independent angular line width (scaled by viewport height vs 1080p, never fixed px!)
                float resScale = clamp(uResolution.y / 1080.0, 0.65, 2.2);
                float r = resScale * mix(1.12, 0.55, smoothstep(5.0, 48.0, dC));
                vec2 dx = vec2(uTexel.x * r, 0.0);
                vec2 dy = vec2(0.0, uTexel.y * r);

                float dL = linearDepth(vUv - dx);
                float dR = linearDepth(vUv + dx);
                float dD = linearDepth(vUv - dy);
                float dU = linearDepth(vUv + dy);
                float depthEdge = max(max(abs(dR - dC), abs(dL - dC)), max(abs(dU - dC), abs(dD - dC)));
                float relDepth = depthEdge / max(0.75, dC * 0.052);
                float sil = smoothstep(0.62, 1.42, relDepth);

                vec3 nL = texture2D(tNormal, vUv - dx).rgb * 2.0 - 1.0;
                vec3 nR = texture2D(tNormal, vUv + dx).rgb * 2.0 - 1.0;
                vec3 nD = texture2D(tNormal, vUv - dy).rgb * 2.0 - 1.0;
                vec3 nU = texture2D(tNormal, vUv + dy).rgb * 2.0 - 1.0;
                float nEdge = max(
                  max(length(nR - nC), length(nL - nC)),
                  max(length(nU - nC), length(nD - nC))
                );
                float crease = smoothstep(0.46, 0.96, nEdge) * 0.58;

                float rawInk = max(sil, crease);
                if (rawInk > 0.01) {
                  vec3 wp = worldPosFromDepth(vUv);
                  // Unequal-length organic fade-out anchored in world space; stable on silhouettes & corners
                  float strokeWave = 0.5 + 0.5 * sin(wp.x * 2.3 + wp.z * 1.9 + wp.y * 3.0 + hash3(floor(wp * 0.55)) * 4.5);
                  float broken = mix(smoothstep(0.22, 0.76, strokeWave), 1.0, sil * 0.72);
                  float alpha = rawInk * broken * distFade * 0.44;
                  // Refined cool-mineral hue-following ink
                  vec3 inkColor = base.rgb * vec3(0.43, 0.47, 0.54);
                  finalCol = mix(base.rgb, inkColor, alpha);
                }
              }
            }
          }
          gl_FragColor = vec4(finalCol, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});const r=new dt(new kn(2,2),this.postMat);this.postScene.add(r),this.resize(),addEventListener("resize",()=>this.resize())}resize(){const e=matchMedia("(pointer:coarse)").matches?1.5:Math.min(2,devicePixelRatio||1),t=Math.min(devicePixelRatio||1,e);this.renderer.setPixelRatio(t),this.renderer.setSize(innerWidth,innerHeight,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix();const n=Math.max(1,Math.floor(innerWidth*t)),i=Math.max(1,Math.floor(innerHeight*t));this.colorTarget.setSize(n,i),this.normalTarget.setSize(n,i),this.postMat.uniforms.uTexel.value.set(1/n,1/i),this.postMat.uniforms.uResolution.value.set(n,i)}updateShadowAnchor(e,t){const n=this.shadowExtent*2/this.shadowMapSize,i=Math.round(e.x/n)*n,r=Math.round(e.z/n)*n;this.sun.target.position.set(i,e.y,r),this.sun.position.set(i+t.x,e.y+t.y,r+t.z),this.sun.target.updateMatrixWorld()}renderFrame(e,t=[]){if(this.renderer.info.reset(),!this.contoursEnabled){this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.lastStats={mainTriangles:this.renderer.info.render.triangles,mainCalls:this.renderer.info.render.calls,totalTriangles:this.renderer.info.render.triangles,totalCalls:this.renderer.info.render.calls};return}this.renderer.setRenderTarget(this.colorTarget),this.renderer.clear(),this.renderer.render(this.scene,this.camera);const n=this.renderer.info.render.triangles,i=this.renderer.info.render.calls,r=e.map(c=>c.visible);for(const c of e)c.visible=!1;const o=t.map(c=>c.visible);for(const c of t)c.visible=!1;const a=this.scene.background;this.scene.background=new xe(0);const l=this.scene.overrideMaterial;if(this.scene.overrideMaterial=this.normalMat,this.renderer.setRenderTarget(this.normalTarget),this.renderer.clearColor(),this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera),this.scene.overrideMaterial=l,t.length>0){const c=t.map(d=>d.material);for(let d=0;d<t.length;d++){const h=t[d];h.visible=o[d],h.userData.normalMat&&(h.material=h.userData.normalMat)}const u=this.renderer.autoClear;this.renderer.autoClear=!1,this.camera.layers.set(2),this.renderer.render(this.scene,this.camera),this.camera.layers.set(0),this.renderer.autoClear=u;for(let d=0;d<t.length;d++)t[d].material=c[d]}else for(let c=0;c<t.length;c++)t[c].visible=o[c];this.scene.background=a;for(let c=0;c<e.length;c++)e[c].visible=r[c];this.postMat.uniforms.uEnable.value=1,this.postMat.uniforms.uNear.value=this.camera.near,this.postMat.uniforms.uFar.value=this.camera.far,this.camera.updateMatrixWorld(),this.postMat.uniforms.uInvProj.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uInvView.value.copy(this.camera.matrixWorld),this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),this.lastStats={mainTriangles:n,mainCalls:i,totalTriangles:this.renderer.info.render.triangles,totalCalls:this.renderer.info.render.calls}}}const Tn={day:{skyTop:10138049,skyHorizon:14935262,fog:14672604,fogDensity:.0023,sunColor:16774888,sunIntensity:1.72,sunPos:[-32,52,26],hemiSky:14411762,hemiGround:14211280,hemiIntensity:1.5,exposure:1.02,lampGlow:0,windowWarm:0},dusk:{skyTop:4942484,skyHorizon:15907982,fog:14924186,fogDensity:.0038,sunColor:16758900,sunIntensity:1.55,sunPos:[-48,18,22],hemiSky:11978728,hemiGround:14660234,hemiIntensity:1.28,exposure:1.02,lampGlow:1.15,windowWarm:.72},night:{skyTop:2245483,skyHorizon:4947108,fog:3759744,fogDensity:.0036,sunColor:12113909,sunIntensity:1.08,sunPos:[30,44,-22],hemiSky:7776468,hemiGround:5136504,hemiIntensity:1.48,exposure:1.1,lampGlow:2.6,windowWarm:1.45}};class Uv{constructor(e,t,n,i){this.scene=e,this.renderer=t,this.hemi=n,this.sun=i,this.skyMat=new dn({side:Qt,depthWrite:!1,uniforms:{uTop:{value:new xe(Tn.day.skyTop)},uHorizon:{value:new xe(Tn.day.skyHorizon)},uRain:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform float uRain;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y * 1.45, 0.0, 1.0);
          vec3 col = mix(uHorizon, uTop, pow(h, 0.62));
          // Soft pale graphic cloud bands matching refined mineral daylight
          float band1 = smoothstep(0.09, 0.14, vDir.y) * (1.0 - smoothstep(0.24, 0.30, vDir.y));
          float band2 = smoothstep(0.28, 0.33, vDir.y) * (1.0 - smoothstep(0.41, 0.47, vDir.y));
          float shape1 = smoothstep(0.32, 0.56, 0.5 + 0.5 * sin(vDir.x * 6.2 + vDir.z * 4.1));
          float shape2 = smoothstep(0.42, 0.68, 0.5 + 0.5 * sin(vDir.x * 9.5 - vDir.z * 6.4 + 1.4));
          float clouds = clamp(band1 * shape1 + band2 * shape2 * 0.72, 0.0, 1.0) * (1.0 - uRain * 0.65);
          col = mix(col, vec3(0.96, 0.96, 0.94), clouds * 0.42);
          col = mix(col, vec3(dot(col, vec3(0.3, 0.59, 0.11))) * vec3(0.92, 0.96, 1.02), uRain * 0.55);
          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.skyMesh=new dt(new Ll(360,24,16),this.skyMat),this.skyMesh.renderOrder=-10,this.skyMesh.frustumCulled=!1,this.scene.add(this.skyMesh),this.rainGroup=new Jt,this.rainPos=new Float32Array(this.rainCount*6);for(let a=0;a<this.rainCount;a++){const l=(Math.random()-.5)*34,c=Math.random()*18,u=(Math.random()-.5)*34;this.rainPos[a*6+0]=l,this.rainPos[a*6+1]=c,this.rainPos[a*6+2]=u,this.rainPos[a*6+3]=l+.12,this.rainPos[a*6+4]=c-.72,this.rainPos[a*6+5]=u+.06}this.rainGeo=new en,this.rainGeo.setAttribute("position",new hn(this.rainPos,3));const r=new El({color:14216437,transparent:!0,opacity:.42,depthWrite:!1}),o=new Qh(this.rainGeo,r);o.frustumCulled=!1,this.rainGroup.add(o),this.rainGroup.visible=!1,this.scene.add(this.rainGroup)}timeOfDay="day";weather="sunny";skyMesh;skyMat;rainGroup;rainGeo;rainPos;rainCount=650;targetBg=new xe(Tn.day.fog);targetSkyTop=new xe(Tn.day.skyTop);targetSkyBot=new xe(Tn.day.skyHorizon);targetSunCol=new xe(Tn.day.sunColor);targetHemiSky=new xe(Tn.day.hemiSky);targetHemiGnd=new xe(Tn.day.hemiGround);lampGlow=0;windowWarm=0;onMoodChange;setCallback(e){this.onMoodChange=e}setTime(e){this.timeOfDay=e,this.syncTargets(),this.onMoodChange?.(this.timeOfDay,this.weather)}cycleTime(){const e=["day","dusk","night"],t=e[(e.indexOf(this.timeOfDay)+1)%e.length];return this.setTime(t),t}setWeather(e){this.weather=e,this.rainGroup.visible=e==="rain",this.syncTargets(),this.onMoodChange?.(this.timeOfDay,this.weather)}toggleWeather(){const e=this.weather==="sunny"?"rain":"sunny";return this.setWeather(e),e}syncTargets(){const e=Tn[this.timeOfDay],t=this.weather==="rain";this.targetSkyTop.setHex(e.skyTop),this.targetSkyBot.setHex(e.skyHorizon),this.targetBg.setHex(e.fog),this.targetSunCol.setHex(e.sunColor),this.targetHemiSky.setHex(e.hemiSky),this.targetHemiGnd.setHex(e.hemiGround),t&&(this.targetSkyTop.lerp(new xe(6518408),.55),this.targetSkyBot.lerp(new xe(10465469),.55),this.targetBg.lerp(new xe(9742003),.5))}getSunOffset(){const e=Tn[this.timeOfDay].sunPos;return new P(e[0],e[1],e[2])}update(e,t){const n=Math.min(1,e*3.5),i=Tn[this.timeOfDay],r=this.weather==="rain";this.skyMesh.position.copy(t),this.skyMat.uniforms.uTop.value.lerp(this.targetSkyTop,n),this.skyMat.uniforms.uHorizon.value.lerp(this.targetSkyBot,n),this.skyMat.uniforms.uRain.value+=((r?1:0)-this.skyMat.uniforms.uRain.value)*n;const o=this.scene.fog;if(o){o.color.lerp(this.targetBg,n);const a=i.fogDensity*(r?1.45:1);o.density+=(a-o.density)*n}if(this.scene.background instanceof xe&&this.scene.background.lerp(this.targetBg,n),this.sun.color.lerp(this.targetSunCol,n),this.sun.intensity+=(i.sunIntensity*(r?.58:1)-this.sun.intensity)*n,this.hemi.color.lerp(this.targetHemiSky,n),this.hemi.groundColor.lerp(this.targetHemiGnd,n),this.hemi.intensity+=(i.hemiIntensity*(r?.9:1)-this.hemi.intensity)*n,this.renderer.toneMappingExposure+=(i.exposure-this.renderer.toneMappingExposure)*n,this.lampGlow+=(i.lampGlow-this.lampGlow)*n,this.windowWarm+=(i.windowWarm-this.windowWarm)*n,r){this.rainGroup.position.set(t.x,t.y,t.z);for(let a=0;a<this.rainCount;a++){let l=this.rainPos[a*6+1]-e*16.5;l<-1&&(l=16+Math.random()*4),this.rainPos[a*6+1]=l,this.rainPos[a*6+4]=l-.78}this.rainGeo.attributes.position.needsUpdate=!0}}}const Cu={"/assets/chars/kuro_meta.json":"509fa24a983c","/assets/chars/kuro_r718.glb":"8ae6574969ba","/assets/chars/npc_gu.glb":"1253665cae4c","/assets/chars/npc_gu_vat.bin":"96af4f60c95c","/assets/chars/npc_gu_vat.json":"376d1c8757c2","/assets/chars/npc_hu.glb":"2ad995a23bd1","/assets/chars/npc_hu_vat.bin":"c6fb3a2f6a4f","/assets/chars/npc_hu_vat.json":"5b5f9e36476f","/assets/chars/npc_lin.glb":"927dcbcf8c86","/assets/chars/npc_lin_vat.bin":"9a7b9cb901cd","/assets/chars/npc_lin_vat.json":"23b4bbb8732e","/assets/chars/npc_lu.glb":"c2d8a31b891d","/assets/chars/npc_lu_vat.bin":"accff3576971","/assets/chars/npc_lu_vat.json":"9c81116758cf","/assets/chars/npc_shen.glb":"987b3ff071e6","/assets/chars/npc_shen_vat.bin":"27bbd2495c23","/assets/chars/npc_shen_vat.json":"1941ffe2a53f","/assets/chars/npc_xu.glb":"4098fe9c3d0e","/assets/chars/npc_xu_vat.bin":"a1f39c91e452","/assets/chars/npc_xu_vat.json":"84e4e635ee9d","/assets/chars/npc_yuan.glb":"8df18e9775c1","/assets/chars/npc_yuan_vat.bin":"410ebcb68ec0","/assets/chars/npc_yuan_vat.json":"0e28b13350f1","/assets/chars/npc_zhi.glb":"8a965a7c1c04","/assets/chars/npc_zhi_vat.bin":"4687e233b6ba","/assets/chars/npc_zhi_vat.json":"8e5660fafed3","/assets/media/Dark.mp4":"10e9a41a3e46","/assets/media/Light.mp4":"26ae95f53293","/assets/vehicles/CARGO-K.glb":"cba6781df02f","/assets/vehicles/LOOP-BUS-36.glb":"bbfd00a66dab","/assets/vehicles/POD-01.glb":"b11f2d2bac0f","/assets/vehicles/SHARE-M.glb":"d88da91be8ce","/assets/vehicles/T1.glb":"e20a369ddc98","/assets/vehicles/VAN-MINI.glb":"5cfa7321a2c8","/assets/vehicles/Wuling.glb":"f989cd0109c8","/assets/vehicles/fleet_meta.json":"841a6310e39c","/assets/world/district_anfu_folio.glb":"ebc950d60fac","/assets/world/district_anfu_rest.glb":"1a0624f9df0f","/assets/world/district_cinema.glb":"a903995cc5c0","/assets/world/district_donggu_rest.glb":"6ea136ba0758","/assets/world/district_donggu_studio.glb":"8c88ef4383be","/assets/world/district_suiji.glb":"2bc4fa5a2a9a","/assets/world/export_city_placements.json":"856fe3bbe248","/assets/world/export_city_stats.json":"70bc5c28f50b","/assets/world/export_foliage_stats.json":"04766144dc6d","/assets/world/foliage_instances.json":"e6da91119b4f","/assets/world/foliage_proto_far.glb":"e9ae5682d652","/assets/world/foliage_proto_folio.glb":"d573ca442944","/assets/world/interiors_home.glb":"cccecc1afe93","/assets/world/interiors_studio.glb":"7c4f8da83de7","/assets/world/lakeBase.glb":"49fbfa7ebe7a","/assets/world/props13.glb":"1e557d008dd5","/assets/world/props14.glb":"277ebbb5249b","/assets/world/terrain_roads_folio.glb":"5c16caca6954","/assets/world/terrain_roads_other.glb":"ba9fd52a07c2","/assets/world/terrain_roads_studio.glb":"1b562103d27c","/assets/world/walkable_nav_folio.glb":"f7a434d76def","/assets/world/walkable_nav_other.glb":"a13adad8c67f","/assets/world/walkable_nav_studio.glb":"74e35ec59d05","/assets/world/world_meta.json":"3a9b97ba301d"},Ov={"/assets/chars/kuro_meta.json":2755,"/assets/chars/kuro_r718.glb":14623936,"/assets/chars/npc_gu.glb":176464,"/assets/chars/npc_gu_vat.bin":938016,"/assets/chars/npc_gu_vat.json":242,"/assets/chars/npc_hu.glb":160288,"/assets/chars/npc_hu_vat.bin":847008,"/assets/chars/npc_hu_vat.json":242,"/assets/chars/npc_lin.glb":151480,"/assets/chars/npc_lin_vat.bin":874944,"/assets/chars/npc_lin_vat.json":243,"/assets/chars/npc_lu.glb":181976,"/assets/chars/npc_lu_vat.bin":930240,"/assets/chars/npc_lu_vat.json":242,"/assets/chars/npc_shen.glb":159368,"/assets/chars/npc_shen_vat.bin":911232,"/assets/chars/npc_shen_vat.json":247,"/assets/chars/npc_xu.glb":184096,"/assets/chars/npc_xu_vat.bin":946368,"/assets/chars/npc_xu_vat.json":242,"/assets/chars/npc_yuan.glb":175056,"/assets/chars/npc_yuan_vat.bin":931392,"/assets/chars/npc_yuan_vat.json":244,"/assets/chars/npc_zhi.glb":180216,"/assets/chars/npc_zhi_vat.bin":945504,"/assets/chars/npc_zhi_vat.json":243,"/assets/media/Dark.mp4":3310070,"/assets/media/Light.mp4":3368669,"/assets/vehicles/CARGO-K.glb":254600,"/assets/vehicles/LOOP-BUS-36.glb":267720,"/assets/vehicles/POD-01.glb":235500,"/assets/vehicles/SHARE-M.glb":206736,"/assets/vehicles/T1.glb":282336,"/assets/vehicles/VAN-MINI.glb":256880,"/assets/vehicles/Wuling.glb":190476,"/assets/vehicles/fleet_meta.json":1632,"/assets/world/district_anfu_folio.glb":40362280,"/assets/world/district_anfu_rest.glb":89579524,"/assets/world/district_cinema.glb":3490552,"/assets/world/district_donggu_rest.glb":21277396,"/assets/world/district_donggu_studio.glb":49444256,"/assets/world/district_suiji.glb":8348664,"/assets/world/export_city_placements.json":101357,"/assets/world/export_city_stats.json":830,"/assets/world/export_foliage_stats.json":2348,"/assets/world/foliage_instances.json":57822,"/assets/world/foliage_proto_far.glb":536016,"/assets/world/foliage_proto_folio.glb":2145012,"/assets/world/interiors_home.glb":19807592,"/assets/world/interiors_studio.glb":41891180,"/assets/world/lakeBase.glb":21915532,"/assets/world/props13.glb":1822528,"/assets/world/props14.glb":2262884,"/assets/world/terrain_roads_folio.glb":6100336,"/assets/world/terrain_roads_other.glb":23811896,"/assets/world/terrain_roads_studio.glb":9083396,"/assets/world/walkable_nav_folio.glb":1086920,"/assets/world/walkable_nav_other.glb":12808296,"/assets/world/walkable_nav_studio.glb":2600548,"/assets/world/world_meta.json":10581},Bv={"/assets/chars/kuro_r718.glb":"9f9027eb6e2a","/assets/chars/npc_gu.glb":"11b59a5fc2fc","/assets/chars/npc_gu_vat.bin":"8eb7b08609d1","/assets/chars/npc_hu.glb":"8ee75bcdf642","/assets/chars/npc_hu_vat.bin":"a59e8bf37a47","/assets/chars/npc_lin.glb":"16ee7f04c964","/assets/chars/npc_lin_vat.bin":"2ae744c225fb","/assets/chars/npc_lu.glb":"d17fc6059c4d","/assets/chars/npc_lu_vat.bin":"0bfe87597df7","/assets/chars/npc_shen.glb":"17c38109ea63","/assets/chars/npc_shen_vat.bin":"e5b7fa6b6f1d","/assets/chars/npc_xu.glb":"a168cdc553dc","/assets/chars/npc_xu_vat.bin":"1e11ec5771b4","/assets/chars/npc_yuan.glb":"08fb8cea98d4","/assets/chars/npc_yuan_vat.bin":"e808ffa274b8","/assets/chars/npc_zhi.glb":"228838ddc786","/assets/chars/npc_zhi_vat.bin":"c79b950b696e","/assets/vehicles/CARGO-K.glb":"4e4b0cdbb4f9","/assets/vehicles/T1.glb":"aeb7f9ac7669","/assets/vehicles/VAN-MINI.glb":"a6cf3c196e8a","/assets/vehicles/Wuling.glb":"0a8857a6147f","/assets/world/district_anfu_folio.glb":"b6cb99df000b","/assets/world/district_anfu_rest.glb":"68733ce26bc9","/assets/world/district_cinema.glb":"c4bfd2f8b4e9","/assets/world/district_donggu_rest.glb":"b1417d157376","/assets/world/district_donggu_studio.glb":"2fab43dcb8f9","/assets/world/district_suiji.glb":"b8840368c36b","/assets/world/foliage_proto_far.glb":"3776167024fc","/assets/world/foliage_proto_folio.glb":"0c6cc762e907","/assets/world/interiors_home.glb":"14685b719992","/assets/world/interiors_studio.glb":"b9d53d150077","/assets/world/props13.glb":"99e069e7797c","/assets/world/props14.glb":"d4116a135bee","/assets/world/terrain_roads_folio.glb":"de0c870ac53c","/assets/world/terrain_roads_other.glb":"196d96e34a1b","/assets/world/terrain_roads_studio.glb":"b07a85731b6d","/assets/world/walkable_nav_folio.glb":"2c90f7271a81","/assets/world/walkable_nav_other.glb":"a5289aee62fe"};function kv(){try{const s=import.meta.url;if(s&&s.includes("/assets/"))return new URL("../",s).href}catch{}return typeof window<"u"&&window.location?.href?new URL("./",window.location.href).href:"./"}function ir(s){return/^(?:blob:|data:|https?:\/\/)/i.test(s)?s:new URL(s.replace(/^\/+/,""),kv()).href}function Ol(s){const e=s.split("?")[0],t=e.indexOf("/assets/");return t>=0?e.slice(t):e.startsWith("assets/")?"/"+e:e.startsWith("/")?e:"/"+e}function ct(s){const e=Ol(s),t=Cu[e],n=e.replace(/^\/+/,"");return ir(t?`${n}?h=${t}`:`${n}?h=missing`)}function Zo(s,e,t){const n=new Uint8Array([s,s,s,255,e,e,e,255,t,t,t,255]),i=new tr(n,3,1,jt);return i.minFilter=St,i.magFilter=St,i.generateMipmaps=!1,i.needsUpdate=!0,i}const Qe={h:0,s:0,l:0};function zv(s,e,t){const n=s.clone();if(e==="character"||e==="interior"||e==="prop")return n;n.getHSL(Qe);const i=t.toLowerCase();if(e==="foliage"){if(Qe.h>=.16&&Qe.h<=.48&&Qe.s>.18){const r=Qe.h<.25?.23:Qe.h>.36?.38:.31,o=Ge.lerp(Qe.h,r,.38),a=Ge.clamp(Qe.s*.6,.14,.36),l=Ge.clamp(Qe.l*.9,.19,.6);n.setHSL(o,a,l)}else Qe.s>.25&&n.setHSL(Qe.h,Qe.s*.72,Ge.clamp(Qe.l*.94,.16,.56));return n}return e==="terrain"?(i.includes("road")||i.includes("asphalt")||i.includes("curb")?n.lerp(new xe(6911866),.32):i.includes("grass")||i.includes("lawn")||Qe.h>=.19&&Qe.h<=.44&&Qe.s>.18?n.setHSL(Ge.lerp(Qe.h,.28,.35),Qe.s*.56,Ge.clamp(Qe.l*.92,.24,.64)):Qe.s>.08&&Qe.l>.45&&n.lerp(new xe(14079176),.3),n):Qe.h>=.52&&Qe.h<=.69&&Qe.s>.18?(n.setHSL(Qe.h,Math.min(Qe.s,.46),Qe.l),n):Qe.h>=.01&&Qe.h<=.08&&Qe.s>.38&&Qe.l>.22&&Qe.l<.65?(n.lerp(new xe(11951170),.28),n):i.includes("wood")||i.includes("oak")||i.includes("timber")?(n.lerp(new xe(9990485),.22),n):i.includes("metal")||i.includes("steel")||i.includes("alu")?(n.lerp(new xe(9609121),.25),n):(Qe.l>.68&&Qe.s>.06?n.lerp(new xe(15065816),.28):Qe.s>.26&&n.setHSL(Qe.h,Qe.s*.72,Qe.l),n)}class Hv{toonRamp=Zo(202,238,255);charRamp=Zo(224,244,255);outdoorRamp=Zo(160,218,255);lampMaterials=[];glassMaterials=[];excludedFromContour=[];liveJobMaterials=[];campaignArtTextures=new Map;artMaterialMap=new Map;currentLiveCell=0;cinemaMode="day";videoLight;videoDark;texLight;texDark;cinemaVideosBound=!1;cinemaMaterials=[];constructor(){this.videoLight=this.makeLazyVideo(),this.videoDark=this.makeLazyVideo(),this.texLight=new Wa(this.videoLight),this.texLight.colorSpace=yt,this.texDark=new Wa(this.videoDark),this.texDark.colorSpace=yt,this.texLight.flipY=this.texDark.flipY=!1}makeLazyVideo(){const e=document.createElement("video");return e.loop=!0,e.muted=!0,e.playsInline=!0,e.crossOrigin="anonymous",e.preload="none",e}ensureCinemaVideos(){if(this.cinemaVideosBound)return;this.cinemaVideosBound=!0;const e=window.__ANFU_MEDIA_BLOBS__,t=window.__ANFU_MEDIA_MAP__,n=i=>e?.[i]??(t?.[i]?ir(t[i]):ct(i));this.videoLight.src=n("/assets/media/Light.mp4"),this.videoDark.src=n("/assets/media/Dark.mp4"),this.videoLight.preload="auto",this.videoDark.preload="auto",this.videoLight.load(),this.videoDark.load(),this.videoLight.play().catch(()=>{}),this.videoDark.play().catch(()=>{})}unlockVideos(){this.cinemaVideosBound&&(this.videoLight.play().catch(()=>{}),this.videoDark.play().catch(()=>{}))}setTimeMode(e){this.cinemaMode=e;const t=e==="day"?this.texLight:this.texDark;for(const n of this.cinemaMaterials)n.map!==t&&(n.map=t,n.needsUpdate=!0)}pruneMaterials(e){if(e.size){for(let t=this.liveJobMaterials.length-1;t>=0;t--)e.has(this.liveJobMaterials[t].mat)&&this.liveJobMaterials.splice(t,1);for(const t of e){const n=this.artMaterialMap.get(t);n&&(this.campaignArtTextures.delete(n),this.artMaterialMap.delete(t))}for(let t=this.lampMaterials.length-1;t>=0;t--)e.has(this.lampMaterials[t])&&this.lampMaterials.splice(t,1);for(let t=this.glassMaterials.length-1;t>=0;t--)e.has(this.glassMaterials[t])&&this.glassMaterials.splice(t,1);for(let t=this.cinemaMaterials.length-1;t>=0;t--)e.has(this.cinemaMaterials[t])&&this.cinemaMaterials.splice(t,1)}}update(e,t,n,i){const r=Math.floor(i*6)%24;this.currentLiveCell=r;const o=r%6,a=Math.floor(r/6),l=(o+.0023)/6;for(let c=0;c<this.liveJobMaterials.length;c++){const{tex:u}=this.liveJobMaterials[c],d=u.flipY?(3-a+.004)/4:(a+.004)/4;u.offset.set(l,d)}for(const c of this.lampMaterials)c.emissiveIntensity=t;for(const c of this.glassMaterials)c.uniforms.uWarm.value=n,c.uniforms.uTime.value=i}getLiveAsciiDebug(){const e=this.liveJobMaterials.slice().sort((n,i)=>n.jobIdx-i.jobIdx).map(n=>{const i=n.tex.image;return{job:n.jobIdx,name:n.matName,width:i?.width??0,height:i?.height??0,flipY:n.tex.flipY,offsetX:+n.tex.offset.x.toFixed(5),offsetY:+n.tex.offset.y.toFixed(5),repeatX:+n.tex.repeat.x.toFixed(5),repeatY:+n.tex.repeat.y.toFixed(5)}}),t=new Set(this.liveJobMaterials.map(n=>n.jobIdx)).size;return{count:this.liveJobMaterials.length,distinctJobs:t,currentCell:this.currentLiveCell,artTextureCount:this.campaignArtTextures.size,artTextures:Object.fromEntries(this.campaignArtTextures),sample:e}}makeFresnelGlass(e,t={}){const{minAlpha:n=.22,maxAlpha:i=.62,warmGain:r=.45}=t,o=new dn({transparent:!0,depthWrite:!1,side:Gt,uniforms:{uBase:{value:e?e.clone():new xe(13492968)},uSky:{value:new xe(15660794)},uWarm:{value:0},uTime:{value:0},uMinAlpha:{value:n},uMaxAlpha:{value:i},uWarmGain:{value:r}},vertexShader:`
        varying vec3 vNormalW;
        varying vec3 vViewDirW;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vViewDirW = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uBase;
        uniform vec3 uSky;
        uniform float uWarm;
        uniform float uMinAlpha;
        uniform float uMaxAlpha;
        uniform float uWarmGain;
        varying vec3 vNormalW;
        varying vec3 vViewDirW;
        void main() {
          float ndv = abs(dot(normalize(vNormalW), normalize(vViewDirW)));
          float fres = pow(1.0 - clamp(ndv, 0.0, 1.0), 2.4);
          vec3 col = mix(uBase, uSky, fres * 0.72);
          col = mix(col, vec3(1.0, 0.80, 0.50), uWarm * (uWarmGain + 0.22 * (1.0 - fres)));
          float alpha = mix(uMinAlpha, uMaxAlpha, fres) + uWarm * 0.08;
          gl_FragColor = vec4(col, clamp(alpha, 0.10, 0.78));
        }
      `});return this.glassMaterials.push(o),o}apply(e,t={}){const{isTerrain:n=!1,castShadow:i=!0,receiveShadow:r=!0,excludeContour:o=!1}=t,a=t.role??(n?"terrain":"architecture"),l=a==="foliage"||a==="terrain"||a==="architecture"?this.outdoorRamp:a==="character"?this.charRamp:this.toonRamp,c=new Map;e.traverse(u=>{if(!(u instanceof dt))return;const d=u.name.startsWith("district_anfu_CL-04-B01")||(u.parent?.name||"").startsWith("district_anfu_CL-04-B01"),h=u.name.startsWith("district_donggu_CL-14-B01")||(u.parent?.name||"").startsWith("district_donggu_CL-14-B01"),f=!!u.geometry?.getAttribute("color"),m=Array.isArray(u.material)?u.material:[u.material];let _=!1;const p=m.map(x=>{if(!x)return x;const y=`${x.uuid}|vc=${f?1:0}|r=${a}|fb=${d?1:0}|sb=${h?1:0}`;if(c.has(y))return c.get(y);const M=x.name||"";let T;const S=/^Campaign\.job(\d+)(?:\.\d+)?$/.exec(M);if(M.startsWith("MAT_CINEMA_SCREEN")){const v=new nn({map:this.cinemaMode==="day"?this.texLight:this.texDark,toneMapped:!1,side:Gt});this.cinemaMaterials.push(v),_=!0,T=v}else if(S&&x.map){const b=x.map;b.colorSpace=yt,b.wrapS=cn,b.wrapT=cn,b.minFilter=Cn,b.magFilter=At,b.repeat.set(.1659,.248);const F=b.flipY?(3+.004)/4:.004/4;b.offset.set(.0023/6,F),b.needsUpdate=!0;const C=new nn({map:b,toneMapped:!1,side:gn});C.name=M,this.liveJobMaterials.push({jobIdx:parseInt(S[1],10),matName:M,mat:C,tex:b}),_=!0,T=C}else if(M.startsWith("Campaign.")&&x.map){const b=x.map;b.colorSpace=yt,b.needsUpdate=!0;const F=b.image;F?.width&&F?.height&&this.campaignArtTextures.set(M,{width:F.width,height:F.height});const C=new nn({map:b,color:16777215,side:gn});C.name=M,this.artMaterialMap.set(C,M),_=!0,T=C}else if(d&&M==="ANFU_38_64_67")T=this.makeFresnelGlass(new xe(12768988),{minAlpha:.14,maxAlpha:.42,warmGain:.58}),_=!0;else if(M.startsWith("MAT_GLASS_")||x.transparent&&x.opacity<.82)T=h?this.makeFresnelGlass(x.color,{minAlpha:.16,maxAlpha:.46}):this.makeFresnelGlass(x.color),_=!0;else if(M.startsWith("MAT_SIGN_")){const v=x;T=new yi({color:v.color?v.color.clone():new xe(2236962),map:v.map||null,gradientMap:this.toonRamp,vertexColors:f,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_=!0}else if(M.startsWith("MAT_NIGHT_")){const v=x,b=new yi({color:v.color?v.color.clone():new xe(16769192),emissive:new xe(16760424),emissiveIntensity:0,gradientMap:this.toonRamp,vertexColors:f});this.lampMaterials.push(b),_=!0,T=b}else{const v=x,b=M.startsWith("MAT_DECAL_"),F=v.map?new xe(16777215):zv(v.color?v.color:new xe(14210508),a,M);let C;if(a==="character"&&!v.map){const I={h:0,s:0,l:0};F.getHSL(I),(/skin|face|head|body|ear|neck/i.test(M)||I.h>=.01&&I.h<=.1&&I.s>=.14&&I.s<=.62&&I.l>=.34&&I.l<=.88)&&(C=F.clone().multiplyScalar(.14))}T=new yi({color:F,map:v.map||null,emissive:C??new xe(0),emissiveIntensity:C?1:0,gradientMap:v.map?this.toonRamp:l,vertexColors:f,side:gn,polygonOffset:b,polygonOffsetFactor:b?-2:0,polygonOffsetUnits:b?-2:0})}return c.set(y,T),T});u.material=Array.isArray(u.material)?p:p[0];const g=p.some(x=>x instanceof dn);u.castShadow=i&&!n&&!g,u.receiveShadow=r&&!g,(o||_)&&(u.userData.noContour=!0,this.excludedFromContour.push(u))})}}class Gv{cellSize=4;grid=new Map;walkableMeshes=[];indexedRoots=new Set;colliders=[];localBounds=null;baseGroundY=-.16;camRaycaster=new qa;moveRaycaster=new qa;constructor(e,t){this.colliders=t.map(([n,i,r,o,a])=>({minX:n,minZ:i,maxX:r,maxZ:o,tag:a})),e&&this.indexWalkable(e)}addWalkable(e){this.indexedRoots.has(e.uuid)||(this.indexedRoots.add(e.uuid),this.indexWalkable(e))}key(e,t){return(e+2048)*4096+(t+2048)}indexWalkable(e){e.updateMatrixWorld(!0);const t=new P,n=new P,i=new P,r=new P,o=new P,a=new P;let l=0;e.traverse(c=>{if(!(c instanceof dt))return;this.walkableMeshes.push(c);const u=c.geometry,d=u.attributes.position;if(!d)return;const h=u.index,f=h?h.count:d.count,m=c.matrixWorld;for(let _=0;_<f;_+=3){const p=h?h.getX(_):_,g=h?h.getX(_+1):_+1,x=h?h.getX(_+2):_+2;t.fromBufferAttribute(d,p).applyMatrix4(m),n.fromBufferAttribute(d,g).applyMatrix4(m),i.fromBufferAttribute(d,x).applyMatrix4(m),r.subVectors(n,t),o.subVectors(i,t),a.crossVectors(r,o);const y=a.length();if(y<1e-5||Math.abs(a.y)/y<.55)continue;const M={ax:t.x,ay:t.y,az:t.z,bx:n.x,by:n.y,bz:n.z,cx:i.x,cy:i.y,cz:i.z},T=Math.floor(Math.min(t.x,n.x,i.x)/this.cellSize),S=Math.floor(Math.max(t.x,n.x,i.x)/this.cellSize),v=Math.floor(Math.min(t.z,n.z,i.z)/this.cellSize),b=Math.floor(Math.max(t.z,n.z,i.z)/this.cellSize);if(!(S-T>40||b-v>40)){for(let F=T;F<=S;F++)for(let C=v;C<=b;C++){const I=this.key(F,C);let W=this.grid.get(I);W||(W=[],this.grid.set(I,W)),W.push(M)}l++}}}),console.info(`[PhysicsNav] indexed ${l} walkable triangles across ${this.grid.size} cells`)}raycastWalkable(e,t,n=85){if(this.walkableMeshes.length===0)return null;const i=e.intersectObjects(this.walkableMeshes,!1);if(i.length===0)return null;const r=i[0];if(r.distance>n)return null;if(t.length>0){const o=e.intersectObjects(t,!1);if(o.length>0&&o[0].distance+.15<r.distance)return null}return r.point.clone()}segmentBlockedByColliders(e,t,n,i,r=0){const o=n-e,a=i-t;for(const l of this.colliders){let c=0,u=1;const d=l.minX-r,h=l.maxX+r,f=l.minZ-r,m=l.maxZ+r;if(Math.abs(o)<1e-6){if(e<d||e>h)continue}else{const _=1/o;let p=(d-e)*_,g=(h-e)*_;if(p>g){const x=p;p=g,g=x}if(c=Math.max(c,p),u=Math.min(u,g),c>u)continue}if(Math.abs(a)<1e-6){if(t<f||t>m)continue}else{const _=1/a;let p=(f-t)*_,g=(m-t)*_;if(p>g){const x=p;p=g,g=x}if(c=Math.max(c,p),u=Math.min(u,g),c>u)continue}if(u>=0&&c<=1)return!0}return!1}closestPointOnTri2D(e,t,n){const i=n.bx-n.ax,r=n.bz-n.az,o=n.cx-n.ax,a=n.cz-n.az,l=e-n.ax,c=t-n.az,u=i*l+r*c,d=o*l+a*c;if(u<=0&&d<=0)return{distSq:l*l+c*c,y:n.ay};const h=e-n.bx,f=t-n.bz,m=i*h+r*f,_=o*h+a*f;if(m>=0&&_<=m)return{distSq:h*h+f*f,y:n.by};const p=u*_-m*d;if(p<=0&&u>=0&&m<=0){const C=u/(u-m),I=n.ax+C*i,W=n.az+C*r;return{distSq:(e-I)*(e-I)+(t-W)*(t-W),y:n.ay+C*(n.by-n.ay)}}const g=e-n.cx,x=t-n.cz,y=i*g+r*x,M=o*g+a*x;if(M>=0&&y<=M)return{distSq:g*g+x*x,y:n.cy};const T=y*d-u*M;if(T<=0&&d>=0&&M<=0){const C=d/(d-M),I=n.ax+C*o,W=n.az+C*a;return{distSq:(e-I)*(e-I)+(t-W)*(t-W),y:n.ay+C*(n.cy-n.ay)}}const S=m*M-y*_;if(S<=0&&_-m>=0&&y-M>=0){const C=(_-m)/(_-m+(y-M)),I=n.bx+C*(n.cx-n.bx),W=n.bz+C*(n.cz-n.bz);return{distSq:(e-I)*(e-I)+(t-W)*(t-W),y:n.by+C*(n.cy-n.by)}}const v=1/(S+T+p),b=T*v,F=p*v;return{distSq:0,y:n.ay+b*(n.by-n.ay)+F*(n.cy-n.ay)}}sampleEdgeTransition(e,t,n,i=1.85,r=1.95){const o=Math.floor(e/this.cellSize),a=Math.floor(t/this.cellSize);let c=i*i,u=n,d=!1;for(let m=-1;m<=1;m++)for(let _=-1;_<=1;_++){const p=this.grid.get(this.key(o+_,a+m));if(p)for(let g=0;g<p.length;g++){const x=p[g],y=this.closestPointOnTri2D(e,t,x);y.distSq<c&&y.y>n+.05&&y.y<=n+r&&(c=y.distSq,u=y.y,d=!0)}}if(!d)return n;const h=1-Math.sqrt(c)/i,f=h*h*(3-2*h);return n+(u-n)*f}sampleGroundAt(e,t,n=0,i=.48){const r=t>180?0:this.baseGroundY,o=this.grid.get(this.key(Math.floor(e/this.cellSize),Math.floor(t/this.cellSize)));if(!o)return{y:t>180?r:this.sampleEdgeTransition(e,t,r),hit:!1};let a=-1e9,l=!1,c=1e9,u=!1;for(let d=0;d<o.length;d++){const h=o[d],f=(h.bz-h.cz)*(h.ax-h.cx)+(h.cx-h.bx)*(h.az-h.cz);if(Math.abs(f)<1e-6)continue;const m=((h.bz-h.cz)*(e-h.cx)+(h.cx-h.bx)*(t-h.cz))/f;if(m<-.002||m>1.002)continue;const _=((h.cz-h.az)*(e-h.cx)+(h.ax-h.cx)*(t-h.cz))/f;if(_<-.002||m+_>1.002)continue;const p=1-m-_,g=m*h.ay+_*h.by+p*h.cy;g<=n+i?g>a&&(a=g,l=!0):g<n+3.2&&g<c&&(c=g,u=!0)}return l?{y:a,hit:!0}:u?{y:c,hit:!0}:{y:t>180?r:this.sampleEdgeTransition(e,t,r),hit:!1}}sampleGroundHeight(e,t,n=0,i=.48){return this.sampleGroundAt(e,t,n,i).y}wallStepBlocked(e,t,n,i,r,o,a){const l=n-e,c=i-t,u=Math.hypot(l,c);if(u<1e-5||a.length===0)return{hit:!1};const d=new P(l/u,0,c/u),h=u+o+.08;for(const f of[1.05,.65]){this.moveRaycaster.set(new P(e,r+f,t),d),this.moveRaycaster.near=.02,this.moveRaycaster.far=h;const m=this.moveRaycaster.intersectObjects(a,!1);for(const _ of m){if(!_.face)return{hit:!0,normal:new P(-d.x,0,-d.z),dist:_.distance};const p=_.face.normal.clone().transformDirection(_.object.matrixWorld);if(Math.abs(p.y)<.72)return p.y=0,p.lengthSq()>1e-5?p.normalize():p.set(-d.x,0,-d.z),{hit:!0,normal:p,dist:_.distance}}}return{hit:!1}}resolveMove(e,t,n,i,r,o=.42,a=[],l=[],c){let u,d;if(this.localBounds){const p=n-this.localBounds.cx,g=i-this.localBounds.cz,x=Math.hypot(p,g);x>this.localBounds.radius?(u=this.localBounds.cx+p/x*this.localBounds.radius,d=this.localBounds.cz+g/x*this.localBounds.radius):(u=n,d=i)}else u=Math.max(-115,Math.min(470,n)),d=Math.max(-125,Math.min(125,i));for(const p of this.colliders){const g=Math.max(p.minX,Math.min(u,p.maxX)),x=Math.max(p.minZ,Math.min(d,p.maxZ)),y=u-g,M=d-x,T=y*y+M*M;if(T<o*o)if(T>1e-6){const S=Math.sqrt(T);u=g+y/S*o,d=x+M/S*o}else{const S=Math.abs(u-p.minX),v=Math.abs(p.maxX-u),b=Math.abs(d-p.minZ),F=Math.abs(p.maxZ-d),C=Math.min(S,v,b,F);C===S?u=p.minX-o:C===v?u=p.maxX+o:C===b?d=p.minZ-o:d=p.maxZ+o}}if(a.length>0&&Math.hypot(u-e,d-t)>1e-4){const p=[],g=new P(e,r+1,t);for(let y=0;y<a.length;y++){const M=a[y],T=M.geometry?.boundingSphere;(!T||T.center.distanceToSquared(g)<=(T.radius+35)*(T.radius+35))&&p.push(M)}const x=this.wallStepBlocked(e,t,u,d,r,o,p);if(x.hit){const y=u-e,M=d-t,T=y*x.normal.x+M*x.normal.z,S=e+(y-T*x.normal.x),v=t+(M-T*x.normal.z);if(Math.hypot(S-e,v-t)>1e-4&&!this.wallStepBlocked(e,t,S,v,r,o,p).hit)u=S,d=v;else return{x:e,y:r,z:t}}}if(l.length>0){const p=o+.52,g=p*p;for(let x=0;x<l.length;x++){const[y,M]=l[x],T=u-y,S=d-M,v=T*T+S*S;if(v<g)if(v>1e-6){const b=Math.sqrt(v);u=y+T/b*p,d=M+S/b*p}else u=e,d=t}}let h=!1;if(c&&!c(u,d)){const p=Math.abs(u-e)>1e-4&&c(u,t),g=Math.abs(d-t)>1e-4&&c(e,d),x=[];if((p||g)&&a.length>0){const y=new P(e,r+1,t);for(let M=0;M<a.length;M++){const T=a[M],S=T.geometry?.boundingSphere;(!S||S.center.distanceToSquared(y)<=(S.radius+35)*(S.radius+35))&&x.push(T)}}if(p&&!this.wallStepBlocked(e,t,u,t,r,o,x).hit)d=t,h=!0;else if(g&&!this.wallStepBlocked(e,t,e,d,r,o,x).hit)u=e,h=!0;else return{x:e,y:r,z:t,blockedByBoundary:!0}}const f=this.sampleGroundAt(e,t,r,.48);let m=this.sampleGroundAt(u,d,r,.48);if(f.hit&&!m.hit&&r-m.y>.65){const p=Math.abs(u-e)>1e-4?this.sampleGroundAt(u,t,r,.48):null,g=Math.abs(d-t)>1e-4?this.sampleGroundAt(e,d,r,.48):null;if(p&&(p.hit||r-p.y<=.65))d=t,m=p,h=!0;else if(g&&(g.hit||r-g.y<=.65))u=e,m=g,h=!0;else return{x:e,y:r,z:t,blockedByBoundary:!0}}const _=m.y;return _-r>.72?{x:e,y:r,z:t,blockedByBoundary:h}:{x:u,y:_,z:d,blockedByBoundary:h}}resolveCamera(e,t,n=[],i=[]){const r=new P().subVectors(t,e),o=r.length();if(o<.1)return t;let a=o;const l=12,c=new P;for(let h=1;h<=l;h++){const f=h/l;c.copy(e).addScaledVector(r,f);for(const m of this.colliders)if(c.x>m.minX-.25&&c.x<m.maxX+.25&&c.z>m.minZ-.25&&c.z<m.maxZ+.25&&c.y<7.5){a=Math.min(a,Math.max(1.15,o*((h-1)/l)-.18));break}if(a<o)break}if(n.length>0){const h=[],f=a+4;for(let m=0;m<n.length;m++){const _=n[m],p=_.geometry?.boundingSphere;(!p||p.center.distanceToSquared(e)<=(p.radius+f)*(p.radius+f))&&h.push(_)}if(h.length>0){const m=r.clone().divideScalar(o);this.camRaycaster.set(e,m),this.camRaycaster.near=.25,this.camRaycaster.far=a;const _=this.camRaycaster.intersectObjects(h,!1);_.length>0&&(a=Math.min(a,Math.max(1.15,_[0].distance-.25)))}}let u=e.clone().addScaledVector(r.normalize(),a);if(i.length>0){const h=Math.hypot(r.x,r.z);if(h>.1){const f=r.x/h,m=r.z/h;for(const[_,p]of i){const g=_-e.x,x=p-e.z,y=g*f+x*m;if(y>.55&&y<a*(h/o)){const M=g*m-x*f;if(Math.abs(M)<.85){const T=Math.max(1.35,(y-.88)*(o/h));a=Math.min(a,T),u=e.clone().addScaledVector(r,a);const S=M>=0?-1:1;u.x+=m*S*.45,u.z+=-f*S*.45}}}}}const d=this.sampleGroundHeight(u.x,u.z,e.y-1.2,.48);return u.y<d+.45&&(u.y=d+.45),u}}const Vv=1430670913,Wv=826626114;function fo(s){if(s.byteLength<16)return!1;const e=new DataView(s);return e.getUint32(0,!0)===Vv&&e.getUint32(4,!0)===Wv}function Xv(s,e,t,n){const i=s.length,r=i/e|0;if(r===0||e<=1){t.set(s,n);return}if(e===4){const o=r,a=r*2,l=r*3;for(let c=0;c<r;c++){const u=n+c*4;t[u]=s[c],t[u+1]=s[o+c],t[u+2]=s[a+c],t[u+3]=s[l+c]}}else if(e===2)for(let o=0;o<r;o++){const a=n+o*2;t[a]=s[o],t[a+1]=s[r+o]}else for(let o=0;o<r;o++){const a=n+o*e;for(let l=0;l<e;l++)t[a+l]=s[l*r+o]}for(let o=r*e;o<i;o++)t[n+o]=s[o]}function Yv(s,e,t,n){const i=s.length,r=e*4,o=i/r|0;if(e<=0||o===0){t.set(s,n);return}const a=o*r,l=o*e,c=l,u=l*2,d=l*3,h=new Uint32Array(e);let f=0;for(let m=0;m<o;m++)for(let _=0;_<e;_++){const p=(s[f]|s[c+f]<<8|s[u+f]<<16|s[d+f]<<24)>>>0,g=h[_]+p>>>0;h[_]=g;const x=n+f*4;t[x]=g&255,t[x+1]=g>>>8&255,t[x+2]=g>>>16&255,t[x+3]=g>>>24&255,f++}for(let m=a;m<i;m++)t[n+m]=s[m]}function qv(s,e,t){const n=s.length,i=n>>>1;let r=0;for(let o=0;o<i;o++){const a=s[o]|s[i+o]<<8,l=r+a&65535;r=l;const c=t+o*2;e[c]=l&255,e[c+1]=l>>>8&255}n&1&&(e[t+n-1]=s[n-1])}function Kv(s,e,t,n){const i=s.length,r=i>>>1;if(e<=0)throw new Error(`Invalid BPE strideU16: ${e}`);const o=new Uint16Array(e);let a=0;for(let l=0;l<r;l++){const c=s[l]|s[r+l]<<8,u=o[a]+c&65535;o[a]=u;const d=n+l*2;t[d]=u&255,t[d+1]=u>>>8&255,a++,a===e&&(a=0)}i&1&&(t[n+i-1]=s[i-1])}function $v(s){if(!fo(s))throw new Error("Invalid ANFUBPE1 magic header");const e=new DataView(s),t=e.getUint32(8,!0),n=e.getUint32(12,!0),i=16+n*12;if(i>s.byteLength||i+t!==s.byteLength)throw new Error(`ANFUBPE1 size mismatch: expected ${i+t}, got ${s.byteLength}`);const r=new Uint8Array(s,i,t),o=new Uint8Array(t);o.set(r);for(let a=0;a<n;a++){const l=16+a*12,c=e.getUint32(l,!0),u=e.getUint32(l+4,!0),d=e.getUint32(l+8,!0),h=d&255,f=d>>>8;if(c+u>t)throw new Error(`ANFUBPE1 op ${a} out of bounds: off=${c} len=${u} origLen=${t}`);const m=r.subarray(c,c+u);if(h===1)Yv(m,f,o,c);else if(h===2)qv(m,o,c);else if(h===3)Xv(m,f,o,c);else if(h===4)Kv(m,f,o,c);else throw new Error(`Unknown ANFUBPE1 mode: ${h}`)}return o.buffer}const Zv=`/* fzstd v0.1.1 | MIT License | Copyright (c) 2020 Arjun Barrett | https://github.com/101arrowz/fzstd */
!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(['fzstd',f]):(typeof self!='undefined'?self:this).fzstd=f()}(function(){var _e={};"use strict";var r=ArrayBuffer,t=Uint8Array,e=Uint16Array,n=Int16Array,a=Uint32Array,s=Int32Array,i=function(r,e,n){if(t.prototype.slice)return t.prototype.slice.call(r,e,n);(null==e||e<0)&&(e=0),(null==n||n>r.length)&&(n=r.length);var a=new t(n-e);return a.set(r.subarray(e,n)),a},o=function(r,e,n,a){if(t.prototype.fill)return t.prototype.fill.call(r,e,n,a);for((null==n||n<0)&&(n=0),(null==a||a>r.length)&&(a=r.length);n<a;++n)r[n]=e;return r},u=function(r,e,n,a){if(t.prototype.copyWithin)return t.prototype.copyWithin.call(r,e,n,a);for((null==n||n<0)&&(n=0),(null==a||a>r.length)&&(a=r.length);n<a;)r[e++]=r[n++]};_e.ZstdErrorCode={InvalidData:0,WindowSizeTooLarge:1,InvalidBlockType:2,FSEAccuracyTooHigh:3,DistanceTooFarBack:4,UnexpectedEOF:5};var h=["invalid zstd data","window size too large (>2046MB)","invalid block type","FSE accuracy too high","match distance too far back","unexpected EOF"],f=function(r,t,e){var n=Error(t||h[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,f),!e)throw n;return n},l=function(r,t,e){for(var n=0,a=0;n<e;++n)a|=r[t++]<<(n<<3);return a},v=function(r,t){return(r[t]|r[t+1]<<8|r[t+2]<<16|r[t+3]<<24)>>>0},c=function(r,e){var n=r[0]|r[1]<<8|r[2]<<16;if(3126568==n&&253==r[3]){var a=r[4],i=a>>5&1,o=a>>2&1,u=3&a,h=a>>6;8&a&&f(0);var c=6-i,b=3==u?4:u,y=l(r,c,b),p=h?1<<h:i,w=l(r,c+=b,p)+(1==h&&256),g=w;if(!i){var d=1<<10+(r[5]>>3);g=d+(d>>3)*(7&r[5])}g>2145386496&&f(1);var m=new t((1==e?w||g:e?0:g)+12);return m[0]=1,m[4]=4,m[8]=8,{b:c+p,y:0,l:0,d:y,w:e&&1!=e?e:m.subarray(12),e:g,o:new s(m.buffer,0,3),u:w,c:o,m:Math.min(131072,g)}}if(25481893==(n>>4|r[3]<<20))return v(r,4)+8;f(0)},b=function(r){for(var t=0;1<<t<=r;++t);return t-1},y=function(a,s,i){var o=4+(s<<3),u=5+(15&a[s]);u>i&&f(3);for(var h=1<<u,l=h,v=-1,c=-1,y=-1,p=h,w=new r(512+(h<<2)),g=new n(w,0,256),d=new e(w,0,256),m=new e(w,512,h),z=512+(h<<1),E=new t(w,z,h),k=new t(w,z+h);v<255&&l>0;){var A=b(l+1),T=o>>3,x=(1<<A+1)-1,F=(a[T]|a[T+1]<<8|a[T+2]<<16)>>(7&o)&x,S=(1<<A)-1,B=x-l-1,I=F&S;if(I<B?(o+=A,F=I):(o+=A+1,F>S&&(F-=B)),g[++v]=--F,-1==F?(l+=F,E[--p]=v):l-=F,!F)do{var U=o>>3;c=(a[U]|a[U+1]<<8)>>(7&o)&3,o+=2,v+=c}while(3==c)}(v>255||l)&&f(0);for(var D=0,M=(h>>1)+(h>>3)+3,W=h-1,O=0;O<=v;++O){var j=g[O];if(j<1)d[O]=-j;else for(y=0;y<j;++y){E[D]=O;do{D=D+M&W}while(D>=p)}}for(D&&f(0),y=0;y<h;++y){var C=d[E[y]]++,H=k[y]=u-b(C);m[y]=(C<<H)-h}return[o+7>>3,{b:u,s:E,n:k,t:m}]},p=function(r,n){var a=0,s=-1,i=new t(292),u=r[n],h=i.subarray(0,256),l=i.subarray(256,268),v=new e(i.buffer,268);if(u<128){var c=y(r,n+1,6),p=c[1],w=c[0]<<3,g=r[n+=u];g||f(0);for(var d=0,m=0,z=p.b,E=z,k=(++n<<3)-8+b(g);!((k-=z)<w);){var A=k>>3;if(h[++s]=p.s[d+=(r[A]|r[A+1]<<8)>>(7&k)&(1<<z)-1],(k-=E)<w)break;h[++s]=p.s[m+=(r[A=k>>3]|r[A+1]<<8)>>(7&k)&(1<<E)-1],z=p.n[d],d=p.t[d],E=p.n[m],m=p.t[m]}++s>255&&f(0)}else{for(s=u-127;a<s;a+=2){var T=r[++n];h[a]=T>>4,h[a+1]=15&T}++n}var x=0;for(a=0;a<s;++a)(I=h[a])>11&&f(0),x+=I&&1<<I-1;var F=b(x)+1,S=1<<F,B=S-x;for(B&B-1&&f(0),h[s++]=b(B)+1,a=0;a<s;++a){var I;++l[h[a]=(I=h[a])&&F+1-I]}var U=new t(S<<1),D=U.subarray(0,S),M=U.subarray(S);for(v[F]=0,a=F;a>0;--a){var W=v[a];o(M,a,W,v[a-1]=W+l[a]*(1<<F-a))}for(v[0]!=S&&f(0),a=0;a<s;++a){var O=h[a];if(O){var j=v[O];o(D,a,j,v[O]=j+(1<<F-O))}}return[n,{n:M,b:F,s:D}]},w=y(new t([81,16,99,140,49,198,24,99,12,33,196,24,99,102,102,134,70,146,4]),0,6)[1],g=y(new t([33,20,196,24,99,140,33,132,16,66,8,33,132,16,66,8,33,68,68,68,68,68,68,68,68,36,9]),0,6)[1],d=y(new t([32,132,16,66,102,70,68,68,68,68,36,73,2]),0,5)[1],m=function(r,t){for(var e=r.length,n=new s(e),a=0;a<e;++a)n[a]=t,t+=1<<r[a];return n},z=new t(new s([0,0,0,0,16843009,50528770,134678020,202050057,269422093]).buffer,0,36),E=m(z,0),k=new t(new s([0,0,0,0,0,0,0,0,16843009,50528770,117769220,185207048,252579084,16]).buffer,0,53),A=m(k,3),T=function(r,t,e){var n=r.length,a=t.length,s=r[n-1],i=(1<<e.b)-1,o=-e.b;s||f(0);for(var u=0,h=e.b,l=(n<<3)-8+b(s)-h,v=-1;l>o&&v<a;){var c=l>>3;t[++v]=e.s[u=(u<<h|(r[c]|r[c+1]<<8|r[c+2]<<16)>>(7&l))&i],l-=h=e.n[u]}l==o&&v+1==a||f(0)},x=function(r,t,e){var n=6,a=t.length+3>>2,s=a<<1,i=a+s;T(r.subarray(n,n+=r[0]|r[1]<<8),t.subarray(0,a),e),T(r.subarray(n,n+=r[2]|r[3]<<8),t.subarray(a,s),e),T(r.subarray(n,n+=r[4]|r[5]<<8),t.subarray(s,i),e),T(r.subarray(n),t.subarray(i),e)},F=function(r,n,a){var s,u=n.b,h=r[u],l=h>>1&3;n.l=1&h;var v=h>>3|r[u+1]<<5|r[u+2]<<13,c=(u+=3)+v;if(1==l){if(u>=r.length)return;return n.b=u+1,a?(o(a,r[u],n.y,n.y+=v),a):o(new t(v),r[u])}if(!(c>r.length)){if(0==l)return n.b=c,a?(a.set(r.subarray(u,c),n.y),n.y+=v,a):i(r,u,c);if(2==l){var m=r[u],F=3&m,S=m>>2&3,B=m>>4,I=0,U=0;F<2?1&S?B|=r[++u]<<4|(2&S&&r[++u]<<12):B=m>>3:(U=S,S<2?(B|=(63&r[++u])<<4,I=r[u]>>6|r[++u]<<2):2==S?(B|=r[++u]<<4|(3&r[++u])<<12,I=r[u]>>2|r[++u]<<6):(B|=r[++u]<<4|(63&r[++u])<<12,I=r[u]>>6|r[++u]<<2|r[++u]<<10)),++u;var D=a?a.subarray(n.y,n.y+n.m):new t(n.m),M=D.length-B;if(0==F)D.set(r.subarray(u,u+=B),M);else if(1==F)o(D,r[u++],M);else{var W=n.h;if(2==F){var O=p(r,u);I+=u-(u=O[0]),n.h=W=O[1]}else W||f(0);(U?x:T)(r.subarray(u,u+=I),D.subarray(M),W)}var j=r[u++];if(j){255==j?j=32512+(r[u++]|r[u++]<<8):j>127&&(j=j-128<<8|r[u++]);var C=r[u++];3&C&&f(0);for(var H=[g,d,w],L=2;L>-1;--L){var Z=C>>2+(L<<1)&3;if(1==Z){var q=new t([0,0,r[u++]]);H[L]={s:q.subarray(2,3),n:q.subarray(0,1),t:new e(q.buffer,0,1),b:0}}else 2==Z?(u=(s=y(r,u,9-(1&L)))[0],H[L]=s[1]):3==Z&&(n.t||f(0),H[L]=n.t[L])}var G=n.t=H,J=G[0],K=G[1],N=G[2],P=r[c-1];P||f(0);var Q=(c<<3)-8+b(P)-N.b,R=Q>>3,V=0,X=(r[R]|r[R+1]<<8)>>(7&Q)&(1<<N.b)-1,Y=(r[R=(Q-=K.b)>>3]|r[R+1]<<8)>>(7&Q)&(1<<K.b)-1,$=(r[R=(Q-=J.b)>>3]|r[R+1]<<8)>>(7&Q)&(1<<J.b)-1;for(++j;--j;){var _=N.s[X],rr=N.n[X],tr=J.s[$],er=J.n[$],nr=K.s[Y],ar=K.n[Y],sr=1<<nr,ir=sr+((r[R=(Q-=nr)>>3]|r[R+1]<<8|r[R+2]<<16|r[R+3]<<24)>>>(7&Q)&sr-1);R=(Q-=k[tr])>>3;var or=A[tr]+((r[R]|r[R+1]<<8|r[R+2]<<16)>>(7&Q)&(1<<k[tr])-1);R=(Q-=z[_])>>3;var ur=E[_]+((r[R]|r[R+1]<<8|r[R+2]<<16)>>(7&Q)&(1<<z[_])-1);if(R=(Q-=rr)>>3,X=N.t[X]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<rr)-1),R=(Q-=er)>>3,$=J.t[$]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<er)-1),R=(Q-=ar)>>3,Y=K.t[Y]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<ar)-1),ir>3)n.o[2]=n.o[1],n.o[1]=n.o[0],n.o[0]=ir-=3;else{var hr=ir-(0!=ur);hr?(ir=3==hr?n.o[0]-1:n.o[hr],hr>1&&(n.o[2]=n.o[1]),n.o[1]=n.o[0],n.o[0]=ir):ir=n.o[0]}for(L=0;L<ur;++L)D[V+L]=D[M+L];M+=ur;var fr=(V+=ur)-ir;if(fr<0){var lr=-fr,vr=n.e+fr;for(lr>or&&(lr=or),L=0;L<lr;++L)D[V+L]=n.w[vr+L];V+=lr,or-=lr,fr=0}for(L=0;L<or;++L)D[V+L]=D[fr+L];V+=or}if(V!=M)for(;M<D.length;)D[V++]=D[M++];else V=D.length;a?n.y+=V:D=i(D,0,V)}else if(a){if(n.y+=B,M)for(L=0;L<B;++L)D[L]=D[M+L]}else M&&(D=i(D,M));return n.b=c,D}f(2)}},S=function(r,e){if(1==r.length)return r[0];for(var n=new t(e),a=0,s=0;a<r.length;++a){var i=r[a];n.set(i,s),s+=i.length}return n};function B(r,t){for(var e=[],n=+!t,a=0,s=0;r.length;){var i=c(r,n||t);if("object"==typeof i){for(n?(t=null,i.w.length==i.u&&(e.push(t=i.w),s+=i.u)):(e.push(t),i.e=0);!i.l;){var o=F(r,i,t);o||f(5),t?i.e=i.y:(e.push(o),s+=o.length,u(i.w,0,o.length),i.w.set(o,i.w.length-o.length))}a=i.b+4*i.c}else a=i;r=r.subarray(a)}return S(e,s)}_e.decompress=B;var I=function(){function r(r){this.ondata=r,this.c=[],this.l=0,this.z=0}return r.prototype.push=function(r,e){if("number"==typeof this.s){var n=Math.min(r.length,this.s);r=r.subarray(n),this.s-=n}var a=r.length+this.l;if(!this.s){if(e){if(!a)return void this.ondata(new t(0),!0);a<5&&f(5)}else if(a<18)return this.c.push(r),void(this.l=a);if(this.l&&(this.c.push(r),r=S(this.c,a),this.c=[],this.l=0),"number"==typeof(this.s=c(r)))return this.push(r,e)}if("number"!=typeof this.s){if(a<(this.z||3))return e&&f(5),this.c.push(r),void(this.l=a);if(this.l&&(this.c.push(r),r=S(this.c,a),this.c=[],this.l=0),!this.z&&a<(this.z=2&r[this.s.b]?4:3+(r[this.s.b]>>3|r[this.s.b+1]<<5|r[this.s.b+2]<<13)))return e&&f(5),this.c.push(r),void(this.l=a);for(this.z=0;;){var s=F(r,this.s);if(!s){e&&f(5);var i=r.subarray(this.s.b);return this.s.b=0,this.c.push(i),void(this.l+=i.length)}if(this.ondata(s,!1),u(this.s.w,0,s.length),this.s.w.set(s,this.s.w.length-s.length),this.s.l){var o=r.subarray(this.s.b);return this.s=4*this.s.c,void this.push(o,e)}}}else e&&f(5)},r}();_e.Decompress=I;return _e})`;var jv=ArrayBuffer,Rt=Uint8Array,no=Uint16Array,Jv=Int16Array,po=Int32Array,jo=function(s,e,t){if(Rt.prototype.slice)return Rt.prototype.slice.call(s,e,t);(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length);var n=new Rt(t-e);return n.set(s.subarray(e,t)),n},Gs=function(s,e,t,n){if(Rt.prototype.fill)return Rt.prototype.fill.call(s,e,t,n);for((t==null||t<0)&&(t=0),(n==null||n>s.length)&&(n=s.length);t<n;++t)s[t]=e;return s},Qv=function(s,e,t,n){if(Rt.prototype.copyWithin)return Rt.prototype.copyWithin.call(s,e,t,n);for((t==null||t<0)&&(t=0),(n==null||n>s.length)&&(n=s.length);t<n;)s[e++]=s[t++]},ex=["invalid zstd data","window size too large (>2046MB)","invalid block type","FSE accuracy too high","match distance too far back","unexpected EOF"],It=function(s,e,t){var n=new Error(e||ex[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,It),!t)throw n;return n},hh=function(s,e,t){for(var n=0,i=0;n<t;++n)i|=s[e++]<<(n<<3);return i},tx=function(s,e){return(s[e]|s[e+1]<<8|s[e+2]<<16|s[e+3]<<24)>>>0},nx=function(s,e){var t=s[0]|s[1]<<8|s[2]<<16;if(t==3126568&&s[3]==253){var n=s[4],i=n>>5&1,r=n>>2&1,o=n&3,a=n>>6;n&8&&It(0);var l=6-i,c=o==3?4:o,u=hh(s,l,c);l+=c;var d=a?1<<a:i,h=hh(s,l,d)+(a==1&&256),f=h;if(!i){var m=1<<10+(s[5]>>3);f=m+(m>>3)*(s[5]&7)}f>2145386496&&It(1);var _=new Rt((e==1?h||f:e?0:f)+12);return _[0]=1,_[4]=4,_[8]=8,{b:l+d,y:0,l:0,d:u,w:e&&e!=1?e:_.subarray(12),e:f,o:new po(_.buffer,0,3),u:h,c:r,m:Math.min(131072,f)}}else if((t>>4|s[3]<<20)==25481893)return tx(s,4)+8;It(0)},bi=function(s){for(var e=0;1<<e<=s;++e);return e-1},sr=function(s,e,t){var n=(e<<3)+4,i=(s[e]&15)+5;i>t&&It(3);for(var r=1<<i,o=r,a=-1,l=-1,c=-1,u=r,d=new jv(512+(r<<2)),h=new Jv(d,0,256),f=new no(d,0,256),m=new no(d,512,r),_=512+(r<<1),p=new Rt(d,_,r),g=new Rt(d,_+r);a<255&&o>0;){var x=bi(o+1),y=n>>3,M=(1<<x+1)-1,T=(s[y]|s[y+1]<<8|s[y+2]<<16)>>(n&7)&M,S=(1<<x)-1,v=M-o-1,b=T&S;if(b<v?(n+=x,T=b):(n+=x+1,T>S&&(T-=v)),h[++a]=--T,T==-1?(o+=T,p[--u]=a):o-=T,!T)do{var F=n>>3;l=(s[F]|s[F+1]<<8)>>(n&7)&3,n+=2,a+=l}while(l==3)}(a>255||o)&&It(0);for(var C=0,I=(r>>1)+(r>>3)+3,W=r-1,$=0;$<=a;++$){var L=h[$];if(L<1){f[$]=-L;continue}for(c=0;c<L;++c){p[C]=$;do C=C+I&W;while(C>=u)}}for(C&&It(0),c=0;c<r;++c){var O=f[p[c]]++,D=g[c]=i-bi(O);m[c]=(O<<D)-r}return[n+7>>3,{b:i,s:p,n:g,t:m}]},ix=function(s,e){var t=0,n=-1,i=new Rt(292),r=s[e],o=i.subarray(0,256),a=i.subarray(256,268),l=new no(i.buffer,268);if(r<128){var c=sr(s,e+1,6),u=c[0],d=c[1];e+=r;var h=u<<3,f=s[e];f||It(0);for(var m=0,_=0,p=d.b,g=p,x=(++e<<3)-8+bi(f);x-=p,!(x<h);){var y=x>>3;if(m+=(s[y]|s[y+1]<<8)>>(x&7)&(1<<p)-1,o[++n]=d.s[m],x-=g,x<h)break;y=x>>3,_+=(s[y]|s[y+1]<<8)>>(x&7)&(1<<g)-1,o[++n]=d.s[_],p=d.n[m],m=d.t[m],g=d.n[_],_=d.t[_]}++n>255&&It(0)}else{for(n=r-127;t<n;t+=2){var M=s[++e];o[t]=M>>4,o[t+1]=M&15}++e}var T=0;for(t=0;t<n;++t){var S=o[t];S>11&&It(0),T+=S&&1<<S-1}var v=bi(T)+1,b=1<<v,F=b-T;for(F&F-1&&It(0),o[n++]=bi(F)+1,t=0;t<n;++t){var S=o[t];++a[o[t]=S&&v+1-S]}var C=new Rt(b<<1),I=C.subarray(0,b),W=C.subarray(b);for(l[v]=0,t=v;t>0;--t){var $=l[t];Gs(W,t,$,l[t-1]=$+a[t]*(1<<v-t))}for(l[0]!=b&&It(0),t=0;t<n;++t){var L=o[t];if(L){var O=l[L];Gs(I,t,O,l[L]=O+(1<<v-L))}}return[e,{n:W,b:v,s:I}]},sx=sr(new Rt([81,16,99,140,49,198,24,99,12,33,196,24,99,102,102,134,70,146,4]),0,6)[1],rx=sr(new Rt([33,20,196,24,99,140,33,132,16,66,8,33,132,16,66,8,33,68,68,68,68,68,68,68,68,36,9]),0,6)[1],ox=sr(new Rt([32,132,16,66,102,70,68,68,68,68,36,73,2]),0,5)[1],Pu=function(s,e){for(var t=s.length,n=new po(t),i=0;i<t;++i)n[i]=e,e+=1<<s[i];return n},Ja=new Rt(new po([0,0,0,0,16843009,50528770,134678020,202050057,269422093]).buffer,0,36),ax=Pu(Ja,0),Qa=new Rt(new po([0,0,0,0,0,0,0,0,16843009,50528770,117769220,185207048,252579084,16]).buffer,0,53),lx=Pu(Qa,3),Ds=function(s,e,t){var n=s.length,i=e.length,r=s[n-1],o=(1<<t.b)-1,a=-t.b;r||It(0);for(var l=0,c=t.b,u=(n<<3)-8+bi(r)-c,d=-1;u>a&&d<i;){var h=u>>3,f=(s[h]|s[h+1]<<8|s[h+2]<<16)>>(u&7);l=(l<<c|f)&o,e[++d]=t.s[l],u-=c=t.n[l]}(u!=a||d+1!=i)&&It(0)},cx=function(s,e,t){var n=6,i=e.length,r=i+3>>2,o=r<<1,a=r+o;Ds(s.subarray(n,n+=s[0]|s[1]<<8),e.subarray(0,r),t),Ds(s.subarray(n,n+=s[2]|s[3]<<8),e.subarray(r,o),t),Ds(s.subarray(n,n+=s[4]|s[5]<<8),e.subarray(o,a),t),Ds(s.subarray(n),e.subarray(a),t)},hx=function(s,e,t){var n,i=e.b,r=s[i],o=r>>1&3;e.l=r&1;var a=r>>3|s[i+1]<<5|s[i+2]<<13,l=(i+=3)+a;if(o==1)return i>=s.length?void 0:(e.b=i+1,t?(Gs(t,s[i],e.y,e.y+=a),t):Gs(new Rt(a),s[i]));if(!(l>s.length)){if(o==0)return e.b=l,t?(t.set(s.subarray(i,l),e.y),e.y+=a,t):jo(s,i,l);if(o==2){var c=s[i],u=c&3,d=c>>2&3,h=c>>4,f=0,m=0;u<2?d&1?h|=s[++i]<<4|(d&2&&s[++i]<<12):h=c>>3:(m=d,d<2?(h|=(s[++i]&63)<<4,f=s[i]>>6|s[++i]<<2):d==2?(h|=s[++i]<<4|(s[++i]&3)<<12,f=s[i]>>2|s[++i]<<6):(h|=s[++i]<<4|(s[++i]&63)<<12,f=s[i]>>6|s[++i]<<2|s[++i]<<10)),++i;var _=t?t.subarray(e.y,e.y+e.m):new Rt(e.m),p=_.length-h;if(u==0)_.set(s.subarray(i,i+=h),p);else if(u==1)Gs(_,s[i++],p);else{var g=e.h;if(u==2){var x=ix(s,i);f+=i-(i=x[0]),e.h=g=x[1]}else g||It(0);(m?cx:Ds)(s.subarray(i,i+=f),_.subarray(p),g)}var y=s[i++];if(y){y==255?y=(s[i++]|s[i++]<<8)+32512:y>127&&(y=y-128<<8|s[i++]);var M=s[i++];M&3&&It(0);for(var T=[rx,ox,sx],S=2;S>-1;--S){var v=M>>(S<<1)+2&3;if(v==1){var b=new Rt([0,0,s[i++]]);T[S]={s:b.subarray(2,3),n:b.subarray(0,1),t:new no(b.buffer,0,1),b:0}}else v==2?(n=sr(s,i,9-(S&1)),i=n[0],T[S]=n[1]):v==3&&(e.t||It(0),T[S]=e.t[S])}var F=e.t=T,C=F[0],I=F[1],W=F[2],$=s[l-1];$||It(0);var L=(l<<3)-8+bi($)-W.b,O=L>>3,D=0,k=(s[O]|s[O+1]<<8)>>(L&7)&(1<<W.b)-1;O=(L-=I.b)>>3;var U=(s[O]|s[O+1]<<8)>>(L&7)&(1<<I.b)-1;O=(L-=C.b)>>3;var H=(s[O]|s[O+1]<<8)>>(L&7)&(1<<C.b)-1;for(++y;--y;){var G=W.s[k],V=W.n[k],K=C.s[H],ee=C.n[H],X=I.s[U],te=I.n[U];O=(L-=X)>>3;var oe=1<<X,le=oe+((s[O]|s[O+1]<<8|s[O+2]<<16|s[O+3]<<24)>>>(L&7)&oe-1);O=(L-=Qa[K])>>3;var ae=lx[K]+((s[O]|s[O+1]<<8|s[O+2]<<16)>>(L&7)&(1<<Qa[K])-1);O=(L-=Ja[G])>>3;var ye=ax[G]+((s[O]|s[O+1]<<8|s[O+2]<<16)>>(L&7)&(1<<Ja[G])-1);if(O=(L-=V)>>3,k=W.t[k]+((s[O]|s[O+1]<<8)>>(L&7)&(1<<V)-1),O=(L-=ee)>>3,H=C.t[H]+((s[O]|s[O+1]<<8)>>(L&7)&(1<<ee)-1),O=(L-=te)>>3,U=I.t[U]+((s[O]|s[O+1]<<8)>>(L&7)&(1<<te)-1),le>3)e.o[2]=e.o[1],e.o[1]=e.o[0],e.o[0]=le-=3;else{var Ue=le-(ye!=0);Ue?(le=Ue==3?e.o[0]-1:e.o[Ue],Ue>1&&(e.o[2]=e.o[1]),e.o[1]=e.o[0],e.o[0]=le):le=e.o[0]}for(var S=0;S<ye;++S)_[D+S]=_[p+S];D+=ye,p+=ye;var ge=D-le;if(ge<0){var Te=-ge,Be=e.e+ge;Te>ae&&(Te=ae);for(var S=0;S<Te;++S)_[D+S]=e.w[Be+S];D+=Te,ae-=Te,ge=0}for(var S=0;S<ae;++S)_[D+S]=_[ge+S];D+=ae}if(D!=p)for(;p<_.length;)_[D++]=_[p++];else D=_.length;t?e.y+=D:_=jo(_,0,D)}else if(t){if(e.y+=h,p)for(var S=0;S<h;++S)_[S]=_[p+S]}else p&&(_=jo(_,p));return e.b=l,_}It(2)}},ux=function(s,e){if(s.length==1)return s[0];for(var t=new Rt(e),n=0,i=0;n<s.length;++n){var r=s[n];t.set(r,i),i+=r.length}return t};function dx(s,e){for(var t=[],n=+!e,i=0,r=0;s.length;){var o=nx(s,n||e);if(typeof o=="object"){for(n?(e=null,o.w.length==o.u&&(t.push(e=o.w),r+=o.u)):(t.push(e),o.e=0);!o.l;){var a=hx(s,o,e);a||It(5),e?o.e=o.y:(t.push(a),r+=a.length,Qv(o.w,0,a.length),o.w.set(a,o.w.length-a.length))}i=o.b+o.c*4}else i=o;s=s.subarray(i)}return ux(t,r)}const fx=`${Zv}
const MAGIC_0 = 0x55464e41;
const MAGIC_1 = 0x31455042;
function isBpe(buf) {
  if (buf.byteLength < 16) return false;
  const dv = new DataView(buf);
  return dv.getUint32(0, true) === MAGIC_0 && dv.getUint32(4, true) === MAGIC_1;
}
function isGzip(buf) {
  if (buf.byteLength < 2) return false;
  const u8 = new Uint8Array(buf, 0, 2);
  return u8[0] === 0x1f && u8[1] === 0x8b;
}
function isZstd(buf) {
  if (buf.byteLength < 4) return false;
  const u8 = new Uint8Array(buf, 0, 4);
  return u8[0] === 0x28 && u8[1] === 0xb5 && u8[2] === 0x2f && u8[3] === 0xfd;
}
function unshuf(src, k, out, outOff) {
  const n = src.length;
  const count = (n / k) | 0;
  if (count === 0 || k <= 1) { out.set(src, outOff); return; }
  if (k === 4) {
    const p1 = count, p2 = count * 2, p3 = count * 3;
    for (let i = 0; i < count; i++) {
      const o = outOff + i * 4;
      out[o] = src[i]; out[o + 1] = src[p1 + i]; out[o + 2] = src[p2 + i]; out[o + 3] = src[p3 + i];
    }
  } else if (k === 2) {
    for (let i = 0; i < count; i++) {
      const o = outOff + i * 2;
      out[o] = src[i]; out[o + 1] = src[count + i];
    }
  } else {
    for (let i = 0; i < count; i++) {
      const o = outOff + i * k;
      for (let j = 0; j < k; j++) out[o + j] = src[j * count + i];
    }
  }
  for (let i = count * k; i < n; i++) out[outOff + i] = src[i];
}
function decDeltaU32Shuf(src, comps, out, outOff) {
  const n = src.length, unit = comps * 4, verts = (n / unit) | 0;
  if (comps <= 0 || verts === 0) { out.set(src, outOff); return; }
  const m = verts * unit, words = verts * comps;
  const p1 = words, p2 = words * 2, p3 = words * 3;
  const prev = new Uint32Array(comps);
  let wi = 0;
  for (let v = 0; v < verts; v++) {
    for (let c = 0; c < comps; c++) {
      const d = (src[wi] | (src[p1 + wi] << 8) | (src[p2 + wi] << 16) | (src[p3 + wi] << 24)) >>> 0;
      const val = (prev[c] + d) >>> 0;
      prev[c] = val;
      const o = outOff + wi * 4;
      out[o] = val & 255; out[o + 1] = (val >>> 8) & 255; out[o + 2] = (val >>> 16) & 255; out[o + 3] = (val >>> 24) & 255;
      wi++;
    }
  }
  for (let i = m; i < n; i++) out[outOff + i] = src[i];
}
function decDeltaU16Shuf(src, out, outOff) {
  const n = src.length, words = n >>> 1;
  let prev = 0;
  for (let i = 0; i < words; i++) {
    const d = src[i] | (src[words + i] << 8);
    const val = (prev + d) & 0xffff;
    prev = val;
    const o = outOff + i * 2;
    out[o] = val & 255; out[o + 1] = (val >>> 8) & 255;
  }
  if (n & 1) out[outOff + n - 1] = src[n - 1];
}
function decDeltaU16StrideShuf(src, strideU16, out, outOff) {
  const n = src.length, words = n >>> 1;
  const prev = new Uint16Array(strideU16);
  let slot = 0;
  for (let i = 0; i < words; i++) {
    const d = src[i] | (src[words + i] << 8);
    const val = (prev[slot] + d) & 0xffff;
    prev[slot] = val;
    const o = outOff + i * 2;
    out[o] = val & 255; out[o + 1] = (val >>> 8) & 255;
    slot++;
    if (slot === strideU16) slot = 0;
  }
  if (n & 1) out[outOff + n - 1] = src[n - 1];
}
function decodeBpe(buf) {
  if (!isBpe(buf)) throw new Error('Invalid ANFUBPE1 magic header');
  const dv = new DataView(buf);
  const origLen = dv.getUint32(8, true);
  const opCount = dv.getUint32(12, true);
  const headerEnd = 16 + opCount * 12;
  if (headerEnd > buf.byteLength || headerEnd + origLen !== buf.byteLength) {
    throw new Error('ANFUBPE1 size mismatch');
  }
  const payload = new Uint8Array(buf, headerEnd, origLen);
  const out = new Uint8Array(origLen);
  out.set(payload);
  for (let i = 0; i < opCount; i++) {
    const recOff = 16 + i * 12;
    const off = dv.getUint32(recOff, true);
    const len = dv.getUint32(recOff + 4, true);
    const mp = dv.getUint32(recOff + 8, true);
    const mode = mp & 0xff;
    const param = mp >>> 8;
    const sl = payload.subarray(off, off + len);
    if (mode === 1) decDeltaU32Shuf(sl, param, out, off);
    else if (mode === 2) decDeltaU16Shuf(sl, out, off);
    else if (mode === 3) unshuf(sl, param, out, off);
    else if (mode === 4) decDeltaU16StrideShuf(sl, param, out, off);
    else throw new Error('Unknown ANFUBPE1 mode: ' + mode);
  }
  return out.buffer;
}
self.onmessage = async (ev) => {
  const { id, buf, codec, gunzip, bpe, rawBytes } = ev.data;
  const t0 = performance.now();
  try {
    let out = buf;
    const effCodec = codec || (gunzip ? 'gzip' : 'none');
    if (effCodec === 'zstd') {
      if (!isZstd(out)) throw new Error('Invalid Zstd magic header');
      if (!self.fzstd || typeof self.fzstd.decompress !== 'function') throw new Error('Missing fzstd in Worker');
      let d = self.fzstd.decompress(new Uint8Array(out));
      if (rawBytes > 0 && d.byteLength !== rawBytes) {
        throw new Error('Zstd length mismatch: ' + d.byteLength + ' !== ' + rawBytes);
      }
      // CRITICAL: fzstd returns a view over a buffer with extra trailing bytes; slice strictly before transfer/BPE!
      if (d.byteOffset !== 0 || d.byteLength !== d.buffer.byteLength) {
        d = d.slice();
      }
      out = d.buffer;
    } else if (effCodec === 'gzip') {
      if (!isGzip(out)) throw new Error('Invalid gzip magic header');
      if (typeof DecompressionStream === 'undefined') throw new Error('No DecompressionStream in Worker');
      const stream = new Blob([out]).stream().pipeThrough(new DecompressionStream('gzip'));
      out = await new Response(stream).arrayBuffer();
    }
    if (bpe) {
      out = decodeBpe(out);
    }
    self.postMessage({ id, ok: true, buf: out, ms: performance.now() - t0 }, [out]);
  } catch (err) {
    self.postMessage({ id, ok: false, err: String(err && err.message || err) });
  }
};
`;let qi=[],uh=null,Ns=!1,px=0,mx=1;const Fs=new Map;function Lu(s){if(s.byteLength<2)return!1;const e=new Uint8Array(s,0,2);return e[0]===31&&e[1]===139}function Iu(s){if(s.byteLength<4)return!1;const e=new Uint8Array(s,0,4);return e[0]===40&&e[1]===181&&e[2]===47&&e[3]===253}function gx(){if(Ns)return null;if(qi.length>0)return qi;if(typeof Worker>"u"||typeof Blob>"u"||typeof URL>"u")return Ns=!0,null;try{uh=URL.createObjectURL(new Blob([fx],{type:"text/javascript"}));const s=Math.min(4,Math.max(2,typeof navigator<"u"&&navigator.hardwareConcurrency?navigator.hardwareConcurrency:2));for(let e=0;e<s;e++){const t=new Worker(uh);t.onmessage=n=>{const i=n.data,r=Fs.get(i.id);r&&(Fs.delete(i.id),i.ok&&i.buf?r.resolve({buf:i.buf,workerMs:i.ms??0,usedWorker:!0}):r.reject(new Error(i.err||"Worker decode failed")))},t.onerror=()=>{Ns=!0;for(const[n,i]of Fs.entries())Fs.delete(n),i.reject(new Error("Worker crashed"));qi.forEach(n=>{try{n.terminate()}catch{}}),qi=[]},qi.push(t)}return qi}catch{return Ns=!0,null}}async function dh(s,e){let t=s;if(e.codec==="zstd"){if(!Iu(t))throw new Error("Invalid Zstd magic header");let n=dx(new Uint8Array(t));if(e.rawBytes&&e.rawBytes>0&&n.byteLength!==e.rawBytes)throw new Error(`Zstd length mismatch: ${n.byteLength} !== ${e.rawBytes}`);(n.byteOffset!==0||n.byteLength!==n.buffer.byteLength)&&(n=n.slice()),t=n.buffer}else if(e.codec==="gzip"){if(!Lu(t))throw new Error("Invalid gzip magic header");if(typeof DecompressionStream>"u")throw new Error('Browser lacks DecompressionStream("gzip") required for static-host pack');const n=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));t=await new Response(n).arrayBuffer()}if(e.bpe){if(!fo(t))throw new Error("Invalid ANFUBPE1 magic header");t=$v(t)}return t}async function fh(s,e){const t=e.codec??(e.gunzip?"gzip":"none");if(t==="none"&&!e.bpe)return{buf:s,workerMs:0,usedWorker:!1};if(t==="zstd"&&!Iu(s))throw new Error("Invalid Zstd magic header");if(t==="gzip"&&!Lu(s))throw new Error("Invalid gzip magic header");if(t==="none"&&e.bpe&&!fo(s))throw new Error("Invalid ANFUBPE1 magic header");const n=gx();if(!n){const a=performance.now();return{buf:await dh(s,{codec:t,bpe:e.bpe,rawBytes:e.rawBytes}),workerMs:performance.now()-a,usedWorker:!1}}const i=s.slice(0),r=n[px++%n.length],o=mx++;try{return await new Promise((a,l)=>{Fs.set(o,{resolve:a,reject:l}),r.postMessage({id:o,buf:s,codec:t,gunzip:t==="gzip",bpe:e.bpe,rawBytes:e.rawBytes??0},[s])})}catch(a){if(Ns){const l=performance.now();return{buf:await dh(i,{codec:t,bpe:e.bpe,rawBytes:e.rawBytes}),workerMs:performance.now()-l,usedWorker:!1}}throw a}}const el="anfu-immutable-v2",Fr=[350,800,1500];class io extends Error{constructor(e,t){super(t),this.url=e,this.name="StaleAssetError"}}const wi={staleDetected:!1,staleUrl:"",onStale:null,reset(){this.staleDetected=!1,this.staleUrl=""}},Ht={receivedBytes:0,expectedBytes:0,totalFiles:0,completedFiles:0,activeFiles:0,retries:0,lastEmitMs:0,active:!1,onUpdate:null,start(s,e){this.receivedBytes=0,this.expectedBytes=s,this.totalFiles=0,this.completedFiles=0,this.activeFiles=0,this.retries=0,this.lastEmitMs=0,this.active=!0,this.onUpdate=e},stop(){this.active=!1,this.onUpdate=null},emit(s=!1){if(!this.active||!this.onUpdate)return;const e=typeof performance<"u"?performance.now():Date.now();!s&&e-this.lastEmitMs<50||(this.lastEmitMs=e,this.onUpdate({receivedBytes:this.receivedBytes,expectedBytes:this.expectedBytes,totalFiles:this.totalFiles,completedFiles:this.completedFiles,activeFiles:this.activeFiles,retries:this.retries}))}},Xe={hits:0,misses:0,downloadEndMs:0,decodeCpuMs:0,bpeFilesDecoded:0,bpeDecodeCpuMs:0,bpeFallbacks:0,zstdFilesDecoded:0,earlyPrefetchHits:0,earlyPrefetchCacheHits:0,workerDecodeCount:0,workerDecodeMs:0,reset(){this.hits=0,this.misses=0,this.downloadEndMs=0,this.decodeCpuMs=0,this.bpeFilesDecoded=0,this.bpeDecodeCpuMs=0,this.bpeFallbacks=0,this.zstdFilesDecoded=0,this.earlyPrefetchHits=0,this.earlyPrefetchCacheHits=0,this.workerDecodeCount=0,this.workerDecodeMs=0}};function _x(){return window.__ANFU_PACK_MAP__??null}function Du(s){return!!(s&&typeof s=="object"&&s.name==="AbortError")}function vx(s){const e=Ol(s),t=Bv[e];return t?ir(`${e.replace(/^\/+/,"")}.bpe?h=${t}`):null}function xx(s){return/[?&]h=[0-9a-f]{12}(?:&|$)/.test(s)||/\/assets\/p\/[0-9a-f]{12}(?:\.\d+\.[0-9a-f]{12})?\.pack(?:\?|$)/.test(s)}function Nu(s){return/\/assets\/p\/[0-9a-f]{12}(?:\.\d+\.[0-9a-f]{12})?\.pack(?:\?|$)/.test(s)}function Fu(s){try{return new URL(s,location.href).href}catch{return s}}function Jo(s){return(s.headers.get("content-type")||"").toLowerCase().includes("text/html")}function Mx(s){if(s.byteLength<2)return!1;const e=new Uint8Array(s,0,2);return e[0]===31&&e[1]===139}function Sx(s){if(s.byteLength<4)return!1;const e=new Uint8Array(s,0,4);return e[0]===40&&e[1]===181&&e[2]===47&&e[3]===253}function yx(s,e){return e==="zstd"?Sx(s):Mx(s)}function bx(s){return s.byteLength<12?!1:new DataView(s).getUint32(0,!0)===1179937895}async function tl(s){if(!(typeof caches>"u"))try{await(await caches.open(el)).delete(Fu(s))}catch{}}async function wx(s,e){try{const t=new URL(e);if(Nu(e))return;const n=await s.keys();for(const i of n){const r=new URL(i.url);r.pathname===t.pathname&&r.href!==t.href&&await s.delete(i)}}catch{}}function so(s,e){return wi.staleDetected=!0,wi.staleUrl=s,wi.onStale?.(s),new io(s,e)}async function nl(s,e){if(!e||!s.body){const a=await s.arrayBuffer();return e&&(Ht.receivedBytes+=a.byteLength,Ht.emit(!0)),a}const t=s.body.getReader(),n=[];let i=0;for(;;){const{done:a,value:l}=await t.read();if(a)break;l&&l.byteLength>0&&(n.push(l),i+=l.byteLength,Ht.receivedBytes+=l.byteLength,Ht.emit(!1))}const r=new Uint8Array(i);let o=0;for(const a of n)r.set(a,o),o+=a.byteLength;return r.buffer}async function il(s,e=3,t="high",n,i=!1){const r=s.startsWith("blob:")||s.startsWith("data:"),o=r?s:Fu(s),a=!r&&typeof caches<"u"&&xx(s);if(!r&&!i){const c=window.__ANFU_EARLY__;if(c&&Object.prototype.hasOwnProperty.call(c,o)){const u=c[o];delete c[o];try{const d=await u;if(d?.res&&d.res.ok&&!Jo(d.res))return Xe.earlyPrefetchHits++,d.fromCache?(Xe.hits++,Xe.earlyPrefetchCacheHits++):Xe.misses++,{res:d.res,fromCache:!!d.fromCache}}catch{}}}if(a&&!i)try{const c=await caches.open(el),u=await c.match(o);if(u&&u.ok&&!Jo(u))return Xe.hits++,{res:u,fromCache:!0};u&&await c.delete(o)}catch{}let l;for(let c=0;c<e;c++){if(n?.aborted)throw new DOMException("Aborted","AbortError");try{const u=r?{signal:n}:{priority:t,signal:n,...i?{cache:"reload"}:{}},d=await fetch(s,u);if(!d.ok){if((d.status===404||d.status===410)&&Nu(s)){if(l=new io(s,`HTTP ${d.status} stale pack ${s}`),c<e-1){await new Promise(h=>setTimeout(h,Fr[Math.min(c,Fr.length-1)]));continue}throw so(s,`资源版本已更新（HTTP ${d.status}），请刷新页面`)}if(d.status>=500&&c<e-1)throw new Error(`HTTP ${d.status} for ${s}`);return{res:d,fromCache:!1}}if(!r&&Jo(d))throw so(s,"资源响应异常（返回了 HTML），请刷新页面获取最新版本");if(a){Xe.misses++;const h=d.clone();caches.open(el).then(f=>f.put(o,h).then(()=>wx(f,o))).catch(()=>{})}return{res:d,fromCache:!1}}catch(u){if(Du(u)||u instanceof io&&wi.staleDetected)throw u;if(l=u,c<e-1){Ht.active&&(Ht.retries++,Ht.emit(!0));const d=Fr[Math.min(c,Fr.length-1)];console.warn(`[ImmutableCache] retry ${c+1}/${e-1} for ${s} in ${d}ms`,u),await new Promise(h=>setTimeout(h,d))}}}throw l instanceof Error?l:new Error(`Failed to fetch ${s}`)}async function ph(s,e,t,n,i,r){const o=ir(s);for(let a=0;a<2;a++){const{res:l,fromCache:c}=await il(o,t,n,r,a===1);if(!l.ok)throw new Error(`HTTP ${l.status} fetching pack ${o}`);const u=await nl(l,i);if(!yx(u,e)){if(c&&a===0){await tl(o);continue}throw so(o,"资源包校验失败（可能版本已更新），请刷新页面")}return u}throw new Error(`Failed fetching valid pack ${o}`)}async function mo(s,e=3,t="high",n){const i=Ht.active&&t==="high";i&&(Ht.totalFiles++,Ht.activeFiles++,Ht.emit(!0));try{const r=Ol(s),o=_x();if(o){const c=o[r];if(c){const u=c.codec==="zstd"?"zstd":"gzip";let d;if(c.chunks&&c.chunks.length>0){const p=await Promise.all(c.chunks.map(async M=>new Uint8Array(await ph(M,u,e,t,i,n)))),g=p.reduce((M,T)=>M+T.length,0),x=new Uint8Array(g);let y=0;for(const M of p)x.set(M,y),y+=M.length;d=x.buffer}else if(c.url)d=await ph(c.url,u,e,t,i,n);else throw new Error(`Invalid pack entry for ${r}`);const h=performance.now();h>Xe.downloadEndMs&&(Xe.downloadEndMs=h);const f=performance.now(),m=await fh(d,{codec:u,bpe:!!c.bpe,rawBytes:c.rawBytes}),_=performance.now()-f;return u==="zstd"&&Xe.zstdFilesDecoded++,c.bpe&&Xe.bpeFilesDecoded++,m.usedWorker?(Xe.workerDecodeCount++,Xe.workerDecodeMs+=m.workerMs):Xe.bpeDecodeCpuMs+=_,Xe.decodeCpuMs+=m.usedWorker?0:_,m.buf}}const a=vx(r);if(a)try{for(let c=0;c<2;c++){const{res:u,fromCache:d}=await il(a,e,t,n,c===1);if(!u.ok){Xe.bpeFallbacks++,console.warn(`[ImmutableCache] BPE HTTP ${u.status} for ${a}, falling back to original ${s}`);break}const h=await nl(u,i);if(!fo(h)){if(d&&c===0){await tl(a);continue}Xe.bpeFallbacks++;break}const f=performance.now();f>Xe.downloadEndMs&&(Xe.downloadEndMs=f);const m=performance.now(),_=await fh(h,{gunzip:!1,bpe:!0}),p=performance.now()-m;return Xe.bpeFilesDecoded++,_.usedWorker?(Xe.workerDecodeCount++,Xe.workerDecodeMs+=_.workerMs):Xe.bpeDecodeCpuMs+=p,Xe.decodeCpuMs+=_.usedWorker?0:p,_.buf}}catch(c){if(Du(c)||c instanceof io)throw c;Xe.bpeFallbacks++,console.warn(`[ImmutableCache] BPE failed for ${a}, falling back to original ${s}`,c)}const l=ir(s);for(let c=0;c<2;c++){const{res:u,fromCache:d}=await il(l,e,t,n,c===1);if(!u.ok)throw new Error(`HTTP ${u.status} fetching ${l}`);const h=await nl(u,i);if(r.endsWith(".glb")&&!bx(h)){if(d&&c===0){await tl(l);continue}throw so(l,"GLB 文件校验失败，请刷新页面")}const f=performance.now();return f>Xe.downloadEndMs&&(Xe.downloadEndMs=f),h}throw new Error(`Failed loading valid buffer ${l}`)}finally{i&&(Ht.completedFiles++,Ht.activeFiles=Math.max(0,Ht.activeFiles-1),Ht.emit(!0))}}async function ls(s,e=3,t="high",n){const i=await mo(s,e,t,n),r=performance.now(),o=new TextDecoder().decode(i),a=JSON.parse(o);return Xe.decodeCpuMs+=performance.now()-r,a}async function Ri(s,e,t=3,n="high",i){const r=await mo(e,t,n,i),o=performance.now(),a=await s.parseAsync(r,"");return Xe.decodeCpuMs+=performance.now()-o,a}const Tx={shen:{loopStart:4,loopLen:26,twoCycleM:2.6208,restUpper:10,footL:22,footR:28,headYawBiasDeg:4},lin:{loopStart:0,loopLen:24,twoCycleM:2.4192,restUpper:0,footL:17,footR:23},zhi:{loopStart:5,loopLen:25,twoCycleM:2.2767,restUpper:32,footL:31,footR:0},gu:{loopStart:5,loopLen:24,twoCycleM:2.2126,restUpper:3,footL:32,footR:26},xu:{loopStart:5,loopLen:24,twoCycleM:2.6352,restUpper:33,footL:32,footR:2},lu:{loopStart:2,loopLen:30,twoCycleM:2.3248,restUpper:1,footL:7,footR:14},yuan:{loopStart:7,loopLen:21,twoCycleM:1.7071,restUpper:31,footL:25,footR:20,eyeH:1.14},hu:{loopStart:4,loopLen:27,twoCycleM:2.4208,restUpper:32,footL:18,footR:11,headYawBiasDeg:2}},Ex=new as;let Qo=null;function Uu(){if(Qo)return Qo;const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,30);t.addColorStop(0,"rgba(54, 68, 86, 0.30)"),t.addColorStop(.45,"rgba(62, 76, 94, 0.16)"),t.addColorStop(1,"rgba(62, 76, 94, 0.0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new Rl(s);return n.colorSpace=yt,n.name="SHARED_CONTACT_SHADOW",Qo=n,n}function Ki(s){const e=(s&32768)>>15,t=(s&31744)>>10,n=s&1023;return t===0?(e?-1:1)*Math.pow(2,-14)*(n/1024):t===31?n?NaN:(e?-1:1)*(1/0):(e?-1:1)*Math.pow(2,t-15)*(1+n/1024)}function mh(s){if(!s.length)return 0;s.sort((t,n)=>t-n);const e=s.length>>1;return s.length&1?s[e]:(s[e-1]+s[e])*.5}function Ax(s,e,t,n){const i=new Float32Array(n),r=new Float32Array(n);let o=0,a=0;for(let m=0;m<n;m++){const _=t+m,p=t+(m+1)%n,g=_*e*4,x=p*e*4,y=[],M=[];for(let v=0;v<e;v++){const b=Ki(s[g+v*4+1]),F=Ki(s[x+v*4+1]);if(b<.004&&F<.004){const C=Ki(s[g+v*4])-Ki(s[x+v*4]),I=Ki(s[g+v*4+2])-Ki(s[x+v*4+2]);Math.abs(C)<.12&&Math.abs(I)<.25&&(y.push(C),M.push(I))}}const T=y.length>=3?mh(y):0,S=M.length>=3?mh(M):0;i[m]=T,r[m]=S,o+=T,a+=S}const l=o/Math.max(1,n),c=a/Math.max(1,n),u=new Float32Array(n),d=new Float32Array(n);let h=0,f=0;for(let m=0;m<n;m++)u[m]=Ge.clamp(h,-.06,.06),d[m]=Ge.clamp(f,-.06,.06),h+=i[m]-l,f+=r[m]-c;return{driftX:u,driftZ:d}}function gh(s,e,t,n,i){s.onBeforeCompile=r=>{r.uniforms.uVatTex={value:e},r.uniforms.uVatFrame=t.uVatFrame,r.uniforms.uVatBlend=t.uVatBlend,r.uniforms.uRestUpper=t.uRestUpper,r.uniforms.uFootL=t.uFootL,r.uniforms.uFootR=t.uFootR,r.uniforms.uActorHeight=t.uActorHeight,r.uniforms.uLoopStart=t.uLoopStart,r.uniforms.uLoopLen=t.uLoopLen,r.uniforms.uIdleTime=t.uIdleTime,r.uniforms.uTalkWeight=t.uTalkWeight,r.uniforms.uGestureWeight=t.uGestureWeight,r.uniforms.uNodWeight=t.uNodWeight,r.uniforms.uTaskWeight=t.uTaskWeight,r.uniforms.uHeadYaw=t.uHeadYaw,r.uniforms.uHeadPitch=t.uHeadPitch,r.uniforms.uVatFrames={value:n.frames},r.uniforms.uVatVerts={value:n.verts},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
        uniform sampler2D uVatTex;
        uniform float uVatFrame;
        uniform float uVatBlend;
        uniform float uRestUpper;
        uniform float uFootL;
        uniform float uFootR;
        uniform float uActorHeight;
        uniform float uLoopStart;
        uniform float uLoopLen;
        uniform float uIdleTime;
        uniform float uTalkWeight;
        uniform float uGestureWeight;
        uniform float uNodWeight;
        uniform float uTaskWeight;
        uniform float uHeadYaw;
        uniform float uHeadPitch;
        uniform float uVatFrames;
        uniform float uVatVerts;
        vec3 rotY(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(c*v.x + s*v.z, v.y, -s*v.x + c*v.z); }
        vec3 rotX(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(v.x, c*v.y - s*v.z, s*v.y + c*v.z); }`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          int vi = clamp(int(floor(uv.x * uVatVerts)), 0, int(uVatVerts) - 1);
          int fUpper = clamp(int(floor(uRestUpper + 0.5)), 0, int(uVatFrames) - 1);
          int fFL = clamp(int(floor(uFootL + 0.5)), 0, int(uVatFrames) - 1);
          int fFR = clamp(int(floor(uFootR + 0.5)), 0, int(uVatFrames) - 1);
          int loopL = max(1, int(floor(uLoopLen + 0.5)));
          int loopS = int(floor(uLoopStart + 0.5));
          float localF = mod(uVatFrame, float(loopL));
          if (localF < 0.0) localF += float(loopL);
          int i0 = int(floor(localF));
          int i1 = (i0 + 1) % loopL;
          int f0 = clamp(loopS + i0, 0, int(uVatFrames) - 1);
          int f1 = clamp(loopS + i1, 0, int(uVatFrames) - 1);
          float frac = fract(localF);

          // Dual flat-foot planted idle blended smoothly into hips (shoes + socks stay firmly grounded!)
          float H = max(0.95, uActorHeight);
          vec3 pUpper = texelFetch(uVatTex, ivec2(vi, fUpper), 0).xyz;
          vec3 pFL = texelFetch(uVatTex, ivec2(vi, fFL), 0).xyz;
          vec3 pFR = texelFetch(uVatTex, ivec2(vi, fFR), 0).xyz;
          float sideR = smoothstep(-0.025, 0.025, pUpper.x);
          vec3 pFeet = mix(pFL, pFR, sideR);
          float legBlend = 1.0 - smoothstep(H * 0.42, H * 0.53, pUpper.y);
          vec3 pIdle = mix(pUpper, pFeet, legBlend);

          vec3 p0 = texelFetch(uVatTex, ivec2(vi, f0), 0).xyz;
          vec3 p1 = texelFetch(uVatTex, ivec2(vi, f1), 0).xyz;
          vec3 pWalk = mix(p0, p1, frac);

          // Height-proportional anatomical masks (works cleanly for both adults & child Yuan!)
          float waistMask = smoothstep(H * 0.44, H * 0.60, pIdle.y);
          float upperMask = smoothstep(H * 0.52, H * 0.86, pIdle.y);
          float armBand = smoothstep(H * 0.44, H * 0.62, pIdle.y) * (1.0 - smoothstep(H * 0.72, H * 0.80, pIdle.y));
          float armZoneL = armBand * smoothstep(H * 0.08, H * 0.16, -pIdle.x);
          float armZoneR = armBand * smoothstep(H * 0.08, H * 0.16, pIdle.x);
          float headMask = smoothstep(H * 0.76, H * 0.88, pIdle.y);

          vec3 idleAlive = pIdle;
          // Calm natural breathing (zero foot lift, zero hip wobble)
          idleAlive.y += sin(uIdleTime * 1.45) * 0.005 * upperMask;

          // Subtle station task posture (e.g. leaning slightly toward shelf/pots/proofs)
          if (uTaskWeight > 0.001) {
            float taskSway = sin(uIdleTime * 0.62) * 0.018 * uTaskWeight;
            idleAlive.z += (0.016 + taskSway * 0.5) * waistMask;
            idleAlive.y += abs(taskSway) * 0.010 * armZoneR;
          }

          // Episodic speaker-only gesture envelope (ZERO constant sine flailing, never touches face/hem!)
          if (uGestureWeight > 0.001) {
            float asym = 0.55 + 0.45 * sin(uIdleTime * 0.9);
            idleAlive = rotY(idleAlive, 0.042 * uGestureWeight * asym * waistMask);
            idleAlive.y += (armZoneR * 0.028 + armZoneL * 0.015) * uGestureWeight;
            idleAlive.z += (armZoneR * 0.026 + armZoneL * 0.014) * uGestureWeight;
          }

          vec3 blended = mix(idleAlive, pWalk, uVatBlend);

          // Varied eyeline + discrete restrained chin-down nod around actor-proportional neck pivot
          float nodDip = 0.11 * uNodWeight * (1.0 - uVatBlend);
          float totPitch = uHeadPitch + nodDip;
          float totYaw = uHeadYaw;
          if (headMask > 0.001 && (abs(totYaw) > 0.001 || abs(totPitch) > 0.001)) {
            vec3 neckPivot = vec3(0.0, H * 0.79, 0.0);
            vec3 rel = blended - neckPivot;
            rel = rotX(rel, totPitch * headMask);
            rel = rotY(rel, totYaw * headMask);
            blended = neckPivot + rel;
          }

          transformed = blended;
        }`)},s.customProgramCacheKey=()=>i}function Ou(s){return Promise.all([ls(ct(`/assets/chars/npc_${s}_vat.json`),3),mo(ct(`/assets/chars/npc_${s}_vat.bin`),3),Ri(Ex,ct(`/assets/chars/npc_${s}.glb`),3)])}async function Rx(s,e,t){const[n,i,r]=await(t??Ou(s)),o=new Uint16Array(i),a=Tx[s]??{loopStart:0,loopLen:Math.min(24,n.frames),twoCycleM:2.2,restUpper:0,footL:0,footR:0},l=a.eyeH??n.height_m*.9,c=Ge.degToRad(a.headYawBiasDeg??0),{driftX:u,driftZ:d}=Ax(o,n.verts,a.loopStart,a.loopLen),h=new tr(o,n.verts,n.frames,jt,xn);h.minFilter=St,h.magFilter=St,h.generateMipmaps=!1,h.wrapS=cn,h.wrapT=Ti,h.flipY=!1,h.needsUpdate=!0;const f={uVatFrame:{value:0},uVatBlend:{value:0},uRestUpper:{value:a.restUpper},uFootL:{value:a.footL},uFootR:{value:a.footR},uActorHeight:{value:n.height_m},uLoopStart:{value:a.loopStart},uLoopLen:{value:a.loopLen},uIdleTime:{value:Math.random()*20},uTalkWeight:{value:0},uGestureWeight:{value:0},uNodWeight:{value:0},uTaskWeight:{value:0},uHeadYaw:{value:0},uHeadPitch:{value:0}},m=new Jt;m.name=`VAT_${s}`;const _=r.scene,p=[],g=new Map,x=new ru({side:Gt});gh(x,h,f,n,`anfu-vat-normal-v5-${s}`),_.traverse(S=>{if(!(S instanceof dt))return;S.castShadow=!0,S.receiveShadow=!0,S.frustumCulled=!1,S.layers.enable(2),S.userData.normalMat=x,p.push(S);const b=(Array.isArray(S.material)?S.material:[S.material]).map(F=>{if(g.has(F))return g.get(F);const C=F,I=new yi({color:C.color?C.color.clone():new xe(13156532),gradientMap:e,side:Gt});return gh(I,h,f,n,`anfu-vat-toon-v5-${s}`),g.set(F,I),I});S.material=Array.isArray(S.material)?b:b[0]});const y=new dt(new kn(.76,.76),new nn({map:Uu(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));y.rotation.x=-Math.PI/2,y.position.y=.014,y.renderOrder=1,y.userData.noContour=!0,m.add(_,y);let M=0;const T=()=>{const S=Math.floor(M)%a.loopLen,v=(S+1)%a.loopLen,b=M-Math.floor(M),F=Ge.lerp(u[S],u[v],b)*f.uVatBlend.value,C=Ge.lerp(d[S],d[v],b)*f.uVatBlend.value;_.position.x=-F,_.position.z=-C};return{id:s,meta:n,restFrame:a.restUpper,loopStart:a.loopStart,loopLen:a.loopLen,twoCycleM:a.twoCycleM,strideM:+(a.twoCycleM*.5).toFixed(4),eyeHeightM:+l.toFixed(3),headYawBiasRad:c,root:m,meshes:p,uniforms:f,setSpeedBlend(S){f.uVatBlend.value=Math.max(0,Math.min(1,S)),T()},setTalkWeight(S){f.uTalkWeight.value=Math.max(0,Math.min(1,S))},setBehaviorWeights(S,v,b){f.uGestureWeight.value=Math.max(0,Math.min(1,S)),f.uNodWeight.value=Math.max(0,Math.min(1,v)),f.uTaskWeight.value=Math.max(0,Math.min(1,b))},setEyeline(S,v){f.uHeadYaw.value=S,f.uHeadPitch.value=v},advanceByDistance(S,v){f.uIdleTime.value+=S,v>1e-4&&(M=(M+v*a.loopLen/a.twoCycleM)%a.loopLen,f.uVatFrame.value=M),T()},advance(S,v=1){f.uIdleTime.value+=S;const b=Math.max(1,n.fps);M=(M+S*b*.45*v)%a.loopLen,f.uVatFrame.value=M,T()},getFrame(){return a.loopStart+M},getLocalFrame(){return M}}}const _h=.095,ea=[82,109],Cx=1.169,Px=1.45,ta=[115,133],Lx=1.525,Ix=2.75;class ro{constructor(e,t){this.scene=e,this.nav=t,this.root.name="PlayerKuro",this.root.add(this.modelWrap),this.scene.add(this.root),this.ripple=new dt(new Pl(.16,.25,32),new nn({color:1919558,transparent:!0,opacity:0,side:Gt,depthWrite:!1})),this.ripple.rotation.x=-Math.PI/2,this.ripple.visible=!1,this.scene.add(this.ripple);const n=new dt(new kn(.76,.76),new nn({map:Uu(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));n.rotation.x=-Math.PI/2,n.position.y=.014,n.renderOrder=1,n.userData.noContour=!0,this.root.add(n)}root=new Jt;modelWrap=new Jt;ripple;pos=new P(29.6,0,-43.6);vel=new P;yaw=.25;speed=0;running=!1;waving=!1;keys=new Set;tapTarget=null;rippleAge=0;mixer=null;actions={};activeActionName="";bones=[];boneByName=new Map;morphMeshes=[];waveTimer=0;idleTime=0;blinkTimer=3.2;walkStrideM=Cx;jogStrideM=Lx;naturalWalkSpeed=Px;naturalJogSpeed=Ix;walkClipDur=1.125;jogClipDur=.75;locoState="idle";turnState="none";pivotTimer=0;locoBlend=0;jogBlend=0;talkBlend=0;talkNodCooldown=3.8;talkNodTimer=0;stridePhase=0;strideCycles=0;actualDistPerSec=0;prevYaw=.25;yawRate=0;headYaw=0;headPitch=0;glanceYawTarget=0;glanceTimer=2.4;moveBasisYaw=Math.PI+.25;prevKeySig="";targetGroundY=0;footLY=0;footRY=0;groundY=0;boundaryBlocked=!1;boundaryAttemptPos=null;stanceFoot="both";prevFootL=new P;prevFootR=new P;prevFootValid=!1;stanceDriftMps=0;lastStepHalf=-1;onFootstep;_qTmp=new qt;_euler=new ei;_vL=new P;_vR=new P;static preloadAssets(){const e=new as;return Promise.all([Ri(e,ct("/assets/chars/kuro_r718.glb")),ls(ct("/assets/chars/kuro_meta.json")).catch(()=>null)])}async load(e,t){const[n,i]=await(t??ro.preloadAssets()),r=n.scene;if(e.apply(r,{role:"character",castShadow:!0,receiveShadow:!0}),r.updateMatrixWorld(!0),i&&typeof i.sole_min_y=="number")r.position.y=-i.sole_min_y;else{const o=new sn().setFromObject(r);isFinite(o.min.y)&&(r.position.y-=o.min.y)}if(this.bones=[],this.boneByName.clear(),this.morphMeshes=[],r.traverse(o=>{o instanceof bl&&(this.bones.push(o),this.boneByName.set(o.name,o)),o instanceof dt&&o.morphTargetDictionary&&o.morphTargetInfluences&&this.morphMeshes.push(o)}),this.modelWrap.clear(),this.modelWrap.add(r),n.animations&&n.animations.length>0){this.mixer=new rp(r);const o=n.animations.flatMap(m=>m.tracks.map(_=>_.clone())),a=Math.max(...n.animations.map(m=>m.duration)),l=new eo("kuro_master",a,o),c=Es.subclip(l,"idle",0,3,24),u=Es.subclip(l,"wave",8,44,24),d=Es.subclip(l,"lookback",48,78,24),h=Es.subclip(l,"walk",ea[0],ea[1],24),f=Es.subclip(l,"jog",ta[0],ta[1],24);this.walkClipDur=Math.max(.25,h.duration),this.jogClipDur=Math.max(.25,f.duration),this.actions.idle=this.mixer.clipAction(c),this.actions.wave=this.mixer.clipAction(u),this.actions.wave.setLoop(kh,1),this.actions.wave.clampWhenFinished=!0,this.actions.lookback=this.mixer.clipAction(d),this.actions.walk=this.mixer.clipAction(h),this.actions.jog=this.mixer.clipAction(f),this.actions.idle.play(),this.actions.walk.play(),this.actions.jog.play(),this.actions.walk.timeScale=0,this.actions.jog.timeScale=0,this.actions.walk.setEffectiveWeight(0),this.actions.jog.setEffectiveWeight(0),this.activeActionName="idle"}console.info(`[PlayerKuro] loaded R7.18 authored walk=[${ea}] (${this.walkStrideM}m) jog=[${ta}] (${this.jogStrideM}m), bones=${this.bones.length}`)}getMorphInfluences(){const e={};for(const t of this.morphMeshes){const n=t.morphTargetDictionary,i=t.morphTargetInfluences;if(!n||!i)continue;const r=t.name||"mesh",o="R717 | elbow fold L"in n||"Stride clearance"in n||"R717 | sleeve return L"in n,a=r==="Lid"||r==="Mouth";if(!o&&!a)continue;const l={};for(const[c,u]of Object.entries(n))a&&c!=="Blink"&&c!=="Smile"||(l[c]=+(i[u]??0).toFixed(4));e[r]=l}return e}getAnimTelemetry(){const e=Math.min(this.footLY,this.footRY);return{state:this.locoState,turnState:this.turnState,speed:+this.speed.toFixed(3),actualDistPerSec:+this.actualDistPerSec.toFixed(3),strideCycles:+this.strideCycles.toFixed(4),stridePhase:+this.stridePhase.toFixed(3),locoBlend:+this.locoBlend.toFixed(3),jogBlend:+this.jogBlend.toFixed(3),talkBlend:+this.talkBlend.toFixed(3),yawRate:+this.yawRate.toFixed(3),headYaw:+this.headYaw.toFixed(3),headPitch:+this.headPitch.toFixed(3),moveBasisYaw:+this.moveBasisYaw.toFixed(3),groundY:+this.groundY.toFixed(4),footLY:+this.footLY.toFixed(4),footRY:+this.footRY.toFixed(4),minFootY:+e.toFixed(4),footGroundGap_m:+(e-this.groundY).toFixed(4),stanceFoot:this.stanceFoot,stanceDriftMps:+this.stanceDriftMps.toFixed(3),footLPos:[+this._vL.x.toFixed(4),+this.footLY.toFixed(4),+this._vL.z.toFixed(4)],footRPos:[+this._vR.x.toFixed(4),+this.footRY.toFixed(4),+this._vR.z.toFixed(4)]}}playAction(e,t=.2){!this.actions[e]||this.activeActionName===e||(e==="wave"?(this.actions.wave.reset().setEffectiveWeight(1).play(),this.actions.idle?.fadeOut(t),this.actions.walk?.fadeOut(t),this.actions.jog?.fadeOut(t)):this.activeActionName==="wave"&&(this.actions.wave?.fadeOut(t),this.actions.idle?.reset().setEffectiveWeight(1-this.locoBlend).play(),this.actions.walk?.setEffectiveWeight(this.locoBlend*(1-this.jogBlend)).play(),this.actions.jog?.setEffectiveWeight(this.locoBlend*this.jogBlend).play()),this.activeActionName=e)}triggerWave(){this.waving=!0,this.waveTimer=1.45,this.playAction("wave",.14)}teleport(e,t,n=0){const i=this.nav.sampleGroundHeight(e,t,0,3.5);this.pos.set(e,i,t),this.groundY=i,this.targetGroundY=i,this.yaw=n,this.prevYaw=n,this.yawRate=0,this.vel.set(0,0,0),this.tapTarget=null,this.speed=0,this.actualDistPerSec=0,this.locoBlend=0,this.jogBlend=0,this.pivotTimer=0,this.turnState="none",this.strideCycles=0,this.stridePhase=0,this.locoState="idle",this.moveBasisYaw=n+Math.PI,this.prevFootValid=!1,this.stanceDriftMps=0,this.root.position.copy(this.pos),this.root.rotation.set(0,this.yaw,0),this.modelWrap.position.set(0,0,0),this.modelWrap.rotation.set(0,0,0),this.modelWrap.scale.set(1,1,1)}setTapTarget(e){this.tapTarget=e.clone(),this.ripple.position.set(e.x,e.y+.04,e.z),this.ripple.visible=!0,this.rippleAge=0}resolveActorSpacing(e,t=1.05,n=[],i){for(const r of e){const o=this.pos.x-r.pos.x,a=this.pos.z-r.pos.z,l=Math.hypot(o,a);if(l>1e-4&&l<t){const c=t-l,u=this.pos.x+o/l*c,d=this.pos.z+a/l*c,h=this.nav.resolveMove(this.pos.x,this.pos.z,u,d,this.pos.y,.42,n,[],i);this.pos.set(h.x,h.y,h.z),this.groundY=h.y,this.targetGroundY=h.y,this.root.position.copy(this.pos)}}}addBoneEuler(e,t,n,i){const r=this.boneByName.get(e);r&&(this._euler.set(t,n,i,"YXZ"),this._qTmp.setFromEuler(this._euler),r.quaternion.multiply(this._qTmp))}sampleFootContact(e){this.root.updateMatrixWorld(!0);const t=this.boneByName.get("FootL"),n=this.boneByName.get("FootR");if(!t||!n)return;t.getWorldPosition(this._vL),n.getWorldPosition(this._vR),this.footLY=this._vL.y-_h,this.footRY=this._vR.y-_h;const i=this.footLY-this.groundY<.022,r=this.footRY-this.groundY<.022;if(this.stanceFoot=i&&r?"both":i?"L":r?"R":"both",this.prevFootValid){let o=0;if(i&&!r)o=Math.hypot(this._vL.x-this.prevFootL.x,this._vL.z-this.prevFootL.z)/e;else if(r&&!i)o=Math.hypot(this._vR.x-this.prevFootR.x,this._vR.z-this.prevFootR.z)/e;else if(i&&r){const a=Math.hypot(this._vL.x-this.prevFootL.x,this._vL.z-this.prevFootL.z)/e,l=Math.hypot(this._vR.x-this.prevFootR.x,this._vR.z-this.prevFootR.z)/e;o=Math.min(a,l)}this.stanceDriftMps=o}this.prevFootL.copy(this._vL),this.prevFootR.copy(this._vR),this.prevFootValid=!0}update(e,t,n=!1,i=null,r=[],o=!1,a=[],l){this.idleTime+=e;const c=Math.max(e,.001),u=!n&&(this.keys.has("KeyW")||this.keys.has("ArrowUp"))?1:0,d=!n&&(this.keys.has("KeyS")||this.keys.has("ArrowDown"))?1:0,h=!n&&(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))?1:0,f=!n&&(this.keys.has("KeyD")||this.keys.has("ArrowRight"))?1:0,m=`${u}${d}${h}${f}`;(m==="0000"||o||m!==this.prevKeySig)&&(this.moveBasisYaw=t),this.prevKeySig=m;let _=0,p=0;if(n)this.running=!1;else if(u||d||h||f){this.tapTarget=null;const K=u-d,ee=f-h,X=Math.sin(this.moveBasisYaw),te=Math.cos(this.moveBasisYaw);_=-X*K+te*ee,p=-te*K-X*ee;const oe=Math.hypot(_,p);oe>1e-4&&(_/=oe,p/=oe),this.running=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}else if(this.tapTarget){const K=this.tapTarget.x-this.pos.x,ee=this.tapTarget.z-this.pos.z,X=Math.hypot(K,ee);X<.45?(this.tapTarget=null,this.running=!1):(_=K/X,p=ee/X,this.running=X>7.5)}else this.running=!1;const g=Math.abs(_)>1e-4||Math.abs(p)>1e-4;let x=0;if(g){const K=Math.atan2(_,p);x=Math.atan2(Math.sin(K-this.yaw),Math.cos(K-this.yaw)),this.actualDistPerSec>.45&&Math.abs(x)>2.05&&this.pivotTimer<=0&&(this.pivotTimer=.26)}this.pivotTimer>0?(this.pivotTimer=Math.max(0,this.pivotTimer-e),this.turnState="reverse_pivot"):g&&Math.abs(x)>.9?this.turnState="sharp":g&&Math.abs(x)>.22?this.turnState="gentle":this.turnState="none";const y=g?this.pivotTimer>0?Math.min(this.speed,.35):this.running?this.naturalJogSpeed:this.naturalWalkSpeed:0,M=y>this.speed?6.8:this.pivotTimer>0?12.5:9.2;this.speed<y?this.speed=Math.min(y,this.speed+M*e):this.speed=Math.max(y,this.speed-M*e);let T=0;if(this.boundaryBlocked=!1,g&&(this.speed>.04||this.pivotTimer>0)){const K=this.pivotTimer>0?12.5:9.8;this.yaw+=x*Math.min(1,e*K);const ee=this.speed*e,X=this.pos.x+_*ee,te=this.pos.z+p*ee,oe=this.nav.resolveMove(this.pos.x,this.pos.z,X,te,this.targetGroundY,.42,r,a,l);oe.blockedByBoundary?(this.boundaryBlocked=!0,this.boundaryAttemptPos=[X,te],this.tapTarget=null,this.speed=Math.min(this.speed,.1)):this.boundaryAttemptPos=null,T=Math.hypot(oe.x-this.pos.x,oe.z-this.pos.z),this.vel.set((oe.x-this.pos.x)/c,0,(oe.z-this.pos.z)/c),this.pos.x=oe.x,this.pos.z=oe.z,this.targetGroundY=oe.y,this.tapTarget&&T<ee*.15&&this.pivotTimer<=0&&(this.tapTarget=null)}else if(i){const K=Math.atan2(i.x-this.pos.x,i.z-this.pos.z),ee=Math.atan2(Math.sin(K-this.yaw),Math.cos(K-this.yaw));this.yaw+=ee*Math.min(1,e*6.5),this.vel.multiplyScalar(.75),this.targetGroundY=this.nav.sampleGroundHeight(this.pos.x,this.pos.z,this.targetGroundY,.48)}else this.vel.multiplyScalar(.75),this.targetGroundY=this.nav.sampleGroundHeight(this.pos.x,this.pos.z,this.targetGroundY,.48);const S=this.targetGroundY-this.pos.y,v=5*e;Math.abs(S)<=Math.max(.015,v)?this.pos.y=this.targetGroundY:this.pos.y+=Math.sign(S)*v,this.groundY=this.targetGroundY;const b=T/c;this.actualDistPerSec+=(b-this.actualDistPerSec)*Math.min(1,e*12);const F=Math.atan2(Math.sin(this.yaw-this.prevYaw),Math.cos(this.yaw-this.prevYaw));this.yawRate+=(F/c-this.yawRate)*Math.min(1,e*10),this.prevYaw=this.yaw;const C=this.actualDistPerSec>.1,I=this.running&&this.actualDistPerSec>this.naturalWalkSpeed*1.12?1:0;this.jogBlend+=(I-this.jogBlend)*Math.min(1,e*5.2);const W=Ge.clamp(this.actualDistPerSec/(this.naturalWalkSpeed*.55),0,1);this.locoBlend+=(W-this.locoBlend)*Math.min(1,e*9.5),this.talkBlend+=((i?1:0)-this.talkBlend)*Math.min(1,e*5),this.waving?(this.locoState="wave",this.waveTimer-=e,(this.waveTimer<=0||this.actualDistPerSec>.35)&&(this.waving=!1,this.playAction(C?"walk":"idle",.2))):i?(this.locoState="converse",this.activeActionName="converse"):this.pivotTimer>0?(this.locoState="reverse_pivot",this.activeActionName="pivot"):this.jogBlend>.35&&C?(this.locoState="jog",this.activeActionName="jog"):C?(this.locoState=y<this.speed*.65?"stop":"walk",this.activeActionName="walk"):Math.abs(this.yawRate)>.45?(this.locoState="turn",this.activeActionName="idle"):(this.locoState="idle",this.activeActionName="idle");const $=Ge.lerp(this.walkStrideM,this.jogStrideM,this.jogBlend);if(T>1e-4){this.strideCycles+=T/Math.max(.4,$),this.stridePhase=this.strideCycles*Math.PI*2;const K=Math.floor(this.strideCycles*2+.5);K!==this.lastStepHalf&&this.actualDistPerSec>.35&&(this.lastStepHalf=K,this.onFootstep?.(this.running&&this.jogBlend>.35))}if(this.actions.walk&&this.actions.jog&&!this.waving){const K=(this.strideCycles%1+1)%1;this.actions.walk.time=K*this.walkClipDur,this.actions.jog.time=K*this.jogClipDur,this.actions.idle?.setEffectiveWeight(1-this.locoBlend),this.actions.walk.setEffectiveWeight(this.locoBlend*(1-this.jogBlend)),this.actions.jog.setEffectiveWeight(this.locoBlend*this.jogBlend)}this.mixer?.update(e);const L=Ge.clamp((y-this.actualDistPerSec)*.035,-.04,.06)*(1-this.jogBlend*.5),O=Ge.clamp(-this.yawRate*.028,-.07,.07)*this.locoBlend,D=(1-this.locoBlend)*(1-this.talkBlend)*Math.sin(this.idleTime*.78)*.008,k=1+(1-this.locoBlend)*Math.sin(this.idleTime*2.1)*.0045;this.root.position.set(this.pos.x,this.pos.y,this.pos.z),this.root.rotation.set(0,this.yaw,0),this.modelWrap.position.set(D,0,0),this.modelWrap.rotation.set(L,0,O),this.modelWrap.scale.set(1,k,1),this.pivotTimer>0&&!this.waving&&this.addBoneEuler("Spine",.05,Ge.clamp(-x*.14,-.18,.18),0);let U=0,H=0;if(i){const K=i.x-this.pos.x,ee=i.z-this.pos.z,X=Math.max(.4,Math.hypot(K,ee)),te=Math.atan2(Math.sin(Math.atan2(K,ee)-this.yaw),Math.cos(Math.atan2(K,ee)-this.yaw));U=Ge.clamp(te,-.58,.58);const oe=i.y-(this.pos.y+1.5);if(H=Ge.clamp(-Math.atan2(oe,X),-.24,.24),!this.waving&&(this.talkNodCooldown-=e,this.talkNodCooldown<=0&&(this.talkNodTimer=.48,this.talkNodCooldown=3.8+Math.random()*1.8),this.talkNodTimer>0)){this.talkNodTimer=Math.max(0,this.talkNodTimer-e);const le=1-this.talkNodTimer/.48;H+=Math.sin(le*Math.PI)*.08*this.talkBlend}}else g&&Math.abs(x)>.15?U=Ge.clamp(x*.45,-.38,.38):!C&&!this.waving&&(this.glanceTimer-=e,this.glanceTimer<=0&&(this.glanceYawTarget=(Math.random()-.5)*.42,this.glanceTimer=2.6+Math.random()*3),U=this.glanceYawTarget,H=Math.sin(this.idleTime*.9)*.03);this.headYaw+=(U-this.headYaw)*Math.min(1,e*6.5),this.headPitch+=(H-this.headPitch)*Math.min(1,e*6.5),!this.waving&&(Math.abs(this.headYaw)>.005||Math.abs(this.headPitch)>.005)&&(this.addBoneEuler("Neck",this.headPitch*.38,this.headYaw*.42,0),this.addBoneEuler("Head",this.headPitch*.62,this.headYaw*.58,0)),this.blinkTimer-=e;let G=0;this.blinkTimer<=0&&(this.blinkTimer>-.14?G=Math.sin((0-this.blinkTimer)/.14*Math.PI):this.blinkTimer=2.8+Math.random()*3.4);const V=this.talkBlend*.65;for(const K of this.morphMeshes){const ee=K.morphTargetDictionary,X=K.morphTargetInfluences;"Blink"in ee&&(X[ee.Blink]=G),"Smile"in ee&&(X[ee.Smile]+=(V-X[ee.Smile])*Math.min(1,e*8))}if(this.sampleFootContact(c),this.ripple.visible){this.rippleAge+=e;const K=1+this.rippleAge*2.1;this.ripple.scale.set(K,K,1),this.ripple.material.opacity=Math.max(0,.55*(1-this.rippleAge/.72)),this.rippleAge>=.72&&(this.ripple.visible=!1)}}}function Us(s){return s.x>-14.5&&s.x<-4.2&&s.z>-7.5&&s.z<5.8||s.x>397.5&&s.x<416&&s.z>-51.5&&s.z<-26.5||s.x>25&&s.x<35.3&&s.z>-40&&s.z<-28.7||s.x>338&&s.x<358.8&&s.z>85&&s.z<98.5}class Dx{constructor(e,t,n,i,r){this.canvas=e,this.camera=t,this.nav=n,this.onTapGround=i,this.onManualTakeover=r,e.addEventListener("pointerdown",o=>{e.setPointerCapture(o.pointerId),this.wasDirected&&!this.inspectionPivot&&(this.syncOrbitFromCurrent(this.currentLook),this.wasDirected=!1),this.drag={x:o.clientX,y:o.clientY,yaw:this.yaw,pitch:this.pitch,moved:0}}),e.addEventListener("pointermove",o=>{if(!this.drag)return;const a=o.clientX-this.drag.x,l=o.clientY-this.drag.y;this.drag.moved=Math.hypot(a,l),this.drag.moved>3&&(this.isManualDragging=!0,this.manualOverrideTimer=6.5,this.restoringPreScript=!1,this.preScriptYaw=null,this.preScriptPitch=null,this.onManualTakeover?.()),this.yaw=this.drag.yaw-a*.0058,this.pitch=Ge.clamp(this.drag.pitch+l*.0045,.08,.92)}),e.addEventListener("pointerup",o=>{this.drag&&this.drag.moved<6&&this.onTapGround(o),this.drag=null,this.isManualDragging=!1}),e.addEventListener("lostpointercapture",()=>{this.drag=null,this.isManualDragging=!1}),e.addEventListener("wheel",o=>{o.preventDefault(),this.manualOverrideTimer=6.5,this.restoringPreScript=!1,this.preScriptYaw=null,this.preScriptPitch=null,this.onManualTakeover?.();const a=this.inspectionPivot?1.4:3,l=this.inspectionPivot?4.8:13.5;this.baseDist=Ge.clamp(this.baseDist+o.deltaY*.006,a,l)},{passive:!1})}yaw=Math.PI+.25;pitch=.23;baseDist=5.2;currentPos=new P;currentLook=new P;focusPoint=null;inspectionPivot=null;manualOverrideTimer=0;isManualDragging=!1;drag=null;lookAhead=new P;initialized=!1;indoorBlend=0;wasDirected=!1;returnBlendTimer=0;preScriptYaw=null;preScriptPitch=null;restoringPreScript=!1;savePreScriptOrbit(e,t){!this.wasDirected&&!this.inspectionPivot?(this.preScriptYaw=this.yaw,this.preScriptPitch=this.pitch):this.preScriptYaw===null&&(this.preScriptYaw=e??Math.PI+.25,this.preScriptPitch=t??.23),this.restoringPreScript=!1}get isManualActive(){return this.isManualDragging||this.manualOverrideTimer>0}syncOrbitFromCurrent(e){const t=this.currentPos.clone().sub(e),n=t.length();n>.5&&(this.yaw=Math.atan2(t.x,t.z),this.pitch=Ge.clamp(Math.asin(Ge.clamp(t.y/n,-.85,.85)),.08,.92))}setInspectionView(e,t){this.inspectionPivot=e.clone();const n=t.clone().sub(e),i=Math.max(1.4,n.length());this.baseDist=Ge.clamp(i,1.4,4.8),this.pitch=Ge.clamp(Math.asin(Ge.clamp(n.y/i,-.9,.9)),.08,.92),this.yaw=Math.atan2(n.x,n.z),this.currentPos.copy(t),this.currentLook.copy(e),this.camera.position.copy(t),this.camera.lookAt(e),this.initialized=!0,this.wasDirected=!1}clearInspection(){this.inspectionPivot=null,this.baseDist=5.2,this.pitch=.23,this.initialized=!1,this.wasDirected=!1}snapBehind(e){this.yaw=e.yaw+Math.PI,this.pitch=.23,this.initialized=!1,this.wasDirected=!1}update(e,t,n=[],i=[],r=null){if(this.manualOverrideTimer>0&&!this.isManualDragging&&(this.manualOverrideTimer=Math.max(0,this.manualOverrideTimer-e)),this.inspectionPivot){const h=this.inspectionPivot.clone(),f=this.baseDist*Math.cos(this.pitch),m=new P(h.x+Math.sin(this.yaw)*f,Math.max(.45,h.y+this.baseDist*Math.sin(this.pitch)),h.z+Math.cos(this.yaw)*f);this.initialized?(this.currentPos.lerp(m,Math.min(1,e*10)),this.currentLook.lerp(h,Math.min(1,e*12))):(this.currentPos.copy(m),this.currentLook.copy(h),this.initialized=!0),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook);return}const o=Math.min(1,e*(r?r.blendRate:8)),a=Us(t.pos);this.indoorBlend+=((a?1:0)-this.indoorBlend)*Math.min(1,e*5);const l=r?r.fov:t.running?55:52;Math.abs(this.camera.fov-l)>.05&&(this.camera.fov+=(l-this.camera.fov)*Math.min(1,e*4.5),this.camera.updateProjectionMatrix());let c,u;if(r&&r.pos&&!this.isManualActive)this.wasDirected=!0,c=r.look.clone(),u=r.pos.clone();else{if(this.wasDirected&&(!this.isManualActive&&this.preScriptYaw!==null&&this.preScriptPitch!==null?(this.yaw=this.preScriptYaw,this.pitch=this.preScriptPitch,this.preScriptYaw=null,this.preScriptPitch=null,this.restoringPreScript=!1):(this.syncOrbitFromCurrent(new P(t.pos.x,t.pos.y+1.42,t.pos.z)),this.restoringPreScript=!1),this.wasDirected=!1,this.returnBlendTimer=.95),this.restoringPreScript&&!this.isManualActive&&this.preScriptYaw!==null&&this.preScriptPitch!==null){const v=Math.atan2(Math.sin(this.preScriptYaw-this.yaw),Math.cos(this.preScriptYaw-this.yaw)),b=this.preScriptPitch-this.pitch,F=Math.min(1,e*6);this.yaw+=v*F,this.pitch+=b*F,Math.abs(v)<.01&&Math.abs(b)<.01&&(this.yaw=this.preScriptYaw,this.pitch=this.preScriptPitch,this.restoringPreScript=!1,this.preScriptYaw=null,this.preScriptPitch=null)}if(r?.guidedYaw!==void 0&&!this.isManualActive){const v=Math.atan2(Math.sin(r.guidedYaw-this.yaw),Math.cos(r.guidedYaw-this.yaw)),b=.42*e;this.yaw+=Ge.clamp(v*Math.min(1,e*1.4),-b,b)}const h=new P(t.vel.x*.24,0,t.vel.z*.24);h.length()>1.25&&h.setLength(1.25),this.lookAhead.lerp(h,Math.min(1,e*5));const f=Ge.lerp(1.42,1.36,this.indoorBlend);c=r?.look?r.look.clone().lerp(new P(t.pos.x,t.pos.y+f,t.pos.z),.35):this.focusPoint?new P().lerpVectors(new P(t.pos.x,t.pos.y+1.48,t.pos.z),this.focusPoint,.46):new P(t.pos.x+this.lookAhead.x,t.pos.y+f,t.pos.z+this.lookAhead.z);const m=r?.beat==="studio_approach"?1.15:0,_=t.running?.72:0,p=this.baseDist+_+m,g=Math.min(this.baseDist,3.05),x=this.focusPoint?3.55:Ge.lerp(p,g,this.indoorBlend),y=this.focusPoint?.15:Ge.lerp(this.pitch,Math.min(this.pitch,.15),this.indoorBlend),M=x*Math.cos(y),T=this.focusPoint?Math.cos(this.yaw)*.68:0,S=this.focusPoint?-Math.sin(this.yaw)*.68:0;u=new P(c.x+Math.sin(this.yaw)*M+T,c.y+x*Math.sin(y),c.z+Math.cos(this.yaw)*M+S)}const d=this.nav.resolveCamera(r?.resolveStart??c,u,n,i);if(!this.initialized)this.currentPos.copy(d),this.currentLook.copy(c),this.initialized=!0;else if(!r&&this.returnBlendTimer>0){this.returnBlendTimer=Math.max(0,this.returnBlendTimer-e);const h=Math.min(1,e*4.2),f=(d.x-this.currentPos.x)*h,m=(d.y-this.currentPos.y)*h,_=(d.z-this.currentPos.z)*h,p=Math.hypot(f,m,_),g=8*e;if(p>g&&p>1e-6){const x=g/p;this.currentPos.x+=f*x,this.currentPos.y+=m*x,this.currentPos.z+=_*x}else this.currentPos.x+=f,this.currentPos.y+=m,this.currentPos.z+=_;this.currentLook.lerp(c,Math.min(1,e*6.5))}else this.currentPos.lerp(d,o),this.currentLook.lerp(c,Math.min(1,e*(r?Math.max(4.5,r.blendRate):11)));this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}}const Nx=4,Ur=.5,Or=5.5,Fx=-.6,Ux=.45,Ox=8192;class Bu{regions=[];scratchBox=new sn;queryBox=new sn;clear(){this.regions.length=0}ensureRegion(e,t,n,i,r){const o=Math.round(e/3),a=Math.round(n/3),l=`${o}_${a}_${r}`;for(let O=0;O<this.regions.length;O++)if(this.regions[O].key===l){const D=this.regions[O];return O!==0&&(this.regions.splice(O,1),this.regions.unshift(D)),D}const c=o*3,u=a*3,d=c-Or,h=c+Or,f=u-Or,m=u+Or,_=t+Fx,p=t+Ux;this.queryBox.min.set(d,_,f),this.queryBox.max.set(h,p,m);const g=Math.ceil((h-d)/Ur),x=Math.ceil((m-f)/Ur),y=g*x;let M=Ox,T=new Float32Array(M*9),S=0;for(let O=0;O<i.length;O++){const D=i[O],k=D.geometry;if(!k)continue;const U=k.attributes.position;if(!U)continue;let H=D.userData.worldBox;if(H||(k.boundingBox||k.computeBoundingBox(),k.boundingBox?H=this.scratchBox.copy(k.boundingBox).applyMatrix4(D.matrixWorld):H=this.scratchBox.setFromObject(D)),!H.intersectsBox(this.queryBox))continue;const G=D.matrixWorld.elements,V=G[0],K=G[4],ee=G[8],X=G[12],te=G[1],oe=G[5],le=G[9],ae=G[13],ye=G[2],Ue=G[6],ge=G[10],Te=G[14],Be=U.array,Fe=U.itemSize,at=k.index,Ze=at?at.array:null,Mt=Math.floor(Ze?Ze.length/3:U.count/3);for(let Ke=0;Ke<Mt;Ke++){const wt=(Ze?Ze[Ke*3]:Ke*3)*Fe,ht=(Ze?Ze[Ke*3+1]:Ke*3+1)*Fe,pt=(Ze?Ze[Ke*3+2]:Ke*3+2)*Fe,mt=Be[wt],_t=Be[wt+1],z=Be[wt+2],nt=Be[ht],ke=Be[ht+1],qe=Be[ht+2],fe=Be[pt],je=Be[pt+1],Ee=Be[pt+2],Pe=V*mt+K*_t+ee*z+X,R=te*mt+oe*_t+le*z+ae,w=ye*mt+Ue*_t+ge*z+Te,Y=V*nt+K*ke+ee*qe+X,ce=te*nt+oe*ke+le*qe+ae,ne=ye*nt+Ue*ke+ge*qe+Te,ue=V*fe+K*je+ee*Ee+X,pe=te*fe+oe*je+le*Ee+ae,Q=ye*fe+Ue*je+ge*Ee+Te;if((Pe<Y?Pe<ue?Pe:ue:Y<ue?Y:ue)>h||(Pe>Y?Pe>ue?Pe:ue:Y>ue?Y:ue)<d||(w<ne?w<Q?w:Q:ne<Q?ne:Q)>m||(w>ne?w>Q?w:Q:ne>Q?ne:Q)<f||(R<ce?R<pe?R:pe:ce<pe?ce:pe)>p||(R>ce?R>pe?R:pe:ce>pe?ce:pe)<_)continue;if(S>=M){M*=2;const he=new Float32Array(M*9);he.set(T),T=he}const se=S*9;T[se]=Pe,T[se+1]=R,T[se+2]=w,T[se+3]=Y,T[se+4]=ce,T[se+5]=ne,T[se+6]=ue,T[se+7]=pe,T[se+8]=Q,S++}}const v=T.subarray(0,S*9),b=1/Ur,F=new Int32Array(y);for(let O=0;O<S;O++){const D=O*9,k=v[D],U=v[D+2],H=v[D+3],G=v[D+5],V=v[D+6],K=v[D+8];let ee=Math.floor(((k<H?k<V?k:V:H<V?H:V)-d)*b),X=Math.floor(((k>H?k>V?k:V:H>V?H:V)-d)*b),te=Math.floor(((U<G?U<K?U:K:G<K?G:K)-f)*b),oe=Math.floor(((U>G?U>K?U:K:G>K?G:K)-f)*b);ee<0&&(ee=0),te<0&&(te=0),X>=g&&(X=g-1),oe>=x&&(oe=x-1);for(let le=te;le<=oe;le++){const ae=le*g;for(let ye=ee;ye<=X;ye++)F[ae+ye]++}}const C=new Int32Array(y+1);let I=0;for(let O=0;O<y;O++)C[O]=I,I+=F[O];C[y]=I;const W=new Int32Array(I),$=new Int32Array(y);$.set(C.subarray(0,y));for(let O=0;O<S;O++){const D=O*9,k=v[D],U=v[D+2],H=v[D+3],G=v[D+5],V=v[D+6],K=v[D+8];let ee=Math.floor(((k<H?k<V?k:V:H<V?H:V)-d)*b),X=Math.floor(((k>H?k>V?k:V:H>V?H:V)-d)*b),te=Math.floor(((U<G?U<K?U:K:G<K?G:K)-f)*b),oe=Math.floor(((U>G?U>K?U:K:G>K?G:K)-f)*b);ee<0&&(ee=0),te<0&&(te=0),X>=g&&(X=g-1),oe>=x&&(oe=x-1);for(let le=te;le<=oe;le++){const ae=le*g;for(let ye=ee;ye<=X;ye++){const Ue=ae+ye;W[$[Ue]++]=O}}}const L={key:l,minX:d,minZ:f,maxX:h,maxZ:m,cellSize:Ur,gridW:g,gridH:x,tris:v,triCount:S,cellOffsets:C,cellTris:W,stamp:new Int32Array(S),stampCounter:0};return this.regions.unshift(L),this.regions.length>Nx&&this.regions.pop(),L}hasAnyHit(e,t,n,i,r,o,a,l,c){if(e.triCount===0||c<=l)return!1;let u=e.stampCounter+1;u>2147483647&&(e.stamp.fill(0),u=1),e.stampCounter=u;const{minX:d,minZ:h,cellSize:f,gridW:m,gridH:_,tris:p,cellOffsets:g,cellTris:x,stamp:y}=e,M=1/f,T=(t+r*l-d)*M,S=(i+a*l-h)*M,v=(t+r*c-d)*M,b=(i+a*c-h)*M;let F=Math.floor(T),C=Math.floor(S);const I=Math.floor(v),W=Math.floor(b),$=v-T,L=b-S,O=$>0?1:$<0?-1:0,D=L>0?1:L<0?-1:0,k=O!==0?Math.abs(1/$):1e30,U=D!==0?Math.abs(1/L):1e30;let H=O>0?(F+1-T)*k:O<0?(T-F)*k:1e30,G=D>0?(C+1-S)*U:D<0?(S-C)*U:1e30;const V=m+_+4;for(let K=0;K<V;K++){if(F>=0&&F<m&&C>=0&&C<_){const ee=C*m+F;for(let X=g[ee],te=g[ee+1];X<te;X++){const oe=x[X];if(y[oe]===u)continue;y[oe]=u;const le=oe*9,ae=p[le],ye=p[le+1],Ue=p[le+2],ge=p[le+3]-ae,Te=p[le+4]-ye,Be=p[le+5]-Ue,Fe=p[le+6]-ae,at=p[le+7]-ye,Ze=p[le+8]-Ue,Mt=o*Ze-a*at,Ke=a*Fe-r*Ze,wt=r*at-o*Fe,ht=ge*Mt+Te*Ke+Be*wt;if(ht>-1e-7&&ht<1e-7)continue;const pt=1/ht,mt=t-ae,_t=n-ye,z=i-Ue,nt=(mt*Mt+_t*Ke+z*wt)*pt;if(nt<0||nt>1)continue;const ke=_t*Be-z*Te,qe=z*ge-mt*Be,fe=mt*Te-_t*ge,je=(r*ke+o*qe+a*fe)*pt;if(je<0||nt+je>1)continue;const Ee=(Fe*ke+at*qe+Ze*fe)*pt;if(Ee>=l&&Ee<=c)return!0}}if(F===I&&C===W)break;H<G?(H+=k,F+=O):(G+=U,C+=D)}return!1}}const Bx=new P(404.53,1.1,-46.6),En=new P(28.28,1.62,-38.54),kx=29.6,zx=-43.6;class Hx{activeBeat="idle";storyPhase="intro";posterPayoffSeen=!1;estabTimer=0;estabActive=!1;exitTimer=0;posterRevealTimer=0;posterRevealStableSec=0;moveHoldTime=0;deskInsertActive=!1;prevIndoors=!1;doorwayTimer=0;currentFov=52;activeRouteZone=null;suppressedZones=new Set;rayIndex=new Bu;twoShotCache=null;posterCache=null;prewarmRegion(e,t,n,i,r){i.length&&this.rayIndex.ensureRegion(e,t,n,i,r)}startOpeningEstablishing(e){e?(this.estabActive=!0,this.estabTimer=2.6,this.activeBeat="folio_establishing"):(this.estabActive=!1,this.estabTimer=0)}cancelTransientBeats(){this.estabActive=!1,this.estabTimer=0,this.exitTimer=0,this.posterRevealTimer=0,this.doorwayTimer=0,this.deskInsertActive=!1,this.twoShotCache=null,this.posterCache=null,this.activeBeat!=="idle"&&(this.activeBeat="idle")}triggerMotivatedExit(){this.estabActive=!1,this.estabTimer=0,this.exitTimer=2.8}triggerPosterReveal(e=!1){!e&&this.posterPayoffSeen||(this.estabActive=!1,this.estabTimer=0,this.exitTimer=0,this.posterRevealTimer=3.6,this.posterRevealStableSec=0)}resetPosterPayoff(){this.posterPayoffSeen=!1,this.posterRevealStableSec=0}setDeskInsert(e){this.deskInsertActive=e,e&&(this.estabActive=!1,this.estabTimer=0,this.exitTimer=0,this.posterRevealTimer=0)}getState(){return{activeBeat:this.activeBeat,storyPhase:this.storyPhase,posterPayoffSeen:this.posterPayoffSeen,establishing:this.estabActive,estabTimer:+this.estabTimer.toFixed(2),exitTimer:+this.exitTimer.toFixed(2),posterRevealTimer:+this.posterRevealTimer.toFixed(2),deskInsertActive:this.deskInsertActive,fov:+this.currentFov.toFixed(2)}}segmentClear(e,t,n,i,r,o,a,l=.25,c=.35){const u=r-t,d=o-n,h=a-i,f=Math.hypot(u,d,h);if(f<l+c+.05)return!0;const m=1/f;return!this.rayIndex.hasAnyHit(e,t,n,i,u*m,d*m,h*m,l,f-c)}sightlineClear(e,t,n){for(let i=0;i<n.length;i++){const r=n[i];if(!this.segmentClear(e,t.x,t.y,t.z,r.x,r.y,r.z))return!1}return!0}pointToSegmentDist2D(e,t,n,i,r,o){const a=r-n,l=o-i,c=a*a+l*l;if(c<1e-6)return Math.hypot(e-n,t-i);const u=Ge.clamp(((e-n)*a+(t-i)*l)/c,0,1);return Math.hypot(e-(n+a*u),t-(i+l*u))}lensClearOfMeshes(e,t,n=.8){for(let i=0;i<2;i++){const r=i===0?t.y:t.y-.35;for(let o=0;o<6;o++){const a=o*Math.PI/3;if(this.rayIndex.hasAnyHit(e,t.x,r,t.z,Math.cos(a),0,Math.sin(a),.05,n))return!1}}return!0}frustumClearMargins(e,t,n,i){const r=(n.x+i.x)*.5,o=(n.z+i.z)*.5,a=r-t.x,l=o-t.z,c=Math.hypot(a,l);if(c<.2)return!0;const u=-l/c,d=a/c;for(let h=0;h<2;h++){const f=h===0?n:i;for(let m=0;m<2;m++){const _=m===0?-.52:.52;if(!this.segmentClear(e,t.x,t.y,t.z,f.x+u*_,f.y,f.z+d*_))return!1}}return!0}twoShotViolatedByBystander(e,t,n,i,r,o,a){for(let l=0;l<e.length;l++){const c=e[l];if(c.spec.id===t)continue;if(Math.hypot(c.pos.x-n.x,c.pos.z-n.z)<1.85||this.pointToSegmentDist2D(c.pos.x,c.pos.z,n.x,n.z,i,r)<1.05||this.pointToSegmentDist2D(c.pos.x,c.pos.z,n.x,n.z,o,a)<1.05)return!0}return!1}posterViolatedByActor(e,t,n,i){if(this.pointToSegmentDist2D(t,n,i.x,i.z,En.x,En.z)<.9)return!0;for(let r=0;r<e.length;r++){const o=e[r];if(this.pointToSegmentDist2D(o.pos.x,o.pos.z,i.x,i.z,En.x,En.z)<.9)return!0}return!1}yawBehindHeading(e,t){return Math.atan2(-e,-t)}computeShot(e,t,n,i,r,o,a=[],l=!1,c=!1,u=[],d=0){if(this.posterPayoffSeen?this.storyPhase="payoff_done":c?this.storyPhase="return":l&&t.pos.x>395&&t.pos.z<-25?this.storyPhase="at_studio":l?this.storyPhase="outbound":this.storyPhase="intro",r)return this.activeRouteZone&&this.suppressedZones.add(this.activeRouteZone),this.cancelTransientBeats(),this.activeBeat="idle",this.currentFov+=(52-this.currentFov)*Math.min(1,e*6),null;if(this.suppressedZones.has("north_slope")&&(t.pos.x<144||t.pos.x>240)&&this.suppressedZones.delete("north_slope"),this.suppressedZones.has("donggu_crest")&&(t.pos.x<277||t.pos.x>350)&&this.suppressedZones.delete("donggu_crest"),this.suppressedZones.has("donggu_junction")&&(t.pos.x<362||t.pos.x>418||t.pos.z<-74||t.pos.z>-12)&&this.suppressedZones.delete("donggu_junction"),this.activeRouteZone=null,this.estabActive&&Math.hypot(t.pos.x-kx,t.pos.z-zx)>14&&(this.estabActive=!1,this.estabTimer=0),t.keys.has("KeyW")||t.keys.has("KeyA")||t.keys.has("KeyS")||t.keys.has("KeyD")||t.keys.has("ArrowUp")||t.keys.has("ArrowLeft")||t.keys.has("ArrowDown")||t.keys.has("ArrowRight")||!!t.tapTarget?(this.moveHoldTime+=e,this.estabActive&&(this.estabActive=!1,this.estabTimer=0),this.posterRevealTimer>0&&this.posterRevealTimer<2.4&&(this.posterRevealTimer=0)):this.moveHoldTime=Math.max(0,this.moveHoldTime-e*2.5),this.posterRevealTimer>0&&!r?(this.posterRevealStableSec+=e,this.posterRevealStableSec>=.5&&(this.posterPayoffSeen=!0)):r&&(this.posterRevealStableSec=0),i&&!this.prevIndoors&&t.pos.x>395&&t.pos.z<-25&&(this.doorwayTimer=1.6),this.prevIndoors=i,this.doorwayTimer>0&&(this.doorwayTimer-=e),this.exitTimer>0&&(this.exitTimer-=e),this.posterRevealTimer>0&&(this.posterRevealTimer-=e),this.deskInsertActive){this.activeBeat="studio_desk_insert";const f=Bx.clone(),m=new P(404.53,1.56,-44.75);return this.currentFov+=(42-this.currentFov)*Math.min(1,e*4.5),{beat:"studio_desk_insert",pos:m,look:f,fov:this.currentFov,blendRate:4.5}}if(!n)this.twoShotCache=null;else{this.estabActive=!1,this.estabTimer=0,this.exitTimer=0,this.posterRevealTimer=0,this.activeBeat="shen_twoshot";const f=new P(t.pos.x,t.pos.y+1.46,t.pos.z),m=new P(n.pos.x,n.pos.y+1.48,n.pos.z),_=new P().lerpVectors(f,m,.5),p=typeof window<"u"?window.innerWidth/Math.max(1,window.innerHeight):16/9,g=Math.round(p*100),x=this.twoShotCache;let y=null;if(x&&x.npcId===n.spec.id&&x.colVer===d&&x.aspect===g&&Math.hypot(t.pos.x-x.kx,t.pos.z-x.kz)<.12&&Math.hypot(n.pos.x-x.nx,n.pos.z-x.nz)<.12&&!this.twoShotViolatedByBystander(u,n.spec.id,x.camPos,t.pos.x,t.pos.z,n.pos.x,n.pos.z))y=x.camPos.clone();else{const M=new P(n.pos.x-t.pos.x,0,n.pos.z-t.pos.z),T=M.length();T<1e-4?M.set(1,0,0):M.divideScalar(T);const S=new P(M.z,0,-M.x),v=new P(-M.z,0,M.x),b=[0,-.28,.28,-.56,.56,-.82,.82],F=Math.tan(Ge.degToRad(46)*.5)*p,C=Math.max(t.pos.y+1.48,_.y+.05),I=[];for(const te of[S,v])for(const oe of b){const le=Math.cos(oe),ae=Math.sin(oe);I.push([te.x*le-te.z*ae,te.x*ae+te.z*le])}const W=30.2,$=-38.54,L=Math.hypot(_.x-30.5,_.z+41.5)<13.5;if(L){const te=_.x-W,oe=_.z-$,le=Math.hypot(te,oe);if(le>.2){const ae=te/le,ye=oe/le;for(const Ue of[-.36,0,.36]){const ge=Math.cos(Ue),Te=Math.sin(Ue);I.push([ae*ge-ye*Te,ae*Te+ye*ge])}}}const O=new P(t.pos.x,t.pos.y+1.25,t.pos.z),D=new P(n.pos.x,n.pos.y+1.25,n.pos.z),k=[O,D],U=u.filter(te=>te.spec.id!==n.spec.id);let H=0,G=0;if(L){const te=Math.hypot(W-_.x,$-_.z);te>.2&&(H=(W-_.x)/te,G=($-_.z)/te)}const V=[];for(let te=0;te<I.length;te++){const oe=I[te][0],le=I[te][1],ae=-oe,ye=-le,Ue=le,ge=-oe,Te=(f.x-_.x)*Ue+(f.z-_.z)*ge,Be=(m.x-_.x)*Ue+(m.z-_.z)*ge,Fe=(f.x-_.x)*ae+(f.z-_.z)*ye,at=(m.x-_.x)*ae+(m.z-_.z)*ye,Ze=Math.abs(Te-Be);if(T>.6&&Ze<Math.max(.55,T*.42))continue;const Mt=Math.min(Fe,at),Ke=.5*Ze/Math.max(.15,.46*F),wt=(.5*Ze+.24)/Math.max(.15,.6*F)-Mt,ht=Math.max(2.35,1.3/Math.max(.35,F)),pt=Ge.clamp(Math.max(ht,Ke,wt),2.35,5.05),mt=pt+Fe,_t=pt+at;if(mt<.9||_t<.9)continue;const z=.5+Te/(mt*F)*.5,nt=.5+Be/(_t*F)*.5,ke=Math.min(z,nt),qe=Math.max(z,nt),fe=new P(_.x+oe*pt,C,_.z+le*pt);let je=0;if((ke<.18||qe>.82)&&(je-=600),qe-ke<.22&&(je-=350),je-=(Math.abs(ke-.27)+Math.abs(qe-.73))*55,je-=Math.abs((ke+qe)*.5-.5)*40,L){const Pe=ae*H+ye*G;je+=Pe*65,Pe<.15&&(je-=45)}let Ee=!1;for(let Pe=0;Pe<U.length;Pe++){const R=U[Pe],w=Math.hypot(R.pos.x-fe.x,R.pos.z-fe.z),Y=this.pointToSegmentDist2D(R.pos.x,R.pos.z,fe.x,fe.z,t.pos.x,t.pos.z),ce=this.pointToSegmentDist2D(R.pos.x,R.pos.z,fe.x,fe.z,n.pos.x,n.pos.z);if(w<1.75||Y<.95||ce<.95){Ee=!0;break}}Ee&&(je-=900),V.push({cand:fe,preScore:je})}V.length===0&&V.push({cand:new P(_.x+S.x*3.1,C,_.z+S.z*3.1),preScore:-9999}),V.sort((te,oe)=>oe.preScore-te.preScore);const K=a.length?this.rayIndex.ensureRegion(_.x,_.y,_.z,a,d):null;let ee=V[0].cand,X=-1e9;for(let te=0;te<V.length;te++){const{cand:oe,preScore:le}=V[te];if(le<=X)break;let ae=le;K&&(!this.sightlineClear(K,oe,k)&&(ae-=1e3,ae<=X)||!this.lensClearOfMeshes(K,oe,.8)&&(ae-=800,ae<=X)||!this.frustumClearMargins(K,oe,O,D)&&(ae-=1e3,ae<=X))||ae>X&&(X=ae,ee=oe)}y=ee,this.twoShotCache={npcId:n.spec.id,kx:t.pos.x,kz:t.pos.z,nx:n.pos.x,nz:n.pos.z,colVer:d,aspect:g,camPos:ee.clone()}}return this.currentFov+=(46-this.currentFov)*Math.min(1,e*5),{beat:"shen_twoshot",pos:y,look:_,fov:this.currentFov,blendRate:5.5}}if(this.posterRevealTimer<=0)this.posterCache=null;else{this.activeBeat="poster_reveal";const f=new P(28.28,1.38,-38.54),m=new P(28.28,1.56,-40.35),_=this.posterCache;let p;if(_&&_.colVer===d&&Math.hypot(t.pos.x-_.kx,t.pos.z-_.kz)<.12&&!this.posterViolatedByActor(u,t.pos.x,t.pos.z,_.camPos))p=_.camPos.clone();else{const x=[{pos:new P(28.28,1.56,-42.95),baseScore:12},{pos:new P(27.05,1.56,-42.75),baseScore:4},{pos:new P(29.55,1.56,-42.75),baseScore:4},{pos:new P(26.2,1.62,-41.95),baseScore:-2},{pos:new P(30.3,1.62,-41.95),baseScore:-2},{pos:new P(28.28,1.98,-40.35),baseScore:-6}].map(T=>{let S=T.baseScore;this.pointToSegmentDist2D(t.pos.x,t.pos.z,T.pos.x,T.pos.z,En.x,En.z)<.85&&(S-=900);for(let v=0;v<u.length;v++){const b=u[v];if(this.pointToSegmentDist2D(b.pos.x,b.pos.z,T.pos.x,T.pos.z,En.x,En.z)<.85){S-=900;break}}return{pos:T.pos,preScore:S}});x.sort((T,S)=>S.preScore-T.preScore);const y=a.length?this.rayIndex.ensureRegion(En.x,En.y,En.z-2,a,d):null;p=x[0].pos;let M=-1e9;for(let T=0;T<x.length;T++){const{pos:S,preScore:v}=x[T];if(v<=M)break;let b=v;y&&(!this.sightlineClear(y,m,[S])&&(b-=1e3,b<=M)||!this.lensClearOfMeshes(y,S,.8)&&(b-=800,b<=M))||b>M&&(M=b,p=S)}this.posterCache={kx:t.pos.x,kz:t.pos.z,colVer:d,camPos:p.clone()}}return this.currentFov+=(46-this.currentFov)*Math.min(1,e*4),{beat:"poster_reveal",pos:p,look:f,resolveStart:m,fov:this.currentFov,blendRate:3.6}}if(this.estabActive)if(this.estabTimer-=e,this.estabTimer<=0)this.estabActive=!1,this.activeBeat="idle";else{this.activeBeat="folio_establishing";const f=1-this.estabTimer/2.6,m=f*f*(3-2*f),_=o?o.pos:new P(30.8,0,-41.4),p=new P(24.2,3.25,-51),g=new P(t.pos.x+Math.sin(t.yaw+Math.PI)*5,t.pos.y+2.65,t.pos.z+Math.cos(t.yaw+Math.PI)*5),x=new P().lerpVectors(new P(t.pos.x,1.5,t.pos.z),new P(_.x,1.65,_.z),.52),y=new P(t.pos.x,t.pos.y+1.42,t.pos.z),M=new P().lerpVectors(p,g,m),T=new P().lerpVectors(x,y,m),S=Ge.lerp(48,52,m);return this.currentFov+=(S-this.currentFov)*Math.min(1,e*5),{beat:"folio_establishing",pos:M,look:T,fov:this.currentFov,blendRate:6}}if(this.exitTimer>0){this.activeBeat="motivated_exit";const f=new P(31.8,t.pos.y+1.55,-40.8),m=[new P(24.6,2.35,-48.2),new P(23.8,2.25,-47),new P(26.2,2.45,-49.5)],_=a.length?this.rayIndex.ensureRegion(28,1.8,-44,a,d):null;let p=m[0],g=-1e9;for(let x=0;x<m.length;x++){const y=m[x];let M=-x*5;_&&(this.sightlineClear(_,y,[new P(t.pos.x,t.pos.y+1.25,t.pos.z),f])||(M-=1e3),this.lensClearOfMeshes(_,y,.9)||(M-=800)),M>g&&(g=M,p=y)}return this.currentFov+=(48-this.currentFov)*Math.min(1,e*3.5),{beat:"motivated_exit",pos:p,look:f,fov:this.currentFov,blendRate:2.8}}if(this.doorwayTimer>0||t.pos.x>399&&t.pos.x<406&&t.pos.z>-36&&t.pos.z<-28)return this.activeBeat="studio_doorway",this.currentFov+=(50-this.currentFov)*Math.min(1,e*4),null;if(!i&&this.storyPhase==="return"){if(t.pos.x>=382&&t.pos.x<=403&&t.pos.z>=-56&&t.pos.z<=-26&&!this.suppressedZones.has("donggu_junction")&&this.moveHoldTime>.55){this.activeRouteZone="donggu_junction",this.activeBeat="return_junction";const f=t.pos.z<=-48,m=f?370:390,_=f?-56:-54;return this.currentFov+=(54-this.currentFov)*Math.min(1,e*2.2),{beat:"return_junction",look:new P(t.pos.x+(f?-2.2:-.4),t.pos.y+1.48,t.pos.z+(f?-.4:-2.2)),fov:this.currentFov,blendRate:2.2,guidedYaw:this.yawBehindHeading(m-t.pos.x,_-t.pos.z)}}if(t.pos.x>=292&&t.pos.x<=336&&t.pos.z>=-68&&t.pos.z<=-54&&!this.suppressedZones.has("donggu_crest")&&this.moveHoldTime>.55&&t.vel.x<-.2)return this.activeRouteZone="donggu_crest",this.activeBeat="return_junction",this.currentFov+=(54-this.currentFov)*Math.min(1,e*2),{beat:"return_junction",look:new P(t.pos.x-2.4,t.pos.y+1.5,t.pos.z+.1),fov:this.currentFov,blendRate:2,guidedYaw:this.yawBehindHeading(282-t.pos.x,-60-t.pos.z)};if(t.pos.x>=162&&t.pos.x<=224&&t.pos.z>=-62&&t.pos.z<=-48&&!this.suppressedZones.has("north_slope")&&this.moveHoldTime>.55&&t.vel.x<-.2)return this.activeRouteZone="north_slope",this.activeBeat="return_junction",this.currentFov+=(53-this.currentFov)*Math.min(1,e*2),{beat:"return_junction",look:new P(t.pos.x-2.4,t.pos.y+1.72,t.pos.z),fov:this.currentFov,blendRate:2,guidedYaw:this.yawBehindHeading(83-t.pos.x,-56-t.pos.z)};if(t.pos.x>=26&&t.pos.x<=55&&t.pos.z>=-56&&t.pos.z<=-43&&this.moveHoldTime>.4)return this.activeBeat="return_junction",this.currentFov+=(52-this.currentFov)*Math.min(1,e*2.2),{beat:"return_junction",look:new P(t.pos.x-.5,t.pos.y+1.45,t.pos.z+1.8),fov:this.currentFov,blendRate:2.2,guidedYaw:this.yawBehindHeading(28.28-t.pos.x,-38.54-t.pos.z)}}if(!i&&this.storyPhase==="outbound"&&t.vel.x>.25&&t.pos.x>375&&t.pos.x<400&&t.pos.z>-48&&t.pos.z<-18&&!this.suppressedZones.has("donggu_junction")){this.activeRouteZone="donggu_junction",this.activeBeat="studio_approach";const f=new P(t.pos.x+2.6,t.pos.y+2.1,t.pos.z-.4),m=this.yawBehindHeading(402.5-t.pos.x,-32.2-t.pos.z);return this.currentFov+=(56-this.currentFov)*Math.min(1,e*2.5),{beat:"studio_approach",look:f,fov:this.currentFov,blendRate:2.4,guidedYaw:m}}if(!i&&this.storyPhase==="outbound"&&this.moveHoldTime>.55){if(t.pos.x>=26&&t.pos.x<=55&&t.pos.z>=-56&&t.pos.z<=-44)return this.activeBeat="outbound_junction",this.currentFov+=(54-this.currentFov)*Math.min(1,e*2.2),{beat:"outbound_junction",look:new P(t.pos.x+1.6,t.pos.y+1.45,t.pos.z-.3),fov:this.currentFov,blendRate:2.2,guidedYaw:this.yawBehindHeading(83-t.pos.x,-56-t.pos.z)};if(t.pos.x>=162&&t.pos.x<=202&&t.pos.z>=-60&&t.pos.z<=-46&&t.vel.x>.2&&!this.suppressedZones.has("north_slope"))return this.activeRouteZone="north_slope",this.activeBeat="outbound_junction",this.currentFov+=(54-this.currentFov)*Math.min(1,e*2),{beat:"outbound_junction",look:new P(t.pos.x+2.6,t.pos.y+1.88,t.pos.z-.2),fov:this.currentFov,blendRate:2,guidedYaw:this.yawBehindHeading(232-t.pos.x,-58-t.pos.z)};if(t.pos.x>=295&&t.pos.x<=326&&t.pos.z>=-68&&t.pos.z<=-54&&t.vel.x>.2&&!this.suppressedZones.has("donggu_crest"))return this.activeRouteZone="donggu_crest",this.activeBeat="outbound_junction",this.currentFov+=(55-this.currentFov)*Math.min(1,e*2),{beat:"outbound_junction",look:new P(t.pos.x+2.2,t.pos.y+1.55,t.pos.z+.2),fov:this.currentFov,blendRate:2,guidedYaw:this.yawBehindHeading(390-t.pos.x,-54-t.pos.z)};if(t.pos.x>=378&&t.pos.x<=398&&t.pos.z>=-60&&t.pos.z<=-44&&!this.suppressedZones.has("donggu_junction"))return this.activeRouteZone="donggu_junction",this.activeBeat="outbound_junction",this.currentFov+=(54-this.currentFov)*Math.min(1,e*2.2),{beat:"outbound_junction",look:new P(t.pos.x,t.pos.y+1.5,t.pos.z+2.2),fov:this.currentFov,blendRate:2.2,guidedYaw:this.yawBehindHeading(387-t.pos.x,-30-t.pos.z)}}return!i&&this.moveHoldTime>.65&&t.speed>.4?(this.activeBeat="guided_walk",this.currentFov+=((t.running?55:52)-this.currentFov)*Math.min(1,e*2.5),null):(this.activeBeat="idle",this.currentFov+=(52-this.currentFov)*Math.min(1,e*4),null)}}const Gx=[{id:"folio_spawn",label:"FOLIO 广场起点",pos:[29.6,-43.6],role:"start"},{id:"folio_shen",label:"沈老板（接委托）",pos:[30.4,-42],role:"npc"},{id:"jct_folio_exit",label:"折页书店北路口",pos:[30,-48],role:"junction"},{id:"north_road_west",label:"安福北路西段",pos:[42,-49],role:"road"},{id:"north_road_bend",label:"安福北路弯道",pos:[83,-56],role:"road"},{id:"north_road_crest",label:"北路坡顶",pos:[150,-52],role:"road"},{id:"connector_valley",label:"连接道中段",pos:[232,-58],role:"road"},{id:"donggu_crest",label:"东谷高地路口",pos:[315,-62],role:"junction"},{id:"jct_donggu_turn",label:"东谷南转丁字口",pos:[390,-54],role:"junction"},{id:"arc02_approach",label:"Arc 02 庭院前广场",pos:[387,-30],role:"landmark"},{id:"studio_door_out",label:"Studio 30 门外",pos:[401.5,-32.2],role:"door"},{id:"studio_door_in",label:"Studio 30 门内",pos:[405.5,-32],role:"door"},{id:"studio_desk",label:"设计工作台",pos:[408.13,-31.62],role:"desk"}],Vx=[{id:"studio_desk",label:"设计工作台",pos:[408.13,-31.62],role:"desk"},{id:"studio_door_in",label:"Studio 30 门内",pos:[405.5,-32],role:"door"},{id:"studio_door_out",label:"Studio 30 门外",pos:[401.5,-32.2],role:"door"},{id:"arc02_approach",label:"Arc 02 庭院前广场",pos:[387,-30],role:"landmark"},{id:"jct_donggu_turn",label:"东谷北转丁字口",pos:[390,-54],role:"junction"},{id:"donggu_crest",label:"东谷高地路口",pos:[315,-62],role:"junction"},{id:"connector_valley",label:"连接道中段",pos:[232,-58],role:"road"},{id:"north_road_crest",label:"北路坡顶",pos:[150,-52],role:"road"},{id:"north_road_bend",label:"安福北路弯道",pos:[83,-56],role:"road"},{id:"north_road_west",label:"安福北路西段",pos:[42,-49],role:"road"},{id:"jct_folio_exit",label:"折页书店北路口",pos:[30,-48],role:"junction"},{id:"folio_return",label:"FOLIO 广场返程",pos:[32.5,-42.5],role:"npc"},{id:"folio_poster",label:"FOLIO 正门橱窗新海报",pos:[28.28,-38.54],role:"payoff"}],Wx={outbound:Gx,return:Vx},Xx=2.05,na=[{id:"shen",name:"沈老板",role:"FOLIO 书店主理人",partner:"zhi",walkSpeed:.84,stations:[{pos:[30.8,-41.4],yaw:2.85,task:"door_welcome",dwell:[8,13],taskPosture:.15},{pos:[28.6,-40.7],yaw:.25,task:"window_check",dwell:[8,14],taskPosture:.55},{pos:[29.4,-41.8],yaw:3.05,task:"sidewalk_glance",dwell:[7,12],taskPosture:.1}],shelter:[30.8,-40.4],pairLines:["阿枝，门口这几盆蕨挺衬新期刊的。","下午摄影刊摆到窗边光线正好。"],pairLinesByTheme:{te_orange:["阿枝，东侧外墙那张橙黑特刊远看特别利落。","这套网格排得挺有精神。"],celadon:["阿枝，这张青瓷草木版跟你的柠檬桉太合了。","路过的人都在东侧外墙多停了两秒。"],cobalt:["阿枝，夜海蓝晒那张在午后光底下很耐看。","东侧外墙这一下安静下来了。"]},lines:{day:"早啊 Kuro！新季摄影刊刚上架，我想在东侧外墙挂一张小展海报，你要不要回东谷帮我搭个版本？",dusk:"黄昏光线斜进书架正好，我想在东侧外墙做张小展海报，你有空帮我搭一版吗？",night:"晚间安静，适合翻纸质书。东侧外墙的小展海报我还留着位子，回东谷方便时帮我挑一版？",rain:"快进檐下躲躲！书最怕受潮。东侧外墙小展海报也不急，天晴了回东谷帮我搭一版就好。",declined:"没事，先随便逛逛！窗边新到了几本建筑摄影刊，门口那几盆蕨是阿枝刚换过水的。",inProgress:"东侧外墙的位置已经留好了。去东谷工作室的工作台挑一版配色，确认后就会同步挂过来。",afterPoster:"东侧外墙的新海报已经挂好了！好几个路过的街坊都停下来多看了一眼。",afterPosterByTheme:{te_orange:"信号橙特刊挂在东侧外墙真精神！黑字网格远看特别清楚，路过的小年轻刚才还拍了张照。",celadon:"青瓷草木版太贴折页的气质了。东侧外墙这抹灰绿，把阿枝门口的植物也衬得清清爽爽。",cobalt:"夜海蓝晒那张耐看得很！东侧外墙一下沉静下来，蓝图细线近看还有小细节。"},waveReply:"嘿，Kuro！今天精神不错啊。"}},{id:"zhi",name:"阿枝",role:"花艺与手作摊主",partner:"shen",walkSpeed:.8,stations:[{pos:[35.4,-44.8],yaw:-1.25,task:"mist_plants",dwell:[9,15],taskPosture:.65},{pos:[33.2,-44.4],yaw:-.35,task:"trim_pots",dwell:[8,13],taskPosture:.55}],shelter:[33.8,-41.5],pairLines:["沈老板，我每天顺手给你喷点水气。","海报贴在东侧外墙，我把柠檬桉挪近一点。"],pairLinesByTheme:{te_orange:["这抹橙配绿植还挺跳脱，我把陶盆收里面一点。","阳光一照挺像展览开幕的。"],celadon:["青瓷这版跟叶子是一个呼吸感，不用怎么挪花啦。","今天来店里看花的人顺便都在看海报。"],cobalt:["钴蓝底把白花衬得特别干净，傍晚肯定更好看。","东侧外墙这下有画册感了。"]},lines:{day:"书店转角这几盆刚换完水，光线正柔。",dusk:"傍晚收摊前最舍不得这阵风，花叶都在微微晃。",night:"晚上收了一批怕凉的小盆栽，剩下的陪灯箱一块吹风。",rain:"下雨挺好，街面洗得干干净净，我躲在书店檐下喘口气。",afterPoster:"东侧外墙那张新海报配色跟我这几盆花太搭了！",afterPosterByTheme:{te_orange:"信号橙特刊挂上以后，整条街角都精神起来了，我把陶土盆摆到了旁边呼应一下。",celadon:"青瓷草木版跟柠檬桉几乎是同色系，连路过的风都显得安静了。",cobalt:"夜海蓝晒那张特别衬白花，像把雨后的天色留在了东侧外墙上。"},waveReply:"嗨 Kuro！路过顺便闻闻花香呀。"}},{id:"lin",name:"林栖",role:"东谷工作室搭档",partner:"xu",walkSpeed:.86,stations:[{pos:[396.5,-26],yaw:1.65,task:"proof_table",dwell:[9,15],taskPosture:.55},{pos:[392,-28.2],yaw:2.35,task:"terrace_air",dwell:[8,13],taskPosture:.1}],shelter:[399.5,-24.5],pairLines:["许航，这批四色样张的网点很稳，我收进档案柜了。","下次印厂出专色橙的时候记得留两张。"],lines:{day:"Kuro，工作台已经开着了，30 个工位的 ASCII 屏都在跑。接了 FOLIO 委托随时上台。",dusk:"东谷玻璃幕墙开始反晚霞了，二楼连廊现在视野最好。",night:"晚上工作室暖灯一亮，从对街看过来像个小灯塔。",rain:"雨水敲在玻璃连廊上挺解压的，进来喝口热的再走？",inProgress:"沈老板那张东侧外墙海报的模板已经调到工作台了，进来挑个版本预览再确认吧。",afterPoster:"刚听说沈老板把你的新海报挂到东侧外墙了，整套延展我归档进东谷啦。",afterPosterByTheme:{te_orange:"信号橙特刊的打样和专色参数我已经归进东谷档案柜了，印刷网点挺干脆。",celadon:"青瓷草木版我留了两张素纸试印，折页那边应该挺满意这组灰绿。",cobalt:"夜海蓝晒的蓝图网格在工作台上看着就很扎实，已经同步存档了。"},waveReply:"回来啦？我在这边整理样张呢。"}},{id:"xu",name:"许航",role:"印厂湿油墨送样员",partner:"lin",walkSpeed:.9,stations:[{pos:[393.2,-29],yaw:1.5,task:"drop_proofs",dwell:[8,14],taskPosture:.45},{pos:[335.5,88],yaw:-1.8,task:"coffee_rest",dwell:[10,16],taskPosture:.1}],shelter:[337,91.5],pairLines:["林栖，这批刚下机的油墨还微潮，先平摊半小时。","好咧，顺路我去水谷买杯冰美式。"],lines:{day:"刚从印厂骑过来，先把湿油墨样张交到东谷，再去水谷咖啡歇口气。",dusk:"跑完最后一单，刚好赶上水谷的傍晚风。",night:"晚上骑车凉快，路灯一格格往后退挺舒服的。",rain:"样张都裹好防水牛皮纸啦，我在水谷屋檐下躲会儿雨。",waveReply:"Kuro！有急件随时喊我送。"}},{id:"gu",name:"顾姨",role:"安福老街街坊",partner:"hu",walkSpeed:.78,stations:[{pos:[20.2,-42.5],yaw:-1.6,task:"basket_rest",dwell:[9,15],taskPosture:.25},{pos:[12,-40.8],yaw:1.2,task:"street_stroll",dwell:[8,14],taskPosture:.1}],shelter:[26.5,-41],pairLines:["老胡，今天这筐蜜柑皮薄得很，我拎两斤回去。","回头晒干了陈皮还能泡茶呢。"],lines:{day:"刚从早市拐回来，这一段路晒着太阳走最惬意。",dusk:"家家户户准备晚饭咯，空气里都是葱油香。",night:"吃过饭出来消消食，街上灯亮得挺温柔。",rain:"出门记得带伞呀，砖地滑，走慢一点。",waveReply:"哟，Kuro 啊，今天忙啥呢？"}},{id:"hu",name:"老胡",role:"朝市鲜果摊主",partner:"gu",walkSpeed:.8,stations:[{pos:[14.8,-43.8],yaw:.35,task:"sort_crates",dwell:[9,16],taskPosture:.6},{pos:[18,-43.2],yaw:-.9,task:"check_awning",dwell:[8,13],taskPosture:.25}],shelter:[24.8,-41.8],pairLines:["顾姨，给你留了两颗熟透的，回去切开吃正好。","明早还有一批青提刚到。"],lines:{day:"清晨新摘的果子，水分足着呢！",dusk:"快收筐啦，剩几个品相好的给熟客留着。",night:"晚上凉快，拉个板凳在街边乘乘凉。",rain:"先把水果盖上油布，咱们顺便歇会脚聊聊天。",waveReply:"Kuro！路过拿个橘子吃不？"}},{id:"lu",name:"陆伯",role:"退休修表匠",walkSpeed:.72,stations:[{pos:[-61.5,9.5],yaw:.2,task:"watch_window",dwell:[11,18],taskPosture:.5},{pos:[-63.8,9.8],yaw:-.4,task:"door_pause",dwell:[10,15],taskPosture:.1}],shelter:[-60.5,8.8],lines:{day:"时格修表铺橱窗里那只老挂钟，走得比我还准。",dusk:"傍晚拆装小齿轮最考验眼力，刚好歇歇看看街景。",night:"听听滴答声，整条安福西街都静下来了。",rain:"潮天里发条得上得细心点，进来避避雨吧。",waveReply:"小 Kuro 啊，慢慢走不着急。"}},{id:"yuan",name:"圆圆",role:"放学画童",walkSpeed:.78,stations:[{pos:[-1.2,12.8],yaw:2.8,task:"sketchbook",dwell:[8,13],taskPosture:.6},{pos:[4.2,11.8],yaw:-2.2,task:"watch_cat",dwell:[8,14],taskPosture:.35}],shelter:[-2.8,9.2],lines:{day:"我今天在小本子上又画了两只睡懒觉的猫屁股！",dusk:"晚霞把猫耳朵染成橘黄色啦！",night:"妈妈说再在门口看五分钟露天电影就回家。",rain:"下雨了，团子肯定又躲到门檐底下啦。",waveReply:"Kuro 哥哥你看我新画的！"}}];function Si(s){return Math.atan2(Math.sin(s),Math.cos(s))}class Yx{constructor(e,t,n,i){this.scene=e,this.nav=t,this.toonRamp=n,this.bubbleRoot=document.createElement("div"),this.bubbleRoot.className="npc-bubbles",i.appendChild(this.bubbleRoot)}actors=[];bubbleEls=new Map;bubbleRoot;mountedIds=new Set;loadingIds=new Set;deferredPaused=!1;deferredQueue=[];deferredSpacingMs=220;deferredRunning=!1;activePosterTheme="default";activeCommissionDone=!1;linSendoffDone=!1;activeWaveResponderId=null;recentTalkTimer=0;lastTalkFocus=new P;microEventTimer=24;pairSessions=new Map([["shen:zhi",{aId:"shen",bId:"zhi",active:!1,phase:"approaching",turnTimer:0,speakerId:"shen",lineShown:!1,listenerNodded:!1,cooldown:14}],["lin:xu",{aId:"lin",bId:"xu",active:!1,phase:"approaching",turnTimer:0,speakerId:"lin",lineShown:!1,listenerNodded:!1,cooldown:12}],["gu:hu",{aId:"gu",bId:"hu",active:!1,phase:"approaching",turnTimer:0,speakerId:"gu",lineShown:!1,listenerNodded:!1,cooldown:16}]]);pairKeyFor(e,t){return e<t?`${e}:${t}`:`${t}:${e}`}setPosterTheme(e){e!==this.activePosterTheme&&(this.linSendoffDone=!1),this.activePosterTheme=e,this.activeCommissionDone=e!=="default"}async mountAll(){await this.mountSubset(na.map(e=>e.id))}async mountSubset(e,t,n){const i=na.filter(o=>e.includes(o.id)&&!this.mountedIds.has(o.id)&&!this.loadingIds.has(o.id));if(!i.length)return;for(const o of i)this.loadingIds.add(o.id);const r=[];if(await Promise.all(i.map(async o=>{try{const a=await Rx(o.id,this.toonRamp,n?.[o.id]);if(this.mountedIds.has(o.id))return;const l=o.stations[0],c=this.nav.sampleGroundHeight(l.pos[0],l.pos[1],0,2.5),u=new P(l.pos[0],c,l.pos[1]);a.root.position.copy(u),a.root.rotation.y=l.yaw,this.scene.add(a.root),this.actors.push({spec:o,vat:a,state:"station",pos:u,yaw:l.yaw,prevYaw:l.yaw,yawRateDeg:0,moveSpeed:0,actualSpeed:0,walkBlend:0,talkWeight:0,gestureWeight:0,nodWeight:0,taskWeight:l.taskPosture??0,headYaw:0,headPitch:0,gazeOffsetYaw:0,gazeTimer:2.5+Math.random()*2.5,stationIdx:0,dwellTimer:l.dwell[0]+Math.random()*(l.dwell[1]-l.dwell[0]),yieldTimer:0,nodTimer:0,ackCooldown:0,glanceTimer:0,playerNoticeState:"none",beatPhase:"idle",beatTimer:1.8+Math.random()*1.4,pairTimer:14+Math.random()*10,pairLineIdx:0,waveReplyTimer:0,pendingWaveTimer:0,waveCooldown:0,ambientText:"",ambientTimer:0,localFramePrev:0,crossingsAccum:0,crossingsPerSec:0});const d=document.createElement("div");d.className="npc-bubble",d.hidden=!0,this.bubbleRoot.appendChild(d),this.bubbleEls.set(o.id,d),this.mountedIds.add(o.id)}catch(a){console.warn(`[NPCSystem] failed loading ${o.id}`,a),t?.has(o.id)&&r.push(`${o.name} (${o.id})`)}finally{this.loadingIds.delete(o.id)}})),console.info(`[NPCSystem] mounted ${this.actors.length}/${na.length} VAT-analyzed NPCs`),r.length>0)throw new Error(`关键角色加载失败：${r.join("、")}`)}setDeferredPaused(e){this.deferredPaused=e,!e&&!this.deferredRunning&&this.deferredQueue.length>0&&this.pumpDeferred()}pumpDeferred(){if(this.deferredPaused||this.deferredQueue.length===0){this.deferredRunning=!1;return}this.deferredRunning=!0;const e=this.deferredQueue.shift();if(this.mountedIds.has(e)||this.loadingIds.has(e)){window.setTimeout(()=>this.pumpDeferred(),0);return}this.mountSubset([e]).finally(()=>{if(this.deferredPaused||this.deferredQueue.length===0){this.deferredRunning=!1;return}window.setTimeout(()=>this.pumpDeferred(),this.deferredSpacingMs)})}mountDeferred(e,t=220){this.deferredSpacingMs=t;for(const n of e)!this.mountedIds.has(n)&&!this.deferredQueue.includes(n)&&this.deferredQueue.push(n);!this.deferredPaused&&!this.deferredRunning&&this.pumpDeferred()}getAllVatMeshes(){const e=[];for(const t of this.actors)e.push(...t.vat.meshes);return e}getLine(e,t,n,i,r){if(i==="posted"&&r!=="default"){const o=e.spec.lines.afterPosterByTheme?.[r];if(o)return o;if(e.spec.lines.afterPoster)return e.spec.lines.afterPoster}return i==="in_progress"&&e.spec.lines.inProgress?e.spec.lines.inProgress:i==="declined"&&e.spec.lines.declined?e.spec.lines.declined:n==="rain"?e.spec.lines.rain:e.spec.lines[t]}onPlayerWave(e){if(this.activeWaveResponderId){const i=this.actors.find(r=>r.spec.id===this.activeWaveResponderId);if(i&&(i.pendingWaveTimer>0||i.waveReplyTimer>0))return;this.activeWaveResponderId=null}let t=null,n=1/0;for(const i of this.actors){if(i.waveCooldown>0||i.waveReplyTimer>0||i.pendingWaveTimer>0)continue;const r=Math.hypot(e.x-i.pos.x,e.z-i.pos.z);if(r>6.5)continue;const o=Math.sin(i.yaw),a=Math.cos(i.yaw);((r>.05?((e.x-i.pos.x)*o+(e.z-i.pos.z)*a)/r:1)>-.15||r<4.5)&&r<n&&(t=i,n=r)}t&&(t.pendingWaveTimer=.3+Math.random()*.12,t.waveCooldown=10,this.activeWaveResponderId=t.spec.id)}findNearest(e,t=3.6){let n=null,i=t;for(const r of this.actors){const o=Math.hypot(e.x-r.pos.x,e.z-r.pos.z);o<i&&(i=o,n=r)}return n}turnTowardCapped(e,t,n,i=3.6){const r=Si(t-e.yaw),o=Xx*n,a=Ge.clamp(r*Math.min(1,n*i),-o,o);return e.yaw=Si(e.yaw+a),e.vat.root.rotation.y=e.yaw,Math.abs(Si(t-e.yaw))}isPathBlocked(e,t,n,i){const r=(o,a,l)=>{const c=o-e.pos.x,u=a-e.pos.z,d=Math.hypot(c,u);return d<.05||d>l?!1:(c*t+u*n)/d>.35};if(r(i.x,i.z,1.45))return!0;for(const o of this.actors)if(o!==e&&r(o.pos.x,o.pos.z,1.35))return!0;return!1}advanceSteerTo(e,t,n,i,r){const o=t-e.pos.x,a=n-e.pos.z,l=Math.hypot(o,a);if(l<.24)return e.moveSpeed=Math.max(0,e.moveSpeed-2.4*r),"arrived";const c=o/l,u=a/l;if(this.isPathBlocked(e,c,u,i))return e.moveSpeed=Math.max(0,e.moveSpeed-2.6*r),"yield";const d=Math.atan2(c,u);if(this.turnTowardCapped(e,d,r,3.8)>.55)return e.moveSpeed=Math.max(0,e.moveSpeed-2.4*r),"turning";const f=Math.min(1,l/.85),m=e.spec.walkSpeed*Math.max(.32,f);e.moveSpeed<m?e.moveSpeed=Math.min(m,e.moveSpeed+1.6*r):e.moveSpeed=Math.max(m,e.moveSpeed-2.4*r);const _=Math.min(l,e.moveSpeed*r),p=e.pos.x+c*_,g=e.pos.z+u*_,x=this.nav.sampleGroundHeight(p,g,e.pos.y,.45);return e.pos.set(p,x,g),e.vat.root.position.copy(e.pos),"walking"}update(e,t,n,i,r,o=!1,a){const l=Math.max(e,.001),c=a?Math.hypot(a.x,a.z):0,u=a?t.x+a.x*.7:t.x,d=a?t.z+a.z*.7:t.z;if(!o&&i==="sunny"&&r===null&&(this.microEventTimer-=e,this.microEventTimer<=0)){this.microEventTimer=28+Math.random()*10;const h=this.actors.find(f=>f.spec.id==="zhi");h&&h.state==="station"&&h.ambientTimer<=0&&Math.hypot(t.x-h.pos.x,t.z-h.pos.z)<12&&(h.ambientText="给柠檬桉喷点水气。",h.ambientTimer=2.6,h.taskWeight=Math.max(h.taskWeight,.75))}if(r){const h=this.actors.find(f=>f.spec.id===r);h&&(this.lastTalkFocus.set((t.x+h.pos.x)*.5,0,(t.z+h.pos.z)*.5),this.recentTalkTimer=5)}else this.recentTalkTimer>0&&(this.recentTalkTimer=Math.max(0,this.recentTalkTimer-e));for(const h of this.pairSessions.values()){const f=this.actors.find(p=>p.spec.id===h.aId),m=this.actors.find(p=>p.spec.id===h.bId);if(!f||!m||i==="rain"||r!==null||this.recentTalkTimer>0){h.active=!1,h.phase="approaching";continue}const _=Math.hypot(f.pos.x-m.pos.x,f.pos.z-m.pos.z);if(_>6.2){h.active=!1,h.phase="approaching";continue}if(!h.active)h.cooldown-=e,h.cooldown<=0&&(h.active=!0,h.phase="approaching",h.turnTimer=0,h.speakerId=h.aId,h.lineShown=!1,h.listenerNodded=!1);else if(h.phase==="approaching"){const p=Math.abs(Si(Math.atan2(m.pos.x-f.pos.x,m.pos.z-f.pos.z)-f.yaw)),g=Math.abs(Si(Math.atan2(f.pos.x-m.pos.x,f.pos.z-m.pos.z)-m.yaw));_<=1.85&&p<.45&&g<.45&&(h.phase="speak_a",h.speakerId=h.aId,h.turnTimer=3.6,h.lineShown=!1,h.listenerNodded=!1)}else h.turnTimer-=e,h.turnTimer<=0&&(h.phase==="speak_a"?(h.phase="pause_ab",h.turnTimer=.55,h.speakerId=""):h.phase==="pause_ab"?(h.phase="speak_b",h.speakerId=h.bId,h.turnTimer=3.6,h.lineShown=!1,h.listenerNodded=!1):h.phase==="speak_b"?(h.phase="closing",h.turnTimer=.55,h.speakerId=""):(h.active=!1,h.phase="approaching",h.cooldown=26+Math.random()*12))}if(!o&&this.activeCommissionDone&&!this.linSendoffDone&&r===null&&!this.activeWaveResponderId&&c<.15){const h=this.actors.find(f=>f.spec.id==="lin");if(h&&Math.hypot(t.x-h.pos.x,t.z-h.pos.z)<7.5&&h.ambientTimer<=0&&h.waveReplyTimer<=0&&h.pendingWaveTimer<=0){const f=Math.sin(h.yaw),m=Math.cos(h.yaw),_=Math.max(.1,Math.hypot(t.x-h.pos.x,t.z-h.pos.z));if(((t.x-h.pos.x)*f+(t.z-h.pos.z)*m)/_>.1){this.linSendoffDone=!0,h.nodTimer=.65;const g=this.activePosterTheme!=="default"?h.spec.lines.afterPosterByTheme?.[this.activePosterTheme]:void 0;h.ambientText=g??"新版本我存档啦，回折页路过时看看挂上墙的样子。",h.ambientTimer=3.8}}}for(const h of this.actors){h.ambientTimer>0&&(h.ambientTimer-=e),h.pendingWaveTimer>0&&(h.pendingWaveTimer-=e,h.pendingWaveTimer<=0&&(h.pendingWaveTimer=0,h.waveReplyTimer=2.6,h.nodTimer=.65,h.ambientText=h.spec.lines.waveReply,h.ambientTimer=2.8)),h.waveReplyTimer>0&&(h.waveReplyTimer-=e,h.waveReplyTimer<=0&&this.activeWaveResponderId===h.spec.id&&(this.activeWaveResponderId=null)),h.waveCooldown>0&&(h.waveCooldown=Math.max(0,h.waveCooldown-e)),h.nodTimer>0&&(h.nodTimer-=e),h.ackCooldown>0&&(h.ackCooldown-=e),h.gazeTimer-=e,h.gazeTimer<=0&&(h.gazeTimer=2.6+Math.random()*2.4,h.gazeOffsetYaw=Math.random()<.35?(Math.random()-.5)*.24:0);const f=h.pos.x,m=h.pos.z;h.prevYaw=h.yaw;let _=0,p=0,g=h.nodTimer>0?Math.sin(h.nodTimer/.65*Math.PI):0,x=0,y=null;const M=Math.hypot(t.x-h.pos.x,t.z-h.pos.z),T=Math.sin(h.yaw),S=Math.cos(h.yaw),v=M>.05?((t.x-h.pos.x)*T+(t.z-h.pos.z)*S)/M:1;if(r===h.spec.id)h.state="converse",h.moveSpeed=Math.max(0,h.moveSpeed-3*e),this.turnTowardCapped(h,Math.atan2(t.x-h.pos.x,t.z-h.pos.z),e,6.5),y=new P(t.x,t.y+1.5,t.z),_=1,h.playerNoticeState="acknowledged",h.beatTimer-=e,h.beatTimer<=0&&(h.beatPhase==="speak"?(h.beatPhase="pause",h.beatTimer=1.6+Math.random()*1.2):(h.beatPhase="speak",h.beatTimer=1.35+Math.random()*.85)),h.beatPhase==="speak"&&(p=Math.sin(Math.min(1,h.beatTimer/1.35)*Math.PI)*.85);else if(i==="rain"){h.state="rain_shelter",h.beatPhase="idle";const[G,V]=h.spec.shelter;this.advanceSteerTo(h,G,V,t,e)==="arrived"&&(x=.2)}else{let G=!1;if(h.spec.partner){const V=this.pairSessions.get(this.pairKeyFor(h.spec.id,h.spec.partner)),K=this.actors.find(ee=>ee.spec.id===h.spec.partner);if(V?.active&&K){const ee=Math.hypot(K.pos.x-h.pos.x,K.pos.z-h.pos.z);if(G=!0,h.state="chat_pair",V.phase==="approaching"&&ee>1.8)this.advanceSteerTo(h,K.pos.x,K.pos.z,t,e),y=new P(K.pos.x,K.pos.y+K.vat.eyeHeightM,K.pos.z);else{h.moveSpeed=Math.max(0,h.moveSpeed-2.6*e);const X=h.spec.id.charCodeAt(0)%5;this.turnTowardCapped(h,Math.atan2(K.pos.x-h.pos.x,K.pos.z-h.pos.z),e,2.8+X*.35),y=new P(K.pos.x,K.pos.y+K.vat.eyeHeightM,K.pos.z),_=1;const te=V.phase==="speak_a"||V.phase==="speak_b",oe=te&&V.speakerId===h.spec.id;if(h.beatPhase=te?oe?"speak":"listen":"pause",oe){const le=1-Math.max(0,V.turnTimer)/3.6;if(p=le>.12&&le<.8?Math.sin((le-.12)/.68*Math.PI)*.78:0,!V.lineShown&&!o&&M<16){V.lineShown=!0;const ae=this.activePosterTheme!=="default"&&h.spec.pairLinesByTheme?.[this.activePosterTheme]?h.spec.pairLinesByTheme[this.activePosterTheme]:h.spec.pairLines;ae?.length&&(h.ambientText=ae[h.pairLineIdx%ae.length],h.pairLineIdx++,h.ambientTimer=3.5)}}else if(te){const le=1-Math.max(0,V.turnTimer)/3.6;p=0,le>.62&&le<.86&&!V.listenerNodded&&h.nodTimer<=0&&(V.listenerNodded=!0,h.nodTimer=.6)}else p=0}}}if(!G)if(h.beatPhase="idle",h.pendingWaveTimer>0||h.waveReplyTimer>0)y=new P(t.x,t.y+1.5,t.z),this.turnTowardCapped(h,Math.atan2(t.x-h.pos.x,t.z-h.pos.z),e,3.2),h.moveSpeed=Math.max(0,h.moveSpeed-2.6*e),h.waveReplyTimer>0&&(p=Math.sin(Math.min(1,h.waveReplyTimer/2.6)*Math.PI)*.68);else{M<3.4&&v>-.2&&h.ackCooldown<=0&&h.playerNoticeState!=="acknowledged"?(h.playerNoticeState==="none"&&(h.playerNoticeState="glance",h.glanceTimer=1.2),h.glanceTimer-=e,y=new P(t.x,t.y+1.5,t.z),h.glanceTimer<=0&&(h.playerNoticeState="acknowledged",h.ackCooldown=30+Math.random()*10,M<2.9&&h.dwellTimer>0&&(h.nodTimer=.65))):M>5&&h.playerNoticeState!=="none"&&(h.playerNoticeState="none");const V=h.spec.stations[h.stationIdx],K=Math.hypot(u-h.pos.x,d-h.pos.z);if(!y&&c>.45&&M<4.2&&v>-.3&&(y=new P(t.x,t.y+1.5,t.z)),h.dwellTimer>0)h.state="station",h.dwellTimer-=e,h.moveSpeed=Math.max(0,h.moveSpeed-2.4*e),this.turnTowardCapped(h,V.yaw,e,2.2),x=V.taskPosture??0;else if(c>.45&&K<1.35)h.state="yield",h.moveSpeed=Math.max(0,h.moveSpeed-2.6*e),y=new P(t.x,t.y+1.5,t.z);else{const ee=Math.hypot(h.pos.x-this.lastTalkFocus.x,h.pos.z-this.lastTalkFocus.z);if((r!==null||this.recentTalkTimer>0)&&ee<4.2)h.state="yield",h.moveSpeed=Math.max(0,h.moveSpeed-2.6*e),h.yieldTimer=0;else{const X=this.advanceSteerTo(h,V.pos[0],V.pos[1],t,e);if(X==="arrived"){h.state="station",h.stationIdx=(h.stationIdx+1)%h.spec.stations.length;const te=h.spec.stations[h.stationIdx];h.dwellTimer=te.dwell[0]+Math.random()*(te.dwell[1]-te.dwell[0]),h.yieldTimer=0}else X==="yield"?(h.state="yield",h.yieldTimer+=e,M<2.4&&(y=new P(t.x,t.y+1.5,t.z)),h.yieldTimer>3.5&&(h.stationIdx=(h.stationIdx+1)%h.spec.stations.length,h.yieldTimer=0,h.dwellTimer=3+Math.random()*2)):(h.state="walk",h.yieldTimer=0)}}}}const b=Math.hypot(h.pos.x-f,h.pos.z-m),F=b/l;h.actualSpeed+=(F-h.actualSpeed)*Math.min(1,e*8);const C=Si(h.yaw-h.prevYaw),I=Math.abs(C)/l,W=b<.005&&I>.55?Math.min(.42,I*.25):0,$=Math.max(Ge.clamp(h.actualSpeed/.34,0,1),W);h.walkBlend+=($-h.walkBlend)*Math.min(1,e*6.5),h.talkWeight+=(_-h.talkWeight)*Math.min(1,e*5),h.gestureWeight+=(p-h.gestureWeight)*Math.min(1,e*6),h.nodWeight+=(g-h.nodWeight)*Math.min(1,e*9),h.taskWeight+=(x-h.taskWeight)*Math.min(1,e*2.5),h.yawRateDeg=+Ge.radToDeg(C/l).toFixed(1);let L=0,O=0;if(y){const G=y.x-h.pos.x,V=y.z-h.pos.z,K=Math.max(.4,Math.hypot(G,V)),ee=Si(Math.atan2(G,V)-h.yaw-h.vat.headYawBiasRad),X=r===h.spec.id?0:h.gazeOffsetYaw;L=Ge.clamp(ee+X,-.68,.68);const te=y.y-(h.pos.y+h.vat.eyeHeightM);O=Ge.clamp(-Math.atan2(te,K),-.34,.34)}else L=h.gazeOffsetYaw;h.headYaw+=(L-h.headYaw)*Math.min(1,e*5.2),h.headPitch+=(O-h.headPitch)*Math.min(1,e*5.2),h.vat.setSpeedBlend(h.walkBlend),h.vat.setTalkWeight(h.talkWeight),h.vat.setBehaviorWeights(h.gestureWeight,h.nodWeight,h.taskWeight),h.vat.setEyeline(h.headYaw,h.headPitch);const D=b<.005&&I>.55?Math.abs(C)*.26:0;h.vat.advanceByDistance(e,b+D);const k=h.vat.getLocalFrame(),U=(k-h.localFramePrev+h.vat.loopLen)%h.vat.loopLen;h.localFramePrev=k;const H=U/Math.max(1,h.vat.loopLen)*4/l;h.crossingsPerSec+=(H-h.crossingsPerSec)*Math.min(1,e*6)}for(const h of this.actors){const f=this.bubbleEls.get(h.spec.id);if(!f)continue;if(o){f.hidden=!0;continue}if(!(h.ambientTimer>0&&h.ambientText&&r!==h.spec.id&&Math.hypot(t.x-h.pos.x,t.z-h.pos.z)<22)){f.hidden=!0;continue}const _=h.pos.clone().add(new P(0,h.vat.meta.height_m+.34,0)).project(n);_.z<1&&_.x>-.95&&_.x<.95&&_.y>-.9&&_.y<.95?(f.hidden=!1,f.style.transform=`translate(${Math.round((_.x*.5+.5)*innerWidth)}px, ${Math.round((-_.y*.5+.5)*innerHeight)}px) translate(-50%, -100%)`,f.innerHTML=`<strong>${h.spec.name}</strong>${h.ambientText}`):f.hidden=!0}}}const ku=[[74.89,42.53,77,43.37,"CL-07 cart"],[81.79,40.02,85.04,41.99,"CL-07 south seats"],[81.79,36.41,85.04,38.6,"CL-07 north seats"],[87.89,36.1,88.16,42.3,"CL-07 screen"],[87.43,35.44,87.94,35.89,"CL-07 speaker"],[87.43,42.47,87.94,42.98,"CL-07 speaker"]];for(const s of[79.29,82.35,86.18])for(const e of[35.02,43.14])ku.push([s-.2,e-.2,s+.2,e+.2,"CL-07 mast"]);function qx(s,e){const t=s.find(n=>n.id==="cinema");t&&(t.pos=[78,0,45.5],t.yaw=2.35,e.cinema_seat=[82.35,0,39.2])}class Kx{constructor(e){this.camera=e}active=!1;previousZoom=1;enter(){this.previousZoom=this.camera.zoom,this.active=!0}exit(){this.active&&(this.active=!1,this.camera.zoom=this.previousZoom,this.camera.updateProjectionMatrix())}update(){const e=this.camera;e.position.set(81.93,2.976,39.2),e.lookAt(87.973,2.976,39.2);const t=Math.min(.79,e.aspect*.62);e.zoom!==t&&(e.zoom=t,e.updateProjectionMatrix())}}const vh=new as;class xh{constructor(e,t,n){this.scene=e,this.nav=t,this.mats=n}vehicles=[];allEntries=[];moving=[];fleetMeta={};fleetMetaPromise=null;mountedIds=new Set;loadingIds=new Set;deferredPaused=!1;deferredQueue=[];deferredSpacingMs=260;deferredRunning=!1;static preloadVehicleAssets(e){const t=ls(ct("/assets/vehicles/fleet_meta.json")).catch(()=>({})),n={};for(const i of e)n[i]=Ri(vh,ct(`/assets/vehicles/${i}.glb`));return{meta:t,gltfs:n}}async loadVehicle(e,t){const n=await(t??Ri(vh,ct(`/assets/vehicles/${e}.glb`))),i=new Jt;i.name=`VEH_${e}`;const r=n.scene;this.mats.apply(r,{role:"prop",castShadow:!0,receiveShadow:!0}),r.updateMatrixWorld(!0);const o=this.fleetMeta[e];if(o&&typeof o.wheel_min_y=="number")r.position.y=-o.wheel_min_y;else{const l=new sn().setFromObject(r);isFinite(l.min.y)&&(r.position.y-=l.min.y)}i.add(r),this.scene.add(i),this.vehicles.push(i);const a={id:e,root:i,halfL:o?.half_l??1.2,halfW:o?.half_w??.72,lastY:0};return this.allEntries.push(a),a}groundFourWheels(e,t,n,i){const r=Math.sin(i),o=Math.cos(i),a=r,l=o,c=o,u=-r,d=e.lastY,h=.35,f=(F,C)=>{const I=this.nav.sampleGroundHeight(F,C,d,h);return Math.abs(I-d)>.65?d:I},m=f(t+a*e.halfL-c*e.halfW,n+l*e.halfL-u*e.halfW),_=f(t+a*e.halfL+c*e.halfW,n+l*e.halfL+u*e.halfW),p=f(t-a*e.halfL-c*e.halfW,n-l*e.halfL-u*e.halfW),g=f(t-a*e.halfL+c*e.halfW,n-l*e.halfL+u*e.halfW),x=(m+_+p+g)*.25,y=(m+_)*.5,M=(p+g)*.5,T=(m+p)*.5,S=(_+g)*.5,v=Ge.clamp(-Math.atan2(y-M,Math.max(.5,e.halfL*2)),-.18,.18),b=Ge.clamp(Math.atan2(S-T,Math.max(.4,e.halfW*2)),-.14,.14);e.lastY=x,e.root.position.set(t,x,n),e.root.rotation.order="YXZ",e.root.rotation.set(v,i,b)}ensureFleetMeta(){return this.fleetMetaPromise||(this.fleetMetaPromise=ls(ct("/assets/vehicles/fleet_meta.json")).then(e=>{this.fleetMeta=e}).catch(()=>{this.fleetMeta={}})),this.fleetMetaPromise}setupVehicleBehavior(e,t){if(e==="LOOP-BUS-36"){this.registerMover(t,[[379,-24],[310,-18],[210,2],[100,14],[12,16],[-58,15],[-70,22],[12,22],[100,20],[210,8],[310,-12],[379,-18]],6.2,[0,4],!0);return}if(e==="T1"){this.registerMover(t,[[40,18],[160,14],[280,-4],[360,-18],[360,-25],[260,-10],[120,12],[40,12]],5.5,[],!1);return}if(e==="POD-01"){this.registerMover(t,[[336,70],[336,20],[344,-18],[352,-18],[344,20],[344,70]],4.4,[],!1);return}const i={Wuling:[330,82,.08],"SHARE-M":[22,-49.5,Math.PI*.52],"CARGO-K":[-56,15.8,-.05],"VAN-MINI":[66,44.5,.4]}[e];if(i){const[r,o,a]=i;t.lastY=this.nav.sampleGroundHeight(r,o,0,.35),this.groundFourWheels(t,r,o,a)}}async mountAll(){await this.mountSubset(["LOOP-BUS-36","T1","Wuling","POD-01","SHARE-M","CARGO-K","VAN-MINI"])}async mountSubset(e,t){t?(this.fleetMeta=await t.meta,this.fleetMetaPromise||(this.fleetMetaPromise=Promise.resolve())):await this.ensureFleetMeta();const n=e.filter(i=>!this.mountedIds.has(i)&&!this.loadingIds.has(i));if(n.length){for(const i of n)this.loadingIds.add(i);await Promise.all(n.map(async i=>{try{const r=await this.loadVehicle(i,t?.gltfs[i]);if(this.mountedIds.has(i))return;this.setupVehicleBehavior(i,r),this.mountedIds.add(i)}catch(r){console.warn(`[TrafficSystem] failed loading ${i}`,r)}finally{this.loadingIds.delete(i)}}))}}setDeferredPaused(e){this.deferredPaused=e,!e&&!this.deferredRunning&&this.deferredQueue.length>0&&this.pumpDeferred()}pumpDeferred(){if(this.deferredPaused||this.deferredQueue.length===0){this.deferredRunning=!1;return}this.deferredRunning=!0;const e=this.deferredQueue.shift();if(this.mountedIds.has(e)||this.loadingIds.has(e)){window.setTimeout(()=>this.pumpDeferred(),0);return}this.mountSubset([e]).finally(()=>{if(this.deferredPaused||this.deferredQueue.length===0){this.deferredRunning=!1;return}window.setTimeout(()=>this.pumpDeferred(),this.deferredSpacingMs)})}mountDeferred(e,t=260){this.deferredSpacingMs=t;for(const n of e)!this.mountedIds.has(n)&&!this.deferredQueue.includes(n)&&this.deferredQueue.push(n);!this.deferredPaused&&!this.deferredRunning&&this.pumpDeferred()}registerMover(e,t,n,i,r){const o=[0];let a=0;for(let c=1;c<t.length;c++)a+=Math.hypot(t[c][0]-t[c-1][0],t[c][1]-t[c-1][1]),o.push(a);a+=Math.hypot(t[0][0]-t[t.length-1][0],t[0][1]-t[t.length-1][1]),e.lastY=this.nav.sampleGroundHeight(t[0][0],t[0][1],0,.35);const l=Math.atan2(t[1][0]-t[0][0],t[1][1]-t[0][1]);this.groundFourWheels(e,t[0][0],t[0][1],l),this.moving.push({...e,path:t,dist:0,totalLen:a,cumLen:o,speed:n,baseSpeed:n,stops:i.map(c=>o[c]??0),pauseTimer:0,isBus:r})}getWheelContactReport(){const e=new P;return this.allEntries.map(t=>{t.root.updateMatrixWorld(!0);const n={FL:[-t.halfW,0,t.halfL],FR:[t.halfW,0,t.halfL],RL:[-t.halfW,0,-t.halfL],RR:[t.halfW,0,-t.halfL]},i={};let r=0;for(const[o,[a,l,c]]of Object.entries(n)){e.set(a,l,c).applyMatrix4(t.root.matrixWorld);const u=this.nav.sampleGroundHeight(e.x,e.z,e.y,.5),d=Math.abs(e.y-u);d>r&&(r=d),i[o]={y:+e.y.toFixed(4),groundY:+u.toFixed(4),gap_m:+d.toFixed(4)}}return{id:t.id,pitchDeg:+Ge.radToDeg(t.root.rotation.x).toFixed(2),rollDeg:+Ge.radToDeg(t.root.rotation.z).toFixed(2),wheels:i,maxWheelGap_m:+r.toFixed(4)}})}update(e,t){for(const n of this.moving){if(n.pauseTimer>0){n.pauseTimer-=e;continue}const i=Math.hypot(t.x-n.root.position.x,t.z-n.root.position.z),r=i<5.5?0:i<9?.45:1,o=n.dist;n.dist=(n.dist+n.baseSpeed*r*e)%n.totalLen;for(const g of n.stops)if(o<g&&n.dist>=g||o>n.dist&&(g===0||g>o)){n.pauseTimer=4.5,n.dist=g;break}const a=n.path.length;let l=0;for(;l<a-1&&n.cumLen[l+1]<n.dist;)l++;const c=n.path[l],u=n.path[(l+1)%a],d=n.cumLen[l],h=Math.max(.01,Math.hypot(u[0]-c[0],u[1]-c[1])),f=Math.max(0,Math.min(1,(n.dist-d)/h)),m=c[0]+(u[0]-c[0])*f,_=c[1]+(u[1]-c[1])*f,p=Math.atan2(u[0]-c[0],u[1]-c[1]);this.groundFourWheels(n,m,_,p)}}}const $x=[{id:"props13",url:ct("/assets/world/props13.glb"),centers:[[-49.778,-.456],[58.63,-17.27],[75.37,-26.262],[540.43,105.572]],loadRadius:48,unloadRadius:70,role:"architecture"},{id:"lakeBase",url:ct("/assets/world/lakeBase.glb"),centers:[[35,400]],loadRadius:243,unloadRadius:275,role:"terrain"},{id:"props14",url:ct("/assets/world/props14.glb"),centers:[[103.21,538.927],[186.539,321.802],[36.918,249.57],[-122.031,376.082]],loadRadius:56,unloadRadius:80,role:"architecture"},{id:"district_anfu_folio",url:ct("/assets/world/district_anfu_folio.glb"),centers:[[29.6,-43.6]],loadRadius:245,unloadRadius:310,keepLoaded:!0,role:"architecture"},{id:"district_anfu_rest",url:ct("/assets/world/district_anfu_rest.glb"),centers:[[10,-10]],loadRadius:245,unloadRadius:310,staggerRevealPerFrame:16,role:"architecture"},{id:"terrain_roads_studio",url:ct("/assets/world/terrain_roads_studio.glb"),centers:[[400,-35]],loadRadius:260,unloadRadius:340,keepLoaded:!0,isTerrain:!0,role:"terrain"},{id:"terrain_roads_other",url:ct("/assets/world/terrain_roads_other.glb"),centers:[[185,0]],loadRadius:600,unloadRadius:900,keepLoaded:!0,isTerrain:!0,role:"terrain"},{id:"district_cinema",url:ct("/assets/world/district_cinema.glb"),centers:[[78,42]],loadRadius:96,unloadRadius:155,role:"architecture"},{id:"district_donggu_studio",url:ct("/assets/world/district_donggu_studio.glb"),centers:[[395,-25],[290,0]],loadRadius:235,unloadRadius:300,role:"architecture"},{id:"district_donggu_rest",url:ct("/assets/world/district_donggu_rest.glb"),centers:[[340,92]],loadRadius:190,unloadRadius:255,role:"architecture"},{id:"district_suiji",url:ct("/assets/world/district_suiji.glb"),centers:[[340,92]],loadRadius:210,unloadRadius:275,role:"architecture"},{id:"interiors_home",url:ct("/assets/world/interiors_home.glb"),centers:[[-9,-1]],loadRadius:42,unloadRadius:95,role:"interior"},{id:"interiors_studio",url:ct("/assets/world/interiors_studio.glb"),centers:[[406,-38]],loadRadius:112,unloadRadius:132,role:"interior"}];function Zx(s){const e=new Set,t=new Set;s.traverse(n=>{if(n instanceof dt){n.geometry&&!e.has(n.geometry)&&(e.add(n.geometry),n.geometry.dispose());const i=Array.isArray(n.material)?n.material:[n.material];for(const r of i)if(r&&!t.has(r)){t.add(r);const o=r;o.map&&o.map.isTexture&&!o.map.name.startsWith("SHARED")&&!(o.map instanceof Wa)&&!(o.map instanceof Rl)&&o.map.dispose(),r.dispose()}}})}async function Cs(s,e,t=3,n="high",i){return Ri(s,e,t,n,i)}class oo{constructor(e,t,n){this.scene=e,this.mats=t,this.renderer=n;for(const i of $x)this.chunks.set(i.id,{spec:i,status:"idle",scene:null,meshes:[],solidMeshes:[],promise:null,farSeconds:0,retries:0,revealedCount:0})}loader=new as;chunks=new Map;pinnedChunks=new Set;foliageCells=[];trunkPositions=[];collisionMeshCache=[];wallMeshCache=[];solidWallMeshCache=[];homeInteriorMeshes=[];studioInteriorMeshes=[];homePendingTextures=[];studioPendingTextures=[];homeRevealedCount=0;studioRevealedCount=0;uploadFrameToggle=0;outdoorChunkKey="";collisionDirty=!0;navStudioPromise=null;navStudioLoaded=!1;navStudioStatus="idle";navStudioRetries=0;navOtherPromise=null;navOtherLoaded=!1;navOtherStatus="idle";navOtherRetries=0;rootShadowMesh=null;rootShadowDirty=!1;rootShadowCount=0;roadTreeCandidates=[];bgAbortControllers=new Map;studioPriorityMode=!1;foliageFarPromise=null;foliageFarLoaded=!1;foliageCellGroups=new Map;foliageInstMap={};deferredBgIds=new Set(["district_anfu_rest","terrain_roads_other","props13"]);studioEssentialIds=new Set(["district_anfu_folio","district_donggu_studio","terrain_roads_studio","interiors_studio"]);bgUnlocked=!1;_lookahead=new P;collisionVersion=0;outdoorCollisionVersion=0;isNavStudioLoaded(){return this.navStudioLoaded}isNavOtherLoaded(){return this.navOtherLoaded}isNavRestLoaded(){return this.navOtherLoaded}setStudioPriorityMode(e){this.studioPriorityMode=e}abortBackgroundFetches(){for(const[e,t]of this.bgAbortControllers.entries())this.pinnedChunks.has(e)||this.studioEssentialIds.has(e)||(t.abort(),this.bgAbortControllers.delete(e))}unlockBackgroundStreaming(){this.bgUnlocked=!0}isBackgroundUnlocked(){return this.bgUnlocked}ensureNavStudio(e,t="high",n=!1){return this.navStudioLoaded?Promise.resolve(!0):this.navStudioPromise?this.navStudioPromise:(n&&this.navStudioStatus==="error"&&(this.navStudioRetries=0),this.navStudioStatus="loading",this.navStudioPromise=Cs(this.loader,ct("/assets/world/walkable_nav_studio.glb"),3,t).then(i=>(e.addWalkable(i.scene),this.navStudioLoaded=!0,this.navStudioStatus="loaded",this.rootShadowDirty=!0,!0)).catch(i=>(!!(i&&typeof i=="object"&&i.name==="AbortError")?this.navStudioStatus="idle":(console.error("[WorldStreamer] failed loading walkable_nav_studio:",i),this.navStudioStatus="error",this.navStudioRetries++),this.navStudioPromise=null,!1)),this.navStudioPromise)}ensureNavOther(e,t="low",n=!1){if(this.navOtherLoaded)return Promise.resolve(!0);if(this.navOtherPromise)return this.navOtherPromise;n&&this.navOtherStatus==="error"&&(this.navOtherRetries=0),this.navOtherStatus="loading";const i=t==="low"?new AbortController:void 0;return i&&this.bgAbortControllers.set("__nav_other__",i),this.navOtherPromise=Cs(this.loader,ct("/assets/world/walkable_nav_other.glb"),3,t,i?.signal).then(r=>(this.bgAbortControllers.delete("__nav_other__"),e.addWalkable(r.scene),this.navOtherLoaded=!0,this.navOtherStatus="loaded",this.rootShadowDirty=!0,!0)).catch(r=>(this.bgAbortControllers.delete("__nav_other__"),!!(r&&typeof r=="object"&&r.name==="AbortError")?this.navOtherStatus="idle":(console.error("[WorldStreamer] failed loading walkable_nav_other:",r),this.navOtherStatus="error",this.navOtherRetries++),this.navOtherPromise=null,!1)),this.navOtherPromise}getPointReadiness(e,t){if(t>180){const f=this.isLoaded("lakeBase"),m=this.chunks.get("lakeBase")?.status,_=f?[]:["lakeBase"];return{ready:f,loading:!f&&m==="loading",failed:!f&&m==="error",missing:_,needNavStudio:!1,needNavOther:!1,missingChunks:_}}const n=e>=-19.5&&e<=91.5&&t>=-88.5&&t<=-5.5,i=e>=326&&e<=474&&t>=-104&&t<=34,r=e>=324&&e<=476&&t>=-106&&t<=36,o=r&&!this.navStudioLoaded,a=!n&&!i&&!this.navOtherLoaded,l=[],c=f=>{!this.isLoaded(f)&&!l.includes(f)&&l.push(f)};if(r&&(c("terrain_roads_studio"),c("district_donggu_studio")),!n&&!i&&c("terrain_roads_other"),(e<-12||t>-16)&&e>=-115&&e<=125&&t>=-95&&t<=125&&c("district_anfu_rest"),e>=55&&e<=105&&t>=20&&t<=65&&c("district_cinema"),e>=285&&e<=415&&t>=38&&t<=145&&(c("district_donggu_rest"),c("district_suiji")),(e<5||t>-24)&&e<125&&t<125&&this.isLoaded("district_anfu_rest")){const f=this.chunks.get("district_anfu_rest");f&&f.revealedCount<f.meshes.length&&this.revealChunkImmediate("district_anfu_rest")}const u=[];o&&u.push("walkable_nav_studio"),a&&u.push("walkable_nav_other"),u.push(...l);const d=o&&this.navStudioStatus==="loading"||a&&this.navOtherStatus==="loading"||l.some(f=>this.chunks.get(f)?.status==="loading"),h=!d&&(o&&this.navStudioStatus==="error"||a&&this.navOtherStatus==="error"||l.some(f=>this.chunks.get(f)?.status==="error"));return{ready:!o&&!a&&l.length===0,loading:d,failed:h,missing:u,needNavStudio:o,needNavOther:a,missingChunks:l}}ensurePointReady(e,t,n,i=!1){const r=this.getPointReadiness(t,n);r.needNavStudio&&(i||this.navStudioStatus==="idle"||this.navStudioStatus==="error"&&this.navStudioRetries<2)&&this.ensureNavStudio(e,"high",i).catch(()=>{}),r.needNavOther&&(this.setStudioPriorityMode(!1),(i||this.navOtherStatus==="idle"||this.navOtherStatus==="error"&&this.navOtherRetries<2)&&this.ensureNavOther(e,"high",i).catch(()=>{}));for(const o of r.missingChunks){o==="district_anfu_rest"&&(this.bgUnlocked=!0),this.studioEssentialIds.has(o)||this.setStudioPriorityMode(!1);const a=this.chunks.get(o);a&&(i||a.status==="idle"||a.status==="error"&&a.retries<3)&&this.ensureChunk(o,i,"high").catch(()=>{})}}prefetchAdjoining(e,t,n,i,r){if(this.rootShadowDirty&&this.navOtherLoaded&&this.navStudioLoaded&&this.rebuildRoadRootShadows(e),r!==null)return;const o=i?Math.hypot(i.x,i.z):0,a=o>.25,l=[{x:t.x,z:t.z}];if(i&&o>.1){const h=Math.max(-75,Math.min(75,i.x*10)),f=Math.max(-75,Math.min(75,i.z*10));l.push({x:t.x+h,z:t.z+f})}if(a&&n){const h=Math.hypot(n.x,n.z);h>.05&&l.push({x:t.x+n.x/h*65,z:t.z+n.z/h*65})}l.some(h=>h.x>=220&&h.z>=-125&&h.z<=65)&&(!this.navStudioLoaded&&this.navStudioStatus==="idle"&&this.ensureNavStudio(e,"high").catch(()=>{}),this.chunks.get("terrain_roads_studio")?.status==="idle"&&this.ensureChunk("terrain_roads_studio",!1,"high").catch(()=>{}),this.chunks.get("district_donggu_studio")?.status==="idle"&&this.ensureChunk("district_donggu_studio",!1,"high").catch(()=>{}));const u=Math.hypot(t.x-29.6,t.z+43.6)>10&&t.x<325,d=t.x>=300&&(t.x<378||t.z>5||t.x<402&&((i?.x??0)<-.25||a&&(n?.x??0)<-.35)||l.some(h=>h.x<342||h.z>18));(u||d)&&(this.setStudioPriorityMode(!1),!this.navOtherLoaded&&this.navOtherStatus==="idle"&&this.ensureNavOther(e,"high").catch(()=>{}),this.chunks.get("terrain_roads_other")?.status==="idle"&&this.ensureChunk("terrain_roads_other",!1,"high").catch(()=>{}),this.ensureFoliageFar(e).catch(()=>{}),(t.z>5||l.some(h=>h.z>18))&&(this.chunks.get("district_donggu_rest")?.status==="idle"&&this.ensureChunk("district_donggu_rest",!1,"high").catch(()=>{}),this.chunks.get("district_suiji")?.status==="idle"&&this.ensureChunk("district_suiji",!1,"high").catch(()=>{}))),(t.x<18||t.z>-31||t.x<145&&t.x>80&&(i?.x??0)<-.25)&&(this.unlockBackgroundStreaming(),this.chunks.get("district_anfu_rest")?.status==="idle"&&this.ensureChunk("district_anfu_rest",!1,"high").catch(()=>{}))}ensureNavRest(e,t="low"){return this.ensureNavOther(e,t)}revealChunkImmediate(e){const t=this.chunks.get(e);if(!(!t||!t.scene)){t.scene.visible=!0;for(let n=0;n<t.meshes.length;n++)t.meshes[n].visible=!0;t.revealedCount=t.meshes.length,this.collisionDirty=!0}}evalChunkRadii(e,t){let n=!1,i=!1;for(const r of t.centers){const o=r[0],a=r[1],l=r.length>=4?r[2]:t.loadRadius,c=r.length>=4?r[3]:t.unloadRadius,u=Math.hypot(e.x-o,e.z-a);u<=l&&(n=!0),u<=c&&(i=!0)}return{shouldLoad:n,shouldUnload:!i}}collectUniqueTextures(e){const t=new Set,n=[];for(let i=0;i<e.length;i++){const r=e[i].material,o=Array.isArray(r)?r:[r];for(let a=0;a<o.length;a++){const l=o[a]?.map;l&&!t.has(l)&&(t.add(l),n.push(l))}}return n}stepTextureQueue(e,t=10){if(!this.renderer||e.length===0)return!1;const n=performance.now();let i=0;for(;e.length>0&&i<3;){const r=e.shift();if(this.renderer.initTexture(r),i++,(r.image?.width??0)>=2048||performance.now()-n>=t)break}return i>0}async warmZone(e,t){const n=e==="studio"?this.studioPendingTextures:this.homePendingTextures;for(;n.length>0&&!t();)this.stepTextureQueue(n,14),await new Promise(i=>requestAnimationFrame(i))}revealZoneImmediate(e){const t=e==="studio";for(let n=0;n<this.studioInteriorMeshes.length;n++)this.studioInteriorMeshes[n].visible=t;this.studioRevealedCount=t?this.studioInteriorMeshes.length:0;for(let n=0;n<this.homeInteriorMeshes.length;n++)this.homeInteriorMeshes[n].visible=!t;this.homeRevealedCount=t?0:this.homeInteriorMeshes.length}getInteriorWarmupStats(){let e=0,t=0;for(let n=0;n<this.studioInteriorMeshes.length;n++)this.studioInteriorMeshes[n].visible&&e++;for(let n=0;n<this.homeInteriorMeshes.length;n++)this.homeInteriorMeshes[n].visible&&t++;return{studioPendingTex:this.studioPendingTextures.length,homePendingTex:this.homePendingTextures.length,studioVis:e,studioTotal:this.studioInteriorMeshes.length,homeVis:t,homeTotal:this.homeInteriorMeshes.length}}setPinnedChunks(e){this.pinnedChunks.clear();for(const t of e)this.pinnedChunks.add(t)}isLoaded(e){const t=this.chunks.get(e);return t?.status==="loaded"&&!!t.scene}forceVisible(e){let t=!1;for(const n of e){const i=this.chunks.get(n);i?.scene&&!i.scene.visible&&(i.scene.visible=!0,t=!0)}t&&(this.collisionDirty=!0)}async ensureChunk(e,t=!1,n){const i=this.chunks.get(e);if(!i)return null;if(i.status==="loaded"&&i.scene)return i.scene.visible||(i.scene.visible=!0,this.collisionDirty=!0),i.scene;if(i.promise)return i.promise;t&&i.status==="error"&&(i.retries=0),i.status="loading",i.farSeconds=0;const r=n==="high"||!n&&(this.studioEssentialIds.has(i.spec.id)||this.pinnedChunks.has(i.spec.id)),o=n??(r?"high":"low"),a=r?void 0:new AbortController;return a&&this.bgAbortControllers.set(e,a),i.promise=Cs(this.loader,i.spec.url,3,o,a?.signal).then(l=>{const c=l.scene;c.name=`CHUNK_${e}`,i.spec.isTerrain?this.mats.apply(c,{isTerrain:!0,role:i.spec.role??"terrain",castShadow:!1,receiveShadow:!0}):this.mats.apply(c,{role:i.spec.role??"architecture",castShadow:!0,receiveShadow:!0});const u=[],d=[];c.traverse(h=>{h instanceof dt&&(h.frustumCulled=!0,h.geometry&&!h.geometry.boundingSphere&&h.geometry.computeBoundingSphere(),u.push(h),i.spec.isTerrain||(Array.isArray(h.material)?h.material:[h.material]).some(_=>_ instanceof dn)||d.push(h))}),this.scene.add(c),c.updateMatrixWorld(!0);for(let h=0;h<u.length;h++){const f=u[h];f.geometry.boundingBox||f.geometry.computeBoundingBox(),f.geometry.boundingBox&&(f.userData.worldBox=new sn().copy(f.geometry.boundingBox).applyMatrix4(f.matrixWorld))}if(e==="interiors_home"){this.homeInteriorMeshes=u.slice();for(let h=0;h<u.length;h++)u[h].visible=!1;this.homePendingTextures=this.collectUniqueTextures(this.homeInteriorMeshes),this.homeRevealedCount=0,i.revealedCount=0}else if(e==="interiors_studio"){this.studioInteriorMeshes=u.slice();for(let h=0;h<u.length;h++)u[h].visible=!1;this.studioPendingTextures=this.collectUniqueTextures(this.studioInteriorMeshes),this.studioRevealedCount=0,i.revealedCount=0}else if(i.spec.staggerRevealPerFrame){for(let h=0;h<u.length;h++)u[h].visible=!1;i.revealedCount=0}else i.revealedCount=u.length;return this.bgAbortControllers.delete(e),i.scene=c,i.meshes=u,i.solidMeshes=d,i.status="loaded",i.promise=null,this.collisionDirty=!0,c}).catch(l=>(this.bgAbortControllers.delete(e),!(l&&typeof l=="object"&&l.name==="AbortError")?(console.error(`[WorldStreamer] failed loading ${e}:`,l),i.status="error",i.retries++,i.promise=null,null):(i.status="idle",i.promise=null,null))),i.promise}unloadChunk(e){if(!e.scene)return;const t=new Set,n=new Set;e.scene.traverse(i=>{if(t.add(i),i instanceof dt){const r=Array.isArray(i.material)?i.material:[i.material];for(const o of r)o&&n.add(o)}}),this.mats.pruneMaterials(n);for(let i=this.mats.excludedFromContour.length-1;i>=0;i--)t.has(this.mats.excludedFromContour[i])&&this.mats.excludedFromContour.splice(i,1);this.scene.remove(e.scene),Zx(e.scene),e.scene=null,e.meshes=[],e.solidMeshes=[],e.spec.id==="interiors_home"?(this.homeInteriorMeshes=[],this.homePendingTextures=[],this.homeRevealedCount=0):e.spec.id==="interiors_studio"&&(this.studioInteriorMeshes=[],this.studioPendingTextures=[],this.studioRevealedCount=0),e.status="idle",e.farSeconds=0,this.collisionDirty=!0,console.info(`[WorldStreamer] unloaded ${e.spec.id} (GPU memory reclaimed)`)}static preloadFoliageAssets(){const e=new as;return Promise.all([Cs(e,ct("/assets/world/foliage_proto_folio.glb"),3,"high"),ls(ct("/assets/world/foliage_instances.json"),3,"high")])}mountFoliageProtos(e,t){this.mats.apply(e,{role:"foliage",castShadow:!0,receiveShadow:!0});const n=60,i=new He,r=new P;let o=0;const a=(l,c)=>{const u=`${l}_${c}`;let d=this.foliageCellGroups.get(u);if(!d){const h=new Jt;h.name=`FOL_CELL_${u}`,this.scene.add(h),d={cx:(l+.5)*n,cz:(c+.5)*n,group:h},this.foliageCellGroups.set(u,d)}return d};return e.traverse(l=>{if(!(l instanceof dt))return;const c=l.name.startsWith("PROTO_")?l.name.slice(0,9):l.parent?.name||"",u=this.foliageInstMap[l.name]||this.foliageInstMap[c];if(!u||!u.length)return;const d=new Map;for(const h of u){const f=h.slice();if(t){const x=f[12],y=f[13],M=f[14],T=t.sampleGroundAt(x,M,y,2);y>T.y+.35&&(f[13]=T.y-.08,o++)}if(i.fromArray(f),r.setFromMatrixPosition(i),this.trunkPositions.push([r.x,r.z]),r.x>=65&&r.x<=365&&r.z>=-75&&r.z<=-35){let x=!1;for(let y=0;y<this.roadTreeCandidates.length;y++){const M=this.roadTreeCandidates[y];if(Math.hypot(M[0]-r.x,M[1]-r.z)<.85){x=!0;break}}x||(this.roadTreeCandidates.push([r.x,r.z]),this.rootShadowDirty=!0)}const m=Math.floor(r.x/n),_=Math.floor(r.z/n),p=`${m}_${_}`;let g=d.get(p);g||(g={ix:m,iz:_,mats:[]},d.set(p,g)),g.mats.push(f)}for(const{ix:h,iz:f,mats:m}of d.values()){const _=new Ga(l.geometry,l.material,m.length);_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!0;for(let p=0;p<m.length;p++)i.fromArray(m[p]),_.setMatrixAt(p,i);_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),a(h,f).group.add(_)}}),this.foliageCells=Array.from(this.foliageCellGroups.values()),o}async loadFoliageChunked(e,t){const[n,i]=await(t??oo.preloadFoliageAssets());this.foliageInstMap=i;const r=this.mountFoliageProtos(n.scene,e);console.info(`[WorldStreamer] mounted ${this.foliageCells.length} spatial 60m foliage cells (near-11 protos, grounded ${r} trees)`)}ensureFoliageFar(e){return this.foliageFarLoaded?Promise.resolve(!0):this.foliageFarPromise?this.foliageFarPromise:(this.foliageFarPromise=Cs(this.loader,ct("/assets/world/foliage_proto_far.glb"),3,"low").then(t=>(this.mountFoliageProtos(t.scene,e),this.foliageFarLoaded=!0,console.info(`[WorldStreamer] mounted far-3 foliage protos (total cells=${this.foliageCells.length})`),!0)).catch(t=>(console.warn("[WorldStreamer] foliage_proto_far load failed:",t),this.foliageFarPromise=null,!1)),this.foliageFarPromise)}update(e,t,n,i,r=!1){this._lookahead.copy(t);const o=!!(i&&i.lengthSq()>.25);if(o&&i&&(this._lookahead.x+=i.x*6,this._lookahead.z+=i.z*6,n)){const d=Math.hypot(n.x,n.z);d>.05&&(this._lookahead.x+=n.x/d*28,this._lookahead.z+=n.z/d*28)}for(const d of this.chunks.values()){const h=this.pinnedChunks.has(d.spec.id),f=this.evalChunkRadii(t,d.spec),_=o&&!d.spec.id.startsWith("interiors_")?this.evalChunkRadii(this._lookahead,d.spec):f,p=r&&(d.spec.id==="district_donggu_studio"||d.spec.id==="terrain_roads_studio"||d.spec.id==="interiors_studio")&&t.x>60,g=f.shouldLoad||_.shouldLoad||p,x=f.shouldUnload&&!_.shouldLoad&&!p;if(h||g){d.farSeconds=0;const y=!h&&!this.bgUnlocked&&this.deferredBgIds.has(d.spec.id),M=this.studioPriorityMode&&!h&&!this.studioEssentialIds.has(d.spec.id),T=!h&&this.pinnedChunks.size>0;if(!y&&!M&&!T&&(d.status==="idle"||!h&&d.status==="error"&&d.retries<3)&&this.ensureChunk(d.spec.id).catch(()=>{}),d.scene&&!d.scene.visible&&(d.scene.visible=!0,this.collisionDirty=!0),d.status==="loaded"&&d.spec.staggerRevealPerFrame&&d.revealedCount<d.meshes.length){d.revealedCount=Math.min(d.meshes.length,d.revealedCount+d.spec.staggerRevealPerFrame);for(let S=0;S<d.meshes.length;S++)d.meshes[S].visible=S<d.revealedCount}}else if(x&&d.status==="loaded")d.scene&&d.scene.visible&&(d.scene.visible=!1,this.collisionDirty=!0),d.farSeconds+=e,d.farSeconds>12&&!d.spec.keepLoaded&&this.unloadChunk(d);else if(d.scene){const y=!x;d.scene.visible!==y&&(d.scene.visible=y,this.collisionDirty=!0)}}const a=this.chunks.get("interiors_studio"),l=this.chunks.get("interiors_home"),c=Math.hypot(t.x+9,t.z+1),u=Math.hypot(t.x-406,t.z+38);if(this.uploadFrameToggle++,this.uploadFrameToggle%2===0&&(a?.status==="loaded"&&a.scene?.visible&&u<115&&this.studioPendingTextures.length>0?this.stepTextureQueue(this.studioPendingTextures,10):l?.status==="loaded"&&l.scene?.visible&&c<45&&this.homePendingTextures.length>0&&this.stepTextureQueue(this.homePendingTextures,10)),a?.status==="loaded"&&a.scene?.visible){if(u<68&&this.studioPendingTextures.length===0){if(this.studioRevealedCount<this.studioInteriorMeshes.length){this.studioRevealedCount=Math.min(this.studioInteriorMeshes.length,this.studioRevealedCount+12);for(let d=0;d<this.studioInteriorMeshes.length;d++)this.studioInteriorMeshes[d].visible=d<this.studioRevealedCount}}else if(u>76&&this.studioRevealedCount>0){for(let d=0;d<this.studioInteriorMeshes.length;d++)this.studioInteriorMeshes[d].visible=!1;this.studioRevealedCount=0}}if(l?.status==="loaded"&&l.scene?.visible){if(c<40&&this.homePendingTextures.length===0){if(this.homeRevealedCount<this.homeInteriorMeshes.length){this.homeRevealedCount=Math.min(this.homeInteriorMeshes.length,this.homeRevealedCount+24);for(let d=0;d<this.homeInteriorMeshes.length;d++)this.homeInteriorMeshes[d].visible=d<this.homeRevealedCount}}else if(c>48&&this.homeRevealedCount>0){for(let d=0;d<this.homeInteriorMeshes.length;d++)this.homeInteriorMeshes[d].visible=!1;this.homeRevealedCount=0}}for(const d of this.foliageCells){const h=Math.hypot(t.x-d.cx,t.z-d.cz);d.group.visible=h<155}}rebuildMeshCaches(){const e=[],t=[],n=[],i=[];for(const[o,a]of this.chunks)a.status!=="loaded"||!a.scene?.visible||a.spec.isTerrain||(e.push(...a.solidMeshes),o.startsWith("interiors_")||(i.push(o),t.push(...a.meshes),n.push(...a.solidMeshes)));this.collisionMeshCache=e,this.wallMeshCache=t,this.solidWallMeshCache=n,this.collisionDirty=!1,this.collisionVersion++;const r=i.sort().join("|");r!==this.outdoorChunkKey&&(this.outdoorChunkKey=r,this.outdoorCollisionVersion++)}getCollisionMeshes(){return this.collisionDirty&&this.rebuildMeshCaches(),this.collisionMeshCache}getWallMeshes(){return this.collisionDirty&&this.rebuildMeshCaches(),this.wallMeshCache}getSolidWallMeshes(){return this.collisionDirty&&this.rebuildMeshCaches(),this.solidWallMeshCache}getNearbyTrunks(e,t=12){const n=[],i=t*t;for(let r=0;r<this.trunkPositions.length;r++){const[o,a]=this.trunkPositions[r],l=o-e.x,c=a-e.z;l*l+c*c<=i&&n.push([o,a])}return n}rebuildRoadRootShadows(e){if(this.rootShadowDirty=!1,this.rootShadowMesh){const d=this.mats.excludedFromContour.indexOf(this.rootShadowMesh);d>=0&&this.mats.excludedFromContour.splice(d,1),this.scene.remove(this.rootShadowMesh),this.rootShadowMesh.geometry.dispose(),this.rootShadowMesh.material.dispose(),this.rootShadowMesh=null,this.rootShadowCount=0}if(this.roadTreeCandidates.length===0)return;const t=[],n=new P(0,1,0),i=new P,r=new qt,o=new P,a=new P(1,1,1);for(const[d,h]of this.roadTreeCandidates){let f=!1;for(const p of e.colliders)if(d>=p.minX-.6&&d<=p.maxX+.6&&h>=p.minZ-.6&&h<=p.maxZ+.6){f=!0;break}if(f)continue;const m=e.sampleGroundAt(d,h,6,2);if(m.hit){const p=e.sampleGroundAt(d+.42,h,m.y,.45),g=e.sampleGroundAt(d-.42,h,m.y,.45),x=e.sampleGroundAt(d,h+.42,m.y,.45),y=e.sampleGroundAt(d,h-.42,m.y,.45);if(!p.hit||!g.hit||!x.hit||!y.hit||Math.abs(p.y-m.y)>.3||Math.abs(g.y-m.y)>.3||Math.abs(x.y-m.y)>.3||Math.abs(y.y-m.y)>.3)continue;i.set(g.y-p.y,.84,y.y-x.y).normalize(),r.setFromUnitVectors(n,i),o.set(d,m.y+.018,h)}else{const p=e.sampleGroundAt(d+.45,h,6,2),g=e.sampleGroundAt(d-.45,h,6,2),x=e.sampleGroundAt(d,h+.45,6,2),y=e.sampleGroundAt(d,h-.45,6,2);if(p.hit||g.hit||x.hit||y.hit)continue;r.identity(),o.set(d,e.baseGroundY+.018,h)}const _=new He;_.compose(o,r,a),t.push(_)}if(t.length===0)return;const l=new Cl(.45,20);l.rotateX(-Math.PI/2);const c=new dn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
        varying vec2 vLocalPos;
        varying vec3 vWorldPos;
        void main() {
          vLocalPos = position.xz;
          vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        varying vec2 vLocalPos;
        varying vec3 vWorldPos;
        void main() {
          float r = length(vLocalPos) / 0.45;
          float radial = smoothstep(1.0, 0.0, r);
          radial = radial * radial;
          float camDist = distance(cameraPosition, vWorldPos);
          float distFade = 1.0 - smoothstep(20.0, 30.0, camDist);
          float alpha = 0.08 * radial * distFade;
          if (alpha < 0.002) discard;
          gl_FragColor = vec4(0.16, 0.20, 0.23, alpha);
        }
      `}),u=new Ga(l,c,t.length);u.name="ROAD_TREE_ROOT_SHADOWS",u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1,u.userData.noContour=!0;for(let d=0;d<t.length;d++)u.setMatrixAt(d,t[d]);u.instanceMatrix.needsUpdate=!0,this.scene.add(u),this.mats.excludedFromContour.push(u),this.rootShadowMesh=u,this.rootShadowCount=t.length}getRootShadowCount(){return this.rootShadowCount}getStatusSummary(){const e={};for(const[t,n]of this.chunks)e[t]=n.status;return e.walkable_nav_studio=this.navStudioStatus,e.walkable_nav_other=this.navOtherStatus,e.rootShadowCount=this.rootShadowCount,e}}const Mh="anfu-engine-journal-v1";class jx{entries=[];onChange;constructor(){try{const e=localStorage.getItem(Mh);e&&(this.entries=JSON.parse(e))}catch{}}setOnChange(e){this.onChange=e}add(e,t,n,i){if(this.entries.some(a=>a.id===e))return;const r=new Date,o=`${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`;this.entries.unshift({id:e,title:t,line1:n,line2:i,ts:o});try{localStorage.setItem(Mh,JSON.stringify(this.entries))}catch{}this.onChange?.()}has(e){return this.entries.some(t=>t.id===e)}}class Jx{ctx=null;muted=!1;vinylPlaying=!1;rainGain=null;breezeGain=null;noiseBuf=null;vinylTimer=null;chordIdx=0;lastRainOn=!1;lastIndoors=!1;footstepCount=0;tactileCount=0;nodeCount=0;userUnlocked=!1;initGraphSuspended(){if(this.ctx)return!0;if(typeof window>"u")return!1;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{return this.ctx=new e,this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{}),this.buildSharedNoise(),this.setupRainNode(),this.setupBreezeNode(),!0}catch{return this.ctx=null,!1}}prewarmGraph(){this.initGraphSuspended()}ensureCtx(){if(!this.initGraphSuspended()||!this.ctx)return null;if(this.userUnlocked=!0,this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.rainGain&&this.ctx&&this.rainGain.gain.setTargetAtTime(this.lastRainOn&&!this.muted?.12:0,this.ctx.currentTime,.25),this.breezeGain&&this.ctx){const e=this.muted?0:this.lastIndoors?.005:.022;this.breezeGain.gain.setTargetAtTime(e,this.ctx.currentTime,.35)}return this.muted?null:this.ctx}buildSharedNoise(){if(!this.ctx)return;const e=this.ctx.sampleRate*2,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0);let i=0;for(let r=0;r<e;r++){const o=Math.random()*2-1;i=(i+.04*o)/1.04,n[r]=i*1.8}this.noiseBuf=t}unlock(){this.ensureCtx()}toggleMute(){if(this.muted=!this.muted,this.ctx){const e=this.ctx.currentTime;this.muted?(this.rainGain&&this.rainGain.gain.setTargetAtTime(0,e,.08),this.breezeGain&&this.breezeGain.gain.setTargetAtTime(0,e,.08)):this.userUnlocked&&(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.rainGain&&this.rainGain.gain.setTargetAtTime(this.lastRainOn?.12:0,e,.18),this.breezeGain&&this.breezeGain.gain.setTargetAtTime(this.lastIndoors?.005:.022,e,.25))}return this.muted}getDebugState(){return{ctxState:this.ctx?.state??"uninitialized",userUnlocked:this.userUnlocked,muted:this.muted,rainOn:this.lastRainOn,indoors:this.lastIndoors,rainGain:+(this.rainGain?.gain.value??0).toFixed(4),breezeGain:+(this.breezeGain?.gain.value??0).toFixed(4),footstepCount:this.footstepCount,tactileCount:this.tactileCount,nodeCount:this.nodeCount}}setupRainNode(){if(!this.ctx||!this.noiseBuf)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=1150,t.Q.value=.65,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,e.connect(t).connect(this.rainGain).connect(this.ctx.destination),this.nodeCount+=3,e.start()}setupBreezeNode(){if(!this.ctx||!this.noiseBuf)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=420,t.Q.value=.7,this.breezeGain=this.ctx.createGain(),this.breezeGain.gain.value=0,e.connect(t).connect(this.breezeGain).connect(this.ctx.destination),this.nodeCount+=3,e.start()}setRain(e){this.lastRainOn=e,!(!this.userUnlocked||!this.rainGain||!this.ctx)&&this.rainGain.gain.setTargetAtTime(e&&!this.muted?.12:0,this.ctx.currentTime,.35)}setAmbientOutdoor(e){if(this.lastIndoors=e,!this.userUnlocked||!this.breezeGain||!this.ctx)return;const t=this.muted?0:e?.005:.022;this.breezeGain.gain.setTargetAtTime(t,this.ctx.currentTime,.5)}playFootstep(e,t){if(!this.userUnlocked||this.muted||!this.ctx||this.ctx.state!=="running"||!this.noiseBuf)return;this.footstepCount++,this.nodeCount+=3;const n=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuf;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=e==="wood"?310:(e==="wet"?1450:620)+(Math.random()-.5)*90,r.Q.value=e==="wood"?1.8:1.1;const o=this.ctx.createGain(),a=t?.042:.026;o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(a,n+.008),o.gain.exponentialRampToValueAtTime(1e-4,n+.065),i.connect(r).connect(o).connect(this.ctx.destination),i.start(n,Math.random()*1.4,.08)}playTactile(e="soft"){const t=this.ensureCtx();if(!t||!this.noiseBuf)return;this.tactileCount++,this.nodeCount+=3;const n=t.currentTime,i=t.createBufferSource();i.buffer=this.noiseBuf;const r=t.createBiquadFilter();r.type=e==="paper"?"highpass":"bandpass",r.frequency.value=e==="paper"?1600:e==="wood"?480:880,r.Q.value=e==="wood"?2.2:.9;const o=t.createGain(),a=e==="paper"?.11:.055,l=e==="paper"?.032:e==="wood"?.038:.02;o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(l,n+.012),o.gain.exponentialRampToValueAtTime(1e-4,n+a),i.connect(r).connect(o).connect(t.destination),i.start(n,Math.random()*1.2,a+.02)}playChime(){this.playTactile("wood")}toggleVinyl(){if(this.vinylPlaying=!this.vinylPlaying,this.vinylPlaying){this.ensureCtx();const e=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[293.7,349.2,440,523.3],[246.9,293.7,349.2,440]],t=()=>{if(!this.vinylPlaying||this.muted)return;const n=this.ensureCtx();if(!n)return;const i=e[this.chordIdx++%e.length],r=n.currentTime;for(const o of i){const a=n.createOscillator(),l=n.createGain();a.type="triangle",a.frequency.value=o,l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.024,r+.14),l.gain.exponentialRampToValueAtTime(1e-4,r+2.6),a.connect(l).connect(n.destination),a.start(r),a.stop(r+2.7)}};t(),this.vinylTimer=window.setInterval(t,2800)}else this.vinylTimer!==null&&(clearInterval(this.vinylTimer),this.vinylTimer=null);return this.vinylPlaying}}const sl={te_orange:{id:"te_orange",label:"信号橙特刊 · PRINT 01",subtitle:"瑞士网格 · 专色橙 / 炭黑",note:"醒目、利落，远看就能一眼认出折页门头。",accentHex:"#d95b2b",trimHex:13195824,standHex:13788989,journalTitle:"FOLIO 信号橙特刊已挂上东侧外墙",journalLine1:"在东谷工作室选了信号橙 / 炭黑网格版式，同步挂上折页书店东侧外墙。",journalLine2:"路过折页书店时，看看沈老板和阿枝对这抹橙的反应。"},celadon:{id:"celadon",label:"青瓷草木版 · BOTANICAL 04",subtitle:"灰绿编排 · 青瓷 / 原纸",note:"安静舒缓，与门口柠檬桉和蕨类融为一体。",accentHex:"#4f7c6c",trimHex:6062193,standHex:7310975,journalTitle:"FOLIO 青瓷草木版已挂上东侧外墙",journalLine1:"在东谷工作室定了青瓷草木版，同步挂上折页书店东侧外墙。",journalLine2:"灰绿与门头植物很合，回去问问沈老板和阿枝。"},cobalt:{id:"cobalt",label:"夜海蓝晒 · CYANOTYPE",subtitle:"蓝图细线 · 钴蓝 / 暖米",note:"沉静克制，像一张被晒在纸上的建筑摄影图。",accentHex:"#355992",trimHex:3889544,standHex:4744852,journalTitle:"FOLIO 夜海蓝晒已挂上东侧外墙",journalLine1:"在东谷工作室定了夜海蓝晒版式，同步挂上折页书店东侧外墙。",journalLine2:"午后阳光照在蓝图细线上很耐看，回折页瞧瞧。"}};function rl(s,e){const t=s.getContext("2d"),n=s.width,i=s.height;if(t.clearRect(0,0,n,i),e==="default"){t.fillStyle="#ece9e1",t.fillRect(0,0,n,i),t.fillStyle="#d3cec2",t.fillRect(n*.1,i*.08,n*.8,i*.48),t.fillStyle="#8b908b",t.font=`bold ${Math.round(n*.12)}px ui-monospace, Menlo, monospace`,t.fillText("FOLIO",n*.1,i*.72),t.font=`${Math.round(n*.05)}px ui-monospace, Menlo, monospace`,t.fillText("NEW ISSUE SOON",n*.1,i*.8);return}if(e==="te_orange"){t.fillStyle="#f2f0e9",t.fillRect(0,0,n,i),t.fillStyle="#df5b2b",t.fillRect(n*.08,i*.07,n*.84,i*.44),t.fillStyle="#1f2326",t.beginPath(),t.arc(n*.5,i*.29,n*.19,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(31,35,38,0.22)",t.lineWidth=Math.max(1,n*.004),t.beginPath(),t.moveTo(n*.08,i*.57),t.lineTo(n*.92,i*.57),t.moveTo(n*.08,i*.86),t.lineTo(n*.92,i*.86),t.stroke(),t.fillStyle="#1f2326",t.font=`bold ${Math.round(n*.13)}px ui-monospace, Menlo, monospace`,t.fillText("PRINT 01",n*.08,i*.7),t.font=`${Math.round(n*.048)}px ui-monospace, Menlo, monospace`,t.fillText("FOLIO · ANFU 2036",n*.08,i*.78),t.fillText("DESIGNED BY KURO",n*.08,i*.83),t.fillStyle="#df5b2b",t.fillRect(n*.08,i*.89,n*.28,i*.018);return}if(e==="celadon"){t.fillStyle="#e7ece6",t.fillRect(0,0,n,i),t.strokeStyle="#4e7869",t.lineWidth=Math.max(2,n*.008),t.strokeRect(n*.07,i*.06,n*.86,i*.88),t.fillStyle="#4f7c6c",t.fillRect(n*.14,i*.12,n*.72,i*.42),t.fillStyle="#c8d6c2",t.beginPath(),t.arc(n*.42,i*.34,n*.16,0,Math.PI*2),t.fill(),t.fillStyle="#d8b796",t.beginPath(),t.arc(n*.62,i*.26,n*.11,0,Math.PI*2),t.fill(),t.fillStyle="#1e352f",t.font=`bold ${Math.round(n*.11)}px Georgia, serif`,t.fillText("SPRING",n*.14,i*.68),t.font=`${Math.round(n*.048)}px ui-monospace, Menlo, monospace`,t.fillText("BOTANICAL 04 · FOLIO",n*.14,i*.76),t.fillText("ANFU // 2036 · KURO",n*.14,i*.82),t.fillStyle="#4f7c6c",t.fillRect(n*.14,i*.87,n*.22,i*.012);return}t.fillStyle="#e9edf2",t.fillRect(0,0,n,i),t.fillStyle="#31548e",t.fillRect(n*.08,i*.07,n*.84,i*.48),t.strokeStyle="rgba(235,241,248,0.48)",t.lineWidth=Math.max(1,n*.004);for(let r=1;r<=4;r++)t.beginPath(),t.moveTo(n*(.08+r*.168),i*.07),t.lineTo(n*(.08+r*.168),i*.55),t.stroke();for(let r=1;r<=3;r++)t.beginPath(),t.moveTo(n*.08,i*(.07+r*.12)),t.lineTo(n*.92,i*(.07+r*.12)),t.stroke();t.strokeStyle="#e5cf7e",t.lineWidth=Math.max(2,n*.012),t.beginPath(),t.arc(n*.5,i*.31,n*.16,0,Math.PI*2),t.stroke(),t.fillStyle="#1f2d45",t.font=`bold ${Math.round(n*.11)}px ui-monospace, Menlo, monospace`,t.fillText("CYANOTYPE",n*.08,i*.69),t.font=`${Math.round(n*.048)}px ui-monospace, Menlo, monospace`,t.fillText("BLUEPRINT · FOLIO",n*.08,i*.77),t.fillText("ARCHIVE BY KURO",n*.08,i*.83),t.fillStyle="#31548e",t.fillRect(n*.08,i*.88,n*.32,i*.015)}class Qx{constructor(e,t,n,i,r,o,a){this.scene=e,this.npcs=n,this.journal=r,this.audio=o,this.losIndex=a??new Bu;const l=[["home_vinyl","黑胶唱片机 · Home 04","播放/暂停黑胶","home_vinyl",3.2,"home"],["home_coffee","手冲咖啡台 · Home 04","冲一杯暖手冲","home_coffee",3,"home"],["home_window","窗边沙发 · Home 04","歇一会儿（切换昼夜）","home_window",3,"home"],["studio_desk","设计工作台 · Studio 30","打开 FOLIO 海报委托","studio_desk",3.6,"studio"],["suiji_bar","吧台 · 水谷咖啡","点一杯冰美式","suiji_bar",4.2],["cinema_seat","观影席 · PRINT 07","观看放映","cinema_seat",4.8],["frame_bench","橱窗 · 时格修表铺","听挂钟滴答","frame_bench",3.8]];for(const[g,x,y,M,T,S]of l){const v=t[M];v&&this.spots.push({id:g,label:x,actionText:y,pos:new P(v[0],v[1],v[2]),radius:T,indoorZone:S})}this.spots.push({id:"folio_poster_wall",label:"东侧外墙海报 · FOLIO",actionText:"看看海报",pos:new P(28.28,1.45,-39.15),radius:3.3}),this.posterCanvas=document.createElement("canvas"),this.posterCanvas.width=512,this.posterCanvas.height=720,this.posterTex=new Rl(this.posterCanvas),this.posterTex.colorSpace=yt,rl(this.posterCanvas,"default");const c=new Jt;c.name="FOLIO_Facade_Poster",this.trimMat=new yi({color:13217416});const u=new dt(new ui(.88,1.24,.024),this.trimMat),d=new dt(new kn(.8,1.16),new nn({map:this.posterTex,side:gn}));d.position.z=.015,c.add(u,d);const h=t.folio_poster??[28.28,1.62,-38.54];c.position.set(h[0],h[1],h[2]),c.rotation.y=Math.PI,c.userData.noContour=!0,this.scene.add(c),this.posterMesh=d,this.standGroup=new Jt,this.standGroup.name="FOLIO_Edition_Stand",this.standFrameMat=new yi({color:9146507}),this.standCardMat=new nn({map:this.posterTex,side:Gt});const f=new dt(new ui(.46,.06,.24),this.standFrameMat);f.position.y=.03;const m=new dt(new ui(.03,.72,.03),this.standFrameMat);m.position.set(-.18,.39,0);const _=m.clone();_.position.x=.18;const p=new dt(new kn(.36,.5),this.standCardMat);p.position.set(0,.5,.02),this.standGroup.add(f,m,_,p),this.standGroup.position.set(27.65,0,-40.25),this.standGroup.rotation.y=Math.PI+.28,this.standGroup.visible=!1,this.standGroup.userData.noContour=!0,this.scene.add(this.standGroup);try{const g=JSON.parse(localStorage.getItem("anfu-engine-world-v1")||"{}");g.posterTheme&&g.posterTheme!=="default"&&(this.posterTheme=g.posterTheme,this.posterDone=!0,this.commissionAccepted=!0,g.posterPayoffSeenTheme===g.posterTheme&&(this.posterPayoffSeenTheme=g.posterPayoffSeenTheme),this.syncPosterVisuals(this.posterTheme)),g.commissionAccepted&&(this.commissionAccepted=!0),g.commissionDeclined&&!this.commissionAccepted&&!this.posterDone&&(this.commissionDeclined=!0)}catch{}}spots=[];posterTheme="default";posterPayoffSeenTheme="default";commissionAccepted=!1;commissionDeclined=!1;posterDone=!1;posterCanvas;posterTex;trimMat;standGroup;standCardMat;standFrameMat;posterMesh;losIndex;getCommissionState(){return this.posterDone?"posted":this.commissionAccepted?"in_progress":this.commissionDeclined?"declined":"unaccepted"}syncPosterVisuals(e){if(rl(this.posterCanvas,e),this.posterTex.needsUpdate=!0,this.npcs.setPosterTheme(e),e==="default")this.trimMat.color.setHex(13217416),this.standGroup.visible=!1;else{const t=sl[e];this.trimMat.color.setHex(t.trimHex),this.standFrameMat.color.setHex(t.standHex),this.standGroup.visible=!0}}markPosterPayoffSeen(){this.posterTheme==="default"||this.posterPayoffSeenTheme===this.posterTheme||(this.posterPayoffSeenTheme=this.posterTheme,this.saveWorld())}isPosterPayoffSeenForCurrent(){return this.posterTheme!=="default"&&this.posterPayoffSeenTheme===this.posterTheme}saveWorld(){try{localStorage.setItem("anfu-engine-world-v1",JSON.stringify({posterTheme:this.posterTheme,posterPayoffSeenTheme:this.posterPayoffSeenTheme,commissionAccepted:this.commissionAccepted,commissionDeclined:this.commissionDeclined}))}catch{}}canDesignPoster(){return this.commissionAccepted||this.posterDone}applyPosterTheme(e){const t=e!==this.posterTheme;if(this.posterTheme=e,this.posterDone=e!=="default",this.commissionAccepted=!0,this.commissionDeclined=!1,t&&(this.posterPayoffSeenTheme="default"),this.syncPosterVisuals(e),this.audio.playTactile("paper"),e!=="default"){const n=sl[e];this.journal.add(`folio_poster_${e}`,n.journalTitle,n.journalLine1,n.journalLine2)}return this.saveWorld(),t}acceptCommission(){this.commissionAccepted=!0,this.commissionDeclined=!1,this.audio.playTactile("paper"),this.journal.add("folio_commission","帮沈老板做一张东侧外墙海报","在折页书店答应帮沈老板给新季摄影刊做一张东侧外墙小展海报。","回东谷工作室的工作台预览配色，确认后就会挂上墙。"),this.saveWorld()}declineCommission(){this.commissionAccepted||this.posterDone||(this.commissionDeclined=!0,this.audio.playTactile("soft"),this.saveWorld())}inIndoorZone(e,t){return t==="home"?e.x>-14.5&&e.x<-4.2&&e.z>-7.5&&e.z<5.6:e.x>397.5&&e.x<416&&e.z>-51.5&&e.z<-26.5}prewarmLos(e,t,n,i,r){i.length&&this.losIndex.ensureRegion(e,t,n,i,r)}hasLineOfSight(e,t,n,i=[],r=0){if(n&&n.segmentBlockedByColliders(e.x,e.z,t.x,t.z,-.05))return!1;if(i.length>0){const o=e.x,a=e.y+1.25,l=e.z,c=t.x,u=Math.max(t.y,e.y+.9),d=t.z,h=c-o,f=u-a,m=d-l,_=Math.hypot(h,f,m);if(_>.55){const p=this.losIndex.ensureRegion((o+c)*.5,(a+u)*.5,(l+d)*.5,i,r),g=1/_;if(this.losIndex.hasAnyHit(p,o,a,l,h*g,f*g,m*g,.2,_-.45))return!1}}return!0}findBestTarget(e,t,n=[],i=0){const r=this.npcs.findNearest(e,3.6);if(r&&this.hasLineOfSight(e,r.pos,t,n,i))return{kind:"npc",id:r.spec.id,label:`${r.spec.name} · ${r.spec.role}`,actionText:"搭话",worldPos:r.pos.clone().add(new P(0,1.5,0)),npc:r};let o=null,a=1/0;for(const l of this.spots){if(l.id==="folio_poster_wall"&&!this.posterDone||l.indoorZone&&!this.inIndoorZone(e,l.indoorZone)||l.id==="cinema_seat"&&e.x>85.15)continue;const c=l.id==="cinema_seat"&&e.x>=77.3&&e.x<=81.8&&e.z>=39.2&&e.z<=46,u=c?0:Math.hypot(e.x-l.pos.x,e.z-l.pos.z);if(u<l.radius&&u<a){if(!c&&!this.hasLineOfSight(e,l.pos,t,n,i))continue;a=u,o=l}}if(o){const l=o.id==="studio_desk"&&!this.canDesignPoster()?"查看工作台":o.actionText;return{kind:"spot",id:o.id,label:o.label,actionText:l,worldPos:o.pos.clone(),spot:o}}return null}}class eM{constructor(e,t,n,i){this.root=e,this.landmarks=t,this.journal=n,this.cb=i,this.styleEl=document.createElement("style"),this.styleEl.textContent=`
      /* CRITICAL: [hidden] must always beat display:flex on .prompt / .modal / .toast! */
      [hidden]{display:none !important}
      *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
      html,body{width:100%;height:100%;overflow:hidden;background:#dfe2dc;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","PingFang SC",sans-serif;user-select:none}
      canvas#game{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}
      #hud{position:fixed;inset:0;pointer-events:none;z-index:10}
      .glass{background:rgba(250,253,253,0.74);backdrop-filter:blur(20px) saturate(1.38);-webkit-backdrop-filter:blur(20px) saturate(1.38);border:1px solid rgba(255,255,255,0.72);box-shadow:0 8px 28px rgba(24,42,48,0.08);color:#182428}
      .top-left{position:fixed;top:14px;left:14px;padding:9px 14px;border-radius:16px;pointer-events:auto}
      .kicker{font-size:10px;letter-spacing:0.12em;font-weight:700;color:#4f666c}
      .zone{font-size:15px;font-weight:700;margin-top:2px;color:#142024}
      .mood{font-size:11px;color:#51666b;margin-top:2px}
      .top-right{position:fixed;top:14px;right:14px;display:flex;gap:8px;align-items:center;pointer-events:auto;transition:opacity .22s}
      .cinematic-hide{opacity:0 !important;pointer-events:none !important}
      .chip{height:36px;min-width:44px;padding:0 13px;border-radius:999px;font-size:12px;font-weight:600;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;transition:transform .12s,background .15s}
      .chip:hover{background:rgba(255,255,255,0.92)}
      .chip:active{transform:scale(0.96)}
      .chip.on{background:#18282c;color:#f7f5f0}
      .stats{position:fixed;top:62px;right:14px;padding:10px 14px;border-radius:14px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:1.55;white-space:pre;pointer-events:auto}
      .bottom-bar{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);display:flex;gap:4px;padding:5px;border-radius:999px;pointer-events:auto;max-width:calc(100vw - 24px);overflow-x:auto;scrollbar-width:none;transition:opacity .22s}
      .bottom-bar::-webkit-scrollbar{display:none}
      .bottom-bar button{height:36px;min-width:44px;padding:0 14px;border-radius:999px;border:none;background:transparent;color:#1c2c30;font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap;transition:background .15s,color .15s}
      .bottom-bar button:hover{background:rgba(255,255,255,0.65)}
      .bottom-bar button.on{background:#18282c;color:#f7f5f0}
      .bottom-bar button.suggested{color:#1f585c;background:rgba(47,122,126,0.12)}
      .bottom-bar button.suggested::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:#2f7a7e;margin-right:6px;vertical-align:1px}
      .bottom-bar button.pending{background:#f05f29;color:#fff}
      .bottom-bar button.pending::before{display:none}
      .travel-banner{position:fixed;bottom:76px;left:50%;transform:translateX(-50%);padding:10px 14px;border-radius:999px;pointer-events:auto;display:flex;align-items:center;gap:10px;font-size:12px;font-weight:600;max-width:calc(100vw - 24px);z-index:15}
      .travel-banner .tb-msg{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .travel-banner .btn{min-height:36px;padding:0 12px;font-size:12px}
      .prompt{position:fixed;bottom:72px;left:50%;transform:translateX(-50%);min-height:44px;padding:0 18px;border-radius:999px;border:none;font-size:13px;font-weight:600;cursor:pointer;pointer-events:auto;display:flex;align-items:center;gap:8px}
      .prompt .key{background:#f05f29;color:#fff;font-size:11px;font-weight:800;padding:2px 7px;border-radius:6px}
      .npc-bubbles{position:fixed;inset:0;pointer-events:none}
      .npc-bubble{position:absolute;top:0;left:0;max-width:236px;padding:8px 12px;border-radius:14px;background:rgba(252,253,251,0.92);backdrop-filter:blur(12px);border:1px solid rgba(24,42,48,0.08);box-shadow:0 6px 18px rgba(0,0,0,0.08);font-size:12px;line-height:1.4;color:#192529}
      .npc-bubble strong{display:block;font-size:11px;color:#d64f1d;margin-bottom:2px}
      /* Sleek floating bottom Liquid Glass conversation pill (keeps ~88% of viewport unobstructed) */
      .dialog-pill{position:fixed;bottom:70px;left:50%;transform:translateX(-50%);width:min(540px,calc(100vw - 24px));padding:13px 18px;border-radius:20px;pointer-events:auto;display:flex;flex-direction:column;gap:8px}
      .dialog-pill .dh{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .dialog-pill h3{font-size:13px;font-weight:700;color:#d64f1d;letter-spacing:0.02em}
      .dialog-pill p{font-size:13px;line-height:1.5;color:#1a292e}
      .dialog-pill .actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:2px}
      .modal{position:fixed;bottom:72px;left:50%;transform:translateX(-50%);width:min(480px,calc(100vw - 24px));padding:16px 18px;border-radius:22px;pointer-events:auto}
      .modal h3{font-size:15px;font-weight:700;color:#142024;margin-bottom:6px}
      .modal p{font-size:13px;line-height:1.55;color:#2c3d42}
      .modal .actions{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
      .btn{min-height:38px;min-width:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(24,42,48,0.14);background:rgba(255,255,255,0.88);color:#18282c;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
      .btn.primary{background:#18282c;color:#fff;border-color:transparent}
      .modal.studio-modal{width:min(580px,calc(100vw - 24px));padding:16px 18px}
      .studio-split{display:flex;gap:18px;align-items:stretch;margin-top:8px}
      .poster-preview-canvas{width:192px;height:270px;border-radius:10px;box-shadow:0 8px 22px rgba(24,36,40,0.16);border:1px solid rgba(24,42,48,0.12);flex-shrink:0;background:#ece9e1}
      .studio-right{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:10px}
      .poster-preview-meta .pt{font-size:14px;font-weight:700;color:#142024;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      .poster-preview-meta .ps{font-size:11px;color:#52656b;margin-top:2px}
      .poster-preview-meta .pn{font-size:12px;color:#2c3d42;margin-top:6px;line-height:1.45}
      .wall-badge{font-size:10px;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(47,122,126,0.14);color:#1f585c}
      .swatch-row{display:flex;gap:8px}
      .swatch{flex:1;min-height:62px;padding:7px 6px;border-radius:12px;border:2px solid rgba(24,42,48,0.08);background:rgba(255,255,255,0.78);cursor:pointer;text-align:center;font-size:11px;font-weight:600;color:#1b282c;position:relative}
      .swatch .dot{width:22px;height:22px;border-radius:50%;margin:0 auto 4px}
      .swatch:hover{border-color:rgba(24,40,44,0.45)}
      .swatch.selected{border-color:#18282c;background:#fff}
      .swatch.is-hung::after{content:'现版';position:absolute;top:4px;right:4px;font-size:9px;font-weight:700;padding:1px 4px;border-radius:4px;background:rgba(47,122,126,0.16);color:#1f585c}
      .journal-item{padding:10px 0;border-bottom:1px solid rgba(24,42,48,0.08)}
      .journal-item:last-child{border-bottom:none}
      .journal-item .jt{font-size:13px;font-weight:700;display:flex;justify-content:space-between}
      .journal-item .jl{font-size:12px;color:#41565b;margin-top:3px;line-height:1.45}
      .toast{position:fixed;top:70px;left:50%;transform:translateX(-50%);padding:9px 16px;border-radius:999px;font-size:12px;font-weight:600;background:rgba(24,40,44,0.88);color:#f7f5f0;pointer-events:none;max-width:calc(100vw - 28px);text-align:center}
      #boot{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:#dfe2dc;transition:opacity .45s}
      #boot.done{opacity:0;pointer-events:none}
      .boot-card{width:min(340px,84vw);padding:24px;border-radius:22px;background:rgba(255,255,255,0.84);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.9);box-shadow:0 16px 40px rgba(24,42,48,0.08)}
      .boot-kicker{font-size:10px;letter-spacing:0.14em;font-weight:700;color:#d64f1d}
      .boot-title{font-size:16px;font-weight:700;color:#142024;margin-top:8px}
      .boot-bar{height:4px;border-radius:4px;background:rgba(24,42,48,0.1);margin:14px 0 8px;overflow:hidden}
      .boot-bar span{display:block;height:100%;width:12%;background:#18282c;transition:width .25s}
      .boot-sub{font-size:11px;color:#54696e}
      /* Mobile touch targets >= 44x44px with clean non-overlapping layout */
      @media (max-width:720px){
        .top-left{top:8px;left:8px;padding:7px 10px;border-radius:12px;max-width:44vw}
        .kicker{font-size:9px;letter-spacing:0.06em}
        .zone{font-size:12px}
        .mood{display:none}
        .top-right{top:8px;right:8px;gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:52vw}
        .chip{min-height:44px;min-width:44px;padding:0 10px;font-size:11px}
        .stats{top:106px;right:8px;font-size:10px}
        .bottom-bar{bottom:max(10px,env(safe-area-inset-bottom));padding:4px;gap:4px;max-width:calc(100vw - 16px)}
        .bottom-bar button{min-height:44px;min-width:44px;padding:0 12px;font-size:12px}
        .prompt{bottom:70px;min-height:44px;padding:0 16px;font-size:12px;max-width:calc(100vw - 20px)}
        .travel-banner{bottom:72px;border-radius:18px;flex-wrap:wrap;justify-content:center}
        .travel-banner .btn{min-height:44px;min-width:44px}
        .dialog-pill,.modal{bottom:72px;padding:12px 14px}
        .studio-split{flex-direction:column;align-items:center;gap:10px}
        .poster-preview-canvas{width:140px;height:197px}
        .btn{min-height:44px;min-width:44px;padding:0 14px}
      }
    `,document.head.appendChild(this.styleEl),this.build()}styleEl;zoneEl;moodEl;fpsBtn;statsEl;contourBtn;weatherBtn;timeBtn;audioBtn;journalBtn;promptEl;dialogEl;studioEl;journalEl;toastEl;travelEl;toastTimer=0;overlayOpen=!1;build(){this.root.innerHTML=`
      <div class="top-left glass">
        <div class="kicker">ANFU // 2036 · KUROSTUDIO3</div>
        <div class="zone" id="hud-zone">折页书店 · 安福老街</div>
        <div class="mood" id="hud-mood">日间 · 晴 · WASD 行走 · Shift 慢跑 · F 挥手</div>
      </div>
      <div class="top-right">
        <button class="chip glass" id="hud-time">日间</button>
        <button class="chip glass" id="hud-weather">晴</button>
        <button class="chip glass on" id="hud-contour">勾线: 开</button>
        <button class="chip glass" id="hud-journal">手记</button>
        <button class="chip glass" id="hud-audio">音效</button>
        <button class="chip glass" id="hud-fps">-- FPS</button>
      </div>
      <div class="stats glass" id="hud-stats" hidden></div>
      <button class="prompt glass" id="hud-prompt" hidden></button>
      <div class="dialog-pill glass" id="hud-dialog" hidden></div>
      <div class="modal glass" id="hud-studio" hidden></div>
      <div class="modal glass" id="hud-journal-modal" hidden></div>
      <div class="toast" id="hud-toast" hidden></div>
      <div class="travel-banner glass" id="hud-travel" hidden></div>
      <div class="bottom-bar glass" id="hud-bar"></div>
    `,this.zoneEl=this.root.querySelector("#hud-zone"),this.moodEl=this.root.querySelector("#hud-mood"),this.fpsBtn=this.root.querySelector("#hud-fps"),this.statsEl=this.root.querySelector("#hud-stats"),this.contourBtn=this.root.querySelector("#hud-contour"),this.weatherBtn=this.root.querySelector("#hud-weather"),this.timeBtn=this.root.querySelector("#hud-time"),this.audioBtn=this.root.querySelector("#hud-audio"),this.journalBtn=this.root.querySelector("#hud-journal"),this.promptEl=this.root.querySelector("#hud-prompt"),this.dialogEl=this.root.querySelector("#hud-dialog"),this.studioEl=this.root.querySelector("#hud-studio"),this.journalEl=this.root.querySelector("#hud-journal-modal"),this.toastEl=this.root.querySelector("#hud-toast"),this.travelEl=this.root.querySelector("#hud-travel");const e=this.root.querySelector("#hud-bar");for(const t of this.landmarks){const n=document.createElement("button");n.textContent=t.name,n.dataset.lm=t.id,n.onclick=()=>this.cb.onWarp(t),e.appendChild(n)}this.timeBtn.onclick=()=>this.cb.onCycleTime(),this.weatherBtn.onclick=()=>this.cb.onToggleWeather(),this.contourBtn.onclick=()=>this.cb.onToggleContour(),this.audioBtn.onclick=()=>this.cb.onToggleAudio(),this.journalBtn.onclick=()=>this.toggleJournal(),this.fpsBtn.onclick=()=>{this.statsEl.hidden=!this.statsEl.hidden},this.promptEl.onclick=()=>this.cb.onInteract()}setBootProgress(e,t){const n=document.getElementById("boot-fill"),i=document.getElementById("boot-sub");n&&(n.style.width=`${e}%`),i&&(i.textContent=t)}hideBoot(){document.getElementById("boot")?.classList.add("done")}updateMood(e,t){const n=e==="day"?"日间":e==="dusk"?"黄昏":"夜晚",i=t==="sunny"?"晴":"雨";this.timeBtn.textContent=n,this.weatherBtn.textContent=i,this.weatherBtn.classList.toggle("on",t==="rain");const r=matchMedia("(pointer:coarse)").matches;this.moodEl.textContent=r?`${n} · ${i} · 点地行走 / 单指转镜头`:`${n} · ${i} · WASD 行走 · Shift 慢跑 · F 挥手`}setContour(e){this.contourBtn.classList.toggle("on",e),this.contourBtn.textContent=e?"勾线: 开":"勾线: 关"}setAudio(e){this.audioBtn.textContent=e?"静音":"音效"}setZone(e){this.zoneEl.textContent=e}setCinematicChromeHidden(e){const t=this.root.querySelector("#hud-bar"),n=this.root.querySelector(".top-right");t?.classList.toggle("cinematic-hide",e),n?.classList.toggle("cinematic-hide",e),e&&(this.statsEl.hidden=!0)}setStats(e,t){this.fpsBtn.textContent=`${e} FPS`,this.statsEl.textContent=t}setPrompt(e){if(!e||this.overlayOpen){this.promptEl.hidden=!0,this.promptEl.textContent="";return}this.promptEl.hidden=!1,this.promptEl.innerHTML=`<span class="key">E</span><span>${e.actionText} · ${e.label}</span>`}toast(e){this.toastEl.hidden=!1,this.toastEl.textContent=e,clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.hidden=!0},2800)}setWarpPending(e){this.root.querySelectorAll("#hud-bar button").forEach(t=>{const n=t;n.classList.toggle("pending",!!e&&n.dataset.lm===e)})}setSuggestedLandmark(e){this.root.querySelectorAll("#hud-bar button").forEach(t=>{const n=t;n.classList.toggle("suggested",!!e&&n.dataset.lm===e)})}showTravelLoading(e,t){this.travelEl.hidden=!1,this.travelEl.dataset.mode="warp",this.travelEl.innerHTML=`<span class="tb-msg">正在前往 ${e}，稍候即可抵达…</span><button class="btn" id="tb-cancel">取消</button>`,this.travelEl.querySelector("#tb-cancel")?.addEventListener("click",t)}showTravelError(e,t,n){this.travelEl.hidden=!1,this.travelEl.dataset.mode="warp",this.travelEl.innerHTML=`<span class="tb-msg">前往 ${e} 暂时未完成，可重试或留在原地</span><button class="btn primary" id="tb-retry">重试</button><button class="btn" id="tb-cancel">留在原地</button>`,this.travelEl.querySelector("#tb-retry")?.addEventListener("click",t),this.travelEl.querySelector("#tb-cancel")?.addEventListener("click",n)}showStaleReload(e="检测到新版本，刷新页面即可继续体验"){this.travelEl.hidden=!1,this.travelEl.dataset.mode="stale",this.travelEl.innerHTML=`<span class="tb-msg">${e}</span><button class="btn primary" id="tb-reload">刷新更新</button><button class="btn" id="tb-cancel">关闭</button>`,this.travelEl.querySelector("#tb-reload")?.addEventListener("click",()=>location.reload()),this.travelEl.querySelector("#tb-cancel")?.addEventListener("click",()=>this.hideTravel())}showBoundaryLoading(e="前方街区加载中，请稍候…"){if(!(!this.travelEl.hidden&&this.travelEl.dataset.mode&&this.travelEl.dataset.mode!=="boundary"))if(this.travelEl.hidden=!1,this.travelEl.dataset.mode="boundary",this.travelEl.dataset.state!=="loading")this.travelEl.dataset.state="loading",this.travelEl.innerHTML=`<span class="tb-msg">${e}</span>`;else{const t=this.travelEl.querySelector(".tb-msg");t&&t.textContent!==e&&(t.textContent=e)}}showBoundaryError(e){!this.travelEl.hidden&&this.travelEl.dataset.mode&&this.travelEl.dataset.mode!=="boundary"||(this.travelEl.hidden=!1,this.travelEl.dataset.mode="boundary",this.travelEl.dataset.state!=="error"&&(this.travelEl.dataset.state="error",this.travelEl.innerHTML='<span class="tb-msg">前方街区暂时未能加载</span><button class="btn primary" id="tb-retry">重试</button>',this.travelEl.querySelector("#tb-retry")?.addEventListener("click",e)))}hideBoundary(){this.travelEl.dataset.mode==="boundary"&&(this.travelEl.hidden=!0,this.travelEl.textContent="",delete this.travelEl.dataset.mode,delete this.travelEl.dataset.state)}hideTravel(){this.travelEl.hidden=!0,this.travelEl.textContent="",delete this.travelEl.dataset.mode,delete this.travelEl.dataset.state}showDialog(e,t,n={}){this.closeAll(),this.overlayOpen=!0,this.setPrompt(null),this.dialogEl.hidden=!1,this.dialogEl.innerHTML=`
      <div class="dh"><h3>${e}</h3></div>
      <p>${t}</p>
      <div class="actions">
        ${n.showAccept?'<button class="btn primary" id="dlg-accept">好啊，回东谷帮你搭一版</button>':""}
        ${n.showViewPoster?'<button class="btn primary" id="dlg-view-poster">看看海报</button>':""}
        <button class="btn" id="dlg-close">${n.closeLabel??"先逛逛"}</button>
      </div>
    `,this.dialogEl.querySelector("#dlg-close")?.addEventListener("click",()=>{n.showAccept&&this.cb.onDeclineCommission(),this.closeAll()}),this.dialogEl.querySelector("#dlg-accept")?.addEventListener("click",()=>{this.cb.onAcceptCommission(),this.closeAll()}),this.dialogEl.querySelector("#dlg-view-poster")?.addEventListener("click",()=>{this.closeAll(),this.cb.onViewPoster()})}showStudioDesk(e="default"){this.closeAll(),this.overlayOpen=!0,this.setPrompt(null);let t=e==="default"?"te_orange":e;this.studioEl.hidden=!1,this.studioEl.classList.add("studio-modal"),this.studioEl.innerHTML=`
      <h3>东谷工作台 · FOLIO 东侧外墙海报</h3>
      <div class="studio-split">
        <canvas class="poster-preview-canvas" id="st-preview" width="384" height="540"></canvas>
        <div class="studio-right">
          <div class="poster-preview-meta">
            <div class="pt"><span id="st-ed-title"></span><span class="wall-badge" id="st-wall-badge" hidden>墙上现版</span></div>
            <div class="ps" id="st-ed-sub"></div>
            <div class="pn" id="st-ed-note"></div>
          </div>
          <div class="swatch-row">
            <button class="swatch" data-theme="te_orange"><div class="dot" style="background:#df5b2b"></div>信号橙特刊</button>
            <button class="swatch" data-theme="celadon"><div class="dot" style="background:#4f7c6c"></div>青瓷草木版</button>
            <button class="swatch" data-theme="cobalt"><div class="dot" style="background:#31548e"></div>夜海蓝晒</button>
          </div>
          <div class="actions" style="margin-top:0">
            <button class="btn primary" id="st-confirm">确认挂上东侧外墙</button>
            <button class="btn" id="st-close">取消（不改动）</button>
          </div>
        </div>
      </div>
    `;const n=this.studioEl.querySelector("#st-preview"),i=this.studioEl.querySelector("#st-ed-title"),r=this.studioEl.querySelector("#st-wall-badge"),o=this.studioEl.querySelector("#st-ed-sub"),a=this.studioEl.querySelector("#st-ed-note"),l=()=>{const c=sl[t];rl(n,t),i.textContent=c.label,r.hidden=e==="default"||t!==e,o.textContent=c.subtitle,a.textContent=e==="default"?"预览无改动，确认后才会挂到书店外墙。":t===e?"此版已挂在折页东侧外墙。":"试看新版，取消不改变墙上现版。",this.studioEl.querySelectorAll(".swatch").forEach(u=>{const d=u.dataset.theme;u.classList.toggle("selected",d===t),u.classList.toggle("is-hung",e!=="default"&&d===e)})};l(),this.studioEl.querySelectorAll(".swatch").forEach(c=>{c.addEventListener("click",()=>{t=c.dataset.theme,this.cb.onPreviewPoster(),l()})}),this.studioEl.querySelector("#st-confirm")?.addEventListener("click",()=>{this.cb.onPickPoster(t),this.closeAll()}),this.studioEl.querySelector("#st-close")?.addEventListener("click",()=>this.closeAll())}toggleJournal(){if(!this.journalEl.hidden){this.closeAll();return}this.closeAll(),this.overlayOpen=!0,this.setPrompt(null),this.journalEl.hidden=!1;const e=this.journal.entries.length?this.journal.entries.map(t=>`<div class="journal-item"><div class="jt"><span>${t.title}</span><span style="font-weight:400;color:#6c7d82;font-size:11px">${t.ts}</span></div><div class="jl">${t.line1}<br/>${t.line2}</div></div>`).join(""):'<p style="color:#5c7075">还没有写下任何事。路过街坊聊天或答应帮忙时，这里会记上两句。</p>';this.journalEl.innerHTML=`<h3>街坊手记</h3>${e}<div class="actions"><button class="btn" id="jn-close">收起</button></div>`,this.journalEl.querySelector("#jn-close")?.addEventListener("click",()=>this.closeAll())}closeAll(){this.overlayOpen=!1,this.dialogEl.hidden=!0,this.studioEl.hidden=!0,this.journalEl.hidden=!0,this.cb.onCloseOverlay()}}const ia="anfu-web-20261225-dir17",tM=["/assets/world/district_anfu_folio.glb","/assets/chars/kuro_r718.glb","/assets/world/terrain_roads_folio.glb","/assets/world/foliage_proto_folio.glb","/assets/chars/npc_zhi_vat.bin","/assets/chars/npc_shen_vat.bin","/assets/world/walkable_nav_folio.glb","/assets/chars/npc_zhi.glb","/assets/chars/npc_shen.glb","/assets/vehicles/SHARE-M.glb","/assets/world/foliage_instances.json","/assets/world/world_meta.json","/assets/chars/kuro_meta.json","/assets/vehicles/fleet_meta.json","/assets/chars/npc_shen_vat.json","/assets/chars/npc_zhi_vat.json"],nM=new xe(16773596),iM=new xe(16775147),Sh=new as;async function sM(){Xe.reset();const s={scriptStartMs:+performance.now().toFixed(1),stage0StartMs:0,stage0TransferEndMs:0,downloadDurationMs:0,decodeCpuMs:0,stage0DecodeDoneMs:0,firstGpuRenderMs:0,firstGpuRenderDurationMs:0,playableMs:0,stage1PrefetchStartMs:0,stage1PrefetchDoneMs:0,stage0TransferBytes:0,stage0DecodedBytes:0,stage0CacheHits:0,immutableCacheHits:0,immutableCacheMisses:0,bpeFilesDecoded:0,bpeDecodeCpuMs:0,bpeFallbacks:0,zstdFilesDecoded:0,earlyPrefetchHits:0,earlyPrefetchCacheHits:0,workerDecodeCount:0,workerDecodeMs:0,resources:[]};wi.reset();const e=document.getElementById("game"),t=document.getElementById("hud"),n=new Fv(e),i=new Uv(n.scene,n.renderer,n.hemi,n.sun),r=new Hv,o=new oo(n.scene,r,n.renderer),a=new jx,l=new Jx;let c=4;const u=(A,J)=>{const se=Math.min(100,Math.max(c,Math.round(A)));c=se;const he=document.getElementById("boot-fill"),we=document.getElementById("boot-sub");he&&(he.style.width=`${se}%`),we&&J&&(we.textContent=J)},d=window.__ANFU_PACK_MAP__;let f=!!d?1245e4:6679e4;if(d){let A=0;for(const J of tM)A+=d[J]?.bytes??0;A>0&&(f=A)}u(6,"正在前往安福老街…"),Ht.start(f,A=>{const J=Math.min(1,A.receivedBytes/Math.max(1,A.expectedBytes)),se=Math.max(14,A.totalFiles),he=Math.min(1,A.completedFiles/se),we=8+(J*.72+he*.28)*84,Oe=A.retries>0?` · 重试 ${A.retries} 次`:"";u(Math.min(92,we),`正在加载安福街区 · 已完成 ${A.completedFiles}/${se} 项 · 传输中 ${A.activeFiles} 项${Oe}`)}),s.stage0StartMs=+performance.now().toFixed(1);const m=new URLSearchParams(location.search).get("place"),_=m==="cinema",p=["rods","net","floats","reel"].includes(m??""),g=_||p,x=ls(ct("/assets/world/world_meta.json"),3),y=Ri(Sh,ct("/assets/world/walkable_nav_folio.glb"),3),M=Ri(Sh,ct("/assets/world/terrain_roads_folio.glb"),3),T=ro.preloadAssets(),S=oo.preloadFoliageAssets(),v=o.ensureChunk("district_anfu_folio"),b=g?["shen","zhi","gu","hu","yuan","lu","lin","xu"]:["shen","zhi"],F={};for(const A of b)F[A]=Ou(A);const C=g?["SHARE-M","T1","LOOP-BUS-36","POD-01","Wuling","CARGO-K","VAN-MINI"]:["SHARE-M"],I=xh.preloadVehicleAssets(C),W=_?Promise.all([o.ensureChunk("district_anfu_rest"),o.ensureChunk("terrain_roads_other"),o.ensureChunk("district_cinema")]):p?Promise.all([o.ensureChunk("lakeBase"),o.ensureChunk("props14")]):Promise.resolve();l.prewarmGraph();const $=await x,L=new Kx(n.camera);qx($.landmarks,$.anchors),$.colliders.push(...ku);let O=null,D,k,U,H;const G=new Hx;let V,K,ee,X=null,te=!1,oe=null,le=!1,ae=!1;const ye=()=>{if(l.unlock(),r.unlockVideos(),D.overlayOpen){D.closeAll();return}if(L.active){L.exit(),D.setPrompt(ee.findBestTarget(U.pos,k,o.getSolidWallMeshes(),o.outdoorCollisionVersion));return}const A=ee.findBestTarget(U.pos,k,o.getSolidWallMeshes(),o.outdoorCollisionVersion);if(A){if(A.kind==="npc"&&A.npc){const J=ee.getCommissionState(),se=V.getLine(A.npc,i.timeOfDay,i.weather,J,ee.posterTheme),he=A.npc.spec.id==="shen"&&(J==="unaccepted"||J==="declined"),we=(A.npc.spec.id==="shen"||A.npc.spec.id==="zhi")&&J==="posted",Oe=he?"先逛逛":J==="in_progress"?"这就去":"聊到这";l.playTactile("soft"),H.savePreScriptOrbit(U.yaw+Math.PI,.23),D.showDialog(`${A.npc.spec.name} · ${A.npc.spec.role}`,se,{showAccept:he,showViewPoster:we,closeLabel:Oe}),G.cancelTransientBeats(),O=A.npc.spec.id,H.manualOverrideTimer=0,H.focusPoint=A.npc.pos.clone().add(new P(0,1.45,0))}else if(A.kind==="spot"&&A.spot)switch(A.spot.id){case"home_vinyl":{const J=l.toggleVinyl();D.toast(J?"安福家黑胶唱片：已开始播放":"黑胶唱片：已暂停");break}case"home_coffee":l.playChime(),D.toast("冲了一杯暖手冲 · 咖啡香散开了"),a.add("home_coffee","在安福家手冲了一杯","回到自己家把唱片打开，慢慢等滤杯滴完。","还是家里比工作室松弛。");break;case"home_window":{const J=i.cycleTime();D.toast(`在窗边歇了一会 · 切至${J==="day"?"日间":J==="dusk"?"黄昏":"夜晚"}`);break}case"studio_desk":ee.canDesignPoster()?(l.playTactile("paper"),D.showStudioDesk(ee.posterTheme),H.manualOverrideTimer=0,G.setDeskInsert(!0)):(l.playTactile("wood"),D.toast("工作台正空着 · 先去安福老街折页书店找沈老板接海报委托吧"));break;case"suiji_bar":l.playChime(),D.toast("在水谷咖啡点了一杯冰美式");break;case"cinema_seat":l.playChime(),r.ensureCinemaVideos(),G.cancelTransientBeats(),U.tapTarget=null,L.enter(),D.setPrompt({...A,actionText:"退出观影"});break;case"frame_bench":l.playChime(),D.toast("老挂钟稳稳地滴答走着");break;case"folio_poster_wall":l.playTactile("paper"),G.triggerPosterReveal(!0),D.setPrompt(null);break}}};let Ue=0,ge=null,Te=null;function Be(A){return A==="studio"?["terrain_roads_studio","district_donggu_studio","interiors_studio"]:A==="suiji"?["terrain_roads_other","district_suiji","district_donggu_rest","district_donggu_studio"]:A==="home"?["district_anfu_rest","terrain_roads_other","interiors_home"]:A==="frame"?["district_anfu_rest","terrain_roads_other"]:A==="cinema"?["district_anfu_rest","terrain_roads_other","district_cinema"]:["district_anfu_folio"]}function Fe(){X!==null&&(window.clearTimeout(X),X=null)}function at(){le||(le=!0,o.unlockBackgroundStreaming())}function Ze(A,J){o.forceVisible(J);for(const se of J)o.revealChunkImmediate(se);o.setPinnedChunks([]),J.includes("district_anfu_rest")&&at(),V&&V.setDeferredPaused(!1),K&&K.setDeferredPaused(!1),ge=null,Te=null,D.setWarpPending(null),D.hideTravel(),L.exit(),D.closeAll(),D.setPrompt(null),ke=null,k.localBounds=null,H.clearInspection(),G.cancelTransientBeats(),U.teleport(A.pos[0],A.pos[2],A.yaw),o.update(0,U.pos),J.includes("interiors_studio")?o.revealZoneImmediate("studio"):J.includes("interiors_home")&&o.revealZoneImmediate("home"),(A.id==="studio"||A.id==="suiji")&&V&&V.mountSubset(["lin","xu"]).catch(()=>{}),A.id==="cinema"&&r.ensureCinemaVideos(),H.manualOverrideTimer=0,H.focusPoint=null,H.snapBehind(U),H.update(.016,U,o.getCollisionMeshes(),o.getNearbyTrunks(U.pos,12),null),D.setZone(A.zone),D.setPrompt(ee.findBestTarget(U.pos,k,o.getSolidWallMeshes(),o.outdoorCollisionVersion))}function Mt(){Ue++,ge=null,o.setPinnedChunks([]),(!ee.commissionAccepted||ee.posterDone)&&o.setStudioPriorityMode(!1),V&&V.setDeferredPaused(!1),K&&K.setDeferredPaused(!1),D.setWarpPending(null),D.hideTravel()}async function Ke(A){const J=++Ue,se=Be(A.id),he=A.id==="studio",we=A.id!=="folio"&&A.id!=="studio";Fe(),A.id==="studio"?(o.setStudioPriorityMode(!0),o.abortBackgroundFetches()):o.setStudioPriorityMode(!1),se.includes("district_anfu_rest")&&at(),A.id==="cinema"&&r.ensureCinemaVideos(),V&&V.setDeferredPaused(!0),K&&K.setDeferredPaused(!0),l.unlock(),r.unlockVideos(),G.cancelTransientBeats();const Oe=(!he||o.isNavStudioLoaded())&&(!we||o.isNavOtherLoaded());if(se.every(Ne=>o.isLoaded(Ne))&&Oe){if(se.includes("interiors_studio")||se.includes("interiors_home")){const Ne=se.includes("interiors_studio")?"studio":"home",Me=o.getInteriorWarmupStats();if((Ne==="studio"?Me.studioPendingTex:Me.homePendingTex)>0&&(ge=A.id,D.setWarpPending(A.id),D.showTravelLoading(A.name,Mt),await o.warmZone(Ne,()=>J!==Ue),J!==Ue))return}Ze(A,se);return}ge=A.id,o.setPinnedChunks(se),D.setWarpPending(A.id),D.showTravelLoading(A.name,Mt);const[de,Le]=await Promise.all([Promise.all(se.map(Ne=>o.ensureChunk(Ne,!0))),he?o.ensureNavStudio(k,"high"):we?o.ensureNavOther(k,"high"):Promise.resolve(!0)]);if(J===Ue){if(de.some(Ne=>!Ne)||!Le){D.showTravelError(A.name,()=>{Ke(A).catch(()=>{})},Mt);return}(se.includes("interiors_studio")||se.includes("interiors_home"))&&(await o.warmZone(se.includes("interiors_studio")?"studio":"home",()=>J!==Ue),J!==Ue)||(A.id==="suiji"&&o.ensureFoliageFar(k).catch(()=>{}),Ze(A,se))}}let wt=!1;D=new eM(t,$.landmarks,a,{onWarp:A=>{Ke(A).catch(()=>{})},onCycleTime:()=>{l.unlock(),i.cycleTime()},onToggleWeather:()=>{l.unlock();const A=i.toggleWeather();l.setRain(A==="rain"),D.toast(A==="rain"?"开始下雨 · 街坊会往屋檐下躲":"雨停了，空气很通透")},onToggleContour:()=>{n.contoursEnabled=!n.contoursEnabled,D.setContour(n.contoursEnabled)},onToggleAudio:()=>{const A=l.toggleMute();D.setAudio(A)},onInteract:ye,onAcceptCommission:()=>{const A=!ee.commissionAccepted;ee.acceptCommission(),A&&(wt=!0,G.triggerMotivatedExit()),!ae&&ge===null&&(ae=!0,Fe(),V&&V.setDeferredPaused(!0),K&&K.setDeferredPaused(!0),o.setStudioPriorityMode(!0),o.abortBackgroundFetches(),Promise.all([o.ensureNavStudio(k,"high"),o.ensureChunk("terrain_roads_studio"),o.ensureChunk("district_donggu_studio"),o.ensureChunk("interiors_studio")]).catch(()=>{})),D.toast("已记入街坊手记 · 去东谷工作室工作台预览并挑配色")},onDeclineCommission:()=>{ee.declineCommission(),D.toast("沈老板：没事，先逛逛，想帮忙随时回来找我")},onViewPoster:()=>{G.triggerPosterReveal(!0),D.setPrompt(null)},onPreviewPoster:()=>{l.playTactile("paper")},onPickPoster:A=>{const J=ee.applyPosterTheme(A);J&&G.resetPosterPayoff(),D.toast(J?"FOLIO 东侧外墙海报与展牌已换新！":"已确认当前墙上海报版本")},onCloseOverlay:()=>{const A=O,J=wt;wt=!1,O=null,G.setDeskInsert(!1),A==="shen"&&ee.posterDone&&!G.posterPayoffSeen?(G.triggerPosterReveal(!1),D.setPrompt(null)):A==="shen"&&J&&!ee.posterDone&&G.triggerMotivatedExit(),H&&(H.focusPoint=null)}}),wi.onStale=()=>{D.showStaleReload("检测到资源版本已更新，刷新页面即可继续体验")},i.setCallback((A,J)=>{D.updateMood(A,J),r.setTimeMode(A),l.setRain(J==="rain")}),u(12,"正在加载安福街区与折页书店…");const[ht,pt]=await Promise.all([y,M,v]);k=new Gv(ht.scene,$.colliders),r.apply(pt.scene,{isTerrain:!0,role:"terrain",castShadow:!1,receiveShadow:!0}),n.scene.add(pt.scene);const mt=new dt(new kn(900,500),new yi({color:12764860,gradientMap:r.outdoorRamp}));mt.rotation.x=-Math.PI/2,mt.position.set(185,-.16,0),mt.receiveShadow=!0,n.scene.add(mt),U=new ro(n.scene,k),U.onFootstep=A=>{const J=i.weather==="rain"?"wet":Us(U.pos)?"wood":"stone";l.playFootstep(J,A)};const _t=new qa;H=new Dx(e,n.camera,k,A=>{if(l.unlock(),r.unlockVideos(),D.overlayOpen||L.active||ke)return;const J=new Ye(A.clientX/innerWidth*2-1,-(A.clientY/innerHeight)*2+1);_t.setFromCamera(J,n.camera);const se=k.raycastWalkable(_t,o.getCollisionMeshes(),85);se&&(G.cancelTransientBeats(),U.setTapTarget(se))},()=>{G.cancelTransientBeats()});const nt=[{id:"rods",pos:[104.25,0,538.1],propLook:[103.21,.56,538.93],camPos:[102.35,1.25,536.65],yaw:-.9,zone:"东湖渔埠 · 岸钓竿架（检视）"},{id:"net",pos:[187.45,0,322.6],propLook:[186.54,.78,321.8],camPos:[188.35,1.42,320.75],yaw:-2.35,zone:"东湖渔埠 · 折柄抄网（检视）"},{id:"floats",pos:[35.55,0,250.35],propLook:[36.92,.8,249.57],camPos:[37.85,1.42,251.1],yaw:2.15,zone:"东湖渔埠 · 浮漂分格盒（检视）"},{id:"reel",pos:[-121.05,0,376.95],propLook:[-122.03,.8,376.08],camPos:[-120.2,1.42,375],yaw:-2.35,zone:"东湖渔埠 · 绕线器（检视）"}].find(A=>A.id===m);let ke=nt??null;if(g&&(_&&r.ensureCinemaVideos(),await Promise.all([W,o.ensureNavOther(k,"high")]),nt)){const A=await o.ensureChunk("lakeBase");A&&k.addWalkable(A)}const qe=nt&&{...nt,name:nt.id}||_&&$.landmarks.find(A=>A.id==="cinema")||$.landmarks[0];D.setZone(qe.zone),U.teleport(qe.pos[0],qe.pos[2],qe.yaw),nt?(H.setInspectionView(new P(...nt.propLook),new P(...nt.camPos)),D.setPrompt({kind:"spot",id:`inspect_${nt.id}`,label:nt.zone,actionText:"检视模式 · 拖拽旋转 · 点下方地标返回",worldPos:new P(...nt.propLook)})):H.snapBehind(U),G.startOpeningEstablishing(!nt&&!_),D.setContour(n.contoursEnabled),D.updateMood(i.timeOfDay,i.weather),u(62,"正在布置折页书店与街坊…"),V=new Yx(n.scene,k,r.toonRamp,t),K=new xh(n.scene,k,r),ee=new Qx(n.scene,$.anchors,V,i,a,l,G.rayIndex),ee.isPosterPayoffSeenForCurrent()&&(G.posterPayoffSeen=!0),await Promise.all([U.load(r,T),o.loadFoliageChunked(k,S).catch(A=>console.warn("[foliage]",A)),V.mountSubset(b,g?void 0:new Set(["shen"]),F),K.mountSubset(C,I)]),o.update(0,U.pos),s.stage0TransferEndMs=+Xe.downloadEndMs.toFixed(1),s.downloadDurationMs=+Math.max(0,Xe.downloadEndMs-s.stage0StartMs).toFixed(1),s.decodeCpuMs=+Xe.decodeCpuMs.toFixed(1),s.stage0DecodeDoneMs=+performance.now().toFixed(1),s.immutableCacheHits=Xe.hits,s.immutableCacheMisses=Xe.misses,s.bpeFilesDecoded=Xe.bpeFilesDecoded,s.bpeDecodeCpuMs=+Xe.bpeDecodeCpuMs.toFixed(1),s.bpeFallbacks=Xe.bpeFallbacks,s.zstdFilesDecoded=Xe.zstdFilesDecoded,s.earlyPrefetchHits=Xe.earlyPrefetchHits,s.earlyPrefetchCacheHits=Xe.earlyPrefetchCacheHits,s.workerDecodeCount=Xe.workerDecodeCount,s.workerDecodeMs=+Xe.workerDecodeMs.toFixed(1),addEventListener("keydown",A=>{["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyF","KeyE","KeyT","KeyJ","Space"].includes(A.code)&&(l.unlock(),r.unlockVideos()),!(A.repeat&&A.code==="KeyE")&&(L.active&&["Escape","KeyJ","KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(A.code)&&L.exit(),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(A.code)&&G.cancelTransientBeats(),U.keys.add(A.code),A.code==="KeyE"?ye():A.code==="KeyF"?(U.triggerWave(),V.onPlayerWave(U.pos)):A.code==="KeyT"?i.cycleTime():A.code==="KeyG"?(n.contoursEnabled=!n.contoursEnabled,D.setContour(n.contoursEnabled)):A.code==="KeyJ"?D.toggleJournal():A.code==="Escape"&&D.closeAll())}),addEventListener("keyup",A=>U.keys.delete(A.code));function fe(A,J){return ke?ke.zone:J>180?Math.hypot(A-103.21,J-538.93)<35?"东湖渔埠 · 岸钓竿架（检视）":Math.hypot(A-186.54,J-321.8)<35?"东湖渔埠 · 折柄抄网（检视）":Math.hypot(A-36.92,J-249.57)<35?"东湖渔埠 · 浮漂分格盒（检视）":Math.hypot(A+122.03,J-376.08)<35?"东湖渔埠 · 绕线器（检视）":"东湖渔埠 · 东湖水岸":A>370&&J<0?"东谷双层街 · Kuro Studio":A>290&&J>40?"东谷水岸 · 水谷咖啡":A>190?"东谷连接道":Math.hypot(A-31.5,J+44.5)<28?"安福老街 · 折页书店":Math.hypot(A+63,J-12)<26?"安福西街 · 时格修表铺":Math.hypot(A-78,J-42)<24?"安福老街 · PRINT 07 放映场":Math.hypot(A+5,J-4)<20?"安福私宅 · The Home":"安福老街"}G.prewarmRegion(30,1.48,-42.5,o.getCollisionMeshes(),o.outdoorCollisionVersion),G.prewarmRegion(30,1.48,-44.5,o.getCollisionMeshes(),o.outdoorCollisionVersion),ee.prewarmLos(30,1.48,-42.5,o.getSolidWallMeshes(),o.outdoorCollisionVersion);let je=o.outdoorCollisionVersion;const Ee=o.getCollisionMeshes(),Pe=V.actors.find(A=>A.spec.id==="shen")??null,R=G.computeShot(.016,U,null,Us(U.pos),!1,Pe,Ee,ee.commissionAccepted,ee.posterDone,V.actors,o.outdoorCollisionVersion);H.update(.016,U,Ee,o.getNearbyTrunks(U.pos,12),R),n.updateShadowAnchor(U.pos,i.getSunOffset()),u(96,"即将进入安福老街…");const w=performance.now();n.renderFrame(r.excludedFromContour,V.getAllVatMeshes()),s.firstGpuRenderMs=+performance.now().toFixed(1),s.firstGpuRenderDurationMs=+(s.firstGpuRenderMs-w).toFixed(1),Ht.stop(),u(100,"准备就绪"),D.hideBoot(),s.playableMs=+performance.now().toFixed(1);const Y=performance.getEntriesByType("resource"),ce=[];let ne=0,ue=0,pe=0;for(const A of Y){if(!A.name.includes("/assets/"))continue;const J=A.transferSize===0&&A.decodedBodySize>0;ne+=A.transferSize||0,ue+=A.decodedBodySize||0,J&&pe++,ce.push({name:A.name.split("/").slice(-2).join("/"),transferSize:A.transferSize||0,encodedBodySize:A.encodedBodySize||0,decodedBodySize:A.decodedBodySize||0,durationMs:+A.duration.toFixed(1),cacheHit:J})}s.stage0TransferBytes=ne,s.stage0DecodedBytes=ue,s.stage0CacheHits=pe,s.resources=ce,g?(at(),s.stage1PrefetchStartMs=s.playableMs,s.stage1PrefetchDoneMs=s.playableMs):(oe=()=>{te||(te=!0,Fe(),ge===null&&!(ee.commissionAccepted&&!ee.posterDone)&&(o.ensureFoliageFar(k).catch(()=>{}),V.mountDeferred(["gu","yuan"],320)),s.stage1PrefetchDoneMs=+performance.now().toFixed(1))},X=window.setTimeout(()=>{s.stage1PrefetchStartMs=+performance.now().toFixed(1),ge===null&&!(ee.commissionAccepted&&!ee.posterDone)&&oe?.()},3500)),window.__ANFU__={buildId:ia,bootTimings:s,assetManifest:{hashes:Cu,bytes:Ov},routeWaypoints:Wx,fetchArrayBufferCached:mo,player:U,npcs:V,traffic:K,interactions:ee,atmosphere:i,eng:n,nav:k,journal:a,camRig:H,streamer:o,director:G,mats:r,getState:()=>({buildId:ia,bootTimings:s,inspectionMode:ke?ke.id:null,pos:[U.pos.x,U.pos.y,U.pos.z],action:U.activeActionName,anim:U.getAnimTelemetry(),director:G.getState(),manualCamActive:H.isManualActive,manualOverrideTimer:+H.manualOverrideTimer.toFixed(2),running:U.running,bones:U.bones.length,kuroMorphs:U.getMorphInfluences(),npcCount:V.actors.length,npcStates:V.actors.map(A=>({id:A.spec.id,state:A.state,beatPhase:A.beatPhase,notice:A.playerNoticeState,y:+A.pos.y.toFixed(3),restFrame:A.vat.restFrame,loopStart:A.vat.loopStart,loopLen:A.vat.loopLen,twoCycleM:A.vat.twoCycleM,strideM:A.vat.strideM,eyeHeightM:A.vat.eyeHeightM,frame:+A.vat.getFrame().toFixed(2),speed:+A.actualSpeed.toFixed(3),yawRateDeg:A.yawRateDeg,crossingsPerSec:+A.crossingsPerSec.toFixed(2),walkBlend:+A.walkBlend.toFixed(3),talkW:+A.vat.uniforms.uTalkWeight.value.toFixed(2),gestureW:+A.vat.uniforms.uGestureWeight.value.toFixed(2),nodW:+A.vat.uniforms.uNodWeight.value.toFixed(2),headYaw:+A.headYaw.toFixed(3),headPitch:+A.headPitch.toFixed(3),idleT:+A.vat.uniforms.uIdleTime.value.toFixed(2),waveReplyTimer:+A.waveReplyTimer.toFixed(2),pendingWaveTimer:+A.pendingWaveTimer.toFixed(2),waveCooldown:+A.waveCooldown.toFixed(2)})),liveAscii:r.getLiveAsciiDebug(),vehicleCount:K.vehicles.length,wheelContact:K.getWheelContactReport(),contours:n.contoursEnabled,renderStats:{...n.lastStats},tickMs:+me.toFixed(2),streamer:o.getStatusSummary(),boundaryGuard:{blocked:U.boundaryBlocked,hold:Te?[Te.x,Te.z]:null,readiness:Te?o.getPointReadiness(Te.x,Te.z):o.getPointReadiness(U.pos.x,U.pos.z),navStudioLoaded:o.isNavStudioLoaded(),navOtherLoaded:o.isNavOtherLoaded()},rootShadowCount:o.getRootShadowCount(),staleDetected:wi.staleDetected,interiorWarmup:o.getInteriorWarmupStats(),warpPending:ge,watchingCinema:L.active,time:i.timeOfDay,weather:i.weather,commissionState:ee.getCommissionState(),commissionAccepted:ee.commissionAccepted,commissionDeclined:ee.commissionDeclined,posterDone:ee.posterDone,posterTheme:ee.posterTheme,journalCount:a.entries.length,audio:l.getDebugState()})};let Q=performance.now(),ie=0,me=0;const N=[];function re(A){const J=performance.now(),se=Math.max(1,A-Q),he=Math.min(.08,se/1e3);Q=A,D.overlayOpen&&L.exit();const we=o.getCollisionMeshes(),Oe=o.getWallMeshes(),de=o.getSolidWallMeshes(),Le=O?V.actors.find(Ft=>Ft.spec.id===O)??null:null,Ne=V.actors.find(Ft=>Ft.spec.id==="shen")??null,Me=Le?new P(Le.pos.x,Le.pos.y+1.48,Le.pos.z):null,rt=D.overlayOpen||!!O||G.activeBeat==="poster_reveal"||G.activeBeat==="studio_desk_insert",Ct=D.overlayOpen||["folio_establishing","shen_twoshot","poster_reveal","studio_desk_insert","motivated_exit"].includes(G.activeBeat);D.setCinematicChromeHidden(Ct);const Nn=o.getNearbyTrunks(U.pos,10),ps=(Ft,rn)=>o.getPointReadiness(Ft,rn).ready;if(U.update(he,H.yaw,D.overlayOpen||L.active||!!ke,Me,Oe,H.isManualActive,Nn,ps),V.update(he,U.pos,n.camera,i.weather,O,rt,U.vel),U.resolveActorSpacing(V.actors,1.05,Oe,ps),U.boundaryBlocked&&U.boundaryAttemptPos&&ge===null&&(Te={x:U.boundaryAttemptPos[0],z:U.boundaryAttemptPos[1]},o.ensurePointReady(k,Te.x,Te.z,!1)),Te&&ge===null){const Ft=o.getPointReadiness(Te.x,Te.z);if(Ft.ready||Math.hypot(U.pos.x-Te.x,U.pos.z-Te.z)>6)Te=null,D.hideBoundary();else if(Ft.failed){const rn=Te;D.showBoundaryError(()=>{o.ensurePointReady(k,rn.x,rn.z,!0)})}else D.showBoundaryLoading("前方街区加载中，请稍候…")}const ms=G.computeShot(he,U,Le,Us(U.pos),H.isManualActive,Ne,we,ee.commissionAccepted,ee.posterDone,V.actors,o.outdoorCollisionVersion);G.posterPayoffSeen&&!ee.isPosterPayoffSeenForCurrent()&&ee.markPosterPayoffSeen(),L.active?L.update():H.update(he,U,we,o.getNearbyTrunks(U.pos,12),ms);const gs=new P;if(n.camera.getWorldDirection(gs),o.prefetchAdjoining(k,U.pos,gs,U.vel,ge),!le&&ge===null&&(U.pos.x<18||U.pos.z>-31)&&(at(),V.mountDeferred(["hu","lu","lin","xu"],280),K.mountDeferred(["T1","LOOP-BUS-36","POD-01","Wuling","CARGO-K","VAN-MINI"],320),oe?.()),Math.hypot(U.pos.x-78,U.pos.z-42)<55&&r.ensureCinemaVideos(),K.update(he,U.pos),o.update(he,U.pos,gs,U.vel,ee.commissionAccepted&&!ee.posterDone),o.outdoorCollisionVersion!==je){je=o.outdoorCollisionVersion;const Ft=je,rn=U.pos.x,Li=U.pos.y+1.48,Gn=U.pos.z;window.setTimeout(()=>{o.outdoorCollisionVersion===Ft&&G.prewarmRegion(rn,Li,Gn,o.getCollisionMeshes(),Ft)},40)}i.update(he,U.pos),r.update(he,i.lampGlow,i.windowWarm,A*.001),n.updateShadowAnchor(U.pos,i.getSunOffset());const Ci=Us(U.pos);l.setAmbientOutdoor(Ci);const rr=Math.hypot(U.pos.x-408.8,U.pos.z+32.25),Mn=Ci&&i.timeOfDay==="day"?Ge.clamp((6-rr)/4.5,0,1):0,Pi=Mn*Mn*(3-2*Mn),or=Ci?1.35+.2*Pi:0;if(n.indoorFill.intensity+=(or-n.indoorFill.intensity)*Math.min(1,he*6),n.indoorFill.color.copy(nM).lerp(iM,Pi),n.indoorFill.position.set(U.pos.x,U.pos.y+2.4,U.pos.z),n.renderFrame(r.excludedFromContour,V.getAllVatMeshes()),me=performance.now()-J,N.push(se),N.length>90&&N.shift(),A-ie>220){ie=A;const Ft=N.slice().sort((_s,Ii)=>_s-Ii),rn=Math.round(1e3*Ft.length/Math.max(1,Ft.reduce((_s,Ii)=>_s+Ii,0))),Li=Ft[Math.floor(Ft.length*.95)]?.toFixed(1)??"0",Gn=n.lastStats;D.setZone(fe(U.pos.x,U.pos.z));let Vn=null;ee.commissionAccepted&&!ee.posterDone?U.pos.x>382&&U.pos.z<-18||(Vn="studio"):ee.posterDone&&!G.posterPayoffSeen&&Math.hypot(U.pos.x-30.5,U.pos.z+41.5)>22&&(Vn="folio"),D.setSuggestedLandmark(Vn),D.setStats(rn,[`Build ${ia} · P95 ${Li} ms`,`主通道 ${Gn.mainTriangles.toLocaleString()} 面 / ${Gn.mainCalls} DC`,`全帧 ${Gn.totalTriangles.toLocaleString()} 面 / ${Gn.totalCalls} DC · 勾线 ${n.contoursEnabled?"开":"关"}`,`Kuro 骨骼 ${U.bones.length} (${U.activeActionName})`,`街坊 ${V.actors.length} 人 (VAT) · 车辆 ${K.vehicles.length}`,`坐标 (${U.pos.x.toFixed(1)}, ${U.pos.y.toFixed(2)}, ${U.pos.z.toFixed(1)})`].join(`
`)),rt?D.setPrompt(null):ke?D.setPrompt({kind:"spot",id:`inspect_${ke.id}`,label:ke.zone,actionText:"检视模式 · 拖拽旋转 · 点下方地标返回",worldPos:new P(...ke.propLook)}):L.active||D.setPrompt(ee.findBestTarget(U.pos,k,de,o.outdoorCollisionVersion))}requestAnimationFrame(re)}requestAnimationFrame(re)}sM().catch(s=>{console.error("[ANFU Engine Boot Failed]",s);const e=document.getElementById("boot");e&&e.classList.remove("done");const t=document.getElementById("boot-sub");t&&(t.textContent=`关键资源加载失败：${s instanceof Error?s.message:String(s)}`,t.style.color="#b23b1e");const n=document.querySelector(".boot-card");if(n&&!document.getElementById("boot-retry")){const i=document.createElement("button");i.id="boot-retry",i.textContent="重试加载",i.style.cssText="margin-top:14px;width:100%;height:40px;border-radius:999px;border:none;background:#18282c;color:#fff;font-size:13px;font-weight:700;cursor:pointer",i.onclick=()=>location.reload(),n.appendChild(i)}});
